// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { QH, Q, ra } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Se, D, St, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function g() {
  return Ja().get(process.stdout)?.invalidatePrevFrame();
}
function C(e) {
  return e.activeOverlays.size > 0;
}
function M(e) {
  return O(e.activeOverlays);
}
function Y(e) {
  return qoe(e.activeOverlays);
}
function z(e) {
  for (const r of e.activeOverlays) {
    if (u.has(r)) {
      return !0;
    }
  }
  return !1;
}
var bps = "prompt-help",
  h = new Set(["autocomplete", bps]),
  E = new Set(["above-prompt-input", "above-prompt-select"]),
  u = new Set(["history-search"]),
  cpe = 2;
function mc(e, r) {
  let x = v(8),
    t = r === void 0 ? !0 : r,
    n = Se(QH)?.setState,
    S,
    b;
  if (x[0] !== t || x[1] !== e || x[2] !== n)
    (S = () => {
      if (!t || !n) {
        return;
      }
      return (
        n((c) => {
          if (c.activeOverlays.has(e)) {
            return c;
          }
          let y = new Set(c.activeOverlays);
          return (y.add(e), { ...c, activeOverlays: y });
        }),
        () => {
          n((l) => {
            if (!l.activeOverlays.has(e)) {
              return l;
            }
            let A = new Set(l.activeOverlays);
            return (A.delete(e), { ...l, activeOverlays: A });
          });
        }
      );
    }),
      (b = [e, t, n]),
      (x[0] = t),
      (x[1] = e),
      (x[2] = n),
      (x[3] = S),
      (x[4] = b);
  else (S = x[3]), (b = x[4]);
  D(S, b);
  let R, m;
  if (x[5] !== t)
    (R = () => {
      if (!t) {
        return;
      }
      return g;
    }),
      (m = [t]),
      (x[5] = t),
      (x[6] = R),
      (x[7] = m);
  else (R = x[6]), (m = x[7]);
  St(R, m);
}
function lki() {
  return Q(C);
}
function O(e) {
  for (let r of e) if (!E.has(r)) return !0;
  return !1;
}
function sdr() {
  return Q(M);
}
function qoe(e) {
  for (let r of e) if (!h.has(r)) return !0;
  return !1;
}
function KV() {
  return Q(Y);
}
function dki() {
  return ra(z) ?? !1;
}
export { bps, cpe, mc, lki, sdr, qoe, KV, dki };
