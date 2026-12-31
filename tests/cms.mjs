import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { api, base, login } from "../infrastructure/scripts/api.mjs";
const env = process.env;
const admin = await login(env.ADMIN_EMAIL, env.ADMIN_PASSWORD);
const editor = await login(env.EDITOR_EMAIL, env.EDITOR_PASSWORD);
const reader = api(env.DIRECTUS_TOKEN);
const denied = async (p) => assert.rejects(p, / 403 | 401 | 404 /);
await denied(api()("/items/services"));
await denied(
  editor("/permissions?limit=1").then(async () =>
    editor("/users?fields=token"),
  ),
);
const slug = "test-" + randomUUID();
const item = await editor("/items/services", {
  slug,
  name: "Control de publicación",
  status: "draft",
});
const path = "/items/services/" + item.id;
try {
  await denied(reader(path));
  await editor(path, { status: "published" }, "PATCH");
  assert.equal((await reader(path)).slug, slug);
  await editor(path, { visible: false }, "PATCH");
  await denied(reader(path));
  await denied(reader(path, { visible: true }, "PATCH"));
} finally {
  await admin(path, undefined, "DELETE");
}
const form = new FormData();
form.append("file", new Blob(["prueba"], { type: "text/plain" }), "prueba.txt");
const { access_token } = await api()("/auth/login", {
  email: env.ADMIN_EMAIL,
  password: env.ADMIN_PASSWORD,
});
const upload = await fetch(base + "/files", {
  method: "POST",
  body: form,
  headers: { Authorization: "Bearer " + access_token },
});
assert.equal(upload.ok, true);
const {
  data: { id },
} = await upload.json();
try {
  await denied(reader("/files/" + id));
  for (const headers of [{}, { Authorization: "Bearer " + env.DIRECTUS_TOKEN }])
    assert.ok(
      [401, 403, 404].includes(
        (await fetch(base + "/assets/" + id, { headers })).status,
      ),
    );
} finally {
  await admin("/files/" + id, undefined, "DELETE");
}
console.log(
  "Publicación, borradores, visibilidad y archivos privados verificados",
);
for (const client of [api(), reader, editor]) {
  await denied(client("/items/bookings"));
  await denied(client("/items/booking_resources"));
}
assert.equal((await fetch(base + "/cdr-calendar?month=2027-01")).status, 403);
console.log("Reservas privadas verificadas");
for (const client of [api(), reader, editor])
  await denied(client("/items/inquiries"));
assert.equal(
  (await fetch(base + "/cdr-inquiries", { method: "POST" })).status,
  403,
);
