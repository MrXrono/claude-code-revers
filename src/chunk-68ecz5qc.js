// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Wz } from "/$bunfs/root/chunk-16659z4r.js";
import { bo } from "/$bunfs/root/chunk-146dcaqz.js";
import { pNe } from "/$bunfs/root/chunk-2h34ry6c.js";
import { UVr, c3s } from "/$bunfs/root/chunk-vdhp21md.js";
import { QSe } from "/$bunfs/root/chunk-kdvb1vd0.js";
import { B_ } from "/$bunfs/root/chunk-2y4qz8jq.js";
import { K9 } from "/$bunfs/root/chunk-mdyb8egw.js";
var x =
    "Nothing was published or removed: this publish touches files whose published content is not what you last saw",
  O = "Changed since you last saw them:",
  R = "Already published, and not read as published or listed by you in this session:",
  V = "Already published, and not shown to you:";
function Qbl(e) {
  if (
    !e.startsWith(
      "Nothing was published or removed: this publish touches files whose published content is not what you last saw",
    )
  )
    return;
  let i = e.indexOf(`
Changed since you last saw them:`),
    n = e.indexOf(`
Already published, and not read as published or listed by you in this session:`),
    r = e.indexOf(`
Already published, and not shown to you:`),
    o = k(e, i, [n, r]),
    d = k(e, n, [r]),
    l = k(e, r, []),
    u = (m) => [...m.matchAll(/^- ("(?:[^"\\]|\\.)*")/gm)].map((v) => v[1]),
    f = (m) => Number(/^- (?:and )?(\d+) (?:more|paths?, not named here):/m.exec(m)?.[1] ?? 0),
    h = u(o),
    p = u(d),
    g = h.length + f(o),
    b = p.length + f(d),
    w = u(l),
    _ = [...o.matchAll(/^- "(?:[^"\\]|\\.)*": [^\n]*it has since been removed/gm)].length;
  if (w.length > 0) {
    if (g > 0 || b > 0)
      return "Not published: some files on the artifact changed or haven't been read by Claude, and others Claude can't see. Claude needs to read the ones it can, and won't replace the others unless you ask.";
    return w.length === 1
      ? `Not published: ${w[0]} is already on the artifact and Claude can't see it. Claude won't replace or remove it unless you ask.`
      : `Not published: ${w.length} files are already on the artifact and Claude can't see them. Claude won't replace or remove them unless you ask.`;
  }
  if (g > 0 && b > 0)
    return "Not published: some files on the artifact changed since Claude last saw them, and others Claude has not read yet. Claude needs to read the latest versions before publishing again.";
  if (g === 1)
    return _ === 1
      ? `Not published: ${h[0]} was removed from the artifact since Claude last saw it. Publishing again creates it afresh.`
      : `Not published: ${h[0]} changed on the artifact since Claude last saw it. Claude needs to read the latest version before publishing again.`;
  if (g > 1)
    return `Not published: ${g} files changed on the artifact since Claude last saw them. Claude needs to read the latest versions before publishing again.`;
  if (b === 1)
    return `Not published: ${p[0]} is already on the artifact and Claude has not read it. Claude needs to read it before replacing or removing it.`;
  return `Not published: ${b} files are already on the artifact and Claude has not read them. Claude needs to read them before replacing or removing them.`;
}
function k(e, i, n) {
  return i === -1 ? "" : e.slice(i, n.filter((r) => r > i).sort((r, o) => r - o)[0]);
}
var S = 20,
  DBi = 32000;
function SVn() {
  return s.CLAUDE_CODE_ARTIFACT_PATH_PIN ?? !0;
}
function LBi() {
  return SVn() && !Wz();
}
function qpe() {
  return le().frozenPathPin ?? SVn();
}
function H() {
  return le().frozenPathPinAck ?? LBi();
}
function C(e) {
  let { pathPins: i } = le(),
    n = i.get(e);
  if (n === void 0) (n = new Map()), i.set(e, n);
  return n;
}
function Ret() {
  return ++le().pathPinSeq;
}
function A(e, i, n, r) {
  let o = e.get(i);
  if (o !== void 0 && o.seq > r) return;
  e.set(i, { ...n, seq: r });
}
function HBi(e, i, n, r, o = Ret()) {
  if (!qpe()) return;
  A(C(e), i, { sha256: n, ver: r, via: "read" }, o);
}
function NBi(e, i, n, r, o = Ret()) {
  if (!qpe()) return;
  A(C(e), i, { sha256: n, ver: r, via: "list" }, o);
}
function FBi(e, i, n = Ret()) {
  if (!qpe()) return;
  let r = le().pathPins.get(e),
    o = r?.get(i);
  if (r !== void 0 && o !== void 0 && o.seq < n) r.delete(i);
}
function Zbl(e, i, n, r = Ret()) {
  if (!qpe()) return;
  let o = C(e);
  for (let d of n) {
    let l = o.get(d.path);
    if (l === void 0 || (l.via === "list" && l.sha256 !== null))
      A(o, d.path, { sha256: d.sha256, ver: i, via: "list" }, r);
  }
  D(o, i, r, n, !1);
}
function D(e, i, n, r, o) {
  let d = new Map(r.map((l) => [l.path, l]));
  for (let [l, u] of e) {
    let f = d.get(l);
    if (u.seq > n || (f === void 0 && !o)) continue;
    let h = f?.sha256 ?? null;
    if (f?.live === !0 || h === u.sha256) {
      if (u.behind !== void 0) e.set(l, { sha256: u.sha256, ver: u.ver, via: u.via, seq: u.seq });
    } else e.set(l, { ...u, behind: { sha256: h, sizeBytes: f?.sizeBytes, ver: i } });
  }
}
function ekl(e, i, n) {
  if (!qpe()) return;
  let r = C(e),
    o = Ret();
  for (let d of n.written)
    if (d.sha256 === void 0) r.delete(d.path);
    else A(r, d.path, { sha256: d.sha256, ver: i, via: "publish" }, o);
  for (let d of n.removed) A(r, d, { sha256: null, ver: i, via: "publish" }, o);
}
function tkl(e) {
  if (!qpe()) return !1;
  let i = le().pathPins.get(e);
  if (i === void 0) return !1;
  for (let n of i.values()) if (n.via !== "list") return !0;
  return !1;
}
function nkl(e) {
  if (e === void 0) return {};
  let i = e.written.flatMap((n) =>
    n.sha256 === void 0 ? [] : [{ path: n.path, sha256: n.sha256 }],
  );
  return {
    ...(i.length > 0 && { files_written: i }),
    ...(e.removed.length > 0 && { files_removed: [...e.removed] }),
  };
}
function $Bi(e, i, n, r) {
  if (!qpe()) return;
  let o = C(e);
  for (let d of n) A(o, d, { sha256: null, ver: i, via: "list" }, r);
}
function okl(e, i, n, r) {
  if (!qpe() || n.length === 0) return;
  D(C(e), i, r, n, !1);
}
function E(e, i, n) {
  let r = n.filter((d) => d.liveSha256 === null).map((d) => d.path);
  if (r.length === 0) return;
  let o = Ret();
  return () => $Bi(e, i, r, o);
}
function N(e) {
  let i = e.filter((n) => n.kind === "changed");
  return [...i.filter((n) => n.liveSha256 === null), ...i.filter((n) => n.liveSha256 !== null)];
}
function L(e) {
  let i = [],
    n = [
      ...e.writes.map((r) => ({ ...r, operation: "write" })),
      ...e.removes.map((r) => ({ path: r, operation: "remove", sha256: void 0 })),
    ];
  for (let { path: r, operation: o, sha256: d } of n) {
    if (e.liveDocs?.has(r)) continue;
    let l = e.pins?.get(r),
      u = e.live.get(r) ?? null;
    if (l === void 0) {
      if (u === null || e.acknowledged.has(r)) continue;
      if (o === "write" && d === u) continue;
      i.push({ kind: "unread", path: r, operation: o });
      continue;
    }
    if (l.sha256 === u) continue;
    if (o === "write" && d !== void 0 && d === u) continue;
    if (o === "remove" && u === null) continue;
    i.push({
      kind: "changed",
      path: r,
      operation: o,
      readSha256: l.sha256,
      readVer: l.ver,
      readVia: l.via,
      liveSha256: u,
    });
  }
  return i;
}
function z(e, i) {
  return y(e.core ? pNe(i) : i);
}
function M(e) {
  return e.core ? 'action "read" with its `path`' : 'action "read_file"';
}
function F(e, i) {
  let n = i.files.get(e);
  if (n === void 0)
    return "  now: deleted; publishing this path again creates it afresh, so do that only if the user wants it back";
  let r = n.sizeBytes === void 0 ? "" : `, ${n.sizeBytes} ${P(n.sizeBytes, "byte")}`;
  return `  now: sha256 ${n.sha256}${r}; read it with ${z(i, { action: "read_file", url: i.url, path: e })}`;
}
function B(e, i, n) {
  let r =
      e.readSha256 !== null
        ? `you last saw it at version ${e.readVer}`
        : e.readVia === "publish"
          ? `you removed it at version ${e.readVer}`
          : `it was gone when you last checked (version ${e.readVer})`,
    o =
      e.liveSha256 === null
        ? `it has since been removed (version ${i})`
        : e.readSha256 === null
          ? `someone has since published a file there (version ${i})`
          : `someone has since replaced it (version ${i})`;
  return `- ${y(e.path)}: ${r}; ${o}
${F(e.path, n)}`;
}
function I(e, i, n) {
  if (e.length <= i)
    return e.join(`
`);
  let r = `- ${i > 0 ? `and ${e.length - i} more` : `${e.length} ${P(e.length, "path")}, not named here`}: ${z(n, { action: "list_files", url: n.url })} lists every file with its size`;
  return i > 0
    ? `${e.slice(0, i).join(`
`)}
${r}`
    : r;
}
function T(e, i, n, r = []) {
  let o = N(e),
    d = e.filter((f) => f.kind === "unread"),
    l = [
      o.length > 0
        ? `${x}, and sending your copy would replace a newer edit.`
        : `${x}, and sending your copy could discard content you have not read.`,
    ],
    u = Math.min(o.length, S);
  if (o.length > 0) {
    let f = o.some((h) => h.liveSha256 === null);
    l.push(`${O}
${I(
  o.map((h) => B(h, i, n)),
  u,
  n,
)}
Read each one${f ? " that still exists" : ""} again (${M(n)}), re-apply your change to what it holds now, and publish again${f ? "; a deleted one needs no read" : ""}. Never resend your earlier copy.${n.forced ? " `force` does not override this." : ""}${n.remembered ? ' The live file list could not be read for this publish, so each "now" line and its version are from an earlier listing or publish result in this session; the reads will show what is there now.' : ""}`);
  }
  if (d.length > 0)
    l.push(`${R}
${I(
  d.map(
    (f) => `- ${y(f.path)}
${F(f.path, n)}`,
  ),
  S - u,
  n,
)}
Read each one first (${M(n)}) and build on it.${n.ackOffered === !1 ? " Do so even when the user wants the file replaced outright." : " Only when the user asked for the file to be replaced without looking, name it in `overwrite_unread`."}`);
  if (r.length > 0)
    l.push(`${V}
${r
  .map((f) => `- ${y(f)}`)
  .join(`
`)}
${c3s(r.length, n.ackOffered !== !1)}`);
  return l.join(`

`);
}
async function rkl(e) {
  if (e.writes.length === 0 && e.removes.length === 0) return { kind: "pass", liveVer: void 0 };
  let i = Ret(),
    n = await QSe(e.target, e.signal, e.credentials);
  if (n.kind === "error") {
    if (
      (t(`[artifact] path pins: no listing (${n.reason}) slug=${e.target.slug}`),
      n.reason === "single_page")
    )
      return { kind: "pass", liveVer: void 0 };
    let h = le().pathPins.get(e.target.slug),
      p = new Set(),
      g = new Map(),
      b = new Map(),
      w = "";
    for (let m of [...e.writes.map((v) => v.path), ...e.removes]) {
      let v = h?.get(m)?.behind;
      if (v === void 0) continue;
      if ((p.add(m), v.sha256 !== null))
        g.set(m, v.sha256),
          b.set(m, { sha256: v.sha256, ...(v.sizeBytes !== void 0 && { sizeBytes: v.sizeBytes }) });
      if (w === "" || (K9(v.ver, w) ?? 1) > 0) w = v.ver;
    }
    let _ = L({
      pins: h,
      live: g,
      writes: e.writes.filter((m) => p.has(m.path)),
      removes: e.removes.filter((m) => p.has(m)),
      acknowledged: new Set(e.acknowledged),
    });
    if (
      (a(
        "artifact_path_pin",
        _.length === 0 ? `skipped_${n.reason}` : `refused_without_listing_${n.reason}`,
      ),
      _.length === 0)
    )
      return { kind: "pass", liveVer: void 0 };
    return {
      kind: "refuse",
      reasonCode: "path_pin_changed",
      message: T(_, w, {
        url: e.url ?? bo(e.target),
        files: b,
        core: B_(),
        forced: e.force === !0,
        ackOffered: H(),
        remembered: !0,
      }),
      onCommitted: E(e.target.slug, w, N(_).slice(0, S)),
    };
  }
  let r = le().pathPins.get(e.target.slug);
  if (r !== void 0) D(r, n.ver, i, n.files, !n.narrowed);
  let o = new Map(n.files.map((h) => [h.path, h.sha256])),
    d = new Set(n.files.filter((h) => h.live).map((h) => h.path)),
    l = new Set(e.acknowledged),
    u = L({ pins: r, live: o, liveDocs: d, writes: e.writes, removes: e.removes, acknowledged: l }),
    f = 0;
  for (let h of e.writes) {
    let p = r?.get(h.path);
    if (
      p?.via === "list" &&
      p.sha256 !== null &&
      p.sha256 === o.get(h.path) &&
      h.sha256 !== void 0 &&
      h.sha256 !== p.sha256 &&
      !d.has(h.path) &&
      !e.acknowledged.includes(h.path)
    )
      f++;
  }
  if (u.length === 0 && f > 0)
    a(
      "artifact_path_pin",
      `passed_on_list_pin${n.cowritten ? "_cowritten" : n.foreign ? "_foreign" : ""}`,
      { checked: e.writes.length + e.removes.length, count: f },
    );
  else c("artifact_path_pin", { checked: e.writes.length + e.removes.length, refused: u.length });
  if (u.length === 0) {
    let h = n.publishPreconditions === !0 ? U(o, d, e.writes, e.removes, l) : void 0,
      p = e.writes
        .filter((g) => g.sha256 !== void 0 && !d.has(g.path) && o.get(g.path) === g.sha256)
        .map((g) => g.path);
    return {
      kind: "pass",
      liveVer: n.ver,
      ...(p.length > 0 && { unchanged: p }),
      ...(!n.narrowed && {
        liveOwnPaths: n.files.map((g) => g.path).filter((g) => n.typePaths?.includes(g) !== !0),
      }),
      ...(n.title !== void 0 && { liveTitle: n.title }),
      ...(n.favicon !== void 0 && { liveFavicon: n.favicon }),
      ...(h !== void 0 && { preconditions: h }),
    };
  }
  return {
    kind: "refuse",
    reasonCode: u.some((h) => h.kind === "changed") ? "path_pin_changed" : "path_pin_unread",
    message: T(u, n.ver, {
      url: e.url ?? bo(e.target),
      files: new Map(n.files.map((h) => [h.path, { sha256: h.sha256, sizeBytes: h.sizeBytes }])),
      core: B_(),
      forced: e.force === !0,
      ackOffered: H(),
    }),
    onCommitted: E(e.target.slug, n.ver, N(u).slice(0, S)),
  };
}
function U(e, i, n, r, o) {
  let d = new Map();
  for (let { path: l } of n) {
    if (i.has(l)) return;
    let u = e.get(l);
    if (u === void 0 && o.has(l)) {
      d.set(l, UVr);
      continue;
    }
    d.set(l, u ?? null);
  }
  for (let l of r) {
    let u = e.get(l);
    if (u === void 0 || i.has(l)) return;
    d.set(l, u);
  }
  return d;
}
function skl(e) {
  let i = le().pathPins.get(e.target.slug),
    n = e.paths.map((o) => {
      let d = i?.get(o.path),
        l = e.removes.includes(o.path) ? "remove" : "write";
      return d !== void 0 && d.sha256 === o.expected
        ? {
            kind: "changed",
            path: o.path,
            operation: l,
            readSha256: o.expected,
            readVer: d.ver,
            readVia: d.via,
            liveSha256: o.actual,
          }
        : { kind: "unread", path: o.path, operation: l };
    }),
    r = new Map();
  for (let o of e.paths) if (o.actual !== null) r.set(o.path, { sha256: o.actual });
  return {
    message: T(
      n,
      e.liveVer,
      { url: e.url ?? bo(e.target), files: r, core: B_(), ackOffered: H() },
      e.notShown,
    ),
    onCommitted: E(e.target.slug, e.liveVer, N(n).slice(0, S)),
  };
}
export { Qbl, DBi, SVn, LBi, qpe, Ret, HBi, NBi, FBi, Zbl, ekl, tkl, nkl, $Bi, okl, rkl, skl };
