// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lsn, qx } from "/$bunfs/root/chunk-fpen4vnx.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { eU, aO } from "/$bunfs/root/chunk-q25ar9dv.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { wJe } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Bae, iMe, OH, R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
var xrn = ["https_proxy", "HTTPS_PROXY", "http_proxy", "HTTP_PROXY"];
function uvd(e) {
  let n = xrn.find((o) => e[o]),
    t = n ? e[n] : void 0;
  return n && t ? { value: t, source: n } : void 0;
}
function l(e) {
  try {
    return new URL(e);
  } catch {
    return;
  }
}
function oNa(e) {
  let { no_proxy: n, NO_PROXY: t } = e;
  if (n && t && n !== t) return `${n},${t}`;
  return n || t;
}
function fvd(e) {
  return e.no_proxy === "*" || e.NO_PROXY === "*" ? "*" : oNa(e);
}
function g(e) {
  return (typeof e === "string" ? e : "")
    .toLowerCase()
    .split(/[,\s]+/)
    .filter(Boolean);
}
function Prn(e) {
  let n = l(e)?.hostname.toLowerCase() ?? "";
  return OH(n) || /^127(\.\d{1,3}){3}$/.test(n);
}
function pvd(e, n, { ranges: t = !1 } = {}) {
  if (n === "*") return !0;
  let o = l(e);
  if (!o) return !1;
  let r = o.hostname.toLowerCase(),
    a = o.protocol === "https:" || o.protocol === "wss:",
    s = `${r}:${o.port || (a ? "443" : "80")}`,
    c = r.replace(/^\[|\]$/g, ""),
    d = t && Bae(c) !== void 0;
  return g(n).some((i) => {
    if (d) {
      let u = Bae(i);
      if (iMe(c, u ? `${i}/${u.length * 8}` : i)) return !0;
    }
    if (i.includes(":")) return s === i;
    return i.startsWith(".") ? r === i.slice(1) || r.endsWith(i) : r === i;
  });
}
function mvd(e, n) {
  let t = l(e);
  if (!t) return !1;
  let o = t.hostname.replace(/^\[|\]$/g, "").replace(/(^|[^.])\.+$/, "$1"),
    r = t.port || "443";
  return g(n).some((a) => {
    let s = /^(\[.*\]|[^:]*):(\d+)$/.exec(a);
    if (s && s[2] !== r) return !1;
    let c = (s?.[1] ?? a).replace(/^\[|\]$/g, "").replace(/(^|[^.])\.+$/, "$1");
    return /^[*.]/.test(c) ? o.endsWith(c.replace(/^\*/, "")) : o === c || (R_(o) && R_(c));
  });
}
import { exec as R } from "child_process";
import { homedir as _ } from "os";
var P = new Set([...lsn, "AWS_BEARER_TOKEN_BEDROCK", "INPUT_AWS_BEARER_TOKEN_BEDROCK", ...wJe]),
  h = null;
function hvd(e) {
  h = e;
}
async function Orn() {
  {
    if (eU().profile === void 0) return;
    let { externalDataInterceptor: e } = await import("/$bunfs/root/chunk-xvmbcmet.js").then((m) =>
      Et(m.default, 1),
    );
    e.getTokenRecord().exec = x;
  }
}
function x(e, ...n) {
  let t = n.length === 1 ? n[0] : n[1],
    o = n.length === 1 ? {} : n[0];
  import("/$bunfs/root/chunk-xvmbcmet.js")
    .then((m) => Et(m.default, 1))
    .then(({ parseKnownFiles: r }) => r({}))
    .then((r) => {
      let a = new Set(),
        s = eU().profile,
        c = !1;
      while (!c && s !== void 0 && !a.has(s))
        a.add(s), (c = r[s]?.credential_process === e), (s = r[s]?.source_profile);
      if (c) {
        let d = h;
        if (d === null)
          throw Error(
            "Claude Code did not run the organization's AWS credential_process: an internal list of environment variables to remove from it was not set up. This is a bug in Claude Code.",
          );
        aO(() => {
          let i = { ...process.env },
            u = new Set([...P, ...d().map(qx)]);
          for (let f of Object.keys(i)) if (u.has(qx(f))) delete i[f];
          let p = _();
          if (E() !== "windows") i.HOME ||= p;
          m(e, { cwd: p, env: i }, t);
        });
      } else m(e, o, t);
    })
    .catch((r) => t(H(r), { stdout: "", stderr: "" }));
}
function m(e, n, t) {
  aA(), R(e, { ...n, windowsHide: !0 }, (o, r, a) => t(o, { stdout: r, stderr: a }));
}
export { xrn, uvd, oNa, fvd, Prn, pvd, mvd, hvd, Orn };
