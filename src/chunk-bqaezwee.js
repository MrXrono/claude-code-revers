// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze, Zz, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { oct } from "/$bunfs/root/chunk-y3ygk339.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { IA, wUl, Byt, bUl, iNo } from "/$bunfs/root/chunk-8qtefhks.js";
import { LU } from "/$bunfs/root/chunk-e02svrb3.js";
import { Op } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { DZa, LZa, JSo, g, n, L_ } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { VZa, qZa, XZa } from "/$bunfs/root/chunk-72bsy6jm.js";
import { z7, AJo, CHn, qUa, PTd } from "/$bunfs/root/chunk-551rmmxf.js";
import { eHl, R3n, l0d, d0d } from "/$bunfs/root/chunk-80fdvzwc.js";
import { wEe } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { c4t } from "/$bunfs/root/chunk-rj985k2w.js";
import { YQi, fn, Iu, be, Se, D, St, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var VMe = fn(null);
V();
var se = "a boundary caught a throw (message not reported)";
class AO extends YQi {
  constructor(e) {
    super(e);
    this.state = { hasError: !1, resetKey: e.resetKey };
  }
  static getDerivedStateFromError() {
    return { hasError: !0 };
  }
  static getDerivedStateFromProps(e, r) {
    return Object.is(e.resetKey, r.resetKey) ? null : { hasError: !1, resetKey: e.resetKey };
  }
  componentDidCatch(e, r) {
    let m = this.reported(e);
    if (m !== null) i(m);
    try {
      this.props.onError?.(e, r);
    } catch (o) {
      t(
        `SentryErrorBoundary: onError threw: ${o instanceof Error ? o.message : "a value that is no error"}`,
        { level: "error" },
      );
    }
  }
  reported(e) {
    if (this.props.telemetryMessage === void 0) return e;
    let r = this.messageAsked(this.props.telemetryMessage);
    if (r === null) return null;
    let m = Ze(e, r);
    return Zz(m) === void 0
      ? Ze(Error("a value that takes no telemetry message was thrown"), r)
      : m;
  }
  messageAsked(e) {
    try {
      return e();
    } catch {
      return se;
    }
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}
var ASo = "detached";
V();
V();
import { unlink as ae, writeFile as me } from "fs/promises";
var ue = 24,
  le = 4,
  ce = 384,
  fe = new Set(["EAGAIN", "EBUSY", "EINTR", "EMFILE", "ENFILE", "ENOSPC"]);
async function U(e, r) {
  let m = r.allocate(ue);
  if (m === void 0) return L("probe: no image id to ask under");
  let o;
  try {
    (o = oct("tty-graphics-protocol", ".rgba")), await me(o, Buffer.alloc(le), { mode: ce });
    let [a, u] = await Promise.all([
      e.send({ request: XZa(m, o), match: (l) => l.type === "kittyGraphics" && l.id === m }),
      e.flush(),
    ]);
    return a !== void 0
      ? A({ value: a.message === "OK", source: `probe: file query answered ${a.message}` })
      : u
        ? A({ value: !1, source: "probe: no reply to the file query" })
        : L("probe: the query was dropped");
  } catch (a) {
    let u = b(a) ?? "error",
      l = `probe: could not write its file (${u})`;
    return fe.has(u) ? L(l) : A({ value: !1, source: l });
  } finally {
    if ((r.free(m), o !== void 0)) await ae(o).catch(() => {});
  }
}
function A(e) {
  return { kind: "answered", answer: e };
}
function L(e) {
  return { kind: "inconclusive", source: e };
}
function S(e, r) {
  let m = iNo();
  if (!(e !== null && r !== null && wUl() && m.begin())) return;
  U(e, r)
    .then((a) => {
      let u = (a.kind === "inconclusive" ? a.source : a.answer.source).replace(z7, "?");
      if (a.kind === "inconclusive") {
        t(`Terminal image files: not known yet (${u}); asked again when next needed`), m.unask();
        return;
      }
      let l = a.answer.value ? "yes" : "no";
      t(`Terminal image files: ${l} (${u})`), m.answer({ value: a.answer.value, source: u });
    })
    .catch((a) => t(`Terminal image files: a listener threw (${a})`, { level: "warn" }));
}
function x() {
  let e = IA().get("itermImages");
  if (e.state !== "settled" || !e.value) return e;
  if (!Op())
    return j(
      "Claude Code's classic renderer would send the picture again for every new line; fullscreen rendering (/tui fullscreen) draws it",
    );
  if (s.CLAUDE_CODE_ALT_SCREEN_FULL_REPAINT)
    return j(
      "CLAUDE_CODE_ALT_SCREEN_FULL_REPAINT is set, so every frame repaints the screen and would send the picture again each time",
    );
  return e;
}
function j(e) {
  return { state: "settled", value: !1, source: e };
}
function q(e) {
  let { source: r, columns: m, rows: o } = e;
  if (CHn(r))
    return () => {
      throw TypeError("iTerm2 image: a file or shm source is not sent");
    };
  let a;
  return () => (
    (a ??= LZa({
      pngBase64: AJo(r) ? r.png : JSo(r.rgba, r.width, r.height),
      columns: m,
      rows: o,
    })),
    a
  );
}
var G = (e) => (r) => qZa({ id: r, source: PTd(e.source), columns: e.columns, rows: e.rows });
var W = 5000;
function z(e) {
  let { plugin: r, requestId: m, key: o } = e,
    a = o === void 0 ? "Image" : `Image "${o}"`,
    u = "",
    l = -1 / 0;
  return (c) => {
    let d = Date.now();
    if (c === u && d - l < W) return;
    (u = c),
      (l = d),
      t(`${a} (${r}) in ${m}: the terminal refused its source: ` + c.replace(z7, "?"), {
        level: "warn",
      });
  };
}
var k = { reactKey: void 0, source: void 0, box: void 0 };
V();
function _dr() {
  let [e, r] = _(Byt);
  if ((D(() => bUl(r), []), e === "iterm")) {
    let o = x();
    return o.state === "settled" && o.value ? { protocol: e, width: c4t.smallIdWidth } : void 0;
  }
  if (e === void 0 || Pe.level < c4t.indexed) return;
  let m = Pe.level >= c4t.truecolor;
  return { protocol: e, width: m ? c4t.wideIdWidth : c4t.smallIdWidth };
}
V();
function Q(e, r, m) {
  let { plugin: o, requestId: a, key: u } = e,
    { columns: l, rows: c } = r;
  St(() => {
    if (u === void 0) return;
    return l0d(d0d({ plugin: o, requestId: a, key: u }, { columns: l, rows: c }, m));
  }, [o, a, u, l, c, m]);
}
V();
function Y(e) {
  let { terminalImages: r } = L_(),
    { internal_querier: m } = LU(),
    o = iNo(),
    [a, u] = _(() => o.get());
  return (
    D(() => (u(o.get()), o.onSettle(() => u(o.get()))), [o]),
    D(() => {
      if (e) S(m, r), u(o.get());
    }, [e, m, r, o]),
    a
  );
}
var X = (e, r) => (e === "iterm" ? q(r) : G(r));
function J(e) {
  let { plugin: r, elementKey: m, source: o, columns: a, rows: u } = e,
    { terminalImages: l } = L_(),
    { internal_querier: c } = LU(),
    d = Se(VMe),
    h = d?.requestId ?? ASo,
    P = d?.component,
    H = _dr(),
    v = H?.width,
    w = H?.protocol,
    F = CHn(o),
    C = w === "kitty",
    N = Y(F && C),
    K = !F || (C && N.state === "settled" && N.value),
    [f, B] = _(),
    [Z, R] = _(),
    y = O(k);
  return (
    St(() => {
      let p =
        l === null || v === void 0 || w === void 0
          ? void 0
          : l.allocate(
              v,
              z({ plugin: r, requestId: h, key: m }),
              w,
              m === void 0 && P === void 0 ? void 0 : [P, R3n(h, m ?? "", r)].join(wEe),
            );
      if (l === null || p === void 0 || w === void 0) return;
      return (
        B({ id: p, images: l, protocol: w }),
        () => {
          l.free(p), (y.current = k), B(void 0), R(void 0);
        }
      );
    }, [l, v, w, r, P, h, m]),
    St(() => {
      if (f === void 0) return;
      if (!K) {
        (y.current = k), R(void 0);
        return;
      }
      let I = Ps(o),
        p = `${a}x${u}`,
        T = I !== y.current.reactKey,
        E = T ? o : (y.current.source ?? o),
        M = !T && p === y.current.box,
        ee = !T && qUa(E);
      if (M || ee) return;
      let re = f.images.transmit(f.id, X(f.protocol, { source: E, columns: a, rows: u }), {
        resend: !qUa(E),
        box: { columns: a, rows: u },
      });
      (y.current = { reactKey: I, source: E, box: p }), R(re ? f : void 0);
    }, [f, o, K, a, u]),
    Q(
      { plugin: r, requestId: h, key: m },
      { columns: a, rows: u },
      be(
        (I) => {
          let p = CHn(I);
          if (p) S(c, l);
          let T = eHl({
            hasRoot: l !== null,
            placeholders: IA().get("kittyGraphics"),
            inlineImages: x(),
            hasId: f !== void 0,
            isReference: p,
            files: iNo().get(),
          });
          if (T !== void 0 || f === void 0) return T;
          let E = qUa(I);
          if (E && f.images.isBackedUp(f.id))
            return "the surface has not written its last frames (paused or busy); the object was not sent, unlink it and blit again later";
          if (
            !f.images.transmit(f.id, X(f.protocol, { source: I, columns: a, rows: u }), {
              resend: !E,
              box: { columns: a, rows: u },
            })
          )
            return "the terminal sink refused the source";
          (y.current = { ...y.current, source: I, box: `${a}x${u}` }), R(f);
          return;
        },
        [c, l, f, a, u],
      ),
    ),
    Z
  );
}
function CSo(e) {
  let { plugin: r, elementKey: m, columns: o, rows: a, alt: u } = e,
    l = J(e),
    c = l?.id,
    d = l?.protocol,
    h = oe(() => (c === void 0 ? "" : d === "iterm" ? DZa(c, o, a) : VZa(c, o, a)), [c, d, o, a]);
  if (c === void 0) return Iu(n, { dimColor: !0 }, u);
  return Iu(
    g,
    {
      flexShrink: 0,
      width: o,
      height: a,
      overflow: "hidden",
      noSelect: !0,
      ...(m !== void 0 && { elementKey: m, elementPlugin: r }),
    },
    Iu("ink-raw-ansi", { rawText: h, rawWidth: o, rawHeight: a }),
  );
}
export { VMe, AO, ASo, _dr, CSo };
