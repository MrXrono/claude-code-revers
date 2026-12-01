// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zat, cRa, aQs, uRa, A5o, iZs, Gc, zf, on, _o, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { A5t, C5t } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Lbe, yK, CN } from "/$bunfs/root/chunk-zfrrc5rt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var f = 5000;
function fwl(r) {
  let e = p.last.then(() => g(r));
  return (
    (p.last = e.catch(() => {
      return;
    })),
    e
  );
}
function M$i() {
  return p.last;
}
var p = se({ last: Promise.resolve() }, (r) => {
  r.last = Promise.resolve();
});
async function g(r) {
  if (r !== null && k(r)) return u("not_representable");
  if (Lbe() !== "primary") return u("not_primary");
  if (zat() !== "served") return u("not_served");
  let e = yK();
  if (e === null || e.kind !== "account") return u("no_account_scope");
  let s = CN();
  if (r !== null) return v(e, s, r);
  let i = A5t(e, s)?.catalog,
    o = i ? i.state : cRa(),
    n = iZs(uRa(o));
  if (n === void 0) return u("no_saved_pick");
  let l = _o();
  if (l !== "pro" && l !== "max" && l !== "team" && zf(n) === zf(Gc()))
    return (aQs(o), u("saved_pick_is_default"));
  let d = A5t(e, s);
  await _(e, s, void 0, null);
  let S = A5t(e, s),
    m = await v(e, s, null);
  if (m.status !== "ok" && A5t(e, s) === S) {
    if ((aQs(o), d !== void 0 && S !== d))
      await C5t(e, s, { ...d, staleAt: Math.min(d.staleAt, Date.now()) });
  }
  return m;
}
async function v(r, e, s) {
  let i = { model: s === null ? null : on(s) };
  try {
    let o = await Qt.patch(`/api/organizations/:orgUUID/model_selector_state/${e}`, i, {
      auth: "teleport-org",
      isBackground: !0,
      timeout: f,
      validateStatus: () => !0,
    });
    if (!o.ok)
      return (
        t(`[servedCatalog] selection write (${e}) skipped: ${o.reason}`),
        a("model_default_server_sync", `declined_${o.reason}`),
        { status: "skipped", reason: "declined" }
      );
    let n = o.status;
    if (n < 200 || n >= 300)
      return (
        t(`[servedCatalog] selection write (${e}): HTTP ${n}`),
        a("model_default_server_sync", `http_${n}`),
        { status: "error", reason: "http_status", httpStatus: n }
      );
    return (
      t(`[servedCatalog] selection write (${e}) ok`),
      c("model_default_server_sync"),
      await _(r, e, o.data, i.model),
      { status: "ok", httpStatus: n }
    );
  } catch (o) {
    let n = oa(o).kind;
    return (
      t(`[servedCatalog] selection write (${e}) failed: ${n}`),
      a("model_default_server_sync", `network_${n}`),
      { status: "error", reason: "network" }
    );
  }
}
async function _(r, e, s, i) {
  let o = A5t(r, e),
    n = A5o().safeParse(s),
    l =
      n.success && n.data.id === e
        ? { ...n.data, selection_source: n.data.selection_source ?? "user_setting" }
        : i === null
          ? { id: e }
          : { ...(o?.catalog?.state ?? { id: e }), model: i, selection_source: "user_setting" };
  if ((aQs(l), o === void 0 || o.catalog === null)) return;
  await C5t(r, e, {
    ...o,
    etag: void 0,
    staleAt: Math.min(o.staleAt, Date.now()),
    catalog: { ...o.catalog, state: l },
  });
}
function u(r) {
  return (t(`[servedCatalog] selection write skipped: ${r}`), { status: "skipped", reason: r });
}
function k(r) {
  let e = r.trim().toLowerCase();
  return e === "opusplan" || e === "opusplan[1m]";
}
export { fwl, M$i };
