// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Qo, Sy, Lw } from "/$bunfs/root/chunk-8e8ebty4.js";
import { P_, kg, cC } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ree, wln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { vfo, WIe, Nct, MNn, li, IZo } from "/$bunfs/root/chunk-km97xqf9.js";
import { oO } from "/$bunfs/root/chunk-gw64qn0z.js";
import { uKe } from "/$bunfs/root/chunk-7yhstyjw.js";
var cKe = "claude-cli";
function E(e, { allowNewlineAndTab: r = !1 } = {}) {
  for (let t = 0; t < e.length; t++) {
    let i = e.charCodeAt(t);
    if (i <= 31 || (i >= 127 && i <= 159)) {
      if (r && (i === 10 || i === 9)) continue;
      return !0;
    }
  }
  return !1;
}
var I = /^[\w.-]+\/[\w.-]+$/,
  g = 5000,
  w = 4096,
  y = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/,
  O =
    /^(?:https:\/\/\w[\w.-]*(?::\d{1,5})?(?:\/[\w.~:/+-]*)?|\w[\w-]{0,63}@\w[\w.-]*:[\w.~:/+-]+)$/,
  L = /^\w[\w./-]{0,127}$/,
  k = 256,
  R = uKe.repo;
function mLa(e, r = cC) {
  if (Qo(e) || Lw(e))
    throw Error(`Invalid cwd in deep link: UNC / network paths are not supported, got "${e}"`);
  if (Sy(e))
    throw new A(
      `Invalid cwd in deep link: parent-directory segments are not supported, got "${e}"`,
      "Invalid cwd in deep link: parent-directory segments are not supported",
    );
  if (!e.startsWith("/") && !/^[a-zA-Z]:[/\\]/.test(e))
    throw Error(`Invalid cwd in deep link: must be an absolute path, got "${e}"`);
  if (E(e)) throw Error("Deep link cwd contains disallowed control characters");
  if (
    new RegExp(
      `(?![\\u200C\\u200D\\uFE00-\\uFE0F\\u{E0100}-\\u{E01EF}])[${ree}\\u2028\\u2029\\u2800]`,
      "u",
    ).test(e)
  )
    throw Error("Deep link cwd contains invisible or bidirectional control characters");
  if (e.length > w) throw Error(`Deep link cwd exceeds ${w} characters (got ${e.length})`);
  if (kg(r, e, P_()) !== void 0)
    throw new A(
      `Invalid cwd in deep link: the path resolves through a network link, or through a folder or link that could not be checked, got "${e}"`,
      "Invalid cwd in deep link: the path resolves through a network link or could not be checked",
    );
}
function hLa(e) {
  let r = wln(e).replace(
    /\r\n?/g,
    `
`,
  );
  if (E(r, { allowNewlineAndTab: !0 }))
    throw Error("Deep link query contains disallowed control characters");
  if (r.length > g) throw Error(`Deep link query exceeds ${g} characters (got ${r.length})`);
  return r;
}
function gLa(e) {
  if (!y.test(e))
    throw Error(
      'Invalid plugin in deep link: expected a plugin name of ASCII letters, digits, ".", "_" and "-" (at most 100 characters)',
    );
}
function Xon(e) {
  if (e.length > k)
    throw new A(
      `Deep link marketplace exceeds ${k} characters (got ${e.length})`,
      "Deep link marketplace exceeds the length limit",
    );
  let r = e.indexOf("#"),
    t = r === -1 ? e : e.slice(0, r),
    i = r === -1 ? void 0 : e.slice(r + 1),
    l = t.indexOf("@");
  if (i === void 0 && l !== -1 && !t.includes(":")) (i = t.slice(l + 1)), (t = t.slice(0, l));
  if (t.includes("%"))
    throw Error(
      "Invalid marketplace in deep link: percent-encoded characters are not allowed in the source",
    );
  if (!vfo.test(t) && !O.test(t))
    throw Error(
      'Invalid marketplace in deep link: expected a GitHub "owner/repo", an https:// URL, or a git SSH URL like git@host:owner/repo.git',
    );
  if (/(?:^|[/:])\.\.?(?=[/:]|$)/.test(t) || t.replace(/^https:\/\//, "").includes("//"))
    throw Error(
      'Invalid marketplace in deep link: ".", ".." and empty path segments are not allowed',
    );
  if (i !== void 0 && !L.test(i))
    throw Error(
      'Invalid marketplace in deep link: the git ref after "#" or "@" may only contain letters, digits, ".", "_", "-" and "/"',
    );
  if (i !== void 0 && MNn(t))
    throw Error(
      "Invalid marketplace in deep link: an Anthropic marketplace can't be pinned to a git ref",
    );
}
function $wd(e) {
  let r = e.startsWith(`${cKe}://`)
    ? e
    : e.startsWith(`${cKe}:`)
      ? e.replace(`${cKe}:`, `${cKe}://`)
      : null;
  if (!r) throw Error(`Invalid deep link: expected ${cKe}:// scheme, got "${e}"`);
  let t;
  try {
    t = new URL(r);
  } catch {
    throw Error(`Invalid deep link URL: "${e}"`);
  }
  if (t.hostname === "install-plugin") {
    if (t.hash)
      throw Error(
        'Invalid deep link: install-plugin has a raw "#"; encode a marketplace ref as %23 (marketplace=owner/repo%23v1)',
      );
    let d = t.searchParams.get("plugin");
    if (!d) throw Error("Invalid deep link: install-plugin requires a plugin parameter");
    gLa(d);
    let o = t.searchParams.get("marketplace") ?? R;
    return (Xon(o), { action: "install-plugin", plugin: d, marketplace: o });
  }
  if (t.hostname !== "open") throw Error(`Unknown deep link action: "${t.hostname}"`);
  let i = t.searchParams.get("cwd") ?? void 0,
    l = t.searchParams.get("repo") ?? void 0,
    n = t.searchParams.get("q");
  if (i) mLa(i);
  if (l && !I.test(l)) throw Error(`Invalid repo in deep link: expected "owner/repo", got "${l}"`);
  let s;
  if (n && n.trim().length > 0) s = hLa(n.trim());
  return { action: "open", query: s, cwd: i, repo: l };
}
var _ = 100,
  x = /^[0-9a-f]{40}$/i;
async function N6d(e, r) {
  {
    let t = new Map(),
      i = new Map();
    for (let n of e) {
      let s = n.source === "url" ? void 0 : n.ref,
        d =
          n.source === "github"
            ? `${n.repo}${s === void 0 ? "" : `@${s}`}`
            : `${n.url}${s === void 0 ? "" : `#${s}`}`,
        o;
      if (n.credentialKind === "credentialHelper") o = "needing a command to get a credential";
      else if (n.credentialKind === "inferenceCredential")
        o = "needing the credential for model requests";
      else if (n.source === "url" && n.credentialKind === "userGit")
        o = "needing your git credential at a URL";
      else if (n.source === "url" && n.manifestSha256 !== void 0) o = "pinned to a manifest hash";
      else if (n.source !== "url" && n.path !== void 0) o = "in a subfolder";
      else if (x.test(s ?? "")) o = "pinned to a commit";
      else
        try {
          if (/[#@]/.test(n.source === "github" ? n.repo : n.url)) throw Error();
          Xon(d);
        } catch {
          o = "with an address or ref in a form that a terminal doesn't take";
        }
      let p = o === void 0 ? await WIe(d) : null,
        u = p !== null && !("error" in p) && p.source === n.source ? p : null,
        f = n.source === "url" ? null : Nct(n.source === "github" ? n.repo : n.url),
        h = f === null ? d : `${f}@${s ?? ""}`;
      if (u !== null) {
        if (t.has(h)) continue;
        if (t.size < _) {
          t.set(h, { address: d, source: u });
          continue;
        }
        o = `past the ${_} that a terminal offers`;
      }
      (o ??=
        'at an address that a terminal reads as another kind of source (for example, a git address with no ".git")'),
        i.set(o, (i.get(o) ?? 0) + 1);
    }
    let l = Array.isArray(r) ? r.length - e.length : Number(r !== void 0 && r !== null);
    if (l > 0) i.set("that couldn't be read", l);
    if (i.size === 0) {
      if (t.size > 0) c("hybrid_plugin_marketplaces");
      return { offered: [...t.values()], leftOut: null };
    }
    if (t.size === 0) m("hybrid_plugin_marketplaces", "none_offered");
    else a("hybrid_plugin_marketplaces", "left_out");
    return {
      offered: [...t.values()],
      leftOut: `a terminal session doesn't offer every plugin marketplace your organization listed in the admin console; ask an administrator about these: ${[...i].map(([n, s]) => `${s} ${n}`).join(", ")}`,
    };
  }
  return { offered: [], leftOut: null };
}
async function yLa(e = !0) {
  if (li() !== null) {
    if (e) await oO.wait?.();
    return IZo();
  }
  return [];
}
export { cKe, mLa, hLa, gLa, Xon, $wd, N6d, yLa };
