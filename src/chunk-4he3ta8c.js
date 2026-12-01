// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { AsyncLocalStorage as s } from "async_hooks";
class FJs {
  #e = !1;
  #s = !1;
  #r = !1;
  #a = !1;
  #i = !1;
  #d = !1;
  #u = !1;
  #l = !1;
  #g = !1;
  #b = !1;
  #c = !1;
  #n;
  #h = !1;
  #p = !1;
  #f;
  #m = () => !0;
  #k = 0;
  #v = !1;
  #t;
  #o;
  get backgroundTasksDisabled() {
    return this.#e;
  }
  get backgroundAgentLaunchDisabled() {
    return this.#s;
  }
  get remoteAgentIsolationDisabled() {
    return this.#r;
  }
  get unsandboxedCommandsDisabled() {
    return this.#a;
  }
  get backgroundDeadlineDisabled() {
    return this.#i;
  }
  get backgroundCompletionNoticeDisabled() {
    return this.#d;
  }
  get messagingBeyondOwnAgentsDisabled() {
    return this.#u;
  }
  get forkSubagentDisabled() {
    return this.#l;
  }
  get viewImagesDisabled() {
    return this.#g;
  }
  get personOnlyStepsDisabled() {
    return this.#b;
  }
  get gitWorktreeWithoutTrustDisabled() {
    return this.#c;
  }
  get backgroundLaunchRule() {
    return this.#n;
  }
  get backgroundLaunchByDefault() {
    return this.#h;
  }
  get foregroundAgentMovesAdmitted() {
    return this.#v;
  }
  get subagentSends() {
    return this.#o;
  }
  get stoppedByPerson() {
    return this.#t;
  }
  get backgroundShellsKeptElsewhere() {
    return this.#p;
  }
  get mcpServerMovedForMessages() {
    return this.#f;
  }
  isMovedCallResultAwaited(...e) {
    return this.#m(...e);
  }
  get backgroundWaitAfterReplyMinutes() {
    return this.#k;
  }
  setBackgroundWaitAfterReplyMinutes(e) {
    this.#k = e;
  }
  disableBackgroundTasks() {
    this.#e = !0;
  }
  setBackgroundShellsKeptElsewhere(e) {
    this.#p = e;
  }
  setMcpServerMovedForMessages(e, n) {
    (this.#f = e), (this.#m = n);
  }
  disableBackgroundAgentLaunch() {
    this.#s = !0;
  }
  disableRemoteAgentIsolation() {
    this.#r = !0;
  }
  installBackgroundLaunchRule(e) {
    if (!this.#e) throw Error("A background launch rule needs background tasks disabled first");
    if (typeof e.parameterDescription !== "string")
      throw Error("A background launch rule needs parameterDescription to be a string");
    if (this.#n !== void 0) throw Error("A background launch rule is already installed");
    let n = e.admitsMoves === !0;
    if (n && typeof e.admitMove !== "function")
      throw Error("A background launch rule that admits moves needs admitMove to be a function");
    let o = e.launchesByDefault === !0;
    (this.#n = e), (this.#h = o), (this.#v = n);
  }
  disableBackgroundDeadline() {
    this.#i = !0;
  }
  disableBackgroundCompletionNotice() {
    this.#d = !0;
  }
  disableUnsandboxedCommands() {
    this.#a = !0;
  }
  disableMessagingBeyondOwnAgents() {
    this.#u = !0;
  }
  disableForkSubagent() {
    this.#l = !0;
  }
  disableViewImages() {
    this.#g = !0;
  }
  disablePersonOnlySteps() {
    this.#b = !0;
  }
  disableGitWorktreeWithoutTrust() {
    this.#c = !0;
  }
  installStoppedByPerson(e) {
    if (this.#t !== void 0) throw Error("A stoppedByPerson question is already installed");
    this.#t = e;
  }
  installSubagentSends(e) {
    if (this.#o !== void 0) throw Error("SubagentSends is already installed");
    this.#o = e;
  }
}
var r = new W(() => new FJs());
function If() {
  return t.getStore() ?? r.of(F().host);
}
var t = new s();
function Pfd(e, n) {
  return t.run(e, n);
}
export { FJs, If, Pfd };
