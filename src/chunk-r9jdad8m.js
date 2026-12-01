// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { by, J_e } from "/$bunfs/root/chunk-4ja1j94k.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { vY } from "/$bunfs/root/chunk-qv51pjxt.js";
var l = 1000;
function Lco(e = process.argv.slice(2)) {
  return J_e(e) && by("--output-format", e) === "stream-json";
}
function yXe() {
  return Le(process.env.CLAUDE_CODE_STARTUP_FAILURE_RESULTS);
}
var d = new Set(["org_config_required_unavailable", "org_config_refused", "config_file_invalid"]);
function f(e) {
  return d.has(e) || yXe();
}
function Hco(e, t = process.argv.slice(2)) {
  let r = by("--session-id", t);
  return (by("--sdk-url", t) === void 0 ? ct(r) : r) || e;
}
function yTt({
  sessionId: e,
  message: t,
  reason: r,
  codeModeRefusal: i,
  invalidConfigFile: n,
  resultIndex: s = 0,
}) {
  return {
    ...vY(e, [t]),
    ...(r !== void 0 && { startup_failure_reason: r }),
    ...(i !== void 0 && { code_mode_refusal: i }),
    ...(n !== void 0 && { invalid_config_file: n }),
    ...(s !== null && { result_index: s }),
  };
}
async function Iz(e) {
  if (f(e.reason)) await fsn([yTt({ ...e, sessionId: Hco(e.sessionId) })]);
}
async function fsn(e, { goesOn: t = !1 } = {}) {
  let r = process.stdout;
  if (!Lco() || r.writableEnded || r.destroyed) return !1;
  let i = e
      .map(
        (o) =>
          JSON.stringify(o) +
          `
`,
      )
      .join(""),
    n = (o) => {},
    s = new Promise((o) => {
      n = o;
    }),
    a = () => n(!1);
  r.once("error", a);
  try {
    r.write(i, (o) => n(!o));
  } catch {
    return !1;
  }
  let u = (await ue(s, l)) ?? !1;
  if (t && u) r.off("error", a);
  return u;
}
export { Lco, yXe, Hco, yTt, Iz, fsn };
