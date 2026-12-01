// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-dp4gr656.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-we8hdwty.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-c0s22hs4.js";
import "/$bunfs/root/chunk-d7efc7v9.js";
import "/$bunfs/root/chunk-9vsf23pf.js";
import { Zd } from "/$bunfs/root/chunk-146dcaqz.js";
import "/$bunfs/root/chunk-bsm28qf6.js";
import "/$bunfs/root/chunk-n0k9zr9k.js";
import "/$bunfs/root/chunk-8y769kdp.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
function c(t, o, a, d) {
  let e = (i, r) => typeof i === "string" && typeof r === "string" && i === a(r),
    s = e(t.saved_pages_dir, o)
      ? `[A quickstart in this conversation saved reference pages of this type on disk in ${Cr([t.saved_pages_dir])}; its result lists them, so those are not attached here.]`
      : "";
  if (t.not_listed === !0)
    return s === ""
      ? ""
      : `

${s}`;
  let n = s === "" ? "" : ` ${s}`;
  if (typeof t.saved_system === "string" && e(t.saved_system_dir, t.saved_system))
    return `

[A quickstart in this conversation already listed the design systems and saved the files of ${Zd(t.saved_system, "(unrecognized address)")} on disk \u2014 skip the instructions' step that lists them and reads that README; its result lists the saved files.]${n}`;
  return s === "" ? null : `${d}${n}`;
}
export { c as afterQuickstartSavedLine };
