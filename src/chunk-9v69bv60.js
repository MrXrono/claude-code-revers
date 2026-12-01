// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { z7t } from "/$bunfs/root/chunk-zp3wmh4t.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Nv, hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { rrn } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { fIs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ql } from "/$bunfs/root/chunk-pdch4ewv.js";
import { readFile as c } from "fs/promises";
function F1i(r) {
  let e = z7t(),
    o = e?.serves?.(r) ? e.answers : void 0;
  return o && ((n, i) => o(new Request(n, i)));
}
async function sEr(r, e) {
  let o = await $1i(r);
  return e && o.tls ? { ...o, tls: ql(o.tls, "ca") } : o;
}
function mvl(r) {
  return fIs(r) ? { proxy: !1, redirect: "error" } : void 0;
}
async function $1i(r) {
  if (z7t()?.serves?.(r)) return { ...hd({ url: r }), proxy: !1, redirect: "error" };
  if (!Nv()) {
    let e = rrn();
    if (e.HTTPS_PROXY && URL.parse(r)?.protocol === "https:") {
      let o = { url: e.HTTPS_PROXY, noProxy: e.NO_PROXY },
        n = hd({ url: r, fallbackProxy: o });
      if (n.proxy === void 0 || !e.SSL_CERT_FILE) return n;
      let i;
      try {
        i = await c(e.SSL_CERT_FILE, "utf8");
      } catch (s) {
        t(
          `MCP agent-proxy fallback: failed to read CA bundle: ${s instanceof Error ? s.message : String(s)}`,
          { level: "warn" },
        );
      }
      return hd({ url: r, fallbackProxy: { ...o, ca: i } });
    }
  }
  return hd({ url: r });
}
export { F1i, sEr, mvl, $1i };
