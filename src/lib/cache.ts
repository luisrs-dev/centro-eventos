export function cache<T>(load: () => Promise<T>, seconds: number) {
  let entry: { value: T; until: number } | undefined;
  let pending: Promise<T> | undefined;
  return async () => {
    if (entry && Date.now() < entry.until) return entry.value;
    pending ??= load()
      .then((value) => {
        entry = { value, until: Date.now() + seconds * 1000 };
        return value;
      })
      .finally(() => {
        pending = undefined;
      });
    return pending;
  };
}
