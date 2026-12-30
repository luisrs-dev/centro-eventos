import { it, expect } from "vitest";
import { grid, move, localDate } from "../../src/features/availability/dates";
import { validQuery } from "../../src/features/availability/server";
it("mantiene el día civil chileno incluso al cambiar el desfase", () => {
  expect(localDate(new Date("2026-01-01T02:59:00Z"))).toBe("2025-12-31");
  expect(localDate(new Date("2026-01-01T03:00:00Z"))).toBe("2026-01-01");
  expect(localDate(new Date("2026-07-01T03:30:00Z"))).toBe("2026-06-30");
  expect(localDate(new Date("2026-07-01T04:00:00Z"))).toBe("2026-07-01");
});
it("ordena desde lunes y cambia de mes sin perder días", () => {
  expect(grid("2024-02").dates).toHaveLength(29);
  expect(grid("2027-02").offset).toBe(0);
  expect(grid("2026-09").dates).toHaveLength(30);
  expect(move("2026-12", 1)).toBe("2027-01");
});
it("acota las consultas al mes vigente y los 18 siguientes", () => {
  const month = localDate().slice(0, 7);
  for (const n of [-1, 0, 18, 19])
    expect(validQuery(new URLSearchParams({ month: move(month, n) }))).toBe(
      n >= 0 && n <= 18,
    );
  for (const q of ["&month=" + month, "&extra=1", "&mode=..."])
    expect(validQuery(new URLSearchParams("month=" + month + q))).toBe(false);
});
