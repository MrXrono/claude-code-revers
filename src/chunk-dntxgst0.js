// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { _9 } from "/$bunfs/root/chunk-hahse2p4.js";
import { jji, QEr } from "/$bunfs/root/chunk-kb01eamh.js";
var d = f(() => u({ deviceId: o(), name: o().default("Browser"), osPlatform: o().optional() })),
  Mfs =
    "No browsers are connected. Open Chrome with the Claude extension and make sure you're signed in to the same claude.ai account.",
  QId =
    "Chrome can't be reached right now. Make sure Chrome is open with the Claude extension and signed in to the same claude.ai account, then try again.",
  wQa =
    "That browser isn't connected right now. Make sure Chrome is open with the Claude extension on that computer, then try again.";
class Dfs extends A {
  listEmpty;
  namedABrowser;
  constructor(e, r) {
    if (r) super(wQa, "claude-in-chrome browser not listed");
    else super(wQa, "claude-in-chrome switch request named no browser");
    (this.listEmpty = e), (this.namedABrowser = r);
  }
}
class obi extends A {
  constructor(e) {
    super(e, "claude-in-chrome tool call failed");
  }
}
function bQa(e) {
  return e instanceof Dfs;
}
function Lfs(e) {
  if (K_o(e)) a("chrome_browser_picker", "bridge_unreachable");
  else if (bQa(e) && e.namedABrowser)
    a("chrome_browser_picker", "browser_not_listed", { list_empty: e.listEmpty });
  else if (bQa(e)) m("chrome_browser_picker", "invalid_request");
  else m("chrome_browser_picker", "select_failed");
}
class rbi extends A {
  constructor() {
    super(QId, "claude-in-chrome bridge not reachable");
  }
}
function K_o(e) {
  return e instanceof rbi;
}
function Sjd(e) {
  if (K_o(e)) return [];
  throw e;
}
async function klr(e) {
  let r = await vQa(e, "list_connected_browsers", {});
  if (!r) return [];
  let s = I(d()).safeParse(te(r));
  if (!s.success) throw new kQa();
  return s.data;
}
class kQa extends A {
  constructor() {
    super(
      "Claude Code couldn't read the browser list it got back. This is a bug on our side, not a problem with your setup.",
      "claude-in-chrome browser list in an unknown shape",
    );
  }
}
async function Hfs(e, r, s = (n) => n) {
  if (typeof r !== "string" || r === "") throw new Dfs(!1, !1);
  try {
    await s(vQa(e, "select_browser", { deviceId: r }));
  } catch (n) {
    if (!(n instanceof obi)) throw n;
    t(`claude-in-chrome select_browser refused: ${n.message}`);
    let c = await s(klr(e));
    if (c.some((i) => i.deviceId === r)) throw n;
    throw new Dfs(c.length === 0, !0);
  }
}
async function vQa(e, r, s) {
  let n = jji(),
    c = await _9(e, { name: r, arguments: s }, void 0, !0),
    i = Array.isArray(c.content) ? c.content[0] : void 0,
    l = i && typeof i === "object" && "text" in i && typeof i.text === "string" ? i.text : void 0;
  if (jji() !== n && l !== void 0 && QEr(l))
    throw (t(`claude-in-chrome bridge not reachable: ${l}`, { level: "error" }), new rbi());
  if (c.isError) throw new obi(l || `${r} failed`);
  return l;
}
export { Mfs, QId, wQa, Dfs, obi, bQa, Lfs, rbi, K_o, Sjd, klr, kQa, Hfs, vQa };
