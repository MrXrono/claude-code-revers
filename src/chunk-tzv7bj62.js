// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pnr, yR } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { oCt } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { $dt, rjt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { Tza } from "/$bunfs/root/chunk-804jst39.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { $Ln } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { BTa, hD, VTa, Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { Fst, BGe } from "/$bunfs/root/chunk-50k2y5ef.js";
import { LYr } from "/$bunfs/root/chunk-gvep5y8h.js";
var _ = new Map(),
  d = "CLAUDE_CODE_OAUTH_TOKEN";
function c(n, i = (e) => $Ln(n, e)) {
  let e = n.toUpperCase();
  return (oCt.includes(e) || $dt(e)) && !rjt().envs.some(({ [e]: r }) => r !== void 0 && i(r));
}
function TAl() {
  let n = Fst() ? Wc() : void 0;
  if (n === void 0) return;
  let i = LYr(),
    e = s.CLAUDE_CODE_OAUTH_TOKEN,
    { set: r, drop: o } = BTa(n),
    f = [...VTa()].filter(([a, p]) => [...p].some((u) => c(a, (m) => m.trim() === u))),
    l = [
      (i === void 0 || i !== s.CLAUDE_CODE_ORGANIZATION_UUID) && "CLAUDE_CODE_ORGANIZATION_UUID",
      (!e || !Si(n, d) || hD(d, e) || Tza().has(d) || pnr() === e) && d,
      BGe() && "the sync is off",
      ...[...Object.keys(r), ...o].filter((a) => c(a)),
      ...f.map(([a]) => a),
      ...[...Tza()].filter((a) => c(a, () => !1)),
    ].find(Boolean);
  if (l) t(`organization installs: no list counts here (${l})`);
  return l ? void 0 : i;
}
function E(n) {
  return (
    n.enabled === !0 &&
    (n.marketplace_kind === "org_library" || n.marketplace_kind === "org_marketplace") &&
    (n.installation_preference === "required" ||
      (n.installation_preference === "auto_install" && n.auto_install_set_by_organization === !0))
  );
}
function g(n, i) {
  let e = Z().organizationInstalls,
    [r, o] = [i, e.rows].map((f) => new Map([...f].filter(([l]) => e.judged.has(l))));
  if (!Lt(r, o)) yR().changesLanded++;
  (e.organization = n), (e.rows = i);
}
function aKd(n, i) {
  if (n !== TAl()) return;
  let e = DPo(),
    r = i
      .filter(E)
      .map((o) => [
        o.id,
        {
          isRequired: o.installation_preference === "required",
          digest: typeof o.content_digest === "string" ? o.content_digest : void 0,
          matched: e.get(o.id)?.matched,
        },
      ]);
  g(n, new Map(r));
}
function DPo() {
  let n = Z().organizationInstalls;
  if (n.rows.size > 0 && n.organization !== TAl()) g(void 0, _);
  return n.rows;
}
export { TAl, aKd, DPo };
