// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { eP, yV, h_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { HA } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { mK, TN } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { zFe, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { o, T, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
import { ZA } from "/$bunfs/root/chunk-sbae8g7x.js";
import { roe, P7, mh } from "/$bunfs/root/chunk-vsyqv80r.js";
import { L4r, DNe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { aYe, pxe } from "/$bunfs/root/chunk-0mx68xqb.js";
import { AGe } from "/$bunfs/root/chunk-kt1h1mw5.js";
import { u6t, hPo } from "/$bunfs/root/chunk-dsq13ze4.js";
import { u3 } from "/$bunfs/root/chunk-0g10ny0e.js";
import { Uhe } from "/$bunfs/root/chunk-cm7q9ne9.js";
import { FG } from "/$bunfs/root/chunk-ex6chwz6.js";
import { $Ne, zid } from "/$bunfs/root/chunk-va8axssx.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { availableParallelism as K } from "os";
import { basename as Z, join as Q, normalize as ee, sep as te } from "path";
var z = new Set(["x-upload-token", "content-type"]),
  q = 4096,
  H = 120000,
  j = 4096,
  W = f(() => u({ sha256: o(), size: T() })),
  I = f(() => u({ error: x("already_used") })),
  Y = {
    400: "put_hash_mismatch",
    403: "put_refused",
    409: "put_already_used",
    410: "put_expired",
    413: "put_size_mismatch",
    429: "put_busy",
    503: "put_busy",
  },
  J = 2,
  X = 2000,
  V = 1e4;
async function N(e, r, i, m, l, _) {
  let w = performance.now(),
    n = zFe(e.url),
    E = n === void 0 ? void 0 : new URL(e.url);
  if (
    n === void 0 ||
    E === void 0 ||
    E.search !== "" ||
    E.hash !== "" ||
    !m.endsWith("/") ||
    !E.pathname.startsWith(m) ||
    !/^[A-Za-z0-9_-]{1,256}$/.test(E.pathname.slice(m.length))
  )
    return "put_url_refused";
  let g = { "content-type": "application/octet-stream" };
  for (let [d, A] of Object.entries(e.headers)) {
    if (!z.has(d.toLowerCase()) || A.length > q || /[^\x20-\x7e]/.test(A))
      return "put_header_refused";
    g[d.toLowerCase()] = A;
  }
  let p,
    O,
    R = `/${E.pathname.slice(1)}`,
    D = {
      auth: "none",
      baseUrl: n,
      headers: g,
      maxRedirects: 0,
      maxBodyLength: r.length,
      maxContentLength: j,
      timeout: H,
      signal: l,
      validateStatus: () => !0,
    },
    P = { ...D, freshConnection: !0 };
  try {
    for (let d = 0; ; d++) {
      let A = performance.now();
      O = void 0;
      let c;
      try {
        c = await Qt.put(R, r, p === void 0 ? D : P);
      } catch (h) {
        let S = mh(h)?.code ?? "";
        if (
          p !== void 0 ||
          l.aborted ||
          !ZA(h) ||
          P7.has(S) ||
          roe.has(S) ||
          (b(h) === "ECONNABORTED" && h instanceof Error && h.cause === void 0)
        )
          throw h;
        (p = FG(h, A)),
          t(
            "[file inputs] upload ended in a transport error: sending it once more on a fresh connection",
          ),
          (c = await Qt.put(R, r, P));
      }
      if (!c.ok)
        return c.reason === "essential-traffic-only" ? "essential_traffic" : "egress_blocked";
      if (
        ((O = c.status),
        c.status === 409 && (d > 0 || p !== void 0) && I().safeParse(c.data).success)
      )
        return;
      if (c.status === 200) {
        let h = W().safeParse(c.data);
        return h.success && h.data.sha256 === i && h.data.size === r.length
          ? void 0
          : "put_bad_answer";
      }
      let U = Y[c.status] ?? "put_failed";
      if (U !== "put_busy" || d === J) return U;
      let F = hh(c.response.headers["retry-after"]);
      if ((await G(F !== void 0 ? Math.min(F, V) : X, l), l.aborted)) return "canceled";
    }
  } catch (d) {
    if (l.aborted) return "canceled";
    return (
      t(
        `[file inputs] upload threw (${Uhe(d)}); its text is not logged, as it can name the file or the upload address`,
        { level: "error" },
      ),
      _?.(FG(d, w)),
      b(d) === "ERR_BAD_RESPONSE" ? "put_bad_answer" : "put_network"
    );
  } finally {
    if (p !== void 0)
      a("mcp_file_input_upload", "put_resent", {
        ...p,
        ...(O !== void 0 && { http_status: O }),
        ...(l.aborted && { cancelled: !0 }),
      });
  }
}
var re = [yV, eP, h_e.attach, h_e.product],
  ne = 8000,
  _Ld = Math.min(4, Math.max(1, K() >> 1)),
  v = se({ notEnded: 0 }, (e) => {
    e.notEnded = 0;
  });
function YRs(e) {
  return s.CLAUDE_CODE_REMOTE === !0 ? AbortSignal.any([e, AbortSignal.timeout(ne)]) : void 0;
}
async function SLd(e, r, i) {
  if (!re.some((_) => e.startsWith(`${_}/`))) return;
  let m;
  if (i.aborted) m = "wait_over";
  else if (v.notEnded >= _Ld) m = "earlier_fsyncs_not_ended";
  else {
    v.notEnded++;
    let _ = pxe(e, r, (n) => n.sync()).finally(() => {
        v.notEnded--;
      }),
      w = await gn(_, i, () => Error("the wait is over")).catch(() => ({
        refusal: i.aborted ? "wait_over" : "threw",
      }));
    m = "refusal" in w ? w.refusal : void 0;
  }
  let l = i.aborted && i.reason?.name !== "TimeoutError";
  if (m !== void 0 && !l)
    t(`[file inputs] did not wait for the file store to take a file on its mount (${m})`, {
      level: "error",
    });
}
var oe = 8388608,
  ae = 1000;
function fPo({
  screen: e,
  maxFileBytes: r,
  maxTotalBytes: i,
  uploadPathPrefix: m,
  namesResolvedPaths: l = !1,
  acceptsOwnJobTmp: _ = !1,
  putsAtOnce: w = 1,
  onRejectedPastScreen: n,
  onPutRequestError: E,
}) {
  return {
    async hash(g, p) {
      let O = YRs(p),
        R = [],
        D = 0;
      for (let P of g) {
        if (p.aborted) return [...R, { path: P, code: "canceled" }];
        let d = await dyn(P, e, r, {
          acceptsOwnJobTmp: _,
          onRejectedPastScreen: n,
          settleUntil: O,
        });
        if ("code" in d) return [...R, l ? d : { path: P, code: d.code }];
        if (((D += d.buf.length), D > i)) return [...R, { path: P, code: "too_large_total" }];
        R.push({ path: P, name: d.name, size: d.buf.length, sha256: d.sha256 });
      }
      return R;
    },
    async put(g, p) {
      let O = !1,
        R = !1,
        D = !1,
        P = $Ne(w),
        d = zid(
          w,
          oe,
          (S, y) => y.length,
          async ({ sha256: S, url: y, headers: B }, C) => {
            if (O) return "canceled";
            let k = "put_failed",
              M = Date.now();
            try {
              k = await N({ url: y, headers: B }, C, S, m, p, E);
            } finally {
              (O ||= k !== void 0), (D ||= Date.now() - M >= ae), (R = !D);
            }
            return k;
          },
        ),
        A = [],
        c,
        U = 0;
      try {
        for (let S of g) {
          let { path: y } = S,
            B = await P.acquire();
          if (!R) await Promise.allSettled(A);
          if (O) break;
          if (p.aborted) {
            c = { path: y, code: "canceled" };
            break;
          }
          let C = await dyn(y, e, r, { acceptsOwnJobTmp: _, onRejectedPastScreen: n });
          if ("code" in C) {
            c = C.code === "resolves_elsewhere" ? { path: y, code: "changed" } : C;
            break;
          }
          if (((U += C.buf.length), U > i)) {
            c = { path: y, code: "too_large_total" };
            break;
          }
          if (C.sha256 !== S.sha256) {
            c = { path: y, code: "changed" };
            break;
          }
          let k = d(S, C.buf)
            .then((M) => (M === void 0 ? { path: y, ok: !0 } : { path: y, code: M }))
            .finally(B);
          k.catch(() => {}), A.push(k);
        }
      } finally {
        await Promise.allSettled(A);
      }
      let F = await Promise.all(A),
        h = F.findIndex((S) => "code" in S);
      return h !== -1 ? F.slice(0, h + 1) : c === void 0 ? F : [...F, c];
    },
  };
}
function ie(e, r) {
  let i = Ca(e);
  if (i === null) return !0;
  return (
    e !== r &&
    L(i) !== L(r) &&
    !(s.CLAUDE_CODE_REMOTE === !0 && AGe(i, r, { product: eP, attach: yV })) &&
    !(Tn() && s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE !== "self_hosted" && AGe(i, r, h_e))
  );
}
function L(e) {
  return DNe(cn(e.length > 1 && e.endsWith(te) ? e.slice(0, -1) : e)).replace(/^[a-z]:/, (r) =>
    r.toUpperCase(),
  );
}
async function Tqn(e, r, i = {}) {
  return (await wLd(e, r, i)) !== void 0;
}
async function wLd(e, r, { fromChat: i = !1, acceptsOwnJobTmp: m = !1 } = {}) {
  let l = await u3(e, r, { readable: hPo(r) || (m && L4r(ee(r))) });
  if (l !== void 0 && l !== "named_fork") return l;
  return !i && [e, r].some((_) => TN(_) || mK(_)) ? "credential_name" : l;
}
async function dyn(
  e,
  r,
  i,
  { followsLinks: m = !1, acceptsOwnJobTmp: l = !1, onRejectedPastScreen: _, settleUntil: w } = {},
) {
  let n = await r(e);
  if (n === void 0) return { path: e, code: "path_rejected" };
  if (
    n.requiredDigest === void 0 &&
    (await Tqn(e, n.realPath, { fromChat: n.fromChat, acceptsOwnJobTmp: l }))
  )
    return (
      t("[file inputs] a path was rejected: a credential, Claude's own, or a named fork"),
      _?.(e, "credential_or_own_file"),
      { path: e, code: "path_rejected" }
    );
  if (!m && ie(e, n.realPath) && !(n.requiredDigest !== void 0 && Ca(e) === Q(HA(), Z(n.realPath))))
    return { path: e, code: "resolves_elsewhere", resolved: n.realPath };
  let E = await aYe(n.realPath);
  if (u6t.test(E)) return { path: e, code: "name_direction" };
  if (w !== void 0) await SLd(n.realPath, i, w);
  let g = await pxe(n.realPath, i, void 0, n.openAt);
  if (!("buf" in g)) return { path: e, code: g.refusal };
  let p = Qe(g.buf);
  if (n.requiredDigest !== void 0 && p !== n.requiredDigest)
    return (_?.(e, "attachment_changed"), { path: e, code: "path_rejected" });
  return { buf: g.buf, name: E, sha256: p };
}
export { _Ld, YRs, SLd, fPo, Tqn, wLd, dyn };
