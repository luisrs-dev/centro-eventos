export function safe(url?: string | null) {
  if (!url || /[\\\s\x00-\x1F]/.test(url)) return "";
  if (/^\/(?!\/)|^#[a-z]/i.test(url)) return url;
  try {
    return new URL(url).protocol === "https:" ? url : "";
  } catch {
    return "";
  }
}
export function whatsapp(phone: string | null, subject = "") {
  const digits = phone?.replace(/[^0-9]/g, "");
  return digits && /^\d{8,15}$/.test(digits)
    ? "https://wa.me/" +
        digits +
        "?text=" +
        encodeURIComponent(
          "Hola, quisiera consultar " +
            (subject ? "por " + subject : "por un evento") +
            ".",
        )
    : "";
}
export function asset(id: string, width = 960) {
  return "/media/" + id + "?w=" + width;
}
