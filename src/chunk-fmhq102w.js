// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, Cl, fC } from "/$bunfs/root/chunk-j1694q4f.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import {
  $b,
  ya,
  ed,
  Rt,
  Bne,
  kn,
  Cd,
  $h,
  GB,
  Er,
  ZP,
  _e,
  Zm,
  $L,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { ls, cP, Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { kKe } from "/$bunfs/root/chunk-nkhw0hes.js";
import { YO } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { nqt, hpl, Dyr } from "/$bunfs/root/chunk-a4tnxppw.js";
import {
  Cot,
  vvn,
  Evn,
  IFo,
  pZi,
  njs,
  c3e,
  u3e,
  sbe,
  ANr,
  CNr,
  G1l,
  K1l,
  MFo,
  q1l,
  ojs,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { H1, Lzn, FEo, fpl, ppl, Ibs, MMi, mpl, Hzn } from "/$bunfs/root/chunk-gj0xwwkc.js";
import { S4e } from "/$bunfs/root/chunk-hej83gvd.js";
import { ypl } from "/$bunfs/root/chunk-jq3mhrqf.js";
import { dS } from "/$bunfs/root/chunk-prprcq6x.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var b = new Set([
  "turn1_waited",
  "turn1_edited",
  "turn1_no_change",
  "turn1_card_shown",
  "turn1_card_answered",
  "six_waited",
  "six_edited",
  "six_no_change",
  "checks_passed",
  "checks_failed",
  "checks_ran",
  "checks_none",
  "committed",
  "task_started_waiting",
  "task_started_half",
  "task_picked_check",
  "task_picked_comments",
  "task_picked_uncommitted",
  "task_picked_branch",
  "find_card_shown",
  "find_card_answered",
  "task_done_waiting",
  "task_done_half",
  "task_done_issue",
]);
function v(e, t) {
  return t || !b.has(e);
}
var G = 1e4,
  T = 1000,
  I = 3,
  P = 86400000;
function NEo() {
  return (Ts() && !fC()) || (ls() === "cli" && Cl() && cP() && !vt());
}
class E {
  #s;
  #i;
  #t;
  #a = 0;
  #f = !1;
  #d = 0;
  load(e) {
    let t = k();
    if (this.#s !== void 0 && y()) return this.#s;
    let n = this.#i === t ? this.#h : void 0,
      s = this.#a >= I && this.#o;
    if (this.#s === void 0 || this.#i !== t || n !== void 0 || s) {
      if (n !== void 0 || s) this.#a = 0;
      (this.#t = void 0), (this.#d = Date.now()), (this.#i = t);
      let d = (n ? this.#k(n) : this.#_(e))
        .catch((r) => {
          i(r);
          return;
        })
        .then((r) => {
          if (this.#s !== d) return;
          if (r === "not-now" || (r === "out" && y()) || (r === void 0 && ++this.#a < I))
            this.#s = void 0;
          else this.#t = r;
        });
      this.#s = d;
    } else if (this.#t === "over" && this.#o) (this.#d = Date.now()), this.#l(e);
    return this.#s;
  }
  async refresh() {
    if (typeof this.#t === "object" && this.#i === k()) await this.load(this.#t.handles);
  }
  get standing() {
    if (this.#t === void 0 || this.#i !== k() || this.#h !== void 0) return "unknown";
    return this.#e === void 0 ? "out" : "in";
  }
  get marks() {
    return this.#e?.marks ?? new Set();
  }
  get mayLookAtRepo() {
    return o() === "clean" && this.#e !== void 0;
  }
  get checkIns() {
    let e = this.#e;
    if (e === void 0) return null;
    let t = this.#n(e),
      n = IFo(t, e.words.map);
    return e.checkInsGroup === "treatment" && n.length > 0 ? n : null;
  }
  get areCheckInsRuledOut() {
    return (
      this.standing === "out" ||
      (this.standing === "in" && o() === "clean" && MFo() && this.checkIns === null)
    );
  }
  get words() {
    return this.#e?.words ?? CNr;
  }
  enterQuestions() {
    let e = this.#e;
    if (e === void 0 || njs(this.#n(e)) || Evn(e.marks) > (e.marks.has("card-passed") ? 1 : 0))
      return !1;
    if (e.checkInsGroup === null) _(e, this.#c(u3e.checkIns));
    return e.checkInsGroup === "treatment";
  }
  closeQuestions({ experience: e, pace: t, closedBy: n }) {
    let s = this.#e;
    if (!s?.marks.has("in") || njs(this.#n(s)) || c3e(s.marks)) return;
    if (s.checkInsGroup === null) _(s, this.#c(u3e.checkIns));
    if (s.checkInsGroup !== "treatment") return;
    if ((this.addMarks(...(e ? [`q1-${e}`] : []), t ? `q2-${t}` : "q-skip"), e))
      this.log(`q1_${e}`);
    if (t) this.log(`q2_${t}`);
    if (n !== "answer") this.log(n === "typing" ? "questions_typed_past" : "questions_dismissed");
  }
  enterTasks() {
    this.enterQuestions();
    let e = this.#e;
    if (e === void 0) return null;
    let t = this.#n(e);
    return !e.isEngineer || t.has("ft-started") || Evn(t) === Cot.length
      ? null
      : this.#c(u3e.tasks);
  }
  noteSomethingNew() {
    this.addMarks("no-code"), this.log("something_new");
  }
  noteCardTypedPast() {
    let e = this.#e,
      t = e && this.#n(e);
    if (t?.has("in") && !t.has("card-passed"))
      this.addMarks("card-passed"), this.log("card_typed_past");
  }
  get isTreatedInFirstSessions() {
    let e = this.#e;
    if (e === void 0 || o() !== "clean") return !1;
    let t = this.#n(e);
    if (c3e(t)) return !1;
    if (e.checkInsGroup === null && t.has("card-passed")) _(e, ANr(u3e.checkIns));
    return (
      e.checkInsGroup === "treatment" || (t.has("ft-started") && ANr(u3e.tasks) === "treatment")
    );
  }
  hasEntered() {
    let e = this.#e;
    if (e === void 0 || o() !== "clean") return !1;
    if (this.#n(e).has("in")) return !0;
    if (!this.#f) (this.#f = !0), l("tengu_fw_missed_late", {});
    return !1;
  }
  countSession() {
    let e = this.#e;
    if (e === void 0 || !this.hasEntered()) return;
    let t = Evn(e.marks),
      n = Cot[t];
    if (n !== void 0) {
      if ((this.addMarks(n), this.log(M[n]), this.checkIns !== null))
        this.log(`words_${e.words.version}`);
      return t + 1;
    }
    let s = !e.marks.has("s6");
    if (s) this.addMarks("s6"), this.log("session_6");
    if (!this.#u(e)) Ibs({ ...e, hasEntered: !0 }, e.handles.storageV5);
    return s ? vvn : vvn + 1;
  }
  async takeSixthNote() {
    let e = this.#e;
    if (e === void 0 || o() !== "clean" || !this.#u(e)) return !1;
    let t = MMi(e.accountUuid, e.handles.storageV5),
      n = (await ue(t, T)) ?? !0;
    if (n) this.log("sixth_note");
    return n;
  }
  addMarks(...e) {
    let t = this.#e;
    if (t === void 0) return;
    let n = e.filter((s) => !t.marks.has(s));
    if (n.length === 0) return;
    for (let s of n) t.marks.add(s);
    ppl(n, t.accountUuid, t.handles.storageV5);
  }
  log(e) {
    if (this.#e?.marks.has("in") && o() === "clean" && v(e, K1l())) l(`tengu_fw_${e}`, {});
  }
  get #e() {
    let e = this.#t;
    if (e === void 0 || e === "out" || e === "over") return;
    if (FEo() || (e.marks.has("in") ? !H1().includes("in") : Lzn())) {
      this.#t = "out";
      return;
    }
    return this.#i !== k() || this.#o || o() === "out" ? void 0 : e;
  }
  get #o() {
    return Date.now() - this.#d >= P;
  }
  get #h() {
    return typeof this.#t === "object" && this.#o ? this.#t : void 0;
  }
  async #_(e) {
    let t = kn();
    if ((g(e), !NEo() || !t?.organizationUuid || nqt())) return "out";
    let { accountUuid: n, organizationUuid: s } = t;
    if ((O(e), FEo())) {
      if (H1().some((a) => a !== "in")) {
        if (!(await p())) return "not-now";
        if ((g(e), sbe())) mpl(n, e.storageV5);
      }
      return "out";
    }
    if (sbe()) fpl(n, e.storageV5);
    if (Lzn()) return (this.#l(e), "over");
    let d = await p();
    if ((g(e), !d)) return "not-now";
    if (!sbe() || !Rt() || !$h()) return "out";
    let r = o();
    if (r !== "clean") return r;
    if (F(t)) return "not-now";
    let w = H1().includes("in");
    if (w) {
      let a = await this.#r(e);
      if (a !== "allows") return a;
    }
    let u = await hpl(s, e);
    if (u === void 0) {
      if (w) m("first_week_load", "no_answer");
      return;
    }
    if (F(t)) return "not-now";
    let h = new Set(H1()),
      f = h.has("in");
    if (!f && !u.newToClaudeCode)
      return (Ibs({ accountUuid: n, hasEntered: f }, e.storageV5), "out");
    if (
      !u.organizationEligible ||
      (!f && !u.engineer && !ojs(u3e.checkIns)) ||
      (!f && (await ypl({ limit: 2 }, e.storageV5)).some((a) => a.sessionId !== B()))
    )
      return "out";
    if (!w) {
      let a = await this.#r(e);
      if (a !== "allows") return a;
    }
    c("first_week_load");
    let S = {
      accountUuid: n,
      marks: h,
      handles: e,
      isEngineer: u.engineer,
      checkInsGroup: null,
      words: CNr,
    };
    if (c3e(h) && !this.#u(S)) {
      if (h.has("s6")) return (Ibs({ accountUuid: n, hasEntered: f }, e.storageV5), "over");
      MMi(n, e.storageV5);
    }
    return S;
  }
  #u(e) {
    let t = new Set(H1());
    if (!c3e(t) || pZi(t) === "own") return !1;
    return (this.#n(e), e.checkInsGroup === "treatment" || o() !== "clean");
  }
  async #r(e) {
    if (FEo()) return "out";
    let t = kn(),
      n = () => ed(t, kn()) && ed(t, dS());
    if (o() !== "clean" || !n()) return "not-now";
    let s = await Dyr(e);
    if (!n()) return "not-now";
    if (s === "refuses") Hzn(e.storageV5, t?.accountUuid);
    return s === "allows" || s === void 0 ? s : "out";
  }
  async #k(e) {
    if (!MFo()) return "not-now";
    if (!sbe()) return (O(e.handles), "out");
    let t = await this.#r(e.handles);
    return t === "allows" ? e : t;
  }
  #l(e) {
    if (H1().includes("in"))
      p()
        .then((t) => (t && sbe() ? this.#r(e) : void 0))
        .catch(i);
  }
  #c(e) {
    let t = o() === "clean" ? ANr(e) : null;
    if (t !== null && !this.marks.has("in")) this.addMarks("in"), this.log("entered");
    return t;
  }
  #n(e) {
    for (let t of H1()) e.marks.add(t);
    if (e.checkInsGroup === null && (njs(e.marks) || IFo(e.marks).length > 0) && o() === "clean")
      _(e, ANr(u3e.checkIns));
    return e.marks;
  }
}
var S8 = new W(() => new E()),
  M = { s1: "session_1", s2: "session_2", s3: "session_3", s4: "session_4", s5: "session_5" };
function _(e, t) {
  (e.checkInsGroup = t), (e.words = t === "treatment" ? G1l() : CNr);
}
function k() {
  let e = kn();
  return e && `${e.accountUuid}/${e.organizationUuid}`;
}
function F(e) {
  let t = dS();
  return t !== void 0 && !ed(t, e);
}
function y() {
  return Cd() === void 0 && H1().includes("in") && ya() && $h();
}
function g({ storageV5: e }) {
  if (Zm()) Hzn(e);
}
function O({ storageV5: e }) {
  if (_e().firstWeek === void 0) return;
  p()
    .then(async () => {
      if (sbe() || !$h()) return;
      if (A() === void 0) await ZP();
      let t = A();
      if (t !== void 0) Hzn(e, t.accountUuid);
    })
    .catch(i);
}
function A() {
  let e = kn(),
    { Authorization: t } = GB().headers;
  return e !== void 0 && t !== void 0 && $h() && ed(e, dS()) && !$b(Bne()) && q1l(e, t)
    ? e
    : void 0;
}
function o() {
  if (nqt() || !$L()) return "out";
  Rt();
  let e = S4e({ zeroRetentionOrganizations: "out", consumerPlans: "out" });
  return e.answer === "clean" && e.plan !== "enterprise" ? "out" : e.answer;
}
async function p() {
  let { promise: e, resolve: t } = Promise.withResolvers(),
    n = () => {
      if (MFo() && (!sbe() || !Rt() || o() !== "not-now")) t(!0);
    },
    s = Er(n),
    d = YO(() => queueMicrotask(n));
  n();
  let r = await ue(Promise.all([e, kKe()]), G);
  return (s(), d(), r !== void 0);
}
export { NEo, S8 };
