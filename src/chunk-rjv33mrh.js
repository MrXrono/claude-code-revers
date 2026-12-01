// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { fNo } from "/$bunfs/root/chunk-ah5jbsjz.js";
import { G0, GHe } from "/$bunfs/root/chunk-spf5v72s.js";
import { Mm, uJi, fJi } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { q_o } from "/$bunfs/root/chunk-q4drpz7x.js";
import { Lzr } from "/$bunfs/root/chunk-bky4p69x.js";
import { connect as E } from "net";
import { StringDecoder as k } from "string_decoder";
async function Hw(g, f) {
  let s;
  try {
    s = E(GHe());
  } catch (r) {
    return { ok: !1, code: "ENOCONN", error: G0(d(r)), errno: b(r) };
  }
  let m = f?.timeoutMs ?? 5000,
    o,
    a = new Promise((r) => {
      o = r;
    }),
    c = !1,
    i = !1,
    u = (r) => {
      if (c) return;
      (c = !0), s.destroy(), o(r);
    };
  s.setTimeout(m, () =>
    u({ ok: !1, code: "ETIMEOUT", error: "control socket timeout", connected: i }),
  ),
    s.on("error", (r) =>
      u({ ok: !1, code: "ENOCONN", error: G0(d(r)), connected: i, errno: b(r) }),
    ),
    s.once("connect", () => {
      (i = !0),
        s.write(
          y(g) +
            `
`,
        );
    });
  let e = new k("utf8"),
    n = "";
  return (
    s.on("data", (r) => {
      n += e.write(r);
      let _ = n.indexOf(`
`);
      if (_ < 0) return;
      let C = n.slice(0, _);
      try {
        u(te(C));
      } catch (N) {
        u({ ok: !1, code: "ENOCONN", error: G0(d(N)), connected: i });
      }
    }),
    s.once("close", () => {
      if (!c)
        u({
          ok: !1,
          code: "ENOCONN",
          error: "connection dropped mid-request \u2014 it may have restarted; retry",
          connected: i,
        });
    }),
    a
  );
}
var v = 4,
  O = new Set(["shutdown_op", "upgrade", "yield", "displaced"]);
function V_o(g) {
  return S({ label: g, cwd: fe(), pid: process.pid });
}
function S(g, f) {
  let s = !1,
    m = null,
    o = null,
    a = !0,
    c = v,
    i = async (e) => {
      if (e || !f || !a || c === 0) {
        (o = setTimeout(u, 1000)), o.unref();
        return;
      }
      let n = !1;
      try {
        n = (await f.ensureDaemon()) === "started";
      } catch (r) {
        t(`daemon lease: ensureDaemon failed: ${G0(d(r))}`, { level: "error" });
      }
      if (((a = n), (c -= n ? 1 : 0), c === 0))
        l("tengu_bg_cloud_lease", { transition: w("starts_used_up") }),
          t(`daemon lease: started a daemon ${v} times; from here it only reconnects`, {
            level: "warn",
          });
      u();
    },
    u = () => {
      if (s) return;
      let e;
      try {
        e = E(GHe());
      } catch {
        (m = null), i(!1);
        return;
      }
      m = e;
      let n = !1;
      if (
        (e.on("error", () => e.destroy()),
        e.once("connect", () => {
          let r = process.getuid?.();
          if (f && r !== void 0 && Lzr(e) !== r) {
            if (a)
              (a = !1),
                l("tengu_bg_cloud_lease", { transition: w("server_not_this_user") }),
                t(
                  "daemon lease: the control socket is not served by this user, or its server cannot be told; not taking a lease there",
                  { level: "warn" },
                );
            e.destroy();
            return;
          }
          e.write(
            y({ proto: Mm, op: "lease", client: g }) +
              `
`,
          );
        }),
        f)
      )
        q_o(e, (r) => {
          if (s) return;
          let _ = tt(r, !1),
            C = fJi().safeParse(_).data?.closing;
          if (C !== void 0) {
            if (O.has(C)) a = !1;
            l("tengu_bg_cloud_lease", { transition: w("daemon_closing"), cause: p(C) }),
              f.onClosing(C);
          } else if (!n && uJi().safeParse(_).success) (n = !0), (a = !0), f.onAcknowledged();
        });
      else e.on("data", () => {});
      e.once("close", () => {
        if (((m = null), s)) return;
        i(n);
      }),
        e.unref();
    };
  return (
    u(),
    () => {
      if (((s = !0), o)) clearTimeout(o);
      m?.destroy();
    }
  );
}
function sbi(g, f, s, m) {
  let o;
  try {
    o = E(GHe());
  } catch (e) {
    return (queueMicrotask(() => m(G0(d(e)))), () => {});
  }
  let a = !1,
    c = !1,
    i = (e) => {
      if (a) return;
      (a = !0), m(e);
    };
  o.setTimeout(1e4, () => {
    if (!c) i(fNo()), o.destroy();
  }),
    o.on("error", (e) => i(G0(d(e)))),
    o.on("close", () => i("control socket closed")),
    o.on("connect", () =>
      o.write(
        y({ proto: Mm, op: "subscribe", short: g, tail: f }) +
          `
`,
      ),
    );
  let u = q_o(o, (e) => {
    if (!c) (c = !0), o.setTimeout(0);
    try {
      let n = te(e);
      if ("ok" in n && n.ok === !1) i(n.error);
      else s(n);
    } catch {}
  });
  return () => {
    (a = !0), u(), o.destroy();
  };
}
export { Hw, V_o, sbi };
