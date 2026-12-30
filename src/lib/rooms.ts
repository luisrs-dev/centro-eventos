import type { Room, Content } from "./directus";
const number = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 2 });
const unit = (value: number | null | undefined, suffix: string) =>
  value && value > 0 ? number.format(value) + " " + suffix : "";
const yesNo = (v: string | null) =>
  v === "yes" ? "Sí" : v === "no" ? "No" : "";
export function facts(room: Room) {
  return {
    Superficie: unit(room.area_m2, "m²"),
    "Capacidad máxima": unit(room.confirmed_capacity, "personas"),
    Largo: unit(room.length_m, "m"),
    Ancho: unit(room.width_m, "m"),
    Altura: unit(room.height_m, "m"),
    "Con mesas": unit(room.banquet_capacity, "personas"),
    "Tipo auditorio": unit(room.auditorium_capacity, "personas"),
    Climatización: yesNo(room.climate),
    "Accesibilidad universal": yesNo(room.accessibility),
    Equipamiento: room.equipment?.trim() || "",
    Características: room.features?.trim() || "",
  };
}
export function pictures(data: Content, room: Room) {
  return data.gallery.filter(
    (g) =>
      g.facility_id === room.id &&
      g.file &&
      data.media.get(g.file)?.type.startsWith("image/"),
  );
}
export function cover(data: Content, room: Room) {
  const hero = room.hero_image && data.media.get(room.hero_image);
  return hero && !hero.title.startsWith("Ilustración referencial")
    ? room.hero_image
    : pictures(data, room)[0]?.file || room.hero_image;
}
