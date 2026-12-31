import { homePath, maintenance } from "../../src/lib/maintenance";
import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { loadEnvFile } from "node:process";
loadEnvFile();
test("publicación SSR, persistencia y borradores sin JavaScript", async ({
  page,
  request,
}) => {
  const base = "http://127.0.0.1:" + process.env.CMS_PORT;
  async function login(role: string) {
    const response = await request.post(base + "/auth/login", {
      data: {
        email: process.env[role + "_EMAIL"],
        password: process.env[role + "_PASSWORD"],
      },
    });
    expect(response.ok()).toBe(true);
    return {
      Authorization: "Bearer " + (await response.json()).data.access_token,
    };
  }
  const headers = await login("EDITOR");
  const admin = await login("ADMIN");
  const slug = "prueba-" + randomUUID();
  const items = base + "/items/services";
  const result = await request.post(items, {
    headers,
    data: { name: slug, slug, status: "draft", sort: -1 },
  });
  expect(result.ok()).toBe(true);
  const path = items + "/" + (await result.json()).data.id;
  try {
    const response = await page.goto(homePath);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).not.toBeEmpty();
    await expect(page.getByText(slug)).toHaveCount(0);
    const name = "Editado " + slug;
    expect(
      (
        await request.patch(path, {
          headers,
          data: { status: "published", name },
        })
      ).ok(),
    ).toBe(true);
    execFileSync(process.execPath, [
      "--env-file=.env",
      "infrastructure/scripts/setup.mjs",
    ]);
    await page.reload();
    await expect(page.getByText(name, { exact: true })).toHaveCount(1);
    expect(await page.content()).not.toMatch(
      /DIRECTUS_TOKEN|ADMIN_PASSWORD|Bearer |[a-f0-9]{64}/,
    );
    expect(
      (await request.patch(path, { headers, data: { visible: false } })).ok(),
    ).toBe(true);
    await page.reload();
    await expect(page.getByText(name)).toHaveCount(0);
    expect(
      (await request.patch(path, { headers, data: { visible: true } })).ok(),
    ).toBe(true);
    for (const suffix of ["-dos", "-tres"]) {
      expect(
        (
          await request.patch(path, { headers, data: { slug: slug + suffix } })
        ).ok(),
      ).toBe(true);
      const response = await request.get(
        "/servicios/" + slug + "?origen=test",
        { maxRedirects: 0 },
      );
      expect(response.status()).toBe(301);
      expect(response.headers().location).toContain(
        "/servicios/" + slug + suffix + "?origen=test",
      );
    }
    expect(
      (await request.patch(path, { headers, data: { status: "draft" } })).ok(),
    ).toBe(true);
    expect((await request.get("/servicios/" + slug)).status()).toBe(404);
    expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
      slug,
    );
  } finally {
    expect((await request.delete(path, { headers: admin })).ok()).toBe(true);
  }
});
test("portada y navegación móvil por teclado sin JavaScript", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("link[rel=canonical]")).toHaveCount(1);
  await expect(page.locator("meta[name=robots][content*=noindex]")).toHaveCount(
    maintenance ? 1 : 0,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  const menu = page.locator(".mobile summary");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".mobile nav")).toBeVisible();
  await page.keyboard.press("Enter");
  await page.locator(".faq summary").first().focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".faq details").first()).toHaveAttribute(
    "open",
    "",
  );
});
test("catálogo, detalle, imagen autorizada y consulta manual", async ({
  page,
  request,
}) => {
  for (const kind of ["servicios", "instalaciones"]) {
    const res = await page.goto("/" + kind);
    expect(res?.status()).toBe(200);
    const card = page.locator("article a").first();
    const title = await card.locator("h3").innerText();
    await card.click();
    await expect(page.locator("h1")).toHaveText(title);
    const href = await page.locator(".detail .btn").getAttribute("href");
    expect(decodeURIComponent(href || "")).toContain(title);
    const image = await page.locator(".detail img").getAttribute("src");
    expect((await request.get(image!)).headers()["content-type"]).toContain(
      "image/webp",
    );
    expect(
      (await request.get("/" + kind + "/sin-registro-de-prueba")).status(),
    ).toBe(404);
  }
});
test("mapa del sitio, páginas interiores y enlaces publicados", async ({
  request,
  page,
}) => {
  test.setTimeout(90000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = Array.from(
    xml.matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "/sitemap.xml",
  );
  expect(urls).toEqual(
    expect.arrayContaining([
      "/",
      "/nosotros",
      "/contacto",
      "/galeria",
      "/preguntas-frecuentes",
      "/politica-de-privacidad",
    ]),
  );
  expect(
    urls.filter((u) => u.startsWith("/servicios/")).length,
  ).toBeGreaterThanOrEqual(12);
  expect(
    urls.filter((u) => u.startsWith("/instalaciones/")).length,
  ).toBeGreaterThanOrEqual(6);
  expect(urls.filter((u) => u.startsWith("/salones/"))).toHaveLength(2);
  const titles = new Set<string>(),
    descriptions = new Set<string>(),
    links = new Set<string>();
  for (const url of urls) {
    expect(
      (await page.goto(url, { waitUntil: "domcontentloaded" }))?.status(),
      url,
    ).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    const desc = await page
      .locator("meta[name=description]")
      .getAttribute("content");
    expect(desc, url).toBeTruthy();
    expect(titles.has(title), url).toBe(false);
    expect(descriptions.has(desc!), url).toBe(false);
    titles.add(title);
    descriptions.add(desc!);
    expect(
      new URL((await page.locator("link[rel=canonical]").getAttribute("href"))!)
        .pathname,
    ).toBe(url);
    for (const path of await page
      .locator('a[href^="/"]')
      .evaluateAll((nodes) =>
        nodes.map((n) => (n as HTMLAnchorElement).pathname),
      ))
      links.add(path);
  }
  for (const path of links) {
    if (path.startsWith("/media/")) {
      const media = await request.get(path + "?w=1942");
      expect(media.ok()).toBe(true);
      expect(media.headers()["content-type"]).toMatch(/^image\//);
    } else if (path !== homePath) expect(urls, path).toContain(path);
  }
});
test("los artículos sin publicar quedan fuera del sitio", async ({
  request,
}) => {
  const base = "http://127.0.0.1:" + process.env.CMS_PORT;
  const res = await request.post(base + "/auth/login", {
    data: {
      email: process.env.EDITOR_EMAIL,
      password: process.env.EDITOR_PASSWORD,
    },
  });
  const headers = {
    Authorization: "Bearer " + (await res.json()).data.access_token,
  };
  const drafts = (
    await (
      await request.get(
        base + "/items/blog_posts?fields=slug&filter[status][_eq]=draft",
        { headers },
      )
    ).json()
  ).data;
  if (process.env.COMPOSE_PROJECT_NAME?.startsWith("cdr-check-"))
    expect(drafts).toHaveLength(6);
  const map = await (await request.get("/sitemap.xml")).text();
  for (const draft of drafts) {
    expect(map).not.toContain("/blog/" + draft.slug);
    expect((await request.get("/blog/" + draft.slug)).status()).toBe(404);
  }
});
test("publicación, cambio de ruta y vigencia en el entorno temporal", async ({
  request,
}) => {
  test.skip(
    !process.env.COMPOSE_PROJECT_NAME?.startsWith("cdr-check-"),
    "Solo crea publicaciones de ejemplo en una base efímera",
  );
  const base = "http://127.0.0.1:" + process.env.CMS_PORT;
  const login = await request.post(base + "/auth/login", {
    data: {
      email: process.env.EDITOR_EMAIL,
      password: process.env.EDITOR_PASSWORD,
    },
  });
  const headers = {
    Authorization: "Bearer " + (await login.json()).data.access_token,
  };
  for (const [collection, prefix] of [
    ["blog_posts", "blog"],
    ["promotions", "promociones"],
  ]) {
    const path = base + "/items/" + collection;
    const slug = "prueba-temporal";
    const response = await request.post(path, {
      headers,
      data: {
        slug,
        title: "Encuentro de prueba",
        status: "published",
        visible: true,
        ...(prefix === "blog"
          ? {
              excerpt: "Texto de ejemplo",
              content: "Texto para la comprobación de publicación.",
            }
          : { description: "Actividad de prueba" }),
      },
    });
    expect(response.ok()).toBe(true);
    const id = (await response.json()).data.id;
    const original = "/" + prefix + "/" + slug;
    expect((await request.get(original)).status()).toBe(200);
    expect(await (await request.get("/sitemap.xml")).text()).toContain(
      original,
    );
    expect(
      (
        await request.patch(path + "/" + id, {
          headers,
          data: { slug: slug + "-nuevo" },
        })
      ).ok(),
    ).toBe(true);
    expect((await request.get(original, { maxRedirects: 0 })).status()).toBe(
      301,
    );
    expect(
      (
        await request.patch(path + "/" + id, {
          headers,
          data:
            prefix === "blog"
              ? { published_at: "2099-01-01T00:00:00Z" }
              : { end_date: "2001-01-01" },
        })
      ).ok(),
    ).toBe(true);
    expect((await request.get(original + "-nuevo")).status()).toBe(404);
    expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
      original,
    );
  }
});
test("salones con enlaces anteriores y consulta contextual", async ({
  page,
  request,
}) => {
  await page.goto(homePath);
  await expect(page.locator("#salones .hall")).toHaveCount(2);
  for (const slug of ["salon-josefina", "salon-vicente"]) {
    const url = "/salones/" + slug;
    const old = await request.get("/instalaciones/" + slug + "?origen=web", {
      maxRedirects: 0,
    });
    expect(old.status()).toBe(301);
    expect(old.headers().location).toContain(url + "?origen=web");
    await page.goto(url);
    const name = await page.locator("h1").innerText();
    expect(
      decodeURIComponent(
        (await page.locator(".quote").getAttribute("href")) || "",
      ),
    ).toContain(name);
    await page.locator(".actions a[href^='/disponibilidad']").click();
    await expect(page.getByText("Tu consulta es por")).toContainText(name);
  }
  expect((await request.get("/salones/inexistente")).status()).toBe(404);
});
test("mantención sin menú y retorno al inicio de revisión", async ({
  page,
  request,
}) => {
  test.skip(!maintenance, "Portada normal");
  for (const width of [390, 1366]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Sitio en mantención",
    );
    await expect(page.locator("nav,header,footer,a,button,video")).toHaveCount(
      0,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "/home<",
  );
  await page.goto("/salones");
  await page.locator(".brand").click();
  await expect(page).toHaveURL(/\/home$/);
  await expect(page.locator(".desktop")).toBeVisible();
  await expect(page.locator(".desktop a").first()).toHaveAttribute(
    "href",
    "/home",
  );
});
