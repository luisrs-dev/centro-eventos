import { homePath } from "../../src/lib/maintenance";
import { test, expect } from "@playwright/test";
import { loadEnvFile } from "node:process";
loadEnvFile();
test.use({ javaScriptEnabled: true, viewport: { width: 390, height: 840 } });
test("comodidades y opiniones publicadas en portada", async ({
  page,
  request,
}) => {
  test.skip(
    process.env.CMS_PORT !== "18055" ||
      !process.env.COMPOSE_PROJECT_NAME?.startsWith("cdr-check-"),
    "Solo en instancia temporal",
  );
  await page.goto(homePath);
  await expect(page.locator("#comodidades li")).toHaveCount(12);
  await expect(page.locator("#comodidades")).not.toContainText("Horno a leña");
  await expect(page.locator("#opiniones")).toHaveCount(0);
  const section = page.locator("#instalaciones");
  await expect(section.locator("h2")).toHaveText(
    "Todo lo que necesitas en un solo lugar",
  );
  await expect(section.locator("li svg[aria-hidden=true]")).toHaveCount(12);
  await expect(section.locator("li p")).toHaveCount(12);
  await expect(section.locator("li").first()).toContainText(
    "2 piscinas cercadas",
  );
  await expect(section.locator("li").last()).toContainText("09:00 a 21:00");
  await expect(section.locator("img,astro-island")).toHaveCount(0);
  for (const [width, columns] of [
    [1366, 4],
    [820, 3],
    [390, 2],
  ]) {
    await page.setViewportSize({ width, height: 840 });
    expect(
      await section
        .locator("ul")
        .evaluate(
          (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
        ),
    ).toBe(columns);
    expect(await section.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  }
  const base = "http://127.0.0.1:18055";
  const auth = await request.post(base + "/auth/login", {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });
  const headers = {
    Authorization: "Bearer " + (await auth.json()).data.access_token,
  };
  const items = base + "/items/amenities";
  const first = (
    await (
      await request.get(items + "?filter[icon][_eq]=pool", { headers })
    ).json()
  ).data[0];
  const patch = async (path: string, data: object) =>
    expect((await request.patch(path, { headers, data })).ok()).toBe(true);
  await patch(items + "/" + first.id, { visible: false });
  await page.reload();
  await expect(section.locator("li")).toHaveCount(11);
  await patch(items + "/" + first.id, { visible: true });
  await patch(base + "/items/home_page", { amenities_enabled: false });
  await page.reload();
  await expect(section).toHaveCount(0);
  await patch(base + "/items/home_page", { amenities_enabled: true });
  for (let i = 1; i <= 4; i++)
    expect(
      (
        await request.post(base + "/items/testimonials", {
          headers,
          data: {
            content: "Control de interfaz " + i,
            sort: i,
            status: i === 4 ? "draft" : "published",
            visible: true,
          },
        })
      ).ok(),
    ).toBe(true);
  await page.reload();
  await expect(page.locator("#opiniones li")).toHaveCount(3);
  await expect(page.locator("#opiniones")).not.toContainText(
    "Control de interfaz 4",
  );
  const active = page.locator("#opiniones [aria-current=true]");
  await page.getByLabel("Opinión siguiente").click();
  await expect(active).toHaveAttribute("aria-label", "Ir a la opinión 2");
  await page.setViewportSize({ width: 1366, height: 860 });
  await expect(page.locator("#opiniones .dots button")).toHaveCount(2);
  await page.getByLabel("Ir a la opinión 2").click();
  await expect(active).toHaveAttribute("aria-label", "Ir a la opinión 2");
  await page.getByLabel("Opinión anterior").click();
  await expect(active).toHaveAttribute("aria-label", "Ir a la opinión 1");
});
