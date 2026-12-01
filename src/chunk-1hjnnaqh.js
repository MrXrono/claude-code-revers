// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  Qrn,
  _H,
  Sae,
  lTt,
  aV,
  B7,
  Hsi,
  QL,
  tct,
  Jg,
  pjt,
  QFa,
  fXe,
  SH,
  AZ,
  Wue,
  wW,
  i1,
  oes,
  dTt,
  Zrn,
  z0n,
  Nsi,
  wEd,
  res,
  ZFa,
  bEd,
  ses,
  e$a,
  a5d,
  t$a,
  TXo,
  n$a,
  o$a,
  Gue,
  pXe,
  mjt,
  AXo,
  esn,
  r$a,
  s$a,
  K0n,
  H$e,
  Sco,
  i$a,
  wco,
  Fsi,
  tsn,
  wH,
  kEd,
} from "/$bunfs/root/chunk-f0jcnb9t.js";
import "/$bunfs/root/chunk-r06tnnca.js";
import "/$bunfs/root/chunk-y3ygk339.js";
import "/$bunfs/root/chunk-fzmgw72k.js";
import "/$bunfs/root/chunk-abt44fpx.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-n2z8bn4h.js";
import "/$bunfs/root/chunk-fec5znh0.js";
import "/$bunfs/root/chunk-h74qjyr6.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-0ctd58ej.js";
import "/$bunfs/root/chunk-7jg200t7.js";
import "/$bunfs/root/chunk-k5vzsefg.js";
import "/$bunfs/root/chunk-jrsqz6tb.js";
import "/$bunfs/root/chunk-rb4mqfhk.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
export {
  Zrn as CONVENTIONAL_DEFAULT_BRANCH_NAMES,
  tsn as GIT_CONFIG_MAX_BYTES,
  wW as GIT_POINTER_MAX_BYTES,
  oes as REFTABLE_HEAD_STUB_TARGET,
  e$a as addWatchedRepo,
  Qrn as clearResolveGitDirCache,
  Fsi as commonDirSync,
  tct as createWalkMemo,
  z0n as defaultBranchOfGitDir,
  mjt as getBranchForDir,
  wEd as getCachedBranch,
  n$a as getCachedBranchForRepo,
  bEd as getCachedDefaultBranch,
  ses as getCachedDefaultBranchIfKnown,
  res as getCachedHead,
  ZFa as getCachedRemoteUrl,
  i1 as getCommonDir,
  pXe as getHeadForDir,
  H$e as getRemoteUrlForDir,
  i$a as getRemoteUrlForDirSync,
  Sco as getRemoteUrlForGitDir,
  kEd as getWorktreeCountFromFs,
  Hsi as isStrictlyBelow,
  SH as isValidGitSha,
  dTt as keepsRefsInReftable,
  Nsi as knownDefaultBranchOfGitDir,
  fXe as linkChainIsUnsafeToFollow,
  lTt as lstatKind,
  AXo as markHeadReflog,
  t$a as onRepoBranchChange,
  TXo as onWatchedGitStateChange,
  B7 as pointerFileIsSuspect,
  s$a as probeHeadForDirBounded,
  Jg as rawPointerPathIsUnsafe,
  pjt as rawPointerPathWalk,
  QFa as rawPointerWalkEnd,
  wH as readBoundedSync,
  r$a as readCommitAppendedToHeadReflog,
  AZ as readGitHead,
  aV as readLinkTextSafe,
  QL as readPositionIsUnsafe,
  K0n as readWorktreeHeadSha,
  Gue as reanchorGitFileWatcher,
  Sae as refreshGitDir,
  esn as releaseHeadReflogMark,
  a5d as removeWatchedRepo,
  o$a as resetGitFileWatcher,
  _H as resolveGitDir,
  wco as resolveGitDirSync,
  Wue as resolveRef,
};
