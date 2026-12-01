// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nis, g$n, y$n, Fis, $is, S$n, Uis, p6a, TU, er } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Qrn, kco } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { mXo } from "/$bunfs/root/chunk-jyq3j8nn.js";
import {
  yRl,
  Ttt,
  YOo,
  wRr,
  zPl,
  d6n,
  _Ol,
  Ngt,
  uOr,
  pOr,
  N2,
  hDt,
  lnt,
  pLr,
  yFl,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { bqo } from "/$bunfs/root/chunk-53atcq13.js";
import { L7i } from "/$bunfs/root/chunk-nabj303b.js";
import { D1o } from "/$bunfs/root/chunk-mhwf42g5.js";
import { Zmt, K$i } from "/$bunfs/root/chunk-d4y3994r.js";
import { Ywl } from "/$bunfs/root/chunk-he2mv94q.js";
import { E4t } from "/$bunfs/root/chunk-e71z56zc.js";
import { Eet } from "/$bunfs/root/chunk-akjkq27b.js";
import { $Kn } from "/$bunfs/root/chunk-dr5pskfb.js";
import { mRo } from "/$bunfs/root/chunk-fjnr3avd.js";
import { Iwl } from "/$bunfs/root/chunk-y7ddw1ee.js";
import { YOt } from "/$bunfs/root/chunk-zdrcx6s6.js";
function z$i(t, o = new Set(), m, r, c, l = !1) {
  let a = o.size > 0;
  if ((wRr(t), kco(t), bqo.of(t).clear(), K$i(Zmt), N2(), _Ol(o), !a && !l)) D1o.peek(t)?.clear();
  let n = hDt();
  if (n?.getTeleportCacheState().status === "active")
    n.revertTeleportCache("transcript_cleared", "main");
  if (
    (lnt(t, void 0, m, void 0, void 0, c),
    TU("clear"),
    Nis(er()),
    y$n(er()),
    Fis(er()),
    g$n(er()),
    $is(er()),
    S$n(er()),
    Uis(er()),
    !l)
  )
    d6n(), pOr(t.host);
  if (
    (YOo(t, "session_start"),
    Ttt.of(t).reset(),
    L7i.of(t).clear(),
    E4t.of(t).reset(),
    m?.((e) => {
      if (
        e.storedImagePaths.size === 0 &&
        e.imageDescriptions.size === 0 &&
        Object.keys(e.displayedMessageContent).length === 0
      )
        return e;
      return {
        ...e,
        storedImagePaths: new Map(),
        imageDescriptions: new Map(),
        displayedMessageContent: {},
      };
    }),
    yRl(),
    !a)
  )
    Iwl();
  if ((uOr(), mXo(), !a)) Ywl();
  if ((p6a(o), Qrn(), yFl(), pLr().catch(() => {}), zPl(t), r)) {
    if (
      (r.get($Kn).clear(),
      r.get(YOt).clear(),
      r.get(Eet).clear(),
      r.get(Ngt).clear(),
      r.get(mRo).clear(),
      pe())
    )
      import("/$bunfs/root/chunk-cxcn0zrf.js")
        .then(({ getProcessQueue: e }) => {
          let { endMainThreadConversation: p } = import.meta.require(
            "/$bunfs/root/chunk-rdqk0hsa.js",
          );
          p(r, e(), "the conversation was cleared");
        })
        .catch(i);
    import("/$bunfs/root/chunk-09pght2v.js").then(({ WebFetchCache: e }) => r.get(e).clear()),
      import("/$bunfs/root/chunk-cd3t8q88.js").then(({ WebFetchHistory: e }) => r.get(e).clear()),
      import("/$bunfs/root/chunk-5mcyy3vd.js").then(({ BashRepeatMeter: e }) => r.get(e).clear()),
      import("/$bunfs/root/chunk-z64k2ee9.js").then(({ ToolSearchDescriptionCache: e }) =>
        r.get(e).clear(),
      );
  }
  import("/$bunfs/root/chunk-wqd91csy.js").then(({ clearAgentDefinitionsCache: e }) => e());
}
export { z$i };
