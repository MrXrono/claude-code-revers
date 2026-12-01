// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ekr } from "/$bunfs/root/chunk-2k3jv5z2.js";
import { Js } from "/$bunfs/root/chunk-jcvt2azr.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var n = [
  { kind: "ios_app", found: (t) => t.has_ios_app_project },
  { kind: "android_app", found: (t) => t.has_android_app_project },
];
class s {
  #t = 0;
  #o = 0;
  #e = new Map();
  get started() {
    return this.#t > 0;
  }
  start() {
    this.#t++, this.#r(!1);
  }
  conversationReset() {
    if (this.started) this.#t++, this.#r(!1);
  }
  directoryChanged() {
    if (!this.started) {
      this.start();
      return;
    }
    this.#r(!1);
  }
  turnStarting() {
    let t = this.#t;
    if (!this.started || this.#o === t) return;
    if (((this.#o = t), n.some(({ kind: e }) => this.#e.get(e) !== t))) this.#r(!0);
  }
  #r(t) {
    let e = this.#t;
    Ekr({ fresh: t }).then((r) => {
      if (e !== this.#t || r === null) return;
      if (r.has_ios_app_project === null && this.#e.get("ios_app") !== e)
        a("dev_intent_detect", "project_unreadable", {
          kind: w("ios_app"),
          trigger: w("project_scan"),
        });
      for (let { kind: o, found: d } of n)
        if (d(r) === !0 && this.#e.get(o) !== e) this.#e.set(o, e), this.#n(o);
    });
  }
  #n(t) {
    try {
      Js({ type: "system", subtype: "dev_intent", kind: t, trigger: "project_scan" }),
        c("dev_intent_detect", { kind: p(t), trigger: w("project_scan") });
    } catch (e) {
      i(Ze(H(e), "project dev intent send failed")),
        m("dev_intent_detect", "project_send_threw", { kind: p(t), trigger: w("project_scan") });
    }
  }
}
var Vhn = new W(() => new s());
export { Vhn };
