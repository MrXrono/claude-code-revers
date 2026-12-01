// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  bco,
  lo,
  _s,
  Bsi,
  Rw,
  CXo,
  mXe,
  jsi,
  Ti,
  py,
  a$a,
  l$a,
  Wsi,
  hoe,
  RXo,
  d$a,
  cTt,
  c$a,
  u$a,
  Wt,
  f$a,
  p$a,
  ies,
  bH,
  kco,
  Gsi,
  N$e,
  m$a,
  vco,
  Bh,
  xXo,
  aF,
  zsi,
  aes,
  Ksi,
  PXo,
  OXo,
  uTt,
  aIe,
  Vsi,
  hjt,
  osn,
  gjt,
  hEe,
  h$a,
  KKe,
  g$a,
  qsi,
  y$a,
  _$a,
  K$d,
  S$a,
  Eco,
  yjt,
  Tco,
  Ysi,
  w$a,
  les,
  Xsi,
  des,
  IXo,
  fTt,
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
  c$a as PLAIN_PATCH_FLAGS,
  cTt as RAW_BLOB_DIFF_FLAGS,
  Gsi as clearIsGitMemo,
  kco as clearIsGitMemoFor,
  m$a as dirIsInGitRepo,
  Ti as findCanonicalGitRoot,
  py as findCanonicalGitRootUncached,
  lo as findGitRoot,
  Rw as findGitRootRecheckingNegative,
  Bsi as findGitRootThroughBackendUncached,
  _s as findGitRootUncached,
  CXo as findGitRootVerifyingPositive,
  KKe as findRepoRemoteSlug,
  mXe as forgetGitRootsUnder,
  Bh as getBranch,
  aF as getDefaultBranch,
  zsi as getDefaultBranchIfKnown,
  yjt as getFileStatus,
  N$e as getGitDir,
  h$a as getGitPresenceForAnalytics,
  PXo as getGitPushRemotes,
  Ysi as getGitState,
  d$a as getGitWorktreeName,
  w$a as getGithubRepo,
  vco as getHead,
  Eco as getIsClean,
  bH as getIsGit,
  K$d as getIsHeadOnRemote,
  aIe as getRemoteUrl,
  Vsi as getRemoteUrlForBridge,
  _$a as getRepoRemoteHash,
  Tco as getWorktreeCount,
  Wt as gitExe,
  p$a as gitProgramBehind,
  OXo as gitPushShellPatternsForRemotes,
  bco as hasGitEntrySafe,
  S$a as hasUnpushedCommits,
  IXo as holdsCommonDirStubText,
  xXo as isBranchOnOrigin,
  les as isCcrGitProxySession,
  fTt as isCurrentDirectoryBareGitRepo,
  ies as isGitMemos,
  hjt as isHomeDirectoryGitRoot,
  hoe as isLinkedWorktree,
  RXo as isLinkedWorktreeUncached,
  Xsi as isLocalHost,
  g$a as isRepoConfigUnreadable,
  hEe as normalizeGitRemoteUrl,
  l$a as primeGitRootMemo,
  aes as readGitConfigValue,
  Ksi as readGlobalGitConfigValue,
  qsi as readRepoConfig,
  y$a as readRepoConfigText,
  a$a as readWorktreeOnDisk,
  des as realpathPhysical,
  gjt as redactGitRemoteCredentials,
  Wsi as seedGitRootMemo,
  u$a as setGitLauncherVerdictStore,
  osn as snapshotGitEvidenceForBridge,
  uTt as toPowerShellRules,
  jsi as walkMetKernelRoute,
  f$a as withGitLauncherVerdict,
};
