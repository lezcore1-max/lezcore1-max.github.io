export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function getBasePath() {
  return process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, "") || "";
}

export function withBasePath(path: string) {
  const base = getBasePath();
  if (!path.startsWith("/")) return path;
  return `${base}${path}`;
}
