// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, Bu, bX, Umo } from "/$bunfs/root/chunk-j1694q4f.js";
import { cn, Td, _R, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { vZo } from "/$bunfs/root/chunk-km97xqf9.js";
import { zo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { hm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { WM, IP, XNs, IYn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { Pg, Fit, cm, Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Dd } from "/$bunfs/root/chunk-tn1atrfe.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { CHt } from "/$bunfs/root/chunk-p5r3sb8n.js";
import { JXt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { yJi } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { BOt } from "/$bunfs/root/chunk-fadj6j57.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as D } from "crypto";
import { join as p, resolve as k } from "path";
function w(i, o) {
  let d = Bu();
  if (d.some((u) => cn(k(u)) === o)) return !1;
  return (bX([...d, o]), WM(i), IP(i, "directory_added"), BOt(), !0);
}
async function Xkr(i, o, d) {
  let r = {
    type: "addDirectories",
    directories: [o],
    destination: d ? "localSettings" : "session",
  };
  if ((i.setToolPermissionContext((e) => Pg(e, r)), w(i.session, o)))
    Umo(o, Ao(re(), o).resolvedPath);
  if (
    (Me.refreshConfig(),
    i.storageV5 ? XNs(o, i.storageV5) : XNs(o),
    ![...JXt()].some((e) => cn(k(e)) === o))
  )
    yJi("--add-dir", o, i.storageV5);
  let n;
  if (d)
    try {
      let e;
      await Fit(r, i.storageV5, (a) => {
        e = a;
      }),
        (n =
          e === void 0
            ? `Added ${Pe.bold(o)} as a working directory and saved to local settings`
            : `Added ${Pe.bold(o)} as a working directory. ${e}`);
    } catch (e) {
      n = `Added ${Pe.bold(o)} as a working directory. Couldn't save it to local settings: ${e instanceof Error ? e.message : "Unknown error"}`;
    }
  else n = `Added ${Pe.bold(o)} as a working directory for this session`;
  if (Y(i).blockFileToolReadsOutsideWorkingDirectories === !0 && !hm())
    n +=
      ". The file tools still refuse it: they count only the folders that this session was launched with";
  let h = D();
  return (
    IYn(i.session, o, "slash_command", { storageV5: i.storageV5, credentials: i.credentials })
      .then(async ({ results: e, systemMessages: a }) => {
        for (let s of e)
          if (!s.succeeded && s.output)
            t(`DirectoryAdded hook failed: ${s.output}`, { level: "error" });
        let l = U(e, (s) => !s.succeeded),
          c = [
            ...(await Promise.all(
              a.map((s, f) =>
                CHt(s, `add-dir-${h}-${f}`, "systemMessage", { storageV5: i.storageV5 }).then(
                  (g) => `DirectoryAdded hook: ${g}`,
                ),
              ),
            )),
            ...(l > 0
              ? [
                  `${l} DirectoryAdded ${P(l, "hook")} failed; output is in the debug log, not shown here`,
                ]
              : []),
          ];
        if (c.length > 0)
          i.messageQueue.enqueuePendingNotification({
            value: c.join(`
`),
            mode: "task-notification",
            rowSource: "hook",
            skipAttachments: !0,
            agentId: at(),
            isMeta: !0,
          });
      })
      .catch((e) => {
        i.messageQueue.enqueuePendingNotification({
          value: `DirectoryAdded hook execution failed: ${e instanceof Error ? e.message : String(e)}`,
          mode: "task-notification",
          rowSource: "hook",
          skipAttachments: !0,
          agentId: at(),
          isMeta: !0,
        });
      }),
    n
  );
}
function IRo(i, o) {
  let d = Y(i);
  if (o.isExactMatch || !o.isOriginalCwd) return null;
  let u = re(),
    { resolvedPath: r, isCanonical: y } = Ao(u, o.absolutePath),
    { resolvedPath: n, isCanonical: h } = Ao(u, o.workingDir),
    e = Pe.bold(zo(o.directoryPath));
  if (!y || !h) {
    if ([o.absolutePath, o.workingDir].some((m) => Oa(m) || Td(m) || _R(m))) return null;
    return `${e} couldn't be resolved to a real location, so its skills, commands, and agents weren't loaded. Check that it is a directory inside the working directory and try again.`;
  }
  if (
    !cm(o.absolutePath, { ...d, additionalWorkingDirectories: new Map() }) ||
    !Ma(r, n, { caseFold: !1, skipPrivateAlias: !0, uncShapeParity: !0 })
  ) {
    let m = zo(r);
    return r === o.absolutePath
      ? `${e} leads outside the working directory, so its skills, commands, and agents weren't loaded. Add that location with /add-dir to grant access to it.`
      : `${e} leads outside the working directory through a link (it resolves to ${Pe.bold(m)}), so its skills, commands, and agents weren't loaded. Run /add-dir ${m} to grant access to it.`;
  }
  if (r === n) return null;
  let a = `${e} is inside the current working directory ${Pe.bold(zo(o.workingDir))}`,
    l = Yt("projectSettings"),
    c = l && !or("skills", { explicitlyRequested: !0 }) && !Dd("skills"),
    s = l && !or("agents") && !Dd("agents");
  if (!c && !s)
    return `${a}; skills, commands, and agents from additional directories are disabled in this session, so nothing was loaded.`;
  let f = c && s ? "skills, commands, and agents" : c ? "skills and commands" : "agents";
  if (
    vZo([
      o.absolutePath,
      p(o.absolutePath, ".claude"),
      p(o.absolutePath, ".claude", "skills"),
      p(o.absolutePath, ".claude", "commands"),
    ])
  )
    return `${a}; it is in a connector-downloads folder, where Claude Code saves files downloaded from claude.ai connectors, so its ${f} weren't loaded. To load them, copy the folder to a place outside connector-downloads and add the copy.`;
  let g = w(i.session, o.absolutePath);
  if (g) Umo(o.absolutePath, r), Me.refreshConfig();
  return g
    ? `${a}; loading its ${f} for this session.`
    : `${a}; its ${f} are already included for this session.`;
}
export { Xkr, IRo };
