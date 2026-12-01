// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import { Vd } from "/$bunfs/root/chunk-jwfhjdz9.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
var y = 2;
function D(i) {
  let e = null,
    l = null,
    a = 0,
    r = !1,
    s = null,
    d = 0,
    p = [],
    m = () => {
      l?.clear(), (l = null);
    },
    v = () => {
      if ((m(), e === null)) return;
      let n = e;
      l = i.setTimer(
        () => {
          if (((l = null), e !== n)) return;
          if (i.now() < n.leaseExpiresAt) {
            v();
            return;
          }
          let o = { ...n, entries: [] };
          e = o.templates.length === 0 ? null : o;
          for (let u of [...(i.onLeaseExpired ? [i.onLeaseExpired] : []), ...p])
            try {
              u(o);
            } catch (c) {
              t(`[deviceHooks] lease-expiry listener threw: ${H(c).stack ?? String(c)}`, {
                level: "error",
              });
            }
        },
        Math.min(Vd, Math.max(0, n.leaseExpiresAt - i.now())),
      );
    };
  return {
    current: () => e,
    generation: () => d,
    recordMiss(n, o) {
      if (e === null || e.instanceId !== n || o !== d) return !1;
      if (((a += 1), !r && a >= y)) (r = !0), (s = i.now());
      return r;
    },
    recordHit(n) {
      if (e !== null && e.instanceId === n) a = 0;
    },
    isAway: (n) => e !== null && e.instanceId === n && r,
    awaySince: (n) => (e !== null && e.instanceId === n && r ? s : null),
    replaceOwner(n) {
      let o = e !== null && e.instanceId !== n.instanceId ? e.instanceId : void 0,
        u = e !== null && o === void 0,
        c = u && r ? s : null;
      if (((e = n), !u || c !== null)) (a = 0), (r = !1), (s = null);
      return (
        (d += 1), v(), { ...(o !== void 0 && { replaced: o }), ...(c !== null && { awaySince: c }) }
      );
    },
    removeOwner(n) {
      if (e === null || e.instanceId !== n) return !1;
      return ((e = null), (a = 0), (r = !1), (s = null), m(), !0);
    },
    clear() {
      (e = null), (a = 0), (r = !1), (s = null), m();
    },
    onLeaseExpired(n) {
      p.push(n);
    },
  };
}
function k(i, e) {
  let l = setTimeout(i, e);
  return (l.unref(), { clear: () => clearTimeout(l) });
}
export { D as createDeviceHookRegistry, k as productionRegistryTimer };
