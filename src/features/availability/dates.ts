export const zone = "America/Santiago";
export function localDate(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: zone }).format(now);
}
export function move(month: string, offset: number) {
  const date = new Date(month + "-01T12:00:00Z");
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}
export function grid(month: string) {
  const start = new Date(month + "-01T12:00:00Z");
  const length =
    new Date(move(month, 1) + "-01T00:00:00Z").getTime() -
    new Date(month + "-01T00:00:00Z").getTime();
  return {
    offset: (start.getUTCDay() + 6) % 7,
    dates: Array.from(
      { length: length / 86400000 },
      (_, i) => month + "-" + String(i + 1).padStart(2, "0"),
    ),
  };
}
export function format(value: string, day = false) {
  return new Intl.DateTimeFormat("es-CL", {
    timeZone: zone,
    month: "long",
    year: "numeric",
    ...(day ? { day: "numeric" } : {}),
  }).format(new Date(value + (day ? "" : "-01") + "T12:00:00Z"));
}
