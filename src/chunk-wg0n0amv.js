// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { pR } from "/$bunfs/root/chunk-2an4mg8z.js";
import { nwe } from "/$bunfs/root/chunk-qe8mtpkz.js";
import { AOt, MSl } from "/$bunfs/root/chunk-2rgs8twz.js";
import { Y5e } from "/$bunfs/root/chunk-t2c5q3qa.js";
var Rbr = async (n, r) => {
  let o = r.toolState.get(nwe);
  if (n === "consent")
    try {
      return (
        await AOt(o, "agent_design_projects", r.credentials),
        {
          type: "text",
          value: `Design agent access granted for your Claude Design projects. Use /design revoke to undo.
${Y5e}`,
        }
      );
    } catch (e) {
      if (pR())
        return (
          t(`/design consent failed in a cloud session: ${d(e)}`, { level: "error" }),
          {
            type: "text",
            value:
              "Couldn't record Design agent access for your Claude Design projects from this cloud session. Try again, or grant it at claude.ai/design/settings and then retry your Design request.",
          }
        );
      return {
        type: "text",
        value: `Couldn't record Design agent access for ${"your Claude Design projects"} \u2014 ${d(e)}. Try again, or run /design-login to authorize Claude Design for this account.`,
      };
    }
  try {
    return (
      await MSl(o, "agent_design_projects", r.credentials),
      { type: "text", value: "Design agent access revoked for your Claude Design projects." }
    );
  } catch (e) {
    if (pR())
      return (
        t(`/design revoke failed in a cloud session: ${d(e)}`, { level: "error" }),
        {
          type: "text",
          value:
            "Couldn't revoke Design agent access for your Claude Design projects from this cloud session. Try again, or revoke it at claude.ai/design/settings.",
        }
      );
    return {
      type: "text",
      value: `Couldn't revoke Design agent access for ${"your Claude Design projects"} \u2014 ${d(e)}. Try again, or run /design-login to authorize Claude Design for this account.`,
    };
  }
};
export { Rbr };
