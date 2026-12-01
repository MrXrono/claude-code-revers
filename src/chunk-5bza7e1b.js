// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { up } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { $z } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { Wa } from "/$bunfs/root/chunk-804xf8p6.js";
import { mle } from "/$bunfs/root/chunk-384qpxma.js";
import { n3, k0t } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { Xun, Qun, pwo, mwo, Djn } from "/$bunfs/root/chunk-rvyrmcm6.js";
import { QD } from "/$bunfs/root/chunk-dgtt0kvm.js";
import { lx } from "/$bunfs/root/chunk-j9f67rh1.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
import { basename as nt, resolve as ee } from "path";
function Bt() {
  return "Sent to Claude on each run. Commands work.";
}
function Rt(ot) {
  return ot.trim() === "" ? null : (k0t(ot).error ?? null);
}
function Et(it) {
  if (it.trim() === "") {
    return;
  }
  let Ce = k0t(it);
  return Ce.error ? void 0 : `${Ce.human} \xB7 ${Ce.cron}`;
}
function Ot(st) {
  return { label: $z(st), value: st };
}
async function pXa(u) {
  return Djn(void 0, u).catch((o) => (i(o), []));
}
function N_i(u) {
  let l = v(66),
    { task: o, onBack: T, onEdit: s, onDone: k, refresh: M, storageV5: h } = u,
    [f, z] = _(!1),
    [c, re] = _(!1),
    y;
  if (l[0] !== f || l[1] !== k || l[2] !== M || l[3] !== h || l[4] !== o)
    (y = async function P() {
      if (f) {
        return;
      }
      z(!0);
      try {
        if (!(await Qun(Ye({ ...o, enabled: !o.enabled }), void 0, h, { existingId: o.id }))) {
          k(ne(o.id), { display: "system" });
          return;
        }
        await M(),
          k(`${o.enabled ? "Disabled" : "Enabled"} scheduled task '${o.id}'.`, {
            display: "system",
          });
      } catch (L) {
        let he = L;
        i(he), k(`Couldn't change the task: ${d(he)}`, { display: "system" });
      }
    }),
      (l[0] = f),
      (l[1] = k),
      (l[2] = M),
      (l[3] = h),
      (l[4] = o),
      (l[5] = y);
  else y = l[5];
  let P = y,
    L;
  if (l[6] !== f || l[7] !== k || l[8] !== M || l[9] !== h || l[10] !== o.id)
    (L = async function w() {
      if (f) {
        return;
      }
      z(!0);
      try {
        await mwo(o.id, void 0, h),
          await M(),
          k(`Removed scheduled task '${o.id}'.`, { display: "system" });
      } catch (b) {
        let U = b;
        t(`Failed to remove scheduled task '${o.id}' from daemon.json: ${d(U)}`, {
          level: "error",
        }),
          k(`Couldn't remove the task: ${d(U)}`, { display: "system" });
      }
    }),
      (l[6] = f),
      (l[7] = k),
      (l[8] = M),
      (l[9] = h),
      (l[10] = o.id),
      (l[11] = L);
  else L = l[11];
  let w = L;
  if (c) {
    let b;
    if (l[12] !== w) (b = () => void w()), (l[12] = w), (l[13] = b);
    else b = l[13];
    let D;
    if (l[14] === R) (D = () => re(!1)), (l[14] = D);
    else D = l[14];
    const g = `'${o.id}' in daemon.json`;
    let B;
    if (l[15] !== g) (B = e(n, { dimColor: !0, children: g })), (l[15] = g), (l[16] = B);
    else B = l[16];
    let I;
    if (l[17] === R)
      (I = r(n, {
        children: [
          "Once the background service reloads its config, this task won't be scheduled again. ",
          pwo,
        ],
      })),
        (l[17] = I);
    else I = l[17];
    let p;
    if (l[18] !== b || l[19] !== B)
      (p = r(lx, {
        title: "Remove task?",
        yes: "Yes, remove",
        risky: !0,
        onYes: b,
        onNo: D,
        children: [B, I],
      })),
        (l[18] = b),
        (l[19] = B),
        (l[20] = p);
    else p = l[20];
    return p;
  }
  const b = o.id;
  let D;
  if (l[21] !== f || l[22] !== s || l[23] !== o || l[24] !== P)
    (D = f
      ? []
      : [
          { label: o.enabled ? "Disable" : "Enable", run: () => void P() },
          { label: "Edit", run: () => s(o) },
          { label: "Remove", run: () => re(!0) },
        ]),
      (l[21] = f),
      (l[22] = s),
      (l[23] = o),
      (l[24] = P),
      (l[25] = D);
  else D = l[25];
  let g;
  if (l[26] !== f) (g = f && e(Ht, { message: "Saving task\u2026" })), (l[26] = f), (l[27] = g);
  else g = l[27];
  const B = o.cron;
  let I;
  if (l[28] !== o.cron) (I = n3(o.cron)), (l[28] = o.cron), (l[29] = I);
  else I = l[29];
  const p = `${B} (${I})`;
  let H;
  if (l[30] !== p) (H = { label: "Cron", value: p }), (l[30] = p), (l[31] = H);
  else H = l[31];
  let x;
  if (l[32] !== o.directory)
    (x = { label: "Directory", value: o.directory }), (l[32] = o.directory), (l[33] = x);
  else x = l[33];
  let K;
  if (l[34] !== o.prompt)
    (K = { label: "Prompt", value: o.prompt }), (l[34] = o.prompt), (l[35] = K);
  else K = l[35];
  const N = o.enabled ? "on" : "off";
  let q;
  if (l[36] !== N) (q = e(Sn, { status: N, withSpace: !0 })), (l[36] = N), (l[37] = q);
  else q = l[37];
  const W = o.enabled ? "enabled" : "disabled";
  let S;
  if (l[38] !== q || l[39] !== W)
    (S = { label: "Status", value: r(n, { children: [q, W] }) }),
      (l[38] = q),
      (l[39] = W),
      (l[40] = S);
  else S = l[40];
  let J;
  if (l[41] !== o.permissionMode)
    (J = $z(o.permissionMode)), (l[41] = o.permissionMode), (l[42] = J);
  else J = l[42];
  let j;
  if (l[43] !== J) (j = { label: "Mode", value: J }), (l[43] = J), (l[44] = j);
  else j = l[44];
  let O;
  if (l[45] !== o.model)
    (O = o.model && { label: "Model", value: o.model }), (l[45] = o.model), (l[46] = O);
  else O = l[46];
  const A = `${o.runTimeoutMinutes}m`;
  let X;
  if (l[47] !== A) (X = { label: "Timeout", value: A }), (l[47] = A), (l[48] = X);
  else X = l[48];
  let Z;
  if (l[49] !== o.maxQueued)
    (Z = { label: "Max queue", value: o.maxQueued }), (l[49] = o.maxQueued), (l[50] = Z);
  else Z = l[50];
  let C;
  if (
    l[51] !== x ||
    l[52] !== K ||
    l[53] !== S ||
    l[54] !== j ||
    l[55] !== O ||
    l[56] !== X ||
    l[57] !== Z ||
    l[58] !== H
  )
    (C = e(Wa, { rows: [H, x, K, S, j, O, X, Z] })),
      (l[51] = x),
      (l[52] = K),
      (l[53] = S),
      (l[54] = j),
      (l[55] = O),
      (l[56] = X),
      (l[57] = Z),
      (l[58] = H),
      (l[59] = C);
  else C = l[59];
  let de;
  if (l[60] !== T || l[61] !== C || l[62] !== D || l[63] !== g || l[64] !== o.id)
    (de = e(QD, { title: b, actions: D, note: g, onClose: T, children: C })),
      (l[60] = T),
      (l[61] = C),
      (l[62] = D),
      (l[63] = g),
      (l[64] = o.id),
      (l[65] = de);
  else de = l[65];
  return de;
}
function F_i(u) {
  let c = v(59),
    {
      defaultDir: o,
      existingIds: T,
      prefill: s,
      modelOptions: k,
      onCancel: M,
      onDone: h,
      onSaved: f,
      storageV5: z,
    } = u,
    re;
  if (c[0] !== k)
    (re = k === void 0 ? [{ label: "default", value: "" }] : k), (c[0] = k), (c[1] = re);
  else re = c[1];
  let l = re,
    y = s !== void 0,
    L;
  if (c[2] !== T || c[3] !== y || c[4] !== s)
    (L = y ? T.filter((he) => he !== s.id) : T), (c[2] = T), (c[3] = y), (c[4] = s), (c[5] = L);
  else L = c[5];
  let P = L;
  const b = s?.prompt ?? "",
    U = s?.cron ?? "",
    w = s?.directory ?? o,
    D = s?.id ?? "",
    g = s?.permissionMode ?? "dontAsk",
    B = s?.model ?? "";
  let I;
  if (c[6] !== b || c[7] !== U || c[8] !== w || c[9] !== D || c[10] !== g || c[11] !== B)
    (I = { prompt: b, schedule: U, dir: w, id: D, permissionMode: g, model: B }),
      (c[6] = b),
      (c[7] = U),
      (c[8] = w),
      (c[9] = D),
      (c[10] = g),
      (c[11] = B),
      (c[12] = I);
  else I = c[12];
  let [p, H] = _(I),
    [x, K] = _(y),
    [N, q] = _(!1),
    W;
  if (c[13] !== o || c[14] !== x)
    (W = function A(S, J) {
      if (S === "id") K(!0);
      H((j) => {
        if (j[S] === J) {
          return j;
        }
        let O = { ...j, [S]: J };
        if (S !== "id" && !x && (S === "prompt" || S === "dir"))
          O.id = se(ee(up(O.dir?.trim() || o)), O.prompt ?? "");
        return O;
      });
    }),
      (c[13] = o),
      (c[14] = x),
      (c[15] = W);
  else W = c[15];
  let A = W,
    X;
  if (c[16] !== l || c[17] !== s)
    (X =
      s?.model && !l.some((Z) => Z.value === s.model)
        ? [...l, { label: s.model, value: s.model }]
        : l),
      (c[16] = l),
      (c[17] = s),
      (c[18] = X);
  else X = c[18];
  let C = X,
    de,
    ze;
  if (c[19] === R)
    (de = {
      type: "text",
      key: "prompt",
      label: "Prompt",
      placeholder: "/babysit-prs",
      required: !0,
      hint: Bt,
    }),
      (ze = {
        type: "text",
        key: "schedule",
        label: "Schedule",
        placeholder: "5m, 2h, 1d  or  */15 * * * *",
        required: !0,
        validate: Rt,
        hint: Et,
      }),
      (c[19] = de),
      (c[20] = ze);
  else (de = c[19]), (ze = c[20]);
  let le;
  if (c[21] !== o)
    (le = { type: "text", key: "dir", label: "Directory", placeholder: o }),
      (c[21] = o),
      (c[22] = le);
  else le = c[22];
  let ae;
  if (c[23] !== P)
    (ae = (Pt) => {
      let De = Pt.trim();
      if (De !== "" && P.includes(De)) {
        return `id '${De}' is already in use`;
      }
      return null;
    }),
      (c[23] = P),
      (c[24] = ae);
  else ae = c[24];
  let ue;
  if (c[25] !== x)
    (ue = () => (x ? void 0 : "Auto-generated from prompt and directory.")),
      (c[25] = x),
      (c[26] = ue);
  else ue = c[26];
  let me;
  if (c[27] !== ae || c[28] !== ue)
    (me = { type: "text", key: "id", label: "ID", validate: ae, hint: ue }),
      (c[27] = ae),
      (c[28] = ue),
      (c[29] = me);
  else me = c[29];
  let Ue;
  if (c[30] === R)
    (Ue = {
      type: "select",
      key: "permissionMode",
      label: "Permission mode",
      options: Xun.map(Ot),
    }),
      (c[30] = Ue);
  else Ue = c[30];
  let ce;
  if (c[31] !== C)
    (ce = (He) =>
      C.find((wt) => wt.value === He)?.description ??
      (He === "" ? "Uses your configured default model." : void 0)),
      (c[31] = C),
      (c[32] = ce);
  else ce = c[32];
  let pe;
  if (c[33] !== C || c[34] !== ce)
    (pe = { type: "select", key: "model", label: "Model", options: C, hint: ce }),
      (c[33] = C),
      (c[34] = ce),
      (c[35] = pe);
  else pe = c[35];
  let Ke;
  if (c[36] !== le || c[37] !== me || c[38] !== pe)
    (Ke = [de, ze, le, me, Ue, pe]), (c[36] = le), (c[37] = me), (c[38] = pe), (c[39] = Ke);
  else Ke = c[39];
  let xe = Ke,
    We;
  if (
    c[40] !== N ||
    c[41] !== o ||
    c[42] !== y ||
    c[43] !== h ||
    c[44] !== f ||
    c[45] !== s ||
    c[46] !== z ||
    c[47] !== p
  )
    (We = async function fe() {
      if (N) {
        return;
      }
      q(!0);
      let Ze = ee(up(p.dir?.trim() || o));
      let _e = k0t(p.schedule ?? "");
      if (_e.cron === void 0) {
        q(!1);
        return;
      }
      let It = p.id?.trim() || se(Ze, p.prompt?.trim() ?? "");
      let jt = p.permissionMode ?? "dontAsk";
      let Ge = p.model?.trim() || void 0;
      let At = {
        id: It,
        cron: _e.cron,
        prompt: p.prompt.trim(),
        directory: Ze,
        enabled: s?.enabled ?? !0,
        permissionMode: jt,
        runTimeoutMinutes: s?.runTimeoutMinutes ?? 30,
        maxQueued: s?.maxQueued ?? 1,
        ...(Ge && { model: Ge }),
      };
      try {
        let Qt = await Qun(At, void 0, z, y ? { existingId: s.id } : void 0);
        if (y && !Qt) {
          h(ne(s.id), { display: "system" });
          return;
        }
        await f();
      } catch (G) {
        let et = G;
        i(et), h(`Couldn't save the task: ${d(et)}`, { display: "system" });
      }
    }),
      (c[40] = N),
      (c[41] = o),
      (c[42] = y),
      (c[43] = h),
      (c[44] = f),
      (c[45] = s),
      (c[46] = z),
      (c[47] = p),
      (c[48] = We);
  else We = c[48];
  let fe = We;
  const G = y ? `Edit '${s.id}'` : "New scheduled task";
  let ke;
  if (c[49] !== fe) (ke = () => void fe()), (c[49] = fe), (c[50] = ke);
  else ke = c[50];
  const Se = y ? "Save changes" : "Create task";
  let tt;
  if (
    c[51] !== xe ||
    c[52] !== M ||
    c[53] !== A ||
    c[54] !== G ||
    c[55] !== ke ||
    c[56] !== Se ||
    c[57] !== p
  )
    (tt = e(mle, {
      title: G,
      subtitle: "Run a prompt on a schedule",
      fields: xe,
      values: p,
      onChange: A,
      onSubmit: ke,
      onCancel: M,
      submitLabel: Se,
    })),
      (c[51] = xe),
      (c[52] = M),
      (c[53] = A),
      (c[54] = G),
      (c[55] = ke),
      (c[56] = Se),
      (c[57] = p),
      (c[58] = tt);
  else tt = c[58];
  return tt;
}
function jcs(u) {
  return u
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
function se(u, o) {
  let T = jcs(nt(u)),
    s = jcs(o.split(/\s+/).slice(0, 4).join(" "));
  return [T, s].filter(Boolean).join("-") || "task";
}
function ne(u) {
  return `Scheduled task '${u}' no longer exists, so nothing was saved. Add it again if you still need it.`;
}
function Ye(u) {
  return {
    id: u.id,
    cron: u.cron,
    prompt: u.prompt,
    directory: u.directory,
    enabled: u.enabled,
    permissionMode: u.permissionMode,
    runTimeoutMinutes: u.runTimeoutMinutes,
    maxQueued: u.maxQueued,
    ...(u.model && { model: u.model }),
  };
}
export { pXa, N_i, F_i, jcs };
