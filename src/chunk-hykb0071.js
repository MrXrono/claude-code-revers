// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { x1 } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ke, lr, Zae, Bu } from "/$bunfs/root/chunk-j1694q4f.js";
import { y, Eut, utr } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Zw } from "/$bunfs/root/chunk-dbp7h2th.js";
import { uX, Dt, Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { CAs } from "/$bunfs/root/chunk-jn06watt.js";
import { tKs } from "/$bunfs/root/chunk-ya9crvy2.js";
import { lE, Zno, Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { stat as h } from "fs/promises";
import { dirname as g, resolve as s, sep as c } from "path";
var m = "bot_protected_tengu_lucky_dolphin";
async function YSe(e, r, { refuseDroppedNameEnd: a = !1 } = {}) {
  if (!e) return { resultType: "emptyPath" };
  if (lr() === null) return { resultType: "invalidPath", directoryPath: e, containsNullByte: !1 };
  let t;
  try {
    t = s(Dt(e));
  } catch (o) {
    let n = o instanceof uX;
    if (!n) i(Error("validateDirectoryForWorkspace: expandPath threw"));
    return { resultType: "invalidPath", directoryPath: e, containsNullByte: n };
  }
  if (Oa(e) || (await Eut(t, Zae())))
    return { resultType: "networkPath", directoryPath: e, absolutePath: t };
  try {
    if (!(await h(t)).isDirectory())
      return { resultType: "notADirectory", directoryPath: e, absolutePath: t };
  } catch (o) {
    if (!_n(o))
      i(
        Object.assign(Error("validateDirectoryForWorkspace: unexpected stat errno"), {
          code: b(o),
        }),
      );
    return { resultType: "pathNotFound", directoryPath: e, absolutePath: t };
  }
  if (a && X(m, { safe: !0 })) {
    let { paths: o, vetted: n } = await utr(t),
      l = [t, ...o].find((d) => d !== d.trimEnd() || (E() === "windows" && tKs.test(d)));
    if (l !== void 0)
      return {
        resultType: "nameEndIsDropped",
        directoryPath: e,
        absolutePath: t,
        droppedSpelling: l,
      };
    if (!n) return { resultType: "networkPath", directoryPath: e, absolutePath: t };
  }
  let p = Zw(r) || r.blockWritesOutsideWorkingDirectories ? Zno(r) : lE(r),
    u = ke();
  for (let o of p)
    if (Ma(t, o, { caseFold: !1 }))
      return {
        resultType: "alreadyInWorkingDirectory",
        directoryPath: e,
        absolutePath: t,
        workingDir: o,
        isExactMatch: s(o) === t,
        isOriginalCwd: o === u,
      };
  return { resultType: "success", absolutePath: t };
}
function nVn(e) {
  return e.resultType === "success" ||
    (e.resultType === "alreadyInWorkingDirectory" &&
      e.isOriginalCwd &&
      !Bu().includes(e.absolutePath))
    ? CAs(e.absolutePath)
    : void 0;
}
async function Fzd(e, r = CAs) {
  return (
    await Promise.all(
      C([s(x1, Ca(e, x1) ?? e), s(x1, e)]).map((t) => YSe(t.endsWith(c) ? t : t + c, Bd())),
    )
  ).flatMap((t) =>
    t.resultType === "success" ||
    t.resultType === "alreadyInWorkingDirectory" ||
    t.resultType === "networkPath"
      ? (r(t.absolutePath, t.resultType !== "networkPath") ?? [])
      : [],
  );
}
function q4e(e) {
  switch (e.resultType) {
    case "emptyPath":
      return "Give a directory path.";
    case "invalidPath": {
      let r = Pe.bold(y(e.directoryPath));
      return e.containsNullByte
        ? `Path ${r} contains a null character, so it can't be used as a working directory. Remove the null character from the path or from the settings entry that lists it.`
        : `Path ${r} couldn't be resolved, so it can't be used as a working directory. Check the path or the settings entry that lists it.`;
    }
    case "pathNotFound":
      return `Path ${Pe.bold(e.absolutePath)} was not found.`;
    case "networkPath":
      return `${Pe.bold(e.directoryPath)} is a network path, which cannot be added as a working directory. On Windows, map the share to a drive letter and pass it at launch with --add-dir (a drive letter added mid-session does not yet carry remote-read trust).`;
    case "nameEndIsDropped":
      return `${Pe.bold(y(e.droppedSpelling))} can't be added: the end of its name would be dropped, and that names a different folder. Rename the folder.`;
    case "notADirectory": {
      let r = g(e.absolutePath);
      return `${Pe.bold(e.directoryPath)} is not a directory. Did you mean to add the parent directory ${Pe.bold(r)}?`;
    }
    case "alreadyInWorkingDirectory": {
      let r = Pe.bold(e.directoryPath);
      if (e.isExactMatch)
        return e.isOriginalCwd
          ? `${r} is already the current working directory.`
          : `${r} is already added as a working directory.`;
      let a = e.isOriginalCwd
        ? "the current working directory"
        : "the additional working directory";
      return `${r} is already accessible within ${a} ${Pe.bold(e.workingDir)}.`;
    }
    case "success":
      return `Added ${Pe.bold(e.absolutePath)} as a working directory.`;
  }
}
export { YSe, nVn, Fzd, q4e };
