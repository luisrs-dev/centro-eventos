import { useEffect, useState } from "react";
import { whatsapp } from "../../lib/links";
import { format, grid, move } from "./dates";
import type { CalendarData } from "./server";
import "./calendar.css";
type Option = { name: string; slug: string };
interface Props {
  room?: string;
  initial: CalendarData | null;
  first: string;
  services: Option[];
  phone: string | null;
  initialService: string;
  notice: string;
}
function Filter({
  title,
  options,
  value,
  change,
}: {
  title: string;
  options: Option[];
  value: string;
  change: (v: string) => void;
}) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => change(e.currentTarget.value)}>
        <option value="">Todas las opciones</option>
        {options.map((o) => (
          <option key={o.slug} value={o.slug}>
            {o.name}
          </option>
        ))}
      </select>
    </label>
  );
}
export default function Calendar({
  room,
  initial,
  first,
  services,
  phone,
  initialService,
  notice,
}: Props) {
  const [month, setMonth] = useState(first);
  const [service, setService] = useState(initialService);
  const [mode, setMode] = useState("");
  const [resource, setResource] = useState("");
  const [data, setData] = useState(initial);
  const [day, setDay] = useState("");
  const [version, refresh] = useState(0);
  const [state, setState] = useState(initial ? "ready" : "error");
  function reload() {
    setDay("");
    setState("loading");
    refresh((v) => v + 1);
  }
  useEffect(() => {
    if (!version) return;
    const controller = new AbortController();
    const q = new URLSearchParams({ month });
    if (service) q.set("service", service);
    if (resource) q.set("resource", resource);
    if (mode) q.set("mode", mode);
    fetch("/api/availability?" + q, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const result: CalendarData = await res.json();
        if (result.month !== month || !Array.isArray(result.days))
          throw Error();
        if (!controller.signal.aborted) {
          setData(result);
          setState("ready");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setState("error");
      });
    return () => controller.abort();
  }, [month, mode, resource, service, version]);
  const { dates, offset } = grid(month);
  const available = state === "ready" && data?.month === month ? data.days : [];
  const selected = day && available.includes(day) ? day : "";
  const context = [
    room,
    services.find((o) => o.slug === service)?.name,
    data?.resources.find((o) => o.slug === resource)?.name,
    data?.modes.find((o) => o.slug === mode)?.name,
  ]
    .filter(Boolean)
    .join(" · ");
  const link = whatsapp(
    phone,
    (context || "un evento") +
      (selected ? " el " + format(selected, true) : ""),
  );
  return (
    <div className="calendar">
      <section
        className="month-panel"
        aria-label="Calendario de disponibilidad"
      >
        <div className="month-nav">
          <button
            type="button"
            aria-label="Mes anterior"
            disabled={month === first}
            onClick={() => {
              setMonth(move(month, -1));
              reload();
            }}
          >
            ‹
          </button>
          <h2 aria-live="polite">{format(month)}</h2>
          <button
            type="button"
            aria-label="Mes siguiente"
            disabled={month === move(first, 18)}
            onClick={() => {
              setMonth(move(month, 1));
              reload();
            }}
          >
            ›
          </button>
        </div>
        <div className="month-grid" aria-busy={state === "loading"}>
          {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
            <span key={d}>{d}</span>
          ))}
          {dates.map((d, i) => {
            const open = available.includes(d);
            return (
              <button
                key={d}
                disabled={!open}
                type="button"
                style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                aria-label={format(d, true) + (open ? ", disponible" : "")}
                aria-pressed={selected === d}
                onClick={() => setDay(d)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div className="month-foot" role="status">
          {state === "loading" ? (
            "Consultando fechas…"
          ) : state === "error" ? (
            <>
              No se pudo consultar la disponibilidad.{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("");
                  setResource("");
                  reload();
                }}
              >
                Reintentar
              </button>
            </>
          ) : available.length ? (
            <span className="legend">Fechas disponibles</span>
          ) : (
            "No hay fechas publicadas para esta selección."
          )}
        </div>
      </section>
      <section className="consult">
        <h2>Planifica tu visita</h2>
        <Filter
          title="Tipo de evento"
          options={services}
          value={service}
          change={(v) => {
            setService(v);
            reload();
          }}
        />
        {!!data?.resources.length && (
          <Filter
            title="Espacio"
            options={data.resources}
            value={resource}
            change={(v) => {
              setResource(v);
              reload();
            }}
          />
        )}
        {!!data?.modes.length && (
          <Filter
            title="Modalidad"
            options={data.modes}
            value={mode}
            change={(v) => {
              setMode(v);
              reload();
            }}
          />
        )}
        <div aria-live="polite">
          {selected && <strong>{format(selected, true)}</strong>}
        </div>
        {link && (
          <a className="btn yellow" href={link}>
            {selected
              ? "Solicitar cotización por WhatsApp"
              : "Consultar por WhatsApp"}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        )}
        <p>{notice}</p>
      </section>
    </div>
  );
}
