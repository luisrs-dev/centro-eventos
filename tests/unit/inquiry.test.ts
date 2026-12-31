import { it, expect } from "vitest";
import { inquiry } from "../../src/features/boutique/inquiry";
it("acepta fecha flexible y exige consentimiento y datos válidos", () => {
  const data = {
    id: crypto.randomUUID(),
    service: "evento",
    space: "",
    name: "Prueba",
    phone: "000000000",
    date: "",
    guests: 12,
    email: "",
    website: "",
    comments: "",
    consent: true,
  };
  expect(inquiry.safeParse(data).success).toBe(true);
  for (const change of [
    { guests: 0 },
    { date: "2000-01-01" },
    { consent: false },
    { website: "spam" },
    { status: "confirmed" },
  ])
    expect(inquiry.safeParse({ ...data, ...change }).success).toBe(false);
});
