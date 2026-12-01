// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, Te } from "/$bunfs/root/chunk-43ad939j.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { OTe, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { iw, Cnn, kn, $h, V_, QI, Ve, _e, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
var S = 86400000,
  x = 3600000,
  G = 3000;
function E() {
  return { "anthropic-client-os": OTe() };
}
var A8 = Io(
  async (r) => {
    try {
      return {
        success: !0,
        data: (
          await QI(
            async () => {
              let n = await Qt.get("/api/oauth/account/settings", { timeout: G, credentials: r });
              if (!n.ok) throw Error(`Failed to get Grove settings: ${n.reason}`);
              if (
                (p(n.status),
                n.data?.grove_enabled !== null && typeof n.data?.grove_enabled !== "boolean")
              )
                throw Error("Grove settings answer has no boolean or null grove_enabled");
              return n;
            },
            { credentials: r },
          )
        ).data,
      };
    } catch (e) {
      if (!(e instanceof Error) || !/data-residency|essential-traffic-only|no-auth/.test(e.message))
        t(`Failed to fetch Grove settings: ${e}`, { level: "error" });
      return (A8.cache.clear?.(), { success: !1 });
    }
  },
  () => "account",
);
async function rTs(r) {
  try {
    await QI(
      async () => {
        let e = await Qt.post(
          "/api/oauth/account/grove_notice_viewed",
          {},
          { credentials: r, headers: E() },
        );
        if (!e.ok) throw Error(`Failed to mark Grove notice viewed: ${e.reason}`);
        return (p(e.status), e);
      },
      { credentials: r },
    ),
      c("api_grove_notice_mark_viewed");
  } catch (e) {
    t(`Failed to mark Grove notice viewed: ${e instanceof Error ? e.message : String(e)}`, {
      level: "error",
    }),
      m("api_grove_notice_mark_viewed", "request_failed");
  } finally {
    A8.cache.clear?.();
  }
}
async function mKn(r, e, { onlyIfUnset: n = !1 } = {}) {
  try {
    let { data: a } = await QI(
      async () => {
        let d = await Qt.patch(
          n
            ? "/api/oauth/account/settings?opt_in_only_if_unset=grove_enabled"
            : "/api/oauth/account/settings",
          { grove_enabled: r },
          { credentials: e, headers: E() },
        );
        if (!d.ok) throw Error(`Failed to update Grove settings: ${d.reason}`);
        return (p(d.status), d);
      },
      { credentials: e },
    );
    return (
      c("api_grove_settings_update"),
      typeof a === "object" &&
      a !== null &&
      "grove_enabled" in a &&
      typeof a.grove_enabled === "boolean"
        ? a.grove_enabled
        : void 0
    );
  } catch (a) {
    t(`updateGroveSettings failed: ${String(a)}`, { level: "error" }),
      m("api_grove_settings_update", "request_failed");
    return;
  } finally {
    A8.cache.clear?.();
  }
}
async function Ihn(r, e) {
  if (!V_()) return !1;
  if (!Cnn()) return !1;
  let n = kn()?.accountUuid;
  if (!n) return !1;
  let d = _e().groveConfigCache?.[n],
    g = Date.now();
  if (!d)
    return (
      t("Grove: No cache, fetching config in background (dialog skipped this session)"),
      y(n, r, e),
      !1
    );
  if (g - d.timestamp > S)
    return (
      t("Grove: Cache stale, returning cached data and refreshing in background"),
      y(n, r, e),
      d.grove_enabled
    );
  return (t("Grove: Using fresh cached config"), d.grove_enabled);
}
async function y(r, e, n) {
  try {
    let a = $h(),
      d = await Dle(n);
    if (!d.success) {
      if (d.errorStatus !== void 0 && d.errorStatus !== 401 && a && _e().groveConfigCache?.[r])
        await Ve((u) => {
          let v = u.groveConfigCache?.[r];
          return v
            ? {
                ...u,
                groveConfigCache: { ...u.groveConfigCache, [r]: { ...v, timestamp: Date.now() } },
              }
            : u;
        }, e);
      return;
    }
    let g = d.data.grove_enabled,
      _ = _e().groveConfigCache?.[r];
    if (_?.grove_enabled === g && Date.now() - _.timestamp <= S) return;
    await Ve(
      (u) => ({
        ...u,
        groveConfigCache: {
          ...u.groveConfigCache,
          [r]: { grove_enabled: g, timestamp: Date.now() },
        },
      }),
      e,
    );
  } catch (a) {
    t(`Grove: Failed to fetch and store config: ${a}`);
  }
}
async function k(r) {
  let { data: e } = await QI(
    async () => {
      let n = await Qt.get("/api/claude_code_grove", { timeout: G, credentials: r });
      if (!n.ok) throw Error(`Failed to fetch Grove notice config: ${n.reason}`);
      if ((p(n.status), typeof n.data?.grove_enabled !== "boolean"))
        throw Error("Grove notice config answer has no boolean grove_enabled");
      return n;
    },
    { credentials: r },
  );
  return e;
}
async function _Sl(r) {
  try {
    let { notice_is_grace_period: e } = await k(r);
    return typeof e === "boolean";
  } catch {
    return (t("Failed to read whether the Grove notice is on"), !1);
  }
}
var Dle = Io(
  async (r) => {
    try {
      let e = await k(r),
        {
          grove_enabled: n,
          domain_excluded: a,
          notice_is_grace_period: d,
          notice_reminder_frequency: g,
          grove_locked_by_claude_science: _,
        } = e;
      return {
        success: !0,
        data: {
          grove_enabled: n,
          domain_excluded: a ?? !1,
          notice_is_grace_period: d ?? !0,
          notice_reminder_frequency: g,
          grove_locked_by_claude_science: _ === !0,
        },
      };
    } catch (e) {
      return (
        t(`Failed to fetch Grove notice config: ${e}`),
        Dle.cache.clear?.(),
        e instanceof b ? { success: !1, errorStatus: e.status } : { success: !1 }
      );
    }
  },
  () => "config",
);
function sTs(r, e, n) {
  if (!r.success || !e.success) return !1;
  let a = r.data,
    d = e.data;
  if (a.grove_enabled !== null) return !1;
  if (n) return !0;
  if (!d.notice_is_grace_period) return !0;
  let _ = d.notice_reminder_frequency;
  if (_ !== null && a.grove_notice_viewed_at) {
    let u = new Date(a.grove_notice_viewed_at).getTime();
    if (isNaN(u))
      return (i(Error(`Invalid grove_notice_viewed_at from API: ${a.grove_notice_viewed_at}`)), !0);
    return Math.floor((Date.now() - u) / 86400000) >= _;
  } else {
    let u = a.grove_notice_viewed_at;
    return u === null || u === void 0;
  }
}
async function vCo(r) {
  let e = await O(r),
    n = e !== void 0 && h(w(_e())[e]);
  if (n) t("Grove: the server recently confirmed a Consumer Terms answer; not asking again");
  return n;
}
async function hKn(r, e, n) {
  let a = Date.now();
  try {
    let d = r.grove_enabled;
    if (typeof d !== "boolean" && d !== null) return;
    let g = d !== null,
      _ = await O(n);
    if (_ === void 0 || g === h(w(_e())[_])) return;
    await Ve((u) => {
      let v = w(u);
      if (g === h(v[_])) return u;
      let C = Object.entries(v).filter(([P, H]) => P !== _ && h(H));
      return { ...u, groveChoiceSeenAt: Object.fromEntries(g ? [...C, [_, a]] : C) };
    }, e);
  } catch (d) {
    t(`Grove: could not save the Consumer Terms check: ${d}`);
  }
}
async function SSl(r, e) {
  if (await vCo(e)) return;
  let [n, a] = await Promise.all([A8(e), Dle(e)]);
  if (n.success) hKn(n.data, r, e);
  if (sTs(n, a, !1)) {
    let g = a.success ? a.data : null;
    if (
      (l("tengu_grove_print_viewed", { dismissable: g?.notice_is_grace_period }),
      g === null || g.notice_is_grace_period)
    )
      zb(`
An update to our Consumer Terms and Privacy Policy will take effect on October 8, 2025. Run \`claude\` to review the updated terms.

`),
        await rTs(e);
    else
      zb(`
[ACTION REQUIRED] An update to our Consumer Terms and Privacy Policy has taken effect on October 8, 2025. You must run \`claude\` to review the updated terms.

`),
        await yr(1);
  }
}
function h(r) {
  if (r === void 0) return !1;
  let e = Date.now() - r;
  return e >= 0 && e < x;
}
var F = f(() => Te(o(), T()));
function w(r) {
  let e = F().safeParse(r.groveChoiceSeenAt);
  return e.success ? e.data : {};
}
async function O(r) {
  try {
    switch (await iw(r)) {
      case "store":
        return ct(kn()?.accountUuid)?.toLowerCase();
      case "env":
      case "fd":
        return ct(s.CLAUDE_CODE_ACCOUNT_UUID)?.toLowerCase();
      case "none":
        return;
    }
  } catch (e) {
    t(`Grove: account unknown, so asking the server: ${e}`);
    return;
  }
}
class b extends A {
  status;
  constructor(r) {
    super(`HTTP ${r}`, "Grove request answered with an error status");
    this.status = r;
  }
}
function p(r) {
  if (r < 200 || r >= 300) throw new b(r);
}
export { A8, rTs, mKn, Ihn, _Sl, Dle, sTs, vCo, hKn, SSl };
