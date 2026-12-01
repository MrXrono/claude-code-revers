// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Ut, t, te, di, s$n } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Im, nDr, R$s } from "/$bunfs/root/chunk-80fdvzwc.js";
import { wDe, gPi, yPi } from "/$bunfs/root/chunk-w3zbtnpq.js";
import { I0, mGi, _Gi, VRs, uPo } from "/$bunfs/root/chunk-y7g28txe.js";
import { CS } from "/$bunfs/root/chunk-k50fr7wn.js";
var h = 1,
  grr = "upgrade_relay_marker";
function k(e) {
  return e === grr;
}
var g = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  E = f(() =>
    u({
      schema_version: T().int(),
      conversation_uuid: o().regex(g),
      anchor_line_uuid: o().regex(g),
      anthropic_version: o().regex(/^\d{4}-\d{2}-\d{2}$/),
      model: o().min(1).optional(),
      automation_tools: M()
        .optional()
        .catch(void 0),
    }),
  ),
  y = 16384;
function ids(e) {
  if (Buffer.byteLength(e, "utf8") > y)
    return { ok: !1, reason: `marker exceeds the ${y}-byte cap` };
  let d;
  try {
    d = te(e);
  } catch {
    return { ok: !1, reason: "marker is not valid JSON" };
  }
  let n = u({ schema_version: T().int() }).loose().safeParse(d);
  if (!n.success) return { ok: !1, reason: "marker has no integer schema_version" };
  if (n.data.schema_version > h)
    return {
      ok: !1,
      reason: `marker schema_version ${n.data.schema_version} exceeds this consumer's ceiling ${h}`,
    };
  if (n.data.schema_version < 1)
    return {
      ok: !1,
      reason: `marker schema_version ${n.data.schema_version} is below the producer's floor of 1`,
    };
  let i = E().safeParse(d);
  if (!i.success)
    return {
      ok: !1,
      reason: `marker shape invalid: ${i.error.issues[0]?.message ?? "unknown issue"}`,
    };
  return { ok: !0, marker: i.data };
}
var x = f(() =>
    u({
      type: o().optional(),
      subtype: o().optional(),
      uuid: o().optional(),
      content: o().optional(),
    }).loose(),
  ),
  b = { armed: !1, code: "latch_not_inactive", reason: "teleport state is not inactive" };
function sQe(e) {
  J(e.outcome === "refused" ? "warn" : "info", "cli_teleport_arm_verdict", e);
}
var v = 67108864;
function w(e) {
  try {
    let d = di(e),
      n = x().safeParse(d);
    return n.success ? n.data : null;
  } catch {
    return null;
  }
}
var O = [grr, "\\u005", "\\u006", "\\u007"];
function L(e) {
  let d = Math.max(1000, e.length / 4096),
    n = new Set();
  for (let i of O) {
    let s = e.indexOf(i);
    while (s !== -1) {
      if (
        (n.add(
          e.lastIndexOf(
            `
`,
            s,
          ) + 1,
        ),
        n.size > d)
      )
        return e.toString().split(`
`);
      let r = e.indexOf(
        `
`,
        s,
      );
      s = r === -1 ? -1 : e.indexOf(i, r);
    }
  }
  return [...n]
    .sort((i, s) => i - s)
    .map((i) => {
      let s = e.indexOf(
          `
`,
          i,
        ),
        r = s === -1 ? e.length : s;
      return typeof e === "string" ? e.slice(i, r) : e.toString("utf8", i, r);
    });
}
function P({ rawSeedLines: e, liveMessages: d, ingressOrigin: n, remoteSessionId: i }) {
  if (I0().status !== "inactive") return b;
  let s = null;
  for (let m = e.length - 1; m >= 0; m--) {
    let _ = e[m];
    if (_.trim() === "") continue;
    let p = w(_);
    if (p?.type === "system" && k(p.subtype)) {
      s = p;
      break;
    }
  }
  if (s === null)
    return {
      armed: !1,
      code: "no_marker_line",
      reason: "no teleport marker line in the seed transcript",
    };
  let r = s.uuid,
    l = s.content;
  if (typeof r !== "string" || typeof l !== "string")
    return {
      armed: !1,
      code: "marker_line_shape",
      reason: "marker line is missing its uuid or string content",
    };
  return ads({
    markerLineUuid: r,
    markerContent: l,
    liveMessages: d,
    ingressOrigin: n,
    remoteSessionId: i,
  });
}
function ads({
  markerLineUuid: e,
  markerContent: d,
  liveMessages: n,
  ingressOrigin: i,
  remoteSessionId: s,
}) {
  if (I0().status !== "inactive") return b;
  let r = ids(d);
  if (!r.ok) return { armed: !1, code: "marker_refused", reason: r.reason };
  let l = n.map((p) => p.uuid),
    m = l.indexOf(r.marker.anchor_line_uuid);
  if (m === -1)
    return {
      armed: !1,
      code: "anchor_not_in_view",
      reason: "marker anchor line uuid is not present in the hydrated view",
    };
  if (l.indexOf(r.marker.anchor_line_uuid, m + 1) !== -1)
    return {
      armed: !1,
      code: "anchor_not_unique",
      reason:
        "marker anchor line uuid occurs more than once in the hydrated view \u2014 refusing a possibly planted duplicate",
    };
  if (
    n
      .slice(m + 1)
      .some(
        (p) =>
          p.type === "attachment" &&
          p.attachment.type === "thinking_stripped" &&
          R$s(p.attachment) === void 0,
      )
  )
    return {
      armed: !1,
      code: "relay_already_ended",
      reason:
        "the relay already ended: a whole-history thinking_stripped marker follows the marker anchor in the hydrated view",
    };
  let _ = l.slice(0, m + 1);
  return (
    mGi({
      status: "active",
      marker: r.marker,
      markerLineUuid: e,
      preAnchorLineUuids: _,
      ingressOrigin: i,
      remoteSessionId: s,
    }),
    t(
      `teleport relay armed (server-driven): marker line ${e}, anchor ${r.marker.anchor_line_uuid}, ${_.length} guarded pre-anchor lines`,
    ),
    { armed: !0 }
  );
}
function b1d(e, d) {
  if ((VRs(), !yPi())) {
    sQe({ outcome: "absent" });
    return;
  }
  if (d) {
    S(`boot_unreached_${e}`);
    return;
  }
  a("upgrade_teleport_cache", `boot_unreached_${e}`),
    sQe({ outcome: "refused", error_code: `boot_unreached_${e}` }),
    t(
      `teleport relay carriers present but the resume lane exited before boot (${e}) \u2014 standard path`,
      { level: "warn" },
    );
}
async function B(e, d) {
  let n = Im(e),
    i = CS(n, d);
  if (i !== void 0) {
    let r = await nDr(i.key, v, i.backend).catch((l) => {
      t(`teleport relay seed read through storage threw; falling back to the file: ${String(l)}`, {
        level: "warn",
      });
      return;
    });
    if (r === null) throw Error("seed transcript stream not found");
    if (r?.ok) return r.content;
    if (r !== void 0) {
      let l = "telemetryCode" in r.error ? r.error.telemetryCode : void 0;
      if (l === "ELOOP" || l === "ENXIO")
        throw (
          t(
            `teleport relay seed read refused by storage (${l}); the file is not re-read directly`,
            { level: "warn" },
          ),
          Error(
            "seed transcript refused by storage: a linked or indirect transcript file is not read",
          )
        );
      t(
        `teleport relay seed read through storage failed (${r.error.code}); falling back to the file`,
        { level: "warn" },
      );
    }
  }
  let { bytes: s } = await s$n(n, v);
  return s;
}
async function k1d(e, d, n, i) {
  try {
    let s = wDe();
    if (!s) {
      let r = gPi();
      if (r !== null)
        a("upgrade_teleport_cache", "env_config_refused"),
          sQe({ outcome: "refused", error_code: "env_config_refused", cause: r }),
          t(`teleport relay carriers present but env config refused (${r}) \u2014 standard path`, {
            level: "warn",
          });
      else sQe({ outcome: "absent" });
      return;
    }
    try {
      let r = await B(e, n),
        l = P({
          rawSeedLines: L(r),
          liveMessages: d,
          ingressOrigin: s.ingressOrigin,
          remoteSessionId: s.remoteSessionId,
        });
      if (i && !l.armed && l.code === "no_marker_line") S(l.code);
      else if (!l.armed)
        a("upgrade_teleport_cache", l.code),
          sQe({ outcome: "refused", error_code: l.code }),
          t(`teleport relay not armed: ${l.reason}`);
      else c("upgrade_teleport_cache"), sQe({ outcome: "armed" });
    } catch (r) {
      a("upgrade_teleport_cache", "boot_failed"),
        sQe({ outcome: "refused", error_code: "boot_failed" }),
        t(`teleport relay boot failed: ${String(r)}`, { level: "warn" });
    }
  } finally {
    VRs();
  }
}
function S(e) {
  Ut(uPo),
    _Gi(e),
    sQe({ outcome: "awaiting_handoff" }),
    t(`prompt-cache relay not armed at boot (${e}); a hand-off may still arm it`);
}
export { grr, ids, sQe, ads, b1d, k1d };
