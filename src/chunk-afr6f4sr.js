// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-3az1ma9k.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-n2z8bn4h.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-26vejj70.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-2an4mg8z.js";
import "/$bunfs/root/chunk-3qwvswtn.js";
import "/$bunfs/root/chunk-hw2hbqqy.js";
import "/$bunfs/root/chunk-wc38jjpd.js";
import "/$bunfs/root/chunk-aaeye8h9.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-804jst39.js";
import "/$bunfs/root/chunk-td9w3nc8.js";
import "/$bunfs/root/chunk-q25ar9dv.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import "/$bunfs/root/chunk-ess5gmzy.js";
import { Vr } from "/$bunfs/root/chunk-9np4rbb7.js";
import "/$bunfs/root/chunk-k7e28v9r.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import "/$bunfs/root/chunk-xt4h617p.js";
var c = 25000;
function t() {
  process.exit(0);
}
function u(o, p) {
  let n = s.CLAUDE_GATEWAY_DRAIN_TIMEOUT_MS || c,
    i = !1,
    r = (a) => {
      if ((p(), i))
        Vr(
          "warn",
          `${a} received while shutting down: not waiting any longer, closing open requests now and exiting`,
        ),
          o.stop(),
          t();
      (i = !0),
        Vr(
          "info",
          `${a} received: shutting down. Refusing new connections; open requests get up to ${n / 1000}s to finish (set by CLAUDE_GATEWAY_DRAIN_TIMEOUT_MS)`,
        );
      let d = n + 3000;
      setTimeout(
        (e) => {
          Vr(
            "warn",
            `shutdown still not finished ${e / 1000}s after the signal: exiting now. Requests still open are cut and their spend may not be recorded`,
          ),
            t();
        },
        d,
        d,
      ).unref(),
        o.drain(n).then((e) => {
          Vr(
            e === 0 ? "info" : "warn",
            e === 0
              ? "shutdown complete: every open request finished, none was cut"
              : `drain window over after ${n / 1000}s: cut ${e} request(s) still open. Raise CLAUDE_GATEWAY_DRAIN_TIMEOUT_MS and the orchestrator's grace period together to give streams longer`,
          ),
            t();
        });
    };
  process.prependListener("SIGTERM", () => r("SIGTERM")),
    process.prependListener("SIGINT", () => r("SIGINT"));
}
export { u as drainOnSignal };
