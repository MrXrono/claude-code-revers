// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, yfe, ce, I, Te, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b, dn, PM, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Nf } from "/$bunfs/root/chunk-8e8ebty4.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Yi } from "/$bunfs/root/chunk-16659z4r.js";
import {
  XEe,
  OVe,
  hZo,
  SAt,
  gZo,
  Fin,
  Dfo,
  _V,
  cU,
  QEe,
  m_e,
  ZEe,
  YXe,
  SZo,
  kWt,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Omd, S, zFe, uyd, fyd, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { cQr } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Mv, GBt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { el } from "/$bunfs/root/chunk-zzvq8wcw.js";
import { V1e, Iht, hyn } from "/$bunfs/root/chunk-dv2z4mbg.js";
import { brr } from "/$bunfs/root/chunk-vd2e1n56.js";
import { _zt } from "/$bunfs/root/chunk-8xm2dqey.js";
import { kXt } from "/$bunfs/root/chunk-hcqt3bna.js";
import { _4 } from "/$bunfs/root/chunk-afpj92cd.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { createWriteStream as rt } from "fs";
import {
  chmod as ot,
  lstat as He,
  mkdir as at,
  readdir as st,
  realpath as te,
  rename as it,
  stat as Z,
  statfs as dt,
  unlink as U,
} from "fs/promises";
import { Readable as Ce } from "stream";
import { pipeline as lt } from "stream/promises";
import { posix as ye } from "path";
import { lstat as et } from "fs/promises";
var tt = 4096,
  W = se(new Map(), (e) => e.clear());
function Ne(e, t, n) {
  if ((W.delete(e), W.set(e, { written: t, renamedByNs: BigInt(n + 1) * 1000000n }), W.size > tt)) {
    let [r] = W.keys();
    if (r !== void 0) W.delete(r);
  }
}
function fe(e) {
  return W.has(e);
}
function nt(e, t) {
  let n = W.get(e);
  if (n === void 0) return 5;
  let { written: r } = n;
  if (r.ino !== t.ino || r.birthtimeNs !== t.birthtimeNs) return 3;
  if (r.size !== t.size || r.mtimeNs !== t.mtimeNs) return 4;
  return t.ctimeNs <= n.renamedByNs ? 1 : 2;
}
var Pe = 1048576;
async function Ae(e, t, n) {
  let r;
  try {
    let w = await et(e, { bigint: !0 });
    if (!w.isFile()) return { replaced: "not_a_file" };
    let R = Number(w.mtimeNs / 1000n) / 1000;
    if (
      ((r = {
        bytes: Number(w.size),
        ageSeconds: Math.max(0, Math.round((Date.now() - R) / 1000)),
        readOnly: (Number(w.mode) & 146) === 0,
        vsPlaced: nt(e, w),
      }),
      r.bytes !== n)
    )
      return { replaced: "different_contents", standing: r };
    if (n > Pe) return { replaced: "same_size_not_compared", standing: r };
    let [d, F] = await Promise.all([Fe(e), Fe(t)]);
    if (d === null || F === null) return { replaced: "unknown", standing: r };
    return { replaced: d.equals(F) ? "same_contents" : "different_contents", standing: r };
  } catch (w) {
    return b(w) === "ENOENT" ? { replaced: "nothing" } : { replaced: "unknown", standing: r };
  }
}
async function Fe(e) {
  let t = await GBt(e);
  try {
    let n = await t.stat();
    if (!n.isFile()) return null;
    let r = await Mv(t, Pe, n.size);
    return r.overLimit ? null : r.bytes;
  } finally {
    await t.close().catch(() => {});
  }
}
var {
    basename: We,
    dirname: K,
    isAbsolute: je,
    join: z,
    normalize: Ge,
    relative: Ve,
    sep: Ye,
  } = ye,
  Me = cU(),
  Be = QEe(),
  Ie = m_e(),
  Le = ZEe(),
  pe = new Set(["connector_download", "browser_download"]),
  ue = {
    cloud_browser: "ccr_stage_file_browser_download",
    desktop_browser: "ccr_stage_file_desktop_browser_download",
  },
  ut = 67108864,
  be = 30000,
  T8a = "connector download not placed: ",
  fId = "browser download not placed: ",
  E1d = `${T8a}tool_container`,
  T1d =
    "a /connector-downloads/ mount_path must be a UUID folder, then a name of 1 to 80 letters, digits, dots, underscores and hyphens that starts with neither a dot nor a hyphen, then a dot and 2 to 5 lower-case letters or digits",
  pId = 16,
  oe = 60000,
  ct = 500,
  Je = "write failed: over_mount_cache_limit",
  _t = 524288000,
  fds = {
    limitMib: 5120,
    lookEveryMs: 3000,
    holdForMs: 90000,
    async usedBytes(e = "/dev/shm/rclone-vfscache") {
      let t = await dt(e);
      return (t.blocks - t.bfree) * t.bsize;
    },
    async serves(e) {
      return kXt(e).then(
        (t) => t === 1702057286,
        () => !1,
      );
    },
  },
  ae = 0,
  xe = new Set();
function Ee(e, t) {
  if (!xe.has(e))
    xe.add(e),
      J("warn", "stage_file_mount_cache_limit_not_applied", {
        why: e,
        ...(t !== void 0 && { code: t }),
      });
}
async function Q(e, t, n, r) {
  if (t <= 0) return !0;
  let w = await fds.usedBytes().catch((R) => (Ee("cache_unreadable", b(R) ?? "unknown"), -1 / 0));
  if (w + ae + e > t) {
    if (await fds.serves(n)) {
      if (r)
        J("info", "stage_file_read_held_back", {
          bytes: e,
          used_bytes: w,
          reserved_bytes: ae,
          limit_bytes: t,
        });
      return !1;
    }
    Ee("not_a_mount");
  }
  if (r) ae += e;
  return !0;
}
var Ke = "STAGE_PARENT_ESCAPE",
  ge = new Set([
    "ENAMETOOLONG",
    "ENOSPC",
    "EDQUOT",
    "EFBIG",
    "EISDIR",
    "ENOTDIR",
    "EINVAL",
    "ELOOP",
    "ENOTEMPTY",
    Ke,
  ]);
function Se(e) {
  return e < 500 && e !== 408 && e !== 429;
}
function A1d(e) {
  return {
    ok: !0,
    ...(e.noop !== void 0 && { noop: e.noop }),
    ...(e.replaced !== void 0 && { replaced: e.replaced }),
  };
}
function X(e, t) {
  let n = Ve(e, t);
  if (n === "" || n === "." || n.split(Ye).includes("..") || je(n)) return null;
  return n;
}
function A8a(e, t = !1) {
  if (e.includes("\x00")) throw Error("mount_path contains null bytes");
  if (!je(e)) throw Error("mount_path must be absolute");
  if (e.split(Ye).includes("..")) throw Error('mount_path must not contain ".." segments');
  let n = Ge(e),
    r = _4(t ? "vouched" : s.CLAUDE_CODE_REMOTE_SESSION_ID, s.CLAUDE_CODE_ENVIRONMENT_KIND),
    w = X(Fin, n);
  if (w !== null && Yi() && r) {
    let _ = V1e(w);
    if (_ !== void 0) throw new _e(_);
    return { dest: z(Ie, w), root: Ie, kind: "home_file", readOnly: !1, neverReplace: !0 };
  }
  if (We(n).startsWith(_V)) throw Error("mount_path names a reserved temporary-file name");
  let R = X(XEe, n);
  if (R !== null)
    return { dest: z(Me, R), root: Me, kind: "upload", readOnly: !0, neverReplace: !1 };
  let d = X(Dfo, n);
  if (d !== null) {
    if (!r) {
      let _ = Error("staging under /outputs/ is only supported on managed remote sessions");
      throw ((_.code = "STAGE_OUTPUTS_UNSUPPORTED_RUNNER"), _);
    }
    return { dest: z(Be, d), root: Be, kind: "output", readOnly: !1, neverReplace: !1 };
  }
  let F = X(OVe, n);
  if (F !== null && r) {
    if (!SAt.test(F)) {
      let _ = Error(
        "a /connector-downloads/ mount_path must be a UUID folder, then a name of 1 to 80 letters, digits, dots, underscores and hyphens that starts with neither a dot nor a hyphen, then a dot and 2 to 5 lower-case letters or digits",
      );
      throw ((_.code = "STAGE_CONNECTOR_DOWNLOAD_MISSHAPED"), _);
    }
    return { dest: z(Le, F), root: Le, kind: "connector_download", readOnly: !0, neverReplace: !1 };
  }
  for (let _ of YXe) {
    let y = X(_.prefix, n);
    if (y === null || !r || (_.savedBy === "cloud_browser" && !t)) continue;
    if (!_.shape.test(y)) {
      let O = Error("browser download not placed: misshaped_path");
      throw ((O.code = "STAGE_BROWSER_DOWNLOAD_MISSHAPED"), O);
    }
    return {
      dest: z(_.root(), y),
      root: _.root(),
      kind: "browser_download",
      readOnly: !0,
      neverReplace: !1,
      savedBy: _.savedBy,
    };
  }
  throw Error(
    "mount_path must be under /uploads/ or /outputs/, under /connector-downloads/ or /desktop-browser-downloads/ on a managed remote session, or under /browser-downloads/ in a tool container",
  );
}
class _e extends Error {
  refusal;
  constructor(e) {
    super("mount_path names a file that may not be written to the home directory");
    this.refusal = e;
  }
}
function C1d(e) {
  let t;
  try {
    t = A8a(e);
  } catch (n) {
    if (b(n) === "STAGE_OUTPUTS_UNSUPPORTED_RUNNER")
      throw Error("add_directory mount_path must be under /uploads/");
    if (!(n instanceof _e)) throw n;
  }
  if (t?.kind !== "upload")
    throw Error("add_directory mount_path must be under /uploads/ and not under /uploads/.home/");
  return t.dest;
}
function ve(e, t) {
  if (!kWt(e, t)) throw ke("dest parent escaped stage root");
}
async function we(e) {
  let t = await He(e).catch((n) => {
    if (dn(n)) return;
    throw n;
  });
  if (t !== void 0 && !t.isDirectory()) throw ke("the downloads root is not a folder");
}
function ft(e, t) {
  if (Nf(e) || Nf(K(t))) throw ke("a folder on the way to dest has a backslash in its name");
}
function ke(e) {
  let t = Error(e);
  return ((t.code = Ke), t);
}
function wrr(e) {
  return `${_V}${Qe(We(e)).slice(0, 16)}.`;
}
async function vdn(e, t) {
  let n = Date.now() - 2 * oe,
    r;
  try {
    r = await st(e);
  } catch {
    return;
  }
  await Promise.all(
    r
      .filter((w) => w.startsWith(t))
      .map(async (w) => {
        let R = z(e, w);
        try {
          if ((await Z(R)).mtimeMs < n) await U(R);
        } catch {}
      }),
  );
}
function C8a(e, t) {
  return e !== null && e.isFile() && (e.mtimeMs >= t || e.ctimeMs >= t);
}
function Ue(e) {
  return De(e) && e.code === "EROFS";
}
function le(e, t) {
  let { kind: n, status: r } = oa(t);
  return {
    kind: n,
    status: r,
    message: `${e} failed: ${n}${r ? ` ${r}` : ""}`,
    ...(n === "http" && r !== void 0 && Se(r) && { permanent: !0 }),
  };
}
async function R1d(e, t, n = "off", r, w = 0, R) {
  if (t === void 0 && !s.CLAUDE_CODE_REMOTE_SESSION_ID)
    return { ok: !1, error: "CLAUDE_CODE_REMOTE_SESSION_ID unset", permanent: !0 };
  if (t !== void 0 && e.filestore_path)
    return { ok: !1, error: "synced documents are not staged here" };
  if (e.filestore_path) {
    if (s.CLAUDE_CODE_ENVIRONMENT_KIND !== void 0)
      return (
        m("ccr_synced_file_stage", "unsupported_runner_kind"),
        l("tengu_stage_file_completed", {
          ok: !1,
          synced_unsupported_runner_kind: !0,
          duration_ms: 0,
        }),
        { ok: !1, error: "synced-file staging not supported on this runner kind" }
      );
    let { inDownloadsFolder: N } = await import("/$bunfs/root/chunk-4awxmden.js");
    if (N(e.filestore_path)) return ie("synced_document");
    let i = e.filestore_path.toLowerCase(),
      g = YXe.findLast(({ prefix: B }) => i.includes(B.slice(1)));
    if (g !== void 0) return de("synced_document", g.savedBy);
    let { stageSyncedFile: h, SYNCED_FILE_ROOT: A } = await import(
      "/$bunfs/root/chunk-5b8gefa4.js"
    );
    return h(
      {
        mount_path: e.mount_path,
        filestore_path: e.filestore_path,
        content_sha256: e.content_sha256,
        expected_local_sha256: e.expected_local_sha256,
      },
      _Id,
      A,
    );
  }
  let d;
  try {
    d = A8a(e.mount_path, t !== void 0);
  } catch (p) {
    if (b(p) === "STAGE_OUTPUTS_UNSUPPORTED_RUNNER")
      m("ccr_stage_file_outputs", "unsupported_runner_kind"),
        l("tengu_stage_file_completed", {
          ok: !1,
          outputs_unsupported_runner_kind: !0,
          duration_ms: 0,
        });
    if (b(p) === "STAGE_CONNECTOR_DOWNLOAD_MISSHAPED")
      m("ccr_stage_file_connector_download", "misshaped_path");
    if (b(p) === "STAGE_BROWSER_DOWNLOAD_MISSHAPED")
      m(ue[SZo(Ge(e.mount_path))?.savedBy ?? "cloud_browser"], "misshaped_path");
    if (p instanceof _e)
      return (L("refused_name", { refusal: p.refusal }), { ok: !0, noop: "refused_name" });
    return { ok: !1, error: p instanceof Error ? p.message : String(p), permanent: !0 };
  }
  if (e.keeps_what_stands && d.kind === "upload") {
    if (fe(d.dest)) return { ok: !0, noop: "already_present" };
    d.keepsWhatStands = !0;
  }
  if (d.kind === "connector_download")
    if (t !== void 0) {
      if (e.connector_checks_made !== !0) return ie("tool_container");
    } else {
      let { stagedConnectorFileStopped: p } = await import("/$bunfs/root/chunk-vyxc6jte.js"),
        N = await p();
      if (N !== void 0) return ie(N);
    }
  if (d.savedBy !== void 0 && t !== void 0) {
    if (e.browser_checks_made !== !0) return de("checks_not_made", d.savedBy);
  } else if (d.savedBy !== void 0) {
    let { browserDownloadStoppedNow: p, readOncePolicyHasLoaded: N } = await import(
        "/$bunfs/root/chunk-vyxc6jte.js"
      ),
      i = await N(p, "policy_pending");
    if (i !== void 0) return de(i, d.savedBy);
    let { recordBrowserDownloadHandedOver: g } = await import("/$bunfs/root/chunk-njd4eq2j.js");
    g(R, d.savedBy);
  }
  if (d.neverReplace && n === "off")
    return (L("home_files_off", {}), { ok: !0, noop: "home_files_off" });
  if (d.neverReplace && e.resync !== void 0)
    return (L("resent_announcement", {}), { ok: !0, noop: "resent_announcement" });
  if (d.neverReplace && e.force !== !1)
    return (L("unchecked_announcement", {}), { ok: !0, noop: "unchecked_announcement" });
  if (d.neverReplace && n === "not_loaded")
    return (L("flag_not_loaded", {}), { ok: !1, error: "the flag for home files has not loaded" });
  let F = d.kind === "output" ? { outputPath: d.dest } : {},
    _ = d.kind === "output" && !e.force ? w * 1048576 : 0;
  if (!e.force && !d.neverReplace)
    try {
      let p = await Z(d.dest);
      if (p.isFile()) {
        if (d.kind === "connector_download") {
          let { noteStagedConnectorDownload: N } = await import("/$bunfs/root/chunk-8ynfzzvg.js");
          N();
        }
        return (
          J("debug", "stage_file_noop_already_present", {}),
          l("tengu_stage_file_completed", { ok: !0, noop_already_present: !0, duration_ms: 0 }),
          { ok: !0, noop: "already_present", ...((await Q(p.size, _, d.root, !1)) && F) }
        );
      }
    } catch {}
  let y = Date.now();
  return (d.kind === "connector_download" && t !== void 0 ? qe : mt)(
    e.mount_path,
    d,
    y,
    t,
    hId(e, r),
    t === void 0 ? e.resync === !0 : void 0,
    _,
    e.force === !0,
  );
}
var ze = se(new Map(), (e) => e.clear());
function mt(e, t, n, r, w, R, d, F) {
  let _ = ze.get(t.root);
  if (_ === void 0) (_ = Hl(pId, gt)), ze.set(t.root, _);
  return _(e, t, n, r, w, R, d, F);
}
function gt(...e) {
  let [t, n, r, w] = e;
  return n.neverReplace ? wt(t, n, r, w) : qe(...e);
}
async function qe(
  e,
  { dest: t, root: n, kind: r, readOnly: w, keepsWhatStands: R, savedBy: d },
  F,
  _,
  y,
  O,
  p,
  N,
) {
  let i = performance.now(),
    g = Math.max(0, Date.now() - F),
    h = () => Math.round(performance.now() - i),
    A = y !== void 0,
    B = r === "upload" && !A && !s.CLAUDE_STAGE_FILE_ROOT,
    D = A ? { in_place: !0 } : {};
  if (r === "connector_download" && _ === void 0) {
    let { connectorFilesStoppedNow: E } = await import("/$bunfs/root/chunk-vyxc6jte.js"),
      P = E();
    if (P !== void 0) return ie(P);
  }
  if (d !== void 0 && _ === void 0) {
    let { browserDownloadStoppedNow: E } = await import("/$bunfs/root/chunk-vyxc6jte.js"),
      P = E();
    if (P !== void 0) return de(P, d);
  }
  let ee = wrr(t),
    v,
    C = z(K(t), `${ee}${Date.now()}.${Math.random().toString(36).slice(2)}`);
  try {
    if ((ft(n, t), pe.has(r))) await we(n);
    await at(K(t), { recursive: !0 });
    let E = await te(n),
      P = await te(K(t));
    if ((ve(E, P), pe.has(r))) await we(n);
    (v = await He(t).catch((Y) => {
      if (b(Y) === "ENAMETOOLONG") throw Y;
      return;
    })),
      await vdn(K(t), ee);
  } catch (E) {
    let P = typeof E === "object" && E !== null && "code" in E ? String(E.code) : "unknown";
    if (B && Ue(E))
      return (
        l("tengu_stage_file_completed", {
          ok: !0,
          noop: !0,
          duration_ms: h(),
          queued_ms: g,
          bytes: 0,
        }),
        J("debug", "stage_file_noop_readonly_mount", { duration_ms: h() }),
        { ok: !0, noop: "readonly_mount" }
      );
    return (
      l("tengu_stage_file_completed", { ok: !1, duration_ms: h(), queued_ms: g, ...D }),
      J("warn", "stage_file_mkdir_failed", { code: P, duration_ms: h(), queued_ms: g }),
      he(r, "mkdir_failed", d),
      { ok: !1, error: `mkdir failed: ${P}`, ...(ge.has(P) && { permanent: !0 }) }
    );
  }
  let j = brr(e);
  if (
    O &&
    j !== void 0 &&
    v?.isFile() &&
    v.nlink === 1 &&
    v.size > 0 &&
    (v.mode & 4095) === 292 &&
    S(Omd, !1) === !0
  )
    return (
      l("tengu_stage_file_completed", {
        ok: !0,
        noop: !0,
        noop_already_present: !0,
        duration_ms: h(),
        queued_ms: g,
        bytes: 0,
      }),
      J("info", "stage_file_noop_resent_attachment", {
        duration_ms: h(),
        queued_ms: g,
        attachment_path_shape: j,
        download_skipped_bytes: v.size,
      }),
      { ok: !0, noop: "already_present" }
    );
  if (r === "connector_download") {
    let { noteStagedConnectorDownload: E } = await import("/$bunfs/root/chunk-8ynfzzvg.js");
    E();
  }
  let Re = async () => {
      if (p === 0) return pds(e, C, _, y);
      let E = 0;
      try {
        return await pds(e, C, _, y, async (P) => {
          let Y = await Q(P, p, n, !0);
          return ((E = Y ? P : 0), Y);
        });
      } finally {
        ae -= E;
      }
    },
    Oe = async () => {
      let E = await Z(t).catch(() => null);
      if (!E?.isFile()) return;
      let P = C8a(E, F);
      if (
        (J("info", P ? "stage_file_noop_newer_local" : "stage_file_shown_by_mount", {
          bytes: E.size,
          duration_ms: h(),
          queued_ms: g,
        }),
        l("tengu_stage_file_completed", {
          ok: !0,
          ...(P ? { noop: !0, bytes: 0 } : { noop_already_present: !0 }),
          duration_ms: h(),
          queued_ms: g,
          outputs_root: !0,
        }),
        c("ccr_stage_file_outputs"),
        P)
      )
        return { ok: !0, noop: "newer_local" };
      return {
        ok: !0,
        noop: "already_present",
        ...((await Q(E.size, p, n, !1)) && { outputPath: t }),
      };
    };
  if (p > 0) {
    let E = await Oe();
    if (E !== void 0) return E;
  }
  let M = p > 0 && !(await Q(0, p, n, !0)) ? { ok: !1, error: Je, heldBackBytes: 0 } : await Re();
  while (!M.ok && M.heldBackBytes !== void 0 && Date.now() - F < fds.holdForMs) {
    await G(fds.lookEveryMs);
    let E = await Oe();
    if (E !== void 0) return E;
    if (await Q(M.heldBackBytes, p, n, !1)) M = await Re();
  }
  if (!M.ok) {
    if ((await U(C).catch(() => {}), B && M.errno === "EROFS"))
      return (
        l("tengu_stage_file_completed", {
          ok: !0,
          noop: !0,
          duration_ms: h(),
          queued_ms: g,
          bytes: 0,
        }),
        J("debug", "stage_file_noop_readonly_mount", { duration_ms: h() }),
        { ok: !0, noop: "readonly_mount" }
      );
    if (
      (l("tengu_stage_file_completed", {
        ok: !1,
        gated: M.gated,
        duration_ms: h(),
        queued_ms: g,
        ...D,
      }),
      M.heldBackBytes !== void 0)
    )
      J("warn", "stage_file_gave_up_over_mount_cache_limit", {
        bytes: M.heldBackBytes,
        duration_ms: h(),
        queued_ms: g,
      }),
        a("ccr_stage_file_outputs", "over_mount_cache_limit");
    else he(r, "fetch_failed", d);
    return {
      ok: !1,
      error: M.error,
      ...((M.permanent === !0 || M.gated === !0 || (M.errno !== void 0 && ge.has(M.errno))) && {
        permanent: !0,
      }),
      ...(M.notFound && { notFound: !0 }),
    };
  }
  let q = M.bytes,
    V = h(),
    { replaced: H, standing: x } = r === "upload" ? await Ae(t, C, q) : {};
  if (R && (H !== "nothing" || fe(t)))
    return (await U(C).catch(() => {}), { ok: !0, noop: "already_present" });
  try {
    if (r === "output") {
      let E = await Z(t).catch(() => null);
      if (C8a(E, F))
        return (
          await U(C).catch(() => {}),
          l("tengu_stage_file_completed", {
            ok: !0,
            noop: !0,
            duration_ms: h(),
            queued_ms: g,
            bytes: 0,
            outputs_root: !0,
          }),
          J("info", "stage_file_noop_newer_local", { duration_ms: h() }),
          c("ccr_stage_file_outputs"),
          { ok: !0, noop: "newer_local" }
        );
    }
    if ((await ot(C, w ? 292 : 420), pe.has(r))) await we(n), ve(await te(n), await te(K(t)));
    if (r !== "upload" || N) await it(C, t);
    else {
      let E = await _zt(C, t);
      if ((await U(C).catch(() => {}), !E))
        return (
          l("tengu_stage_file_completed", {
            ok: !0,
            noop: !0,
            noop_already_present: !0,
            fetch_ms: V,
            duration_ms: h(),
            queued_ms: g,
            bytes: 0,
          }),
          J("info", "stage_file_noop_file_came_before_placing", {
            download_discarded_bytes: q,
            fetch_ms: V,
            duration_ms: h(),
            queued_ms: g,
          }),
          { ok: !0, noop: "already_present" }
        );
    }
  } catch (E) {
    if ((await U(C).catch(() => {}), B && Ue(E)))
      return (
        l("tengu_stage_file_completed", {
          ok: !0,
          noop: !0,
          fetch_ms: V,
          duration_ms: h(),
          queued_ms: g,
          bytes: 0,
        }),
        J("debug", "stage_file_noop_readonly_mount", { duration_ms: h() }),
        { ok: !0, noop: "readonly_mount" }
      );
    let P = typeof E === "object" && E !== null && "code" in E ? String(E.code) : "unknown";
    return (
      l("tengu_stage_file_completed", {
        ok: !1,
        fetch_ms: V,
        duration_ms: h(),
        queued_ms: g,
        bytes: q,
        ...D,
      }),
      J("warn", "stage_file_write_failed", { code: P, duration_ms: h(), queued_ms: g }),
      he(r, "write_failed", d),
      { ok: !1, error: `write failed: ${P}`, ...(ge.has(P) && { permanent: !0 }) }
    );
  }
  if (r === "upload") Ne(t, M.written, Date.now());
  if (
    (l("tengu_stage_file_completed", {
      ok: !0,
      fetch_ms: V,
      duration_ms: h(),
      queued_ms: g,
      bytes: q,
      outputs_root: r === "output",
      ...D,
      replaced: me(H),
      ...(x !== void 0 && { standing_vs_placed_code: x.vsPlaced }),
    }),
    r === "output")
  )
    c("ccr_stage_file_outputs");
  else if (r === "connector_download") c("ccr_stage_file_connector_download");
  else if (d !== void 0) c(ue[d]);
  return (
    J(H === "different_contents" ? "warn" : "info", "stage_file_ok", {
      bytes: q,
      fetch_ms: V,
      duration_ms: h(),
      queued_ms: g,
      root:
        r === "connector_download"
          ? "connector_downloads"
          : d === "cloud_browser"
            ? "browser_downloads"
            : d === "desktop_browser"
              ? "desktop_browser_downloads"
              : r === "upload"
                ? "uploads"
                : "outputs",
      resent: O,
      attachment_path_shape: j,
      ...(H !== void 0 && { replaced: H }),
      ...(x !== void 0 && {
        replaced_bytes: x.bytes,
        replaced_mtime_age_s: x.ageSeconds,
        replaced_read_only: x.readOnly,
        standing_vs_placed_code: x.vsPlaced,
      }),
    }),
    {
      ok: !0,
      ...(H !== void 0 && { replaced: H }),
      ...(x !== void 0 && { standing_vs_placed_code: x.vsPlaced }),
      ...(r === "output" && { outputPath: t }),
    }
  );
}
function ie(e) {
  return (
    m("ccr_stage_file_connector_download", e), { ok: !1, error: `${T8a}${e}`, permanent: !0 }
  );
}
function de(e, t) {
  return (
    m(ue[t], e), { ok: !1, error: `${fId}${e}`, ...(e !== "policy_pending" && { permanent: !0 }) }
  );
}
function he(e, t, n) {
  if (e === "output") m("ccr_stage_file_outputs", t);
  else if (e === "connector_download") m("ccr_stage_file_connector_download", t);
  else if (n !== void 0) m(ue[n], t);
}
function L(e, t) {
  let n =
    e === "flag_not_loaded" || e === "probe_failed" || e === "fetch_failed" || e === "place_failed";
  if (
    (J(n ? "warn" : "info", "stage_file_home", { outcome: e, ...t }),
    l("tengu_stage_file_completed", {
      ok: !n,
      noop: !n && e !== "placed",
      home_root: !0,
      bytes: t.bytes ?? 0,
      duration_ms: t.duration_ms ?? 0,
      queued_ms: t.queued_ms ?? 0,
    }),
    n)
  )
    m("ccr_stage_file_home", e);
  else if (e === "placed" || e === "already_present") c("ccr_stage_file_home");
  else a("ccr_stage_file_home", e);
}
function $e(e, t, n) {
  switch (e.outcome) {
    case "placed":
      return (L(e.outcome, n), { ok: !0, outputPath: t });
    case "already_present":
    case "path_occupied":
      return (L(e.outcome, n), { ok: !0, noop: e.outcome });
    case "refused_name":
      return (L(e.outcome, { refusal: e.refusal, ...n }), { ok: !0, noop: e.outcome });
  }
}
async function wt(e, { dest: t, root: n }, r, w) {
  let R = performance.now(),
    d = Math.max(0, Date.now() - r),
    F = () => ({ duration_ms: Math.round(performance.now() - R), queued_ms: d }),
    _ = Ve(n, t),
    y = z(n, `${wrr(t)}${Date.now()}.${Math.random().toString(36).slice(2)}`);
  try {
    let O = await Iht(n, _);
    if ((await vdn(n, _V), O !== void 0)) return $e(O, t, F());
  } catch (O) {
    let p = b(O) ?? "unknown";
    return (L("probe_failed", { code: p, ...F() }), { ok: !1, error: `mkdir failed: ${p}` });
  }
  try {
    let O = await pds(e, y, w);
    if (!O.ok && !O.gated && w === void 0)
      await U(y).catch(() => {}), await G(ct), (O = await pds(e, y, w));
    if (!O.ok) return (L("fetch_failed", { code: O.errno, ...F() }), { ok: !1, error: O.error });
    return $e(await hyn(y, n, _, void 0), t, { bytes: O.bytes, ...F() });
  } catch (O) {
    let p = b(O) ?? "unknown";
    return (L("place_failed", { code: p, ...F() }), { ok: !1, error: `write failed: ${p}` });
  } finally {
    await U(y).catch(() => {});
  }
}
var mId = "read failed: credential expired";
function ht(e) {
  let t = !1;
  return async () => {
    if (t) return { ok: !1, error: mId };
    return ((t = !0), Xe(e));
  };
}
function Xe(e) {
  let { filestore_jwt: t, filesystem_id: n } = e;
  if (!t || !n) return { ok: !1, error: "list returned incomplete credential", permanent: !0 };
  let r = zFe(e.filestore_url);
  if (e.filestore_url && !r)
    J("warn", "stage_file_filestore_url_rejected", { reason: uyd(e.filestore_url) });
  return { ok: !0, cred: { filestoreJwt: t, filesystemId: n, filestoreUrl: r } };
}
async function Ze(e, t, n) {
  let r = await gId(e, t, n);
  return r.ok ? Xe(r.data) : r;
}
var ne = "/worker/files",
  yt = "x-ccr-connector-download",
  Et = "connector_folder",
  bt = "stage_request_id",
  St = /^stage-file-inplace-req_[0-9A-Za-z_]{1,72}$/;
function hId(e, t) {
  return e.in_place === !0 && typeof t === "string" && St.test(t) ? t : void 0;
}
async function gId(e, t, n) {
  let r = performance.now(),
    w = () => Math.round(performance.now() - r);
  try {
    let { ccrAnswerText: R, ccrNamedSendHeaders: d } = el(),
      F = d?.("files") ?? {},
      _ = R !== void 0 && Object.keys(F).length > 0 && cQr(`${fyd()}${ne}`, "files") ? F : {},
      y = await Qt.get(
        n !== void 0
          ? `${ne}?${Et}=${encodeURIComponent(ye.dirname(n))}`
          : t !== void 0
            ? `${ne}?${bt}=${encodeURIComponent(t)}`
            : ne,
        {
          auth: "session-jwt",
          host: "ccr-session",
          headers: {
            "anthropic-version": "2023-06-01",
            ...(n !== void 0 && { [yt]: hZo.test(n) ? n : ye.dirname(n) }),
            ..._,
          },
          timeout: be,
          signal: e,
          ...(Object.keys(_).length > 0 && { maxRedirects: 0 }),
        },
      );
    if (!y.ok)
      return (
        J("warn", "stage_file_list_gated", { reason: y.reason, duration_ms: w() }),
        { ok: !1, error: `list gated: ${y.reason}`, gated: !0, permanent: !0 }
      );
    if (y.status < 200 || y.status >= 300)
      return (
        J("warn", "stage_file_list_failed", { kind: "http", status: y.status, duration_ms: w() }),
        {
          ok: !1,
          error: `list failed: http ${y.status}`,
          status: y.status,
          ...(Se(y.status) && { permanent: !0 }),
        }
      );
    let { filestore_jwt: O, filesystem_id: p, filestore_url: N } = y.data;
    if (R === void 0 || Object.keys(_).length === 0)
      return { ok: !0, data: { filestore_jwt: O, filesystem_id: p, filestore_url: N } };
    return {
      ok: !0,
      data: {
        filestore_jwt: R(O),
        filesystem_id: R(p),
        filestore_url: N === void 0 ? void 0 : R(N),
      },
    };
  } catch (R) {
    let { kind: d, status: F, message: _, permanent: y } = le("list", R);
    return (
      J("warn", "stage_file_list_failed", { kind: d, status: F, duration_ms: w() }),
      { ok: !1, error: _, status: F, permanent: y }
    );
  }
}
async function kt(e, t, n) {
  try {
    let r = await Qt.post(
      "/v1/filestore/fs/readFileMetadata",
      { filesystem_id: e.filesystemId, path: t },
      {
        auth: "none",
        host: "api",
        baseUrl: e.filestoreUrl,
        headers: { Authorization: `Bearer ${e.filestoreJwt}` },
        timeout: be,
        maxContentLength: 65536,
        signal: n,
        validateStatus: () => !0,
        maxRedirects: 0,
      },
    );
    if (!r.ok) return "gated";
    if (r.status < 200 || r.status >= 300)
      return r.status === 404 &&
        k(r.data) &&
        r.data.code === "not_found" &&
        (r.data.details === void 0 ||
          (Array.isArray(r.data.details) && r.data.details.length === 0))
        ? "not_found"
        : `http_${r.status}`;
    let w = Rt().safeParse(r.data),
      R = w.success ? Number(w.data.file.file.size ?? 0) : NaN;
    return Number.isSafeInteger(R) && R >= 0 ? R : "shape";
  } catch {
    return "no_answer";
  }
}
var Rt = f(() => u({ file: u({ file: u({ size: pt([o(), T()]).optional() }) }) }));
async function pds(e, t, n, r, w) {
  let R = performance.now(),
    d = () => Math.round(performance.now() - R),
    F = n === void 0 ? () => Ze(void 0, r, gZo(e)) : ht(n),
    _ = await F();
  if (!_.ok) return _;
  let y = _.cred;
  for (let O = 0; O <= 1; O++) {
    let p = new AbortController(),
      N = setTimeout((i) => i.abort(Error("readFile stall: no bytes for 60s")), oe, p);
    try {
      if (w !== void 0 && O === 0) {
        let C = await kt(y, e, p.signal);
        if (C !== "not_found") {
          if (typeof C === "string") Ee("no_size", C);
          let j = typeof C === "string" ? _t : C;
          if (!(await w(j))) return (clearTimeout(N), { ok: !1, error: Je, heldBackBytes: j });
        }
        N.refresh();
      }
      let i = await Qt.post(
        "/v1/filestore/fs/readFile",
        { filesystem_id: y.filesystemId, path: e },
        {
          auth: "none",
          host: "api",
          baseUrl: y.filestoreUrl,
          headers: { Authorization: `Bearer ${y.filestoreJwt}` },
          responseType: "stream",
          timeout: 0,
          signal: p.signal,
          validateStatus: () => !0,
        },
      );
      if (!i.ok)
        return (
          clearTimeout(N),
          J("warn", "stage_file_read_gated", { reason: i.reason, duration_ms: d() }),
          { ok: !1, error: `read gated: ${i.reason}`, gated: !0 }
        );
      if (i.status === 401 && O === 0) {
        if ((clearTimeout(N), i.data instanceof Ce)) i.data.destroy();
        if ((J("info", "stage_file_read_remint_jwt", { duration_ms: d() }), (_ = await F()), !_.ok))
          return _;
        y = _.cred;
        continue;
      }
      if (i.status < 200 || i.status >= 300) {
        if ((clearTimeout(N), i.data instanceof Ce)) i.data.destroy();
        return (
          J("warn", "stage_file_read_failed", { kind: "http", status: i.status, duration_ms: d() }),
          {
            ok: !1,
            error: `read failed: http ${i.status}`,
            status: i.status,
            ...(Se(i.status) && { permanent: !0 }),
            ...(i.status === 404 && { notFound: !0 }),
          }
        );
      }
      let g = Number(i.response?.headers["content-length"] ?? -1);
      i.data.on("data", () => N.refresh()),
        await lt(i.data, rt(t, { flags: "wx" })),
        clearTimeout(N);
      let h = await Z(t, { bigint: !0 }),
        A = Number(h.size);
      if (g >= 0 && A !== g)
        return (
          J("warn", "stage_file_read_truncated", { expected: g, got: A, duration_ms: d() }),
          { ok: !1, error: `read truncated: got ${A} of ${g} bytes` }
        );
      let { ino: B, birthtimeNs: D, size: ee, mtimeNs: v } = h;
      return { ok: !0, bytes: A, written: { ino: B, birthtimeNs: D, size: ee, mtimeNs: v } };
    } catch (i) {
      clearTimeout(N);
      let g = typeof i === "object" && i !== null && "code" in i ? String(i.code) : void 0;
      if (g && !("isAxiosError" in i))
        return (
          J("warn", "stage_file_write_failed", { code: g, duration_ms: d() }),
          { ok: !1, error: `write failed: ${g}`, errno: g }
        );
      if (p.signal.aborted)
        return (
          J("warn", "stage_file_read_stalled", { stall_ms: oe, duration_ms: d() }),
          { ok: !1, error: `read stalled: no bytes for ${oe}ms` }
        );
      let { kind: h, status: A, message: B, permanent: D } = le("read", i);
      return (
        J("warn", "stage_file_read_failed", { kind: h, status: A, duration_ms: d() }),
        { ok: !1, error: B, permanent: D }
      );
    }
  }
  throw Error("unreachable: fetchFilestoreToFile retry loop fell through");
}
var Ot = 1048576;
async function yId(e) {
  let t = await Ze(e);
  if (!t.ok) return t;
  let { filestoreJwt: n, filesystemId: r, filestoreUrl: w } = t.cred,
    R = {
      auth: "none",
      host: "api",
      baseUrl: w,
      headers: { Authorization: `Bearer ${n}` },
      timeout: be,
    };
  async function d(_, { maxBytes: y, signal: O } = {}) {
    let p = performance.now(),
      N = () => Math.round(performance.now() - p);
    try {
      let i = await Qt.post(
        "/v1/filestore/fs/readFile",
        { filesystem_id: r, path: _ },
        { ...R, responseType: "arraybuffer", maxContentLength: y ?? ut, signal: O },
      );
      if (!i.ok)
        return (
          J("warn", "stage_file_read_gated", { reason: i.reason, duration_ms: N() }),
          { ok: !1, error: `read gated: ${i.reason}`, gated: !0 }
        );
      if (i.status < 200 || i.status >= 300)
        return (
          J("warn", "stage_file_read_failed", { kind: "http", status: i.status, duration_ms: N() }),
          {
            ok: !1,
            error: `read failed: http ${i.status}`,
            status: i.status,
            ...(i.status === 404 && { notFound: !0 }),
          }
        );
      return { ok: !0, buf: Buffer.from(i.data) };
    } catch (i) {
      let { kind: g, status: h, message: A } = le("read", i);
      return (
        J("warn", "stage_file_read_failed", { kind: g, status: h, duration_ms: N() }),
        {
          ok: !1,
          error: A,
          status: h,
          ...(h === 404 && { notFound: !0 }),
          ...(PM(i) && { tooLarge: !0 }),
        }
      );
    }
  }
  async function F(_, { signal: y, ...O }) {
    let { limit: p } = O,
      N = performance.now();
    try {
      let i = await Qt.post(
        "/v1/filestore/fs/listDirectory",
        { filesystem_id: r, path: _, ...O },
        { ...R, maxContentLength: Ot, signal: y },
      );
      if (!i.ok)
        return (
          re("gated", void 0, N),
          { ok: !1, error: `directory listing gated: ${i.reason}`, gated: !0 }
        );
      if (i.status < 200 || i.status >= 300)
        return (
          re("http", i.status, N),
          {
            ok: !1,
            error: `directory listing failed: http ${i.status}`,
            status: i.status,
            ...(i.status === 404 && { notFound: !0 }),
          }
        );
      let g = Ft().safeParse(i.data);
      if (!g.success)
        return (
          re("shape", i.status, N),
          { ok: !1, error: "directory listing failed: unexpected answer", status: i.status }
        );
      let h = g.data.entries ?? [],
        A = h.slice(0, p),
        B = A.flatMap(({ file: D }) =>
          D?.file === void 0
            ? []
            : {
                path: D.path,
                bytes: D.file.size ?? 0,
                isChatUpload: D.file.metadata?.chat_file_uuid !== void 0,
              },
        );
      return {
        ok: !0,
        files: A.flatMap((D) => D.file?.path ?? []),
        directories: A.flatMap((D) => D.directory?.path ?? []),
        ...(B.length > 0 && { sized: B }),
        more: h.length > p || (g.data.cursor ?? "") !== "",
        ...(g.data.cursor && { cursor: g.data.cursor }),
      };
    } catch (i) {
      let { kind: g, status: h, message: A } = le("directory listing", i);
      return (re(g, h, N), { ok: !1, error: A, status: h, ...(h === 404 && { notFound: !0 }) });
    }
  }
  return { ok: !0, reader: { readBytes: d, listDirectory: F } };
}
function re(e, t, n) {
  J(t === 404 ? "info" : "warn", "stage_file_directory_failed", {
    kind: e,
    status: t,
    duration_ms: Math.round(performance.now() - n),
  });
}
var Ft = f(() =>
  u({
    entries: I(
      u({
        file: u({
          path: o(),
          file: u({
            size: yfe.number().nonnegative().optional(),
            metadata: Te(o(), ce()).nullish(),
          })
            .optional()
            .catch(void 0),
        }).optional(),
        directory: u({ path: o() }).optional(),
      }),
    ).optional(),
    cursor: o().optional(),
  }),
);
async function _Id(e, t = {}) {
  let n = await yId(t.signal);
  return n.ok ? n.reader.readBytes(e, t) : n;
}
export {
  T8a,
  fId,
  E1d,
  T1d,
  pId,
  fds,
  A1d,
  A8a,
  C1d,
  wrr,
  vdn,
  C8a,
  R1d,
  mId,
  hId,
  gId,
  pds,
  yId,
  _Id,
};
