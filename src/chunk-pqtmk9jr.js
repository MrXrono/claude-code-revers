// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { TIr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { En, HS, Fue } from "/$bunfs/root/chunk-xs6bnakv.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { stat as u } from "fs/promises";
var f = "claudecode/repoHooksStamp",
  X3a = 4096,
  Eho = ["userSettings", ...ST];
async function shi(s = 0) {
  let n = [...Eho.map(En), HS()];
  return [
    ...(await Promise.all(
      n.map(async (e) => {
        if (e === void 0) return "-";
        try {
          let { ino: r, size: i, ctimeNs: l } = await u(e, { bigint: !0 });
          return `${r}:${i}:${l}`;
        } catch (r) {
          return _n(r) ? "-" : `?${b(r)}`;
        }
      }),
    )),
    s,
  ].join("|");
}
var dUn = new W(() => ({ news: 0, rereads: 0 })),
  _ = [500, 1000, 2000, 4000, 8000, 15000].concat(Array(7).fill(30000));
async function J3a(s, n, o = _) {
  let e = dUn.of(s);
  if ((e.stopRereads?.(), n.length === 0)) {
    e.rereads = 0;
    return;
  }
  let r = new AbortController();
  e.stopRereads = () => r.abort();
  try {
    for (let i of o.slice(e.rereads)) {
      if ((await G(i, r.signal, { unref: !0 }), r.signal.aborted)) return;
      if ((e.rereads++, n.some((l) => Fue(l) !== "unreadable"))) {
        e.news++, await e.tell?.();
        return;
      }
    }
  } catch (i) {
    t(`repo settings notice not sent: ${d(i)}`);
  }
}
function Q3a(s, n, o = () => !1) {
  let e = dUn.of(s);
  if (((e.tell = n), e.stop !== void 0)) return;
  let r = vi.subscribe((i) => {
    if (!o() && !Eho.some((p) => p === i)) return;
    if ((e.news++, e.tell === void 0)) {
      a("mcp_serve_repo_settings_notice", "no_caller");
      return;
    }
    e.tell()
      .then(() => c("mcp_serve_repo_settings_notice"))
      .catch((p) => {
        a("mcp_serve_repo_settings_notice", "not_sent"),
          t(`repo settings notice not sent: ${d(p)}`);
      });
  });
  (e.stop = () => {
    r(), e.stopRereads?.(), (e.stop = void 0);
  }),
    vi.initialize(async () => !1);
}
function Z3a(s, n) {
  let o = dUn.of(s);
  if (o.stop !== void 0) o.tell = n;
}
function eYa(s, n) {
  let o = dUn.of(s);
  if (o.tell === n) o.tell = void 0;
}
function tYa(s, n, o, e, r) {
  s.setRequestHandler(n, async (i, l) => {
    let p = i.params._meta?.[TIr],
      m = await (o && p !== void 0
        ? (await import("/$bunfs/root/chunk-6tarvkjf.js")).answerWithWatchedFiles(
            { server: s, host: e, watched: p },
            [i, l],
            r,
          )
        : r(i, l));
    if (!o || i.params._meta?.[f] !== "1") return m;
    return { ...m, _meta: { ...m._meta, [f]: await shi(dUn.of(e).news) } };
  });
}
export { X3a, Eho, shi, dUn, J3a, Q3a, Z3a, eYa, tYa };
