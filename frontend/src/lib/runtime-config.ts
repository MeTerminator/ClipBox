const config = window.CONFIG;
export const basePath = "/" + (config?.base_path || "").trim().replace(/^\/+|\/+$/g, "");
export const cdn = config?.cdn?.trim() || "";
export const apiBase = config?.api?.trim() || "";

export function deploymentURL(path: string, base: string) {
  if (/^(?:https?:)?\/\//i.test(path)) return path;
  const root = new URL(base.replace(/\/+$/, "") + "/", new URL("/", window.location.href));
  return new URL(path.replace(/^\/+/, ""), root).href;
}

export function assetURL(path: string) {
  return deploymentURL(path, cdn || basePath);
}
