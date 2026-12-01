// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Emo, Nut, Kqa } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { o, T, M, j, I, Te, u, Ne, tu } from "/$bunfs/root/chunk-43ad939j.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S, vPa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Mr } from "/$bunfs/root/chunk-km97xqf9.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { P4, Ptn, o8r, lUt } from "/$bunfs/root/chunk-x38cttzz.js";
import {
  Jo,
  $ld,
  k5r,
  Uld,
  Sen,
  Hva,
  v5r,
  jld,
  Wld,
  Nva,
  Gld,
  zld,
  Kld,
  Vld,
} from "/$bunfs/root/chunk-t7bdwc06.js";
import { E$ } from "/$bunfs/root/chunk-6n9e6neq.js";
import { nEl } from "/$bunfs/root/chunk-1yj78s1r.js";
import { bPl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { uj } from "/$bunfs/root/chunk-jgkena3t.js";
import { u4 } from "/$bunfs/root/chunk-rrep6nmg.js";
import { Qy } from "/$bunfs/root/chunk-hftd0jk1.js";
import { k, De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function BVn(e) {
  return e.map((t) => (t.includes(", ") || t.includes('"') ? y(t) : t)).join(", ");
}
function dEr(e) {
  let t = [],
    n = e;
  for (;;) {
    if (n.startsWith('"')) {
      let s = -1,
        i = !1;
      for (let r = 1; r < n.length; r++) {
        let h = n[r];
        if (i) {
          i = !1;
          continue;
        }
        if (h === "\\") {
          i = !0;
          continue;
        }
        if (h === '"') {
          s = r;
          break;
        }
      }
      if (s === -1) return null;
      try {
        let r = JSON.parse(n.slice(0, s + 1));
        if (typeof r !== "string") return null;
        t.push(r);
      } catch {
        return null;
      }
      n = n.slice(s + 1);
    } else {
      let s = n.indexOf(", "),
        i = s === -1 ? n : n.slice(0, s);
      if (i.includes('"')) return null;
      t.push(i), (n = s === -1 ? "" : n.slice(s));
    }
    if (n === "") break;
    if (!n.startsWith(", ")) return null;
    if (((n = n.slice(2)), n === "")) return null;
  }
  return t;
}
var W = 32768,
  ae = 8192,
  ue = 32768,
  le = 2000,
  ce = Qy - le,
  Y = 2000,
  H = ["skipped", "replied_in_chat", "dismissed"],
  de = new Set(["answers", "annotations", "response", "followUp"]),
  pe = "afkTimeoutMs";
function B(e, t) {
  try {
    return he(e, t);
  } catch {
    return q("threw");
  }
}
function he(e, t) {
  if (!C(t)) return q("not_an_object");
  for (let w of Object.keys(t)) {
    if (w === pe) return q("host_field");
    if (de.has(w)) {
      if (Object.hasOwn(e, w)) return q("changed_shown_field");
      continue;
    }
    if (!Object.hasOwn(e, w)) return q("unknown_field");
    if (!uj(t[w], e[w]) && !(w === "questions" && !Object.hasOwn(e, "title") && me(t[w], e[w])))
      return q("changed_shown_field");
  }
  let { questions: n, extended: s } = fe(N(e, "questions")),
    i = 0,
    r = 0,
    h = new Set(),
    m = { ...e },
    c = Object.create(null),
    A = N(t, "answers");
  if (A !== void 0) {
    if (!C(A)) return q("answers");
    for (let w of Object.keys(A)) {
      let x = n.get(w);
      if (x === void 0) return q("answers");
      h.add(w);
      let _ = A[w];
      if (typeof _ === "string") {
        if (_.length > W) return q("answers");
        (i += _.length), (c[w] = _);
        continue;
      }
      if (!x.multiSelect || !Array.isArray(_) || _.length > x.optionCount + 1) return q("answers");
      let E = [];
      for (let v = 0; v < _.length; v++) {
        let g = _[v];
        if (typeof g !== "string" || g.length > W) return q("answers");
        E.push(g);
      }
      let b = BVn(E);
      (i += b.length), (c[w] = b);
    }
  }
  if (!Object.hasOwn(e, "answers")) m.answers = c;
  let O = N(t, "annotations");
  if (O !== void 0) {
    if (!C(O)) return q("annotations");
    let w = Object.create(null);
    for (let x of Object.keys(O)) {
      let _ = n.get(x),
        E = O[x];
      if (_ === void 0 || !C(E)) return q("annotations");
      h.add(x);
      let b = {};
      for (let v of Object.keys(E)) {
        let g = E[v];
        switch (v) {
          case "preview":
            if (typeof g !== "string" || !we(_, g)) return q("annotations");
            (r += g.length), (b.preview = g);
            break;
          case "notes":
            if (typeof g !== "string" || g.length > ae) return q("annotations");
            (i += g.length), (b.notes = g);
            break;
          case "unanswered": {
            let Q = H.find((P) => P === g);
            if (Q === void 0) return q("annotations");
            b.unanswered = Q;
            break;
          }
          default:
            return q("annotations");
        }
      }
      w[x] = b;
    }
    m.annotations = w;
  }
  let d = N(t, "response");
  if (d !== void 0) {
    if (typeof d !== "string" || d.length > W) return q("response");
    (i += d.length), (m.response = d);
  }
  let R = N(t, "followUp");
  if (R !== void 0) {
    if (typeof R !== "boolean" || !s) return q("follow_up");
    m.followUp = R;
  }
  for (let w of h) r += w.length;
  if (i > ue || i + r > ce) return q("too_large");
  return { kind: "admitted", input: m };
}
function fe(e) {
  let t = new Map();
  if (!Array.isArray(e)) return { questions: t, extended: !1 };
  let n = e.length > 0;
  for (let s of e) {
    if (!C(s)) {
      n = !1;
      continue;
    }
    if (typeof N(s, "kind") !== "string") n = !1;
    let i = N(s, "question");
    if (typeof i !== "string") continue;
    let r = N(s, "options"),
      h = Array.isArray(r) ? r : [],
      m = new Set();
    for (let c of h) {
      let A = C(c) ? N(c, "preview") : void 0;
      if (typeof A === "string") m.add(A);
    }
    t.set(i, { multiSelect: N(s, "multiSelect") === !0, optionCount: h.length, previews: m });
  }
  return { questions: t, extended: n };
}
function me(e, t) {
  if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
  let n = t.map((s, i) => {
    let r = e[i];
    if (!C(s) || !C(r)) return s;
    let h = { ...s };
    if (N(s, "kind") === "choice" && !Object.hasOwn(r, "kind")) delete h.kind;
    if (N(s, "multiSelect") === !1 && !Object.hasOwn(r, "multiSelect")) delete h.multiSelect;
    let m = N(s, "options"),
      c = N(r, "options");
    if (Array.isArray(m) && Array.isArray(c))
      h.options = m.map((A, O) => {
        let d = c[O];
        if (!C(A) || !C(d) || Object.hasOwn(d, "preview")) return A;
        let { preview: R, ...w } = A;
        return w;
      });
    return h;
  });
  return uj(e, n);
}
function we(e, t) {
  if (e.previews.has(t)) return !0;
  for (let n of e.previews) {
    for (let s of [!0, !1]) {
      let i = o8r(n, Y, s);
      if (i?.kind === "full" && i.markdown === t) return !0;
    }
    if (n.length <= Y && lUt(n) === t && !P4(n, Ptn(n))) return !0;
  }
  return !1;
}
function C(e) {
  if (typeof e !== "object" || e === null || Array.isArray(e)) return !1;
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function N(e, t) {
  return Object.hasOwn(e, t) ? e[t] : void 0;
}
function q(e) {
  return { kind: "refused", rule: e };
}
var Z = f(() =>
    u({
      label: o().describe(
        "The display text for this option that the user will see and select. Should be concise (1-5 words) and clearly describe the choice.",
      ),
      description: o().describe(
        "Explanation of what this option means or what will happen if chosen. Useful for providing context about trade-offs or implications.",
      ),
      preview: o()
        .optional()
        .describe(
          "Optional preview content rendered when this option is focused. Use for mockups, code snippets, or visual comparisons that help users compare options. See the tool description for the expected content format.",
        ),
    }),
  ),
  ee = f(() =>
    Z().extend({
      description: o()
        .optional()
        .describe(
          "Optional: add only when the label alone would be ambiguous. One short line on what choosing it leads to.",
        ),
    }),
  );
function te(e) {
  return u({
    question: o().describe(
      'The complete question to ask the user. Should be clear, specific, and end with a question mark. Example: "Which library should we use for date formatting?" If multiSelect is true, phrase it accordingly, e.g. "Which features do you want to enable?"',
    ),
    header: o().describe(
      `Very short label displayed as a chip/tag (max ${$ld} chars). Examples: "Auth method", "Library", "Approach".`,
    ),
    options: I(e)
      .min(2)
      .max(4)
      .describe(
        vPa()
          ? "The available choices for this question. Must have 2-4 options (this cap applies to multiSelect too \u2014 group or split if you have more). Each option should be a distinct choice; mutually exclusive unless multiSelect is enabled. There should be no 'Other' option, that will be provided automatically."
          : "The available choices for this question. Must have 2-4 options. Each option should be a distinct, mutually exclusive choice (unless multiSelect is enabled). There should be no 'Other' option, that will be provided automatically.",
      ),
    multiSelect: M()
      .default(!1)
      .describe(
        "Set to true to allow the user to select multiple options instead of just one. Use when choices are not mutually exclusive.",
      ),
  });
}
var D = f(() => te(Z())),
  ye = f(() => te(ee())),
  ge = ["choice", "text", "number"],
  ne = f(() =>
    u({
      question: D().shape.question,
      header: D().shape.header,
      kind: j(ge)
        .optional()
        .describe(
          'How the user answers. "choice" (the default when omitted): picks from options. "text": a free-text box, no options \u2014 for open-ended input. "number": a slider/stepper between min and max \u2014 for quantities.',
        ),
      description: o().optional().describe("Optional single helper line shown under the question."),
      options: I(ee())
        .max(4)
        .default(() => [])
        .describe(
          `Choices for a "choice" question: 2-4 distinct options; with multiSelect false they must be mutually exclusive. Omit for "text" and "number" questions. There should be no 'Other' or 'Skip' option; the form lets the user type their own answer or leave a question unanswered.`,
        ),
      multiSelect: D().shape.multiSelect,
      placeholder: o()
        .optional()
        .describe('"text" questions only: placeholder for the empty text box.'),
      min: T().optional().describe('"number" questions only (required there): lowest value.'),
      max: T().optional().describe('"number" questions only (required there): highest value.'),
      step: T()
        .positive()
        .optional()
        .describe('"number" questions only: increment between values.'),
      defaultValue: T()
        .optional()
        .describe('"number" questions only: the value the control starts at (within min..max).'),
      unit: o()
        .optional()
        .describe(
          '"number" questions only: short unit shown next to the value, e.g. "px", "slides", "%".',
        ),
    }),
  ),
  be = f(() =>
    ne().superRefine((e, t) => {
      let n = e.kind ?? "choice";
      for (let [h, m] of [
        ["placeholder", "text"],
        ["min", "number"],
        ["max", "number"],
        ["step", "number"],
        ["defaultValue", "number"],
        ["unit", "number"],
      ])
        if (n !== m && e[h] !== void 0)
          t.addIssue({
            code: "custom",
            path: [h],
            message: `${h} applies only to "${m}" questions.`,
          });
      if (n === "choice") {
        if (e.options.length < 2)
          t.addIssue({
            code: "custom",
            path: ["options"],
            message:
              'A choice question needs 2-4 options; use kind "text" for an open-ended question.',
          });
        return;
      }
      if (e.options.length > 0)
        t.addIssue({
          code: "custom",
          path: ["options"],
          message: `A "${n}" question takes no options; remove them or omit kind to ask a choice question.`,
        });
      if (e.multiSelect)
        t.addIssue({
          code: "custom",
          path: ["multiSelect"],
          message: `multiSelect applies only to choice questions, not "${n}".`,
        });
      if (n !== "number") return;
      let { min: s, max: i } = e;
      if (s === void 0 || i === void 0 || !(s < i)) {
        t.addIssue({
          code: "custom",
          path: ["min"],
          message: "A number question needs numeric min and max with min < max.",
        });
        return;
      }
      let { defaultValue: r } = e;
      if (r !== void 0 && (r < s || r > i))
        t.addIssue({
          code: "custom",
          path: ["defaultValue"],
          message: "defaultValue must lie within min..max.",
        });
    }),
  ),
  oe = f(() =>
    u({
      preview: o()
        .optional()
        .describe("The preview content of the selected option, if the question used previews."),
      notes: o().optional().describe("Free-text notes the user added to their selection."),
    }),
  ),
  se =
    "Optional per-question annotations from the user (e.g., notes on preview selections). Keyed by question text.",
  Se = f(() => Te(o(), oe()).optional().describe(se)),
  ke = f(() =>
    Te(
      o(),
      oe().extend({
        unanswered: j(H)
          .optional()
          .catch(void 0)
          .describe(
            "How the question went unanswered: 'skipped' (the user skipped it), 'replied_in_chat' (the user sent a chat message instead), or 'dismissed' (the user closed the card). With 'skipped', or with the text '[No preference]' in `answers`, the model reads that the question got no answer; it does not see the other values, so put the text it should read in `answers`. Absent when the question was answered, and also when the answering client did not report it (in a session that does not advertise ask_user_question_unanswered_v1, from an older client, or in an older transcript): then only the text in `answers` says how it ended. Treat any other value as absent.",
          ),
      }),
    )
      .optional()
      .describe(se),
  ),
  L = {
    check: (e) => {
      let t = e.questions.map((n) => n.question);
      if (t.length !== new Set(t).size) return !1;
      for (let n of e.questions) {
        let s = n.options.map((i) => i.label);
        if (s.length !== new Set(s).size) return !1;
      }
      return !0;
    },
    message: "Question texts must be unique, option labels must be unique within each question",
  },
  K = 4294967295,
  V = 256,
  Ae = f(() =>
    tu((e) => {
      if (!Array.isArray(e)) return e;
      let t = e.length;
      if (!Number.isInteger(t) || t < 0 || t > K) return e;
      let n = "";
      for (let s = 0; s < t; s++) {
        let i = e[s];
        if (typeof i !== "string") return e;
        n = s === 0 ? i : n + ", " + i;
      }
      return n;
    }, o()),
  ),
  ie = f(() => ({
    answers: Te(o(), Ae())
      .optional()
      .describe("User answers collected by the permission component"),
    annotations: Se(),
    metadata: u({
      source: o()
        .optional()
        .describe(
          'Optional identifier for the source of this question (e.g., "remember" for /remember command). Used for analytics tracking.',
        ),
    })
      .optional()
      .describe("Optional metadata for tracking and analytics purposes. Not displayed to user."),
  }));
function re(e) {
  return Ne({
    questions: I(e)
      .min(1)
      .max(4)
      .describe(
        vPa()
          ? "Questions to ask the user (1-4 questions). The 1-4 questions and 2-4 options bounds are hard schema constraints; do not exceed them even if the user requests more \u2014 split into multiple calls instead."
          : "Questions to ask the user (1-4 questions)",
      ),
    ...ie(),
  }).refine(L.check, { message: L.message });
}
var Oe = f(() => re(D())),
  _e = f(() => re(ye())),
  xe = f(() =>
    Ne({
      title: o()
        .optional()
        .describe(
          'Optional single-line heading shown above the questions, e.g. "Before I build your deck".',
        ),
      questions: I(be())
        .min(1)
        .max(4)
        .describe(
          "Questions to ask the user (1-4, most important first). The 1-4 questions and 2-4 options bounds are hard schema constraints; do not exceed them even if the user requests more \u2014 split into multiple calls instead.",
        ),
      ...ie(),
    }).refine(L.check, { message: L.message }),
  ),
  qe = f(() =>
    u({
      questions: I(D()).describe("The questions that were asked"),
      answers: Te(o(), o()).describe(
        "The answers provided by the user (question text -> answer string; multi-select answers are comma-separated)",
      ),
      response: o()
        .optional()
        .describe("Freeform text the user typed instead of selecting a structured option"),
      annotations: ke(),
      afkTimeoutMs: T()
        .int()
        .positive()
        .optional()
        .describe(
          "Set when the dialog auto-resolved after this many milliseconds of idle (user away from keyboard). Absent on every human-resolved path.",
        ),
    }),
  ),
  Ee = f(() =>
    qe().extend({
      questions: I(ne()).describe("The questions that were asked"),
      followUp: M()
        .optional()
        .describe(
          "Set when the user asked for another round of questions instead of (or after partially) answering.",
        ),
    }),
  );
var Sxo = "(notes only)";
function G(e) {
  return `No response after ${Math.round(e / 1000)}s \u2014 the user may be away from keyboard. Proceed using your best judgment based on the context so far; you can re-ask this question later if it's still relevant.`;
}
function J(e) {
  return {
    ...("title" in e && e.title && { title: e.title }),
    questions: Nut()
      ? e.questions.map((t) => ({ ...t, kind: "kind" in t && t.kind ? t.kind : "choice" }))
      : e.questions,
    ...(e.metadata && { metadata: e.metadata }),
  };
}
var Nee = Cn({
  registryToolId: "810fcb79-96f9-5afa-9205-9e3527937991",
  name: Jo,
  searchHint: "prompt the user with a multiple-choice question",
  whenToUse:
    "When you are about to stop and wait for the user's answer, use it and not a plain-text question.",
  backgrounding: "never",
  maxResultSizeChars: 1e5,
  async description() {
    return jld;
  },
  async prompt({ model: e, leanPrompt: t }) {
    let n = E$({ model: e, leanPrompt: t }),
      s = bPl() ? Nva : Gld,
      i = "";
    if (n) {
      let c = S("tengu_cinder_plover", "").trim();
      i = c
        ? `
${c}
`
        : Kld;
    }
    let r = Nut() ? zld : "",
      h = s + i + Vld + r,
      m = Emo();
    if (m === void 0) return h;
    return h + Wld[m];
  },
  get inputSchema() {
    if (Nut()) return xe();
    return Kqa() ? _e() : Oe();
  },
  get outputSchema() {
    return Ee();
  },
  userFacingName() {
    return "";
  },
  validationErrorSteer(e) {
    if (!k(e)) return null;
    let t = e.questions;
    if (!Array.isArray(t)) return null;
    let n = !1,
      s = t.length;
    if (!Number.isInteger(s) || s < 0 || s > K) return null;
    for (let i = 0; i < s && i < V; i++) {
      let r = t[i];
      if (!k(r)) continue;
      if (Nut()) {
        let m = r.kind;
        if (m === "text" || m === "number") continue;
      }
      let h = r.options;
      if (Array.isArray(h) && h.length < 2) {
        n = !0;
        break;
      }
    }
    if (!n) return null;
    if (Nut())
      return 'This call included a choice question with fewer than 2 options, so it was rejected and the person never saw it. If that question is open-ended, re-ask it with "kind": "text" and no options; if there is really only one path, state it as the approach you are taking and continue with the task. Do not invent a filler second option.';
    return "This call included a question with fewer than 2 options, so it was rejected and the person never saw it. A question with a single option has no decision in it. Do not retry this call and do not invent a filler second option. Instead, state the one path you were going to offer as the approach you are taking, then continue with the task. If this call also contained questions with 2 to 4 options (each with distinct labels), you may re-ask those questions alone in a new call. Ask a question only when the person has at least two genuinely distinct choices.";
  },
  isEnabled() {
    return u4();
  },
  isConcurrencySafe() {
    return !0;
  },
  isReadOnly() {
    return !0;
  },
  toAutoClassifierInput(e) {
    let t = Hva,
      n = Nut();
    try {
      let s = De(e) ? e.questions : void 0;
      if (!Array.isArray(s)) return "[malformed AskUserQuestion input]";
      let i = [],
        r = s.length;
      if (!Number.isInteger(r) || r < 0 || r > K) return "[malformed AskUserQuestion input]";
      for (let m = 0; m < r; m++) {
        if (i.length >= V) {
          i.push(`[\u2026 further question entries elided: reported length ${r}]`);
          break;
        }
        let c = s[m];
        if (!De(c)) {
          let E = t(c);
          i.push(E ? `[malformed question entry] ${E}` : "[malformed question entry]");
          continue;
        }
        let A = c.options,
          O = [];
        if (Array.isArray(A)) {
          let E = A.length;
          for (let b = 0; b < E; b++) {
            if (O.length >= V) {
              O.push("[\u2026 further option entries elided]");
              break;
            }
            let v = A[b];
            if (!De(v)) {
              O.push(`(${b + 1}) "${t(v)}"`);
              continue;
            }
            let g = [`(${b + 1}) "${t(v.label)}"`],
              Q = t(v.description);
            if (Q) g.push(`\u2014 ${Q}`);
            let P = t(v.preview);
            if (P) g.push(`[preview: ${P}]`);
            O.push(g.join(" "));
          }
        }
        let d = O.join(" "),
          R = c.multiSelect === !0 ? " [multiSelect]" : "",
          w = t(c.header),
          x = w ? ` [header: ${w}]` : "",
          _ = "";
        if (n) {
          for (let [E, b] of [
            ["kind", t(c.kind)],
            ["description", t(c.description)],
            ["placeholder", t(c.placeholder)],
            ["min", v5r(c.min)],
            ["max", v5r(c.max)],
            ["step", v5r(c.step)],
            ["default", v5r(c.defaultValue)],
            ["unit", t(c.unit)],
          ])
            if (b) _ += ` [${E}: ${b}]`;
        }
        i.push(`"${t(c.question)}"${x}${_}${R} options: ${d}`);
      }
      if (i.length === 0) return "[malformed AskUserQuestion input]";
      let h = n ? t(it(e, "title")) : "";
      return (h ? `[title: ${h}] ` : "") + i.join(" | ");
    } catch {
      return "[malformed AskUserQuestion input]";
    }
  },
  admitCardAnswer: B,
  shownCardInput: J,
  requiresUserInteraction() {
    return !0;
  },
  renderToolUseMessage() {
    return null;
  },
  create() {
    return {
      async validateInput({ questions: e }) {
        if (e.some((t) => t.options.some((n) => n.label.replace(/\s+/g, " ").trim() === k5r)))
          return {
            result: !1,
            message: `InputValidationError: The label "${k5r}" is reserved for a skipped question. Reword that option and ask again.`,
            errorCode: 2,
          };
        if (Emo() !== "html") return { result: !0 };
        for (let t of e)
          for (let n of t.options) {
            let s = Re(n.preview);
            if (s)
              return {
                result: !1,
                message: `Option "${n.label}" in question "${t.question}": ${s}`,
                errorCode: 1,
              };
          }
        return { result: !0 };
      },
      async checkPermissions(e) {
        return { behavior: "ask", message: "Answer questions?", updatedInput: J(e) };
      },
      async call(e) {
        let t = e.questions,
          n = t.map((d) => (Array.isArray(d.options) ? d : { ...d, options: [] })),
          s = nEl(e),
          i = s === void 0 && "afkTimeoutMs" in e && Boolean(e.afkTimeoutMs);
        if (i) a("ask_user_question_answer", "afk_input_unmarked");
        let r = i ? { questions: t } : e,
          { answers: h = {}, annotations: m } = r,
          { response: c, followUp: A } = r,
          O = U(n, ({ question: d }) => {
            let R = h[d];
            return Array.isArray(R) ? R.length > 0 : typeof R === "string" && R !== "" && R !== Sxo;
          });
        return (
          l("tengu_ask_user_question_completed", {
            extended: Nut(),
            questionCount: n.length,
            choiceCount: U(n, (d) => (d.kind ?? "choice") === "choice" && !d.multiSelect),
            multiSelectCount: U(n, (d) => (d.kind ?? "choice") === "choice" && d.multiSelect),
            textCount: U(n, (d) => d.kind === "text"),
            numberCount: U(n, (d) => d.kind === "number"),
            answerCount: O,
            followUp: A === !0,
            outcome: p(
              s
                ? "afk_timeout"
                : A
                  ? "follow_up"
                  : c?.trim()
                    ? "responded"
                    : O > 0
                      ? "answered"
                      : "unanswered",
            ),
          }),
          {
            data: {
              questions: n,
              answers: h,
              ...(c?.trim() && { response: c }),
              ...(m && { annotations: m }),
              ...(s && { afkTimeoutMs: s }),
              ...(A === !0 && { followUp: !0 }),
            },
          }
        );
      },
    };
  },
  mapToolResultToToolResultBlockParam(
    { questions: e, answers: t, response: n, annotations: s, afkTimeoutMs: i, followUp: r },
    h,
  ) {
    let m = [],
      c = e
        .map(({ question: d }, R) => {
          let w = Mr(t, d),
            x = s && Mr(s, d),
            _ = x?.unanswered === "skipped" || String(w) === k5r;
          if (_) m.push(`question ${R + 1}`);
          let E = w && w !== Sxo && !_;
          if (!E && !x?.notes) return null;
          let b = [E ? `"${d}"="${w}"` : `"${d}"=(no option selected)`];
          if (x?.preview && !_)
            b.push(`selected preview:
${x.preview}`);
          if (x?.notes) b.push(`notes: ${x.notes}`);
          return b.join(" ");
        })
        .filter((d) => d !== null)
        .join(", "),
      A = m.length > 0 ? ` The user skipped ${m.join(", ")}; a skip is not a yes.` : "",
      O;
    if (i)
      O = c
        ? `${G(i)}

Before going idle the user had selected: ${c}.`
        : G(i);
    else if (r) {
      let d = n?.trim() ? ` They also wrote: "${n}".` : "";
      O = c
        ? `${Sen} before you proceed. So far they answered: ${c}.${A}${d} Call ${Jo} again with follow-up questions that build on these answers (do not repeat these); do not start the task yet.`
        : `${Sen} before answering.${d} Call ${Jo} again now with further questions about this decision (do not repeat these); do not proceed with the task yet.`;
    } else if (n?.trim()) O = `The user responded: ${n}`;
    else if (c)
      O =
        e.every(({ question: R, options: w, multiSelect: x, kind: _, min: E, max: b }) => {
          let v = s && Mr(s, R);
          if (v?.notes || v?.unanswered) return !1;
          if (_ === "text" || _ === "number") {
            let z = Mr(t, R);
            if (z === void 0 || z === "") return !0;
            if (_ === "text" || typeof z !== "string") return !1;
            let X = z.trim(),
              F = Number(X);
            return (
              /^-?\d+(\.\d+)?$/.test(X) &&
              Number.isFinite(F) &&
              (E === void 0 || F >= E) &&
              (b === void 0 || F <= b)
            );
          }
          let g = Mr(t, R),
            Q = new Set(w.map((z) => z.label).filter((z) => !Uld(z)));
          if (Array.isArray(g)) return x && g.length > 0 && g.every((z) => Q.has(z));
          if (!g || g === Sxo) return !0;
          if (Q.has(g)) return !0;
          if (!x) return !1;
          let P = dEr(g);
          return P !== null && P.length >= 1 && BVn(P) === g && P.every((z) => Q.has(z));
        }) && m.length === 0
          ? `Your questions have been answered: ${c}. You can now continue with these answers in mind.`
          : `The user answered: ${c}. Read the answers carefully \u2014 they may request clarification, changes, or that you not proceed \u2014 and follow what they actually say.${A}`;
    else O = "The user did not answer the questions.";
    return { type: "tool_result", content: O, tool_use_id: h };
  },
});
function Re(e) {
  if (e === void 0) return null;
  if (/<\s*(html|body|!doctype)\b/i.test(e))
    return "preview must be an HTML fragment, not a full document (no <html>, <body>, or <!DOCTYPE>)";
  if (/<\s*(script|style)\b/i.test(e))
    return "preview must not contain <script> or <style> tags. Use inline styles via the style attribute if needed.";
  if (!/<[a-z][^>]*>/i.test(e))
    return 'preview must contain HTML (previewFormat is set to "html"). Wrap content in a tag like <div> or <pre>.';
  return null;
}
export { BVn, dEr, Sxo, Nee };
