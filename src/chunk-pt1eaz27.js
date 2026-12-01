// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { yae, _ae, Dc, ve, Ls, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { fRa, Eie, DL, Fh, D9r, Lhd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { GEe, HY } from "/$bunfs/root/chunk-km97xqf9.js";
import { rwt } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Fr } from "/$bunfs/root/chunk-1fvrae1a.js";
import { Fc, rb } from "/$bunfs/root/chunk-80fdvzwc.js";
import { v_e, Gv, Kt } from "/$bunfs/root/chunk-h56r03bj.js";
var g = /^claude-\S+$/;
function R$i(e) {
  let o = e.trim();
  if (!o) return { recognized: !1, shape: "empty" };
  if (ve() !== "firstParty" || !Sa()) return { recognized: !0 };
  let n = o.toLowerCase(),
    r = Kt(n).trim();
  if (Gv(n) || Gv(r)) return { recognized: !0 };
  if (Dc(r) || _ae(r)) return { recognized: !0 };
  if (D9r(o)) return { recognized: !0 };
  if (rwt().some((d) => d.value === o)) return { recognized: !0 };
  if (fRa(r) !== void 0) return { recognized: !0 };
  if (g.test(n)) return { recognized: !0 };
  return { recognized: !1, ...w(o) };
}
function w(e) {
  let o = e.replace(/^\[(.+)\]$/s, "$1").trim(),
    n = yae().models.find((r) => r.display_name.toLowerCase() === o.toLowerCase());
  if (n) return DL(n.id) ? { shape: "display_name" } : { shape: "display_name", suggestion: n.id };
  if (/^\d+$/.test(e)) return { shape: "numeric" };
  if (e.startsWith("[")) return { shape: "bracketed", ...c(o) };
  if (/\s/.test(e)) return { shape: "whitespace", ...c(e) };
  return { shape: "other", ...c(e) };
}
function c(e) {
  let o = e.toLowerCase(),
    n = [...v_e, ...yae().models.map((a) => a.id)],
    r = `claude-${o}`,
    [d] = n.includes(r) ? [r] : GEe(o, n, 1);
  return d !== void 0 && (Gv(d) || !DL(d)) ? { suggestion: d } : {};
}
function h(e) {
  let o = e.trim(),
    n = o.toLowerCase();
  if (!Ls() || g.test(n)) return;
  if (D9r(o) || fRa(Kt(n).trim()) !== void 0) return;
  let { suggestion: r } = w(o);
  if (r === void 0 || r === n) return;
  if (Gv(r) && (/\d/.test(n) || n[0] !== r[0] || HY(n, r, 1) > 1)) return;
  return r;
}
function x$i(e, o) {
  let n = Eie("model"),
    r =
      o !== void 0
        ? ` Did you mean '${o}'?`
        : n
          ? ` Run ${n} to see available models.`
          : " Switch to a different model.";
  return `Model "${e}" is not a recognized model id.${r}`;
}
var P$i = "https://code.claude.com/docs/en/model-config",
  O$i = `${P$i}#correct-the-window-for-a-gateway-or-custom-model-id`;
function uwl(e, o) {
  if ((t(`[autocompact] ${e.detail}`, { level: "warn" }), o.interactive)) return e;
  return (o.headless(e.text), null);
}
function fkr(e, o, n) {
  try {
    return M(e, o, n);
  } catch (r) {
    return (i(Ze(H(r), "unknown-model notice failed")), null);
  }
}
function M(e, o, n) {
  let { source: r, window: d } = rb(Fc(e, n), o);
  if (r !== "unknown-model") return null;
  let a = Lhd(e),
    m = s.CLAUDE_CODE_MAX_CONTEXT_TOKENS;
  if (a && m !== void 0 && m > 0) return null;
  let p = d < 1e6,
    u = [];
  if (a) u.push("set CLAUDE_CODE_MAX_CONTEXT_TOKENS to its real window");
  if (!p) u.push("set a smaller auto-compact window with /autocompact");
  let C = u.length > 0 ? `; if the model accepts ${p ? "more" : "less"}, ${u.join(", or ")}` : "",
    f = Fh(e),
    l = h(e);
  return {
    model: e,
    window: d,
    suggestion: l,
    text:
      l === void 0
        ? `Claude Code doesn't recognize the model "${f}", so it assumes a context window of ${Fr(d)} tokens. Update Claude Code, or see ${O$i} to set the window.`
        : `Claude Code doesn't recognize the model "${f}". Did you mean "${l}"?`,
    detail: `"${e}" isn't described by this version's model catalog; update Claude Code, or map it with behavesAs on a modelPicker row (or modelOverrides, if it is a provider id of a model this version knows). Until then auto-compact keeps this session within ${Fr(d)} tokens (the context window it assumes)${C}; CLAUDE_CODE_DISABLE_UNKNOWN_MODEL_WINDOW_ENFORCEMENT=1 restores the previous wait-for-the-API behavior.`,
  };
}
export { R$i, x$i, P$i, O$i, uwl, fkr };
