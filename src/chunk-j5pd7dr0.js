// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { cn, A1 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { dP, Hpo, Xer } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { m_, sce, UGe } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { Fp, gEe } from "/$bunfs/root/chunk-y3ygk339.js";
import { rso, hYr, rtn } from "/$bunfs/root/chunk-abj28dzx.js";
import { doe } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Np } from "/$bunfs/root/chunk-z48wzrc7.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { homedir as O } from "os";
import { isAbsolute as R, join as p, relative as D, resolve as S, sep as f } from "path";
var rSt = new Set([
    "--model",
    "-m",
    "--permission-mode",
    "--inherit-permission-mode",
    "--launch-model-request",
    "--proactivity",
    "--agent",
    "--agents",
    "--routine",
    "--effort",
    "--fast-mode",
    "--add-dir",
    "--mcp-config",
    "--settings",
    "--setting-sources",
    "--managed-settings",
    "--client-data-url",
    "--system-prompt",
    "--system-prompt-file",
    "--append-system-prompt",
    "--append-system-prompt-file",
    "--system-prompt-snapshot",
    "--append-subagent-system-prompt",
    "--append-subagent-system-prompt-file",
    "--fallback-model",
    "--advisor",
    "--channels",
    "--watch-artifact",
    "--watch-artifact-no-autoreact",
    "--permission-prompt-tool",
    "--permission-prompts",
    "--allowed-tools",
    "--allowedTools",
    "--disallowed-tools",
    "--disallowedTools",
    "--tools",
    "--session-id",
    "--debug-file",
    "-n",
    "--name",
    "--autocompact",
    "--betas",
    "--file",
    "--max-budget-usd",
    "--max-thinking-tokens",
    "--max-turns",
    "--task-budget",
    "--plan-mode-instructions",
    "--plugin-dir",
    "--plugin-dir-no-mcp",
    "--plugin-url",
    "--rewind-files",
    "--thinking",
    "--thinking-display",
    "--remote-control-session-name-prefix",
    "--json-schema",
  ]),
  CXn = new Set([
    ...rSt,
    "--resume-session-at",
    "--resume-drops-turn",
    "--project-config-root",
    "--instruction-dirs",
    "--exec",
    "--correlation-id",
    "--metadata",
    ...[],
  ]),
  WEn = new Set([
    "--allowed-tools",
    "--allowedTools",
    "--disallowed-tools",
    "--disallowedTools",
    "--tools",
    "--mcp-config",
    "--betas",
    "--add-dir",
    "--file",
    "--channels",
  ]),
  T = new Set(["--plugin-dir", "--plugin-dir-no-mcp", "--plugin-url"]),
  DUo = new Set([
    "--dangerously-skip-permissions",
    "--allow-dangerously-skip-permissions",
    "--strict-mcp-config",
    "--dangerously-allow-browser-network-access",
    "--restricted",
    "--disable-slash-commands",
    "--include-unsupported-models",
    "--verbose",
    "--reply-on-resume",
    "--ide",
    "--chrome",
    "--no-chrome",
    "--bare",
    "--safe-mode",
    "--brief",
    "--remote-control",
    "--rc",
    "--local",
    "--unsandboxed",
    "--personal",
    "--allow-other-models",
  ]),
  dra = new Set([
    "CLAUDE_CODE_SUBAGENT_MODEL_FORCE",
    "CLAUDE_CODE_HOST_GATEWAY_LINEAGE",
    "CLAUDE_CODE_STOP_ON_UNUSABLE_PROFILE",
  ]),
  cra = [...Hpo, ...Xer, "CLAUDE_CODE_SUBAGENT_MODEL_FORCE", "CLAUDE_CODE_SUBAGENT_EFFORT"],
  X9t = new Set([
    "CLAUDE_CONFIG_DIR",
    "CLAUDE_INTERNAL_FC_OVERRIDES",
    ...cra,
    "CLAUDE_CODE_CLIENT_DATA_URL",
    "CLAUDE_CODE_ALLOW_OTHER_MODELS",
    "CLAUDE_CODE_ATTRIBUTION_PROJECT",
    ...dP,
    "AWS_REGION",
    "AWS_DEFAULT_REGION",
    "ANTHROPIC_BEDROCK_REGION_PREFIX",
    "AWS_PROFILE",
    "AWS_CONFIG_FILE",
    "AWS_SHARED_CREDENTIALS_FILE",
    "GOOGLE_APPLICATION_CREDENTIALS",
    "GOOGLE_CLOUD_PROJECT",
    "GCLOUD_PROJECT",
    "CLAUDE_SECURESTORAGE_CONFIG_DIR",
    "ANTHROPIC_PROFILE",
    "CLAUDE_CODE_STOP_ON_UNUSABLE_PROFILE",
    m_,
    "CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST",
    "CLAUDE_CODE_HOST_GATEWAY_LINEAGE",
    "CLAUDE_CODE_MCP_SERVE_CHILD",
  ]),
  h = new Set(["AWS_CONFIG_FILE", "AWS_SHARED_CREDENTIALS_FILE", "GOOGLE_APPLICATION_CREDENTIALS"]),
  C = "CLAUDE_SECURESTORAGE_CONFIG_DIR";
function I(n) {
  let r = ot(),
    i = [p(r, "jobs"), p(Fp(), gEe()), p(r, "projects"), p(r, "plans"), p(r, "agent-memory")],
    e = s.CLAUDE_CODE_REMOTE_MEMORY_DIR;
  if (e) i.push(p(e, "projects"), p(e, "agent-memory"));
  if (h.has(n))
    try {
      i.push(p(O(), ".claude"));
    } catch {}
  return i;
}
function A(n) {
  return Np(cn(S(n)));
}
function N(n) {
  return E() === "windows" ? /^([A-Za-z]:[\\/]|[\\/]{2})/.test(n) : R(n);
}
function ura(n, r) {
  if (r === "") return n === C ? void 0 : "empty path";
  if (!N(r)) return "not a full path";
  let i = A(r);
  if (E() !== "windows" && i.split(f).includes(Np(gEe())))
    return "path is inside a Claude temp folder, which background sessions can write to without asking";
  for (let e of I(n)) {
    let o = D(A(e), i);
    if (o !== ".." && !o.startsWith(`..${f}`) && !R(o))
      return `path is inside ${e}, where background sessions can write some files without asking`;
  }
  return;
}
function Eql(n, r) {
  let i = {};
  for (let [e, o] of Object.entries(n)) i[e] = o !== "" && h.has(e) ? S(r, w(e, o)) : o;
  return i;
}
function w(n, r) {
  if (!n.startsWith("AWS_") || !r.startsWith("~/")) return r;
  try {
    return p(O(), r.slice(2));
  } catch {
    return r;
  }
}
var y =
  /^\s*(?:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|(?:claude_proj|chan)_(?:staging_|local_)?01[1-9A-HJ-NP-Za-km-z]{22})\s*$/;
function MUr(n) {
  let r = {},
    i = [];
  for (let [e, o] of Object.entries(n)) {
    let a = !X9t.has(e)
      ? "not kept for background sessions"
      : dra.has(e) && !Le(o)
        ? "only kept when set to a true value such as 1"
        : h.has(e) || e === C
          ? ura(e, o)
          : e === "CLAUDE_CODE_ATTRIBUTION_PROJECT" && !y.test(o)
            ? "not a claude.ai Project ID"
            : e === "ANTHROPIC_PROFILE" && !doe(o)
              ? "not a profile name"
              : e === m_ && (!UGe(o) || sce(o))
                ? "not a valid sign-in record"
                : void 0;
    if (a) i.push(`${rtn(e)} (${a})`);
    else r[e] = o;
  }
  if (i.length === 0) return n;
  return (
    t(`[jobs] ignored these saved environment entries in the job's state.json: ${i.join(", ")}`, {
      level: "warn",
    }),
    Object.keys(r).length > 0 ? r : void 0
  );
}
function NGs(n, r) {
  let { kept: i, dropped: e } = hYr(n);
  return (
    e.forEach(({ name: o, problem: a }) => {
      try {
        t(`[jobs] dropped environment entry ${rtn(o)} from ${r}: ${rso[a]}.`, { level: "warn" });
      } catch {}
    }),
    i
  );
}
function trt(n) {
  let r = [],
    i = [];
  for (let e = 0; e < n.length; e++) {
    let o = L(n, e);
    if (!o.startsWith("-")) {
      i.push(o);
      continue;
    }
    let a = o.indexOf("="),
      l = a === -1 ? o : o.slice(0, a);
    if (a !== -1 && !rSt.has(l) && DUo.has(l)) {
      r.push(l), i.push(o);
      continue;
    }
    let d = a === -1 && rSt.has(l),
      g = l !== "-m" && (a === -1 ? DUo.has(l) || (d && n[e + 1] !== void 0) : rSt.has(l)),
      m = g ? r : i;
    if ((m.push(o), d && n[e + 1] !== void 0)) m.push(n[++e]);
    if (!g || (d && WEn.has(l)))
      while (n[e + 1] !== void 0 && !L(n, e + 1).startsWith("-")) m.push(n[++e]);
  }
  if (i.length > 0)
    t(`[jobs] stripped respawnFlags token(s) that a restart does not re-apply: ${i.join(" ")}`, {
      level: "warn",
    });
  return U(F(r));
}
function F(n) {
  let r = [];
  for (let i = 0; i < n.length; i++) {
    let e = L(n, i);
    if (!rSt.has(e)) {
      r.push(e);
      continue;
    }
    let o = L(n, ++i);
    if (!o.startsWith("-")) {
      r.push(e, o);
      continue;
    }
    r.push(`${e === "-n" ? "--name" : e}=${o}`);
    let a = n[i + 1];
    if (WEn.has(e) && a !== void 0 && !a.startsWith("-")) r.push(e);
  }
  return r;
}
function U(n) {
  let r = [];
  for (let e = 0; e < n.length; e++) {
    let o = L(n, e),
      a = o.indexOf("="),
      l = a === -1 ? o : o.slice(0, a),
      d = [o];
    if (a === -1 && rSt.has(l) && n[e + 1] !== void 0) {
      if ((d.push(n[++e]), WEn.has(l)))
        while (n[e + 1] !== void 0 && !L(n, e + 1).startsWith("-")) d.push(n[++e]);
    }
    r.push({ name: l, toks: d });
  }
  let i = new Map();
  for (let e = 0; e < r.length; e++) {
    let o = L(r, e);
    if (rSt.has(o.name) && !WEn.has(o.name) && !T.has(o.name)) i.set(o.name, e);
  }
  return r.filter((e, o) => (i.get(e.name) ?? o) === o).flatMap((e) => e.toks);
}
function Tql(n) {
  let r = n.lastIndexOf("--dangerously-skip-permissions");
  return r !== -1 &&
    n.slice(r + 1).some((e) => e === "--permission-mode" || e.startsWith("--permission-mode="))
    ? n.filter((e) => e !== "--dangerously-skip-permissions")
    : [...n];
}
function DUr(n) {
  return n.includes("--dangerously-skip-permissions")
    ? [...n.filter((r) => r !== "--dangerously-skip-permissions"), "--dangerously-skip-permissions"]
    : [...n];
}
function W0e(n) {
  let r = [];
  for (let i = 0; i < n.length; i++) {
    let e = L(n, i);
    if (e === "--") {
      for (let a = i; a < n.length; a++) r.push(L(n, a));
      break;
    }
    let o = e.startsWith("--") ? e.indexOf("=") : -1;
    if (o !== -1 && (CXn.has(e.slice(0, o)) || c.has(e.slice(0, o)))) {
      r.push(e.slice(0, o + 1) + u(e.slice(0, o), e.slice(o + 1)));
      continue;
    }
    if (/^-[a-zA-Z].+/.test(e)) {
      let a = 1;
      while (a < e.length - 1 && FGs.has(`-${e.charAt(a)}`)) a++;
      let l = `-${e[a]}`;
      if (e.length > a + 1 && (CXn.has(l) || c.has(l))) {
        r.push(e.slice(0, a + 1) + u(l, e.slice(a + 1)));
        continue;
      }
      if (e.length === a + 1 && a > 1 && (CXn.has(l) || c.has(l))) {
        if ((r.push(e), CXn.has(l) && n[i + 1] !== void 0)) {
          if ((r.push(u(l, n[++i])), WEn.has(l)))
            while (n[i + 1] !== void 0 && !_(n[i + 1])) r.push(u(l, n[++i]));
        } else if (c.has(l) && n[i + 1] !== void 0 && !_(n[i + 1])) r.push(A1(n[++i]));
        continue;
      }
    }
    if ((r.push(e), CXn.has(e) && n[i + 1] !== void 0)) {
      if ((r.push(u(e, n[++i])), WEn.has(e)))
        while (n[i + 1] !== void 0 && !_(n[i + 1])) r.push(u(e, n[++i]));
    } else if (c.has(e) && n[i + 1] !== void 0 && !_(n[i + 1])) r.push(A1(n[++i]));
  }
  return r;
}
var P = new Set([
  "--system-prompt",
  "--append-system-prompt",
  "--append-subagent-system-prompt",
  "--plan-mode-instructions",
  "--name",
  "-n",
]);
function u(n, r) {
  return P.has(n) ? r : A1(r);
}
var c = new Set(["-r", "--resume"]),
  FGs = new Set(["-c", "-p", "-h", "-v"]);
function _(n) {
  return n.length > 1 && n.startsWith("-");
}
function LUo(n) {
  return n.includes("--reply-on-resume") ? [...n] : [...n, "--reply-on-resume"];
}
function J9t(n) {
  return n.filter((r) => r !== "--reply-on-resume");
}
export { rSt, CXn, WEn, DUo, dra, cra, X9t, ura, Eql, MUr, NGs, trt, Tql, DUr, W0e, FGs, LUo, J9t };
