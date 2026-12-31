export default {
  id: "cdr-inquiries",
  handler(router, { database }) {
    router.post("/", async (req, res) => {
      res.set("Cache-Control", "no-store");
      const user = req.accountability?.user;
      if (!user) return res.sendStatus(403);
      try {
        const allowed = await database("directus_users as u")
          .join("directus_roles as r", "r.id", "u.role")
          .where({
            "u.id": user,
            "u.status": "active",
            "r.name": "Lectura web CDR",
          })
          .first("u.id");
        if (!allowed) return res.sendStatus(403);
        const {
          reference_code,
          event_name,
          preferred_date,
          guests,
          space,
          full_name,
          phone,
          email,
          comments,
          consent,
        } = req.body;
        if (
          !consent ||
          !/^CDR-[a-f0-9]{32}$/.test(reference_code) ||
          !event_name ||
          !phone ||
          !full_name ||
          !Number.isInteger(guests) ||
          guests < 1
        )
          return res.sendStatus(400);
        const now = new Date();
        await database("inquiries")
          .insert({
            reference_code,
            status: "new",
            created_at: now,
            event_name,
            preferred_date: preferred_date || null,
            guests,
            space: space || null,
            full_name,
            phone,
            email: email || null,
            comments,
            privacy_consent_at: now,
            source: "home-2",
          })
          .onConflict("reference_code")
          .ignore();
        return res.sendStatus(204);
      } catch {
        return res.sendStatus(503);
      }
    });
  },
};
