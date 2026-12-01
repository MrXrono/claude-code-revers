// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { IR } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { j1l } from "/$bunfs/root/chunk-nmxv13n0.js";
function H_i() {
  let t,
    o = !1,
    r = () => {
      if (IR())
        (o = !0),
          import("/$bunfs/root/chunk-shxh8qd7.js")
            .then(({ createRemoteToolHostsRuntime: e }) => {
              t = e();
            })
            .catch((e) => {
              i(H(e)), (o = !1);
            });
    },
    s = void 0;
  if (
    (j1l({
      get remote() {
        if (!o) r();
        return t;
      },
      ...(s !== void 0 && { loopbackDev: s }),
    }),
    IR())
  )
    r();
}
export { H_i };
