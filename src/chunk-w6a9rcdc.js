// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { UE } from "/$bunfs/root/chunk-mn7esqyv.js";
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Sf, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { LH } from "/$bunfs/root/chunk-16659z4r.js";
import { bH, Ysi } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Xo, vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { bb } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { jZ } from "/$bunfs/root/chunk-at5h8wd2.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { Nte, KWr, vxe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { TP, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { ua } from "/$bunfs/root/chunk-cfbf51xx.js";
import { P1 } from "/$bunfs/root/chunk-2b1ybw2h.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { f9t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { kwe, U2 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { pd } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { Dbo, Lbo, UWn, $fn, fDe, DAe, Opt, Kgs } from "/$bunfs/root/chunk-t2bn4b7v.js";
import { g8 } from "/$bunfs/root/chunk-s334373v.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { RI } from "/$bunfs/root/chunk-hgysy571.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { OU } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { B8a, j8a } from "/$bunfs/root/chunk-sq44wxpj.js";
import { zm } from "/$bunfs/root/chunk-4tvs6ja8.js";
import { U1n } from "/$bunfs/root/chunk-eykczwtc.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { jpe } from "/$bunfs/root/chunk-eswbee7k.js";
import { Li, bs, be, D, St, Ky, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { ees, Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
V();
var Zo = 7250,
  Gt = ["enter", "escape"],
  en = 200,
  Le = {
    session: "this session only",
    day: "this session + this project\u2019s other sessions from the last 24 hours",
    week: "this session + this project\u2019s other sessions from the last 7 days",
  },
  Vt = [
    { label: "This session only", value: "session" },
    { label: "This session + the last 24 hours", value: "day" },
    { label: "This session + the last 7 days", value: "week" },
  ],
  Ne = {
    transcript_missing:
      "This session has no transcript on disk, so the bundle has the report only.",
    transcript_incomplete:
      "The session transcript couldn't be read in full, so the bundle is missing some or all of it.",
    transcript_over_zip_limit:
      "The session transcript is too large for one archive, so the bundle has only the start of it.",
  },
  _e = "Feedback cancelled",
  W = {
    post: {
      consentYes: "Yes, send it",
      consentIntro: "This report will include:",
      consentFooter: "We may use these to debug related issues and improve Claude Code.",
      submitting: "Submitting report\u2026",
      stopped: "Stopped sending the report \xB7 Anthropic may already have it",
    },
    bundle: {
      consentYes: "Yes, save it",
      consentIntro: "An archive will be saved to disk containing:",
      consentFooter:
        "Nothing leaves this machine until you send the bundle file. Secrets (API keys, tokens, credentials) are redacted before writing.",
      submitting: "Saving bundle\u2026",
      stopped: _e,
    },
    share: {
      consentYes: "Yes, share it",
      consentIntro: "This shared conversation will include:",
      consentFooter:
        "A shareable link will be created so you can post the conversation for debugging and support.",
      submitting: "Uploading share\u2026",
      stopped: "Stopped sharing the conversation \xB7 it may already be uploaded",
    },
  };
function Be(d) {
  let o = Br({ status: "none" }),
    { subscribe: a, getSnapshot: f } = o;
  if (d === "share")
    return {
      subscribe: a,
      getSnapshot: f,
      start() {},
      deliver() {},
      save() {},
      fail() {},
      abandon() {},
    };
  return {
    subscribe: a,
    getSnapshot: f,
    start() {
      o.setState(() => ({ status: "sending" }));
    },
    deliver(h) {
      o.setState(() => ({ status: "delivered", referenceId: h }));
    },
    save(h, y, l) {
      o.setState(() => ({
        status: "saved",
        referenceId: h,
        bundlePath: y,
        ...(l !== void 0 && { transcriptProblem: l }),
      }));
    },
    fail(h, y) {
      o.setState((l) =>
        l.status === "delivered" || l.status === "saved"
          ? l
          : { status: "failed", reason: h, ...(y === !0 && { final: y }) },
      );
    },
    abandon() {
      o.setState((h) => (h.status === "sending" ? { status: "none" } : h));
    },
  };
}
async function Kt(d, o) {
  try {
    await d();
  } finally {
    o.abandon();
  }
}
function Xt({
  abortController: d,
  messages: o,
  initialDescription: a,
  onDone: f,
  applyMessageOp: h,
  backgroundTasks: y = {},
  mode: l = "post",
  readFileState: F,
  surveyFeedbackSource: k,
  command: A = "/feedback",
  wholeTranscript: H,
  send: ce,
  typed: fe,
}) {
  let { storageV5: ge, credentials: he } = Xe(),
    ae = ua(),
    [to, E] = _("userInput"),
    [We, oo] = _(() => fe?.get()?.cursorOffset ?? 0),
    [L, no] = _(() => fe?.get()?.description ?? a ?? "");
  D(() => {
    fe?.set(() => ({ description: L, cursorOffset: We }));
  }, [fe, L, We]);
  let [so, je] = _(null),
    [ro, ao] = _(null),
    [io, lo] = _(null),
    [ze, de] = _(null),
    [co, Ie] = _(!1),
    [N] = _(() => ce ?? Be(l)),
    uo = He(N),
    [po, At] = _(!1),
    [mo, fo] = _(null),
    I = mo ?? uo,
    Y = l !== "share" && !po && I.status !== "none",
    go = Y && I.status !== "failed",
    ho = I.status === "sending" ? "submitting" : "done",
    T = go ? ho : to,
    bo = Y && I.status === "failed" ? I.reason : null,
    ye = ze ?? bo,
    ke = ze !== null ? co : Y && I.status === "failed" && I.final === !0,
    Ge = Y && (I.status === "delivered" || I.status === "saved") ? I.referenceId : so,
    ue = Y && I.status === "saved" ? I.bundlePath : ro,
    Se = Y && I.status === "saved" ? (I.transcriptProblem ?? null) : io,
    ve = vt(),
    Ce = ve ? (Xo()?.sessionId ?? null) : null,
    [yo] = _(() =>
      ve || !$fn()
        ? Promise.resolve(null)
        : bH()
            .then((u) => (u ? Ysi() : null))
            .catch(() => null),
    ),
    [Ve, It] = _(null),
    [we, ko] = _("session"),
    Ke = Q((u) => u.transcripts),
    dn = LH(),
    Pt = S("tengu_amber_lynx", !1),
    Ot = be(async () => {
      if ((E("submitting"), de(null), je(null), Ce !== null)) f9t(ae, Ce);
      N.start();
      let u = (X, P = !1) => {
        de(X), Ie(P), E("userInput"), N.fail(X, P);
      };
      if (l === "bundle") {
        let X = Nte(A);
        if (X !== null && !vxe()) {
          m("feedback_bundle", "disabled_at_save"), u(X);
          return;
        }
        let P = await Kgs({
          messages: o,
          description: L,
          surface: "cli",
          scope: we,
          backgroundTasks: y,
          transcripts: Ke,
          signal: d.signal,
          surveyFeedbackSource: k,
          wholeTranscript: H,
          storageV5: ge,
          host: ae,
        });
        if (d.signal.aborted) return;
        if (P.success)
          je(P.bundleId),
            ao(P.zipPath),
            lo(P.transcriptProblem ?? null),
            E("done"),
            N.save(P.bundleId, P.zipPath, P.transcriptProblem);
        else u(`Couldn't save the feedback bundle to disk: ${P.error}`);
        return;
      }
      let O = await Opt({
        messages: o,
        description: L,
        surface: "cli",
        scope: we,
        backgroundTasks: y,
        transcripts: Ke,
        signal: d.signal,
        surveyFeedbackSource: k,
        storageV5: ge,
        host: ae,
        credentials: he,
      });
      if (d.signal.aborted) return;
      if (O.success) {
        if ((je(O.feedbackId), E("done"), N.deliver(O.feedbackId), !Pt))
          It(De(L)), qt(L, d.signal, he).then(It);
      } else {
        let X = Dbo(O),
          P = X ?? Lbo(O);
        if (P !== void 0) u(P, X !== void 0 && O.refusal?.reportContent !== !0);
        else if (O.failureReason === "auth_error")
          u("Couldn't send feedback: not signed in. Run /login, then retry.");
        else if (O.failureReason === "policy_blocked")
          u(Nte(A) ?? DAe() ?? "Feedback is disabled by your organization's policy.", vxe());
        else {
          let wo =
            UWn(O) ??
            (O.failureReason === "timeout"
              ? " (request timed out)"
              : O.failureReason === "network_error"
                ? " (couldn't reach the service)"
                : "");
          u(`Couldn't send feedback${wo}. If it keeps failing, you can file at ${KWr()} instead.`);
        }
      }
    }, [L, o, Pt, y, Ke, d, l, we, ge, he, A, H, N, ae, Ce]),
    So = be(() => Kt(Ot, N), [Ot, N]),
    q = be(() => {
      if (T === "done") {
        if ((d.abort(), l === "share")) f(void 0, { display: "skip" });
        else if (ue)
          f(
            Se === null
              ? `Feedback bundle saved to \`${ue}\``
              : `Feedback bundle saved to \`${ue}\`. ${Ne[Se]}`,
            { display: "system" },
          );
        else f("Feedback / bug report submitted", { display: "system" });
        return;
      }
      if (Y) {
        let u = N.getSnapshot();
        fo((O) => O ?? u);
      }
      d.abort(), f(T === "submitting" ? W[l].stopped : _e, { display: "system" });
    }, [f, d, N, Y, T, l, ue, Se]),
    un = be(() => {
      E("done");
    }, []),
    pn = be((u) => {
      de(u), Ie(!1), E("userInput");
    }, []);
  Gn("confirm:no", q, { context: "Settings", isActive: T === "userInput" });
  let [xt, Mt] = Ky((u) => u + 1, 0),
    Ye = UE();
  St(() => () => Ye?.handle?.scrollTo(0), [Ye, T]);
  let Pe = T === "done" && l !== "share";
  P1({ isActive: Pe, onTypedOver: q });
  function vo(u) {
    if (T === "consent" && u.key === "left")
      u.preventDefault(), E(l === "share" || ve ? "userInput" : "scope");
    if (Pe && TP(u) && !/^\d$/.test(u.key)) q();
  }
  return e(ud, {
    onKeyDown: vo,
    children: r(Je, {
      title: "Submit feedback / bug report",
      onCancel: q,
      isCancelActive: T !== "userInput" && !Pe,
      escapeAction: T === "done" ? "close" : "cancel",
      inputGuide:
        T === "userInput"
          ? r(ft, {
              children: [
                !ke && e(Ae, { chord: "enter", action: "continue" }),
                e(pi, {
                  action: "confirm:no",
                  context: "Confirmation",
                  fallback: "Esc",
                  description: "cancel",
                }),
              ],
            })
          : T === "done" && l === "share"
            ? r(ft, {
                children: [
                  e(Ae, { chord: "c", action: "copy" }),
                  e(Ae, { chord: Gt, action: "close" }),
                ],
              })
            : null,
      children: [
        T === "userInput" &&
          r(g, {
            flexDirection: "column",
            gap: 1,
            children: [
              e(zm, {
                label: "Describe the issue",
                multiline: !0,
                error: ye,
                value: L,
                onChange: (u) => {
                  if ((no(u), ke && ze === null && ye !== null)) de(ye), Ie(!0);
                  if ((At(!0), ye && !ke)) de(null);
                },
                onSubmit: (u) => {
                  if (ke) return;
                  if ((At(!0), l !== "share" && u.trim() === "")) {
                    de("Describe the issue first."), Ie(!1);
                    return;
                  }
                  E(l === "share" || ve ? "consent" : "scope");
                },
                onExitMessage: (u) => {
                  if (u) d.abort(), f(_e, { display: "system" });
                },
                cursorOffset: We,
                onChangeCursorOffset: oo,
              }),
              ye &&
                !ke &&
                e(n, { dimColor: !0, children: "Edit and press Enter to retry, or Esc to cancel" }),
            ],
          }),
        T === "scope" &&
          r(g, {
            flexDirection: "column",
            gap: 1,
            children: [
              e(n, { children: "How much session history should we include?" }),
              e(yt, {
                options: Vt,
                defaultFocusValue: we,
                onChange: (u) => {
                  ko(u), E("consent");
                },
                onCancel: q,
              }),
            ],
          }),
        T === "consent" &&
          r(g, {
            flexDirection: "column",
            children: [
              e(Ft, {}),
              e(n, { children: W[l].consentIntro }),
              r(g, {
                marginLeft: 2,
                flexDirection: "column",
                children: [
                  e(Rt, { description: L }),
                  r(n, {
                    children: [
                      "- Environment info:",
                      " ",
                      r(n, {
                        dimColor: !0,
                        children: [
                          s.platform,
                          ", ",
                          s.terminal,
                          ", v",
                          {
                            ISSUES_EXPLAINER:
                              "report the issue at https://github.com/anthropics/claude-code/issues",
                            PACKAGE_URL: "@anthropic-ai/claude-code",
                            README_URL: "https://code.claude.com/docs/en/overview",
                            VERSION: "2.1.333",
                            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                            BUILD_TIME: "2026-11-30T17:08:29Z",
                            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
                            HOOKS_WORKER_URL:
                              "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
                            DD_SOURCEMAP_GROUP: "default",
                          }.VERSION,
                          "",
                        ],
                      }),
                    ],
                  }),
                  l !== "share" &&
                    ve &&
                    r(n, {
                      children: [
                        "- Remote workspace:",
                        " ",
                        r(n, {
                          dimColor: !0,
                          children: [
                            Ce ? `session ${Ce}; ` : "",
                            "git metadata is not collected from this machine",
                          ],
                        }),
                      ],
                    }),
                  l !== "share" &&
                    e(Li, { fallback: null, children: e(Tt, { gitStatePromise: yo }) }),
                  r(n, {
                    children: [
                      "- Session transcript:",
                      " ",
                      e(n, { dimColor: !0, children: l === "share" ? Le.session : Le[we] }),
                    ],
                  }),
                  null,
                  l !== "share" &&
                    r(n, {
                      children: [
                        "- Recent error messages:",
                        " ",
                        e(n, {
                          dimColor: !0,
                          children:
                            "up to the last 100 since you launched Claude Code (may include file paths)",
                        }),
                      ],
                    }),
                ],
              }),
              e(g, {
                marginTop: 1,
                children: e(n, { wrap: "wrap", dimColor: !0, children: W[l].consentFooter }),
              }),
              e(g, {
                marginTop: 1,
                children: e(
                  RI,
                  {
                    value: Mt,
                    children: e(yt, {
                      options: [
                        { label: "No, edit the report", value: "edit" },
                        { label: W[l].consentYes, value: "send" },
                      ],
                      declineValue: "edit",
                      hideIndexes: !0,
                      holdsFirstRow: !0,
                      disablePrintableKeybindings: !0,
                      refuseStrayText: !0,
                      onFocus: (u) => u === "send" && Ye?.handle?.scrollTo(Number.MAX_SAFE_INTEGER),
                      onChange: (u) => (u === "edit" ? E("userInput") : So()),
                      onCancel: q,
                    }),
                  },
                  xt,
                ),
              }),
            ],
          }),
        T === "submitting" &&
          l !== "share" &&
          e(g, { flexDirection: "row", gap: 1, children: e(n, { children: W[l].submitting }) }),
        T === "done" &&
          l === "bundle" &&
          r(g, {
            flexDirection: "column",
            children: [
              e(rt, { status: "success", children: "Feedback bundle saved" }),
              ue &&
                r(g, {
                  marginTop: 1,
                  flexDirection: "column",
                  children: [
                    r(n, { children: ["Bundle: ", e(n, { dimColor: !0, children: ue })] }),
                    r(n, { children: ["Reference ID: ", e(n, { dimColor: !0, children: Ge })] }),
                    Se &&
                      e(g, { marginTop: 1, children: e(n, { wrap: "wrap", children: Ne[Se] }) }),
                    e(g, {
                      marginTop: 1,
                      children: e(n, {
                        wrap: "wrap",
                        children:
                          "Send this file to your Anthropic account representative or attach it to your support request.",
                      }),
                    }),
                  ],
                }),
            ],
          }),
        T === "done" &&
          l === "post" &&
          r(g, {
            flexDirection: "column",
            gap: 1,
            children: [
              e(rt, { status: "success", children: "Feedback sent" }),
              r(n, { children: ["Reference ID: ", e(n, { dimColor: !0, children: Ge })] }),
              e(n, {
                wrap: "wrap",
                children: "If you're working with Anthropic support, include the ID above.",
              }),
            ],
          }),
        Pe &&
          e(
            RI,
            {
              value: Mt,
              children: e(yt, {
                options: [
                  { label: "Close", value: "close" },
                  ...(Ve === null ? [] : [{ label: "Open a GitHub issue", value: "issue" }]),
                ],
                hideIndexes: !0,
                holdsFirstRow: !0,
                onChange: (u) => {
                  if (u === "issue" && Ve !== null) kd(Yt(Ge ?? "", Ve, L));
                  q();
                },
                onCancel: q,
              }),
            },
            xt,
          ),
        null,
      ],
    }),
  });
}
function Ft() {
  let d = v(1),
    o;
  if (d[0] === R) (o = [{ on: "left", hint: "go back" }]), (d[0] = o);
  else o = d[0];
  return (Ql(o), null);
}
function Yt(d, o, a) {
  let f = ne(Ys(o), en),
    h = Ys(a),
    y = LH(),
    l = `${KWr()}/new?title=${encodeURIComponent(f)}&labels=user-reported,bug&body=`,
    F = encodeURIComponent(`**Bug Description**
`),
    k = encodeURIComponent(
      `

**Environment Info**
- Platform: ${s.platform}
- Terminal: ${s.terminal}
- Version: ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION || "unknown"}
` +
        (jZ()
          ? `- ${bb}: on
`
          : "") +
        `- Feedback ID: ${d}
`,
    ),
    A = encodeURIComponent(h),
    H = Zo - l.length - F.length - k.length;
  if (A.length > H) {
    let ce = encodeURIComponent(`\u2026

**Note:** The description was shortened to fit GitHub's link length limit. The full description was sent to Anthropic with the feedback report; its Feedback ID is below.`),
      fe = 50,
      ge = H - ce.length - 50;
    A = "";
    for (let he of h) {
      let ae = encodeURIComponent(he);
      if (A.length + ae.length > ge) break;
      A += ae;
    }
    A += ce;
  }
  return l + F + A + k;
}
async function qt(d, o, a) {
  try {
    let f = await U2({
        systemPrompt: pd([
          "Generate a concise, technical issue title (max 80 chars) for a public GitHub issue based on this bug report for Claude Code.",
          "Claude Code is an agentic coding CLI based on the Anthropic API.",
          "The title should:",
          "- Include the type of issue [Bug] or [Feature Request] as the first thing in the title",
          "- Be concise, specific and descriptive of the actual problem",
          "- Use technical terminology appropriate for a software issue",
          '- For error messages, extract the key error (e.g., "Missing Tool Result Block" rather than the full message)',
          "- Be direct and clear for developers to understand the problem",
          '- If you cannot determine a clear issue, use "Bug Report: [brief description]"',
          "- Any LLM API errors are from the Anthropic API, not from any other model provider",
          "Your response will be directly used as the title of the Github issue, and as such should not contain any other commentary or explaination",
          'Examples of good titles include: "[Bug] Auto-Compact triggers to soon", "[Bug] Anthropic API Error: Missing Tool Result Block", "[Bug] Error: Invalid Model Name for Opus"',
        ]),
        userPrompt: d,
        signal: o,
        options: {
          hasAppendSystemPrompt: !1,
          toolChoice: void 0,
          isNonInteractiveSession: !1,
          agents: [],
          querySource: "feedback",
          mcpTools: [],
          agentContext: Sf(),
          credentials: a,
        },
      }),
      h = f.message.content[0]?.type === "text" ? f.message.content[0].text : "Bug Report";
    if (f.isApiErrorMessage || kwe(h)) return De(d);
    if (on(h)) return De(d);
    return h;
  } catch (f) {
    if ($e(f)) t("Feedback title generation via Haiku aborted, using fallback", { level: "debug" });
    else i(f);
    return De(d);
  }
}
var tn =
  /^(i can['\u2019]t|i cannot|i['\u2019]m unable|i am unable|i['\u2019]m sorry|i am sorry|i apologize|sorry,)/i;
function on(d) {
  let o = d.trim();
  return o === "" || tn.test(o);
}
function De(d) {
  let o = Co(d);
  if (o.length <= 60 && o.length > 5) return o;
  let a = ne(o, 60);
  if (o.length > 60) {
    let f = a.lastIndexOf(" ");
    if (f > 30) a = a.slice(0, f);
    a += "...";
  }
  return a.length < 10 ? "Bug Report" : a;
}
function Rt(d) {
  let y = v(8),
    { description: o } = d,
    { box: a, rows: f } = OU(2);
  const h = Math.max(2, f ?? 2);
  let l;
  if (y[0] !== o) (l = e(n, { dimColor: !0, children: o })), (y[0] = o), (y[1] = l);
  else l = y[1];
  let F;
  if (y[2] !== h || y[3] !== l)
    (F = r(n, { maxLines: h, children: ["- Your feedback / bug description: ", l] })),
      (y[2] = h),
      (y[3] = l),
      (y[4] = F);
  else F = y[4];
  let k;
  if (y[5] !== a || y[6] !== F)
    (k = e(g, { ref: a, children: F })), (y[5] = a), (y[6] = F), (y[7] = k);
  else k = y[7];
  return k;
}
function Tt(d) {
  let h = v(8),
    { gitStatePromise: o } = d,
    a = bs(o);
  if (!a) {
    return null;
  }
  const f = a.branchName;
  let y;
  if (h[0] !== a.commitHash)
    (y = a.commitHash ? `, ${a.commitHash.slice(0, 7)}` : ""), (h[0] = a.commitHash), (h[1] = y);
  else y = h[1];
  const l = a.remoteUrl ? ` @ ${a.remoteUrl}` : "",
    F = !a.isHeadOnRemote && ", not synced",
    k = !a.isClean && ", has local changes";
  let A;
  if (h[2] !== a.branchName || h[3] !== y || h[4] !== l || h[5] !== F || h[6] !== k)
    (A = r(n, {
      children: ["- Git repo metadata:", " ", r(n, { dimColor: !0, children: [f, y, l, F, k] })],
    })),
      (h[2] = a.branchName),
      (h[3] = y),
      (h[4] = l),
      (h[5] = F),
      (h[6] = k),
      (h[7] = A);
  else A = h[7];
  return A;
}
function ZId(d, o, a, f, h = "", y = {}, l, F = "/feedback") {
  let k = fDe(F);
  if (k.kind === "disabled") return (d(k.reason), null);
  let A = j8a() ?? void 0,
    H = Be(k.kind),
    ce = ees(void 0);
  return e(Xt, {
    abortController: o,
    messages: a,
    initialDescription: h,
    onDone: d,
    applyMessageOp: f,
    backgroundTasks: y,
    mode: k.kind,
    readFileState: l,
    surveyFeedbackSource: A,
    command: F,
    wholeTranscript:
      k.kind === "bundle" &&
      (k.cause === "share_switch" || (F === "/share" && s.CLAUDE_CODE_ENABLE_SHARE_BUNDLE)),
    send: H,
    typed: ce,
  });
}
function Dt(d, o, a, f) {
  return ZId(
    d,
    xo(),
    o.messages,
    o.applyMessageOp,
    a,
    { ...o.taskRegistry.all() },
    o.readFileState,
    f,
  );
}
async function tps(d, o, a, f = "/feedback") {
  let h = a?.trim() === "public" ? "" : a || "";
  return (await g8(), Dt(d, o, h, f));
}
function eo(d) {
  let y = v(10),
    { onDone: o, caller: a, manualDialog: f } = d,
    h = He(f),
    l;
  if (y[0] !== a.messages) (l = () => [...a.messages]), (y[0] = a.messages), (y[1] = l);
  else l = y[1];
  let [F] = _(l);
  if (h !== void 0) {
    return h;
  }
  let k;
  if (y[2] !== a || y[3] !== f || y[4] !== o)
    (k = () => {
      if (f.getState() !== void 0) {
        return;
      }
      let A = Dt(o, a, "", "/feedback");
      f.setState(() => A);
    }),
      (y[2] = a),
      (y[3] = f),
      (y[4] = o),
      (y[5] = k);
  else k = y[5];
  let H;
  if (y[6] !== F || y[7] !== o || y[8] !== k)
    (H = e(U1n, { messages: F, onDone: o, onWriteNew: k })),
      (y[6] = F),
      (y[7] = o),
      (y[8] = k),
      (y[9] = H);
  else H = y[9];
  return H;
}
async function wjd(d, o, a) {
  if ((await g8(), jpe() && !a?.trim() && !B8a()))
    return e(eo, { onDone: d, caller: o, manualDialog: Br(void 0) });
  return tps(d, o, a);
}
export { ZId, tps, wjd };
