// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { y4 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { vs, ia, Rc } from "/$bunfs/root/chunk-w7t30t52.js";
import { gcl, Vpt, vpn, Epn } from "/$bunfs/root/chunk-f77tmzx5.js";
var _ = 600000;
function d() {
  return Vpt({ replBridgeEnabled: _c() !== null });
}
function Xsr(u, m) {
  let o;
  return {
    isAllowed(e) {
      let t = d();
      return (
        t !== "none" &&
        t !== "sdk_hosted_disabled" &&
        ve() === "firstParty" &&
        !gt() &&
        Pn("allow_send_file") &&
        S("tengu_send_user_file", !0) &&
        !y4(e) &&
        ![...vs(e), ...ia(e)].some(
          (l) => l.ruleValue.toolName.includes("(") || Rc(e, { name: nl }, l),
        )
      );
    },
    async upload({ path: e, canonicalPath: t, identity: l, etag: s, permissions: f }) {
      if (!(await vpn([e], f)).result) return (a("remote_read_file_upload", "path_refused"), {});
      let i = `${s}\x00${e}`;
      if (o?.key === i && Date.now() - o.atMs < _) return { fileUuid: o.fileUuid };
      let [r] = await Epn([e], {
        lane: d(),
        signal: m,
        credentials: u,
        judged: { paths: [t, Dt(t)], identities: new Map([[Dt(e), l]]), doorChannel: void 0 },
        originalsOnly: !0,
      });
      if (r?.file_uuid === void 0) {
        let n = gcl(r?.upload_error, r?.upload_error_code);
        return (a("remote_read_file_upload", n ? "too_large" : "not_uploaded"), { tooLarge: n });
      }
      return (
        c("remote_read_file_upload"),
        (o = { key: i, fileUuid: r.file_uuid, atMs: Date.now() }),
        { fileUuid: r.file_uuid }
      );
    },
  };
}
export { Xsr };
