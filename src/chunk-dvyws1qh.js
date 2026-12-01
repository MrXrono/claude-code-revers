// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ys, S, Ve, _e, Qd, mue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, EF, H, d, b, i_, xu, vm, R1, ka, q, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { wi, G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, nm, t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E, yGt } from "/$bunfs/root/chunk-8a7artq4.js";
import { l, dl } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Pa, R_e, fX } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { o, T, x, Te, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { tc, iEd } from "/$bunfs/root/chunk-x6psp7ab.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Sd, Mc, SZ } from "/$bunfs/root/chunk-3az1ma9k.js";
import { H7 } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { aNn } from "/$bunfs/root/chunk-02075ryk.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { P7, Aue, mh } from "/$bunfs/root/chunk-vsyqv80r.js";
import { EMa } from "/$bunfs/root/chunk-1qref4py.js";
import { S_, w_ } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { kwt } from "/$bunfs/root/chunk-2ak4x2h9.js";
import { f7n, V8t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { TJ, x0r } from "/$bunfs/root/chunk-zn2zny2j.js";
import { Pxs, qAr, R6t, Ixs, wIt, x6t, P6t } from "/$bunfs/root/chunk-bzdb4w72.js";
import { yIt } from "/$bunfs/root/chunk-rbqtf9w2.js";
import { T6t, VAr, UPo, Hqn, A6t, cwe, Nqn, C6t } from "/$bunfs/root/chunk-qcterhrz.js";
import { f6e } from "/$bunfs/root/chunk-mvyeenye.js";
import { Wzi, _It, KAr } from "/$bunfs/root/chunk-jdsztvae.js";
import { XAr, BAl } from "/$bunfs/root/chunk-trhs1g76.js";
import { eQ } from "/$bunfs/root/chunk-bd1pw15c.js";
import { e7 } from "/$bunfs/root/chunk-3z3czdbc.js";
import { Cat, m6o, ove } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { po, Akd } from "/$bunfs/root/chunk-ex21e9rz.js";
import { uI, nC, fw, r0, w6, Nz } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { Rl } from "/$bunfs/root/chunk-c966y96e.js";
import { constants as Kr } from "fs";
import {
  access as qr,
  chmod as Yr,
  copyFile as kn,
  lstat as kt,
  mkdir as we,
  readdir as Ze,
  readlink as Sn,
  realpath as gn,
  rename as Se,
  rm as De,
  rmdir as Xr,
  stat as se,
  symlink as _n,
  unlink as le,
  utimes as Zr,
  writeFile as Qr,
} from "fs/promises";
import { homedir as $n } from "os";
import { randomBytes as Tn } from "crypto";
import { basename as Rn, delimiter as Jr, dirname as oe, join as ee, resolve as fe } from "path";
import { createHash as Ue } from "crypto";
import { createReadStream as Bt, createWriteStream as Vt } from "fs";
import { chmod as pr, rm as zt, stat as mr } from "fs/promises";
import { dirname as gr, join as _r } from "path";
import { Readable as hr, Transform as ft } from "stream";
import { pipeline as ze } from "stream/promises";
import { createZstdDecompress as wr } from "zlib";
import { createHash as Wn, randomBytes as jn } from "crypto";
import { constants as rt, createReadStream as Ct, createWriteStream as Hn } from "fs";
import {
  lstat as at,
  mkdir as Pt,
  mkdtemp as Kn,
  open as qn,
  readdir as xt,
  readlink as Yn,
  rm as Re,
  stat as Xn,
  symlink as Zn,
  unlink as Qn,
  utimes as Jn,
  writeFile as er,
} from "fs/promises";
import { join as ie, sep as tr } from "path";
import { pipeline as Nt } from "stream/promises";
import { createZstdDecompress as nr } from "zlib";
import { createHash as Dn, createPublicKey as On, verify as Bn } from "crypto";
function Je() {
  return `-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAp28rSV5I8HmK8CK9GixB
UZR/gtJxeOCsRXO4EJiej40jzBmQA3cWXGosVO82ZfFsRKVTtMC5iB/HH9sxjncr
mYNWGroJNbx29m/FgYQBgkCXT4AfFl6rnnXqRGLZOerj/4AqE4yQ1GZbhBgR55Z7
ro0ieKK8RHYUspBKAFHyWRhCCz6THW6YRbf0p/hG/08TOY6Sj3cJ7/AEoTRf9ZmV
NX1k0KvbUSiVGpGY9OIHWgxRJUF2pArU4o/hk+sqGAgEUh8Bjvjwvz6+quLXPg+y
0Y8Ugb1Fg6BUppam/zydYY/Q/+yNjnuF154gD1jEeeir8R5czs6zUHSbo2yXUpAs
IdWYo5End8vGsluVmFExnUWm/fTVMGoM5Wm3v1VRepMydEnJ+atz4oQdmPQcKNAi
p5GJO2uyk++xFr9CpKvlR5jral92toYV/m+mur3va8ydamWBo/qG7/wt0sdS81Iw
H6lcu0SQ39rgKD+bdoPLv05EqVMYTFRI2QZEsWGYTMs0DOrfCIJFH50qyD0x4sWw
1gEWeG3jDgY8cj2StZz+zjqzUd05CibcCzEAGm1EQg5y9D40tIsAU1OI7bpgQ9V0
lC8lrqE7zJY66UK9Z1daA8jrdDi6migNjHFrXfT3V4QvMthCIO05q05SS3x2G3Zp
IgmI+CePUPB1pDf+lhPkU1MCAwEAAQ==
-----END PUBLIC KEY-----
`;
}
var Tt = Buffer.from("claude-code-manifest-v1\x00"),
  et = "2.1.207",
  Rt = "flag";
var Vn = 1,
  Un = "RSASSA-PKCS1-v1_5-SHA512",
  zn = f(() =>
    u({
      schema: x(Vn),
      algorithm: x(Un),
      signature: o().min(1),
      publicKeySha256: o().regex(/^[0-9a-f]{64}$/),
    }),
  ),
  tt = f(() =>
    Fn({
      version: o(),
      manifestSignatureEnforcement: o().optional(),
      platforms: Te(o(), Fn({ checksum: o(), size: T().optional(), binary: o().optional() })),
    }),
  );
class BF extends A {
  reason;
  verifyThrew;
  constructor(e, n, r = "update", _) {
    super(
      r === "update"
        ? `Release verification failed for Claude Code ${e} (${n}). The update was not installed.`
        : `Release verification failed for the macOS app bundle of Claude Code ${e} (${n}).`,
      "Release manifest signature verification failed",
      n,
    );
    (this.name = "ManifestSignatureError"), (this.reason = n), (this.verifyThrew = _?.verifyThrew);
  }
}
function nt({ manifestBytes: e, sidecar: n, expectedVersion: r, publicKeyPem: _ }) {
  let g = zn().safeParse(n);
  if (!g.success) throw new BF(r, "sidecar_malformed");
  let { signature: h, publicKeySha256: v } = g.data;
  if (Buffer.from(h, "base64").toString("base64") !== h) throw new BF(r, "sidecar_malformed");
  let R;
  try {
    R = On(_);
  } catch {
    throw new BF(r, "key_mismatch");
  }
  let k = Dn("sha256")
    .update(R.export({ type: "spki", format: "der" }))
    .digest("hex");
  if (v !== k) throw new BF(r, "key_mismatch");
  let C = !1,
    P = !1;
  try {
    C = Bn("sha512", Buffer.concat([Tt, e]), R, Buffer.from(h, "base64"));
  } catch {
    (C = !1), (P = !0);
  }
  if (!C) throw new BF(r, "signature_invalid", "update", { verifyThrew: P });
  let L;
  try {
    let I = tt().safeParse(te(e.toString("utf8")));
    L = I.success ? I.data : void 0;
  } catch {
    L = void 0;
  }
  if (!L || L.version !== r) throw new BF(r, "version_mismatch");
  return L;
}
var Gn = f(() => u({ checksum: o().regex(/^[a-f0-9]{64}$/), size: T().int().positive() }));
function At({ platform: e, expectedBinaryName: n, ...r }) {
  let _;
  try {
    _ = nt(r).platforms;
  } catch (v) {
    throw v instanceof BF ? new BF(r.expectedVersion, v.reason, "app_bundle") : v;
  }
  let g = Object.hasOwn(_, e) ? _[e] : void 0;
  if (g === void 0) return;
  if (g.binary !== n) throw new BF(r.expectedVersion, "binary_name_mismatch", "app_bundle");
  if (g.bundle === void 0) return;
  let h = Gn().safeParse(g.bundle);
  if (!h.success) throw new BF(r.expectedVersion, "app_bundle_entry_malformed", "app_bundle");
  return h.data;
}
var Fe = "claude.app",
  rr = 64,
  it = 65536,
  ir = 300000,
  ar = 60000,
  or = 45000,
  sr =
    '=anchor apple generic and identifier "com.anthropic.claude-code" and certificate 1[field.1.2.840.113635.100.6.2.6] exists and certificate leaf[field.1.2.840.113635.100.6.1.13] exists and certificate leaf[subject.OU] = "Q6L2SF6YDW"',
  Oe = {
    env: { PATH: "/usr/bin:/bin", USER_TYPE: "external", NODE_ENV: "production" },
    extendEnv: !1,
    stdin: "ignore",
    maxBuffer: 65536,
    withoutControllingTerminal: !0,
    waitForExitAfterKill: !0,
  },
  cr = new Set([
    "download",
    "unpack",
    "codesign_unavailable",
    "trial_run",
    "too_slow",
    "link",
    "other",
  ]),
  lr = [
    ["invalid Info.plist", "invalid_info_plist"],
    ["a sealed resource is missing or invalid", "sealed_resource"],
    ["invalid signature", "invalid_signature"],
    ["not signed at all", "not_signed"],
    ["unsealed contents", "unsealed_contents"],
    ["detritus not allowed", "disallowed_xattr"],
    ["bundle format", "bundle_format"],
    ["CSSMERR_TP", "not_trusted"],
    [" satisfy ", "requirement_failed"],
    ["internal error in Code Signing", "internal_error"],
    ["errSecInternalComponent", "internal_error"],
    ["No space left on device", "ENOSPC"],
    ["Operation not permitted", "EPERM"],
    ["Permission denied", "EACCES"],
    ["No such file or directory", "ENOENT"],
  ],
  dr =
    /^Command (?:was killed|failed) with (SIG(?:KILL|TERM|ABRT|SEGV|BUS|ILL|TRAP)|E(?:PERM|ACCES|NOENT|AGAIN|MFILE|NOMEM))\b/;
class J extends A {
  reason;
  detail;
  constructor(e, n = {}) {
    super(`Could not install or verify the macOS app bundle (${e})`);
    this.reason = e;
    this.detail = n;
  }
}
function ot(e, n = e.timedOut === !0) {
  return {
    exit_code: e.exitCode,
    timed_out: n,
    error_code:
      me(lr.find(([r]) => e.stderr.includes(r))?.[1]) ??
      i_(dr.exec(e.error ?? "")?.[1]) ??
      w("other"),
  };
}
function ct(e) {
  try {
    let n = Sd(e) ? e.response?.status : void 0;
    return {
      error_code: R1(mh(e)?.code) ?? xu(e),
      http_status: typeof n === "number" ? n : void 0,
    };
  } catch {
    return {};
  }
}
async function st({ versionsDir: e, name: n, version: r }) {
  if (Hqn.exec(n)?.[1] !== r) throw new J("folder_name");
  let _ = ie(e, T6t),
    g = ie(_, n);
  for (let M of [_, g]) {
    let D = await at(M);
    if (!D.isDirectory() || !C6t(D)) throw new J(M === g ? "file_unsafe" : "bundles_folder_unsafe");
  }
  if ((await xt(g)).join() !== Fe) throw new J("file_unexpected");
  let h = [ie(g, Fe)],
    v = 0;
  for (let M = h.pop(); M !== void 0; M = h.pop()) {
    if ((v++, v + h.length > rr)) throw new J("file_unexpected");
    let D = await at(M);
    if (!(D.isDirectory() || (D.isFile() && D.nlink === 1)) || !C6t(D) || (D.mode & 3584) !== 0)
      throw new J("file_unsafe");
    if (D.isDirectory()) {
      let V = M;
      h.push(...(await xt(V)).map((z) => ie(V, z)));
    }
  }
  let R = await qn(
      ie(g, Fe, "Contents", "Info.plist"),
      rt.O_RDONLY | rt.O_NOFOLLOW | rt.O_NONBLOCK,
    ),
    { bytesRead: k, buffer: C } = await R.read(Buffer.alloc(it + 1), 0, it + 1, 0).finally(() =>
      R.close(),
    );
  if (k > it) throw new J("info_plist");
  let P = C.toString("utf8", 0, k).replace(/\s+/g, ""),
    L = {
      CFBundleIdentifier: "com.anthropic.claude-code",
      CFBundleExecutable: "claude",
      CFBundleShortVersionString: r,
    };
  for (let [M, D] of Object.entries(L))
    if (!P.includes(`<key>${M}</key><string>${D}</string>`)) throw new J("info_plist");
  let I = await dt("/usr/bin/codesign", ["--verify", "--deep", "--strict", "-R", sr, ie(g, Fe)], {
    ...Oe,
    cwd: g,
    timeout: ar,
  });
  if (I.exitCode !== 0)
    throw (
      t(
        `codesign ${I.exitCode === void 0 ? "did not finish" : `refused the bundle (exit code ${I.exitCode})`}: ${I.stderr || I.error || "it did not start"}`,
        { level: "warn" },
      ),
      new J(I.exitCode === void 0 ? "codesign_unavailable" : "codesign", ot(I))
    );
}
async function ur({ versionsDir: e, version: n, checksum: r, downloadArchive: _, onStep: g }) {
  g?.("prepare");
  let h = ie(e, T6t),
    v = `${n}@${r.slice(0, 12)}.${jn(4).toString("hex")}`;
  if (!Hqn.test(v)) throw new J("folder_name");
  await Pt(h, { recursive: !0, mode: 448 });
  let R = await at(h);
  if (!R.isDirectory() || !C6t(R)) throw new J("bundles_folder_unsafe");
  let k = await Kn(ie(h, ".staging-")),
    C = ie(h, A6t + v),
    P = Date.now(),
    L = !1;
  try {
    let I = k,
      M = ie(I, "claude.app.tar.zst");
    g?.("download"), await _(M), g?.("decode");
    let D = Wn("sha256");
    if ((await Nt(Ct(M), D), D.digest("hex") !== r)) throw new J("archive_checksum");
    let V = ie(I, "claude.app.tar");
    await Nt(Ct(M), nr(), Hn(V, { flags: "wx" })), await Re(M);
    let z = ie(I, "unpacked");
    await Pt(z, { mode: 448 }), g?.("unpack");
    let N = await dt(
      "/usr/bin/tar",
      [
        "-x",
        "-m",
        "-k",
        "-f",
        V,
        "-C",
        z,
        "--no-same-owner",
        "--no-same-permissions",
        "--no-xattrs",
        "--no-acls",
        "--no-fflags",
        "--no-mac-metadata",
      ],
      { ...Oe, cwd: z, timeout: ir },
    );
    if (N.code !== 0)
      throw (
        t(`Could not unpack the bundle: ${N.stderr || N.error || "tar did not start"}`, {
          level: "warn",
        }),
        new J("unpack", ot(N))
      );
    if (
      (await er(C, "", { flag: "wx" }),
      await R_e(z, ie(h, v)),
      (k = ie(h, v)),
      await Re(I, { recursive: !0, force: !0 }),
      g?.("first_check"),
      await st({ versionsDir: e, name: v, version: n }),
      g?.("trial_run"),
      w_() !== null)
    )
      throw new J("process_wrapper");
    let B = ie(k, UPo),
      O = e7({ cmd: B, prefixArgs: [], target: B }),
      U = AbortSignal.timeout(or),
      j = O.cmd !== B,
      K = await dt(O.cmd, [...O.prefixArgs, "--version"], {
        ...Oe,
        cwd: h,
        env: j
          ? kwt(NS(() => ({ ...process.env })))
          : { ...Oe.env, HOME: s.HOME, TMPDIR: s.TMPDIR },
        abortSignal: U,
        abortEndsProcessGroup: !0,
      });
    if (U.aborted || K.code !== 0 || !K.stdout.startsWith(`${n} `))
      throw (
        (L = U.aborted || K.exitCode === void 0),
        t(
          `The new bundle failed its trial run (${B} --version${j ? ", through the process wrapper" : ""}): ${U.aborted ? "timed out" : `code ${K.code}, printed ${y(K.stdout.slice(0, 80))}`}`,
          { level: "warn" },
        ),
        new J("trial_run", ot(K, U.aborted))
      );
    if (
      (g?.("second_check"),
      await st({ versionsDir: e, name: v, version: n }),
      g?.("link"),
      Date.now() - P > VAr / 2)
    )
      throw new J("too_slow");
    let Q = ie(e, n),
      ae = `${Q}.tmp.${process.pid}.${Date.now()}`;
    try {
      await Qn(C), await Zn(ie(T6t, v, UPo), ae), await Xn(ae), await Pa(ae, Q);
    } catch (Z) {
      throw (
        await Re(ae, { force: !0 }).catch(() => {}),
        t(`Could not link ${Q} to its bundle: ${d(Z)}`, { level: "warn" }),
        new J("link", ct(Z))
      );
    }
    return v;
  } catch (I) {
    if (!nm() && !L)
      await Re(k, { recursive: !0, force: !0 })
        .then(() => Re(C, { force: !0 }))
        .catch(() => {});
    else {
      let M = new Date();
      await Jn(C, M, M).catch(() => {});
    }
    throw I;
  }
}
function lt(e) {
  return e.now() - e.monotonicNow();
}
function It(e, n) {
  let r = lt(e);
  return { clock: e, startTime: e.now(), step: n, startLead: r, stepLead: r, isLogged: !1 };
}
function Be(e, n, r) {
  if (!r.isLogged) (r.isLogged = !0), l("tengu_native_app_bundle_install", Mt(e, n, r));
}
async function fr(e) {
  if (!e.isLogged)
    (e.isLogged = !0), await dl("tengu_native_app_bundle_install", Mt("interrupted", void 0, e));
}
function Mt(e, n, { clock: r, startTime: _, step: g, startLead: h, stepLead: v }) {
  let R = n === void 0 ? void 0 : n instanceof J || n instanceof BF ? n.reason : "other",
    k = n instanceof J ? n.detail : ct(n),
    C = nm(),
    P = lt(r),
    L = (k.exit_code !== void 0 && k.timed_out !== !0) || k.http_status !== void 0,
    I = P - (R === "too_slow" ? h : v) > aNn,
    M = cr.has(R) && !L && ((C && k.timed_out !== void 0) || (I && k.timed_out !== !1));
  return {
    outcome: p(M ? "interrupted" : e),
    reason: me(R),
    step: p(g),
    ...k,
    is_shutting_down: C,
    slept_ms: Math.max(0, Math.round(P - h)),
    os_major: yGt(),
    runs_from_bundle: cwe(process.execPath) !== void 0,
    launcher_configured: S_().length > 0 || w_() !== null,
    latency_ms: r.now() - _,
  };
}
async function Lt({ fetchArchive: e, downloadArchive: n, clock: r = wi, ..._ }) {
  let g = It(r, "manifest");
  using h = Ut(() => fr(g));
  try {
    let v = await e();
    if (v === void 0) {
      Be("release_has_none", void 0, g);
      return;
    }
    let R = await ur({
      ..._,
      checksum: v.checksum,
      onStep: (k) => {
        (g.step = k), (g.stepLead = lt(r));
      },
      downloadArchive: async (k) => {
        try {
          await n(v, k);
        } catch (C) {
          t(`Could not download the app bundle: ${d(C)}`, { level: "warn" });
          let P = C instanceof A ? C.errorClass : void 0;
          throw new J(
            P === "download_checksum" || P === "download_oversize" ? P : "download",
            ct(C),
          );
        }
      },
    });
    return (Be("installed", void 0, g), R);
  } catch (v) {
    t(
      `Could not install ${_.version} as an app bundle; installing the plain binary instead: ${d(v)}`,
      { level: "warn" },
    ),
      Be("failed", v, g);
    return;
  }
}
async function Ae(e, n = wi) {
  let r = It(n, "retained_check");
  try {
    return (await st(e), !0);
  } catch (_) {
    return (
      t(
        `The installed app bundle of ${e.version} did not pass its check; installing the plain binary in its place: ${d(_)}`,
        { level: "warn" },
      ),
      Be("retained_failed", _, r),
      !1
    );
  }
}
async function Ce(e, n) {
  if (E() !== "macos") return;
  let r = await Yn(ie(e, n)).catch(() => ""),
    _ = r.split(tr)[1] ?? "";
  return Hqn.exec(_)?.[1] === n && r === ie(T6t, _, UPo) ? _ : void 0;
}
var yr = "https://downloads.claude.ai/claude-code-releases";
function We() {
  let e = BAl();
  return e === void 0 ? yr : `${e}/claude-code-releases`;
}
var Dt = 30000,
  Ft = 3;
class Fzi extends A {}
function pt(e, n) {
  return SZ(e) ? eQ.get(e, n) : ec.get(e, n);
}
async function vr(e = "latest", n, r) {
  let _ = Date.now(),
    g = 0,
    h;
  try {
    h = await Pxs(
      (C) => (g++, pt(`${n}/${e}`, { timeout: Dt, responseType: "text", signal: C, ...r })),
      {
        attempts: Ft,
        timeoutMs: Dt,
        onRetry: (C, P) => {
          t(
            `Version check failed on attempt ${C}/${Ft}, retrying: ${P instanceof Error ? P.message : String(P)}`,
          );
        },
      },
    );
  } catch (C) {
    let P = Date.now() - _,
      L = C instanceof Error ? C.message : String(C),
      I = ye(C);
    m("update_check", "update_check_binary_repo_failed"),
      l("tengu_version_check_failure", {
        latency_ms: P,
        http_status: I,
        is_timeout: xe(C),
        attempt: g,
        platform: mue(Dr()),
        channel: p(e),
      });
    let M = new A(
      `Failed to fetch version from ${n}/${e} after ${g} attempt(s): ${L}`,
      "Failed to fetch version from binary repo",
    );
    throw (
      t(`Failed to fetch version from ${n}/${e} after ${g} attempt(s): ${L}`, { level: "error" }), M
    );
  }
  let v = Date.now() - _,
    R = h.data.trim(),
    k = R.length;
  if (!Nz(R))
    throw (
      m("update_check", "update_check_binary_repo_invalid_response"),
      new A(
        `Version pointer for ${e} did not return a version (got ${k} bytes)`,
        "Version pointer returned a non-version body",
      )
    );
  if ((l("tengu_version_check_success", { latency_ms: v, attempt: g }), g > 1))
    a("update_check", "update_check_binary_repo_retry");
  else c("update_check");
  return R;
}
async function jAr(e) {
  if (/^v?\d+\.\d+\.\d+(-\S+)?$/.test(e)) {
    let r = e.startsWith("v") ? e.slice(1) : e;
    if (/^99\.99\./.test(r))
      throw new A(
        `Version ${r} is not available for installation. Use 'stable' or 'latest'.`,
        "Test-fixture version rejected outside test builds",
      );
    return r;
  }
  let n = e;
  if (n !== "stable" && n !== "latest" && n !== "rc")
    throw new A(`Invalid channel: ${e}. Use 'latest' or 'stable'`, "Invalid release channel");
  if (n === "rc")
    throw new A(`Invalid channel: ${e}. Use 'stable' or 'latest'`, "Invalid release channel");
  return vr(n, We());
}
var Qa = f(() => u({ dist: u({ integrity: o().min(1), tarball: o().min(1).optional() }) }));
var Er = 120000,
  Pe = 3,
  Gt = 600000,
  Ne = 1e4,
  br = 1000,
  kr = 5,
  Ge = 33000,
  Sr = 2 * Ge;
function $r() {
  return Number(s.CLAUDE_CODE_STALL_TIMEOUT_MS_FOR_TESTING) || Er;
}
function Tr() {
  return Number(s.CLAUDE_CODE_DOWNLOAD_DEADLINE_MS_FOR_TESTING) || Gt;
}
class NPo extends Error {
  constructor() {
    super("Download stalled: no data received for 120 seconds");
    this.name = "StallTimeoutError";
  }
}
function Wt(e) {
  if (Sd(e) && e.response) return !1;
  let n = mh(e)?.code;
  if (n === "ECONNABORTED" || n === "ETIMEDOUT") return !1;
  if (n !== void 0 && (Aue.has(n) || P7.has(n))) return !0;
  return EF(e, "aborted");
}
async function ut(e, n, r, _ = {}, g, h) {
  let v,
    R = !1,
    k = !1;
  for (let C = 1; C <= Pe; C++) {
    let P = new AbortController(),
      L = !1,
      I = !1,
      M,
      D,
      V,
      z = () => {
        if (M) clearTimeout(M), (M = void 0);
        if (D) clearTimeout(D), (D = void 0);
      },
      N = () => {
        if (M) M.refresh();
        else M = setTimeout((B) => B.abort("stall"), $r(), P);
      };
    try {
      N(), (D = setTimeout((Z) => Z.abort("deadline"), Tr(), P));
      let B = await pt(e, { timeout: Gt, responseType: "stream", signal: P.signal, ..._ }),
        O = Ue("sha256"),
        U = g ? Ue("sha256") : void 0,
        j = U ?? O,
        K = 0,
        Q = new ft({
          transform(Z, Y, ne) {
            if ((N(), (K += Z.length), h !== void 0 && K > h)) {
              ne(
                new A(
                  `Download exceeds the signed size of ${h} bytes`,
                  void 0,
                  "download_oversize",
                ),
              );
              return;
            }
            j.update(Z), ne(null, Z);
          },
        });
      if (((V = Vt(r, { highWaterMark: 4194304 })), V.on("drain", N), g)) {
        let Z = 0,
          Y = new ft({
            transform(ne, pe, ue) {
              if (((Z += ne.length), Z > g.decompressedSize)) {
                ue(
                  new A(
                    `Decompressed binary exceeds the manifest size of ${g.decompressedSize} bytes`,
                    "Decompressed binary larger than manifest size",
                  ),
                );
                return;
              }
              O.update(ne), ue(null, ne);
            },
          });
        await ze(B.data, Q, wr(), Y, V, { signal: P.signal });
      } else await ze(B.data, Q, V, { signal: P.signal });
      if (((L = !0), z(), g)) {
        let Z = U?.digest("hex");
        if (Z !== g.checksum)
          throw new A(
            `Checksum mismatch: expected ${g.checksum}, got ${Z} (compressed)`,
            "Checksum mismatch during compressed binary download",
          );
      }
      let ae = O.digest("hex");
      if (ae !== n)
        throw Object.assign(
          new A(
            `Checksum mismatch: expected ${n}, got ${ae}`,
            "Checksum mismatch during binary download",
            "download_checksum",
          ),
          { deterministic: g !== void 0 },
        );
      return ((I = !0), await pr(r, 493), { checksumRetried: R, dropRetried: k });
    } catch (B) {
      z();
      let O = Nr(B)
        ? Object.assign(
            new A(
              `Checksum mismatch: zstd decoder rejected the frame (${b(B)})`,
              "zstd decoder rejected the frame",
            ),
            { cause: B },
          )
        : B;
      if (Sd(O) && O.response?.data instanceof hr) O.response.data.destroy();
      if (V && !I) {
        let Y = V;
        await new Promise((ne) => Y.close(() => ne())),
          await zt(r, { force: !0 }).catch((ne) =>
            t(
              `Failed to remove partial download: ${ne instanceof Error ? ne.message : String(ne)}`,
              { level: "error" },
            ),
          );
      }
      let U = P.signal.aborted ? P.signal.reason : void 0,
        j = U === "deadline",
        K = !j && (U === "stall" || Mc(O));
      if (j)
        throw Object.assign(new A("Download timed out: exceeded the total deadline"), {
          attempt: C,
        });
      let Q = O instanceof Error && O.message.includes("Checksum mismatch"),
        ae = !L && (Wt(O) || mh(O)?.code === "ERR_STREAM_PREMATURE_CLOSE"),
        Z = K ? new NPo() : H(O);
      if (((v = Z), (K || Q || ae) && !Mr(O) && C < Pe)) {
        if (Q) R = !0;
        else if (ae) k = !0;
        t(
          `Download ${Q ? "checksum mismatch" : K ? "stalled" : "connection dropped"} on attempt ${C}/${Pe}, retrying...`,
        ),
          await G(1000);
        continue;
      }
      if (ae) {
        let Y = b(Z);
        throw Object.assign(
          new A(
            `The connection dropped while downloading the update (attempt ${C}/${Pe}: ${Z.message}). Check your network \u2014 proxies sometimes cut off large downloads.`,
            "Connection dropped repeatedly during binary download",
          ),
          { attempt: C, connectionDrop: !0, cause: Z, ...(Y && { code: Y }) },
        );
      }
      throw Object.assign(Z, { attempt: C });
    }
  }
  throw v ?? Error("Download failed after all retries");
}
function jt() {
  if (XAr()) return !0;
  return S("tengu_elegant_pancake", null);
}
function mt(e, n = jt()) {
  return e === "always" ? n !== !1 : n === !0;
}
function Ht() {
  return Rt;
}
function Rr() {
  return mt(Ht());
}
function Ar(e, n) {
  return e === "always" || (e === "flag" && mt("flag", n));
}
async function Kt(
  e,
  n,
  { authConfig: r, signaturePolicy: _, platform: g, startTime: h, purpose: v = "download" },
) {
  let R = v === "download",
    k,
    C,
    P = !1,
    L = FPo(g);
  try {
    let D = await Ie(`${e}/${n}/manifest.json`, {
      timeout: Ne,
      ...r,
      responseType: "arraybuffer",
      maxContentLength: 1048576,
    });
    (P = D.dropRetried), (k = Buffer.from(D.data));
    let V = tt().safeParse(te(k.toString("utf8")));
    if (!V.success)
      throw new A(
        `Manifest for ${n} is not a valid release manifest`,
        "Release manifest failed schema validation",
      );
    C = V.data;
  } catch (D) {
    let V = Date.now() - h,
      z = D instanceof Error ? D.message : String(D);
    if (R) m("update_download", "update_download_manifest_failed");
    throw (
      l("tengu_binary_manifest_fetch_failure", {
        latency_ms: V,
        http_status: ye(D),
        is_timeout: xe(D),
        platform: mue(g),
      }),
      t(`Failed to fetch manifest from ${e}/${n}/manifest.json: ${z}`, { level: "error" }),
      D
    );
  }
  let I = !1,
    M = !1;
  if (_ !== "skip") {
    let D = `${e}/${n}/manifest.json.raw-sig.json`,
      V = Date.now(),
      z,
      N = 1,
      B,
      O;
    try {
      let U = !1;
      try {
        let j = await Ie(
          D,
          { timeout: Ne, ...r, responseType: "json", maxContentLength: 65536 },
          {
            maxAttempts: kr,
            alsoRetry: (K) => {
              let Q = ye(K);
              return Q === void 0 ? xe(K) : Q === 429 || Q >= 500;
            },
            deadline: AbortSignal.timeout(Ge),
          },
        );
        (N = j.attempt), (P ||= j.dropRetried), (O = j.data);
      } catch (j) {
        if (((z = ye(j)), (N = Qt(j) ?? 1), z !== 404))
          throw new BF(
            n,
            z !== void 0
              ? "sidecar_fetch_http_error"
              : Date.now() - V > Sr
                ? "sidecar_fetch_interrupted"
                : xe(j)
                  ? "sidecar_fetch_timeout"
                  : "sidecar_fetch_connection_error",
          );
        if (_ !== "allow-unsigned-legacy") throw new BF(n, "sidecar_missing");
        U = !0;
      }
      if (U)
        a("update_manifest_signature", "unsigned_legacy"),
          t(
            `No manifest signature published for ${n} (predates ${et}); continuing with checksum-only verification`,
            { level: "warn" },
          );
      else {
        let j = nt({ manifestBytes: k, sidecar: O, expectedVersion: n, publicKeyPem: Je() });
        t(`Verified manifest signature for ${n}`);
        let K = j.platforms[g];
        if (K && K.binary !== L) throw new BF(n, "binary_name_mismatch");
        if (((C = j), (I = !0), _ === "require-enforcing-release")) {
          if (
            (await ys().catch(() => null),
            (B = { flag: jt() }),
            !Ar(j.manifestSignatureEnforcement, B.flag))
          )
            throw new BF(n, "release_predates_enforcement");
        }
        (M = !0), c("update_manifest_signature", { attempt: N });
      }
    } catch (U) {
      if (!(U instanceof BF)) throw U;
      let j = Date.now() - V;
      await ys().catch(() => null);
      let K = B ? mt(Ht(), B.flag) : Rr();
      if (
        (l("tengu_binary_manifest_signature_failed", {
          reason: p(U.reason),
          http_status: z,
          attempt: N,
          enforced: K,
          platform: mue(g),
          latency_ms: j,
          purpose: p(v),
          target_version: Qd(n),
          manifest_bytes: I ? void 0 : k.length,
          manifest_sha12: I ? void 0 : Akd(k),
          sidecar_signature_sha12:
            !I &&
            O !== null &&
            typeof O === "object" &&
            "signature" in O &&
            typeof O.signature === "string"
              ? po(O.signature)
              : void 0,
          verify_threw: U.verifyThrew,
          https_proxy: H7() !== void 0,
          extra_ca_certs: Boolean(s.NODE_EXTRA_CA_CERTS),
        }),
        K)
      ) {
        if (U.reason === "release_predates_enforcement")
          a("update_manifest_signature", U.reason),
            t(
              `${n} is signed but predates manifest-signature enforcement; not eligible as a channel target for this client`,
              { level: "warn" },
            );
        else if (U.reason === "sidecar_fetch_interrupted")
          a("update_manifest_signature", U.reason),
            t(
              `Signature sidecar fetch for ${n} was interrupted (process suspended mid-request); will retry on the next update check`,
              { level: "warn" },
            );
        else {
          if ((m("update_manifest_signature", U.reason), R))
            m("update_download", "update_download_manifest_signature");
          t(`Manifest signature check failed for ${D}: ${U.reason}`, { level: "error" });
        }
        throw U;
      }
      a("update_manifest_signature", U.reason),
        t(
          `Manifest signature check failed for ${D}: ${U.reason} (enforcement disabled; continuing)`,
          { level: "warn" },
        );
    }
  }
  return { manifest: C, manifestAuthenticated: I, signatureVerified: M, metadataDropRetried: P };
}
async function Cr(e, n) {
  let _;
  try {
    let { size: g } = await mr(process.execPath);
    if (g !== n.size) return !1;
    let h = Ue("sha256");
    if (
      ((_ = Vt(e, { flags: "wx", highWaterMark: 4194304 })),
      await ze(
        Bt(process.execPath, { end: g - 1, highWaterMark: 4194304 }),
        new ft({
          transform(v, R, k) {
            h.update(v), k(null, v);
          },
        }),
        _,
      ),
      h.digest("hex") !== n.checksum)
    )
      throw Error("checksum mismatch");
    return (l("tengu_binary_copied", {}), !0);
  } catch (g) {
    if (
      (t(`Could not copy the running program, so downloading it: ${d(g)}`),
      l("tengu_binary_copy_failed", { error_code: vm(g) }),
      _)
    ) {
      let h = _;
      await new Promise((v) => h.close(() => v())), await zt(e, { force: !0 }).catch(() => {});
    }
    return !1;
  }
}
async function Pr(e, n, r, { authConfig: _, signaturePolicy: g, appBundleVersionsDir: h }) {
  let v = re();
  await v.rm(n, { recursive: !0, force: !0 });
  let R = f6e(),
    k = FPo(R),
    C = Date.now();
  l("tengu_binary_download_attempt", {});
  let [P, L] = await Promise.all([
      Kt(r, e, { authConfig: _, signaturePolicy: g, platform: R, startTime: C }),
      Ie(`${r}/${e}/manifest.zst.json`, {
        timeout: Ne,
        ..._,
        responseType: "json",
        maxContentLength: 1048576,
      }).catch((Y) => {
        t(`No compressed manifest for ${e}: ${d(Y)}`);
        return;
      }),
    ]),
    { manifest: I, signatureVerified: M } = P,
    D = L?.data,
    V = P.metadataDropRetried || L?.dropRetried === !0,
    z = I.platforms[R];
  if (!z)
    throw (
      m("update_download", "update_download_platform_not_found"),
      l("tengu_binary_platform_not_found", {}),
      new A(
        `Native binaries for ${R} are not available on this release channel (version ${e} ships: ${Object.keys(I.platforms).sort().join(", ")}).`,
        "Native binaries not available for platform on this channel",
      )
    );
  let N = z.checksum,
    B = C;
  if (h !== void 0 && M) {
    let Y,
      ne = await Lt({
        versionsDir: h,
        version: e,
        fetchArchive: () => xr(e, R),
        downloadArchive: async (pe, ue) => {
          Y = await ut(
            `${r}/${e}/${R}/claude.app.tar.zst`,
            pe.checksum,
            ue,
            _ || {},
            void 0,
            pe.size,
          );
        },
      });
    if (ne !== void 0) {
      if (Y?.checksumRetried) a("update_download", "update_download_checksum_retry");
      else if (Y?.dropRetried || V) a("update_download", "update_download_drop_retry");
      else c("update_download");
      return (
        l("tengu_binary_download_success", {
          latency_ms: Date.now() - C,
          compressed: !0,
          app_bundle: !0,
        }),
        { signatureVerified: M, expectedChecksum: N, appBundleName: ne }
      );
    }
    B = Date.now();
  } else if (h !== void 0)
    t(
      `Installing ${e} as the plain binary, not as an app bundle: its manifest did not pass every check`,
    );
  let O = D?.platforms?.[R]?.checksum,
    U = z.size,
    j =
      O !== void 0 && /^[a-f0-9]{64}$/.test(O) && U !== void 0 && Number.isInteger(U) && U > 0
        ? { checksum: O, decompressedSize: U }
        : void 0,
    K = `${r}/${e}/${R}/${k}`;
  await v.mkdir(n);
  let Q = _r(n, k);
  if (
    M &&
    e ===
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION &&
    !(await Axs()) &&
    (await Cr(Q, z))
  )
    return (t(`Copied the running program as ${e}`), { signatureVerified: M, expectedChecksum: N });
  let ae = j !== void 0,
    Z = ae ? `${K}.zst` : K;
  try {
    let Y;
    if (j)
      try {
        Y = await ut(Z, N, Q, _ || {}, j);
      } catch (be) {
        if (ye(be) === void 0 && !Ir(be)) throw be;
        (ae = !1),
          (Z = K),
          t(
            `Compressed binary unusable (${be instanceof Error ? be.message : String(be)}), falling back to ${K}`,
          );
      }
    let { checksumRetried: ne, dropRetried: pe } = Y ?? (await ut(Z, N, Q, _ || {})),
      ue = Date.now() - B;
    if (j && !ae) a("update_download", "update_download_zst_fallback");
    else if (ne) a("update_download", "update_download_checksum_retry");
    else if (pe || V) a("update_download", "update_download_drop_retry");
    else c("update_download");
    return (
      l("tengu_binary_download_success", { latency_ms: ue, compressed: ae }),
      { signatureVerified: M, expectedChecksum: N }
    );
  } catch (Y) {
    let ne = Date.now() - B,
      pe = Y instanceof Error ? Y.message : String(Y),
      ue = pe.includes("Checksum mismatch");
    if (ue) m("update_download", "update_download_checksum_mismatch");
    else if (Y instanceof NPo) m("update_download", "update_download_stall_timeout");
    else if (Lr(Y)) m("update_download", "update_download_connection_drop");
    else m("update_download", "update_download_binary_failed");
    throw (
      l("tengu_binary_download_failure", {
        latency_ms: ne,
        http_status: ye(Y),
        is_timeout: xe(Y),
        is_checksum_mismatch: ue,
        attempt: Qt(Y),
        platform: mue(R),
        compressed: ae,
      }),
      t(`Failed to download binary from ${Z}: ${pe}`, { level: "error" }),
      Y
    );
  }
}
function qt(e, { explicitVersionRequested: n, requireEnforcingRelease: r }) {
  return r ? "require-enforcing-release" : n && r0(e, et) ? "allow-unsigned-legacy" : "require";
}
async function Yt(e, n, r) {
  let _ = f6e(),
    {
      manifest: g,
      manifestAuthenticated: h,
      signatureVerified: v,
    } = await Kt(We(), e, {
      signaturePolicy: qt(e, r),
      platform: _,
      startTime: Date.now(),
      purpose: "reverify",
    }),
    R = gr(n),
    k = await Ce(R, e);
  if (k !== void 0)
    return {
      signatureVerified: v,
      binaryMatches: await Ae({ versionsDir: R, name: k, version: e }),
      expectedChecksum: void 0,
      appBundleName: k,
    };
  if (!h)
    return (
      t(
        `Manifest for retained ${e} is unauthenticated; activating the retained copy without a checksum comparison`,
        { level: "warn" },
      ),
      { signatureVerified: !1, binaryMatches: !0, expectedChecksum: void 0 }
    );
  let C = g.platforms[_]?.checksum,
    P = C !== void 0 && (await He(n, C));
  if (!P) t(`Retained ${e} does not match its signed manifest checksum; re-downloading`);
  return { signatureVerified: v, binaryMatches: P, expectedChecksum: C };
}
function _t() {
  return ve() === "firstParty" && !gt();
}
async function xr(e, n) {
  if (!_t()) return;
  let r = `${We()}/${e}/manifest.zst.json`,
    [_, g] = await Promise.all([
      Ie(
        r,
        { timeout: Ne, responseType: "arraybuffer", maxContentLength: 1048576 },
        { deadline: AbortSignal.timeout(Ge) },
      ),
      Ie(
        `${r}.raw-sig.json`,
        { timeout: Ne, responseType: "json", maxContentLength: 65536 },
        { deadline: AbortSignal.timeout(Ge) },
      ),
    ]);
  return At({
    manifestBytes: Buffer.from(_.data),
    sidecar: g.data,
    expectedVersion: e,
    publicKeyPem: Je(),
    platform: n,
    expectedBinaryName: `${FPo(n)}.zst`,
  });
}
function Xt(e) {
  if (!Sd(e) || e.response) return !1;
  let n = mh(e)?.code;
  return n !== void 0 && (P7.has(n) || n === "ETIMEDOUT");
}
async function je(e) {
  let n = Ue("sha256");
  return (await ze(Bt(e), n), n.digest("hex"));
}
async function He(e, n) {
  try {
    return (await je(e)) === n;
  } catch (r) {
    return (t(`Could not hash ${e} (${b(r) ?? H(r).name}); treating as mismatched`), !1);
  }
}
async function Zt(
  e,
  n,
  { explicitVersionRequested: r, requireEnforcingRelease: _, appBundleVersionsDir: g },
) {
  let {
    signatureVerified: h,
    expectedChecksum: v,
    appBundleName: R,
  } = await Pr(e, n, We(), {
    signaturePolicy: qt(e, { explicitVersionRequested: r, requireEnforcingRelease: _ }),
    appBundleVersionsDir: g,
  });
  return { downloadType: "binary", signatureVerified: h, expectedChecksum: v, appBundleName: R };
}
function ye(e) {
  if (Sd(e) && e.response) return e.response.status;
  return;
}
function xe(e) {
  if (e instanceof NPo) return !0;
  if (Mc(e)) return !0;
  if (Sd(e) && (e.code === "ECONNABORTED" || e.code === "ETIMEDOUT")) return !0;
  if (e !== null && typeof e === "object" && "code" in e && e.code === "ETIMEDOUT") return !0;
  let n = (e instanceof Error ? e.message : String(e)).toLowerCase();
  return n.includes("timeout") || n.includes("timed out");
}
function Nr(e) {
  let n = b(e);
  return n?.startsWith("ZSTD_error_") === !0 || n === "Z_BUF_ERROR";
}
function Ir(e) {
  let n = e instanceof Error ? e.message : String(e);
  return n.includes("Checksum mismatch") || n.includes("exceeds the manifest size");
}
function Mr(e) {
  return e !== null && typeof e === "object" && "deterministic" in e && e.deterministic === !0;
}
function Lr(e) {
  return e !== null && typeof e === "object" && "connectionDrop" in e && e.connectionDrop === !0;
}
function Qt(e) {
  if (e !== null && typeof e === "object" && "attempt" in e && typeof e.attempt === "number")
    return e.attempt;
  return;
}
function Dr() {
  try {
    return f6e();
  } catch {
    return "unknown";
  }
}
async function Ie(e, n, { maxAttempts: r = Pe, alsoRetry: _, deadline: g } = {}) {
  let h = !1,
    v;
  for (let R = 1; ; R++)
    try {
      return { data: (await pt(e, { ...n, signal: g })).data, attempt: R, dropRetried: h };
    } catch (k) {
      let C = Object.assign((g?.aborted && Mc(k) && v) || H(k), { attempt: R }),
        P = Wt(C);
      if (R >= r || g?.aborted || !(P || _?.(C))) throw C;
      if (
        ((v = C),
        (h ||= P),
        await G(Rl({ attempt: R, baseMs: br, jitter: { kind: "symmetric", ratio: 0.25 } }), g),
        g?.aborted)
      )
        throw C;
      t(`Fetch of ${e} failed on attempt ${R}/${r} (${ye(C) ?? "no response"}), retrying...`);
    }
}
import {
  lstat as Ke,
  readdir as Fr,
  realpath as en,
  rm as Jt,
  stat as Or,
  unlink as Br,
} from "fs/promises";
import { join as Ee, sep as de } from "path";
var Vr = /^\.staging-[A-Za-z0-9]+$/;
async function tn(e, n) {
  let r = Ee(e, T6t),
    _,
    g;
  try {
    if (((g = await Ke(r)), !g.isDirectory() || !C6t(g)))
      return (
        t(`Not cleaning up ${r}: it must be a real folder that you own and only you can write`, {
          level: "warn",
        }),
        "refused"
      );
    _ = await Fr(r);
  } catch (P) {
    return (t(`Could not list ${r} to clean it up: ${d(P)}`), dn(P) ? 0 : "unreadable");
  }
  let h = "",
    v = !0;
  if (n !== void 0)
    try {
      h = await en(n.launcherPath);
    } catch (P) {
      if (((v = dn(P)), !v))
        t(
          `Keeping every app bundle in this cleanup: could not follow the launcher link ${n.launcherPath}: ${d(P)}`,
          { level: "warn" },
        );
    }
  let R = Date.now(),
    k = 0,
    C = new Set();
  for (let P of _) {
    if (C.has(P)) continue;
    let L = Hqn.exec(P)?.[1],
      I = P.startsWith(A6t) ? P.slice(A6t.length) : void 0;
    if (L === void 0 && !Vr.test(P) && !(I !== void 0 && Hqn.test(I))) continue;
    let M = Ee(r, P);
    try {
      let D = await Ke(M);
      if (R - D.mtimeMs <= VAr) continue;
      if (I === void 0 ? !D.isDirectory() : !D.isFile() || _.includes(I)) continue;
      let V = Ee(r, A6t + P),
        z = !1;
      if (L !== void 0 && _.includes(A6t + P)) {
        let O = await Ke(V);
        if (((z = O.isFile()), z && (R - O.mtimeMs <= VAr || !v))) continue;
        if (
          z &&
          (process.execPath.includes(de + P + de) ||
            h.includes(de + P + de) ||
            (await Ur(Ee(e, L), P)))
        ) {
          C.add(A6t + P), await Jt(V, { force: !0 });
          continue;
        }
      }
      if (L !== void 0 && !z) {
        if (n === void 0 || !v || process.execPath.includes(de + P + de) || h.includes(de + P + de))
          continue;
        try {
          await Or(Ee(e, L));
          continue;
        } catch (O) {
          if (!dn(O)) throw O;
        }
        if (await n.isVersionLockActive(Ee(M, UPo))) continue;
      }
      let N = await Ke(r);
      if (N.dev !== g.dev || N.ino !== g.ino)
        return (
          t(`Stopped cleaning up ${r}: it is no longer the folder that was checked`, {
            level: "warn",
          }),
          "refused"
        );
      let B = M;
      if (z) {
        C.add(A6t + P), await Br(V);
        let O = `.staging-${P.replace(/[^A-Za-z0-9]/g, "")}`;
        await x0r(r, P, O), (B = Ee(r, O));
      }
      if ((await Jt(B, { recursive: !0, force: !0 }), I === void 0)) k++;
      t(`Cleaned up ${P} in ${r}`);
    } catch (D) {
      t(`Could not clean up ${P} in ${r}: ${d(D)}`);
    }
  }
  return k;
}
async function Ur(e, n) {
  try {
    return (await en(e)).includes(de + n + de);
  } catch (r) {
    if (dn(r)) return !1;
    throw r;
  }
}
import { lstat as zr, readdir as on } from "fs/promises";
import { join as Ye } from "path";
var Gr = 7200000;
function Me(e) {
  if (e <= 1) return !1;
  try {
    return (process.kill(e, 0), !0);
  } catch (n) {
    return b(n) === "EPERM";
  }
}
function Wr(e, n) {
  if (!Me(e)) return !1;
  if (e === process.pid) return !0;
  try {
    let r = EMa(e);
    if (!r) return !0;
    let _ = r.toLowerCase(),
      g = n.toLowerCase();
    return _.includes("claude") || _.includes(g);
  } catch {
    return !0;
  }
}
function Xe(e) {
  try {
    if (!e || e.trim() === "") return null;
    let n = te(e);
    if (typeof n.pid !== "number" || !n.version || !n.execPath) return null;
    return n;
  } catch {
    return null;
  }
}
function ge(e) {
  let n = re();
  try {
    let r = n.readFileSync(e, { encoding: "utf8" });
    return Xe(r);
  } catch {
    return null;
  }
}
function ke(e, n) {
  let r = n !== void 0 ? n : ge(e);
  if (!r) return !1;
  let { pid: _, execPath: g } = r;
  if (!Me(_)) return !1;
  if (!Wr(_, g))
    return (t(`Lock PID ${_} is running but does not appear to be Claude - treating as stale`), !1);
  let h = re();
  try {
    let v = h.statSync(e);
    if (Date.now() - v.mtimeMs > Gr) {
      if (!Me(_)) return !1;
    }
  } catch {}
  return !0;
}
function sn(e, n) {
  fX(e, y(n, null, 2));
}
async function wt(e, n) {
  let r = re(),
    _ = Nqn(e);
  if (ke(n)) {
    let h = ge(n);
    return (t(`Cannot acquire lock for ${_} - held by PID ${h?.pid}`), null);
  }
  let g = { pid: process.pid, version: _, execPath: process.execPath, acquiredAt: Date.now() };
  try {
    if ((sn(n, g), ge(n)?.pid !== process.pid)) return null;
    return (
      t(`Acquired PID lock for ${_} (PID ${process.pid})`),
      () => {
        try {
          if (ge(n)?.pid === process.pid) r.unlinkSync(n), t(`Released PID lock for ${_}`);
        } catch (v) {
          t(`Failed to release lock for ${_}: ${v}`);
        }
      }
    );
  } catch (h) {
    return (t(`Failed to acquire lock for ${_}: ${h}`), null);
  }
}
async function cn(e, n) {
  let r = await wt(e, n);
  if (!r) return !1;
  let _ = () => {
    try {
      r();
    } catch {}
  };
  return (process.on("exit", _), process.on("SIGINT", _), process.on("SIGTERM", _), !0);
}
async function ln(e, n, r) {
  let _ = await wt(e, n);
  if (!_) return !1;
  try {
    return (await r(), !0);
  } finally {
    _();
  }
}
async function un(e) {
  let n = re(),
    r = 0,
    _;
  try {
    _ = (await on(e)).filter((g) => g.endsWith(".lock"));
  } catch (g) {
    if (q(g)) return 0;
    return (t(`Failed to readdir locks directory: ${H(g).message}`, { level: "error" }), 0);
  }
  for (let g of _) {
    let h = Ye(e, g);
    try {
      if ((await zr(h)).isDirectory())
        n.rmSync(h, { recursive: !0, force: !0 }), r++, t(`Cleaned up legacy directory lock: ${g}`);
      else {
        let R = null,
          k = !1;
        try {
          R = n.readFileSync(h, { encoding: "utf8" });
        } catch (C) {
          if (q(C)) continue;
          (k = !0), t(`Skipping stale-lock sweep of unreadable lock ${g}: ${H(C).message}`);
        }
        if (!k && !ke(h, Xe(R ?? ""))) n.unlinkSync(h), r++, t(`Cleaned up stale lock: ${g}`);
      }
    } catch {}
    await new Promise((v) => setImmediate(v));
  }
  return r;
}
var jr = new Set(["EMFILE", "ENFILE", "EAGAIN", "EINTR", "EBUSY"]);
function ht(e) {
  let n = b(e);
  if (n && jr.has(n)) return "transient";
  if (n === "EISDIR" || n === "ENOTDIR") return "directory";
  return "permanent";
}
var fn = "#";
function yt(e, n, r) {
  return Ye(e, `${n}${fn}${r}.lock`);
}
function Hr(e, n) {
  return e === `${n}.lock` || (e.startsWith(`${n}${fn}`) && e.endsWith(".lock"));
}
var qe = null,
  nn = !1;
function vt(e, n) {
  let r = re(),
    _ = Nqn(e),
    g = yt(n, _, process.pid);
  try {
    sn(g, { pid: process.pid, version: _, execPath: process.execPath, acquiredAt: Date.now() });
  } catch (h) {
    return (t(`NON-FATAL: Failed to write per-PID lock for ${_}: ${h}`), !1);
  }
  if (((qe = g), !nn)) {
    nn = !0;
    let h = () => {
      try {
        if (qe) r.unlinkSync(qe), (qe = null);
      } catch {}
    };
    process.on("exit", h);
  }
  return (t(`Wrote per-PID lock for ${_} (PID ${process.pid})`), !0);
}
var rn = null,
  an = !1;
async function pn(e, n) {
  let r = await wt(e, n);
  if (!r) return !1;
  if (((rn = r), !an)) {
    an = !0;
    let _ = () => {
      try {
        rn?.();
      } catch {}
    };
    process.on("exit", _);
  }
  return !0;
}
async function Et(e) {
  let n = new Set(),
    r;
  try {
    r = (await on(e)).filter((g) => g.endsWith(".lock"));
  } catch (g) {
    if (q(g)) return n;
    let h = ht(g) === "transient";
    if (
      (t(`Failed to readdir locks directory (${h ? "transient" : "permanent"}): ${H(g).message}`, {
        level: "error",
      }),
      !h)
    )
      i(H(g));
    return null;
  }
  let _ = re();
  for (let g of r) {
    let h = Ye(e, g),
      v;
    try {
      v = _.readFileSync(h, { encoding: "utf8" });
    } catch (k) {
      if (q(k)) continue;
      let C = ht(k);
      if (C === "transient") return null;
      if (C === "permanent") i(H(k));
      continue;
    }
    let R = Xe(v);
    if (R && !n.has(R.version))
      try {
        if (ke(h, R)) n.add(R.version);
      } catch {}
    await new Promise((k) => setImmediate(k));
  }
  return n;
}
function mn(e, n) {
  let r = re(),
    _;
  try {
    _ = r
      .readdirSync(e)
      .map((g) => g.name)
      .filter((g) => Hr(g, n));
  } catch (g) {
    return !q(g);
  }
  for (let g of _) {
    let h = Ye(e, g),
      v;
    try {
      v = r.readFileSync(h, { encoding: "utf8" });
    } catch (k) {
      if (q(k)) continue;
      if (ht(k) === "transient") return !0;
      continue;
    }
    let R = Xe(v);
    if (R && R.version === n && R.pid !== process.pid && ke(h, R)) return !0;
  }
  return !1;
}
var bt = 2,
  St = 604800000;
function FPo(e) {
  return e.startsWith("win32") ? "claude.exe" : "claude";
}
function ei(e) {
  return e.startsWith("win32") ? "cli.exe" : "cli";
}
function ce() {
  let e = f6e(),
    n = FPo(e);
  return { versions: Cat(), staging: m6o(), locks: Wzi(), executable: ee(ove(), n) };
}
async function An(e) {
  return se(e).then(
    (n) => n.isFile() && n.size > 0,
    () => !1,
  );
}
async function ti(e, n) {
  for (let r of e) if (await An(n(r))) return r;
  return;
}
function ni(e) {
  return `${e}.old.${Date.now()}.${process.pid}`;
}
var ri = 2592000000;
function ii(e, n) {
  if (!e.toLowerCase().startsWith(`${n.toLowerCase()}.`)) return;
  let r = /^(?:old\.(\d+)(?:\.(\d+))?|new\.\d+\.(\d+)\.[0-9a-f]+)$/i.exec(e.slice(n.length + 1));
  return r === null
    ? void 0
    : r[1] !== void 0
      ? {
          kind: "backup",
          stampedMs: Number(r[1]),
          ownerPid: r[2] === void 0 ? void 0 : Number(r[2]),
        }
      : { kind: "staged", stampedMs: Number(r[3]) };
}
async function he(e) {
  try {
    let n = await se(e);
    if (!n.isFile() || n.size === 0) return !1;
    return (n.mode & Kr.S_IXUSR) !== 0;
  } catch {
    return !1;
  }
}
async function $t(e) {
  let n = ce(),
    r = [n.versions, n.staging, n.locks];
  await Promise.all(r.map((h) => we(h, { recursive: !0 })));
  let _ = oe(n.executable);
  if (
    (await we(_, { recursive: !0 }), !/^[a-zA-Z0-9._+-]+$/.test(e) || e.includes("..") || e === ".")
  )
    throw Error(`Invalid version string "${e}": contains path-unsafe characters`);
  let g = ee(n.versions, e);
  try {
    await Qr(g, "", { encoding: "utf8", flag: "wx" });
  } catch (h) {
    if (b(h) !== "EEXIST") throw h;
    try {
      if ((await se(g)).size === 0) {
        let v = new Date();
        await Zr(g, v, v);
      }
    } catch {}
  }
  return { stagingPath: ee(n.staging, e), installPath: g };
}
async function Cn(e, n, r = 0) {
  let _ = ce(),
    g = $e(_, e);
  if ((await we(_.locks, { recursive: !0 }), _It())) {
    let v = 0,
      R = r + 1,
      k = r > 0 ? 1000 : 100,
      C = r > 0 ? 5000 : 500;
    while (v < R) {
      if (
        await ln(e, g, async () => {
          try {
            await n();
          } catch (L) {
            throw (t(`Native installer version-lock callback failed: ${L}`, { level: "error" }), L);
          }
        })
      )
        return (
          l("tengu_version_lock_acquired", {
            is_pid_based: !0,
            is_lifetime_lock: !1,
            attempts: v + 1,
          }),
          !0
        );
      if ((v++, v < R)) {
        let L = Math.min(k * Math.pow(2, v - 1), C);
        await G(L);
      }
    }
    return (
      l("tengu_version_lock_failed", { is_pid_based: !0, is_lifetime_lock: !1, attempts: R }),
      Qe(e, Error("Lock held by another process")),
      !1
    );
  }
  let h = null;
  try {
    try {
      h = await tc(e, {
        stale: St,
        retries: { retries: r, minTimeout: r > 0 ? 1000 : 100, maxTimeout: r > 0 ? 5000 : 500 },
        lockfilePath: g,
        onCompromised: (v) => {
          t(`NON-FATAL: Version lock was compromised during operation: ${v.message}`, {
            level: "info",
          });
        },
      });
    } catch (v) {
      return (
        l("tengu_version_lock_failed", { is_pid_based: !1, is_lifetime_lock: !1 }), Qe(e, v), !1
      );
    }
    try {
      return (
        await n(), l("tengu_version_lock_acquired", { is_pid_based: !1, is_lifetime_lock: !1 }), !0
      );
    } catch (v) {
      throw (
        t(`tryWithVersionLock: callback failed under version lock: ${d(v)}`, { level: "error" }), v
      );
    }
  } finally {
    if (h) await h();
  }
}
var hn = [100, 500, 2000];
class $Po extends A {
  constructor() {
    super(
      "Staged binary no longer matches the verified checksum; refusing to install",
      "Staged binary checksum mismatch at install",
    );
  }
}
async function Pn(e, n, r) {
  await we(oe(n), { recursive: !0 });
  let _;
  for (let g = 1; g <= hn.length + 1; g++) {
    let h = `${n}.tmp.${process.pid}.${Date.now()}.${g}`;
    try {
      if ((await kn(e, h), await Yr(h, 493), r !== void 0 && (await je(h)) !== r)) throw new $Po();
      return (
        await Se(h, n),
        t(`Atomically installed binary to ${n}` + (g > 1 ? ` (attempt ${g})` : "")),
        { attempts: g }
      );
    } catch (v) {
      _ = v;
      try {
        await le(h);
      } catch {}
      let R = b(v),
        k = R === "EBUSY" || (R === "EPERM" && !1),
        C = hn[g - 1];
      if (!k || C === void 0) throw v;
      t(`atomicMoveToInstallPath attempt ${g} failed with ${R}; retrying in ${C}ms`), await G(C);
    }
  }
  throw _;
}
async function ai(e, n, r) {
  try {
    let _ = ee(e, "node_modules", "@anthropic-ai"),
      h = (await Ze(_)).find((k) => k.startsWith("claude-cli-native-"));
    if (!h)
      throw (
        l("tengu_native_install_package_failure", {
          stage_find_package: !0,
          error_package_not_found: !0,
        }),
        Error("Could not find platform-specific native package")
      );
    let v = ee(_, h, ei(h.slice(18)));
    try {
      await se(v);
    } catch {
      throw (
        l("tengu_native_install_package_failure", {
          stage_binary_exists: !0,
          error_binary_not_found: !0,
        }),
        Error("Native binary not found in staged package")
      );
    }
    let { attempts: R } = await Pn(v, n, r);
    return (
      await De(e, { recursive: !0, force: !0 }),
      l("tengu_native_install_package_success", { install_attempts: R }),
      { moveRetried: R > 1 }
    );
  } catch (_) {
    let g = d(_);
    if (!(g.includes("Could not find platform-specific") || g.includes("Native binary not found")))
      if (
        (l("tengu_native_install_package_failure", {
          stage_atomic_move: !0,
          error_move_failed: !0,
        }),
        m("update_apply", "update_apply_native_move_failed"),
        ka(_))
      )
        t(`installVersionFromPackage: atomic move failed: ${g}`, { level: "error" });
      else i(H(_));
    else
      m("update_apply", "update_apply_native_staging_missing"),
        t(`installVersionFromPackage: ${g}`, { level: "error" });
    throw _;
  }
}
async function oi(e, n, r) {
  try {
    let _ = f6e(),
      g = FPo(_),
      h = ee(e, g);
    try {
      await se(h);
    } catch (R) {
      throw (
        l("tengu_native_install_binary_failure", {
          stage_binary_exists: !0,
          error_binary_not_found: !0,
          error_code: vm(R),
        }),
        Error("Staged binary not found")
      );
    }
    let { attempts: v } = await Pn(h, n, r);
    return (
      await De(e, { recursive: !0, force: !0 }),
      l("tengu_native_install_binary_success", { install_attempts: v }),
      { moveRetried: v > 1 }
    );
  } catch (_) {
    if (_ instanceof $Po)
      l("tengu_native_install_binary_failure", {
        stage_atomic_move: !0,
        error_checksum_mismatch: !0,
      }),
        m("update_apply", "update_apply_staged_checksum_mismatch");
    else if (!d(_).includes("Staged binary not found"))
      l("tengu_native_install_binary_failure", {
        stage_atomic_move: !0,
        error_move_failed: !0,
        error_code: vm(_),
      }),
        m("update_apply", "update_apply_native_move_failed");
    else m("update_apply", "update_apply_native_staging_missing");
    if (ka(_)) t(`installVersionFromBinary: atomic move failed: ${d(_)}`, { level: "error" });
    else i(H(_));
    throw _;
  }
}
async function si(e, n, r, _) {
  if (r === "npm") return ai(e, n, _);
  return oi(e, n, _);
}
var ci = new W(() => new Map());
async function wn(
  e,
  { forceReinstall: n, explicitVersionRequested: r, requireEnforcingRelease: _ },
) {
  let { stagingPath: g, installPath: h } = await $t(e),
    { executable: v } = ce(),
    R = Le("true"),
    k = R ? `${g}.${process.pid}.${Date.now()}.${Tn(4).toString("hex")}` : g,
    C = ci.of(F().host),
    P = C.get(e),
    L = P !== void 0 && P.appBundleName === (await Ce(oe(h), e)) ? P : void 0,
    I = !(L && (L.enforcingRelease || !_)),
    M = {
      wasNewInstall: !1,
      moveRetried: !1,
      activationFailed: !1,
      activationRefused: !1,
      skippedUnverifiedRelease: !0,
    },
    D = I ? void 0 : L?.checksum,
    V = n || !(await xn(e)),
    z = !1;
  if (!V && I)
    try {
      let O = await Yt(e, h, { explicitVersionRequested: r, requireEnforcingRelease: _ });
      if (((D = O.expectedChecksum), !O.binaryMatches)) (V = !0), (z = O.appBundleName !== void 0);
      else if (O.signatureVerified)
        C.set(e, { enforcingRelease: _, checksum: D, appBundleName: O.appBundleName });
    } catch (O) {
      if (O instanceof BF) {
        if (_ && O.reason === "release_predates_enforcement") return M;
        throw O;
      }
      if (!r || _ || !Xt(O)) throw O;
      let U = oe(h),
        j = await Ce(U, e);
      if (j === void 0)
        t(`Could not re-verify retained ${e} (${H(O).name}); offline, activating as requested`, {
          level: "warn",
        });
      else if (!(await Ae({ versionsDir: U, name: j, version: e }))) (V = !0), (z = !0);
    }
  else if (!V && L?.appBundleName !== void 0) {
    if (!(await Ae({ versionsDir: oe(h), name: L.appBundleName, version: e })))
      C.delete(e), (V = !0), (z = !0);
  } else if (!V && L?.checksum !== void 0) {
    if (!(await He(h, L.checksum)))
      t(
        `Retained ${e} no longer matches the checksum verified earlier in this process; re-downloading`,
        { level: "warn" },
      ),
        C.delete(e),
        (V = !0);
  }
  let N = !1;
  if (V) {
    t(
      n
        ? `Force reinstalling native installer version ${e}`
        : `Downloading native installer version ${e}`,
    ),
      await Mn(oe(k));
    let O = !z && (await li(e)) ? oe(h) : void 0,
      U,
      j,
      K;
    try {
      if (
        (({
          downloadType: U,
          signatureVerified: j,
          expectedChecksum: D,
          appBundleName: K,
        } = await Zt(e, k, {
          explicitVersionRequested: r,
          requireEnforcingRelease: _,
          appBundleVersionsDir: O,
        })),
        K === void 0)
      )
        ({ moveRetried: N } = await si(k, h, U, D));
    } catch (Q) {
      if (_ && Q instanceof BF && Q.reason === "release_predates_enforcement") return M;
      throw Q;
    } finally {
      if (R)
        await De(k, { recursive: !0, force: !0 }).catch((Q) =>
          t(
            `Could not remove the update staging directory (a later update removes it after one hour): ${d(Q)}`,
            { level: "warn" },
          ),
        );
    }
    if (j) C.set(e, { enforcingRelease: _, checksum: D, appBundleName: K });
  } else t(`Version ${e} already installed, updating symlink`);
  await mi(v);
  let B = await gi(v, h, { expectedChecksum: D });
  if (B !== "updated" && !(await he(v))) {
    let O = !1;
    try {
      await se(h), (O = !0);
    } catch {}
    throw (
      m("update_apply", "update_apply_native_symlink_failed"),
      Error(
        `Failed to create executable at ${v}. Source file exists: ${O}. Either ${v} is not writable, or the existing file there was not created by the native installer and is not a working launcher \u2014 the updater will not overwrite a launcher it does not own. Remove it and re-run the update.`,
      )
    );
  }
  return {
    wasNewInstall: V,
    moveRetried: N,
    activationFailed: B === "failed",
    activationRefused: B === "refused",
    skippedUnverifiedRelease: !1,
  };
}
async function li(e) {
  try {
    if (
      E() !== "macos" ||
      !1 ||
      !_t() ||
      !fw(
        e,
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
      ) ||
      !(await Axs()) ||
      (await se(ce().versions)).uid !== process.getuid?.()
    )
      return !1;
    return s.CLAUDE_CODE_NATIVE_APP_BUNDLE ?? S("tengu_purring_aurora", !1) === !0;
  } catch (n) {
    return (
      t(
        `Installing ${e} as the plain binary: could not tell whether an app bundle is allowed: ${d(n)}`,
      ),
      !1
    );
  }
}
async function xn(e) {
  let { installPath: n } = await $t(e);
  return he(n);
}
async function di() {
  if (await Axs()) return !0;
  let { executable: e } = ce();
  return (await he(e)) && !(await V8t(e).catch(() => !1));
}
async function Axs() {
  let { versions: e, executable: n } = ce(),
    r = !1,
    _ = [{ versions: e, executable: n }],
    [g, h] = await Promise.all([gn(e).catch(() => e), gn(oe(n)).catch(() => oe(n))]),
    v = ee(h, Rn(n));
  if (g !== e || v !== n) _.push({ versions: g, executable: v });
  return _.some((R) => ui(process.execPath, { ...R, isWindows: !1 }));
}
function ui(e, { versions: n, executable: r, isWindows: _ }) {
  let g = (R) => (_ ? R.replaceAll("\\", "/").toLowerCase() : R),
    h = g(e),
    v = g(n).replace(/\/+$/, "") + "/";
  return h.startsWith(v) || h === g(r);
}
function fi() {
  try {
    let e = S("tengu_canary", {});
    return (typeof e.external === "string" && uI(e.external)) || null;
  } catch (e) {
    return (t(`getCanaryVersion: GB read failed, falling through: ${d(e)}`), null);
  }
}
async function pi(e, n = !1) {
  let r = Date.now(),
    { executable: _ } = ce(),
    g = !/^v?\d+\.\d+\.\d+(-\S+)?$/.test(e),
    { maxVersion: h, forceDowngradeEnabled: v } = await wIt(),
    R =
      v &&
      !n &&
      g &&
      !!h &&
      x6t(
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
        h,
        "native_update",
      ),
    k = R ? h : await jAr(e),
    C = k.length;
  if (!Nz(k))
    throw new A(
      `Invalid version string from ${g ? "version pointer" : "argument"}: not a well-formed version (${C} characters)`,
      "Invalid version string: not a well-formed version",
    );
  if (
    g &&
    !R &&
    XAr() &&
    nC(
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
      k,
    )
  )
    k = {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION;
  t(`Checking for native installer update to version ${k}`);
  let P = g && (await di());
  if (e === "latest" && !R) {
    let N = fi(),
      B = N && h && nC(N, h);
    if (N && nC(N, k) && !B) t(`Native installer: canary ${N} active, overriding ${k}`), (k = N);
    else if (B) t(`Native installer: canary ${N} exceeds maxVersion ${h}, not applying`);
  }
  if (!R && !n && h && nC(k, h)) {
    if (
      (t(`Native installer: maxVersion ${h} is set, capping update from ${k} to ${h}`),
      fw(
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
        h,
      ))
    )
      return (
        t(
          `Native installer: current version ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION} is already at or above maxVersion ${h}, skipping update`,
        ),
        l("tengu_native_update_skipped_max_version", {
          latency_ms: Date.now() - r,
          max_version: Qd(h),
          available_version: Qd(k),
        }),
        { success: !0, wasSkipped: !0, latestVersion: k }
      );
    k = h;
  }
  if (
    !n &&
    k ===
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION &&
    (await xn(k)) &&
    (await he(_))
  )
    return (
      t(`Found ${k} at ${_}, skipping install`),
      l("tengu_native_update_complete", {
        latency_ms: Date.now() - r,
        was_new_install: !1,
        was_force_reinstall: !1,
        was_already_running: !0,
      }),
      { success: !0, wasSkipped: !0, latestVersion: k }
    );
  if (!n && P6t(k))
    return (
      l("tengu_native_update_skipped_minimum_version", {
        latency_ms: Date.now() - r,
        target_version: Qd(k),
      }),
      { success: !0, wasSkipped: !0, latestVersion: k }
    );
  if (R)
    l("tengu_native_update_forced_downgrade", {
      from_version: Qd(
        {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
      ),
      to_version: Qd(k),
    });
  let L = !1,
    I = !1,
    M = !1,
    D = !1,
    V = !1,
    z;
  if (Le("true"))
    ({
      wasNewInstall: L,
      moveRetried: I,
      activationFailed: M,
      activationRefused: D,
      skippedUnverifiedRelease: V,
    } = await wn(k, {
      forceReinstall: n,
      explicitVersionRequested: !g,
      requireEnforcingRelease: P,
    })),
      (z = Date.now() - r);
  else {
    let { installPath: N } = await $t(k);
    if (n) await bi(N);
    let B = await Cn(
      N,
      async () => {
        ({
          wasNewInstall: L,
          moveRetried: I,
          activationFailed: M,
          activationRefused: D,
          skippedUnverifiedRelease: V,
        } = await wn(k, {
          forceReinstall: n,
          explicitVersionRequested: !g,
          requireEnforcingRelease: P,
        }));
      },
      3,
    );
    if (((z = Date.now() - r), !B)) {
      let O = ce(),
        U;
      if (_It()) {
        let j = $e(O, N);
        if (ke(j)) U = ge(j)?.pid;
      }
      return (
        a("update_apply", "update_apply_native_lock_failed"),
        l("tengu_native_update_lock_failed", { latency_ms: z, lock_holder_pid: U }),
        { success: !1, latestVersion: k, lockFailed: !0, lockHolderPid: U }
      );
    }
  }
  if (V)
    return (
      l("tengu_native_update_skipped_unverified_release", { latency_ms: z, target_version: Qd(k) }),
      t(
        `Native installer: resolved ${k} predates manifest signature enforcement; staying on ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}`,
        { level: "warn" },
      ),
      { success: !0, wasSkipped: !0, skippedUnverifiedRelease: !0, latestVersion: k }
    );
  if (M) a("update_apply", "update_apply_native_activation_failed_old_binary_kept");
  else if (D) a("update_apply", "update_apply_native_activation_refused_external_launcher");
  else if (I) a("update_apply", "update_apply_native_move_retry");
  else c("update_apply");
  return (
    l("tengu_native_update_complete", {
      latency_ms: z,
      was_new_install: L,
      was_force_reinstall: n,
    }),
    t(`Successfully updated to version ${k}`),
    { success: !0, latestVersion: k }
  );
}
async function mi(e) {
  try {
    await Xr(e), t(`Removed empty directory at ${e}`);
  } catch (n) {
    let r = b(n);
    if (r !== "ENOTDIR" && r !== "ENOENT" && r !== "ENOTEMPTY")
      t(`Could not remove directory at ${e}: ${n}`);
  }
}
async function gi(e, n, { expectedChecksum: r } = {}) {
  if (f6e().startsWith("win32"))
    try {
      let R = oe(e);
      await we(R, { recursive: !0 });
      let k;
      try {
        k = await se(e);
      } catch {}
      if (k)
        try {
          let L = await se(n);
          if (k.size === L.size && (r === void 0 || (await He(e, r)))) return "noop";
        } catch {}
      let C = `${e}.new.${process.pid}.${Date.now()}.${Tn(4).toString("hex")}`;
      try {
        await kn(n, C);
      } catch (L) {
        if (q(L)) throw Error(`Source file does not exist: ${n}`);
        throw L;
      }
      let P;
      try {
        P = r === void 0 || (await je(C)) === r;
      } catch (L) {
        throw (await le(C).catch(() => {}), L);
      }
      if (!P)
        return (
          await le(C).catch(() => {}),
          t(`Refusing to install a launcher copy of ${n} that does not match its signed checksum`, {
            level: "error",
          }),
          "failed"
        );
      try {
        let L = k !== void 0;
        if (!L)
          try {
            await Se(C, e);
          } catch (I) {
            let M = b(I);
            if (M !== "EEXIST" && M !== "EPERM" && M !== "EBUSY") throw I;
            L = !0;
          }
        if (L) {
          let I = ni(e);
          await Se(e, I);
          try {
            await Se(C, e);
          } catch (M) {
            try {
              await Se(I, e);
            } catch (D) {
              let V = Error(`Failed to restore old executable: ${D}`, { cause: M });
              throw (i(V), V);
            }
            throw M;
          }
        }
      } catch (L) {
        throw (await le(C).catch(() => {}), L);
      }
      return "updated";
    } catch (R) {
      return (t(`Failed to copy executable from ${n} to ${e}: ${R}`, { level: "error" }), "failed");
    }
  let h = oe(e);
  try {
    await we(h, { recursive: !0 }), t(`Created directory ${h} for symlink`);
  } catch (R) {
    return (t(`Failed to create directory ${h}: ${R}`, { level: "error" }), "failed");
  }
  try {
    return (await _n(n, e), t(`Created symlink ${e} -> ${n}`), "updated");
  } catch (R) {
    if (b(R) !== "EEXIST")
      return (t(`Failed to create symlink from ${e} to ${n}: ${R}`, { level: "error" }), "failed");
  }
  if (!(await f7n(e)) && !(await V8t(e).catch(() => !1)))
    return (
      t(
        `Not replacing ${e}: it was not created by the native installer (not a symlink into a claude/versions/ directory) and is not an npm shim, so this update will not overwrite it. New versions still install under the versions/ directory; remove ${e} and re-run the update to let the installer manage the launcher again.`,
        { level: "warn" },
      ),
      "refused"
    );
  let v = `${e}.tmp.${process.pid}.${Date.now()}`;
  try {
    return (
      await _n(n, v), await Se(v, e), t(`Atomically updated symlink ${e} -> ${n}`), "updated"
    );
  } catch (R) {
    try {
      await le(v);
    } catch {}
    return (t(`Failed to create symlink from ${e} to ${n}: ${R}`, { level: "error" }), "failed");
  }
}
async function k6t(e = !1) {
  if (Le(process.env.DISABLE_INSTALLATION_CHECKS)) return [];
  let n = await yIt();
  if (n === "development") return [];
  let r = _e();
  if (!(e || n === "native" || r.installMethod === "native")) return [];
  let g = ce(),
    h = [],
    v = [],
    R = oe(g.executable),
    k = fe(R),
    P = f6e().startsWith("win32");
  try {
    await qr(R);
  } catch {
    h.push({
      message: `claude command at ${g.executable} missing or broken (${R} does not exist)`,
      userActionRequired: !0,
      type: "error",
    }),
      v.push("bin_dir_missing");
  }
  if (P) {
    if (!(await he(g.executable)))
      h.push({
        message: `claude command at ${g.executable} missing or broken`,
        userActionRequired: !0,
        type: "error",
      }),
        v.push("executable_missing");
  } else
    try {
      let I = await Sn(g.executable),
        M = fe(oe(g.executable), I);
      if (!(await he(M)))
        h.push({
          message: `claude command at ${g.executable} missing or broken (symlink points to ${I})`,
          userActionRequired: !0,
          type: "error",
        }),
          v.push("executable_invalid");
    } catch (I) {
      if (q(I))
        h.push({
          message: `claude command at ${g.executable} missing or broken`,
          userActionRequired: !0,
          type: "error",
        }),
          v.push("executable_missing");
      else if (!(await he(g.executable)))
        h.push({
          message: `claude command at ${g.executable} missing or broken (not a valid Claude binary)`,
          userActionRequired: !0,
          type: "error",
        }),
          v.push("executable_invalid");
    }
  if (
    !(s.PATH || "").split(Jr).some((I) => {
      try {
        let M = fe(I);
        if (P) return M.toLowerCase() === k.toLowerCase();
        return M === k;
      } catch {
        return !1;
      }
    })
  )
    if ((v.push("not_in_path"), P)) {
      let I = R.replaceAll("/", "\\");
      h.push({
        message: `Native installation exists but ${I} is not in your PATH. Add it by opening: System Properties \u2192 Environment Variables \u2192 Edit User PATH \u2192 New \u2192 Add the path above. Then restart your terminal.`,
        userActionRequired: !0,
        type: "path",
      });
    } else {
      let I = qAr(),
        D = R6t()[I],
        V = D ? D.replace($n(), "~") : "your shell config file";
      h.push({
        message: `Native installation exists but ~/.local/bin is not in your PATH. Run:

echo 'export PATH="$HOME/.local/bin:$PATH"' >> ${V} && source ${V}`,
        userActionRequired: !0,
        type: "path",
      });
    }
  if (v.length === 0) c("native_check_install");
  else a("native_check_install", v[0]);
  return h;
}
class Nn {
  inFlight = null;
  begin(e) {
    this.inFlight = e;
  }
  reset() {
    this.inFlight = null;
  }
}
var _i = new W(() => new Nn());
function v6t(e, n = !1, r) {
  if (n) return yn(e, n, r);
  let _ = _i.of(F().host);
  if (_.inFlight) return (t("installLatest: joining in-flight call"), _.inFlight);
  let g = yn(e, n, r);
  _.begin(g);
  let h = () => {
    _.reset();
  };
  return (g.then(h, h), g);
}
async function yn(e, n = !1, r) {
  let _ = await pi(e, n);
  if (!_.success)
    return {
      latestVersion: null,
      wasUpdated: !1,
      lockFailed: _.lockFailed,
      lockHolderPid: _.lockHolderPid,
    };
  if (_.skippedUnverifiedRelease)
    return {
      latestVersion: _.latestVersion,
      wasUpdated: !1,
      wasSkipped: !0,
      skippedUnverifiedRelease: !0,
      lockFailed: !1,
    };
  if (_e().installMethod !== "native")
    await Ve(
      (h) => ({
        ...h,
        installMethod: "native",
        autoUpdates: !1,
        autoUpdatesProtectedForNative: !0,
      }),
      r,
    ),
      t(
        'Native installer: Set installMethod to "native" and disabled legacy auto-updater for protection',
      );
  return (
    Cxs(),
    {
      latestVersion: _.latestVersion,
      wasUpdated: _.success && !_.wasSkipped,
      wasSkipped: _.wasSkipped,
      lockFailed: !1,
    }
  );
}
async function hi(e) {
  try {
    let n = await Sn(e),
      r = fe(oe(e), n);
    if (await he(r)) return r;
  } catch {}
  return null;
}
function $e(e, n) {
  return ee(e.locks, `${Nqn(n)}.lock`);
}
async function In(e, n) {
  let r = $e(e, n);
  if (_It()) {
    let _ = Nqn(n),
      g = await Et(e.locks);
    if (g === null)
      return (
        t(`Keeping the app bundle of ${_} for now: could not read the locks in ${e.locks}`, {
          level: "warn",
        }),
        !0
      );
    return g.has(_);
  }
  try {
    return await iEd(n, { stale: St, lockfilePath: r });
  } catch (_) {
    return cwe(n) !== void 0 && !q(_);
  }
}
var yi = 300000,
  vn = null;
function vi() {
  if (vn) return;
  let e = setInterval(() => {
    Ei();
  }, yi);
  e.unref?.(), (vn = e);
}
async function Ei() {
  try {
    if (!_It()) return;
    let e = ce();
    if (!process.execPath.includes(e.versions) && cwe(process.execPath) === void 0) return;
    let n = fe(process.execPath);
    await we(e.locks, { recursive: !0 });
    let r = yt(e.locks, Nqn(n), process.pid);
    if (ge(r)?.pid !== process.pid) vt(n, e.locks);
    let _ = $e(e, n),
      g = ge(_);
    if (g?.pid === process.pid) return;
    if (g && Me(g.pid)) return;
    await pn(n, _);
  } catch (e) {
    t(`NON-FATAL: version lock maintenance failed: ${d(e)}`);
  }
}
async function stt() {
  let e = ce();
  if (!process.execPath.includes(e.versions) && cwe(process.execPath) === void 0) return;
  let n = fe(process.execPath);
  try {
    let r = $e(e, n);
    if ((await we(e.locks, { recursive: !0 }), _It())) {
      let _ = vt(n, e.locks);
      if ((vi(), await KAr(), !(await cn(n, r)))) {
        l("tengu_version_lock_failed", {
          is_pid_based: !0,
          is_lifetime_lock: !0,
          per_pid_lock_written: _,
        }),
          Qe(n, Error("Lock already held by another process"));
        return;
      }
      l("tengu_version_lock_acquired", {
        is_pid_based: !0,
        is_lifetime_lock: !0,
        per_pid_lock_written: _,
      }),
        t(`Acquired PID lock on running version: ${n}`);
    } else {
      let _;
      try {
        (_ = await tc(n, {
          stale: St,
          retries: 0,
          lockfilePath: r,
          onCompromised: (g) => {
            t(`NON-FATAL: Lock on running version was compromised: ${g.message}`, {
              level: "info",
            });
          },
        })),
          l("tengu_version_lock_acquired", { is_pid_based: !1, is_lifetime_lock: !0 }),
          t(`Acquired mtime-based lock on running version: ${n}`),
          Ut(async () => {
            try {
              await _?.();
            } catch {}
          });
      } catch (g) {
        if (q(g)) {
          t(`Cannot lock current version - file does not exist: ${n}`, { level: "info" });
          return;
        }
        l("tengu_version_lock_failed", { is_pid_based: !1, is_lifetime_lock: !0 }), Qe(n, g);
        return;
      }
    }
  } catch (r) {
    if (q(r)) {
      t(`Cannot lock current version - file does not exist: ${n}`, { level: "info" });
      return;
    }
    t(`NON-FATAL: Failed to lock current version during execution ${d(r)}`, { level: "info" });
  }
}
function Qe(e, n) {
  t(`NON-FATAL: Lock acquisition failed for ${e} (expected in multi-process scenarios): ${d(n)}`, {
    level: "error",
  });
}
async function bi(e) {
  let n = ce(),
    r = $e(n, e);
  try {
    await le(r), t(`Force-removed lock file at ${r}`);
  } catch (_) {
    t(`Failed to force-remove lock file: ${d(_)}`);
  }
}
var ki = 3600000,
  Si = "bot_protected_tengu_sorted_meadow",
  $i = /\.\d+\.\d{13}(?:\.[0-9a-f]{8})?$/;
async function Mn(e) {
  let n = Date.now() - ki,
    r = X(Si, { safe: !0 });
  try {
    if (r && !(await kt(e)).isDirectory()) {
      t("Skipped the staging sweep: staging is not a real folder");
      return;
    }
    let _ = await Ze(e),
      g = 0;
    for (let h of _) {
      if (r && !w6(h.replace($i, ""))) continue;
      let v = ee(e, h);
      try {
        if ((await (r ? kt : se)(v)).mtime.getTime() < n) {
          if (!r) await De(v, { recursive: !0, force: !0 });
          else if (typeof (await TJ(v)) === "object") {
            t(`Left staging entry ${h}: links cannot be refused here`);
            continue;
          }
          g++, t(`Cleaned up old staging directory: ${h}`);
        }
      } catch (R) {
        t(`Could not clean up staging entry ${h}: ${b(R) ?? "unknown error"}`, { level: "warn" });
      }
    }
    if (g > 0)
      t(`Cleaned up ${g} orphaned staging directories`),
        l("tengu_native_staging_cleanup", { cleaned_count: g });
  } catch (_) {
    if (!q(_)) t(`Failed to clean up staging directories: ${_}`);
  }
}
async function Cxs() {
  await Promise.resolve();
  let e = ce(),
    n = Date.now() - 3600000,
    r = Date.now() - 1209600000,
    _ = Date.now() - ri;
  if (f6e().startsWith("win32")) {
    let k = oe(e.executable),
      C = Rn(e.executable);
    try {
      let P = await Ze(k),
        L = P.flatMap((N) => {
          let B = ii(N, C);
          return B === void 0 ? [] : [{ file: N, ...B }];
        }),
        I = L.filter((N) => N.kind === "backup").sort((N, B) => B.stampedMs - N.stampedMs),
        M = P.find((N) => N.toLowerCase() === C.toLowerCase()),
        D = I.length > 0 && !(M !== void 0 && (await An(ee(k, M)))),
        V = D ? await ti(I, (N) => ee(k, N.file)) : void 0,
        z = 0;
      for (let N of L) {
        if (N.kind === "backup" && D && ((N === V && N.stampedMs >= _) || N.stampedMs >= r))
          continue;
        try {
          let B = ee(k, N.file);
          if (N.stampedMs >= n || (await se(B)).mtime.getTime() >= n) continue;
          await le(B), z++;
        } catch {}
      }
      if (z > 0) t(`Cleaned up ${z} old Windows executables on startup`);
    } catch (P) {
      if (!q(P)) t(`Failed to clean up old Windows executables: ${P}`);
    }
  }
  if ((await Mn(e.staging), _It())) {
    let k = await un(e.locks);
    if (k > 0)
      t(`Cleaned up ${k} stale version locks`),
        l("tengu_native_stale_locks_cleanup", { cleaned_count: k });
  }
  let g;
  try {
    g = await Ze(e.versions);
  } catch (k) {
    if (!q(k))
      t(`Failed to readdir versions directory: ${k}`),
        a("native_cleanup_versions", "readdir_failed");
    else c("native_cleanup_versions");
    return;
  }
  let h = [],
    v = 0;
  for (let k of g) {
    let C = ee(e.versions, k);
    if (/\.tmp\.\d+\.\d+(\.\d+)?$/.test(k)) {
      try {
        if ((await kt(C)).mtime.getTime() < n)
          await le(C), v++, t(`Cleaned up orphaned temp install file: ${k}`);
      } catch {}
      continue;
    }
    try {
      let P = await se(C);
      if (!P.isFile()) continue;
      if (P.size > 0 && (P.mode & 73) === 0) continue;
      h.push({ name: k, path: C, resolvedPath: fe(C), mtime: P.mtime, size: P.size });
    } catch {}
  }
  if (v > 0)
    t(`Cleaned up ${v} orphaned temp install files`),
      l("tengu_native_temp_files_cleanup", { cleaned_count: v });
  let R = g.includes(T6t);
  if (h.length === 0 && !R) {
    c("native_cleanup_versions");
    return;
  }
  if (!(await f7n(e.executable)) && !(await V8t(e.executable).catch(() => !1))) {
    if (R) await En(e, { keepEveryBundle: !0 });
    t(
      `Skipping native version cleanup: the launcher at ${e.executable} is externally managed, so the version(s) it needs cannot be determined`,
    ),
      a("native_cleanup_versions", "skipped_external_launcher");
    return;
  }
  try {
    let k = process.execPath,
      C = new Set();
    if (k && k.includes(e.versions)) C.add(fe(k));
    let P = cwe(k);
    if (P !== void 0) C.add(fe(e.versions, P));
    let L = await hi(e.executable);
    if (L) C.add(L);
    else if (f6e().startsWith("win32"))
      try {
        let N = await se(e.executable);
        for (let B of h) if (B.size === N.size) C.add(B.resolvedPath);
      } catch {}
    if (_It()) {
      let N = await Et(e.locks);
      if (N === null) {
        t("Skipping version cleanup: could not read the locks, so lock protection is unavailable", {
          level: "error",
        }),
          a("native_cleanup_versions", "lock_scan_failed");
        return;
      }
      for (let B of h) {
        if (C.has(B.resolvedPath)) continue;
        if (N.has(B.name))
          C.add(B.resolvedPath), t(`Protecting locked version from cleanup: ${B.name}`);
      }
    } else
      for (let N of h) {
        if (C.has(N.resolvedPath)) continue;
        if (await In(e, N.resolvedPath))
          C.add(N.resolvedPath), t(`Protecting locked version from cleanup: ${N.name}`);
        await new Promise((B) => setImmediate(B));
      }
    let I = h
        .filter((N) => !C.has(N.resolvedPath))
        .sort((N, B) => B.mtime.getTime() - N.mtime.getTime()),
      M = [
        ...I.filter((N) => N.size > 0).slice(bt),
        ...I.filter((N) => N.size === 0 && N.mtime.getTime() < n),
      ];
    if (M.length === 0) {
      l("tengu_native_version_cleanup", {
        total_count: h.length,
        deleted_count: 0,
        protected_count: C.size,
        retained_count: bt,
        lock_failed_count: 0,
        error_count: 0,
      }),
        c("native_cleanup_versions");
      return;
    }
    let D = 0,
      V = 0,
      z = 0;
    if (
      (await Promise.all(
        M.map(async (N) => {
          try {
            let B = !0,
              O = !1,
              U = await Cn(N.path, async () => {
                if (N.size === 0) {
                  let j = await se(N.path);
                  if (j.size > 0 || j.mtime.getTime() >= n) {
                    B = !1;
                    return;
                  }
                }
                if (_It() && mn(e.locks, N.name)) {
                  O = !0;
                  return;
                }
                await le(N.path);
              });
            if (U && O) V++, t(`Skipping deletion of ${N.name} - a live process may be using it`);
            else if (U && B) D++;
            else if (!U) V++, t(`Skipping deletion of ${N.name} - locked by another process`);
          } catch (B) {
            z++, t(`Failed to delete version ${N.name}: ${B}`, { level: "error" });
          }
        }),
      ),
      l("tengu_native_version_cleanup", {
        total_count: h.length,
        deleted_count: D,
        protected_count: C.size,
        retained_count: bt,
        lock_failed_count: V,
        error_count: z,
      }),
      z > 0)
    )
      a("native_cleanup_versions", "delete_errors");
    else if (V > 0) a("native_cleanup_versions", "lock_failed");
    else c("native_cleanup_versions");
  } catch (k) {
    if (!q(k))
      i(Error(`Version cleanup failed: ${k}`)), a("native_cleanup_versions", "unexpected_error");
    else c("native_cleanup_versions");
  } finally {
    if (R) await En(e, { keepEveryBundle: !1 });
  }
}
async function En(e, { keepEveryBundle: n }) {
  let r = await tn(
    e.versions,
    n ? void 0 : { launcherPath: e.executable, isVersionLockActive: (_) => In(e, _) },
  );
  if (typeof r === "number") c("native_cleanup_app_bundles", { cleaned_count: r });
  else a("native_cleanup_app_bundles", r);
}
async function Lqn() {
  let e = ce();
  try {
    if (
      await V8t(e.executable).catch((n) => {
        if (q(n)) return !1;
        throw n;
      })
    ) {
      t(`Skipping removal of ${e.executable} - appears to be npm-managed`),
        c("native_remove_symlink");
      return;
    }
    if (!(await f7n(e.executable))) {
      t(`Skipping removal of ${e.executable} - not created by the native installer`),
        c("native_remove_symlink");
      return;
    }
    await le(e.executable),
      t(`Removed claude symlink at ${e.executable}`),
      c("native_remove_symlink");
  } catch (n) {
    if (q(n)) {
      c("native_remove_symlink");
      return;
    }
    t(`Failed to remove claude symlink: ${n}`, { level: "error" }),
      m("native_remove_symlink", "unlink_failed");
  }
}
async function $zi() {
  let e = [],
    n = R6t(),
    r = !1;
  for (let [_, g] of Object.entries(n))
    try {
      if (await Ixs(g))
        e.push({
          message: `Removed claude alias from ${g}. Run: unalias claude`,
          userActionRequired: !0,
          type: "alias",
        }),
          t(`Cleaned up claude alias from ${_} config`);
    } catch (h) {
      (r = !0),
        t(`Failed to clean up claude alias from ${g}: ${h}`, { level: "error" }),
        e.push({ message: `Couldn't clean up ${g}: ${h}`, userActionRequired: !1, type: "error" });
    }
  if (r) a("native_cleanup_aliases", "config_write_failed");
  else c("native_cleanup_aliases");
  return e;
}
async function Ti(e) {
  try {
    let n = await dt("npm", ["config", "get", "prefix"], { useToolMemoryCgroup: !1 });
    if (n.code !== 0 || !n.stdout) return { success: !1, error: "Failed to get npm global prefix" };
    let r = n.stdout.trim(),
      _ = !1;
    async function g(h, v) {
      try {
        return (await le(h), t(`Manually removed ${v}: ${h}`), !0);
      } catch {
        return !1;
      }
    }
    if (f6e().startsWith("win32")) {
      let h = ee(r, "claude.cmd"),
        v = ee(r, "claude.ps1"),
        R = ee(r, "claude");
      if (await g(h, "bin script")) _ = !0;
      if (await g(v, "PowerShell script")) _ = !0;
      if (await g(R, "bin executable")) _ = !0;
    } else {
      let h = ee(r, "bin", "claude");
      if (await g(h, "bin symlink")) _ = !0;
    }
    if (_) {
      t(`Successfully removed ${e} manually`);
      let h = f6e().startsWith("win32")
        ? ee(r, "node_modules", e)
        : ee(r, "lib", "node_modules", e);
      return {
        success: !0,
        warning: `${e} executables removed, but node_modules directory was left intact for safety. You may manually delete it later at: ${h}`,
      };
    } else return { success: !1 };
  } catch (n) {
    return (
      t(`Manual removal failed: ${n}`, { level: "error" }),
      { success: !1, error: `Manual removal failed: ${n}` }
    );
  }
}
async function bn(e) {
  let { code: n, stderr: r } = await dt("npm", ["uninstall", "-g", e], {
    cwd: process.cwd(),
    useToolMemoryCgroup: !1,
  });
  if (n === 0) return (t(`Removed global npm installation of ${e}`), { success: !0 });
  else if (r && !r.includes("npm ERR! code E404")) {
    if (r.includes("npm error code ENOTEMPTY")) {
      t(`Failed to uninstall global npm package ${e}: ${r}`, { level: "error" }),
        t("Attempting manual removal due to ENOTEMPTY error");
      let _ = await Ti(e);
      if (_.success) return { success: !0, warning: _.warning };
      else if (_.error)
        return {
          success: !1,
          error: `Failed to remove global npm installation of ${e}: ${r}. Manual removal also failed: ${_.error}`,
        };
    }
    return (
      t(`Failed to uninstall global npm package ${e}: ${r}`, { level: "error" }),
      { success: !1, error: `Failed to remove global npm installation of ${e}: ${r}` }
    );
  }
  return { success: !1 };
}
async function Uzi() {
  let e = [],
    n = [],
    r = 0,
    _ = !1,
    g = !1,
    h = await bn("@anthropic-ai/claude-code");
  if (h.success) {
    if ((r++, h.warning)) n.push(h.warning);
  } else if (h.error) e.push(h.error), (_ = !0);
  if (
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.PACKAGE_URL &&
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.PACKAGE_URL !== "@anthropic-ai/claude-code"
  ) {
    let R = await bn(
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.PACKAGE_URL,
    );
    if (R.success) {
      if ((r++, R.warning)) n.push(R.warning);
    } else if (R.error) e.push(R.error), (_ = !0);
  }
  let v = ee($n(), ".claude", "local");
  try {
    await De(v, { recursive: !0 }), r++, t(`Removed local installation at ${v}`);
  } catch (R) {
    if (!q(R))
      e.push(`Failed to remove ${v}: ${R}`),
        t(`Failed to remove local installation: ${R}`, { level: "error" }),
        (g = !0);
  }
  if (e.length === 0) c("native_cleanup_npm");
  else if (r > 0) a("native_cleanup_npm", "partial_errors");
  else if (_ && !g) m("native_cleanup_npm", "npm_uninstall_failed");
  else if (g && !_) m("native_cleanup_npm", "local_install_remove_failed");
  else m("native_cleanup_npm", "npm_uninstall_failed");
  return { removed: r, errors: e, warnings: n };
}
export { BF, Fzi, jAr, NPo, FPo, $Po, Axs, k6t, v6t, stt, Cxs, Lqn, $zi, Uzi };
