// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import "/$bunfs/root/chunk-43ad939j.js";
import "/$bunfs/root/chunk-rp9hb2e8.js";
import { $Ia } from "/$bunfs/root/chunk-t4e3ct0t.js";
import "/$bunfs/root/chunk-dbp7h2th.js";
import "/$bunfs/root/chunk-592bdwx6.js";
import { kcn } from "/$bunfs/root/chunk-6me9yfxv.js";
import "/$bunfs/root/chunk-zjnscmz0.js";
import { createHash as n } from "crypto";
function f(d = { byId: kcn }) {
  let t = new Map();
  return {
    accept({ template: r, digest: e, contentBase64: s }) {
      let o = d.byId(r);
      if (o === void 0)
        return { ok: !1, kind: "refused", error: "template_refused: unknown_template" };
      if (!o.digests.some((i) => i.sha256 === e))
        return { ok: !1, kind: "refused", error: "template_refused: version_mismatch" };
      if (!$Ia.test(s) || s.length % 4 === 1)
        return { ok: !1, kind: "invalid", error: "invalid_upload: bad_base64" };
      let a = Buffer.from(s, "base64");
      if (a.length > o.maxBytes)
        return { ok: !1, kind: "refused", error: "template_refused: too_large" };
      if (n("sha256").update(a).digest("hex") !== e)
        return { ok: !1, kind: "refused", error: "template_refused: digest_mismatch" };
      if (t.has(e)) return { ok: !0, status: "already_stored", template: o, bytes: a.length };
      return (t.set(e, a), { ok: !0, status: "stored", template: o, bytes: a.length });
    },
    bytesFor: (r) => {
      let e = t.get(r);
      return e === void 0 ? void 0 : Buffer.from(e);
    },
    template: (r) => d.byId(r),
    size: () => t.size,
    clear: () => t.clear(),
  };
}
export { f as createDeviceHookTemplateStore };
