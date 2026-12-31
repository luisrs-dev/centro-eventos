import { inquiry } from "./inquiry";
import { format } from "../availability/dates";
const dialog = document.querySelector<HTMLDialogElement>("#solicitud")!;
const finder = document.querySelector<HTMLFormElement>("#buscar")!;
const form = dialog.querySelector("form")!;
const field = (name: string) =>
  form.elements.namedItem(name) as HTMLInputElement;
const success = dialog.querySelector<HTMLElement>("#success")!;
const error = dialog.querySelector("#error")!;
const status = dialog.querySelector("#availability")!;
const back = dialog.querySelector<HTMLButtonElement>("#back")!;
const submit = form.querySelector<HTMLButtonElement>("[type=submit]")!;
const titles = [
  "¿Qué vas a celebrar?",
  "Organiza tu jornada",
  "¿Cómo te contactamos?",
];
let step = 0,
  id = crypto.randomUUID(),
  busy = false,
  request = 0;
function track(event: string) {
  const analytics = window as Window & {
    gtag?: (cmd: string, event: string) => void;
    analyticsConsent?: boolean;
  };
  if (analytics.analyticsConsent === true) analytics.gtag?.("event", event);
}
function show(value: number) {
  step = value;
  error.textContent = "";
  form.querySelectorAll("fieldset").forEach((f, i) => {
    f.disabled = f.hidden = i !== step;
  });
  dialog.querySelector("#avance")!.textContent =
    "Cotización · Paso " + (step + 1) + " de 3";
  dialog.querySelector("#paso")!.textContent = titles[step];
  back.hidden = !step;
  submit.textContent = step < 2 ? "Continuar" : "Solicitar cotización";
  dialog.scrollTop = 0;
  if (step === 1) void checkDate();
}
async function checkDate() {
  const key = ++request;
  const day = field("date").value;
  if (!day) {
    status.textContent = "Sin fecha definida. Podemos sugerirte alternativas.";
    return true;
  }
  status.textContent = "Consultando disponibilidad…";
  try {
    const r = await fetch(
      "/api/availability?" +
        new URLSearchParams({
          month: day.slice(0, 7),
          service: field("service").value,
        }),
    );
    if (!r.ok) throw Error();
    const available = (await r.json()).days.includes(day);
    if (key !== request) return false;
    status.textContent = available
      ? "Fecha disponible para consultar."
      : "Elige otra fecha o borra la selección para pedir alternativas.";
    return available;
  } catch {
    if (key === request)
      status.textContent =
        "No pudimos revisar la agenda. Reintenta o deja la fecha en blanco.";
    return false;
  }
}
function open(service = "", space = "", search = false) {
  if (busy) return;
  if (!success.hidden) {
    form.reset();
    id = crypto.randomUUID();
    success.hidden = true;
    form.hidden = false;
  }
  if (service) field("service").value = service;
  field("space").value = space;
  if (search)
    for (const k of ["date", "guests"])
      field(k).value = String(new FormData(finder).get(k) || "");
  show(service ? 1 : 0);
  dialog.showModal();
  track("start_quotation");
}
finder.onsubmit = (e) => {
  e.preventDefault();
  open(String(new FormData(finder).get("service")), "", true);
};
document.querySelectorAll<HTMLElement>("[data-quote]").forEach(
  (el) =>
    (el.onclick = (e) => {
      e.preventDefault();
      open(el.dataset.quote, el.dataset.space);
    }),
);
dialog.querySelector<HTMLButtonElement>(".close")!.onclick = () =>
  dialog.close();
back.onclick = () => {
  if (!busy) show(step - 1);
};
field("date").onchange = () => void checkDate();
form.onsubmit = async (e) => {
  e.preventDefault();
  if (busy) return;
  busy = true;
  submit.disabled = true;
  error.textContent = "";
  try {
    if (!step) {
      show(1);
      return;
    }
    if (step === 1) {
      if (await checkDate()) show(2);
      return;
    }
    const raw = Object.fromEntries(
      [
        "service",
        "date",
        "space",
        "name",
        "email",
        "phone",
        "comments",
        "website",
      ].map((k) => [k, field(k).value]),
    );
    const parsed = inquiry.safeParse({
      ...raw,
      guests: Number(field("guests").value),
      consent: field("consent").checked,
      id,
    });
    if (!parsed.success) {
      error.textContent =
        "Revisa el nombre, el teléfono (8 a 15 dígitos) y el correo.";
      return;
    }
    const r = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    const result = await r.json();
    if (!r.ok) {
      if (r.status === 409) show(1);
      error.textContent = result.message;
      return;
    }
    const service = (field("service") as unknown as HTMLSelectElement)
      .selectedOptions[0].text;
    const message =
      "Hola, quisiera continuar con mi solicitud " +
      result.reference +
      " para " +
      service +
      (raw.date ? " el " + format(raw.date, true) : " (fecha por definir)") +
      ".";
    success.querySelector("#reference")!.textContent =
      "Referencia · " + result.reference;
    const chat = success.querySelector("a")!;
    chat.hidden = !dialog.dataset.phone;
    chat.href =
      "https://wa.me/" +
      dialog.dataset.phone +
      "?text=" +
      encodeURIComponent(message);
    form.hidden = true;
    success.hidden = false;
    dialog.setAttribute("aria-labelledby", "success");
    track("submit_quotation");
  } catch {
    error.textContent = "No pudimos confirmar el envío. Vuelve a intentarlo.";
  } finally {
    busy = false;
    submit.disabled = false;
  }
};
document
  .querySelectorAll('a[href^="https://wa.me/"],#success a')
  .forEach((a) => a.addEventListener("click", () => track("click_whatsapp")));
const selected = new URLSearchParams(location.search).get("service");
if (
  selected &&
  Array.from(finder.querySelectorAll("option")).some(
    (o) => o.value === selected,
  )
)
  open(selected);
