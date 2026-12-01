// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-4ja1j94k.js";
import { TEt } from "/$bunfs/root/chunk-bbcnyp22.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-n2z8bn4h.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-26vejj70.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-2an4mg8z.js";
import { k$e, zEt } from "/$bunfs/root/chunk-3qwvswtn.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import "/$bunfs/root/chunk-38tv0nzg.js";
import { frr } from "/$bunfs/root/chunk-bqztzm5w.js";
import "/$bunfs/root/chunk-gxfgh1q1.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import "/$bunfs/root/chunk-xt4h617p.js";
async function _({ sessionId: i, sdkUrl: e }) {
  try {
    let r = s.CLAUDE_SESSION_INGRESS_TOKEN_FILE ?? k$e;
    if (!(await kp(r, zEt))?.trim()) {
      t("[vitals] no session token file on this worker; guest vitals disabled");
      return;
    }
    let o = await frr({
      sessionId: i,
      apiBaseUrl: TEt(new URL(e)).origin,
      tokenFilePath: r,
      binaryResolution: "search",
      log: t,
    });
    if (o) Ut(() => o.stop());
  } catch (r) {
    t(`[vitals] not started: ${d(r)}`);
  }
}
export { _ as startHostedWorkerVitalsEmitter };
