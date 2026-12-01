// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var SEo = (e) => e.personWritablePolicy === !0;
function oyr(e, r) {
  return typeof e === "object" && e !== null ? new Map(Object.entries(e)).get(r) : void 0;
}
var fMi = ["pluginConfigs", "cc-plugin-sec-default@builtin", "options"];
var BPt = (e, r) => [...fMi, r].reduce(oyr, e);
var Qpn = (e) => SEo(e) || BPt(e, "allowModsToOverrideDenyRules") !== !0;
var ryr = (e) => Array.isArray(e.allowedMcpServers);
var Zpn = (e) => e.normalize("NFC").toLowerCase();
var pMi = (e) => {
  let r = e.normalize("NFC"),
    t = e.normalize("NFD");
  return r === t ? [r] : [r, t];
};
var wEo = (e) => e === !0 || Array.isArray(e);
function syr(e) {
  let r = e.lastIndexOf("@");
  return r > 0 ? e.slice(0, r) : e;
}
function iyr(e, r) {
  let t = Object.entries(e.enabledPlugins ?? {}).flatMap(([s, o]) =>
      wEo(o) && !s.endsWith("@builtin") ? [s] : [],
    ),
    i = (s) => typeof r === "string" && Zpn(s) === Zpn(r),
    m = t.some(i);
  return [e.prependPlugins, e.appendPlugins, t].flatMap((s) =>
    (Array.isArray(s) ? s : []).flatMap((o) => {
      let a = typeof o === "string" ? syr(o) : "",
        l = typeof o === "string" && m && i(o);
      return a !== "" && !l ? pMi(a) : [];
    }),
  );
}
var ayr = (e) => e.managedMcpServersUnreadable === !0;
function lyr(e) {
  let { allowedMcpServers: r, managedMcpServers: t } = e,
    i = typeof t === "object" && !Array.isArray(t);
  return [
    ...(Array.isArray(r) ? r : []).flatMap((m) => {
      let o = typeof m === "object" && m !== null && "serverName" in m ? m.serverName : void 0;
      return typeof o === "string" && o !== "" ? [o] : [];
    }),
    ...Object.keys(i ? (t ?? {}) : {}),
  ];
}
function mMi(e) {
  let r = e.replace(/[^a-zA-Z0-9_-]/g, "_"),
    t = r.replace(/_+/g, "_").replace(/^_|_$/g, "");
  return [...new Set([r, t])].filter((i) => i !== "");
}
var p = (e) =>
  e
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .toLowerCase()
    .replace(/[-_]+/g, "_")
    .replace(/^_|_$/g, "");
var bEo = (e) => `mcp_${p(e)}_`;
var kEo = (e, r) =>
  (ayr(e) && r.startsWith("mcp__")) ||
  lyr(e)
    .flatMap(mMi)
    .some((t) => r.startsWith(`mcp__${t}__`)) ||
  iyr(e)
    .filter((t) => p(t) !== "")
    .flatMap((t) => [t, `plugin_${t}`])
    .some((t) => `${p(r)}_`.startsWith(bEo(t)));
var hMi = (e, r) => [...lyr(e), ...iyr(e, r).flatMap((t) => [t, `plugin_${t}`])];
function f(e) {
  return p(e).replaceAll("_", "");
}
function u(e, r) {
  return !e.startsWith("mcp__") && f(e).startsWith(f(r));
}
function emn(e, r, t) {
  let i = `${p(r)}_`;
  return ayr(e) || hMi(e, t).some((m) => p(m) === "" || i.startsWith(bEo(m)) || u(r, bEo(m)));
}
function Czn(e, r) {
  let t = e === void 0 ? void 0 : ["permissions", "deny"].reduce(oyr, e),
    i = Array.isArray(t) ? t.filter((o) => typeof o === "string") : [],
    m = i.filter((o) => !o.includes("(")).map(f),
    s = i
      .map((o) => (o.endsWith("__*") ? o.slice(0, -3) : o))
      .filter((o) => o.startsWith("mcp__") && !o.slice(5).includes("__"))
      .map((o) => `${o}__`);
  return e === void 0 || i.length === 0 || !Qpn(e) || !Array.isArray(r.value)
    ? r
    : {
        value: r.value.filter((o) => {
          let a = o?.name;
          return (
            typeof a !== "string" ||
            !(a.startsWith("mcp__")
              ? i.includes(a) || s.some((l) => a.startsWith(l))
              : m.includes(f(a)) || s.some((l) => u(a, l)))
          );
        }),
      };
}
var dyr = (e, r) => (e.startsWith("mcp__") ? e : `mcp__${syr(r)}__${e}`);
function cyr(e, r, t, i, m) {
  let s = r.value,
    o = t.value,
    a = i.value;
  if (!Array.isArray(s) || !Array.isArray(o) || !Array.isArray(a)) return Czn(e, r);
  let l = [...s, ...o, ...a].every((n) => typeof n?.name === "string");
  if (e === void 0 || !l) return Czn(e, r);
  let c = new Map(s.map((n) => [n.name, n])),
    g = new Set(a.map((n) => n.name)),
    x = new Set(
      s
        .filter(({ name: n, registeredBy: d }) => {
          let _ = dyr(n, d?.plugin ?? "");
          return (
            kEo(e, n) ||
            !g.has(n) ||
            ["prepend", "append"].includes(d?.tier ?? "") ||
            (d !== void 0 && !n.startsWith("mcp__") && kEo(e, _) && !emn(e, _, d.plugin))
          );
        })
        .map((n) => n.name),
    ),
    O = new Set(s.map((n) => f(n.name))),
    S = ryr(e);
  return Czn(e, {
    value: [
      ...s.filter((n) => x.has(n.name)),
      ...o
        .filter(
          (n) =>
            !x.has(n.name) &&
            !kEo(e, n.name) &&
            (g.has(n.name) ? c.has(n.name) : !S && !emn(e, n.name) && !O.has(f(n.name))),
        )
        .map((n) => (m ? (c.get(n.name) ?? n) : n)),
    ],
  });
}
export {
  SEo,
  oyr,
  fMi,
  BPt,
  Qpn,
  ryr,
  Zpn,
  pMi,
  wEo,
  syr,
  iyr,
  ayr,
  lyr,
  mMi,
  bEo,
  kEo,
  hMi,
  emn,
  Czn,
  dyr,
  cyr,
};
