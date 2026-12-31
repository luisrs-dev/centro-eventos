import { z } from "zod";
import { localDate, move } from "../availability/dates";
const slug = z.string().regex(/^[a-z0-9-]{1,100}$/);
export const inquiry = z
  .object({
    id: z.uuidv4(),
    service: slug,
    date: z
      .union([z.literal(""), z.iso.date()])
      .refine(
        (date) =>
          !date ||
          (date > localDate() &&
            date.slice(0, 7) <= move(localDate().slice(0, 7), 18)),
      ),
    guests: z.number().int().positive().max(99999),
    space: z.union([slug, z.literal("")]),
    name: z.string().trim().min(2).max(100),
    phone: z
      .string()
      .trim()
      .max(24)
      .regex(/^\+?[\d ()-]+$/)
      .refine((p) => /^\d{8,15}$/.test(p.replace(/\D/g, ""))),
    email: z.union([z.literal(""), z.email().max(200)]),
    comments: z.string().trim().max(1200),
    consent: z.literal(true),
    website: z.literal(""),
  })
  .strict();
