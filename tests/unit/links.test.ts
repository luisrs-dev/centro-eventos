import { expect, it } from "vitest";
import { safe, whatsapp } from "../../src/lib/links";
it("acepta enlaces internos y HTTPS y rechaza esquemas ejecutables", () => {
  for (const url of [
    "//host",
    "javascript:alert(1)",
    "/\\host",
    "data:text/html,test",
    "http://host",
  ])
    expect(safe(url)).toBe("");
  for (const url of ["/#contacto", "https://example.com"])
    expect(safe(url)).toBe(url);
});
it("conserva el contexto de la consulta y omite teléfonos inválidos", () => {
  expect(whatsapp(null)).toBe("");
  expect(
    new URL(whatsapp("+56 9 1111 2222", "Salón & jardín")).searchParams.get(
      "text",
    ),
  ).toContain("Salón & jardín");
});
