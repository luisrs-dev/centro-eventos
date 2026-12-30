export async function seedRooms(request) {
  const home = await request("/items/home_page");
  if (home.seed_version !== "4.1") return;
  const list = await request(
    "/items/facilities?fields=id,slug,slug_history&limit=-1",
  );
  for (const slug of ["salon-josefina", "salon-vicente"]) {
    const entry =
      list.find((f) => f.slug === slug) ??
      list.find((f) => f.slug_history?.split(",").includes(slug));
    if (entry)
      await request(
        "/items/facilities/" + entry.id,
        { is_room: true },
        "PATCH",
      );
  }
  const presets = await request(
    "/presets?filter[collection][_eq]=facilities&limit=-1",
  );
  if (!presets.some((p) => p.bookmark === "Salones" && !p.user && !p.role))
    await request("/presets", {
      collection: "facilities",
      bookmark: "Salones",
      layout: "tabular",
      filter: { is_room: { _eq: true } },
      layout_query: {
        tabular: {
          fields: [
            "name",
            "confirmed_capacity",
            "area_m2",
            "status",
            "visible",
          ],
          sort: ["sort"],
        },
      },
    });
  const nav = await request("/items/navigation?sort=sort,id&limit=-1");
  if (!nav.some((n) => n.url === "/salones")) {
    const pos = nav.findIndex(
      (n) => n.url === "/instalaciones" || n.url === "/#instalaciones",
    );
    const sort = pos < 0 ? nav.length : (nav[pos].sort ?? pos);
    for (const n of nav
      .filter((n) => n.sort != null && n.sort >= sort)
      .reverse())
      await request("/items/navigation/" + n.id, { sort: n.sort + 1 }, "PATCH");
    await request("/items/navigation", {
      label: "Salones",
      url: "/salones",
      status: "published",
      location: "header",
      visible: true,
      sort,
    });
  }
  await request(
    "/items/home_page",
    {
      rooms_title: "Un salón para cada celebración",
      rooms_description:
        "Conoce los salones del complejo y elige el espacio para tu evento en Linares.",
      rooms_enabled: true,
      seed_version: "4.2",
    },
    "PATCH",
  );
}
