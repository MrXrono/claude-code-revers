// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ey, Vn } from "/$bunfs/root/chunk-km97xqf9.js";
import { YDn } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Ry } from "/$bunfs/root/chunk-nctk1ycw.js";
import { u7 } from "/$bunfs/root/chunk-gtkb116k.js";
import { kaa, ijr, ajr, Caa } from "/$bunfs/root/chunk-xwmvshwe.js";
import { CK } from "/$bunfs/root/chunk-txv8ydw0.js";
var d = 14,
  f = 10;
async function n4t() {
  try {
    let e = YDn();
    if (e === void 0) return [];
    if (u7() !== null) return [];
    let { enabled: s } = await e;
    if (s.length === 0) return [];
    let u = Ry(),
      l = CK(),
      c = _e().numStartups,
      g = Date.now(),
      r = [];
    for (let n of s) {
      let { marketplace: o } = Vn(n.repository);
      if (!o || ey(o)) continue;
      if (Caa(n, u, l) !== "user-install") continue;
      if (p(n)) continue;
      let i = ijr(n.repository);
      if (!i) continue;
      if (kaa(n.repository)) continue;
      let { sessionsSinceLastUse: m, daysSinceLastUse: a } = ajr(i, c, g);
      if (a >= d && m >= f) r.push({ pluginId: n.repository, name: n.name, daysSinceLastUse: a });
    }
    return (r.sort((n, o) => o.daysSinceLastUse - n.daysSinceLastUse), r);
  } catch (e) {
    return (
      t(`plugin-disuse tip: failed to compute disused plugins: ${e}`, { level: "error" }), []
    );
  }
}
function tFi(e) {
  if (u7() !== null) return null;
  let s = ijr(e);
  if (!s) return null;
  if (kaa(e)) return 0;
  return ajr(s, _e().numStartups, Date.now()).daysSinceLastUse;
}
function p(e) {
  return Boolean(
    e.themesPath ||
      e.themesPaths?.length ||
      e.outputStylesPath ||
      e.outputStylesPaths?.length ||
      e.monitors?.length ||
      e.workflowsPath ||
      e.workflowsPaths?.length,
  );
}
export { n4t, tFi };
