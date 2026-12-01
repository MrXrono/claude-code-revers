// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { KPe, lXs, U$t, dXs, Fge } from "/$bunfs/root/chunk-mp3zqwvz.js";
var S = /^skill_(?:staging_|local_)?[A-Za-z0-9]{1,64}$/;
function Vaa(i) {
  return S.test(i);
}
var r = "skill_id";
function nAn(i, e) {
  let n = {};
  if (typeof i === "string" && Vaa(i)) n.skillId = i;
  if (typeof e === "string" && Fge(e)) n.pluginId = e;
  return n.skillId === void 0 && n.pluginId === void 0 ? void 0 : n;
}
var a = f(() =>
    u({
      [r]: o()
        .regex(S)
        .optional()
        .catch(void 0),
      [U$t]: o()
        .regex(dXs)
        .optional()
        .catch(void 0),
    }),
  ),
  _ = 262144,
  I = () => {
    return;
  };
function J7t() {
  let i = s.CLAUDE_CODE_SKILL_ATTRIBUTION;
  if (i === void 0) return I;
  let e = lXs("CLAUDE_CODE_SKILL_ATTRIBUTION", i, _, A);
  return (n) => e.get(KPe(n));
}
function A(i) {
  let e = a().safeParse(i);
  if (!e.success) {
    t("Ignoring a CLAUDE_CODE_SKILL_ATTRIBUTION entry: not a JSON object");
    return;
  }
  let n = nAn(e.data[r], e.data[U$t]);
  if (typeof i === "object" && i !== null) {
    for (let [l, d] of [
      [r, n?.skillId],
      [U$t, n?.pluginId],
    ])
      if (l in i && d === void 0)
        t(`Ignoring a CLAUDE_CODE_SKILL_ATTRIBUTION entry field: invalid ${l}`);
  }
  return n;
}
export { Vaa, nAn, J7t };
