import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const run = (command, args) =>
  execFileSync(command, args, { stdio: "inherit" });
const mode = process.argv[2] ?? "--deploy";
if (
  process.argv.length > 3 ||
  !["--deploy", "--dry-run", "--preview", "--init"].includes(mode)
)
  throw Error("Opción de despliegue desconocida");
const { VPS_HOST: host = "", VPS_DIR: root = "" } = process.env;
if (
  mode !== "--dry-run" &&
  (!/^(?:[\w][\w.-]*@)?[a-zA-Z0-9][\w.-]*$/.test(host) ||
    root !== "/home/repositories/centro-eventos")
)
  throw Error("Revisa VPS_HOST y VPS_DIR en .env.vps");
if (mode === "--preview") {
  console.log(
    "Web http://127.0.0.1:19434 y Directus http://127.0.0.1:19435/admin · Ctrl+C para cerrar",
  );
  run("ssh", [
    "-N",
    "-o",
    "ExitOnForwardFailure=yes",
    ...["19434", "19435"].flatMap((port) => [
      "-L",
      "127.0.0.1:" + port + ":127.0.0.1:" + port,
    ]),
    host,
  ]);
} else if (mode === "--init") {
  run("ssh", [
    "-T",
    host,
    "bash -c '" +
      readFileSync("infrastructure/vps/init.sh", "utf8").replaceAll(
        "'",
        "'\\''",
      ) +
      "'",
  ]);
} else {
  if (
    git("branch", "--show-current") !== "main" ||
    git("status", "--porcelain")
  )
    throw Error("Se requiere main con todos los cambios registrados en Git");
  const commit = git("rev-parse", "HEAD");
  const files = git("ls-tree", "-r", "--name-only", commit).split("\n");
  if (
    files.some((file) =>
      /(^|\/)(\.env(?!\.example$|\.vps\.example$)|\.local\/)|\.(key|pem|dump|tar\.gz)$/.test(
        file,
      ),
    )
  )
    throw Error("El commit incluye un archivo privado");
  for (const script of ["lint", "check", "test", "build"])
    run("pnpm", [script]);
  for (const file of ["release", "init", "backup"])
    run("bash", ["-n", "infrastructure/vps/" + file + ".sh"]);
  const work = mkdtempSync(join(tmpdir(), "cdr-release-"));
  try {
    const archive = join(work, "release.tar.gz");
    git(
      "archive",
      "--format=tar.gz",
      "-o",
      archive,
      commit,
      "Dockerfile",
      ".dockerignore",
      "package.json",
      "pnpm-lock.yaml",
      "tsconfig.json",
      "astro.config.mjs",
      "src",
      "infrastructure",
      "docker-compose.yml",
      "compose.vps.yml",
    );
    run("tar", ["-tzf", archive, "infrastructure/vps/release.sh"]);
    if (mode === "--dry-run")
      console.log("Simulación correcta, sin conexión al VPS.", commit);
    else {
      const remote = `set -eu
cd '${root}'
test -s .env
exec 9>.deploy.lock
flock -n 9
release=$(mktemp -d releases/${commit.slice(0, 12)}-XXXXXXXX)
tar -xzf - -C "$release"
cd "$release"
bash infrastructure/vps/release.sh`;
      execFileSync("ssh", ["-T", host, remote], {
        input: readFileSync(archive),
        stdio: ["pipe", "inherit", "inherit"],
      });
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
