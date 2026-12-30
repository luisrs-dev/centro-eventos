import { it, expect } from "vitest";
import { heroMedia } from "../../src/lib/hero";
const fields = {
  hero_video: "clip",
  hero_image: "photo",
  hero_mobile_image: "mobile",
  hero_video_poster: "poster",
};
const picture = { type: "image/jpeg" };
it("prioriza un video publicado y usa la foto si falta el póster", () => {
  const files = new Map([
    ["clip", { type: "video/mp4" }],
    ["photo", picture],
  ]);
  expect(heroMedia(fields, files)).toMatchObject({
    video: "clip",
    poster: "photo",
    cover: "photo",
  });
  files.set("poster", picture);
  expect(heroMedia(fields, files).poster).toBe("poster");
});
it("descarta videos privados o incompatibles y aprovecha la foto móvil", () => {
  const files = new Map([["mobile", picture]]);
  expect(heroMedia(fields, files)).toMatchObject({
    video: undefined,
    cover: "mobile",
  });
  files.set("clip", { type: "video/quicktime" });
  expect(heroMedia(fields, files).video).toBeUndefined();
});
