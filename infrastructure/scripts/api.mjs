export const base =
  process.env.SETUP_DIRECTUS_URL ||
  "http://127.0.0.1:" + Number(process.env.CMS_PORT);
export function api(token) {
  return async (path, body, method = body ? "POST" : "GET") => {
    const res = await fetch(base + path, {
      method,
      headers: {
        ...(token ? { Authorization: "Bearer " + token } : {}),
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30000),
    });
    if (res.status === 204) return;
    const json = await res.json();
    if (!res.ok)
      throw Error(
        method +
          " " +
          path.split("?")[0] +
          " " +
          res.status +
          " " +
          json.errors?.[0]?.message,
      );
    return json.data;
  };
}
export async function login(email, password) {
  const { access_token } = await api()("/auth/login", { email, password });
  return api(access_token);
}
