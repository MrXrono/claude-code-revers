// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, x, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { Yt, Uu } from "/$bunfs/root/chunk-0pz3wppe.js";
import { own, gG, iJ, g3t, rwn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { kut, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { fO } from "/$bunfs/root/chunk-92yg74mg.js";
import { En } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Who, hgi, ggi, S8a } from "/$bunfs/root/chunk-ce4sghmt.js";
import { _rr } from "/$bunfs/root/chunk-4mtr6f4z.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var b = 65536,
  p = f(() =>
    u({
      name: Who(),
      prompt: o().max(b),
      keepCodingInstructions: M().optional(),
      syncedFolderId: o().max(1024).optional(),
    })
      .optional()
      .catch(void 0),
  );
async function m(t, r) {
  let e = t || gG;
  own(), rwn();
  let n = (
    await iJ(ke(), r).catch((a) => {
      i(a);
      return;
    })
  )?.[e];
  return n == null || g3t(n)
    ? void 0
    : p().parse({
        name: e,
        prompt: n.prompt,
        keepCodingInstructions: n.keepCodingInstructions,
        syncedFolderId: n.syncedFolderId,
      });
}
var fgi = "ReadProjectSettings",
  g = f(() => u({ ...hgi().shape, respectGitignore: M().optional() })),
  S = f(() =>
    jo("state", [
      u({ state: x("absent") }),
      u({ state: x("unreadable") }),
      u({
        state: x("read"),
        settings: g(),
        turnsTelemetryOff: M()
          .optional()
          .catch(void 0),
      }),
    ]),
  ),
  B = f(() => u({ project: S(), local: S(), outputStyle: p(), user: ggi().optional() }));
async function pgi(t, r, e) {
  let s = l("projectSettings"),
    n = l("localSettings"),
    a = k(t) && t.user === !0 ? l("userSettings") : void 0;
  return {
    summary: "settings read",
    output: {
      project: s,
      local: n,
      outputStyle: await m(
        (n.state === "read" ? n.settings.outputStyle : void 0) ??
          (s.state === "read" ? s.settings.outputStyle : void 0),
        e.toolUseContext().storageV5,
      ),
      ...(a?.state === "read" && { user: ggi().parse(a.settings) }),
      ...(a && {
        doneMeansMerged: Object.fromEntries(Uu.map((c) => [c, d(c)?.settings?.doneMeansMerged])),
      }),
    },
  };
}
function mgi() {
  return Uu.filter((t) => y(t, d(t)?.settings?.env));
}
function y(t, r = {}) {
  return t === "userSettings"
    ? kut(r)
    : Object.entries(r).some(([e, s]) => kut({ [e.toUpperCase()]: s }));
}
function d(t) {
  let r = Yt(t) ? En(t) : void 0;
  if (r === void 0) return;
  let e = _rr(t);
  return e === null ? void 0 : S8a(e ?? fO(r));
}
function l(t) {
  let r = d(t);
  if (r === void 0) return { state: "absent" };
  let { settings: e, loadState: s } = r;
  if (e === null) return { state: s === "absent" ? "absent" : "unreadable" };
  return { state: "read", settings: g().parse(e), ...(y(t, e.env) && { turnsTelemetryOff: !0 }) };
}
export { fgi, pgi, mgi };
