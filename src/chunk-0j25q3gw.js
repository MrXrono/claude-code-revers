// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr, NV, UJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Q1t, oM } from "/$bunfs/root/chunk-3qwvswtn.js";
import { zTa } from "/$bunfs/root/chunk-abj28dzx.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { W5a } from "/$bunfs/root/chunk-af3e88xz.js";
import { closeSync as d, openSync as p } from "fs";
import { devNull as c } from "os";
class m {
  line;
  renewedToken;
  madeNonDumpable = !1;
  asksEarlyDial = !1;
  earlyDial;
}
var Tee = new W(() => new m());
function hxi(n = 0) {
  {
    if (!process.argv.includes("--session-tunnel") || !sd()) return;
    nr(Tee).madeNonDumpable = W5a((l) => {
      t(`[session tunnel] ${l}`, { level: "warn" });
    });
    let o = Q1t(n, "the session tunnel's line of JSON") ?? void 0;
    nr(Tee).line = o;
    let u = p(c, "r");
    if (u !== n) d(u);
    let e;
    try {
      e = di(o ?? "null");
    } catch {
      e = null;
    }
    nr(Tee).asksEarlyDial = e?.early_dial === !0;
    let r = typeof e?.oauth_token === "string" ? e.oauth_token.trim() : "",
      s = typeof e?.agent_proxy_token === "string" ? e.agent_proxy_token.trim() : "";
    if (r !== "") oM(), NV(r), UJe("CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR");
    let a =
        typeof e?.env === "object" && e.env !== null && !Array.isArray(e.env)
          ? Object.entries(e.env)
          : [],
      i = {};
    for (let [l, f] of a) if (typeof f === "string") i[l] = f;
    return (
      zTa(i),
      t(
        `[session tunnel] the line has ${r === "" ? "no" : "an"} OAuth token, ${s === "" ? "no" : "an"} agent proxy token; variables: ${Object.keys(i).length} of ${a.length}`,
      ),
      s === "" ? void 0 : s
    );
  }
  return;
}
function gxi() {
  return nr(Tee).line;
}
function yxi() {
  let n = nr(Tee),
    o = n.line;
  return ((n.line = void 0), o);
}
export { Tee, hxi, gxi, yxi };
