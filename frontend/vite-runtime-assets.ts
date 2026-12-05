import type { Plugin } from "vite";

export default function runtimeAssets(): Plugin {
  return {
    name: "runtime-assets",
    enforce: "post",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        // Make Vite's generated URLs inert until the inline deployment config is read.
        html = html.replace(/<(?:script|link)\b[^>]*>/g, (tag) =>
          tag.replace(/\s(src|href)=(["'])(?:\.\/|\/(?!\/))([^"']+)\2/, ' data-runtime-$1="$3"'),
        );
        return {
          html,
          tags: [{
            tag: "script",
            injectTo: "body",
            children: String.raw`
(() => {
  const config = window.CONFIG || {};
  const basePath = "/" + (config.base_path || "").trim().replace(/^\/+|\/+$/g, "");
  const base = new URL((config.cdn?.trim() || basePath).replace(/\/+$/, "") + "/", new URL("/", location.href));

  for (const link of document.querySelectorAll("link[data-runtime-href]")) {
    if (link.rel === "manifest" && (config.cdn?.trim() || config.api?.trim() || basePath !== "/")) {
      link.remove();
      continue;
    }
    link.href = new URL(link.dataset.runtimeHref, base).href;
  }
  for (const original of document.querySelectorAll("script[data-runtime-src]")) {
    const script = document.createElement("script");
    for (const { name, value } of original.attributes) {
      if (name !== "data-runtime-src") script.setAttribute(name, value);
    }
    script.src = new URL(original.dataset.runtimeSrc, base).href;
    original.replaceWith(script);
  }
})();
`,
          }],
        };
      },
    },
  };
}
