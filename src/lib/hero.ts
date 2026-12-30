export const videoTypes = new Set(["video/mp4", "video/webm"]);
export function heroMedia(
  h: Record<string, string>,
  media: ReadonlyMap<string, { type: string }>,
) {
  const image = (id: string) =>
    media.get(id)?.type.startsWith("image/") ? id : undefined;
  const mobile = image(h.hero_mobile_image);
  const cover = image(h.hero_image) || mobile;
  const poster = image(h.hero_video_poster);
  const video = videoTypes.has(media.get(h.hero_video)?.type || "")
    ? h.hero_video
    : undefined;
  return { video, poster: poster || cover, cover: cover || poster, mobile };
}
