// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { cor } from "/$bunfs/root/chunk-4ja1j94k.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xJe } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Y_, fh } from "/$bunfs/root/chunk-gex1cjhc.js";
import { closeSync as d, constants as u, openSync as i } from "fs";
import { ReadStream as p } from "tty";
var Pqn = "CLAUDE_CODE_RELAUNCH_TERMINAL_SIZE";
function PAr() {
  let { columns: e, rows: r } = process.stdout;
  if (!e || !r) return {};
  return { [Pqn]: `${e}x${r}` };
}
function o() {
  let e = s.CLAUDE_CODE_RELAUNCH_TERMINAL_SIZE;
  if ((s.unset(Pqn), e === void 0 || !process.stdout.isTTY)) return;
  let r = /^([1-9]\d{0,3})x([1-9]\d{0,3})$/.exec(e);
  if (!r) return;
  (process.stdout.columns ||= Number(r[1])), (process.stdout.rows ||= Number(r[2]));
}
var m = "tengu_valiant_quail";
function c() {
  if (process.stdin.isTTY) return { kind: "stdin" };
  if (Le(!1)) return { kind: "unavailable", reason: "ci" };
  if (cor() === "mcp") return { kind: "unavailable", reason: "mcp" };
  try {
    let e = i("/dev/tty", "r"),
      r = new p(e);
    return (
      xJe(r),
      r.on("error", (n) => {
        l("tengu_tty_stream_error", Y_(n)), t(`/dev/tty stream error: ${n}`, { level: "debug" });
      }),
      (r.isTTY = !0),
      { kind: "override", stream: r }
    );
  } catch (e) {
    return (
      t(`Could not open /dev/tty for stdin override: ${e}`, { level: "error" }),
      { kind: "unavailable", reason: "tty_unavailable" }
    );
  }
}
class a {
  input = null;
  terminalForChildren = null;
  get() {
    return (this.input ??= c());
  }
  childTerminal() {
    try {
      return (this.terminalForChildren ??= i("/dev/tty", u.O_RDWR | Ho));
    } catch (e) {
      return (t(`Could not open /dev/tty for a child: ${e}`, { level: "error" }), "ignore");
    }
  }
  reset() {
    (this.input = null), (this.terminalForChildren = null);
  }
}
var dwe = new a();
function OAr() {
  let e = dwe.input;
  return e?.kind === "override" && Ir(m, !0) ? e.stream : void 0;
}
function MPo() {
  return OAr() === void 0 ? "inherit" : dwe.childTerminal();
}
function hxs() {
  return OAr() === void 0 ? "inherit" : "ignore";
}
function Azi() {
  if (hxs() === "ignore") d(0), i("/dev/null", "r");
}
function PI(e = !1) {
  o();
  let r = dwe.get(),
    n = { exitOnCtrlC: e };
  if (r.kind === "override") n.stdin = r.stream;
  return ((n.isScreenReaderEnabled = fh()), n);
}
export { Pqn, PAr, dwe, OAr, MPo, hxs, Azi, PI };
