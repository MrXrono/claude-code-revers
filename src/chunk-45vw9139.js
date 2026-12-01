// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Y5, DI } from "/$bunfs/root/chunk-7cyeav73.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function tOt(a) {
  if (!a) return { type: "menu" };
  let e = a.trim().split(/\s+/);
  switch (e[0]?.toLowerCase()) {
    case "help":
    case "--help":
    case "-h":
      return { type: "help" };
    case "list":
    case "ls": {
      let r = e.slice(1).find((t) => t === "--enabled" || t === "--disabled");
      if (r) return { type: "list", filter: r === "--enabled" ? "enabled" : "disabled" };
      return { type: "list" };
    }
    case "install":
    case "i": {
      let r = p(e.slice(1));
      if (r) return r;
      let t = e[1];
      if (!t) return { type: "install" };
      let n = t.lastIndexOf("@");
      if (n > 0) {
        let c = t.slice(0, n),
          i = t.slice(n + 1);
        return { type: "install", plugin: c, marketplace: i };
      }
      if (
        !t.startsWith("@") &&
        (t.startsWith("http://") ||
          t.startsWith("https://") ||
          t.startsWith("file://") ||
          t.includes("/") ||
          t.includes("\\"))
      )
        return { type: "install", marketplace: t };
      return { type: "install", plugin: t };
    }
    case "manage":
      return { type: "manage", plugin: e[1] };
    case "stats": {
      if (Y5()) return { type: "stats" };
      return { type: "menu" };
    }
    case "directory":
    case "search": {
      if (DI()) return { type: "directory", query: e.slice(1).join(" ").trim() || void 0 };
      return { type: "menu" };
    }
    case "uninstall":
      return { type: "uninstall", plugin: e[1] };
    case "enable":
      return { type: "enable", plugin: e[1] };
    case "disable":
      return { type: "disable", plugin: e[1] };
    case "configure":
    case "config":
      return { type: "configure", plugin: e[1] };
    case "validate":
      return { type: "validate", path: e.slice(1).join(" ").trim() || void 0 };
    case "tag": {
      let r = new Set(["--push", "--dry-run", "--force", "-f"]),
        t = e.slice(1),
        n = t.filter((i) => i.startsWith("-")),
        l = t.filter((i) => !i.startsWith("-")),
        c = n.find((i) => !r.has(i)) ?? l[1];
      return {
        type: "tag",
        path: l[0],
        push: n.includes("--push"),
        dryRun: n.includes("--dry-run"),
        force: n.includes("--force") || n.includes("-f"),
        ...(c !== void 0 && { unknownFlag: c }),
      };
    }
    case "marketplace":
    case "market": {
      let r = e[1]?.toLowerCase(),
        t = e.slice(2).join(" ");
      switch (r) {
        case "add":
          return { type: "marketplace", action: "add", target: t };
        case "remove":
        case "rm":
          return { type: "marketplace", action: "remove", target: t };
        case "update":
          return { type: "marketplace", action: "update", target: t };
        case "list":
          return { type: "marketplace", action: "list" };
        default:
          return { type: "marketplace" };
      }
    }
    default:
      return { type: "menu" };
  }
}
var u = "/plugin install <plugin> --marketplace <source>";
function p(a) {
  let e = a.findIndex((n) => n === "--marketplace" || n.startsWith("--marketplace="));
  if (e === -1) return;
  let s = L(a, e),
    r = s !== "--marketplace",
    t = eLi({
      plugins: a.filter((n, l) => l !== e && (r || l !== e + 1)),
      marketplaceSource: r ? s.slice(14) : a[e + 1],
      commandLine: u,
    });
  return "usageError" in t
    ? { type: "usage-error", message: t.usageError }
    : { type: "install-from-source", ...t };
}
function eLi({ plugins: a, marketplaceSource: e, commandLine: s }) {
  if (!e || e.startsWith("-"))
    return {
      usageError: `--marketplace needs a marketplace source (owner/repo or a URL). Usage: ${s}`,
    };
  let r = a[0];
  if (a.length !== 1 || !r || r.startsWith("-"))
    return { usageError: `--marketplace needs exactly one plugin name. Usage: ${s}` };
  if (r.lastIndexOf("@") > 0)
    return { usageError: `Name the marketplace once: <plugin>@<marketplace>, or ${s}` };
  return { plugin: r, marketplaceSource: e };
}
function x_r({ plugin: a, marketplaceSource: e }) {
  return `/plugin install ${a} --marketplace ${e}`;
}
export { tOt, eLi, x_r };
