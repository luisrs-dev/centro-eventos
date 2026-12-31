export const maintenance = process.env.MAINTENANCE !== "false";
export const homePath = maintenance ? "/home" : "/";
export function homeLink(url: string) {
  return url === "/" || url.startsWith("/#") ? homePath + url.slice(1) : url;
}
