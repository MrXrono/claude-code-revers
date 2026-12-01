// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Au, QQo, Lct, RNn, pM, PW, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { dfe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, ku, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Wu } from "/$bunfs/root/chunk-4m23xpy1.js";
import { ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Fo } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { T0 } from "/$bunfs/root/chunk-c04v7gwn.js";
import { oh } from "/$bunfs/root/chunk-8tbfg51d.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { n5 } from "/$bunfs/root/chunk-ena3eadq.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { zjn } from "/$bunfs/root/chunk-4v02e7t8.js";
import { oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Xo(I) {
  return I.split(`
`).map(Ke);
}
function Ho(C, U) {
  return e(n, { color: C.color, children: C.text }, U);
}
function Go(f, fe) {
  return e(n, { dimColor: f.dim, children: f.segments.map(Ho) }, fe);
}
function Qo() {
  return [];
}
function Wo(Se, Me) {
  return Se.x - Me.x;
}
function Zo(G, H) {
  let Q = 0;
  return e(
    g,
    {
      height: 1,
      children: G.map((K, Y) => {
        let eo = Math.max(0, K.x - Q);
        return (
          (Q = Math.max(Q, K.x) + 1),
          r(n, { children: [" ".repeat(eo), e(n, { color: K.color, children: K.char })] }, Y)
        );
      }),
    },
    H,
  );
}
function So(x) {
  return (x + 1) % te.length;
}
var Z = 3000,
  z = 48,
  S = 3;
function F(m) {
  let u = v(10),
    { live: a, boxRef: s, children: i } = m,
    t;
  if (u[0] !== i)
    (t = e(g, { flexDirection: "column", width: z - 4, height: S, children: i })),
      (u[0] = i),
      (u[1] = t);
  else t = u[1];
  const y = !a,
    c = a ? "claude" : void 0,
    h = a ? `${PW} try it` : `  ${QQo} demo`;
  let o;
  if (u[2] !== y || u[3] !== c || u[4] !== h)
    (o = e(g, {
      position: "absolute",
      marginLeft: z - 12,
      children: e(n, { dimColor: y, color: c, children: h }),
    })),
      (u[2] = y),
      (u[3] = c),
      (u[4] = h),
      (u[5] = o);
  else o = u[5];
  let b;
  if (u[6] !== s || u[7] !== t || u[8] !== o)
    (b = r(g, {
      ref: s,
      borderStyle: "round",
      borderColor: "inactive",
      paddingX: 1,
      width: z,
      height: S + 2,
      children: [t, o],
    })),
      (u[6] = s),
      (u[7] = t),
      (u[8] = o),
      (u[9] = b);
  else b = u[9];
  return b;
}
var ao = /\[(\w+):([^\]]*)\]/g;
function Ke(m) {
  let a = m.startsWith("#"),
    s = a ? m.slice(1) : m,
    i = [],
    u = 0;
  for (let t of s.matchAll(ao)) {
    if (t.index > u) i.push({ text: s.slice(u, t.index) });
    i.push({ text: L(t, 2), color: t[1] }), (u = t.index + t[0].length);
  }
  if (u < s.length) i.push({ text: s.slice(u) });
  if (i.length === 0) i.push({ text: "" });
  return { dim: a, segments: i };
}
function k(m) {
  let b = v(4),
    { frames: a } = m,
    s = a.map(Xo),
    i = n5(oh().prefersReducedMotion),
    [u, t] = ku(i ? null : Z),
    y = Math.floor(t / Z) % s.length,
    c = L(s, y);
  const h = F,
    o = c.map(Go);
  let x;
  if (b[0] !== h || b[1] !== u || b[2] !== o)
    (x = e(h, { boxRef: u, children: o })), (b[0] = h), (b[1] = u), (b[2] = o), (b[3] = x);
  else x = b[3];
  return x;
}
var te = [
    { label: "default", symbol: "", color: "text" },
    { label: "accept edits on", symbol: RNn, color: "autoAccept" },
    { label: "plan mode on", symbol: Lct, color: "planMode" },
    { label: "auto mode on", symbol: RNn, color: "warning" },
  ],
  ne = 80,
  ze = 60,
  se = 1400,
  D = 16,
  je = 60,
  Ae = 100,
  bo = [PW, pM, Au, "\xB7"],
  Co = ["claude", "success", "warning", "suggestion", "autoAccept"];
function Ye(m) {
  let a = [];
  for (let s = 0; s < m; s++)
    a.push({
      x: Math.floor(Math.random() * Ae),
      delay: Math.random() * 400,
      speed: 0.7 + Math.random() * 0.6,
      char: dfe(bo),
      color: dfe(Co),
    });
  return a;
}
function le(m) {
  let s = v(6),
    { onDone: a } = m,
    i;
  if (s[0] === R) (i = Ye(40)), (s[0] = i);
  else i = s[0];
  let u = i,
    t = n5(oh().prefersReducedMotion),
    [y, c] = ku(t ? null : ze),
    [h] = _(c),
    o = c - h,
    b;
  if (s[1] !== a) (b = [a]), (s[1] = a), (s[2] = b);
  else b = s[2];
  kr(a, se + 600, b);
  let x;
  if (s[3] !== o || s[4] !== y) {
    let I = Array.from({ length: D }, Qo);
    for (const C of u) {
      let U = Math.max(0, o - C.delay);
      let f = Math.floor((U / se) * D * C.speed);
      if (f >= 0 && f < D) L(I, f).push(C);
    }
    for (const fe of I) fe.sort(Wo);
    x = e(g, {
      ref: y,
      position: "absolute",
      marginLeft: je,
      flexDirection: "column",
      width: Ae,
      height: D,
      children: I.map(Zo),
    });
    (s[3] = o), (s[4] = y), (s[5] = x);
  } else x = s[5];
  return x;
}
function ce(m) {
  let h = v(12),
    { text: a } = m,
    s = ie(a),
    i = n5(oh().prefersReducedMotion),
    [u, t] = ku(i ? null : ne),
    y = s + 20,
    c = (Math.floor(t / ne) % y) - 10,
    o;
  if (h[0] !== c || h[1] !== a) (o = zjn(a, c)), (h[0] = c), (h[1] = a), (h[2] = o);
  else o = h[2];
  let { before: b, shimmer: x, after: I } = o,
    C;
  if (h[3] !== x) (C = e(n, { color: "claudeShimmer", children: x })), (h[3] = x), (h[4] = C);
  else C = h[4];
  let U;
  if (h[5] !== I || h[6] !== b || h[7] !== C)
    (U = r(n, { bold: !0, color: "claude", children: [b, C, I] })),
      (h[5] = I),
      (h[6] = b),
      (h[7] = C),
      (h[8] = U);
  else U = h[8];
  let f;
  if (h[9] !== u || h[10] !== U)
    (f = e(g, { ref: u, children: U })), (h[9] = u), (h[10] = U), (h[11] = f);
  else f = h[11];
  return f;
}
function ue() {
  let u = v(11),
    [m, a] = _(0),
    s = te[m],
    i = Wu("confirm:cycleMode", "Confirmation", "shift+tab"),
    t,
    y;
  if (u[0] === R)
    (t = { "confirm:cycleMode": () => a(So) }),
      (y = { context: "Confirmation" }),
      (u[0] = t),
      (u[1] = y);
  else (t = u[0]), (y = u[1]);
  ni(t, y);
  let c;
  if (u[2] !== i)
    (c = r(n, {
      dimColor: !0,
      children: [
        "Press ",
        i,
        " now",
        `

`,
      ],
    })),
      (u[2] = i),
      (u[3] = c);
  else c = u[3];
  const h = s.symbol ? `${s.symbol} ` : "  ";
  let o;
  if (u[4] !== s.color || u[5] !== s.label || u[6] !== h)
    (o = r(n, { color: s.color, children: [h, s.label] })),
      (u[4] = s.color),
      (u[5] = s.label),
      (u[6] = h),
      (u[7] = o);
  else o = u[7];
  let b;
  if (u[8] !== c || u[9] !== o)
    (b = e(F, { live: !0, children: r(n, { children: [c, o] }) })),
      (u[8] = c),
      (u[9] = o),
      (u[10] = b);
  else b = u[10];
  return b;
}
function A(m) {
  let s = v(2),
    { children: a } = m,
    i;
  if (s[0] !== a) (i = e(n, { bold: !0, color: "claude", children: a })), (s[0] = a), (s[1] = i);
  else i = s[1];
  return i;
}
function d(m) {
  let s = v(2),
    { children: a } = m,
    i;
  if (s[0] !== a) (i = e(n, { color: "suggestion", children: a })), (s[0] = a), (s[1] = i);
  else i = s[1];
  return i;
}
var t2 = [
  {
    id: "at-mentions",
    title: "Talk to your codebase",
    tagline: "@ files, line refs",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Type ",
            e(A, { children: "@" }),
            " anywhere in your prompt to find and attach a file. Claude reads it before answering.",
          ],
        }),
        e(k, {
          frames: [
            `> what does [suggestion:@]
#type a file name\u2026`,
            `> what does [suggestion:@src/auth.ts]
  [suggestion:\u276F src/auth.ts]
#   src/auth.test.ts`,
            `> what does [suggestion:@src/auth.ts] do?
#\u25D0 Reading src/auth.ts\u2026`,
            `> what does [suggestion:@src/auth.ts] do?
Exports validateToken() which
checks JWT expiry and signature.`,
          ],
        }),
        r(n, {
          children: [
            "Reference specific lines with ",
            e(d, { children: "src/app.ts:42" }),
            " and Claude jumps straight there. Works in both directions: Claude cites files the same way, so you can open them in your editor.",
          ],
        }),
        r(n, {
          dimColor: !0,
          children: ["Also try: ", e(d, { children: "@src/" }), " to attach a whole directory."],
        }),
      ],
    }),
  },
  { id: "modes", title: "Steer with modes", tagline: "shift+tab, plan, auto", body: e(Fe, {}) },
  {
    id: "undo",
    title: "Undo anything",
    tagline: "/rewind, Esc-Esc",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Claude checkpoints your files before every edit. Press",
            " ",
            e(A, { children: "Esc Esc" }),
            " to open ",
            e(d, { children: "/rewind" }),
            " and go back to any earlier point: code, conversation, or both.",
          ],
        }),
        e(k, {
          frames: [
            `[success:\u2713] Updated regex in parser.ts
#[error:8 tests failing]`,
            `#press Esc Esc
Rewind to:
  [suggestion:\u276F before parser.ts edit]`,
            `#[success:\u2713] parser.ts restored
> try a simpler approach
#\u25D0 thinking\u2026`,
          ],
        }),
        e(n, {
          children:
            "Went down the wrong path? Rewind to before the detour and try a different prompt. Your git history stays clean.",
        }),
        r(n, {
          dimColor: !0,
          children: [
            "Also: ",
            e(d, { children: "/clear" }),
            " starts fresh and keeps your files.",
            " ",
            e(d, { children: "/branch" }),
            " forks the conversation to try two approaches.",
          ],
        }),
      ],
    }),
  },
  {
    id: "background",
    title: "Run in the background",
    tagline: "tasks, /tasks",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Long builds and test suites do not have to block you. Add",
            " ",
            e(A, { children: "&" }),
            " to any bash command and it runs in the background \u2014 you keep chatting, Claude notifies you when it finishes.",
          ],
        }),
        e(k, {
          frames: [
            `> run the test suite [claude:&]
#task started in background`,
            `> now fix the lint in app.ts
#\u25D0 Editing app.ts\u2026
#[warning:\u25D0] bun test \xB7 12s`,
            `> now fix the lint in app.ts
[success:\u2713] Removed unused import
#[warning:\u25D0] bun test \xB7 28s`,
            `> now fix the lint in app.ts
[success:\u2713] Removed unused import
#[success:\u2713] bun test \xB7 284 pass`,
          ],
        }),
        r(n, {
          children: [
            "Run ",
            e(d, { children: "/tasks" }),
            " to see what's running. Claude can read the output and react to failures.",
          ],
        }),
        e(n, { dimColor: !0, children: "Subagents show up there too." }),
      ],
    }),
  },
  {
    id: "memory",
    title: "Teach Claude your rules",
    tagline: "CLAUDE.md, /memory",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Drop a ",
            e(d, { children: "CLAUDE.md" }),
            " file in your repo and Claude reads it at the start of every session. Put your conventions there: test commands, style rules, do-not-touch directories.",
          ],
        }),
        e(k, {
          frames: [
            `#\u2500 CLAUDE.md \u2500
#Run tests with: [suggestion:bun test]
#Never edit src/legacy/`,
            `> add tests for the cache
#\u25D0 reading CLAUDE.md\u2026`,
            `> add tests for the cache
Writing cache.test.ts,
running [suggestion:bun test] to verify.`,
          ],
        }),
        r(n, {
          children: [
            "Run ",
            e(d, { children: "/init" }),
            " to generate a starter CLAUDE.md from your codebase. Run ",
            e(d, { children: "/memory" }),
            " to edit it inline.",
          ],
        }),
        e(n, {
          dimColor: !0,
          children:
            "Works at three levels: repo, your home directory (all projects), and per-directory overrides.",
        }),
      ],
    }),
  },
  {
    id: "mcp",
    title: "Extend with tools",
    tagline: "MCP, /mcp",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "MCP servers give Claude new tools: read your Slack, query your database, control your browser. Run ",
            e(d, { children: "/mcp" }),
            " to browse and connect servers.",
          ],
        }),
        e(k, {
          frames: [
            `> [suggestion:/mcp]
Connected servers:
  [success:\u2713] slack    [success:\u2713] github`,
            `> anything urgent in #eng?
#\u25D0 [suggestion:slack] \xB7 reading channel\u2026`,
            `Boris posted about the merge
freeze. Also 3 PRs await
your review on github.`,
          ],
        }),
        e(n, {
          children: 'Once connected, ask Claude to "check my calendar" or "search our Notion".',
        }),
        r(n, {
          dimColor: !0,
          children: [
            "From your shell, run",
            " ",
            e(d, { children: "claude mcp add my-server -- node ./my-server.js" }),
            " to add one.",
          ],
        }),
      ],
    }),
  },
  {
    id: "automate",
    title: "Automate your workflow",
    tagline: "skills, hooks",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Save a prompt to ",
            e(d, { children: ".claude/skills/deploy/SKILL.md" }),
            " and it becomes ",
            e(d, { children: "/deploy" }),
            ". Run ",
            e(d, { children: "/skills" }),
            " to see what you have.",
          ],
        }),
        e(k, {
          frames: [
            `> [suggestion:/deploy] staging
#\u25D0 skill: deploy`,
            `[success:\u2713] built
[success:\u2713] tests pass
#\u25D0 pushing to staging\u2026`,
            `[success:\u2713] deployed
#[suggestion:staging.app.com]
#PostToolUse hook ran prettier`,
          ],
        }),
        r(n, {
          children: [
            "Hooks run your scripts on events: before a tool call, after a response, on session start. Use them to enforce rules or add context. Run ",
            e(d, { children: "/hooks" }),
            " to see what runs when.",
          ],
        }),
        r(n, {
          dimColor: !0,
          children: [
            "Run ",
            e(d, { children: "/install-github-app" }),
            " to let Claude review PRs when tagged.",
          ],
        }),
      ],
    }),
  },
  {
    id: "subagents",
    title: "Multiply yourself",
    tagline: "subagents",
    body: r(ee, {
      children: [
        e(n, {
          children:
            'Claude can run subagents to work in parallel. Try "use subagents to search these 5 directories".',
        }),
        e(k, {
          frames: [
            `> find any error handling bugs
#\u25D0 Running 3 subagents\u2026`,
            `#[warning:\u25D0] agent-1 \xB7 scanning api
#[warning:\u25D0] agent-2 \xB7 scanning utils
#[warning:\u25D0] agent-3 \xB7 scanning cli`,
            `#[success:\u2713] agent-1 \xB7 found reject
#[warning:\u25D0] agent-2 \xB7 scanning utils
#[success:\u2713] agent-3 \xB7 no issues`,
            `Found 2 issues:
  [suggestion:api/fetch.ts:42] unhandled
  [suggestion:utils/retry.ts:18] swallowed`,
          ],
        }),
        r(n, {
          dimColor: !0,
          children: [
            "Subagents run in isolated context. For true parallel sessions on separate branches, launch with ",
            e(d, { children: "claude --worktree" }),
            ".",
          ],
        }),
      ],
    }),
  },
  {
    id: "cross-device",
    title: "Code from anywhere",
    tagline: "/remote-control, /teleport",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Run ",
            e(d, { children: "/remote-control" }),
            " to use this session from claude.ai/code or the Code tab in the Claude mobile app. It keeps running on this computer.",
          ],
        }),
        e(k, {
          frames: [
            `> [suggestion:/remote-control]
#\u25D0 connecting\u2026`,
            `[success:\u2713] connected
see this session at
[suggestion:claude.ai/code/abc123]`,
            `#\u2500 on your phone \u2500
#abc123 \xB7 running tests
[warning:\u25D0] 142 of 284`,
            `#\u2500 on your phone \u2500
#abc123 \xB7 [success:\u2713] all pass
> ship it`,
          ],
        }),
        r(n, {
          children: [
            "Run ",
            e(d, { children: "/teleport" }),
            " to move a session between here and the cloud \u2014 send this one up to keep it going after you close the lid, or pull a cloud session into this terminal with full history.",
          ],
        }),
        e(n, {
          dimColor: !0,
          children: "Kick off a long task, close your laptop, check progress from your phone.",
        }),
      ],
    }),
  },
  {
    id: "model-dial",
    title: "Dial the model",
    tagline: "/model, /effort",
    body: r(ee, {
      children: [
        r(n, {
          children: [
            "Run ",
            e(d, { children: "/model" }),
            " to switch models. Fable for the hardest problems, Opus for complex work, Sonnet for most tasks, Haiku for quick questions. Each trades speed for depth.",
          ],
        }),
        e(k, {
          frames: [
            `> [suggestion:/effort] high
#effort set to [claude:high]`,
            `> why is the list page slow?
#[claude:\u25D0 thinking deeply\u2026]`,
            `Three hypotheses, ranked:
 1. N+1 query in loader
 2. missing index on users`,
          ],
        }),
        r(n, {
          children: [
            e(d, { children: "/effort" }),
            " controls how long Claude thinks before answering.",
            " ",
            e(A, { children: "high" }),
            " for tricky bugs, ",
            e(A, { children: "low" }),
            " when you just need a quick edit.",
          ],
        }),
        r(n, {
          dimColor: !0,
          children: [
            "Also: ",
            e(d, { children: "/fast" }),
            " gives faster output from the same model.",
          ],
        }),
      ],
    }),
  },
];
function Fe() {
  let m = v(9),
    a,
    s;
  if (m[0] === R)
    (a = r(n, {
      children: [
        "Press ",
        e(A, { children: "shift+tab" }),
        " to cycle permission modes. Each mode changes how much Claude asks before acting:",
      ],
    })),
      (s = e(ue, {})),
      (m[0] = a),
      (m[1] = s);
  else (a = m[0]), (s = m[1]);
  let i;
  if (m[2] === R)
    (i = r(n, {
      children: [e(n, { color: "success", children: "default" }), " \u2014 ask before every edit"],
    })),
      (m[2] = i);
  else i = m[2];
  let u;
  if (m[3] === R)
    (u = r(n, {
      children: [
        e(n, { color: "autoAccept", children: "accept edits" }),
        " \u2014 edit freely, ask for commands",
      ],
    })),
      (m[3] = u);
  else u = m[3];
  let t;
  if (m[4] === R)
    (t = r(n, {
      children: [
        e(n, { color: "planMode", children: "plan" }),
        " \u2014 research and propose, never touch files",
      ],
    })),
      (m[4] = t);
  else t = m[4];
  let y;
  if (m[5] === R)
    (y = r(g, {
      flexDirection: "column",
      paddingLeft: 2,
      children: [
        i,
        u,
        t,
        r(n, {
          children: [
            e(n, { color: "warning", children: "auto" }),
            " \u2014 Claude decides what is safe",
          ],
        }),
      ],
    })),
      (m[5] = y);
  else y = m[5];
  let c;
  if (m[6] === R) (c = e(n, { color: "planMode", children: "plan" })), (m[6] = c);
  else c = m[6];
  let h;
  if (m[7] === R) (h = e(n, { color: "warning", children: "auto" })), (m[7] = h);
  else h = m[7];
  let o;
  if (m[8] === R)
    (o = r(g, {
      flexDirection: "column",
      gap: 1,
      children: [
        a,
        s,
        y,
        r(n, {
          dimColor: !0,
          children: [
            "Use ",
            c,
            " for big refactors you want to review first. Use ",
            h,
            " for long unattended tasks. Run ",
            e(d, { children: "/permissions" }),
            " to pre-allow specific commands so Claude stops asking about them.",
          ],
        }),
      ],
    })),
      (m[8] = o);
  else o = m[8];
  return o;
}
V();
function Ct(wt) {
  return t2.some((vt) => vt.id === wt);
}
function yt() {
  let Rt = _e().powerupsUnlocked ?? [];
  return new Set(Rt.filter(Ct));
}
function bt() {
  return !1;
}
function OBn(m) {
  let o = v(59),
    { onExit: a, exitOnCtrlCD: s } = m,
    i = s === void 0 ? !1 : s,
    { storageV5: u } = Xe(),
    [t, y] = _(yt),
    [c, h] = _(null),
    b;
  if (o[0] === R) (b = L(t2, 0)), (o[0] = b);
  else b = o[0];
  let [x, I] = _(b.id),
    [C, U] = _(!1),
    [f] = _(bt),
    fe;
  if (o[1] === R) (fe = () => U(!1)), (o[1] = fe);
  else fe = o[1];
  let Se = fe,
    Me;
  if (o[2] !== t)
    (Me = function H(G) {
      I(G.id),
        h(G),
        l("tengu_powerup_lesson_opened", {
          lesson_id: p(G.id),
          was_already_unlocked: t.has(G.id),
          unlocked_count: t.size,
        });
    }),
      (o[2] = t),
      (o[3] = Me);
  else Me = o[3];
  let H = Me,
    Q;
  if (o[4] !== u || o[5] !== t)
    (Q = function ge(K) {
      if (t.has(K)) {
        return;
      }
      let Y = new Set(t).add(K);
      if (
        (y(Y),
        Ve((eo) => ({ ...eo, powerupsUnlocked: [...Y] }), u),
        l("tengu_powerup_lesson_completed", {
          lesson_id: p(K),
          unlocked_count: Y.size,
          all_unlocked: Y.size === t2.length,
        }),
        Y.size === t2.length)
      )
        U(!0);
    }),
      (o[4] = u),
      (o[5] = t),
      (o[6] = Q);
  else Q = o[6];
  let ge = Q,
    oo;
  if (o[7] !== a)
    (oo = function B() {
      a("Power-ups closed");
    }),
      (o[7] = a),
      (o[8] = oo);
  else oo = o[8];
  let B = oo,
    to;
  if (o[9] === R)
    (to = function Ee() {
      h(null);
    }),
      (o[9] = to);
  else to = o[9];
  let Ee = to;
  if (c) {
    let O;
    if (o[10] !== t || o[11] !== c.id) (O = t.has(c.id)), (o[10] = t), (o[11] = c.id), (o[12] = O);
    else O = o[12];
    let ye = O;
    let M;
    if (o[13] !== ye || o[14] !== f)
      (M = f && e(Sn, { status: ye ? "success" : "pending", withSpace: !0 })),
        (o[13] = ye),
        (o[14] = f),
        (o[15] = M);
    else M = o[15];
    let T;
    if (o[16] !== M || o[17] !== c.title)
      (T = r(de, { children: [M, c.title] })), (o[16] = M), (o[17] = c.title), (o[18] = T);
    else T = o[18];
    const E = ye && !f ? "done" : void 0;
    let q;
    if (o[19] === R) (q = { action: "confirm:no", hint: "go back", run: Ee }), (o[19] = q);
    else q = o[19];
    let P;
    if (o[20] !== ge || o[21] !== c.id)
      (P = [
        q,
        {
          action: "confirm:yes",
          hint: "mark done",
          run: () => {
            ge(c.id), h(null);
          },
        },
      ]),
        (o[20] = ge),
        (o[21] = c.id),
        (o[22] = P);
    else P = o[22];
    let N;
    if (o[23] !== i || o[24] !== T || o[25] !== E || o[26] !== P || o[27] !== c.body)
      (N = e(
        Je,
        {
          title: T,
          subtitle: E,
          onCancel: Ee,
          exitOnCtrlCD: i,
          isCancelActive: i,
          escapeAction: "go back",
          keys: P,
          children: c.body,
        },
        "lesson",
      )),
        (o[23] = i),
        (o[24] = T),
        (o[25] = E),
        (o[26] = P),
        (o[27] = c.body),
        (o[28] = N);
    else N = o[28];
    return N;
  }
  let W = t.size === t2.length;
  const O = f && W ? "All powered up" : "Power-ups",
    M = f ? void 0 : `${t.size}/${t2.length} done`;
  let T;
  if (o[29] !== B)
    (T = [{ action: "confirm:no", hint: "close", run: B }]), (o[29] = B), (o[30] = T);
  else T = o[30];
  let E;
  if (o[31] !== f || o[32] !== t.size)
    (E =
      f &&
      r(g, {
        children: [
          r(n, { dimColor: !0, children: [t.size, "/", t2.length, " unlocked", " "] }),
          e(T0, {
            ratio: t.size / t2.length,
            width: 16,
            fillColor: "claude",
            emptyColor: "inactive",
          }),
        ],
      })),
      (o[31] = f),
      (o[32] = t.size),
      (o[33] = E);
  else E = o[33];
  let q;
  if (o[34] !== W || o[35] !== f)
    (q =
      W && !f
        ? e(ce, { text: "All powered up. Now go build something." })
        : e(n, {
            dimColor: !0,
            children: W
              ? "Now go build something."
              : "Each power-up teaches one thing Claude Code can do that most people miss. Open one, read it, try it, mark it done.",
          })),
      (o[34] = W),
      (o[35] = f),
      (o[36] = q);
  else q = o[36];
  let P;
  if (o[37] !== x) (P = t2.findIndex((kt) => kt.id === x)), (o[37] = x), (o[38] = P);
  else P = o[38];
  let N;
  if (o[39] !== H)
    (N = (xt) => {
      let no = t2[xt];
      if (no) H(no);
    }),
      (o[39] = H),
      (o[40] = N);
  else N = o[40];
  let be;
  if (o[41] !== t)
    (be = t2.map((Ce) =>
      e(
        Fo.Item,
        {
          label: Ce.title,
          icon: t.has(Ce.id)
            ? e(Sn, { status: "success" })
            : e(Sn, { status: "pending", "aria-label": "not done:" }),
          meta: [Ce.tagline],
        },
        Ce.id,
      ),
    )),
      (o[41] = t),
      (o[42] = be);
  else be = o[42];
  let ke;
  if (o[43] !== P || o[44] !== N || o[45] !== be)
    (ke = e(Fo, { wrap: !0, defaultFocusIndex: P, onSelect: N, children: be })),
      (o[43] = P),
      (o[44] = N),
      (o[45] = be),
      (o[46] = ke);
  else ke = o[46];
  let xe;
  if (o[47] !== C) (xe = C && e(le, { onDone: Se })), (o[47] = C), (o[48] = xe);
  else xe = o[48];
  let so;
  if (
    o[49] !== B ||
    o[50] !== i ||
    o[51] !== T ||
    o[52] !== E ||
    o[53] !== q ||
    o[54] !== ke ||
    o[55] !== xe ||
    o[56] !== O ||
    o[57] !== M
  )
    (so = r(
      Je,
      {
        title: O,
        subtitle: M,
        onCancel: B,
        exitOnCtrlCD: i,
        isCancelActive: i,
        enterAction: "open",
        escapeAction: "close",
        keys: T,
        children: [E, q, ke, xe],
      },
      "lessons",
    )),
      (o[49] = B),
      (o[50] = i),
      (o[51] = T),
      (o[52] = E),
      (o[53] = q),
      (o[54] = ke),
      (o[55] = xe),
      (o[56] = O),
      (o[57] = M),
      (o[58] = so);
  else so = o[58];
  return so;
}
export { t2, OBn };
