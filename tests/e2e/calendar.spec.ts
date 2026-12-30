import { test, expect } from "@playwright/test";
import { loadEnvFile } from "node:process";
import { grid, localDate, move } from "../../src/features/availability/dates";
loadEnvFile();
test.use({ javaScriptEnabled: true, viewport: { width: 390, height: 850 } });
const month = move(localDate().slice(0, 7), 1);
const endpoint = "/api/availability?month=" + month;
test("consulta acotada y sin datos privados", async ({ request }) => {
  for (const url of [
    "/api/availability",
    endpoint + "&booking=1",
    endpoint + "&mode=desconocido",
  ])
    expect((await request.get(url)).status()).toBe(400);
  const res = await request.get(endpoint);
  expect(res.status()).toBe(200);
  expect(res.headers()["cache-control"]).toContain("no-store");
  const payload = await res.json();
  expect(Object.keys(payload).sort()).toEqual([
    "days",
    "modes",
    "month",
    "resources",
    "timezone",
  ]);
  expect(payload.days.every((d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d))).toBe(
    true,
  );
});
test("calendario móvil, fallo, reintento y filtros", async ({ page }) => {
  await page.goto("/disponibilidad?service=paseos-de-curso", {
    waitUntil: "networkidle",
  });
  await expect(page.getByLabel("Tipo de evento")).toHaveValue(
    "paseos-de-curso",
  );
  await expect(page.getByLabel("Mes anterior")).toBeDisabled();
  await page.route(
    "**/api/availability?*",
    (r) => r.fulfill({ status: 503, body: "{}" }),
    { times: 1 },
  );
  await page.getByLabel("Mes siguiente").click();
  await expect(page.getByText("Reintentar")).toBeVisible();
  await expect(page.locator(".month-grid button:enabled")).toHaveCount(0);
  await page.getByText("Reintentar").click();
  await expect(page.locator(".month-grid")).toHaveAttribute(
    "aria-busy",
    "false",
  );
  await expect(page.getByText("Reintentar")).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
});
test("solo fechas habilitadas, concurrencia, bloqueos y compatibilidad", async ({
  page,
  request,
}) => {
  test.skip(
    !process.env.COMPOSE_PROJECT_NAME?.startsWith("cdr-check-") ||
      process.env.CMS_PORT !== "18055",
    "Solo en instancia temporal",
  );
  test.setTimeout(60000);
  const base = "http://127.0.0.1:18055";
  const res = await request.post(base + "/auth/login", {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });
  const headers = {
    Authorization: "Bearer " + (await res.json()).data.access_token,
  };
  const api = base + "/items/";
  async function write(path: string, data: object) {
    const response = await request.fetch(api + path, {
      headers,
      method: path.includes("/") ? "PATCH" : "POST",
      data,
    });
    expect(response.ok(), path + " " + response.status()).toBe(true);
    return (await response.json()).data.id;
  }
  const read = async (query = "") =>
    (await (await request.get(endpoint + query)).json()).days;
  const day = month + "-12";
  const full = (
    await (
      await request.get(api + "resources?filter[whole_site][_eq]=true", {
        headers,
      })
    ).json()
  ).data[0].id;
  const days = grid(month).dates;
  expect(await read()).toEqual(days);
  const pending = await write("bookings", {
    resource_id: full,
    rental_mode_id: (
      await (
        await request.get(api + "rental_modes?filter[slug][_eq]=exclusive", {
          headers,
        })
      ).json()
    ).data[0].id,
    reference_code: "PRUEBA-DIA",
    status: "pending",
    start_at: day + "T14:00:00Z",
    end_at: day + "T16:00:00Z",
  });
  expect(await read()).toEqual(days);
  await write("bookings/" + pending, { status: "confirmed" });
  expect(await read()).toEqual(days.filter((d) => d !== day));
  await write("bookings/" + pending, { status: "cancelled" });
  expect(await read()).toEqual(days);
  await write("resources/" + full, { active: false });
  const a = await write("resources", {
    name: "A",
    slug: "espacio-a",
    active: true,
  });
  const b = await write("resources", {
    name: "B",
    slug: "espacio-b",
    active: true,
  });
  const mode = await write("rental_modes", {
    name: "Modo temporal",
    slug: "temporal",
    exclusive: false,
    active: true,
    requires_confirmation: false,
  });
  const rule = {
    resource_id: a,
    rental_mode_id: mode,
    valid_from: day,
    valid_until: day,
    start_time: "09:00:00",
    end_time: "21:00:00",
    enabled: true,
  };
  await write("availability_rules", rule);
  await write("availability_rules", { ...rule, resource_id: b });
  expect(await read()).toEqual([day]);
  await page.goto("/disponibilidad", { waitUntil: "networkidle" });
  await page.getByLabel("Mes siguiente").click();
  await expect(page.locator(".month-grid button:enabled")).toHaveCount(1);
  await page.locator(".month-grid button:enabled").click();
  expect(
    decodeURIComponent(
      (await page.locator(".consult a").getAttribute("href"))!,
    ),
  ).toContain("12 de");
  const booking = {
    status: "confirmed",
    resource_id: a,
    rental_mode_id: mode,
    start_at: day + "T14:00:00Z",
    end_at: day + "T16:00:00Z",
    internal_notes: "privado",
  };
  const create = (reference_code: string, extra = {}) =>
    request.post(api + "bookings", {
      headers,
      data: { ...booking, reference_code, ...extra },
    });
  const results = await Promise.all([create("uno"), create("dos")]);
  expect(results.filter((r) => r.ok())).toHaveLength(1);
  const id = (await results.find((r) => r.ok())!.json()).data.id;
  expect(await read()).toEqual([]);
  expect((await create("otro", { resource_id: b })).ok()).toBe(false);
  await write("resource_compatibility_rules", {
    resource_id: a,
    related_resource_id: b,
    rental_mode_id: mode,
    active: true,
  });
  expect(await read("&resource=espacio-b")).toEqual([day]);
  expect(await read("&resource=espacio-a")).toEqual([]);
  const other = await write("bookings", {
    ...booking,
    resource_id: b,
    reference_code: "compatible",
  });
  expect(await read()).toEqual([]);
  expect(
    (
      await request.post(api + "booking_resources", {
        headers,
        data: { booking_id: other, resource_id: a },
      })
    ).ok(),
  ).toBe(false);
  await write("bookings/" + other, { status: "cancelled" });
  const consecutive = await write("bookings", {
    ...booking,
    reference_code: "siguiente",
    start_at: booking.end_at,
    end_at: day + "T17:00:00Z",
  });
  await write("bookings/" + consecutive, { status: "cancelled" });
  await write("bookings/" + id, { status: "cancelled" });
  expect(await read()).toEqual([day]);
  const block = await write("bookings", {
    ...booking,
    reference_code: "bloqueo",
    resource_id: full,
    status: "blocked",
  });
  expect(await read()).toEqual([]);
  await write("bookings/" + block, { status: "cancelled" });
  const hold = await write("bookings", {
    ...booking,
    reference_code: "temporal",
    status: "pending",
    hold_expires_at: new Date(Date.now() + 2500).toISOString(),
  });
  expect(hold).toBeTruthy();
  expect(await read("&resource=espacio-a")).toEqual([day]);
});
test("fichas, comparación y galería por salón en móvil", async ({
  page,
  request,
}) => {
  test.skip(
    !process.env.COMPOSE_PROJECT_NAME?.startsWith("cdr-check-") ||
      process.env.CMS_PORT !== "18055",
    "Solo datos temporales",
  );
  const base = "http://127.0.0.1:18055";
  const login = await request.post(base + "/auth/login", {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });
  const headers = {
    Authorization: "Bearer " + (await login.json()).data.access_token,
  };
  const api = base + "/items/";
  const room = (
    await (
      await request.get(api + "facilities?filter[slug][_eq]=salon-josefina", {
        headers,
      })
    ).json()
  ).data[0];
  expect(
    (
      await request.patch(api + "facilities/" + room.id, {
        headers,
        data: {
          area_m2: 123.5,
          equipment: "Elemento de prueba",
          climate: "no",
        },
      })
    ).ok(),
  ).toBe(true);
  for (const i of [1, 2]) {
    expect(
      (
        await request.post(api + "gallery_items", {
          headers,
          data: {
            status: "published",
            visible: true,
            facility_id: room.id,
            file: room.hero_image,
            alt_text: "Prueba de galería " + i,
            sort: i,
          },
        })
      ).ok(),
    ).toBe(true);
  }
  await page.goto("/salones");
  await expect(page.locator("table")).toContainText("123,5 m²", {
    timeout: 15000,
  });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.goto("/salones/salon-josefina");
  await expect(page.locator("dl")).toContainText("123,5 m²");
  await page.locator(".album a").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog span")).toHaveText("2 de 2");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/salones/salon-vicente");
  await expect(page.locator(".album")).toHaveCount(0);
});
