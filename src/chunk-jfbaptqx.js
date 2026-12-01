// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Mr, mo, Zr, mM, lp, tFn, Win } from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xt, nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { woe } from "/$bunfs/root/chunk-gw60eh8h.js";
import { Hb } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { ZI } from "/$bunfs/root/chunk-jcvt2azr.js";
import { o$, cFo, ose, m_t } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { $C } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { E_n, hc, II } from "/$bunfs/root/chunk-80fdvzwc.js";
import { kx, Ihe, xaa } from "/$bunfs/root/chunk-xwmvshwe.js";
import { Vmt, LCo, Dhn, Lhn } from "/$bunfs/root/chunk-hj3ywchf.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var wyo = {};
yo(wyo, {
  booleanOfInput: () => Vmt,
  default: () => wyo,
  isHeldTrue: () => LCo,
  numberInputHint: () => Lhn,
  numberOfInput: () => Dhn,
});
function LXa(e) {
  let r = e.manifest.mcpServers,
    n = (typeof r === "string" ? [r] : Array.isArray(r) ? r : []).filter(
      (a) => typeof a === "string" && o$(a),
    ),
    o = n.filter((a) => cFo(a));
  return { local: o, remoteCount: n.length - o.length };
}
async function HXa(e, r, n) {
  let o = await Promise.all(
      r.map(async (s) => {
        if (await E_n(e, s, "mcp-servers")) return { spec: s, result: void 0 };
        try {
          let i = await m_t(s, e.path, e.repository, void 0, void 0, !0, n);
          return { spec: s, result: i };
        } catch (i) {
          return (
            t(`post-install bundle read failed for ${s}: ${d(i)}`, { level: "warn" }),
            { spec: s, result: void 0 }
          );
        }
      }),
    ),
    a = new Map(),
    l = [];
  for (let { spec: s, result: i } of o)
    if (!i) l.push(s);
    else if ("status" in i)
      a.set(i.manifest.name, {
        serverName: i.manifest.name,
        schema: i.configSchema,
        existingConfig: i.existingConfig,
      });
  return { bundles: [...a.values()], unreadable: l };
}
async function iar(e, r) {
  let n = cFo(r) ? await E_n(e, r, "mcp-servers") : void 0;
  return (
    n &&
    `${Hb(n)}. This bundle can't be configured.${n.reason === woe ? "" : " If its path leads outside the plugin, the plugin's author needs to change it."}`
  );
}
function ius(e) {
  let r = e.indexOf("=");
  if (r <= 0)
    throw new A(
      `--config expects KEY=VALUE, got "${e}". Use --config key=value (repeatable).`,
      "--config pair has no key",
    );
  return { key: e.slice(0, r), raw: e.slice(r + 1) };
}
function NXa(e, r, n, o) {
  let a = [],
    l = new Map();
  for (let s of e) {
    let { key: i, raw: g } = ius(s);
    if (r && Object.hasOwn(r, i)) {
      a.push(s);
      continue;
    }
    let m = n.flatMap(({ serverName: u, schema: p }) => {
        let c = [],
          h = `${u}.`;
        if (i.startsWith(h) && Object.hasOwn(p, i.slice(h.length)))
          c.push({ serverName: u, field: i.slice(h.length), bare: !1 });
        if (Object.hasOwn(p, i)) c.push({ serverName: u, field: i, bare: !0 });
        return c;
      }),
      [f, ...b] = m;
    if (f && b.length === 0) {
      if (f.bare && o.unreadable.length + o.remoteCount > 0)
        throw new A(
          `--config key "${i}" must name its server, because a bundled MCP server whose keys are unknown may declare it too; use ${Xt(`${f.serverName}.${f.field}`)}.` +
            aus(o),
          "--config bare key with an unread bundled server",
        );
      let u = l.get(f.serverName) ?? [];
      u.push(`${f.field}=${g}`), l.set(f.serverName, u);
      continue;
    }
    if (f)
      throw new A(
        `--config key "${i}" is declared by more than one bundled MCP server; use ${m.map((u) => Xt(`${u.serverName}.${u.field}`)).join(" or ")}.`,
        "--config key is ambiguous between bundled servers",
      );
    let y = [
      ...Object.keys(r ?? {}),
      ...n.flatMap(({ serverName: u, schema: p }) => Object.keys(p).map((c) => Xt(`${u}.${c}`))),
    ];
    throw new A(
      `--config key "${i}" isn't declared in this plugin's userConfig` +
        (n.length > 0 ? " or by its bundled MCP servers." : ".") +
        (y.length > 0 ? ` Known keys: ${y.join(", ")}.` : "") +
        aus(o),
      "--config key is not declared",
    );
  }
  return { pluginPairs: a, bundlePairs: l };
}
function aus({ unreadable: e, remoteCount: r }) {
  let n = [];
  if (e.length > 0)
    n.push(
      `the bundled ${e.map((a) => nt(a)).join(", ")} could not be read, so its keys are unknown \u2014 re-run with --debug-file <path> to log why`,
    );
  if (r > 0)
    n.push(
      `${r} bundled ${P(r, "server is", "servers are")} fetched from a URL at session start and can only be configured in Claude Code (/plugin \u2192 Installed \u2192 Configure)`,
    );
  let o = n.join("; ");
  return o ? ` (${o.charAt(0).toUpperCase()}${o.slice(1)}.)` : "";
}
function FXa(e, r) {
  let n = ose(e.existingConfig, e.schema);
  if (n.valid) return;
  let o = Xt(e.serverName),
    a = Object.entries(e.schema)
      .filter(([s, i]) => {
        let g = Mr(e.existingConfig, s);
        return i.required === !0 && (g === void 0 || g === "");
      })
      .map(([s]) => Xt(`${o}.${s}`)),
    l =
      a.length > 0
        ? `set ${a.join(", ")} with --config KEY=VALUE`
        : `${n.errors.map((s) => Xt(s)).join("; ")} \u2014 fix it with --config ${o}.KEY=VALUE`;
  return `MCP server "${nt(e.serverName)}" needs configuration before it can start: ${l}, or in Claude Code run /plugin, select "${nt(r)}" in the Installed tab, and choose Configure.`;
}
async function _Qe(e, r, n) {
  let o = mM(e),
    { name: a, marketplace: l } = lp(o);
  if (l === mo && kx().nameRegistration === void 0) await hc(n);
  let s = Ihe(a, l, r),
    i = tFn(l);
  if (!i && l !== Zr && !Win(a, l)) return s;
  let g = !1;
  try {
    g = await C(o, a, l, n);
  } catch (m) {
    t(
      `Plugin telemetry: could not read the marketplace catalog to confirm "${e}" exists (${d(m)}); logging its name as third-party`,
    );
  }
  return {
    ...s,
    ...(i && l !== void 0 && { marketplace_name_redacted: xaa(l) }),
    ...(!g && { plugin_name_redacted: w(ZI) }),
  };
}
async function C(e, r, n, o) {
  if (Win(r, n)) return !0;
  if (n === Zr) return $C(r) !== void 0;
  return (await II(e, o)) !== null;
}
export { wyo, LXa, HXa, iar, ius, NXa, aus, FXa, _Qe };
