// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $in } from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { yu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { _hr } from "/$bunfs/root/chunk-dm2bmrny.js";
async function yrr(r) {
  if (!yu()) throw Error("ENOTMEMORY: not a tool container that Anthropic hosts");
  let e = $in(r),
    o = await _hr(e, 3);
  if (typeof o === "string")
    throw (
      t(`No folder in memory for the Projects tool's files: ${o}`, { level: "warn" }),
      Error("ENOTMEMORY: no folder in memory")
    );
  return { path: o.at, [Symbol.asyncDispose]: () => o.release() };
}
export { yrr };
