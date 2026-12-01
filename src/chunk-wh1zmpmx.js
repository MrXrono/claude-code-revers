// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function lHn(t) {
  let e = !1,
    r,
    n = {
      addDir: [],
      pluginDir: [],
      pluginDirNoMcp: [],
      settings: void 0,
      managedSettings: void 0,
      mcpConfig: [],
      strictMcpConfig: !1,
      restricted: !1,
    },
    g = [],
    d = {
      "--cwd": (i) => {
        r = i;
      },
      "--settings": (i) => {
        n.settings = i;
      },
      "--managed-settings": (i) => {
        n.managedSettings = i;
      },
      "--setting-sources": () => {},
      "--add-dir": (i) => n.addDir.push(i),
      "--plugin-dir": (i) => n.pluginDir.push(i),
      "--plugin-dir-no-mcp": (i) => n.pluginDirNoMcp.push(i),
      "--mcp-config": (i) => n.mcpConfig.push(i),
    };
  for (let i = 0; i < t.length; i++) {
    let s = t[i];
    if (s === "agents" && !e) {
      e = !0;
      continue;
    }
    if (s === "--strict-mcp-config") {
      n.strictMcpConfig = !0;
      continue;
    }
    if (s === "--restricted") {
      n.restricted = !0;
      continue;
    }
    let o = s.indexOf("="),
      l = o === -1 ? s : s.slice(0, o),
      a = Object.hasOwn(d, l) ? d[l] : void 0;
    if (a) {
      if (o !== -1) a(s.slice(o + 1));
      else if (i + 1 < t.length) a(t[++i]);
      else g.push(s);
      continue;
    }
    g.push(s);
  }
  return { hasAgentsPositional: e, cwdFilter: r, config: n, rest: g };
}
function msn(t) {
  let e = t.trim();
  return e === "~" || e.startsWith("~/");
}
function dHn(t, e) {
  let r = (n, g) => (n === "" || (g && n.trimStart().startsWith("{")) ? n : e(n));
  return {
    settings: t.settings === void 0 ? void 0 : r(t.settings, !0),
    managedSettings: t.managedSettings,
    pluginDir: t.pluginDir.map((n) => r(n, !1)),
    pluginDirNoMcp: t.pluginDirNoMcp.map((n) => r(n, !1)),
    addDir: t.addDir.map((n) => (msn(n) ? n : r(n, !1))),
    mcpConfig: t.mcpConfig.map((n) => r(n, !0)),
    strictMcpConfig: t.strictMcpConfig,
    restricted: t.restricted,
    settingSources: t.settingSources,
  };
}
function K$a() {
  return !1;
}
function XKe(t) {
  return [
    ...(t.settings ? ["--settings", t.settings] : []),
    ...(t.managedSettings ? ["--managed-settings", t.managedSettings] : []),
    ...(t.managedSettings === "" && K$a() ? ["--managed-settings="] : []),
    ...t.pluginDir.flatMap((e) => ["--plugin-dir", e]),
    ...t.pluginDirNoMcp.flatMap((e) => ["--plugin-dir-no-mcp", e]),
    ...t.addDir.flatMap((e) => ["--add-dir", e]),
    ...t.mcpConfig.flatMap((e) => ["--mcp-config", e]),
    ...(t.settingSources !== void 0 ? [`--setting-sources=${t.settingSources}`] : []),
    ...(t.strictMcpConfig ? ["--strict-mcp-config"] : []),
    ...(t.restricted ? ["--restricted"] : []),
  ];
}
function tTd(t) {
  let e = 0;
  while (
    t[e] === "--dangerously-skip-permissions" ||
    t[e] === "--allow-dangerously-skip-permissions"
  )
    e++;
  return t[e] === "daemon" ? t.slice(e + 1) : null;
}
function Qye(
  t = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.BUILD_REF_NAME,
) {
  return "";
}
var Oes = "this terminal",
  u = /^[0-9A-Za-z][0-9A-Za-z.+-]{0,63}$/;
function Ies(t) {
  return typeof t === "string" && u.test(t) ? t : void 0;
}
var f = "0.3.280";
function Mes() {
  return {
    version: `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}${Qye()}`,
    buildTime: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.BUILD_TIME,
    oldestDesktopSdk: f,
  };
}
export { lHn, msn, dHn, K$a, XKe, tTd, Qye, Oes, Ies, Mes };
