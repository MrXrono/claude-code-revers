// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { pGl, TFr, AFr, hGl } from "/$bunfs/root/chunk-nmxv13n0.js";
import { yyn } from "/$bunfs/root/chunk-2721cnsf.js";
import { P8a, iQe } from "/$bunfs/root/chunk-qstm7408.js";
import { RUi, xUi } from "/$bunfs/root/chunk-8bxqyca1.js";
import { Qso } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { zho } from "/$bunfs/root/chunk-b3tp1q19.js";
import { kpe } from "/$bunfs/root/chunk-0yf94mrh.js";
import { mq } from "/$bunfs/root/chunk-hmbsxxpm.js";
import { Jet } from "/$bunfs/root/chunk-5wfv927c.js";
async function vgi(e) {
  let i = e.session.then(
    (r) => ({ read: !0, session: r }),
    (r) => ({ read: !1, error: r }),
  );
  if (!(await (e.isEnabled ?? Qso)().catch(() => !1))) return { status: "disabled" };
  let o = await i;
  if (!o.read) return S("session_unreadable", o.error);
  if (o.session.archived) return { status: "disabled" };
  if (o.session.boundDeviceId === void 0) {
    let r = await (e.readUnboundCreateReason ?? ((y) => RUi(y, pGl, xUi(e.storageV5))))(
      e.sessionId,
    ).catch(() => {
      return;
    });
    return (
      l("tengu_device_bind_attach", { outcome: w("session_unbound"), created_here: r !== void 0 }),
      r === void 0 ? { status: "not_applicable" } : { status: "created_unbound", reason: r }
    );
  }
  let s;
  try {
    s = (e.isEgressAllowed ?? Jet)();
  } catch {
    s = !1;
  }
  if (!s) return D("egress");
  let n = await (e.getAccount?.() ?? mq(e.credentials));
  if (n.status === "missing") return D("account");
  if (n.status === "mismatch") return D("account_mismatch");
  let g = await (e.loadLocalDevice?.(n.accountUuid) ?? yyn(n.accountUuid, e.credentials)).then(
    (r) => ({ read: !0, held: r }),
    (r) => ({ read: !1, error: r }),
  );
  if (!g.read) return S("local_device_unreadable", g.error);
  if (g.held === void 0) return D("no_device_here");
  let v = g.held.rowPk.toLowerCase();
  if (v !== o.session.boundDeviceId.toLowerCase()) return D("other_device");
  let { toolHostLink: h } = o.session;
  return (
    l("tengu_device_bind_attach", { outcome: w("bound"), tool_host_link: p(h) }),
    c("device_bind_attach"),
    { status: "bound", deviceId: v, held: g.held, toolHostLink: h }
  );
}
function Egi(e) {
  return {
    archived: e.session_status === "archived",
    boundDeviceId: e.bound_device_uuid,
    toolHostLink: P8a(e.tool_host_status, e.device_bind_posture),
  };
}
async function O1d(e, { isEnabled: i = Qso, isEgressAllowed: o = Jet } = {}) {
  if ((e.catch(() => {}), !(await i().catch(() => !1)))) return;
  let { archived: s, boundDeviceId: n } = await e;
  if (s) return;
  try {
    return o() ? n : void 0;
  } catch {
    return;
  }
}
function Tgi(e) {
  return e.then(
    (i) => i.status === "bound",
    () => !1,
  );
}
function Agi(e) {
  return e.then(
    (i) => (i.status === "bound" ? i.deviceId : void 0),
    () => {
      return;
    },
  );
}
function Cgi(e) {
  return e.then(
    (i) => (i.status === "bound" ? i.held : void 0),
    () => {
      return;
    },
  );
}
function B({ viewerOnly: e, binding: i }) {
  return !e && i.status === "bound" && iQe(i.toolHostLink)
    ? { owner: !0, deviceId: i.deviceId }
    : { owner: !1 };
}
async function Ads(e, i) {
  try {
    let o = await i();
    return (
      o.session_status !== "archived" &&
      typeof o.bound_device_uuid === "string" &&
      o.bound_device_uuid.toLowerCase() === e.toLowerCase()
    );
  } catch (o) {
    t(`[attachBinding] re-reading the session's binding failed (keeping it): ${d(o)}`);
    return;
  }
}
async function I1d({
  sessionId: e,
  binding: i,
  deviceBridge: o,
  onNotice: s,
  repositoryTrust: n,
  readSession: g,
}) {
  return (await import("/$bunfs/root/chunk-v2tg6cc3.js")).servedToolsAttachOptions({
    owner: i.then(
      (v) => {
        let h = B({ viewerOnly: !1, binding: v });
        return () => h;
      },
      () => () => ({ owner: !1 }),
    ),
    cloudClient: !0,
    ...(o && { deviceBridge: o }),
    ...(s && { onNotice: s }),
    ...(n && { repositoryTrust: n }),
    stillBound: () =>
      i.then(
        (v) => (v.status === "bound" ? Ads(v.deviceId, g) : void 0),
        () => {
          return;
        },
      ),
    plumbing: (await import("/$bunfs/root/chunk-gyqttkfe.js")).servedSessionPlumbing(e),
  });
}
var Rgi =
  "This session can run tools on this computer, so Claude Code must first keep a copy of this folder's settings, and it could not. Check free disk space, that ~/.claude/state can be written and that this folder's .claude settings files can be read, then attach again; add --debug to see the cause.";
function xgi(e, i = {}) {
  let o = { status: "disabled" },
    s = (u, f) => t(`[remote-tools] ${u}: ${f}`),
    n = [],
    g = (u) => {
      let f = n ?? [];
      (n = void 0),
        f.forEach(([b, _]) => {
          try {
            u(b, _);
          } catch {
            s(b, _);
          }
        });
    },
    v = i.onNotice ?? s,
    h = !1,
    r,
    y,
    A = e
      .catch((u) => (t(`[deviceBind] attach binding failed unexpectedly: ${d(u)}`), o))
      .then(async (u) => {
        if (u.status !== "bound" || iQe(u.toolHostLink)) return u;
        if (h) return o;
        let f = i.loadHoldSettings
          ? await i.loadHoldSettings()
          : (await import("/$bunfs/root/chunk-96e6xpgf.js")).holdSettingsBesideAHelper;
        if (h) return o;
        return (
          (r = f((b, _) => (n ? void n.push([b, _]) : v(b, _)))),
          (y = Ut(async () => r?.end())),
          g(v),
          u
        );
      });
  return (
    A.then(
      () => {
        if (r !== void 0) c("attach_settings_held_beside_helper");
      },
      (u) => {
        m("attach_settings_held_beside_helper", "hold_failed"),
          g(s),
          t(`[deviceBind] attach could not hold the settings beside the session's helper: ${d(u)}`);
      },
    ).catch(() => {}),
    {
      binding: A.catch(() => o),
      kept: A.then(
        () => !0,
        () => !1,
      ),
      end: () => {
        (h = !0), y?.(), r?.end();
      },
    }
  );
}
function Pgi(e) {
  let i = e.binding.catch(
      (n) => (
        t(`[deviceBind] attach binding failed unexpectedly: ${d(n)}`), { status: "disabled" }
      ),
    ),
    o = !1,
    s;
  return (
    i
      .then((n) => {
        if (o || n.status !== "bound" || !iQe(n.toolHostLink)) return;
        s = (e.startRegistration ?? zho)({
          sessionId: e.sessionId,
          getAccessToken: e.getAccessToken,
          orgUuid: e.orgUuid,
          getDeviceId: () => n.deviceId,
          cloudClient: e.cloudClient,
          storageV5: e.storageV5,
          ...(e.dirSync !== void 0 && { dirSync: e.dirSync }),
          ...(e.folderRelation !== void 0 && { folderRelation: e.folderRelation }),
          ...(e.onNotice && { onNotice: e.onNotice }),
          ...(e.servedSettingsChanged && { servedSettingsChanged: e.servedSettingsChanged }),
          ...(e.deviceMcpQuestion && { deviceMcpQuestion: e.deviceMcpQuestion }),
        });
      })
      .catch((n) => {
        t(`[deviceBind] attach could not start the device registration: ${d(n)}`);
      }),
    {
      announceSettled: (n) => s?.announceSettled(n),
      serving: i.then(() => s?.serving),
      notice: i.then((n) =>
        n.status === "unbound"
          ? { text: AFr(n.reason), toast: !0 }
          : n.status === "created_unbound"
            ? { text: TFr(n.reason), toast: !0 }
            : n.status === "bound" && e.toolServingOn && !iQe(n.toolHostLink)
              ? hGl(n.toolHostLink)
              : void 0,
      ),
      stop: async () => {
        (o = !0), await s?.stop();
      },
      heldServedCall: (n) => s?.heldServedCall(n) ?? kpe,
    }
  );
}
function D(e) {
  return (
    l("tengu_device_bind_attach", { outcome: p(e) }),
    a("device_bind_attach", e),
    { status: "unbound", reason: e }
  );
}
function S(e, i) {
  if ((l("tengu_device_bind_attach", { outcome: p(e) }), e === "session_unreadable"))
    a("device_bind_attach", e);
  else m("device_bind_attach", e);
  return (
    t(`[deviceBind] attach could not check the session's binding (${e}): ${d(i)}`),
    { status: "unbound", reason: e }
  );
}
export { vgi, Egi, O1d, Tgi, Agi, Cgi, Ads, I1d, Rgi, xgi, Pgi };
