import { it, expect } from "vitest";
import { previous } from "../../src/lib/seo";
it("apunta al slug vigente sin encadenar direcciones intermedias", () => {
  const rows = [{ slug: "actual", slug_history: "uno,dos" }];
  expect(previous(rows, "uno")).toBe("actual");
  expect(previous(rows, "dos")).toBe("actual");
  expect(previous(rows, "un")).toBeUndefined();
  expect(
    previous([...rows, { slug: "uno", slug_history: null }], "uno"),
  ).toBeUndefined();
});
