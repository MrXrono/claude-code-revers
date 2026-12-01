// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, Ze, eor, zTe, Zz, lho } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { vPd, Ut, RE, q2a, t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { PPd, Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { his, _Gt, W2a, AJe, G2a, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { WZ, Ppo } from "/$bunfs/root/chunk-fec5znh0.js";
import { nii } from "/$bunfs/root/chunk-abt44fpx.js";
import { uZ } from "/$bunfs/root/chunk-we8hdwty.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { z5e } from "/$bunfs/root/chunk-hrvr1hg5.js";
import { kud } from "/$bunfs/root/chunk-yhn4vepf.js";
import { mQn } from "/$bunfs/root/chunk-h3g6np79.js";
import { vIn } from "/$bunfs/root/chunk-b1p4b5bv.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { dirname as h, join as p } from "path";
var u = Io(() => W2a(new Date()));
function S() {
  return p(_Gt.errors(), u() + ".jsonl");
}
function Fur(e) {
  return p(_Gt.mcpLogs(e), u() + ".jsonl");
}
function v(e) {
  let r = vPd(e);
  return {
    write(o) {
      r.write(
        y(o) +
          `
`,
      );
    },
    flush: r.flush,
    dispose: r.dispose,
  };
}
function k() {}
class m {
  writers = new Map();
  pendingWrites = hw();
  writerFor(e) {
    let r = this.writers.get(e);
    if (!r) {
      let o = h(e),
        n = !1,
        a = [];
      (r = v({
        writeFn: (g) => {
          if (a.push(g) > 1) return;
          this.pendingWrites.run(e, async () => {
            try {
              await F(o, e, a.splice(0).join(""));
            } catch (f) {
              if (!n)
                (n = !0),
                  t(`Dropping log batch for ${e}: ${f instanceof Error ? f.message : String(f)}`);
            }
          });
        },
        flushIntervalMs: 1000,
        maxBufferSize: 50,
      })),
        this.writers.set(e, r),
        Ut(async () => {
          r?.dispose(), await this.pendingWrites.settle();
        }),
        RE(this.flushBeforeExit);
    }
    return r;
  }
  async flush() {
    for (let e of this.writers.values()) e.flush();
    await this.pendingWrites.settle();
  }
  flushBeforeExit = () => this.flush();
  async reset() {
    for (let e of this.writers.values()) e.dispose();
    await this.pendingWrites.settle(), this.writers.clear(), this.pendingWrites.clear();
  }
}
async function I(e, r) {
  let o = await Ppo(e, r);
  if (!o.ok)
    throw new A(
      `could not append to the log file (${WZ(o.error)})`,
      "could not append to the log file",
    );
}
async function F(e, r, o) {
  let n = re(),
    a = E() !== "windows" && mQn() ? I : (g, f) => n.appendFile(g, f);
  try {
    await a(r, o);
  } catch {
    await n.mkdir(e).catch(k), await a(r, o);
  }
}
function L(e, r, o) {
  return;
}
function M(e) {
  if (typeof e === "string") return e;
  if (De(e)) {
    if (typeof e.message === "string") return e.message;
    if (De(e.error) && typeof e.error.message === "string") return e.error.message;
  }
  return;
}
function b(e, r) {
  kud(r), z5e(r);
  let o = lho(r),
    n = uZ(),
    a = "";
  if (On.isAxiosError(r) && r.config?.url) {
    let g = [`url=${r.config.url}`];
    if (r.response?.status !== void 0) g.push(`status=${r.response.status}`);
    let f = M(r.response?.data);
    if (f && !n) g.push(`body=${f}`);
    a = `[${g.join(",")}] `;
  }
  if ((t(`${r.name}: ${a}${o}`, { level: "error" }), !n)) L(e, S(), { error: `${a}${o}` });
}
function P(e, r, o) {
  t(`MCP server "${r}" ${o}`, { level: "error" });
  let n = Fur(r),
    a = o instanceof Error ? lho(o) : String(o),
    g = { error: Ys(a), timestamp: new Date().toISOString(), sessionId: B(), cwd: his() };
  e.writerFor(n).write(g);
}
function d() {
  return s.CLAUDE_CODE_SKIP_MCP_DEBUG_LOG_FILES === !0 && Tn();
}
function _(e, r, o) {
  if ((t(`MCP server "${r}": ${o}`), d())) return;
  let n = Fur(r),
    a = { debug: Ys(o), timestamp: new Date().toISOString(), sessionId: B(), cwd: his() };
  e.writerFor(n).write(a);
}
var l = "Masking secrets threw, so the text was replaced with a placeholder";
class w {
  running = !1;
  report(e) {
    if (this.running) return;
    this.running = !0;
    try {
      let r = ll(),
        o = `redact_masking_threw:${zTe(e)}`;
      if (!r.has(`${o}:on`) && r.claim(`${o}:${T() ? "on" : "off"}`)) i(C(e));
    } finally {
      this.running = !1;
    }
  }
}
function T() {
  try {
    return vIn();
  } catch {
    return !1;
  }
}
function C(e) {
  try {
    if (!(e instanceof Error && eor.has(e.name))) return c();
    let r = Ze(nii(e, l), l);
    return r.message === l && Zz(r) === l ? r : c();
  } catch {
    return c();
  }
}
function c() {
  return Ze(Error("Masking secrets threw, so the text was replaced with a placeholder"), l);
}
function CTi() {
  let e = new w();
  PPd((o) => e.report(o)), G2a(W(new m()));
  let r = AJe.droppedBeforeSink;
  t(
    r === 0
      ? "Error log sink initialized"
      : `Error log sink initialized; ${r} events logged before it attached were dropped`,
  );
}
function W(e) {
  return {
    logError: (r) => b(e, r),
    logMCPError: (r, o) => P(e, r, o),
    logMCPDebug: (r, o) => _(e, r, o),
    keepsMCPDebug: () => !d() || q2a("debug"),
  };
}
export { Fur, CTi };
