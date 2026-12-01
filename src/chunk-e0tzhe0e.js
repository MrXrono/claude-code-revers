// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, yh, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
var Jka = "CheckAgainstSchema",
  Qka = f(() => Ne({ schema: yh(), value: ce() })),
  a = f(() => u({ invalid: o().optional(), mismatch: o().optional() }));
async function Tad(e, t) {
  let { cmd: r, prefixArgs: n } = Mp({ pinToCurrentBinary: !0 }),
    { stdout: i, code: c } = await dt(r, [...n, "--check-against-schema"], {
      cwd: "/",
      env: { HOME: "/nonexistent", PATH: s.PATH, NODE_ENV: "production", USER_TYPE: "external" },
      extendEnv: !1,
      input: y(Qka().parse(e)),
      abortSignal: t,
      timeout: 30000,
      maxBuffer: 1e5,
      killOutright: !0,
    });
  if (c !== 0) throw Error("The value could not be checked in the tool container.");
  return { summary: "Checked a value", output: a().parse(te(i)) };
}
export { Jka, Qka, Tad };
