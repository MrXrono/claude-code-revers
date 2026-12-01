// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rqe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { lB, f7t } from "/$bunfs/root/chunk-xmnesbqk.js";
import { Vre } from "/$bunfs/root/chunk-4rf4mbxq.js";
import { XD } from "/$bunfs/root/chunk-940nphcw.js";
import { Qor } from "/$bunfs/root/chunk-d13gx42s.js";
import { dirname as d } from "path";
import { realpath as f } from "fs/promises";
async function vRt(e) {
  try {
    return cn(await f(`${e}/`)) === e ? e : void 0;
  } catch {
    return;
  }
}
function ZBd(e, n) {
  let { shell: i } = XD.of(n),
    { cwd: t, originalCwd: r } = ci(n);
  if (!i.isWatched)
    (i.isWatched = !0),
      (i.hasMoved = t !== r),
      n.subscribe(() => {
        if (((i.hasMoved ||= n.project?.cwd !== r), n.project?.cwd !== i.taken))
          (i.taken = void 0), (i.unseen = void 0);
      });
  if (e === void 0 || e === t || i.hasMoved) return;
  if (typeof e !== "string" || !Qor(r, e)) {
    a("mcp_serve_shell_directory_held", "outside_launch_directory");
    return;
  }
  (i.taken = e), (i.unseen = e), n.setCwd(e), Vre(), c("mcp_serve_shell_directory_held");
}
function Bls(e, n) {
  return XD.peek(e)?.shell.taken === n;
}
async function Phi(e, n, i) {
  let { shell: t } = XD.of(e);
  if (i && t.unseen === n)
    (t.unseen = void 0),
      (t.isMadeAgainUntold = !0),
      (t.making = {
        path: n,
        made: g(n, ci(e).originalCwd)
          .catch(() => "unknown")
          .then(async (r) => {
            if ((await vRt(n)) !== void 0) return (c("mcp_serve_shell_directory_made_again"), !0);
            return (
              (t.isMadeAgainUntold = r === void 0),
              a("mcp_serve_shell_directory_made_again", r ?? "not_intact"),
              !1
            );
          }),
      });
  return t.making?.path === n && (await t.making.made) && (await vRt(n)) !== void 0;
}
async function Ohi(e, n, i) {
  let { shell: t } = XD.of(e);
  if (!t.makesLaunchDirectory) return !1;
  let r = new Map(t.launchMadeToldBy);
  for (let o of [s, i ?? s]) t.launchMadeToldBy.set(o, void 0);
  return (
    (t.makingLaunch ??= l(n).then((o) => {
      if (((t.makingLaunch = void 0), !o)) t.launchMadeToldBy = r;
      return o;
    })),
    t.makingLaunch
  );
}
var s = "";
function jls(e, n, i, t) {
  let { launchMadeToldBy: r } = XD.of(e).shell,
    o = i ?? s;
  if (!r.has(o) || n !== ci(e).originalCwd) return !1;
  let u = r.get(o);
  if (u === void 0) return (r.set(o, t ?? null), !0);
  return u === t;
}
async function l(e) {
  let n = await m(e).catch(() => "unknown");
  if ((await vRt(e)) !== void 0) return (c("mcp_serve_launch_directory_made_again"), !0);
  return (a("mcp_serve_launch_directory_made_again", n ?? "not_intact"), !1);
}
async function m(e) {
  let n = await lB(d(e), 0);
  if (n === "absent") n = await lB(d(e), 1);
  if (typeof n === "string") return n;
  let i = await f7t(n);
  if ((await n.release(), i !== !0)) return i;
  let t = await lB(e, 1);
  if (typeof t === "string") return t;
  await t.release();
  return;
}
async function g(e, n) {
  let i = e.slice(n.length);
  if (i.includes("/.")) return "dot_part";
  if (!rqe(e)) return "not_a_plain_directory";
  let t = await lB(`${n}/${i.split("/")[1]}`, 1);
  if (typeof t === "string") return t;
  let r = await f7t(t);
  if ((await t.release(), r !== !0)) return r;
  let o = await lB(e, It(i, "/"));
  if (typeof o === "string") return o;
  await o.release();
  return;
}
export { vRt, ZBd, Bls, Phi, Ohi, jls };
