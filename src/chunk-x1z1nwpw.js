// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ke, Nfe, yy, fP, Cl, Ok, gP, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, H, d, b, ka, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { WTe, odn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { uP, FH, cl, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Gb, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { Hie, S, Sg, Hnn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { tg, eJe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Uue } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ge, I0n, eco } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { rs, Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { hD } from "/$bunfs/root/chunk-abj28dzx.js";
import { cwe, C6t } from "/$bunfs/root/chunk-qcterhrz.js";
import { scr } from "/$bunfs/root/chunk-9xcnqht1.js";
import { lM } from "/$bunfs/root/chunk-gw60eh8h.js";
import { kx } from "/$bunfs/root/chunk-xwmvshwe.js";
import { Wbe, hXl } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { K3 } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { E6o } from "/$bunfs/root/chunk-s0722ngg.js";
import {
  Yo,
  zee,
  CMr,
  L5,
  ryt,
  hc,
  G3n,
  gNs,
  xMr,
  v3i,
  Ywn,
  hp,
  oFs,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { YVs } from "/$bunfs/root/chunk-5thebamf.js";
import { mN } from "/$bunfs/root/chunk-t3atjfcq.js";
import { s1l } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { bJt } from "/$bunfs/root/chunk-bky4p69x.js";
import { TJ } from "/$bunfs/root/chunk-zn2zny2j.js";
import { KCi } from "/$bunfs/root/chunk-6gmwm7w9.js";
import { Lsl } from "/$bunfs/root/chunk-meep92yc.js";
import { Ipr } from "/$bunfs/root/chunk-rnv33257.js";
import { Ywr } from "/$bunfs/root/chunk-r6xjkd5m.js";
import { Cxs } from "/$bunfs/root/chunk-dvyws1qh.js";
import { egn, KDe, SUi, wUi, bUi } from "/$bunfs/root/chunk-qghkp858.js";
import { VDe } from "/$bunfs/root/chunk-vgfxjj4p.js";
import { M7a } from "/$bunfs/root/chunk-j285ttqf.js";
import { WXa } from "/$bunfs/root/chunk-579p1xe1.js";
import { cvi } from "/$bunfs/root/chunk-6qc4sn3v.js";
import { mPt } from "/$bunfs/root/chunk-69kqf7s6.js";
import { Hzn } from "/$bunfs/root/chunk-gj0xwwkc.js";
import { wat, Gw } from "/$bunfs/root/chunk-txv8ydw0.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { stat as We, writeFile as He } from "fs/promises";
import { join as ce } from "path";
import { lstat as Q, readdir as _e, rm as q, rmdir as he } from "fs/promises";
import { dirname as we, join as L, sep as Ee } from "path";
var Se = L(Ee, "ClaudeCode.app", "Contents", "MacOS", "claude");
async function J() {
  let o =
    cwe(process.execPath) !== void 0 ||
    (s.CLAUDE_CODE_DISABLE_BG_STABLE_PATH &&
      hD("CLAUDE_CODE_DISABLE_BG_STABLE_PATH", Uue("CLAUDE_CODE_DISABLE_BG_STABLE_PATH") ?? ""));
  if (E() !== "macos" || !o || process.getuid?.() === 0) return;
  let e = cvi(),
    n = L(e, "Contents"),
    p = L(n, "MacOS");
  try {
    await Q(e);
    let r = await At("/bin/ps", ["-xww", "-o", "comm="], { timeout: 5000, useCwd: !1 });
    if (r.code !== 0 || r.stdout.trim() === "") {
      t(`Keeping ${e}: ps could not list your processes`),
        a("bg_stable_bundle_cleanup", "ps_failed");
      return;
    }
    if (
      r.stdout
        .split(`
`)
        .some((l) => l.trimEnd().endsWith(Se))
    ) {
      t(`Keeping ${e}: a process still runs from it`);
      return;
    }
    for (let l of [we(e), e, n, p]) {
      let h = await Q(l);
      if (!h.isDirectory() || !C6t(h)) {
        t(`Not removing ${e}: ${l} must be a real folder that you own and only you can write`),
          a("bg_stable_bundle_cleanup", "refused");
        return;
      }
    }
    for (let l of await _e(p, { withFileTypes: !0 })) {
      let { name: h } = l;
      if (!l.isDirectory() && (h === "claude" || h.startsWith("claude.")))
        await q(L(p, h), { force: !0 });
    }
    await q(L(n, "Info.plist"), { force: !0 });
    for (let l of [p, n, e]) await he(l);
    t(`Removed ${e}, which this client does not use`), c("bg_stable_bundle_cleanup");
  } catch (r) {
    if (dn(r)) return;
    if (ka(r)) t(`Could not remove ${e}: ${d(r)}`, { level: "error" });
    else i(r);
    a("bg_stable_bundle_cleanup", b(r) === "ENOTEMPTY" ? "not_empty" : "other");
  }
}
var ve = "tengu_dapper_lollipop",
  ye = 100,
  Z = 1000,
  Te = 30,
  Ae = 201326592,
  z = 0.01;
async function ee(o, e) {
  let n = kx(),
    p = n.catalogEntryNames;
  await o;
  try {
    if (n.catalogEntryNames === p || typeof Bun > "u" || s.CLAUDE_CODE_REMOTE) return;
    let r,
      l = 0;
    do {
      if (
        (await G(l === 0 ? ye : Z, void 0, { clock: e, unref: !0 }),
        await ei(),
        await ei(),
        l++,
        Yo() || jt() || !S(ve, !0))
      )
        return;
      if ((Nfe(), Hie() !== null)) r = "sign_in_renewal";
      else if (Cl() && e.now() - yy() < Z) r = "person_at_keys";
      else r = void 0;
    } while (r !== void 0 && l < Te);
    let h = e.monotonicNow();
    if (r === void 0)
      if (process.memoryUsage().heapUsed > Ae) r = "large_heap";
      else Gt("bun:jsc").fullGC();
    let v = Math.round(e.monotonicNow() - h);
    if ((t(`[collect after plugin pass] ${r ?? "collected"} in ${v}ms`), Math.random() >= z))
      return;
    let k = { duration_ms: v, attempts: l, sample_rate: z };
    if (r === void 0) c("plugin_directory_collect_after_pass", k);
    else a("plugin_directory_collect_after_pass", r, k);
  } catch (r) {
    i(H(r)), m("plugin_directory_collect_after_pass", "threw");
  }
}
import { lstat as T, readdir as B } from "fs/promises";
import { dirname as M, join as U } from "path";
var De = 1209600000,
  Ce = 25,
  be = 2000,
  Oe = [".bak", xMr, ".backup"],
  Pe = 60000,
  Ie = "tengu_wobbly_toucan";
function x() {
  return E6o(Pe) && !K3();
}
function Re() {
  return (
    Yt("userSettings") &&
    !eJe() &&
    !I0n("env") &&
    !VDe().errors.some((o) => !o.mcpErrorMetadata && o.severity !== "warning")
  );
}
async function te(o) {
  try {
    if (K() || mN()) return;
    let e = s.CLAUDE_CODE_WOBBLY_TOUCAN;
    if ((e !== void 0 && !Le(e)) || !S(Ie, !0)) {
      t(
        "Leaving leftover marketplace downloads alone: CLAUDE_CODE_WOBBLY_TOUCAN or a feature flag has stopped their removal.",
      );
      return;
    }
    if (!Re()) {
      t(
        "Leaving leftover marketplace downloads alone: user settings are switched off, a settings file has an error (see /doctor), server-managed settings failed to load, or the env block of managed settings could not be read, so CLAUDE_CODE_WOBBLY_TOUCAN, which stops the removal, may be set there unseen.",
      );
      return;
    }
    let n = L5(),
      p = async () => {
        if (!wat() || CMr() !== n || odn(n))
          return (
            t(
              `Leaving leftover marketplace downloads alone: ${n} is not, or is no longer, the default marketplaces folder, or is spelled as a network path.`,
            ),
            !0
          );
        for (let f of [M(n), n])
          if ((await T(f)).isSymbolicLink() || (await FH(f)))
            return (
              t(
                `Leaving leftover marketplace downloads alone: ${f} is a link or junction, or could not be checked.`,
                { level: "warn" },
              ),
              !0
            );
        for (let f of await B(n)) {
          if (!Oe.some((y) => f.endsWith(y))) continue;
          let w = U(n, f),
            _ = await T(w).catch(() => null);
          if (_ === null || _.isSymbolicLink() || (_.isDirectory() && (await FH(w))))
            return (
              t(
                `Leaving leftover marketplace downloads alone: ${w} is a link or junction that an update of a marketplace moved aside, or it could not be checked. While it stands, nothing is removed. Once it is gone, an old download that it leads to can be removed too.`,
                { level: "warn" },
              ),
              !0
            );
        }
        return !1;
      };
    if (await p()) return;
    let r = Date.now(),
      l = r - De,
      h = (await B(n)).filter((f) => {
        let w = hXl.exec(N(f));
        if (w === null) return !1;
        return Number(w[1] ?? w[2]) < l;
      });
    if (h.length === 0) return;
    let v = await hc(o);
    if (G3n(v)) {
      t(
        "Did not remove leftover marketplace downloads: the list of added marketplaces could not be read. Will try again in a later session.",
        { level: "warn" },
      );
      return;
    }
    let k = [...ryt(v).keys()];
    if (k.length > 0) {
      t(
        `Did not remove leftover marketplace downloads: Claude Code ignores the added marketplace(s) ${k.join(", ")}, so what they link to is unknown. Search this log for "ignored" to see why.`,
        { level: "warn" },
      );
      return;
    }
    let u = [
        ke(),
        fe(),
        ...(await bJt({ rejectTornLiveRecord: !0 })).map((f) => f.cwd),
        ...Wbe(),
        ...YVs(),
        ...rs().flatMap((f) => ge(f)?.permissions?.additionalDirectories ?? []),
        ...Ok(),
        ...gP(),
      ],
      g = !1,
      I = [];
    for (let [f, { installLocation: w, source: _ }] of Object.entries(v)) {
      if ((u.push(f), zee(_) || _.source === "pluginDirectory")) continue;
      let y = tg(_) ? [w, _.path] : [w];
      for (let C of new Set(y)) {
        u.push(C);
        let { real: X, code: F } = await WTe(C);
        if (X !== void 0) (g = !0), u.push(X);
        else if (
          (F !== "ENOENT" && F !== "ENOTDIR") ||
          (await T(C).then(
            () => !0,
            (pe) => !dn(pe),
          ))
        ) {
          t(
            `Did not remove leftover marketplace downloads: ${C}, recorded for the marketplace ${f}, could not be resolved (${F ?? "no error code"}). Will try again in a later session.`,
            { level: "warn" },
          );
          return;
        } else I.push(C);
      }
    }
    let Y = async () => {
      for (let f of I)
        if (
          await T(f).then(
            () => !0,
            (w) => !dn(w),
          )
        )
          return (
            t(
              `Stopped removing leftover marketplace downloads: ${f} was absent when this run read the added marketplaces, and is there again. A later session takes the rest.`,
            ),
            !0
          );
      return !1;
    };
    if (!g) {
      t(
        "Did not remove leftover marketplace downloads: no added marketplace is on disk, so the list of them may be missing or out of date.",
      );
      return;
    }
    let de = new Set(u.flatMap((f) => f.split(/[\\/]/)).map((f) => N(lM(f)))),
      D = h.filter((f) => !de.has(N(f))).sort();
    if (D.length === 0) return;
    let j = r % D.length,
      ue = [...D.slice(j), ...D.slice(0, j)],
      R = 0,
      V = 0,
      me = Date.now();
    for (let f of ue.slice(0, Ce)) {
      if (Date.now() - me > be || (await p()) || (await Y())) break;
      let w = U(n, f);
      try {
        let _ = await T(w);
        if (_.mtimeMs > l || _.isSymbolicLink() || (_.isDirectory() && (await FH(w)))) continue;
        if (_.isDirectory() && (await Fe(w, l))) continue;
        if (!x()) {
          t(
            "Stopped removing leftover marketplace downloads: the session is no longer idle. A later session takes the rest.",
          );
          break;
        }
        V++;
        let y = await TJ(w, M(M(n)), { givesTurns: !0 });
        if (typeof y === "object") {
          t(
            `Leaving leftover marketplace downloads alone: this machine cannot delete them without the risk of following a link (${y.unanchored}).`,
            { level: "warn" },
          );
          break;
        }
        if (y === "deleted") R++;
      } catch (_) {
        let y = _ instanceof A;
        if (b(_) === void 0 && !y) {
          i(_);
          break;
        }
        if (!dn(_))
          t(
            `Could not look through or fully remove the leftover marketplace download ${w}: ${d(_)}. Will try again in a later session.`,
            { level: "warn" },
          );
        if (y) break;
      }
    }
    if (R > 0)
      t(
        `Removed ${R} leftover marketplace download(s) from ${n}${V < D.length ? "; others remain" : ""}.`,
      );
  } catch (e) {
    if (b(e) === void 0) i(e);
    else if (!dn(e))
      t(
        `Could not look for leftover marketplace downloads: ${d(e)} (${b(e)}). Will try again in a later session.`,
        { level: "warn" },
      );
  }
}
async function Fe(o, e) {
  let n = [o];
  for (let p = n.pop(); p !== void 0; p = n.pop())
    for (let r of await B(p, { withFileTypes: !0 })) {
      let l = U(p, r.name);
      if ((await T(l)).mtimeMs > e) return !0;
      if ((await uP(p, r)).isDirectory) n.push(l);
    }
  return !1;
}
function N(o) {
  let e = [".json", gNs].find((n) => o.endsWith(n));
  return e === void 0 ? o : o.slice(0, -e.length);
}
import { lstat as O, rmdir as Me } from "fs/promises";
import { dirname as oe, resolve as Ne } from "path";
var re = "claude-test@builtin",
  ne = "cc-plugin-claude-test@builtin";
async function se(o) {
  if (K()) return "absent";
  let e, n;
  try {
    (e = W(re)), (n = W(ne));
  } catch (r) {
    return (
      t(`Old claude-test plugin data folder: could not find it (${d(r)})`, { level: "warn" }),
      "failed"
    );
  }
  let p = await ie(e, re, "whole", o);
  return (await ie(n, ne, "if_empty", o), p);
}
function W(o) {
  return Ne(ke(), Gw(o));
}
async function ie(o, e, n, p) {
  try {
    let r = await Be(o, e, n, p);
    if (r !== "absent") t(`Old claude-test plugin data folder ${o}: ${$e(r)}`);
    return r;
  } catch (r) {
    return (
      t(
        `Old claude-test plugin data folder ${o}: could not remove it (${d(r)}); the next session tries again`,
        { level: "warn" },
      ),
      "failed"
    );
  }
}
async function Be(o, e, n, p) {
  let r;
  try {
    r = await O(o);
  } catch (u) {
    return Ue(u) ? "absent" : "failed";
  }
  if (s.CLAUDE_CODE_PLUGIN_CACHE_DIR) return "left_relocated";
  let l = await O(oe(o));
  if (!r.isDirectory() || !l.isDirectory()) return "left_not_directory";
  if (process.getuid?.() === void 0) return "left_owner_unknown";
  if (!P(r) || !P(l)) return "left_shared";
  let h = await hp(p);
  if (Ywn(e, h)) return "left_in_use";
  if (W(e) !== o) return "left_moved";
  let [v, k] = await Promise.all([O(o), O(oe(o))]);
  if (
    !v.isDirectory() ||
    !k.isDirectory() ||
    v.dev !== r.dev ||
    v.ino !== r.ino ||
    k.dev !== l.dev ||
    k.ino !== l.ino ||
    !P(v) ||
    !P(k)
  )
    return "left_changed";
  if (n === "if_empty") {
    try {
      await Me(o);
    } catch (u) {
      let g = b(u);
      if (g === "ENOTEMPTY" || g === "EEXIST") return "left_not_empty";
      throw u;
    }
    return "removed";
  }
  return (await cl(o), "removed");
}
function P(o) {
  let e = process.getuid?.();
  if (e === void 0) return !1;
  if (o.uid !== e || (o.mode & 514) !== 0) return !1;
  return (o.mode & 16) === 0 || (o.gid === e && o.gid === process.getgid?.());
}
function Ue(o) {
  let e = b(o);
  return e === "ENOENT" || e === "ENOTDIR";
}
function $e(o) {
  switch (o) {
    case "removed":
      return "removed";
    case "left_not_directory":
      return "left in place, it or the folder above it is a link or not a folder";
    case "left_shared":
      return "left in place, it or the folder above it is not yours alone (owner, group or mode)";
    case "left_owner_unknown":
      return "left in place, the user id could not be read";
    case "left_changed":
      return "left in place, it or the folder above it changed while it was checked; the next session tries again";
    case "left_in_use":
      return "left in place, an installed plugin uses it or the install list could not be read";
    case "left_moved":
      return "left in place, the plugins folder moved while it was checked; the next session tries again";
    case "left_relocated":
      return "left in place, because it is in the plugins folder that CLAUDE_CODE_PLUGIN_CACHE_DIR names, and Claude Code does not remove it from there; delete it yourself if you no longer need it";
    case "left_not_empty":
      return "left in place, it is not empty";
    case "failed":
      return "could not read it; the next session tries again";
    case "absent":
      return "nothing to remove";
  }
}
var le = 86400000,
  Qds = 600000,
  TId = 5000,
  K9a = 60000,
  AId = 6,
  V9a = 3600000;
async function CId(o) {
  if (ae() && o !== void 0) {
    let e = await o.statMeta(ut.state("last-cleanup"));
    return e.ok && Date.now() - e.value.mtimeMs < le;
  }
  try {
    let e = await We(ce(ot(), ".last-cleanup"));
    return Date.now() - e.mtimeMs < le;
  } catch {
    return !1;
  }
}
async function Ge(o) {
  try {
    if ((await scr(o)).length > 0) {
      let { sweepScheduledDeletes: e } = await import("/$bunfs/root/chunk-5j2hc77h.js");
      await e(o);
    }
  } catch (e) {
    t(`[housekeeping] removed scheduled tasks not cleaned up, will try again: ${d(e)}`, {
      level: "warn",
    });
  }
}
async function Dyi(o, e) {
  if (K()) return;
  if (!o.backgroundHousekeeping.claim()) return;
  if ((KCi(o), Lsl(o), Gb())) {
    if ((Hzn(e), Cl())) Ywr(Ipr.id, e);
  }
  if (Sg() && ge("localSettings") !== null && !Hnn()) eco();
  let n = WXa(e);
  if ((ee(n, o.clock), se(e).catch(() => {}), Cl()))
    M7a(e), oFs(e), setInterval(oFs, V9a, e).unref();
  setInterval(s1l, V9a).unref();
  let p = 0,
    r = 0;
  function l() {
    try {
      let u = Date.now();
      if (u - r > mPt) p = u;
      if (u - p < AId * v3i() || !x()) {
        (r = u + K9a), setTimeout(l, K9a, o).unref();
        return;
      }
      te(e);
    } catch (u) {
      i(u);
    }
  }
  let h = "sentinel-unchecked";
  async function v() {
    if (fP()) {
      setTimeout(k, Qds).unref();
      return;
    }
    if (Cl() && yy() > Date.now() - 60000) {
      setTimeout(k, Qds).unref();
      return;
    }
    if (h !== "done") {
      if (h === "sentinel-unchecked") {
        if (((h = "sweep-due"), await CId(e))) {
          setTimeout(k, Qds).unref();
          return;
        }
      }
      (h = "done"),
        egn(e).then(
          (g) => {
            if (g === null) l();
            else
              t(
                `[housekeeping] leaving leftover marketplace downloads alone, as always while the retention clean-up is paused (${g}).`,
              );
          },
          (g) =>
            t(
              `[housekeeping] leftover marketplace downloads not looked for, will try again in a later session: ${d(g)}`,
              { level: "warn" },
            ),
        );
      let u = (await bUi(e)) === void 0;
      if ((await Ge(e), ae() && e !== void 0)) await wUi(ot(), o.backgroundHousekeeping);
      if (u && ae() && e !== void 0) {
        await SUi(e);
        let g = await e.write(ut.state("last-cleanup"), new Date().toISOString(), {
          publishDiscipline: "inPlace",
        });
        if (!g.ok) t(`.last-cleanup write failed: ${g.error.code}`, { level: "error" });
      } else if (u)
        await He(ce(ot(), ".last-cleanup"), new Date().toISOString()).catch((g) =>
          ka(g)
            ? t(`.last-cleanup write failed: ${g.code} ${g.message}`, { level: "error" })
            : i(g),
        );
    }
    if (Cl() && yy() > Date.now() - 60000) {
      setTimeout(k, Qds).unref();
      return;
    }
    await Cxs(), await J();
  }
  function k() {
    return v().catch((u) =>
      KDe(u) ? t(`background housekeeping failed: ${u.message}`, { level: "error" }) : i(u),
    );
  }
  setTimeout(k, TId).unref();
}
export { Qds, TId, K9a, AId, V9a, CId, Dyi };
