import { test, expect } from "@playwright/test";
test.use({ javaScriptEnabled: true });
test("portada alternativa y cotización flexible", async ({ page }) => {
  await page.goto("/home-2");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  for (const width of [1440, 820, 390]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.body.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  await page.selectOption("#buscar select", { index: 1 });
  await page.fill("#buscar [name=guests]", "25");
  await page.click("#buscar button");
  await expect(page.locator("dialog [name=guests]")).toHaveValue("25");
  await page.click("dialog [type=submit]");
  await expect(page.locator("dialog [name=phone]")).toBeVisible();
  if (
    process.env.CMS_PORT !== "18055" ||
    !process.env.COMPOSE_PROJECT_NAME?.startsWith("cdr-check-")
  )
    return;
  await page.fill("dialog [name=name]", "Prueba automática");
  await page.fill("dialog [name=phone]", "000000000");
  await page.check("dialog [name=consent]");
  const result = page.waitForResponse((r) =>
    r.url().endsWith("/api/inquiries"),
  );
  await page.click("dialog [type=submit]");
  const response = await result;
  expect(response.status()).toBe(201);
  const retry = await page.request.post("/api/inquiries", {
    headers: { Origin: new URL(page.url()).origin },
    data: response.request().postDataJSON(),
  });
  expect(await retry.json()).toEqual(await response.json());
});
