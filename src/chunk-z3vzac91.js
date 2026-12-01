// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import {
  sAa,
  xK,
  lso,
  dso,
  hie,
  HQ,
  iAa,
  bXs,
  xat,
  cso,
  htn,
} from "/$bunfs/root/chunk-91sf71kv.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Os } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { Ns, P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { H$e, lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { pPd, Zss } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Tp } from "/$bunfs/root/chunk-fec5znh0.js";
import { yE } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { hXo, ect } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { Kvn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { rIo, mbn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { oSe } from "/$bunfs/root/chunk-xtwh48dz.js";
import { ipe } from "/$bunfs/root/chunk-ykj0w2mt.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function qBn({ takesCommand: e = !1 } = {}) {
  let o = HQ(),
    n = yE(o);
  if (
    sAa() ||
    o.length > oSe ||
    n.removedTotal > 0 ||
    (!(e && o.trim().startsWith("/")) && rIo(n.text, { ...n, textLength: o.length }, "prompt"))
  )
    return !1;
  return (iAa(), !0);
}
class y {
  initialPromptUuid;
  cancelled;
  isMove;
  #e = Br({
    create: null,
    entry: "typing",
    entered: "message",
    held: new Map(),
    readPickedMode: void 0,
    question: null,
    asking: null,
    config: void 0,
  });
  #o = Promise.withResolvers();
  #n = Promise.withResolvers();
  #r = Promise.withResolvers();
  #t;
  #i = 0;
  subscribe = this.#e.subscribe;
  getSnapshot = this.#e.getSnapshot;
  opened = this.#n.promise;
  ended = this.#r.promise;
  constructor(e, o = new AbortController().signal, n = !1) {
    this.initialPromptUuid = e;
    this.cancelled = o;
    this.isMove = n;
  }
  get isMounted() {
    return typeof this.#t === "object";
  }
  get isGone() {
    return this.#t === "gone";
  }
  get pickedMode() {
    return this.getSnapshot().readPickedMode?.();
  }
  async untilMounted(e) {
    try {
      await Promise.race([this.#o.promise, e]);
    } catch (o) {
      throw (m("ccr_screen_first", "mount_failed", { resumed: this.isMove }), o);
    }
  }
  showCreate(e) {
    this.#e.setState((o) => ({ ...o, create: e }));
  }
  openField() {
    let e = lso(),
      o = dso(),
      n = e.trimEnd(),
      s = (
        e.slice(n.length).includes(`
`)
          ? n
          : e
      ).trimStart();
    if (s !== e && xK()) hie(s);
    if (o) {
      let r = e.trim()[0];
      this.noteEnter(r !== "/", r === "/" ? "command" : r === "!" ? "shell" : "message");
    }
  }
  noteEdit() {
    this.#e.setState((e) => (e.entry === "typing" ? e : { ...e, entry: "typing" }));
  }
  noteEnter(e, o) {
    let n = e && qBn({ takesCommand: o === "command" }),
      s = n ? "queued" : "refused";
    if (s === this.getSnapshot().entry) return;
    if ((this.#e.setState((r) => ({ ...r, entry: s, entered: o })), o === "message"))
      l(n ? "tengu_cloud_create_prompt_queued" : "tengu_cloud_create_prompt_return_ignored", {});
    else if (!n) a("ccr_create_command", `${o}_refused`);
  }
  holdMode(e) {
    this.#e.setState((o) => ({ ...o, readPickedMode: e }));
  }
  hold(e, o, n) {
    this.#e.setState((s) => ({ ...s, held: new Map(s.held).set(e, { label: o, send: n }) }));
  }
  drop(e) {
    this.#e.setState((o) => ({ ...o, held: new Map([...o.held].filter(([n]) => n !== e)) }));
  }
  sendHeld() {
    let { held: e } = this.getSnapshot();
    this.#e.setState((o) => ({ ...o, held: new Map() })),
      e.forEach(({ send: o }, n) => {
        try {
          o(), c("ccr_create_setting_held", { setting: p(n) });
        } catch (s) {
          i(s), m("ccr_create_setting_held", "send_threw");
        }
      });
  }
  droppedPicksWarnings() {
    let e = [...this.getSnapshot().held.values()].map(({ label: o }) => o);
    if (!this.isGone || e.length === 0) return [];
    return (
      a("ccr_create_setting_held", "screen_replaced"),
      [
        `${Ns(e.join(", "))} not applied to this session \xB7 set ${P(e.length, "it", "them")} again`,
      ]
    );
  }
  bind(e) {
    return (
      (this.#t = e),
      this.#o.resolve(),
      () => {
        this.#t = "gone";
      }
    );
  }
  enter(e) {
    return typeof this.#t === "object" && this.#t.enter(e);
  }
  async unlessCancelled(e) {
    await gn(e, this.cancelled, () => new Ie()).catch(() => {});
    let { create: o } = this.getSnapshot();
    return o?.isCancelling ? o.exitCancelled() : e;
  }
  hasKeysSinceLastAnswer() {
    return bXs() > this.#i;
  }
  async ask(e, o = !1) {
    let n = typeof this.#t === "object" ? this.#t : void 0;
    do {
      if (n?.hasPanel())
        this.#e.setState((d) => ({ ...d, asking: "behind_panel" })),
          await n.untilPanelCloses(this.cancelled);
      if (cso() > 0)
        this.#e.setState((d) => ({ ...d, asking: "waiting" })), await htn(this.cancelled);
    } while (n?.hasPanel() && !this.cancelled.aborted);
    let { create: s } = this.getSnapshot();
    if (s?.isCancelling) return s.exitCancelled();
    let r = new AbortController();
    return new Promise((d) => {
      let u = e((h) => {
        r.abort(), (this.#i = bXs()), this.#e.setState((f) => ({ ...f, asking: null })), d(h);
      });
      if (
        (this.#e.setState((h) => ({ ...h, question: u, asking: "open" })),
        typeof this.#t === "object")
      )
        this.#t.showQuestion(r.signal, o);
    });
  }
  open(e) {
    if ((this.#r.resolve(), typeof this.#t !== "object"))
      return (a("ccr_screen_first", "screen_replaced", { resumed: this.isMove }), !1);
    let o = this.#t.open(e);
    return (
      this.#e.setState((n) => ({ ...n, config: e.config })),
      this.#n.resolve(o),
      c("ccr_screen_first", { resumed: this.isMove }),
      !0
    );
  }
}
var Tqe = new W(() => ({ current: void 0 }));
function eG(e = F().host) {
  let o = Tqe.of(e).current;
  return o?.isMounted && o.getSnapshot().config === void 0 ? o : void 0;
}
function QXa(e, o) {
  return {
    ...e,
    initialMessage: null,
    remoteBootstrap: ipe(Date.now(), { wake: !1, seededFor: "create" }),
    toolPermissionContext: { ...e.toolPermissionContext, mode: o ?? e.toolPermissionContext.mode },
  };
}
function ZXa(e, o, n, s) {
  let r = new y(o, n.signal, s);
  Tqe.of(e).current = r;
  let d = Ut(() => {
    n.abort();
    let u = As(xat());
    if (u !== "")
      Os(`
Your message was not sent:
${u}
`);
  });
  return (r.ended.then(d), r);
}
import { realpath as b } from "fs/promises";
async function eJa(e) {
  try {
    let o = await hXo();
    if (!o) {
      t("Not in a GitHub repository, skipping path mapping update");
      return;
    }
    let n = ke(),
      r = lo(n) ?? n,
      d;
    try {
      d = cn(await b(r));
    } catch {
      d = r;
    }
    let u = o.toLowerCase(),
      f = _e().githubRepoPaths?.[u] ?? [];
    if (f[0] === d) {
      t(`Path ${d} already tracked for repo ${u}`);
      return;
    }
    let S = f.filter((g) => g !== d),
      C = [d, ...S];
    await Ve((g) => ({ ...g, githubRepoPaths: { ...g.githubRepoPaths, [u]: C } }), e),
      t(`Added ${d} to tracked paths for repo ${u}`);
  } catch (o) {
    t(`Error updating repo path mapping: ${o}`);
  }
}
function kar(e) {
  let o = _e(),
    n = e.toLowerCase();
  return o.githubRepoPaths?.[n] ?? [];
}
function cSi() {
  return X("bot_protected_tengu_prancy_wand", { safe: !0 });
}
async function Ear(e, o) {
  let n = cSi(),
    s = await Promise.all(
      e.map(async (r) => {
        if (o !== void 0 && Kvn(r, o) !== null) return !1;
        let d = n ? (await Zss(r)).physical : void 0;
        if (d === void 0) return Tp(r);
        return typeof d === "string" && mbn(pPd(d), r);
      }),
    );
  return e.filter((r, d) => s[d]);
}
async function uSi(e, o) {
  try {
    let n = await H$e(e);
    if (!n) return !1;
    let s = ect(n);
    if (!s) return !1;
    return s.toLowerCase() === o.toLowerCase();
  } catch {
    return !1;
  }
}
function fSi(e, o, n) {
  let s = _e(),
    r = e.toLowerCase(),
    d = s.githubRepoPaths?.[r] ?? [],
    u = d.filter((f) => f !== o);
  if (u.length === d.length) return;
  let h = { ...s.githubRepoPaths };
  if (u.length === 0) delete h[r];
  else h[r] = u;
  Ve((f) => ({ ...f, githubRepoPaths: h }), n), t(`Removed ${o} from tracked paths for repo ${r}`);
}
export { qBn, Tqe, eG, QXa, ZXa, eJa, kar, cSi, Ear, uSi, fSi };
