import { expect, it, vi } from "vitest";
import { cache } from "../../src/lib/cache";
it("agrupa consultas concurrentes y renueva al vencer", async () => {
  vi.useFakeTimers();
  try {
    const load = vi.fn(async () => 1);
    const get = cache(load, 60);
    expect(await Promise.all([get(), get()])).toEqual([1, 1]);
    await get();
    expect(load).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(60000);
    await get();
    expect(load).toHaveBeenCalledTimes(2);
  } finally {
    vi.useRealTimers();
  }
});
it("permite reintentar y no guarda errores", async () => {
  const get = cache(
    vi.fn().mockRejectedValueOnce(Error("CMS")).mockResolvedValue(2),
    60,
  );
  await expect(get()).rejects.toThrow("CMS");
  expect(await get()).toBe(2);
});
