// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { AM, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { rTt } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Kd, li, MWt, AGa, CGa, RGa } from "/$bunfs/root/chunk-km97xqf9.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { Lrn, yb } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kKe, tZr, Idt } from "/$bunfs/root/chunk-nkhw0hes.js";
import { ult, Pc, D$, fl, QO, B4, Rt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xp } from "/$bunfs/root/chunk-kfr5ym5a.js";
function IHe(e, r = !1, d = !1) {
  let l = !0;
  try {
    if (D$(e ?? s.ANTHROPIC_BASE_URL)) return !0;
    if (K()) return !1;
    let { machine: S, slot: c } = tZr(),
      a = MWt(S);
    l = a !== null;
    let h =
        a === null &&
        ((yb() === "helper" && !Lrn()) || (CGa() && (e !== void 0 || MWt(c ?? null) === null))),
      u = a ?? (h ? null : AGa());
    if (((l = u !== null), u === null)) return !1;
    let g = u.env ?? {},
      m = rTt((A) => (A === "ANTHROPIC_BASE_URL" ? void 0 : Si(g, A))),
      o = e ?? s.ANTHROPIC_BASE_URL,
      t = o && !Idt(o) ? o : R(c?.env ?? {}, d) || (m ? void 0 : R(g, d) || o);
    if (t ? Idt(t) : !m) return !1;
    let p = mn(),
      f = URL.parse(p.BASE_API_URL)?.origin;
    if (
      p.OAUTH_FILE_SUFFIX !== "-local-oauth" &&
      f &&
      f !== "null" &&
      t &&
      t === o &&
      URL.parse(t)?.origin === f
    )
      return !1;
    let { source: n } = fl(),
      _ = n === "CLAUDE_CODE_OAUTH_TOKEN" && QO() !== "env";
    if (
      (!r && !_ && !AM() && !B4() && n !== "claude.ai" && n !== "apiKeyHelper" && n !== "none") ||
      ult() ||
      Pc()
    )
      return !1;
    return (Xp(), li() === null);
  } catch {
    return (i(Error("Stored login check failed")), l);
  }
}
function gYe(e = s.ANTHROPIC_BASE_URL) {
  try {
    if (MWt(tZr().machine) !== null) return "admin";
    return D$(e) ? "organization_gateway" : (RGa() ?? "admin");
  } catch {
    return (i(Error("Stored login refusal reason failed")), "admin");
  }
}
async function E(e) {
  try {
    await gn(kKe(), e, () => Error("Stored login settle aborted"));
  } catch (r) {
    if (!e.aborted) throw r;
  }
}
async function Bte(e) {
  try {
    let r = e?.url ?? (e?.isFilesDial ? mn().BASE_API_URL : void 0);
    if (IHe(r, !0, e?.isFilesDial ?? !1) && !Kd() && (e !== void 0 || Rt()))
      await (e?.signal ? E(e.signal) : kKe());
  } catch {
    i(Error("Stored login settle failed"));
  }
}
function R(e, r) {
  return (
    Si(e, "ANTHROPIC_BASE_URL")?.trim() || (r ? Si(e, "CLAUDE_CODE_API_BASE_URL")?.trim() : void 0)
  );
}
export { IHe, gYe, Bte };
