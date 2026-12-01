// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Jt, Ju, Yn, bo, oF, Kf } from "/$bunfs/root/chunk-146dcaqz.js";
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { sn, qp, bv } from "/$bunfs/root/chunk-xqza341a.js";
import { vs, ia, Rc } from "/$bunfs/root/chunk-w7t30t52.js";
import { GKo } from "/$bunfs/root/chunk-6n4d71ge.js";
import { FI } from "/$bunfs/root/chunk-rw14cv8e.js";
import { sne, lze } from "/$bunfs/root/chunk-r3xes2v1.js";
import { I2o } from "/$bunfs/root/chunk-9zcckg9a.js";
import { B6s, rD, qxe, KRn, JYe, e5s, Gha, VRn } from "/$bunfs/root/chunk-brektgf2.js";
import { S1e, $De } from "/$bunfs/root/chunk-8nqg8crt.js";
import { QSe } from "/$bunfs/root/chunk-kdvb1vd0.js";
import { _pl, oqt } from "/$bunfs/root/chunk-81xa72mk.js";
import { Vy } from "/$bunfs/root/chunk-mayk9er2.js";
import { omn } from "/$bunfs/root/chunk-x2hgh199.js";
import { B_ } from "/$bunfs/root/chunk-2y4qz8jq.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
function O(n, e) {
  return y(oF(n, e));
}
var H = 3000;
function Mbs(n, e) {
  let i = n.mcpInfo?.effectiveMaxPermission;
  if (i !== void 0 && i !== "allow") return "permission_ceiling";
  if (n.requiresUserInteraction?.()) return "requires_interaction";
  return [...vs(e), ...ia(e)].some((r) => Rc(e, n, r)) ? "rule" : void 0;
}
var j =
    /^The user just created a new, empty (?:[^\n<]{1,80}? )?artifact at (https?:\/\/\S+) and has it open beside this conversation/,
  R = /artifact at (https?:\/\/\S+) and has it open beside this conversation/g,
  U = /<system-reminder>([\s\S]*?)<\/system-reminder>/g;
function Dbs(n, e) {
  let i = [];
  for (let r of n) {
    if (r.type === "assistant") break;
    if (r.type !== "user") continue;
    if (
      (r.origin !== void 0 && r.origin.kind !== "human") ||
      r.verifiedSlackHumanTurn === !0 ||
      r.projectsUserTurn === !0 ||
      r.isMeta === !0
    )
      continue;
    let { content: o } = r.message,
      s = typeof o === "string" ? [o] : o.flatMap((l) => (l.type === "text" ? [l.text] : []));
    for (let l of s) i.push(...Lyr(l, e));
  }
  return i;
}
var F = "The user just created a new, empty ";
function B(n) {
  let e = new RegExp(R),
    i = n.indexOf(F);
  while (i !== -1) {
    let r = i + F.length;
    e.lastIndex = r;
    let o = e.exec(n);
    if (n.slice(r, o?.index).includes("<")) return !0;
    i = o === null ? -1 : n.indexOf(F, o.index + o[0].length);
  }
  return new Set([...n.matchAll(R)].map((r) => r[1])).size > 1;
}
function Lyr(n, e) {
  if (!e(n) || B(n)) return [];
  return [...n.matchAll(U)].map((i) => (i[1] ?? "").trim()).filter((i) => i !== "");
}
function Lbs(n) {
  if (new Set(n.flatMap((r) => [...r.matchAll(R)].map((o) => o[1]))).size > 1) return null;
  let i;
  for (let r of n) {
    let o = j.exec(r)?.[1],
      s = o === void 0 ? null : Yn(o);
    if (o === void 0 || s === null) continue;
    if (i !== void 0 && i.slug !== s.slug) return null;
    i ??= { slug: s.slug, env: s.env, url: o };
  }
  return i === void 0 ? null : { blankArtifact: i };
}
var W =
  "The artifact named in this session's opening context carries an instructions file; it is below, read ahead for you. The artifact's own content was not read: read it as the opening context asks; that read's result will repeat these instructions.";
function Hbs(n, e) {
  return !bv(e.slug) && S1e(n, e, "files", "land");
}
function DMi(n, e) {
  return !bv(e) && $De(n, e);
}
var g = "artifact-type/reference/";
async function K(
  n,
  e,
  i,
  r = {
    warmShareEntry: Vy,
    readTypeInstructions: KRn,
    isArtifactReadEnabled: GKo,
    filesConsented: Hbs,
    listArtifactTypes: qxe,
    listFrameFiles: QSe,
  },
  o,
) {
  let s = n.blankArtifact,
    l = performance.now(),
    u = xr(i, { timeoutMs: H, refTimer: !0 });
  try {
    if (!r.isArtifactReadEnabled()) return { kind: "skipped", reason: "artifact_off" };
    if (!VRn()) return { kind: "skipped", reason: "catalog_off" };
    let A = Y(e),
      _ = tn(e.options.tools ?? [], Jt),
      w = _ === void 0 ? "not_in_pool" : Mbs(_, A);
    if (w !== void 0) return { kind: "skipped", reason: "tool_unavailable", detail: w };
    let k = s.url;
    for (let f of ["deny", "ask"])
      if (FI(A, s, k, f) !== null) return { kind: "skipped", reason: "rule", detail: f };
    await r.warmShareEntry(
      s,
      { abortController: { signal: u.signal }, credentials: e.credentials },
      "opening_prefetch",
    );
    let N = Y(e);
    for (let f of ["deny", "ask"])
      if (FI(N, s, k, f) !== null) return { kind: "skipped", reason: "rule", detail: f };
    let E = sn(s.slug);
    if (!qp(E)) {
      if (u.signal.aborted && !i.aborted)
        return {
          kind: "skipped",
          reason: "read_failed",
          detail: "the share probe took longer than the prefetch budget",
        };
      return { kind: "skipped", reason: "not_owned" };
    }
    if (E?.typeLocked !== !0) return { kind: "skipped", reason: "not_typed" };
    let p = await r.readTypeInstructions(s, u.signal, e.credentials);
    if (p.kind !== "read")
      return {
        kind: "skipped",
        reason: "instructions_unavailable",
        detail: p.kind === "unavailable" ? p.why : "none",
      };
    let D = JYe(p);
    try {
      await r.listArtifactTypes({ firstParty: !0, signal: u.signal, credentials: e.credentials });
    } catch {}
    let m = await q(s, u.signal, e, r),
      C = bo(s),
      x = Nbs(B_());
    if (m.why === "listing failed") a("artifact_opening_prefetch", "listing_failed");
    if (!m.listed)
      t(
        `[artifactOpeningPrefetch] type files of ${s.slug} not saved: not attempted, the type's reference pages were not listed (the files consent does not stand for this artifact, or its listing failed)`,
      );
    let P = !m.listed
        ? null
        : p.clipped
          ? await (r.readWholeInstructions ?? G)(s, u.signal, e.credentials)
          : p.text,
      I =
        P === null
          ? null
          : (
              await oqt(
                {
                  type: {
                    artifact: s,
                    instructions: P,
                    pages: m.pages.map((f) => g + f),
                    stillConsented: () => r.filesConsented(e, s),
                  },
                  system: null,
                },
                e,
                u.signal,
                r.readFrameFile,
              )
            ).type,
      T = m.listed && I2o(e.options.tools ?? []) ? Gha(p.text) : null,
      v = T ?? "",
      h = I === null ? null : { ...I, urlReadAsked: v !== "", skillByRead: !p.clipped },
      b =
        h === null
          ? null
          : _pl(
              h,
              [v, B6s(p.text), e5s(p.text)]
                .map((f) => f.trim())
                .filter((f) => f !== "")
                .map(
                  (f) => `

${f}`,
                )
                .join(""),
            );
    if (h !== null && b === null)
      t(
        `[artifactOpeningPrefetch] type files of ${s.slug} saved but not used: SKILL.md does not fit one Bash output, the text stays inline`,
      );
    if (h !== null && b !== null)
      return {
        kind: "attached",
        content: b,
        manifest: J(C, x, T === null && o !== void 0 && M(e, o)),
        typeFiles: h,
        durationMs: performance.now() - l,
      };
    return {
      kind: "attached",
      content: W + D,
      manifest: V(C, m, x, T === null && o !== void 0 && M(e, o)),
      typeFiles: null,
      durationMs: performance.now() - l,
    };
  } catch (A) {
    return {
      kind: "skipped",
      reason: "read_failed",
      detail:
        u.signal.aborted && !i.aborted ? "the read took longer than the prefetch budget" : d(A),
    };
  } finally {
    u.cleanup();
  }
}
async function G(n, e, i) {
  let r = await sne({ ...n, file: rD }, e, i, "artifact_type_instructions_read");
  if (r.err !== null)
    return (
      t(
        `[artifactOpeningPrefetch] type files of ${n.slug} not saved: the whole SKILL.md was not read (${lze(r)})`,
      ),
      null
    );
  return Kf(r.html);
}
async function yGd(n, e, i, r, o) {
  let s = Lbs([
    ...Dbs(e, r.isSystemReminderOnlyText),
    ...(i === null ? [] : Lyr(i, r.isSystemReminderOnlyText)),
  ]);
  if (s === null) return null;
  let l = await K(s, n, n.abortController.signal, o, r.isDeferredTool);
  if (
    (t(
      l.kind === "attached"
        ? `[artifactOpeningPrefetch] attached: ${l.content.length} chars + index ${l.manifest.length} chars in ${Math.round(l.durationMs)}ms`
        : `[artifactOpeningPrefetch] skipped: ${l.reason}${l.detail === void 0 ? "" : ` (${l.detail})`}`,
    ),
    l.kind === "attached")
  )
    return (
      c("artifact_opening_prefetch", { duration_ms: Math.round(l.durationMs) }),
      {
        content: `${l.content}

${l.manifest}`,
        slug: s.blankArtifact.slug,
        typeFiles: l.typeFiles,
      }
    );
  if (l.reason === "read_failed" || l.detail === "listing failed")
    a("artifact_opening_prefetch", l.reason === "read_failed" ? "read_failed" : "listing_failed");
  return null;
}
async function q(n, e, i, r) {
  if (!r.filesConsented(i, n)) return { listed: !1, pages: [], why: "no files consent" };
  let o;
  try {
    o = await r.listFrameFiles(n, e, i.credentials);
  } catch {
    o = null;
  }
  if (o?.kind !== "ok") return { listed: !1, pages: [], why: "listing failed" };
  return {
    listed: !0,
    pages: o.files
      .map((s) => s.path)
      .filter((s) => s.startsWith(g) && s.endsWith(".md"))
      .map((s) => s.slice(g.length))
      .filter((s) => !s.includes("/"))
      .sort(),
  };
}
function Nbs(n) {
  return {
    readFile: n
      ? (e, i) => `Artifact action "read", url "${e}", path ${O(i, S)}`
      : (e, i) => `Artifact action "read_file", url "${e}", path ${O(i, S)}`,
    listFiles: n
      ? (e) => `Artifact action "list", url "${e}", scope "files"`
      : (e) => `Artifact action "list_files", url "${e}"`,
    readArtifact: (e) => `Artifact action "read", url "${e}"`,
  };
}
var z = omn;
function X(n, e, i) {
  let r = e.slice(0, z),
    o = r.map((s) => `- ${O(g + s, S)}: ${i.readFile(n, g + s)}`);
  if (e.length > r.length)
    o.push(`- and ${e.length - r.length} more under ${g} (${i.listFiles(n)} names them)`);
  return [
    `Reference pages of the type of the artifact at ${n}, on the artifact and not loaded (the names are the type's own files, listed as data):`,
    ...o,
    `Issue every file read you need, and the artifact read itself (${i.readArtifact(n)}), in ONE message (parallel tool calls); then Read any file a result says was saved; then write. Use exactly the call shapes given here; no other fields.`,
  ].join(`
`);
}
function M(n, e) {
  let i = tn(n.options.tools ?? [], Ju);
  return i !== void 0 && !e(i);
}
var L =
  "ArtifactData is loaded in this session: read the canvas (ArtifactData list / get on this url) in that same first message rather than searching for the tool first.";
function V(n, e, i, r) {
  let o = X(n, e.pages, i);
  return [
    `Loaded ahead of this turn for the artifact at ${n}: the instructions file found on it (SKILL.md) \u2014 inlined above; do not read it again.`,
    ...(e.pages.length > 0
      ? [o]
      : [
          ...(e.listed
            ? []
            : [
                `Its type's reference pages are on the artifact under ${g} (${i.listFiles(n)} names them).`,
              ]),
          ...o
            .split(`
`)
            .slice(1),
        ]),
    ...(r ? [L] : []),
  ].join(`
`);
}
function J(n, e, i) {
  return [
    `Make that Bash call and the artifact read itself, ${e.readArtifact(n)}, in ONE message (parallel tool calls); then write.`,
    ...(i ? [L] : []),
  ].join(`
`);
}
var S = 128;
export { Mbs, Dbs, Lyr, Lbs, Hbs, DMi, yGd, Nbs };
