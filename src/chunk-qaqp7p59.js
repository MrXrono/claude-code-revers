// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { tc, $Zr, vp } from "/$bunfs/root/chunk-x6psp7ab.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Vfo, aGa, lGa } from "/$bunfs/root/chunk-km97xqf9.js";
import { cF } from "/$bunfs/root/chunk-92yg74mg.js";
import { Rvd, xvd, uae, wZ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { readFileSync as P, unlinkSync as U } from "fs";
import { homedir as F } from "os";
import { dirname as R, join as Y } from "path";
function k(a) {
  {
    if (cF()) return !1;
    let n = a.toLowerCase();
    try {
      let e = Rvd(),
        i = xvd();
      if (e > 0 && i !== null && i.documentHasPolicyContent === !0 && i.userWritable !== !0)
        return e === 1 && i.settings.enforceAnthropicSignIn === !0 && v(i.settings, n);
      return uae() === "set" && v(wZ(), n);
    } catch (e) {
      return (
        t(
          `Organization commands: the machine policy read threw (${e instanceof Error ? e.name : typeof e})`,
          { level: "error" },
        ),
        !1
      );
    }
  }
  return !1;
}
function v(a, n) {
  let e = a?.forceLoginOrgUUID;
  return (typeof e === "string" ? [e] : (e ?? [])).some((r) => r.toLowerCase() === n);
}
var H = 1,
  S = 86400000,
  E = 30 * S,
  N = 4096,
  w = 1e4,
  C = {
    realpath: !1,
    stale: w,
    retries: { retries: 120, minTimeout: 100, maxTimeout: 100, factor: 1 },
  },
  B = f(() =>
    u({
      version: x(H),
      organizationUuid: o().regex(/^[0-9a-f-]{36}$/),
      lastUsedAt: T().finite(),
      notYetApplied: x(!0).optional(),
    }),
  );
function B1t() {
  return Y(F(), ".claude", "state", "hybrid-organization-lock.json");
}
function O() {
  return cF();
}
function h(a, n) {
  if (a === void 0 || a.length > N) return;
  let e;
  try {
    e = te(a);
  } catch {
    e = void 0;
  }
  let i = B().safeParse(e),
    r = i.success ? n - i.data.lastUsedAt : 1 / 0;
  return i.success && r <= E && r >= -S ? i.data : void 0;
}
async function zQr(a) {
  {
    if (O()) return (m("hybrid_organization_lock", "desktop_document"), "desktop_document");
    let n = a.toLowerCase();
    if (k(n) || Vfo(n)) return "admitted";
    let e = "admitted";
    try {
      let i = await Xn().read(B1t()),
        r = h(i, Date.now());
      if (r !== void 0 && r.organizationUuid !== n) e = "another_organization";
    } catch (i) {
      if (!q(i)) e = "lock_unusable";
    }
    if (e !== "admitted") m("hybrid_organization_lock", e);
    return e;
  }
  return "lock_unusable";
}
async function KQr(a) {
  {
    if (O()) return (m("hybrid_organization_lock", "desktop_document"), "desktop_document");
    let n = a.toLowerCase();
    if (k(n)) return "admitted";
    if (Vfo(n)) return "admitted";
    let e = B1t(),
      i = Xn(),
      r = "lock_unusable",
      s = !1,
      l = !1,
      _;
    try {
      await i.mkdir(R(e), 448),
        (_ = await tc(e, {
          ...C,
          lockfilePath: `${e}.lock`,
          onCompromised: (g) => {
            (l = !0),
              t(`Organization lock: its file lock was lost (${b(g) ?? "unknown"})`, {
                level: "warn",
              });
          },
        }));
      let p = Date.now(),
        L;
      try {
        L = await i.read(e);
      } catch (g) {
        if (!q(g)) throw g;
      }
      let z = Date.now(),
        d = h(L, z);
      if (d !== void 0 && d.organizationUuid !== n) r = "another_organization";
      else if (d !== void 0 && Math.abs(z - d.lastUsedAt) < S) r = "admitted";
      else if (!l && Date.now() - p < w) {
        let g = {
          version: H,
          organizationUuid: n,
          lastUsedAt: z,
          ...((d === void 0 || d.notYetApplied) && { notYetApplied: !0 }),
        };
        try {
          await i.atomicWrite(e, y(g), 384),
            (r = Date.now() - p < w ? "admitted" : "lock_unusable"),
            (s = d === void 0);
        } catch (D) {
          t(`Organization lock: could not be written (${b(D) ?? "unknown"})`, { level: "warn" }),
            (r = d === void 0 ? "lock_unusable" : "admitted");
        }
      }
    } catch (p) {
      t(
        `Organization lock: could not be read (${b(p) ?? "unknown"}), so your organization's commands don't run`,
        { level: "warn" },
      ),
        (r = "lock_unusable");
    } finally {
      await vp(_, "organization lock");
    }
    if (l && r === "admitted") r = "lock_unusable";
    if (r === "admitted") {
      if ((aGa(n), s)) c("hybrid_organization_lock");
    } else m("hybrid_organization_lock", r);
    return r;
  }
  return "lock_unusable";
}
async function Y6d(a) {
  {
    let n = a.toLowerCase(),
      e = B1t(),
      i = !1,
      r;
    try {
      if (!Vfo(n) || !(await I(n))) return;
      r = await tc(e, {
        ...C,
        lockfilePath: `${e}.lock`,
        onCompromised: () => {
          i = !0;
        },
      });
      let s = Date.now(),
        l = await I(n);
      if (l && !i && Date.now() - s < w) {
        let { notYetApplied: _, ...p } = l;
        await Xn().atomicWrite(e, y(p), 384);
      }
    } catch (s) {
      if (!q(s))
        t(
          `Organization lock: its entry keeps the mark of settings not yet applied (${b(s) ?? "unknown"})`,
          { level: "warn" },
        );
    } finally {
      await vp(r, "organization lock");
    }
  }
}
function X6d(a) {
  {
    let n = a.toLowerCase();
    if (!Vfo(n)) return;
    let e = B1t(),
      i = !1;
    try {
      using r = $Zr(e, { ...C, retries: 0, lockfilePath: `${e}.lock` });
      let s = h(P(e, "utf8"), Date.now());
      if (((i = s?.organizationUuid === n && !s.notYetApplied), s?.organizationUuid === n && !i))
        U(e);
    } catch (r) {
      t(
        `Organization lock: no entry was removed for the organization whose settings were not applied (${b(r) ?? "unknown"})`,
        { level: "warn" },
      );
    }
    if (!i) lGa(n);
  }
}
function Ddo(a) {
  let n = a.toLowerCase();
  return !O() && (k(n) || Vfo(n));
}
async function I(a) {
  let n = h(await Xn().read(B1t()), Date.now());
  return n?.organizationUuid === a && n.notYetApplied ? n : void 0;
}
export { B1t, zQr, KQr, Y6d, X6d, Ddo };
