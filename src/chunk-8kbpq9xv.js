// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import { o, STe, M, x, j, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { bI } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import { Pa } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { $in, _V, cU, Hae } from "/$bunfs/root/chunk-km97xqf9.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-fec5znh0.js";
import "/$bunfs/root/chunk-k5vzsefg.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-h74qjyr6.js";
import "/$bunfs/root/chunk-xmnesbqk.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import "/$bunfs/root/chunk-abt44fpx.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-26vejj70.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-2an4mg8z.js";
import { yrr } from "/$bunfs/root/chunk-rn3z48bf.js";
import { _zt } from "/$bunfs/root/chunk-8xm2dqey.js";
import "/$bunfs/root/chunk-dm2bmrny.js";
import { JBe } from "/$bunfs/root/chunk-k886b9y1.js";
import "/$bunfs/root/chunk-ytsfchm2.js";
import "/$bunfs/root/chunk-yq9ppy7d.js";
import "/$bunfs/root/chunk-h56r03bj.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-7jg200t7.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { lstat as g, mkdir as F, rm as k, statfs as z } from "fs/promises";
import { posix as A } from "path";
var T = f(() =>
    Ne({
      file_uuid: o().min(1).max(256),
      name: o().min(1),
      keep_existing: M().optional(),
      in_project_folder: x(!0).optional(),
      project_files_of: STe().optional(),
    }),
  ),
  W = f(() =>
    u({
      outcome: j(["placed", "kept", "too_large", "failed"]),
      reason: o()
        .regex(/^[a-z_]{1,32}$/)
        .optional(),
    }),
  );
async function G(a, t, { heldDirectory: d, isPlaceableName: l, refuseLinkToNetworkPath: c }) {
  let r = T().parse(a);
  if (!l(r.name))
    throw Error(
      'name must be a file name of at most 255 bytes, with no directory, that does not begin with ".stage-tmp."',
    );
  if (ve() !== "firstParty")
    return {
      summary: "not downloaded: not permitted on this API provider",
      output: { outcome: "failed", reason: "not_first_party" },
    };
  let n = r.in_project_folder === !0,
    i = r.project_files_of;
  if (n && i !== void 0)
    throw Error("in_project_folder and project_files_of cannot be used together");
  let m = i !== void 0 ? $in(i) : n ? Hae() : cU();
  if ((await c(m), !n && i === void 0)) await F(m, { recursive: !0 });
  let p =
    i === void 0
      ? await d(m, { asWritten: n })
      : await yrr(i).catch(() => {
          return;
        });
  if (p === void 0)
    return {
      summary: "not downloaded: no folder in memory",
      output: { outcome: "failed", reason: "not_in_memory" },
    };
  await using _ = p;
  return await S(_.path, r, t);
}
async function S(a, t, d, l) {
  let c = t.in_project_folder === !0;
  if (c && JBe.get((await z(a)).type) !== "tmpfs")
    return {
      summary: "not downloaded: the project folder is not in memory",
      output: { outcome: "failed", reason: "not_in_memory" },
    };
  let r = A.join(a, t.name);
  if (
    t.keep_existing &&
    (await g(r).then(
      (h) => h.isFile(),
      () => !1,
    ))
  )
    return { summary: "left the file that was there", output: { outcome: "kept" } };
  let [
    { DOWNLOAD_TRIES: n, downloadWithRetries: i },
    { openSpill: m },
    { getBridgeAccessToken: p, getBridgeBaseUrlOverride: _, isBridgeFileLoginRefused: P },
    { settleStoredLoginRefusal: b },
  ] = await Promise.all([
    import("/$bunfs/root/chunk-t0e2767j.js"),
    import("/$bunfs/root/chunk-pryc19e2.js"),
    import("/$bunfs/root/chunk-t8b73tcj.js"),
    import("/$bunfs/root/chunk-7cdaac49.js"),
  ]);
  if ((await b(), P()))
    return {
      summary: "not downloaded (reason code: stored_login_refused)",
      output: { outcome: "failed", reason: "stored_login_refused" },
    };
  let w = new AbortController(),
    y = () => w.abort();
  if ((d.addEventListener("abort", y, { once: !0 }), d.aborted)) y();
  let e = await i(t.keep_existing ? n.noTurn : n.startsTurn, 0, w, void 0, {
    fileUuid: t.file_uuid,
    baseUrl: l === void 0 ? (_() ?? s.ANTHROPIC_BASE_URL) : void 0,
    modelCopy: !1,
    forPrefetch: !1,
    maxBytes: 0,
    spillTo: () =>
      m({ at: a, release: async () => {} }, A.join(a, c ? `${_V}upload` : t.name), 292),
    token: l ?? p,
    admitBytes: () => !0,
  });
  if ((d.removeEventListener("abort", y), "failure" in e))
    return e.failure === "too_large"
      ? { summary: "not downloaded: over 500 MiB", output: { outcome: "too_large" } }
      : {
          summary: `not downloaded (reason code: ${e.failure})`,
          output: { outcome: "failed", reason: e.failure },
        };
  if ("writeFailed" in e)
    return {
      summary: "not placed: a write failed",
      output: { outcome: "failed", reason: bI(e.writeFailed) ? "no_space" : "write" },
    };
  if ("data" in e)
    return {
      summary: "not placed: the file is empty",
      output: { outcome: "failed", reason: "empty" },
    };
  try {
    d.throwIfAborted();
    let h = await g(e.file.path);
    if (`${h.dev}:${h.ino}` !== e.file.identity)
      return {
        summary: "not placed: the downloaded file was replaced",
        output: { outcome: "failed", reason: "replaced" },
      };
    if (!t.keep_existing) await Pa(e.file.path, r);
    else if (!(await _zt(e.file.path, r)))
      return { summary: "left the file that was there", output: { outcome: "kept" } };
    return { summary: `placed ${e.file.size} bytes`, output: { outcome: "placed" } };
  } finally {
    await k(e.file.path, { force: !0 }).catch(() => {});
  }
}
export { S as downloadIntoHeldFolder, G as fetchAttachmentHere };
