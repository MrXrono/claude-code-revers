// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le, b$ } from "/$bunfs/root/chunk-jzqawf6h.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Ef, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { VK, uDa } from "/$bunfs/root/chunk-146dcaqz.js";
import { Bwa } from "/$bunfs/root/chunk-t357ka0x.js";
import { Df } from "/$bunfs/root/chunk-k7e28v9r.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
var xbt = "read_artifact",
  NYs = "get_artifact",
  kno = "read_file",
  Nwa = "read_asset",
  vno = "read_shared_artifact",
  Sge = "read_comments",
  Dit = "reply_comment",
  Jqr = "resolve_comment",
  uPe = "reply_shared_comment",
  Fwa = "list_types",
  rVo = "describe_type",
  sVo = "list_artifacts";
function pne() {
  return (
    !Ef() &&
    (!!s.CLAUDE_CODE_REMOTE || !!s.CLAUDE_CODE_REMOTE_SESSION_ID || (Df() !== null && !lu()))
  );
}
function FYs() {
  return (
    Bwa() &&
    !Ef() &&
    !pne() &&
    !s.CLAUDE_CODE_WEBFETCH_USE_CCR_PROXY &&
    !s.CLAUDE_CODE_WEBFETCH_MCP_TOOL
  );
}
function $wa(t) {
  return FYs() && uDa(t);
}
function X0(t) {
  return go(xs, t);
}
function Qqr(t) {
  return { name: X0(t), mcpInfo: { serverName: xs, toolName: t } };
}
function md() {
  return b$() && le().builtInArtifactHiddenForMcp;
}
function mZt(t) {
  let e = VK;
  return [t.name, t.underlyingV1ToolName, t.familyParentToolName].some(
    (o) => o !== void 0 && e.includes(o),
  );
}
function Uwa(t) {
  return md() && t.some((e) => e.mcpInfo?.serverName === xs);
}
function Cqd(t) {
  return md() && t.mcpInfo?.serverName === xs;
}
function Rqd(t) {
  if (!md()) return [];
  return [xbt, NYs, ...(t ? [kno] : [])].map(Qqr);
}
class n {
  tool = null;
  register(t) {
    this.tool = t;
  }
}
var $Ys = new n();
function iVo() {
  return md() ? ($Ys.tool ?? void 0) : void 0;
}
export {
  xbt,
  NYs,
  kno,
  Nwa,
  vno,
  Sge,
  Dit,
  Jqr,
  uPe,
  Fwa,
  rVo,
  sVo,
  pne,
  FYs,
  $wa,
  X0,
  Qqr,
  md,
  mZt,
  Uwa,
  Cqd,
  Rqd,
  $Ys,
  iVo,
};
