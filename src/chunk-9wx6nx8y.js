// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { zr } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, ts, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { TMe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { P, ne, Co, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Au, zdi, JQo, d_e, dAt, KEe, DCd, uR, ie, Lfo } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gl } from "/$bunfs/root/chunk-mn7esqyv.js";
import { D1, FM } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { mc } from "/$bunfs/root/chunk-v8tvdgmb.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { $er, UD } from "/$bunfs/root/chunk-fec5znh0.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { pan } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { qve } from "/$bunfs/root/chunk-amve48s7.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { T0n } from "/$bunfs/root/chunk-xs6bnakv.js";
import { zo, Ot, rEt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { MXe } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Mn, l1t, Fr } from "/$bunfs/root/chunk-1fvrae1a.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { et, g, n, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Rze } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { ic } from "/$bunfs/root/chunk-e94tej22.js";
import { hs, qPe } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { hKo, _Ne, Xnd } from "/$bunfs/root/chunk-a3zzgn1p.js";
import { Va } from "/$bunfs/root/chunk-s85074e6.js";
import { tme, yMt, mqi, N6n, tMo, gqi, lN } from "/$bunfs/root/chunk-80fdvzwc.js";
import { P8n, qLr, LO } from "/$bunfs/root/chunk-a52n9wh5.js";
import { a9 } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { T_r } from "/$bunfs/root/chunk-4xbw37x0.js";
import { zDi } from "/$bunfs/root/chunk-kspyvk7h.js";
import { bml } from "/$bunfs/root/chunk-cym13070.js";
import { h_r, g_r, y_r, ETo } from "/$bunfs/root/chunk-g84e3506.js";
import { Pcn, Ous, Ocn, Ius, Icn, LSi, FSi, $Si, USi } from "/$bunfs/root/chunk-kbdbgv8h.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { rh } from "/$bunfs/root/chunk-66b6a81r.js";
import { DM } from "/$bunfs/root/chunk-cfbf51xx.js";
import { pps } from "/$bunfs/root/chunk-n5f6x9x9.js";
import { zm } from "/$bunfs/root/chunk-4tvs6ja8.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { are } from "/$bunfs/root/chunk-svfrkjwb.js";
import { pks } from "/$bunfs/root/chunk-xy3srbw4.js";
import { Se, D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { dm, Ym, U0 } from "/$bunfs/root/chunk-a5tssvjj.js";
import { eT } from "/$bunfs/root/chunk-atw621c3.js";
import { jw } from "/$bunfs/root/chunk-gg7t9zvt.js";
import { $u } from "/$bunfs/root/chunk-ya42mwdb.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
import { join as Si } from "path";
var vi = 4000,
  Ai = 2000,
  qn = 3,
  Kn = [jw, dm, Ym, eT, U0, Va];
async function Bn(o, s, { promptFramed: i } = {}) {
  let u = Si(are(o), `agent-${s}.jsonl`),
    d;
  try {
    d = await pan(u);
  } catch (q) {
    return (
      t(
        `readWorkflowAgentTranscript: ${u} not readable (${q instanceof Error ? q.message : String(q)})`,
      ),
      null
    );
  }
  let h = d.filter(lN),
    f = h.findIndex((q) => q.type === "user"),
    w = f === -1 ? void 0 : h[f];
  for (let q = f + 1; f !== -1 && q < h.length; q++) {
    let B = h[q];
    if (B === void 0 || B.type !== "user" || B.isMeta === !0) break;
    w = B;
  }
  let x = w?.type === "user" ? w.message?.content : void 0,
    S = typeof x === "string" ? x : Sr(x).trim(),
    C = i ? bml(S) : S,
    T = [],
    W = h_r(),
    E = new Map(),
    j,
    F = new Map(),
    H = { pendingCreates: new Map(), tasks: new Map() },
    N = void 0,
    K = "",
    z = [],
    Z = "";
  for (let [q, B] of h.entries()) {
    if (B.type === "user") {
      let M = B.message?.content;
      if (Array.isArray(M))
        for (let G of M) {
          if (!Ae(G) || G.type !== "tool_result" || typeof G.tool_use_id !== "string") continue;
          let tt = G.is_error === !0;
          if (
            (y_r(W, G.tool_use_id, B.isVirtual === !0, tt),
            B.isVirtual !== !0 && W.uses.has(G.tool_use_id))
          )
            j = G.tool_use_id;
          let nt = _i(G.content),
            yt =
              pe() && B.isVirtual !== !0 && W.uses.has(G.tool_use_id)
                ? Ei(G.content, B.toolDenialKind, tt)
                : pe() && nt === "" && B.isVirtual === !0
                  ? Ri(B.toolUseResult)
                  : nt;
          F.set(G.tool_use_id, { ...Tr(yt, Ai), isError: tt }),
            tMo(H, { tool_use_id: G.tool_use_id, is_error: tt, content: nt });
        }
      continue;
    }
    if (B.type !== "assistant" || !Array.isArray(B.message?.content)) continue;
    let X = B.message.id || `entry-${q}`;
    if (!(pe() && B.isVirtual === !0)) (Z = X), (j = void 0);
    let dt = "";
    for (let M of B.message.content) {
      if (!Ae(M)) continue;
      if (M.type === "tool_use" && typeof M.name === "string") {
        if (pe() && B.scriptErrorCopy === !0) continue;
        if (
          (g_r(W, { id: M.id, name: M.name }, B.isVirtual === !0),
          B.isVirtual === !0 && typeof M.id === "string" && j !== void 0)
        )
          E.set(M.id, j);
        if (
          (T.push({
            id: typeof M.id === "string" ? M.id : "",
            name: M.name,
            input: M.input,
            responseKey: X,
          }),
          typeof M.id === "string" && M.id !== "")
        )
          N6n(H, M);
        if (M.name === jw) N = M.input;
        if (
          M.name === ic &&
          typeof M.id === "string" &&
          k(M.input) &&
          typeof M.input.message === "string"
        )
          z.push({ id: M.id, message: M.input.message });
        if (M.name === Va && M.input !== void 0)
          try {
            dt = y(M.input, null, 2);
          } catch {
            dt = String(M.input);
          }
      } else if (M.type === "text" && typeof M.text === "string") dt += M.text;
    }
    if (dt) K = dt;
  }
  let lt = Xnd(s),
    it = z.find((q) => q.id === lt);
  if (it !== void 0)
    K = hKo(s)
      ? `Auto mode's check flagged this report or could not review it. Read it with care.

${it.message}`
      : it.message;
  else if (
    _Ne(s) === void 0 &&
    z.some((q) => {
      let B = F.get(q.id);
      return B !== void 0 && !B.isError && B.head.startsWith('{"success":true');
    })
  )
    K = "";
  let J = pe() ? Wi(T, W, F, E) : T,
    ct = (q) => pe() && W.uses.has(q.id),
    gt = U(J, (q) => !ct(q)),
    ht = J.map((q) => {
      let B = q.responseKey === Z,
        X = ct(q);
      if (!X) gt--;
      let dt = X || ((gt < qn || B) && !Kn.includes(q.name));
      return {
        name: q.name,
        summary: X ? "" : ETo(q.input, q.name),
        fromLastResponse: B,
        fields: dt && !X ? $i(q.input) : [],
        result: Li(q.id ? F.get(q.id) : void 0, dt),
      };
    }),
    wt = gqi(H),
    pt = wt.length > 0 ? wt : mqi(N);
  return { prompt: C, toolCalls: ht, finalText: K, tasks: pt };
}
function Wi(o, s, i, u) {
  let d = new Map();
  for (let w of o) {
    let x = u.get(w.id);
    if (x !== void 0 && !s.helperCalls.has(w.id)) d.set(x, w.id);
  }
  let h = new Map(),
    f = [];
  for (let w of o) {
    if (s.helperCalls.has(w.id)) continue;
    if (s.uses.has(w.id)) {
      let S = i.get(w.id);
      if (S === void 0) f.push(w);
      else if (S.isError) {
        let C = d.get(w.id);
        if (C === void 0) f.push(w);
        else h.set(C, w);
      }
      continue;
    }
    f.push(w);
    let x = h.get(w.id);
    if (x !== void 0) f.push(x);
  }
  return f;
}
var Mi = { head: "", lineCount: 0, truncatedChars: 0 };
function Li(o, s) {
  if (!o) return null;
  return s ? o : { ...Mi, isError: o.isError };
}
function Tr(o, s) {
  let i = o.trimEnd(),
    u = i.length > s ? ne(i, s) : i;
  return {
    head: u,
    lineCount:
      It(
        i,
        `
`,
      ) + 1,
    truncatedChars: i.length - u.length,
  };
}
function Ae(o) {
  return De(o) && typeof o.type === "string";
}
function Sr(o) {
  if (!Array.isArray(o)) return "";
  return o
    .filter(Ae)
    .flatMap((s) => (s.type === "text" && typeof s.text === "string" ? s.text : []))
    .join(`
`);
}
function _i(o) {
  if (typeof o === "string") return o;
  let s = Sr(o);
  if (s || !Array.isArray(o)) return s;
  let i = o.filter(Ae);
  return i.length === 0 ? "" : `(${i.map((u) => u.type).join(", ")} content)`;
}
function Ei(o, s, i) {
  if (pe()) {
    let d =
        (Array.isArray(o)
          ? o
              .filter(Ae)
              .filter((f) => f.type === "text")
              .map((f) => f.text)
          : [o]
        )
          .map((f) => (typeof f === "string" ? qve(f) : ""))
          .find((f) => f !== "") ?? "",
      h = import.meta.require("/$bunfs/root/chunk-069vq01m.js").parseOutputEnvelope(d);
    if (h === null) return s !== void 0 ? d : i ? "Error" : "";
    if (s === "user-rejected") {
      let { REFUSAL_SENTENCE: f } = import.meta.require("/$bunfs/root/chunk-3jjktv3s.js");
      return h.error?.startsWith(f) ? f : $u;
    }
    if (h.error !== void 0)
      return import.meta.require("/$bunfs/root/chunk-9whv5940.js").scriptErrorLine(h.error);
    return i ? "Error" : "";
  }
  return "";
}
function Ri(o) {
  if (o === void 0 || o === null) return "";
  if (typeof o === "string") return o;
  if (typeof o === "object" && "stdout" in o && typeof o.stdout === "string" && o.stdout !== "")
    return o.stdout;
  try {
    return y(o);
  } catch {
    return "";
  }
}
function $i(o) {
  if (o === void 0 || o === null) return [];
  return (typeof o === "object" && !Array.isArray(o) ? Object.entries(o) : [["input", o]]).map(
    ([i, u]) => {
      let d;
      if (typeof u === "string") d = u;
      else
        try {
          d = y(u) ?? String(u);
        } catch {
          d = String(u);
        }
      return { key: i, ...Tr(d, vi) };
    },
  );
}
var vr = "  ",
  Di = 40,
  Mr = 8,
  Ii = /[\x00-\x08\x0a-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,
  Vn = ": ";
function Lr(o, s) {
  let i = o.trim();
  if (s < Mr || (!i.startsWith("{") && !i.startsWith("["))) return null;
  try {
    let u = [];
    return (Er(u, te(i), 0, void 0, !1, s), u);
  } catch {
    return null;
  }
}
function Gn(o, s) {
  let i = Math.floor(Math.max(0, s - Mr) / vr.length);
  return vr.repeat(Math.min(o, i));
}
function _r(o) {
  return o.replace(Ii, (s) => `\\u${s.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
function Ar(o) {
  return _r(ts(o));
}
function Jn(o, s) {
  return o === void 0
    ? []
    : [
        { ...o, text: Ot(o.text, s - Vn.length) },
        { text: Vn, dimColor: !0 },
      ];
}
function Wr(o, s, i, u, d, h) {
  if (i) {
    let x = Gn(s, d);
    o.push([
      { text: x },
      { ...i, text: Ot(i.text, d - x.length - 1) },
      { text: ":", dimColor: !0 },
    ]);
  }
  let f = Gn(i ? s + 1 : s, d),
    w = d - f.length;
  for (let x of u) {
    if (x === "") {
      o.push([{ text: "" }]);
      continue;
    }
    for (let S of rEt(x, w)) o.push([h ? { text: f + S, color: h } : { text: f + S }]);
  }
}
function Er(o, s, i, u, d, h) {
  let f = Gn(i, h),
    w = h - f.length,
    x = d ? "," : "",
    S = typeof u === "string" ? { text: Ar(u), color: "permission" } : void 0;
  if (typeof s === "object" && s !== null) {
    if (i >= Di) throw RangeError("JSON outcome nested past MAX_DEPTH");
    let E = Array.isArray(s) ? s.map((H, N) => [N, H]) : Object.entries(s),
      [j, F] = Array.isArray(s) ? ["[", "]"] : ["{", "}"];
    if (E.length === 0) {
      let H = j + F + x;
      o.push([{ text: f }, ...Jn(S, w - H.length), { text: H, dimColor: !0 }]);
      return;
    }
    o.push([{ text: f }, ...Jn(S, w - j.length), { text: j, dimColor: !0 }]);
    for (let [H, [N, K]] of E.entries()) Er(o, K, i + 1, N, H < E.length - 1, h);
    o.push([{ text: f }, { text: F + x, dimColor: !0 }]);
    return;
  }
  if (
    typeof s === "number" &&
    (Number.isInteger(s) ? !Number.isSafeInteger(s) : !Number.isFinite(s))
  )
    throw RangeError("JSON outcome number not representable");
  if (
    typeof s === "string" &&
    s.includes(`
`)
  ) {
    Wr(
      o,
      i,
      S ?? (typeof u === "number" ? { text: `[${u}]`, dimColor: !0 } : void 0),
      s
        .replace(/(?:\r?\n)+$/, "")
        .split(/\r?\n/)
        .map((E) => MXe(_r(E))),
      h,
      void 0,
    );
    return;
  }
  let C = typeof s === "string" ? Ar(s) : String(s),
    T = typeof s === "string" ? "success" : "warning";
  if ((S === void 0 ? 0 : ie(S.text) + Vn.length) + ie(C) + x.length <= w) {
    o.push([
      { text: f },
      ...Jn(S, w),
      { text: C, color: T },
      ...(x ? [{ text: x, dimColor: !0 }] : []),
    ]);
    return;
  }
  Wr(o, i, S, [C + x], h, T);
}
V();
import { join as $r } from "path";
import { mkdir as Pi, writeFile as Oi } from "fs/promises";
import { dirname as zn, join as Xn } from "path";
var We = "Use a different name or overwrite.";
async function Ni(o, s) {
  if (o === "user") return yMt();
  let i = await ji(s);
  if (await Lfo(i))
    throw (
      a("workflow_save", "in_connector_downloads"),
      Error(
        "Project-scope workflows can't be saved in or beneath a connector-downloads folder, because Claude Code doesn't load workflows from there. Save it with user scope, or from a session started outside that folder.",
      )
    );
  return i;
}
async function ji(o) {
  if (zr() !== null)
    throw (
      a("workflow_save", "project_scope_unavailable"),
      Error(
        "Project-scope workflow saves are unavailable in a session started with --project-config-root",
      )
    );
  let s = T0n(o);
  if (s === null) return Xn(o, ".claude", "workflows");
  let i = (await tme("workflows", o))[0];
  if (i !== void 0) return i;
  return Xn(s, ".claude", "workflows");
}
async function Yn(o, s) {
  let i = Rze(o.name),
    u = await Ni(o.scope, o.cwd),
    d = Xn(u, `${i}.js`);
  if (s !== void 0 && o.scope === "user") return Fi(s, i, d, o);
  let h = o.scope !== "user" && !TMe(zn(u));
  if (h)
    try {
      await $er(zn(zn(u)), u);
    } catch (f) {
      throw (m("workflow_save", "write_failed"), f);
    }
  await Pi(u, { recursive: !0, mode: 448 });
  try {
    if (o.overwrite)
      await UD(d, o.script, {
        encoding: "utf8",
        mode: 384,
        checkParentDir: h,
        refuseHardLinkedInPlace: a9(),
      });
    else await Oi(d, o.script, { encoding: "utf8", mode: 384, flag: "wx" });
  } catch (f) {
    if (!o.overwrite && b(f) === "EEXIST")
      throw (
        a("workflow_save", "already_exists"),
        Error(`Dynamic workflow "${i}" already exists at ${d}. ${We}`)
      );
    throw (m("workflow_save", "write_failed"), f);
  }
  return Rr(i, d, o);
}
async function Rr(o, s, i) {
  pks();
  let { clearCommandMemoizationCaches: u } = await import("/$bunfs/root/chunk-pn4twqwg.js");
  return (
    u(),
    c("workflow_save"),
    l("tengu_workflow_saved", {
      scope: p(i.scope),
      overwrite: i.overwrite,
      script_size_chars: i.script.length,
    }),
    { name: o, path: s, scope: i.scope }
  );
}
async function Fi(o, s, i, u) {
  let d = await o.write(
    ut.userConfigDir("workflows", [`${s}.js`]),
    u.script,
    u.overwrite
      ? { mode: 384, publishDiscipline: "atomic", refuseLinks: a9() }
      : { mode: 384, precondition: { type: "ifAbsent" } },
  );
  if (!d.ok) {
    if (!u.overwrite && d.error.code === "AlreadyExists")
      throw (
        a("workflow_save", "already_exists"),
        new A(`Dynamic workflow "${s}" already exists at ${i}. ${We}`, "workflow name collision")
      );
    throw (
      m("workflow_save", "write_failed"),
      new A(`Workflow save failed: ${d.error.code} (${i})`, "workflow save failed")
    );
  }
  return Rr(s, i, u);
}
function el(ye) {
  return ye.cwd;
}
function nl(Pn) {
  return Pn === "project" ? "user" : "project";
}
function TBn(o) {
  let H = v(45),
    { script: s, defaultName: i, onDone: u } = o,
    { storageV5: d } = Xe(),
    h = DM(el),
    [f, w] = _(i),
    [x, S] = _("project"),
    [C, T] = _(!1),
    [W, E] = _(null),
    [j, F] = _(null),
    N;
  if (H[0] === R)
    (N = () => {
      E(null), F(null);
    }),
      (H[0] = N);
  else N = H[0];
  let K = N,
    z;
  if (H[1] === R)
    (z = (Z) => {
      w(Z), K();
    }),
      (H[1] = z);
  else z = H[1];
  let lt = z,
    it;
  if (
    H[2] !== W ||
    H[3] !== h ||
    H[4] !== f ||
    H[5] !== u ||
    H[6] !== C ||
    H[7] !== x ||
    H[8] !== s ||
    H[9] !== d
  )
    (it = () => {
      if (C) {
        return;
      }
      let J = f.trim();
      if (!J) {
        return;
      }
      T(!0),
        F(null),
        Yn({ name: J, scope: x, script: s, overwrite: W !== null, cwd: h }, d)
          .then((ct) => {
            u(
              `Saved workflow to ${ct.path}. Run it as /${ct.name} or Workflow({name: "${ct.name}"}) in future sessions.`,
            );
          })
          .catch((gt) => {
            let ht = gt instanceof Error ? gt.message : String(gt);
            if (ht.includes(We)) {
              let wt = ht.match(/at (.+?)\. /);
              E(wt?.[1] ?? "(unknown path)");
            } else F(ht);
            T(!1);
          });
    }),
      (H[2] = W),
      (H[3] = h),
      (H[4] = f),
      (H[5] = u),
      (H[6] = C),
      (H[7] = x),
      (H[8] = s),
      (H[9] = d),
      (H[10] = it);
  else it = H[10];
  let pt = it,
    q;
  if (H[11] !== u) (q = () => u()), (H[11] = u), (H[12] = q);
  else q = H[12];
  let B = q,
    X;
  if (H[13] === R)
    (X = () => {
      S(nl), K();
    }),
      (H[13] = X);
  else X = H[13];
  let dt = X,
    M;
  if (H[14] !== f) (M = Rze(f.trim() || "workflow")), (H[14] = f), (H[15] = M);
  else M = H[15];
  let G = M,
    tt;
  if (H[16] !== x || H[17] !== G)
    (tt = x === "project" ? `.claude/workflows/${G}.js` : Ms($r(yMt(), `${G}.js`))),
      (H[16] = x),
      (H[17] = G),
      (H[18] = tt);
  else tt = H[18];
  let nt = tt;
  const yt = x === "project" ? "Project" : "User";
  let qt;
  if (H[19] !== yt || H[20] !== nt)
    (qt = r(n, { dimColor: !0, children: [yt, " scope \xB7 ", nt] })),
      (H[19] = yt),
      (H[20] = nt),
      (H[21] = qt);
  else qt = H[21];
  const Kt = W ? "overwrite" : "save";
  let Ct;
  if (H[22] !== B) (Ct = { action: "confirm:no", run: B }), (H[22] = B), (H[23] = Ct);
  else Ct = H[23];
  let kt, Xt;
  if (H[24] === R)
    (kt = { action: "confirm:nextField", hint: "switch scope", run: dt }),
      (Xt = { action: "confirm:cycleMode", hint: "", run: dt }),
      (H[24] = kt),
      (H[25] = Xt);
  else (kt = H[24]), (Xt = H[25]);
  let Yt;
  if (H[26] !== Ct) (Yt = [Ct, kt, Xt]), (H[26] = Ct), (H[27] = Yt);
  else Yt = H[27];
  const le = !C,
    ae = W && `${W} already exists. Press Enter again to overwrite, or change the name.`;
  let Bt;
  if (H[28] !== j || H[29] !== pt || H[30] !== f || H[31] !== le || H[32] !== ae)
    (Bt = e(zm, {
      label: "Workflow name",
      value: f,
      onChange: lt,
      onSubmit: pt,
      isFocused: le,
      warning: ae,
      error: j,
    })),
      (H[28] = j),
      (H[29] = pt),
      (H[30] = f),
      (H[31] = le),
      (H[32] = ae),
      (H[33] = Bt);
  else Bt = H[33];
  let be;
  if (H[34] !== C)
    (be = C && e(Ht, { message: "Saving workflow\u2026" })), (H[34] = C), (H[35] = be);
  else be = H[35];
  let we;
  if (H[36] !== Bt || H[37] !== be)
    (we = r(g, { flexDirection: "column", children: [Bt, be] })),
      (H[36] = Bt),
      (H[37] = be),
      (H[38] = we);
  else we = H[38];
  let Ve;
  if (H[39] !== B || H[40] !== Kt || H[41] !== Yt || H[42] !== we || H[43] !== qt)
    (Ve = e(Je, {
      title: "Save dynamic workflow",
      subtitle: qt,
      onCancel: B,
      isCancelActive: !1,
      enterAction: Kt,
      keys: Yt,
      children: we,
    })),
      (H[39] = B),
      (H[40] = Kt),
      (H[41] = Yt),
      (H[42] = we),
      (H[43] = qt),
      (H[44] = Ve);
  else Ve = H[44];
  return Ve;
}
var so = 3,
  io = 100,
  rl = 12,
  sl = 6;
function Qt(o) {
  return zo(rd(o.replace(/\t/g, "  ")).trimEnd()).trimEnd();
}
function lo({ tasks: o, expanded: s, width: i, indent: u }) {
  let d = [],
    h = U(o, (C) => C.status === "completed");
  d.push([
    { text: "Tasks", bold: !0, dimColor: !0 },
    { text: Ot(` \xB7 ${h}/${o.length} done`, i - 5), dimColor: !0 },
  ]);
  let f = o.length > so,
    w = o,
    x = [];
  if (!s && f) {
    let C = [
        ...o.filter((W) => W.status === "in_progress"),
        ...o.filter((W) => W.status === "pending"),
        ...o.filter((W) => W.status === "completed"),
      ],
      T = new Set(C.slice(0, so));
    (w = o.filter((W) => T.has(W))), (x = C.slice(so));
  } else if (s && o.length > io) (w = o.slice(0, io)), (x = o.slice(io));
  let S = Math.max(4, i - ie(u) - 2);
  for (let C of w) {
    let T = Qt(C.content),
      W = s ? rEt(T, S) : [Ot(T, S)],
      E = W.length > 0 ? W : [""];
    for (let [j, F] of E.entries())
      d.push([
        { text: u },
        j === 0 ? il(C.status) : { text: " " },
        { text: ` ${F}`, bold: C.status === "in_progress", dimColor: C.status !== "in_progress" },
      ]);
  }
  if (x.length > 0) {
    let C;
    if (s) C = `${x.length} more`;
    else {
      let T = [],
        W = U(x, (F) => F.status === "in_progress"),
        E = U(x, (F) => F.status === "pending"),
        j = U(x, (F) => F.status === "completed");
      if (W > 0) T.push(`${W} in progress`);
      if (E > 0) T.push(`${E} pending`);
      if (j > 0) T.push(`${j} completed`);
      C = T.join(", ");
    }
    d.push([{ text: Ot(`${u}\u2026 +${C}`, i), dimColor: !0 }]);
  }
  return { lines: d, capped: f };
}
function il(o) {
  let { icon: s, color: i } = pps(o);
  return { text: s, color: i };
}
function Me(o, s) {
  if (o.result === null) return s && o.fromLastResponse ? "running" : "unanswered";
  return o.result.isError ? "error" : "ok";
}
function ao({ call: o, state: s, width: i, indent: u }) {
  let d,
    h = null;
  switch (s) {
    case "running":
      (d = { text: Au, dimColor: !0 }), (h = { text: " \xB7 running", dimColor: !0 });
      break;
    case "unanswered":
      (d = { text: zdi, dimColor: !0 }), (h = { text: " \xB7 no result", dimColor: !0 });
      break;
    case "ok":
      d = { text: Au, color: "success" };
      break;
    case "error":
      (d = { text: Au, color: "error" }), (h = { text: " \xB7 error", color: "error" });
      break;
  }
  let f = Math.max(1, i - ie(u) - ie(d.text) - 1 - (h ? ie(h.text) : 0));
  if (pe() && hs(o.name) && o.result !== null) return ll(o.result, i, u);
  let w = Qt(qPe(o.name)),
    x = f - ie(w),
    S = x < 0 ? Ot(w, f) : o.summary && x > 3 ? `${w}(${Ot(Qt(o.summary), x - 2)})` : w;
  return [{ text: u }, d, { text: ` ${S}`, dimColor: s !== "running" }, ...(h ? [h] : [])];
}
function ll(o, s, i) {
  let u = Qt(Co(o.head)) || "Error";
  return [{ text: Ot(`${i}  ${dAt}  ${u}`, s), color: "error" }];
}
function qr({ call: o, state: s, width: i, indent: u }) {
  let d = [ao({ call: o, state: s, width: i, indent: u })];
  if (Kn.includes(o.name) || (pe() && hs(o.name) && o.result !== null)) return d;
  let h = `${u}  `;
  al(d, o.fields, { indent: h, width: i, maxLines: rl });
  let f = `${h}${dAt}  `;
  if (o.result && o.result.head === "")
    d.push([
      {
        text: Ot(`${f}(empty)`, i),
        color: o.result.isError ? "error" : void 0,
        dimColor: !o.result.isError,
      },
    ]);
  else if (o.result)
    Kr(d, o.result, {
      firstPrefix: f,
      restPrefix: " ".repeat(ie(f)),
      width: i,
      maxLines: sl,
      color: o.result.isError ? "error" : void 0,
    });
  else if (s === "unanswered") d.push([{ text: Ot(`${f}(none recorded)`, i), dimColor: !0 }]);
  return d;
}
function al(o, s, { indent: i, width: u, maxLines: d }) {
  let h = d,
    f = 0,
    w = 0,
    x = `${i}  `;
  for (let S of s) {
    if (h <= 0) {
      f += S.lineCount;
      continue;
    }
    let C = Qt(S.key),
      T = `${i}${C}: `;
    if (
      !(S.lineCount === 1 && S.truncatedChars === 0 && ie(T) + ie(Qt(S.head)) <= u) &&
      ie(T) > Math.floor(u / 2)
    ) {
      if ((o.push([{ text: Ot(`${i}${C}:`, u), dimColor: !0 }]), h--, (T = x), h <= 0)) {
        f += S.lineCount;
        continue;
      }
    }
    let E = Kr(o, S, {
      firstPrefix: T,
      restPrefix: x,
      width: u,
      maxLines: h,
      color: void 0,
      reportHidden: !1,
    });
    (h -= E.lines), (f += E.hiddenLines), (w += E.hiddenChars);
  }
  Br(o, i, u, f, w);
}
function Kr(
  o,
  s,
  { firstPrefix: i, restPrefix: u, width: d, maxLines: h, color: f, reportHidden: w = !0 },
) {
  let x = s.head.split(`
`),
    S = 0,
    C = Math.max(0, s.lineCount - x.length),
    T = !0,
    W = Math.max(1, d - ie(u));
  t: for (let [j, F] of x.entries()) {
    let H = Qt(F),
      N = ne(H, (h - S + 1) * d),
      K = S === 0 ? Math.max(1, d - ie(i)) : W,
      z = rEt(N, K)[0] ?? "",
      Z = N.slice(z.length),
      lt = Z ? [z, ...rEt(Z, W)] : [z];
    for (let [it, J] of lt.entries()) {
      if (S >= h) {
        (C += x.length - j), (T = !1);
        break t;
      }
      o.push([{ text: (S === 0 && it === 0 ? i : u) + J, color: f, dimColor: f === void 0 }]), S++;
    }
    if (N.length < H.length) {
      (C += x.length - j), (T = !1);
      break;
    }
  }
  let E = T ? s.truncatedChars : 0;
  if (w) Br(o, u, d, C, E);
  return { lines: S, hiddenLines: C, hiddenChars: E };
}
function Br(o, s, i, u, d) {
  let h = u > 0 ? `\u2026 ${u} more ${P(u, "line")}` : d > 0 ? `\u2026 +${d} chars` : "";
  if (h) o.push([{ text: Ot(`${s}${h}`, i), dimColor: !0 }]);
}
function pc(S, C) {
  return e(n, { color: S.color, dimColor: S.dimColor, bold: S.bold ?? !1, children: S.text }, C);
}
function gc() {
  return null;
}
function jt(o, s, i) {
  if (s <= i) return { from: 0, to: s, above: 0, below: 0 };
  let u = Math.floor(i / 2),
    d = Math.max(0, Math.min(o - u, s - i)),
    h = d + i;
  return { from: d, to: h, above: d, below: s - h };
}
function Wt(o) {
  return o.state === "start" || o.state === "progress";
}
function Et(o, s) {
  if (o.state === "done") return "done";
  if (o.state === "error") {
    if (o.skipped) return "skipped";
    if (o.blocked) return "blocked";
    if (!s && T_r(o)) return "interrupted";
    return "failed";
  }
  if (!s) return "interrupted";
  return o.queuedAt != null && o.startedAt == null ? "queued" : "running";
}
function qe(o) {
  switch (o) {
    case "done":
      return { glyph: Fe.tick, color: "success" };
    case "failed":
      return { glyph: Fe.cross, color: "error" };
    case "skipped":
      return { glyph: Fe.cross, color: "subtle" };
    case "blocked":
      return { glyph: Fe.cross, color: "permission" };
    case "queued":
    case "interrupted":
      return { glyph: zdi, color: "subtle" };
    case "running":
      return { glyph: Au, color: "subtle" };
  }
}
var Dt = ["all", "running", "queued", "failed", "done", "skipped", "blocked", "interrupted"];
function xe(o, s) {
  return s ? `showing ${o} ${s}` : `${o} ${P(o, "agent")}`;
}
function $n(o, s) {
  if (o.status === "not-started") return "Not started yet";
  return s ? `No ${s} agents` : "No agents";
}
function Mt(o, s, i) {
  return Math.max(s, Math.min(i, o));
}
function da(o, s) {
  let i = Et(o, s),
    u = Pcn(o.fallbackModel ?? o.model, void 0),
    d = [];
  if (o.isolation != null) d.push(o.isolation);
  if (o.tokens != null) d.push(`${Fr(o.tokens)} tokens`);
  if (i === "running" && o.lastProgressAt != null) {
    let f = Math.floor((Date.now() - o.lastProgressAt) / 1000);
    if (f >= 30) d.push(`idle ${Mn(f * 1000)}`);
  }
  if (i === "queued") d.push("queued");
  if (i === "interrupted") d.push("stopped");
  if (i === "skipped") d.push("skipped");
  if (i === "blocked") d.push("blocked");
  if (i === "failed") d.push("failed");
  let h =
    o.durationMs ??
    (i === "running" && o.startedAt != null ? Math.max(0, Date.now() - o.startedAt) : void 0);
  return { model: u, stats: d.join(" \xB7 "), time: h != null ? l1t(h) : "" };
}
var ci = 6;
function Zo(o, s, i, u) {
  if (s <= 0) return [];
  let { model: d, stats: h, time: f } = da(o, u),
    w = i ? "permission" : void 0,
    x = !i,
    S = (N, K) => (K <= 0 ? "" : Ot(N, K)),
    C = f ? S(f, s).padStart(Math.min(ci, s)) : "",
    T = C ? s - ie(C) - 1 : s,
    W = (N, K) => (N && K ? 3 : 0),
    E = d,
    j = h;
  if (ie(E) + W(E, j) + ie(j) > T) {
    if (((j = S(j, T - ie(E) - W(E, j))), ie(E) + W(E, j) + ie(j) > T))
      E = S(E, T - ie(j) - W(E, j));
  }
  let F = E && j ? " \xB7 " : "",
    H = Math.max(0, s - ie(E) - ie(F) - ie(j) - ie(C));
  return [
    { text: E, color: w, dimColor: x },
    { text: F, color: w, dimColor: x },
    { text: j, color: w, dimColor: x },
    { text: " ".repeat(H) },
    { text: C, color: w, dimColor: x },
  ];
}
var ua = 40,
  fa = 30;
function Dn(o, s) {
  let i = Math.min(ua, Math.max(22, s - fa), Math.max(4, Math.min(s, Math.max(12, s - ci - 1)))),
    u = o.reduce((d, h) => Math.max(d, ie(h.label)), 0);
  return Math.min(Math.max(12, u), i);
}
function Ss(o, s) {
  let i = 0;
  for (let [u, d] of o.entries()) {
    let h = ie(d.text);
    if (i + h > s) {
      let f = s - i,
        w = f > 0 ? Ot(d.text, f) : "",
        x = o.slice(0, u);
      if (w) x.push({ ...d, text: w });
      return { segs: x, pad: Math.max(0, f - ie(w)) };
    }
    i += h;
  }
  return { segs: o, pad: Math.max(0, s - i) };
}
function se(o) {
  let u = v(7),
    { segs: s, width: i } = o,
    d,
    h;
  if (u[0] !== s || u[1] !== i) {
    let { segs: f, pad: w } = Ss(s, i);
    d = f.map(pc);
    h = " ".repeat(w);
    (u[0] = s), (u[1] = i), (u[2] = d), (u[3] = h);
  } else (d = u[2]), (h = u[3]);
  let x;
  if (u[4] !== d || u[5] !== h)
    (x = r(de, { children: [d, h] })), (u[4] = d), (u[5] = h), (u[6] = x);
  else x = u[6];
  return x;
}
function Ke(o) {
  let h = v(16),
    { children: s, contentWidth: i, scrollPosition: u } = o,
    d = u === void 0 ? "" : ` ${u} `,
    f;
  if (h[0] !== i) (f = d_e.repeat(i + 2)), (h[0] = i), (h[1] = f);
  else f = h[1];
  let w;
  if (h[2] !== f)
    (w = r(n, { color: "text", wrap: "truncate-end", children: [KEe.topLeft, f, KEe.topRight] })),
      (h[2] = f),
      (h[3] = w);
  else w = h[3];
  let x;
  if (h[4] !== i || h[5] !== d)
    (x = d_e.repeat(Math.max(0, i + 2 - ie(d)))), (h[4] = i), (h[5] = d), (h[6] = x);
  else x = h[6];
  let S;
  if (h[7] !== d) (S = e(n, { dimColor: !0, children: d })), (h[7] = d), (h[8] = S);
  else S = h[8];
  let C;
  if (h[9] !== x || h[10] !== S)
    (C = r(n, {
      color: "text",
      wrap: "truncate-end",
      children: [KEe.bottomLeft, x, S, KEe.bottomRight],
    })),
      (h[9] = x),
      (h[10] = S),
      (h[11] = C);
  else C = h[11];
  let T;
  if (h[12] !== s || h[13] !== w || h[14] !== C)
    (T = r(ee, { compact: !0, children: [w, s, C] })),
      (h[12] = s),
      (h[13] = w),
      (h[14] = C),
      (h[15] = T);
  else T = h[15];
  return T;
}
function mt(o) {
  let u = v(7),
    { segs: s, contentWidth: i } = o,
    d;
  if (u[0] === R) (d = r(n, { color: "text", children: [uR.pipe, " "] })), (u[0] = d);
  else d = u[0];
  let h;
  if (u[1] !== i || u[2] !== s)
    (h = e(se, { segs: s, width: i })), (u[1] = i), (u[2] = s), (u[3] = h);
  else h = u[3];
  let f;
  if (u[4] === R) (f = r(n, { color: "text", children: [" ", uR.pipe] })), (u[4] = f);
  else f = u[4];
  let w;
  if (u[5] !== h) (w = r(n, { wrap: "truncate-end", children: [d, h, f] })), (u[5] = h), (u[6] = w);
  else w = u[6];
  return w;
}
function vt(o, s) {
  let i = o.from > 0 ? Fe.arrowUp : " ",
    u = o.to < s ? Fe.arrowDown : " ";
  return `${i} ${o.from + 1}${DCd}${o.to} of ${s} ${u}`;
}
function tr(o) {
  let u = v(5),
    { win: s, total: i } = o,
    d;
  if (u[0] !== i || u[1] !== s) (d = vt(s, i)), (u[0] = i), (u[1] = s), (u[2] = d);
  else d = u[2];
  const h = `  ${d}`;
  let f;
  if (u[3] !== h)
    (f = e(n, { dimColor: !0, wrap: "truncate-end", children: h })), (u[3] = h), (u[4] = f);
  else f = u[4];
  return f;
}
function er(o) {
  let C = v(31),
    {
      phase: s,
      selectedAgent: i,
      level: u,
      contentWidth: d,
      viewport: h,
      tight: f,
      workflowActive: w,
      filterLabel: x,
    } = o,
    S = s.agents,
    T;
  if (
    C[0] !== S ||
    C[1] !== d ||
    C[2] !== x ||
    C[3] !== u ||
    C[4] !== s ||
    C[5] !== i ||
    C[6] !== f ||
    C[7] !== h ||
    C[8] !== w
  ) {
    let W = jt(i, S.length, h);
    let E = [];
    let j = xe(S.length, x);
    if (f) {
      let F = Ot(` \xB7 ${j}`, Math.max(1, d - 1));
      let H = Math.max(1, d - ie(F));
      let N;
      if (C[10] !== s.title || C[11] !== H)
        (N = Ot(s.title, H)), (C[10] = s.title), (C[11] = H), (C[12] = N);
      else N = C[12];
      let K;
      if (C[13] !== N) (K = { text: N, color: "permission", bold: !0 }), (C[13] = N), (C[14] = K);
      else K = C[14];
      let z;
      if (C[15] !== F) (z = { text: F, dimColor: !0 }), (C[15] = F), (C[16] = z);
      else z = C[16];
      let Z;
      if (C[17] !== K || C[18] !== z) (Z = [K, z]), (C[17] = K), (C[18] = z), (C[19] = Z);
      else Z = C[19];
      let lt;
      if (C[20] !== d || C[21] !== Z)
        (lt = e(mt, { contentWidth: d, segs: Z }, "title")), (C[20] = d), (C[21] = Z), (C[22] = lt);
      else lt = C[22];
      E.push(lt);
    } else
      E.push(
        e(
          mt,
          { contentWidth: d, segs: [{ text: Ot(s.title, d), color: "permission", bold: !0 }] },
          "title",
        ),
      ),
        E.push(e(mt, { contentWidth: d, segs: [{ text: Ot(j, d), dimColor: !0 }] }, "count")),
        E.push(e(mt, { contentWidth: d, segs: [{ text: "" }] }, "gap"));
    let it = E.length;
    if (S.length === 0) {
      let N;
      if (C[23] !== x || C[24] !== s) (N = $n(s, x)), (C[23] = x), (C[24] = s), (C[25] = N);
      else N = C[25];
      let K;
      if (C[26] !== N) (K = [{ text: N, dimColor: !0 }]), (C[26] = N), (C[27] = K);
      else K = C[27];
      let z;
      if (C[28] !== d || C[29] !== K)
        (z = e(mt, { contentWidth: d, segs: K }, "empty")), (C[28] = d), (C[29] = K), (C[30] = z);
      else z = C[30];
      E.push(z);
    } else {
      let J = Dn(S, d - 5);
      for (let ct = W.from; ct < W.to; ct++) {
        let gt = S[ct];
        let ht = u === "agents" && ct === i;
        let { glyph: wt, color: pt } = qe(Et(gt, w));
        let q = Ot(gt.label, J);
        let B = " ".repeat(Math.max(0, J - ie(q)));
        let X = Math.max(0, d - (J + 5));
        E.push(
          e(
            mt,
            {
              contentWidth: d,
              segs: [
                { text: ht ? Fe.pointer : " ", color: "permission" },
                { text: " " },
                { text: wt, color: pt },
                { text: " " },
                { text: `${q}${B}`, color: ht ? "permission" : void 0, dimColor: !ht && Wt(gt) },
                { text: " " },
                ...Zo(gt, X, ht, w),
              ],
            },
            `a-${ct}`,
          ),
        );
      }
    }
    let dt = E.length - it;
    for (let M = dt; M < h; M++)
      E.push(e(mt, { contentWidth: d, segs: [{ text: "" }] }, `pad-${M}`));
    T = e(Ke, {
      contentWidth: d,
      scrollPosition: S.length > h ? vt(W, S.length) : void 0,
      children: E,
    });
    (C[0] = S),
      (C[1] = d),
      (C[2] = x),
      (C[3] = u),
      (C[4] = s),
      (C[5] = i),
      (C[6] = f),
      (C[7] = h),
      (C[8] = w),
      (C[9] = T);
  } else T = C[9];
  return T;
}
function Be(o) {
  let h = v(12),
    { left: s, right: i, leftWidth: u, rightWidth: d } = o,
    f;
  if (h[0] === R) (f = r(n, { color: "text", children: [uR.pipe, " "] })), (h[0] = f);
  else f = h[0];
  let w;
  if (h[1] !== s || h[2] !== u)
    (w = e(se, { segs: s, width: u })), (h[1] = s), (h[2] = u), (h[3] = w);
  else w = h[3];
  let x;
  if (h[4] === R) (x = r(n, { color: "text", children: [" ", uR.pipe, " "] })), (h[4] = x);
  else x = h[4];
  let S;
  if (h[5] !== i || h[6] !== d)
    (S = e(se, { segs: i, width: d })), (h[5] = i), (h[6] = d), (h[7] = S);
  else S = h[7];
  let C;
  if (h[8] === R) (C = r(n, { color: "text", children: [" ", uR.pipe] })), (h[8] = C);
  else C = h[8];
  let T;
  if (h[9] !== w || h[10] !== S)
    (T = r(n, { wrap: "truncate-end", children: [f, w, x, S, C] })),
      (h[9] = w),
      (h[10] = S),
      (h[11] = T);
  else T = h[11];
  return T;
}
function Tn(o, s) {
  let i = [],
    u = 0;
  if (s.label) {
    let f = ` ${Ot(s.label.text, Math.max(1, o - 2))} `;
    (u += ie(f)),
      i.push(e(n, { color: s.label.color ?? "text", bold: s.label.bold, children: f }, "label"));
  }
  let d = s.tag ? ` ${Ot(s.tag, Math.max(0, o - u - 2))} ` : "",
    h = Math.max(0, o - u - ie(d));
  if ((i.push(e(n, { color: "text", children: d_e.repeat(h) }, "dash")), d))
    i.push(e(n, { dimColor: !0, children: d }, "tag"));
  return i;
}
function Ut(o) {
  let T = v(20),
    {
      pos: s,
      leftWidth: i,
      rightWidth: u,
      leftTitle: d,
      rightTitle: h,
      leftTag: f,
      rightTag: w,
    } = o,
    x = s === "top" ? KEe.topLeft : KEe.bottomLeft,
    S = s === "top" ? uR.teeDown : uR.teeUp,
    C = s === "top" ? KEe.topRight : KEe.bottomRight,
    W;
  if (T[0] !== x) (W = e(n, { color: "text", children: x })), (T[0] = x), (T[1] = W);
  else W = T[1];
  const E = i + 2;
  let j;
  if (T[2] !== f || T[3] !== d || T[4] !== E)
    (j = Tn(E, { label: d ? { text: d } : void 0, tag: f })),
      (T[2] = f),
      (T[3] = d),
      (T[4] = E),
      (T[5] = j);
  else j = T[5];
  let F;
  if (T[6] !== S) (F = e(n, { color: "text", children: S })), (T[6] = S), (T[7] = F);
  else F = T[7];
  const H = u + 2;
  let N;
  if (T[8] !== w || T[9] !== h || T[10] !== H)
    (N = Tn(H, { label: h ? { text: h } : void 0, tag: w })),
      (T[8] = w),
      (T[9] = h),
      (T[10] = H),
      (T[11] = N);
  else N = T[11];
  let K;
  if (T[12] !== C) (K = e(n, { color: "text", children: C })), (T[12] = C), (T[13] = K);
  else K = T[13];
  let z;
  if (T[14] !== W || T[15] !== j || T[16] !== F || T[17] !== N || T[18] !== K)
    (z = r(n, { wrap: "truncate-end", children: [W, j, F, N, K] })),
      (T[14] = W),
      (T[15] = j),
      (T[16] = F),
      (T[17] = N),
      (T[18] = K),
      (T[19] = z);
  else z = T[19];
  return z;
}
function Os(o, s, i, u, d) {
  let h = s === i,
    f = o.status === "done",
    w = o.status === "failed",
    x = f ? Fe.tick : w ? Fe.cross : String(s + 1),
    S = h ? "permission" : f ? "success" : w ? "error" : "inactive",
    C = o.totalCount > 0 ? `${o.doneCount}/${o.totalCount}` : "",
    T = u === "phases" && h ? `${Fe.pointer} ` : "  ",
    W = ie(T) + ie(x) + 1,
    E = C ? 1 + ie(C) : 0,
    j = Ot(o.title, Math.max(1, d - W - E)),
    F = Math.max(0, d - W - ie(j) - E),
    H = !h && o.status === "not-started",
    N = [
      { text: T, color: h ? "permission" : void 0 },
      { text: x, color: S },
      { text: " " },
      { text: j, color: h ? "permission" : void 0, dimColor: H },
      { text: " ".repeat(F) },
    ];
  if (C) N.push({ text: " " }, { text: C, color: h ? "permission" : "inactive" });
  return N;
}
function Ns(o, s, i, u, d, h, f) {
  let w = u === "agents" && s === i,
    { glyph: x, color: S } = qe(Et(o, f)),
    C = Ot(o.label, h),
    T = " ".repeat(Math.max(0, h - ie(C))),
    W = Math.max(0, d - (h + 4));
  return [
    { text: w ? Fe.pointer : " ", color: "permission" },
    { text: x, color: S },
    { text: " " },
    { text: `${C}${T}`, color: w ? "permission" : void 0, dimColor: !w && Wt(o) },
    { text: " " },
    ...Zo(o, W, w, f),
  ];
}
function js(o, s, i, u, d) {
  let h = s === i,
    { glyph: f, color: w } = qe(Et(o, d)),
    x = Ot(o.label, Math.max(1, u - 4));
  return [
    { text: h ? `${Fe.pointer} ` : "  ", color: "permission" },
    { text: f, color: w },
    { text: " " },
    { text: x, color: h ? "permission" : void 0, dimColor: !h && Wt(o) },
  ];
}
function nr(o) {
  let W = v(41),
    {
      phases: s,
      selectedPhase: i,
      clampedPhase: u,
      clampedAgent: d,
      level: h,
      leftWidth: f,
      rightWidth: w,
      viewport: x,
      workflowActive: S,
      filterLabel: C,
    } = o,
    T = i.agents,
    E,
    j,
    F,
    H,
    N,
    K,
    z,
    Z,
    lt,
    it;
  if (
    W[0] !== T ||
    W[1] !== d ||
    W[2] !== u ||
    W[3] !== C ||
    W[4] !== f ||
    W[5] !== h ||
    W[6] !== s ||
    W[7] !== w ||
    W[8] !== i ||
    W[9] !== x ||
    W[10] !== S
  ) {
    let J = jt(u, s.length, x);
    let ct = jt(d, T.length, x);
    let gt = Dn(T, w - 4);
    let ht = [];
    for (let wt = 0; wt < x; wt++) {
      let pt = J.from + wt;
      let q = ct.from + wt;
      let B = pt < J.to ? Os(s[pt], pt, u, h, f) : [];
      let X;
      if (q < ct.to) X = Ns(T[q], q, d, h, w, gt, S);
      else if (T.length === 0 && wt === 0) X = [{ text: $n(i, C), dimColor: !0 }];
      else X = [];
      ht.push(e(Be, { left: B, right: X, leftWidth: f, rightWidth: w }, wt));
    }
    const dt = i.title;
    let M;
    if (W[21] !== T.length || W[22] !== C)
      (M = xe(T.length, C)), (W[21] = T.length), (W[22] = C), (W[23] = M);
    else M = W[23];
    let G = `${dt} \xB7 ${M}`;
    j = ee;
    Z = !0;
    if (W[24] !== f || W[25] !== G || W[26] !== w)
      (lt = e(Ut, { pos: "top", leftWidth: f, rightWidth: w, leftTitle: "Phases", rightTitle: G })),
        (W[24] = f),
        (W[25] = G),
        (W[26] = w),
        (W[27] = lt);
    else lt = W[27];
    it = ht;
    E = Ut;
    F = "bottom";
    H = f;
    N = w;
    K = s.length > x ? vt(J, s.length) : void 0;
    z = T.length > x ? vt(ct, T.length) : void 0;
    (W[0] = T),
      (W[1] = d),
      (W[2] = u),
      (W[3] = C),
      (W[4] = f),
      (W[5] = h),
      (W[6] = s),
      (W[7] = w),
      (W[8] = i),
      (W[9] = x),
      (W[10] = S),
      (W[11] = E),
      (W[12] = j),
      (W[13] = F),
      (W[14] = H),
      (W[15] = N),
      (W[16] = K),
      (W[17] = z),
      (W[18] = Z),
      (W[19] = lt),
      (W[20] = it);
  } else
    (E = W[11]),
      (j = W[12]),
      (F = W[13]),
      (H = W[14]),
      (N = W[15]),
      (K = W[16]),
      (z = W[17]),
      (Z = W[18]),
      (lt = W[19]),
      (it = W[20]);
  let dt;
  if (W[28] !== E || W[29] !== F || W[30] !== H || W[31] !== N || W[32] !== K || W[33] !== z)
    (dt = e(E, { pos: F, leftWidth: H, rightWidth: N, leftTag: K, rightTag: z })),
      (W[28] = E),
      (W[29] = F),
      (W[30] = H),
      (W[31] = N),
      (W[32] = K),
      (W[33] = z),
      (W[34] = dt);
  else dt = W[34];
  let M;
  if (W[35] !== j || W[36] !== Z || W[37] !== lt || W[38] !== it || W[39] !== dt)
    (M = r(j, { compact: Z, children: [lt, it, dt] })),
      (W[35] = j),
      (W[36] = Z),
      (W[37] = lt),
      (W[38] = it),
      (W[39] = dt),
      (W[40] = M);
  else M = W[40];
  return M;
}
var Ga = 2,
  za = 20,
  qo = qn,
  Bs = 100,
  Js = 250;
function or(o, s, i, u) {
  let W = v(13),
    [d, h] = _(null),
    w = Se(FM)?.setTimeout ?? D1,
    x = O(void 0),
    S = O(0),
    C = O(0),
    T = O(null),
    E,
    j;
  if (W[0] === R)
    (E = () => () => {
      T.current = null;
    }),
      (j = []),
      (W[0] = E),
      (W[1] = j);
  else (E = W[0]), (j = W[1]);
  D(E, j);
  let F;
  if (W[2] !== s || W[3] !== u || W[4] !== w || W[5] !== o)
    (F = () => {
      if (!o || !s) {
        return;
      }
      T.current = { runId: o, agentId: s };
      let H = (S.current = S.current + 1);
      let K = () => {
        Bn(o, s, { promptFramed: u })
          .catch(gc)
          .then((N) => {
            if (H > C.current && T.current?.runId === o && T.current.agentId === s)
              (C.current = H), (x.current = s), h({ agentId: s, transcript: N });
          });
      };
      if (x.current === s) {
        return w(K, Js);
      }
      K();
    }),
      (W[2] = s),
      (W[3] = u),
      (W[4] = w),
      (W[5] = o),
      (W[6] = F);
  else F = W[6];
  let z;
  if (W[7] !== s || W[8] !== u || W[9] !== i || W[10] !== w || W[11] !== o)
    (z = [o, s, i, u, w]),
      (W[7] = s),
      (W[8] = u),
      (W[9] = i),
      (W[10] = w),
      (W[11] = o),
      (W[12] = z);
  else z = W[12];
  if ((D(F, z), !o || !s)) {
    return null;
  }
  if (!d || d.agentId !== s) {
    return "loading";
  }
  return d.transcript;
}
function Bo(o, s) {
  let i = [];
  for (let u of o.split(`
`)) {
    if (u === "") {
      i.push("");
      continue;
    }
    for (let d of rEt(u, Math.max(1, s))) i.push(d);
  }
  return i;
}
function Zs({ lines: o, title: s, body: i, collapsedLines: u, expanded: d, indent: h, width: f }) {
  let w = i.length - u,
    x = w >= 2 ? w : 0,
    S = [{ text: s, bold: !0, dimColor: !0 }];
  if (x > 0)
    S.push({
      text: Ot(` \xB7 ${i.length} lines${d ? "" : ` \xB7 ${JQo} expand`}`, f - ie(s)),
      dimColor: !0,
    });
  o.push(S);
  let C = d || x === 0 ? i : i.slice(0, u);
  for (let T of C) o.push(T);
  if (!d && x > 0) o.push([{ text: Ot(`${h}\u2026 ${x} more ${P(x, "line")}`, f), dimColor: !0 }]);
  return x;
}
function ti(o, s) {
  let i = 0;
  for (let u of s) {
    if (o < u.end) break;
    i += u.growth;
  }
  return o + i;
}
function ei(o, s) {
  let i = 0;
  for (let u of s) {
    let d = u.end + i;
    if (o < d) break;
    if (o < d + u.growth) return u.end;
    i += u.growth;
  }
  return o - i;
}
var In = {
  queued: "Queued",
  running: "Running",
  done: "Completed",
  failed: "Failed",
  skipped: "Skipped",
  blocked: "Blocked",
  interrupted: "Stopped",
};
function ni({ agent: o, status: s, transcript: i, expanded: u, width: d, nowMs: h }) {
  let f = [],
    w = "  ",
    x = Math.max(8, d - 2),
    S = i === "loading" ? null : i,
    { glyph: C, color: T } = qe(s),
    W = [];
  if (o.model != null) W.push(Pcn(o.model, o.fallbackModel));
  if (o.agentType != null) W.push(o.agentType);
  if (o.isolation != null)
    W.push(
      o.isolation === "remote" && o.remoteSessionId ? `cloud ${o.remoteSessionId}` : o.isolation,
    );
  if (o.cached) W.push("from an earlier run");
  if (o.attempt != null && o.attempt > 1) {
    let M =
      o.lastAttemptReason === "throttled"
        ? o.label.endsWith(qLr)
          ? P8n
          : "throttled"
        : o.lastAttemptReason === "user-retry"
          ? "you retried"
          : "stalled";
    W.push(`attempt ${o.attempt} (${M})`);
  }
  let E = ie(C) + 1 + ie(In[s]),
    j = W.length > 0 ? Ot(` \xB7 ${W.join(" \xB7 ")}`, Math.max(0, d - E)) : "";
  f.push([
    { text: C, color: T },
    { text: " " },
    { text: In[s], color: T === "subtle" ? "inactive" : T, bold: !0 },
    ...(j ? [{ text: j, dimColor: !0 }] : []),
  ]);
  let F = [];
  if (o.tokens != null) F.push(`${Fr(o.tokens)} tokens`);
  if (o.toolCalls != null && o.toolCalls > 0)
    F.push(`${o.toolCalls} ${P(o.toolCalls, "tool call")}`);
  if (o.durationMs != null) F.push(Mn(o.durationMs));
  if (s === "queued" && o.queuedAt != null) F.push(`waiting ${Mn(Math.max(0, h - o.queuedAt))}`);
  if (s === "running" && o.lastProgressAt != null) {
    let M = Math.floor((h - o.lastProgressAt) / 1000);
    if (M >= 30) F.push(`idle ${Mn(M * 1000)}`);
  }
  if (F.length > 0) f.push([{ text: Ot(F.join(" \xB7 "), d), dimColor: !0 }]);
  f.push([{ text: "" }]);
  let H = s !== "queued" && S ? S.toolCalls : [],
    N = s === "running",
    K = H.filter((M) => Me(M, N) === "running"),
    z = pe()
      ? H.flatMap((M) =>
          !hs(M.name) || M.result !== null
            ? [M]
            : K.length === 1 && K[0] === M && o.lastToolName != null
              ? [{ ...M, name: o.lastToolName, summary: o.lastToolSummary ?? "", fields: [] }]
              : [],
        )
      : H,
    Z = S?.tasks ?? [],
    lt = Z.length > 0 ? lo({ tasks: Z, expanded: !1, width: d, indent: "  " }) : null,
    it = Z.length > 0 ? lo({ tasks: Z, expanded: !0, width: d, indent: "  " }) : null,
    J = u ? it : lt,
    ct = z.length > 0 || (J?.capped ?? !1),
    gt = i !== "loading" && i?.prompt ? i.prompt : (o.promptPreview ?? ""),
    ht = gt
      ? Bo(gt, x).map((M) => [{ text: "  " + M, dimColor: !0 }])
      : [
          [
            {
              text:
                "  " +
                (s === "queued"
                  ? "Available once the agent starts."
                  : i === "loading"
                    ? "Loading\u2026"
                    : s === "running"
                      ? "Not available yet (agent still running)."
                      : "Transcript not available."),
              dimColor: !0,
            },
          ],
        ],
    wt = Zs({
      lines: f,
      title: "Prompt",
      body: ht,
      collapsedLines: Ga,
      expanded: u,
      indent: "  ",
      width: d,
    }),
    pt = wt > 0 ? wt - 1 : 0,
    q = pt,
    B = [{ end: f.length - (u ? q : 0), growth: pt }];
  if ((f.push([{ text: "" }]), J && lt && it)) {
    for (let G of J.lines) f.push(G);
    let M = it.lines.length - lt.lines.length;
    (q += M), B.push({ end: f.length - (u ? q : 0), growth: M }), f.push([{ text: "" }]);
  }
  if (s !== "queued") {
    let M = z.length - qo,
      G = Math.max(0, M - qo);
    while (pe() && M > G && hs(z[M]?.name)) M--;
    let tt = z.filter((Ct, kt) => kt >= M || Me(Ct, N) === "running"),
      nt = [];
    for (let [Ct, kt] of tt.entries()) {
      if (Ct > 0) nt.push([{ text: "" }]);
      let Xt = Me(kt, N);
      nt.push(...qr({ call: kt, state: Xt, width: d, indent: "  " }));
    }
    let yt = "";
    if (z.length > tt.length)
      yt = ` \xB7 ${tt.length <= qo ? "last " : ""}${tt.length} of ${z.length} tool calls`;
    let qt = Math.max(0, d - ie("Activity")),
      Kt = ` \xB7 ${JQo} expand`;
    if (
      ((yt = !u && ct && ie(yt) + ie(Kt) <= qt ? yt + Kt : Ot(yt, qt)),
      f.push([
        { text: "Activity", bold: !0, dimColor: !0 },
        ...(yt ? [{ text: yt, dimColor: !0 }] : []),
      ]),
      z.length > 0)
    ) {
      if (u) for (let kt of nt) f.push(kt);
      else
        for (let kt of tt) {
          let Xt = Me(kt, N);
          f.push(ao({ call: kt, state: Xt, width: d, indent: "  " }));
        }
      let Ct = nt.length - tt.length;
      (q += Ct), B.push({ end: f.length - (u ? q : 0), growth: Ct });
    } else if (o.lastToolName != null) {
      let Ct = o.lastToolSummary ? `(${o.lastToolSummary})` : "",
        kt = qPe(o.lastToolName);
      f.push([{ text: Ot(`  ${kt}${Ct}`, d), dimColor: !0 }]);
    } else
      f.push([
        { text: `  ${s === "running" ? "No tool calls yet." : "No tool calls."}`, dimColor: !0 },
      ]);
    f.push([{ text: "" }]);
  }
  let X = [];
  switch (s) {
    case "queued":
      X.push([{ text: "  Waiting for an agent slot.", dimColor: !0 }]);
      break;
    case "running":
      X.push([{ text: `${"  "}Still running\u2026`, dimColor: !0 }]);
      break;
    case "interrupted":
      X.push([{ text: "  The workflow stopped before this agent finished.", dimColor: !0 }]);
      break;
    case "skipped":
      X.push([{ text: "  Skipped.", dimColor: !0 }]);
      break;
    case "blocked":
    case "failed": {
      for (let M of Bo(o.error ?? "failed", x)) X.push([{ text: "  " + M, color: "error" }]);
      break;
    }
    case "done": {
      let M = i !== "loading" && i?.finalText ? i.finalText : (o.resultPreview ?? "");
      if (!M) {
        X.push([{ text: "  " + (i === "loading" ? "Loading\u2026" : "(empty)"), dimColor: !0 }]);
        break;
      }
      let G = Lr(M, x);
      if (G) for (let tt of G) X.push([{ text: "  " }, ...tt]);
      else for (let tt of Bo(M, x)) X.push([{ text: "  " + tt }]);
      break;
    }
  }
  let dt = Zs({
    lines: f,
    title: "Outcome",
    body: X,
    collapsedLines: za,
    expanded: u,
    indent: "  ",
    width: d,
  });
  return { lines: f, expandable: wt > 0 || dt > 0 || ct, folds: B, detailExpandable: ct };
}
function rr(o) {
  let W = v(42),
    {
      phase: s,
      clampedAgent: i,
      agentLabel: u,
      detailLines: d,
      cardScroll: h,
      leftWidth: f,
      rightWidth: w,
      viewport: x,
      workflowActive: S,
      filterLabel: C,
    } = o,
    T = s.agents,
    E,
    j,
    F,
    H,
    N,
    K,
    z,
    Z,
    lt,
    it;
  if (
    W[0] !== u ||
    W[1] !== T ||
    W[2] !== h ||
    W[3] !== i ||
    W[4] !== d ||
    W[5] !== C ||
    W[6] !== f ||
    W[7] !== s.title ||
    W[8] !== w ||
    W[9] !== x ||
    W[10] !== S
  ) {
    let J = jt(i, T.length, x);
    let ct = Math.max(0, d.length - x);
    let gt = Mt(h, 0, ct);
    let ht = Math.min(d.length, gt + x);
    let wt = [];
    for (let pt = 0; pt < x; pt++) {
      let q = J.from + pt;
      let B = q < J.to ? js(T[q], q, i, f, S) : [];
      let X = gt + pt;
      let dt = X < ht ? d[X] : [];
      wt.push(e(Be, { left: B, right: dt, leftWidth: f, rightWidth: w }, pt));
    }
    j = ee;
    Z = !0;
    const M = s.title;
    let G;
    if (W[21] !== T.length || W[22] !== C)
      (G = xe(T.length, C)), (W[21] = T.length), (W[22] = C), (W[23] = G);
    else G = W[23];
    const tt = `${M} \xB7 ${G}`;
    if (W[24] !== u || W[25] !== f || W[26] !== w || W[27] !== tt)
      (lt = e(Ut, { pos: "top", leftWidth: f, rightWidth: w, leftTitle: tt, rightTitle: u })),
        (W[24] = u),
        (W[25] = f),
        (W[26] = w),
        (W[27] = tt),
        (W[28] = lt);
    else lt = W[28];
    it = wt;
    E = Ut;
    F = "bottom";
    H = f;
    N = w;
    K = T.length > x ? vt(J, T.length) : void 0;
    z = d.length > x ? vt({ from: gt, to: ht }, d.length) : void 0;
    (W[0] = u),
      (W[1] = T),
      (W[2] = h),
      (W[3] = i),
      (W[4] = d),
      (W[5] = C),
      (W[6] = f),
      (W[7] = s.title),
      (W[8] = w),
      (W[9] = x),
      (W[10] = S),
      (W[11] = E),
      (W[12] = j),
      (W[13] = F),
      (W[14] = H),
      (W[15] = N),
      (W[16] = K),
      (W[17] = z),
      (W[18] = Z),
      (W[19] = lt),
      (W[20] = it);
  } else
    (E = W[11]),
      (j = W[12]),
      (F = W[13]),
      (H = W[14]),
      (N = W[15]),
      (K = W[16]),
      (z = W[17]),
      (Z = W[18]),
      (lt = W[19]),
      (it = W[20]);
  let M;
  if (W[29] !== E || W[30] !== F || W[31] !== H || W[32] !== N || W[33] !== K || W[34] !== z)
    (M = e(E, { pos: F, leftWidth: H, rightWidth: N, leftTag: K, rightTag: z })),
      (W[29] = E),
      (W[30] = F),
      (W[31] = H),
      (W[32] = N),
      (W[33] = K),
      (W[34] = z),
      (W[35] = M);
  else M = W[35];
  let G;
  if (W[36] !== j || W[37] !== Z || W[38] !== lt || W[39] !== it || W[40] !== M)
    (G = r(j, { compact: Z, children: [lt, it, M] })),
      (W[36] = j),
      (W[37] = Z),
      (W[38] = lt),
      (W[39] = it),
      (W[40] = M),
      (W[41] = G);
  else G = W[41];
  return G;
}
function sr(o) {
  let x = v(21),
    { agentLabel: s, position: i, detailLines: u, cardScroll: d, contentWidth: h, viewport: f } = o,
    w = Math.max(0, u.length - f),
    S;
  if (
    x[0] !== s ||
    x[1] !== d ||
    x[2] !== h ||
    x[3] !== u ||
    x[4] !== w ||
    x[5] !== i ||
    x[6] !== f
  ) {
    let C = Mt(d, 0, w);
    let T = Math.min(u.length, C + f);
    let W = [];
    let E = ` \xB7 ${i}`;
    const j = Math.max(1, h - ie(E));
    let F;
    if (x[8] !== s || x[9] !== j) (F = Ot(s, j)), (x[8] = s), (x[9] = j), (x[10] = F);
    else F = x[10];
    let H;
    if (x[11] !== F) (H = { text: F, color: "permission", bold: !0 }), (x[11] = F), (x[12] = H);
    else H = x[12];
    let N;
    if (x[13] !== E) (N = { text: E, dimColor: !0 }), (x[13] = E), (x[14] = N);
    else N = x[14];
    let K;
    if (x[15] !== H || x[16] !== N) (K = [H, N]), (x[15] = H), (x[16] = N), (x[17] = K);
    else K = x[17];
    let z;
    if (x[18] !== h || x[19] !== K)
      (z = e(mt, { contentWidth: h, segs: K }, "title")), (x[18] = h), (x[19] = K), (x[20] = z);
    else z = x[20];
    W.push(z);
    for (let Z = C; Z < T; Z++) W.push(e(mt, { contentWidth: h, segs: u[Z] }, `l-${Z}`));
    for (let lt = T - C; lt < f; lt++)
      W.push(e(mt, { contentWidth: h, segs: [{ text: "" }] }, `pad-${lt}`));
    S = e(Ke, {
      contentWidth: h,
      scrollPosition: u.length > f ? vt({ from: C, to: T }, u.length) : void 0,
      children: W,
    });
    (x[0] = s), (x[1] = d), (x[2] = h), (x[3] = u), (x[4] = w), (x[5] = i), (x[6] = f), (x[7] = S);
  } else S = x[7];
  return S;
}
function qcs({
  workflow: o,
  onDone: s,
  onBack: i,
  onKill: u,
  onSkipAgent: d,
  onRetryAgent: h,
  onPause: f,
  onResume: w,
  initialPhaseIndex: x,
  promptVisibleBelow: S = !1,
}) {
  mc("workflow-detail-dialog");
  let C = et(),
    { availableRows: T, width: W, rows: E } = Ous(S),
    j = gl(),
    F = Math.max(12, W - 4),
    H = Ocn(o),
    N = oe(() => LSi(o), [o.workflowProgress, o.phases]),
    K = oe(() => FSi(N, o.agentCount), [N, o.agentCount]),
    [z, Z] = _(() => (x !== void 0 ? Math.max(0, x) : 0)),
    [lt, it] = _(0),
    [J, ct] = _(x !== void 0 ? "agents" : "phases"),
    [gt, ht] = _(!1),
    [wt, pt] = _({ scroll: 0, expanded: !1 }),
    { scroll: q, expanded: B } = wt,
    [X, dt] = _("all"),
    M = Math.min(z, Math.max(0, N.length - 1)),
    G = N[M],
    tt = o.status === "running",
    nt = oe(() => {
      if (!G || X === "all" || J === "phases") return G;
      return { ...G, agents: G.agents.filter((I) => Et(I, tt) === X) };
    }, [G, X, J, tt]),
    yt = nt ? Math.min(lt, Math.max(0, nt.agents.length - 1)) : 0,
    [qt, Kt] = _(!1),
    Ct = o.script.length > 0,
    kt = oe(() => {
      if (!Ct) return "";
      let I = LO(o.script);
      if (!("error" in I)) return I.meta.name;
      return Rze(o.summary ?? o.description);
    }, [Ct, o.script, o.summary, o.description]),
    Xt = oe(() => $Si(o), [o.script, o.description, o.summary]),
    { name: Yt, subtext: le, stats: ae } = USi(o, Xt, K, H);
  function Bt() {
    pt({ scroll: 0, expanded: !1 });
  }
  function be(I) {
    Z((ft) => Mt(Mt(ft, 0, N.length - 1) + I, 0, N.length - 1)), it(0), Bt();
  }
  function we(I) {
    if (!nt) return;
    it((ft) => Mt(Mt(ft, 0, nt.agents.length - 1) + I, 0, nt.agents.length - 1)), Bt();
  }
  function Ve(I) {
    pt((ft) => ({ ...ft, scroll: Math.max(0, ft.scroll + I) }));
  }
  function ye(I) {
    if (J === "phases") {
      be(I);
      return;
    }
    we(I);
  }
  function Pn() {
    if ((ht(!1), J === "agent")) {
      ct("agents");
      return;
    }
    if (J === "agents") {
      ct("phases");
      return;
    }
    if (i) i();
    else s();
  }
  function di() {
    if (G && G.agents.length > 0) it(0), dt("all"), ct("agents");
  }
  function ui() {
    if (!ot || !G) return;
    if (X !== "all") dt("all"), it(G.agents.indexOf(ot));
    if ((Bt(), ze === "loading")) ht(!0);
    else ct("agent");
  }
  function fi() {
    if (!G || gt) return;
    let I = new Set(G.agents.map((ft) => Et(ft, tt)));
    dt((ft) => {
      let At = Dt.indexOf(ft);
      for (let Jt = 0; Jt < Dt.length; Jt++) {
        At = (At + 1) % Dt.length;
        let Cr = L(Dt, At);
        if (Cr === "all" || I.has(Cr)) break;
      }
      return L(Dt, At);
    }),
      it(0),
      Bt();
  }
  let ot = J !== "phases" && nt ? nt.agents[yt] : void 0,
    Ce = ot ? Et(ot, tt) : void 0,
    ir = !!ot && Wt(ot) && !!ot.agentId && !!d,
    lr = !!ot && Wt(ot) && !!ot.agentId && !!h,
    Ge = W - 7,
    pi = nt ? Math.max(14, ...nt.agents.map((I) => 4 + ie(I.label))) : 14,
    ar = Math.max(12, Math.min(30, pi, Ge - 30)),
    On = Ge - ar,
    Nn = J === "agent" && N.length > 0 && W >= 64 && On >= 30,
    cr = Nn ? On : F,
    ze = or(o.workflowRunId, ot?.agentId, ot?.lastProgressAt, ot?.promptFramed),
    mi = kr(gt ? Bs : null);
  if (gt) {
    if (!ot) ht(!1);
    else if (ze !== "loading" || mi) ht(!1), ct("agent");
  }
  let dr = Ce === "queued" || Ce === "running" ? Math.floor(Date.now() / 1000) * 1000 : 0,
    Te = oe(
      () =>
        J === "agent" && ot && Ce
          ? ni({ agent: ot, status: Ce, transcript: ze, expanded: B, width: cr, nowMs: dr })
          : { lines: [], expandable: !1, folds: [], detailExpandable: !1 },
      [J, ot, Ce, ze, B, cr, dr],
    ),
    Ye = Te.lines;
  function gi() {
    if (ot && Wt(ot) && ot.agentId) d?.(ot.agentId);
  }
  function hi() {
    if (ot && Wt(ot) && ot.agentId) h?.(ot.agentId);
  }
  let jn = o.status === "running" && !!f,
    Fn = o.status === "paused" && !!o.scriptPath && !!o.workflowRunId && !!w,
    ur = o.status === "running" && !!u && J === "phases";
  function xi() {
    if (jn) f?.();
    else if (Fn) w?.(zDi(o));
  }
  let bi = (I) => {
      if (I.ctrl || I.meta) return;
      if (I.key === "j")
        if ((I.preventDefault(), J === "agent")) Ve(1);
        else ye(1);
      else if (I.key === "k")
        if ((I.preventDefault(), J === "agent")) Ve(-1);
        else ye(-1);
      else if (I.key === "return" || I.key === "right") {
        if ((I.preventDefault(), J === "phases")) di();
        else if (J === "agents") ui();
        else if (I.key === "return" && Te.expandable) {
          if (!B && Te.detailExpandable) c("workflow_agent_card_detail");
          let { folds: ft } = Te;
          pt(({ scroll: At, expanded: Jt }) => ({
            expanded: !Jt,
            scroll: Jt ? ei(At, ft) : ti(At, ft),
          }));
        }
      } else if (I.key === "left") I.preventDefault(), Pn();
      else if (I.key === "r" && lr) I.preventDefault(), hi();
      else if (I.key === "x" && ir) I.preventDefault(), gi();
      else if (I.key === "x" && ur) I.preventDefault(), u?.();
      else if (I.key === " ") I.preventDefault(), s();
      else if (I.key === "p" && (jn || Fn)) I.preventDefault(), xi();
      else if (I.key === "f" && J === "agents") I.preventDefault(), fi();
      else if (I.key === "s" && Ct) I.preventDefault(), Kt(!0);
    },
    ke = N.length > 0;
  if (qt)
    return e(TBn, {
      script: o.script,
      defaultName: kt,
      onDone: (I) => {
        if (I) s(I);
        else Kt(!1);
      },
    });
  let Ft = T < 18,
    fr = j ? 0 : 2,
    wi = j ? 1 : 0,
    pr = T - (Ft ? 8 : 11),
    mr = Math.max(1, pr - 3),
    Hn = N.length > mr,
    gr = Hn ? Math.max(1, mr - 1) : N.length,
    yi = Math.max(1, pr - gr - (Hn ? 1 : 0)),
    Qe = jt(M, N.length, gr),
    Ci = Math.max(
      14,
      ...N.map((I, ft) => {
        let At = I.status === "done" ? Fe.tick : I.status === "failed" ? Fe.cross : String(ft + 1),
          Jt = I.totalCount > 0 ? `${I.doneCount}/${I.totalCount}` : "";
        return 2 + ie(At) + 1 + ie(I.title) + (Jt ? 1 + ie(Jt) : 0);
      }),
    ),
    hr = Math.max(12, Math.min(34, Ci, Ge - 24)),
    xr = Ge - hr,
    Ti = J !== "agent" && ke && W >= 64 && xr >= 20,
    Un = Math.max(1, T - (Ft ? 7 : 8)),
    br = Math.max(3, T - (Ft ? 8 : 9)),
    wr = Nn ? Un : br,
    yr = Math.max(0, Ye.length - wr);
  if (q > yr) pt({ scroll: yr, expanded: B });
  let ve = X !== "all" && J !== "phases" ? In[X].toLowerCase() : void 0,
    Ze = [
      [["up", "down"], J === "agent" ? "switch agent" : ke && "navigate"],
      [["j", "k"], J === "agent" && Ye.length > wr && "scroll"],
      ["x", ir ? "stop" : ur && (W < 40 ? "stop" : "stop workflow")],
      ["r", lr && "restart"],
      ["p", jn ? "pause" : Fn && "resume"],
      ["f", J === "agents" && ke && (ve ? `filter (${ve})` : "filter")],
      ["s", Ct && "save"],
      ["enter", J === "agent" ? Te.expandable && (B ? "collapse" : "expand") : ke && "view"],
      ["escape", J !== "phases" || i ? "go back" : "close"],
    ].flatMap(([I, ft]) => (ft ? [{ chord: I, text: rh({ chord: I, action: ft }) }] : []));
  for (let I of ["up", "enter", "s", "f", "p", "r", "j"])
    if (!C && ie(Ze.map((ft) => ft.text).join(" \xB7 ")) >= W)
      Ze = Ze.filter((ft) => ![ft.chord].flat().includes(I));
  let ki = Ze.map((I) => I.text).join(" \xB7 ");
  return e(ud, {
    onKeyDown: bi,
    children: e(Je, {
      title: null,
      hideInputGuide: !0,
      onCancel: Pn,
      keys: [
        { action: "confirm:previous", run: () => ye(-1) },
        { action: "confirm:next", run: () => ye(1) },
      ],
      children: r(g, {
        flexDirection: "column",
        width: W,
        minHeight: Math.max(Ft ? 9 : 13, Math.min(T, E - 5)) - fr,
        maxHeight: Math.max(Ft ? 9 : 12, T) - fr,
        overflowY: "hidden",
        children: [
          !ke
            ? r(de, { children: [e(wo, { children: "No agents yet." }), e(g, { flexGrow: 1 })] })
            : J === "agent" && ot && nt
              ? r(de, {
                  children: [
                    e(Icn, { name: Yt, subtext: le, stats: ae, width: W }),
                    !Ft && e(g, { height: 1 }),
                    Nn
                      ? e(rr, {
                          phase: nt,
                          clampedAgent: yt,
                          agentLabel: ot.label,
                          detailLines: Ye,
                          cardScroll: q,
                          leftWidth: ar,
                          rightWidth: On,
                          viewport: Un,
                          workflowActive: tt,
                          filterLabel: ve,
                        })
                      : e(sr, {
                          agentLabel: ot.label,
                          position: `${yt + 1}/${nt.agents.length}`,
                          detailLines: Ye,
                          cardScroll: q,
                          contentWidth: F,
                          viewport: br,
                        }),
                    e(g, { flexGrow: 1 }),
                  ],
                })
              : Ti && nt
                ? r(de, {
                    children: [
                      e(Icn, { name: Yt, subtext: le, stats: ae, width: W }),
                      !Ft && e(g, { height: 1 }),
                      e(nr, {
                        phases: N,
                        selectedPhase: nt,
                        clampedPhase: M,
                        clampedAgent: yt,
                        level: J === "phases" ? "phases" : "agents",
                        leftWidth: hr,
                        rightWidth: xr,
                        viewport: Un,
                        workflowActive: tt,
                        filterLabel: ve,
                      }),
                      e(g, { flexGrow: 1 }),
                    ],
                  })
                : r(de, {
                    children: [
                      e(Icn, { name: Yt, subtext: le, stats: ae, width: W }),
                      !Ft && e(g, { height: 1 }),
                      N.slice(Qe.from, Qe.to).map((I, ft) => {
                        let At = Qe.from + ft;
                        return e(
                          Ius,
                          {
                            index: At + 1,
                            title: I.title,
                            done: I.doneCount,
                            total: I.totalCount,
                            status: I.status,
                            selected: At === M,
                          },
                          `${At}-${I.title}`,
                        );
                      }),
                      Hn && e(tr, { win: Qe, total: N.length }),
                      e(g, { flexGrow: 1 }),
                      nt
                        ? e(er, {
                            phase: nt,
                            selectedAgent: yt,
                            level: J === "phases" ? "phases" : "agents",
                            contentWidth: F,
                            viewport: yi,
                            tight: Ft,
                            workflowActive: tt,
                            filterLabel: ve,
                          })
                        : null,
                    ],
                  }),
          e(g, {
            marginTop: wi,
            flexShrink: 0,
            children: e(n, {
              dimColor: !0,
              italic: !0,
              wrap: C ? "wrap" : "truncate-end",
              children: ki,
            }),
          }),
        ],
      }),
    }),
  });
}
export { TBn, qcs };
