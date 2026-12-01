// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, x, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { ke, Bu, H$n } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { CZt } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { CUn, wdn, Nho, arr } from "/$bunfs/root/chunk-mgak6343.js";
import { BOt } from "/$bunfs/root/chunk-fadj6j57.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { isAbsolute as k, relative as C, sep as _ } from "path";
var Jls = "RegisterRepoRoot",
  O = 32,
  Qhi = 4096,
  S = f(() => u({ directory: o().max(Qhi), askedBy: o().min(1).max(64).optional() })),
  T = new W(() => new Map()),
  F = f(() =>
    pt([
      u({ directory: o().min(1).max(4096), alreadyTaken: x(!0).optional() }),
      u({ refusal: o().min(1).max(64) }),
    ]),
  );
async function t8a(s, g, a) {
  let { directory: y, askedBy: n } = S().parse(s),
    h = a.toolUseContext(),
    { workspaceRoot: e = { kind: "absent" } } = a,
    r;
  try {
    r = await arr(
      y,
      () => ({
        ...Y(h),
        additionalWorkingDirectories: new Map(
          e.kind === "valid" ? [[e.root, { path: e.root, source: "cliArg" }]] : [],
        ),
      }),
      ke(),
      !0,
    );
  } catch (i) {
    let d = wdn(i);
    if (d === void 0) throw i;
    if (d === "outside_scope") {
      let w =
        e.kind === "valid"
          ? "the folder is not below the workspace root"
          : e.kind === "invalid"
            ? `the workspace root is invalid: ${e.fault}`
            : "no workspace root";
      t(`${Jls}: outside_scope: ${w}`, { level: "warn" });
    }
    return p(d);
  }
  let l = e.kind === "valid" ? C(e.real, r) : "";
  if (
    e.kind === "valid" &&
    !Nho(r, ke(), [], []).allowed &&
    (k(l) || l.split(_).some((i) => i === "" || i.startsWith(".")))
  )
    return (
      t(
        `${Jls}: outside_scope: the folder is not strictly below where the workspace root led at the daemon's start, or a folder on the way has a name that starts with a dot`,
        { level: "warn" },
      ),
      p("outside_scope")
    );
  g.throwIfAborted();
  let c = Bu(),
    R = T.of(a.session.host),
    m = c.includes(r);
  if (!m) {
    if (c.length >= O) return p("too_many");
    if ((CUn(), H$n(r), n !== void 0)) R.set(r, n);
    CZt(r), Me.refreshConfig();
  }
  return (
    await BOt(),
    {
      summary: "folder registered",
      output: { directory: r, ...(m && (n === void 0 || R.get(r) !== n) && { alreadyTaken: !0 }) },
    }
  );
}
function p(s) {
  return { summary: `folder not registered: ${s}`, output: { refusal: s } };
}
export { Jls, Qhi, t8a };
