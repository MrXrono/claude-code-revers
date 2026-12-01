// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
function hgn(n, e) {
  return dt("/bin/sh", ["-c", n], {
    cwd: "/",
    env: {
      PATH: "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      USER_TYPE: "external",
      NODE_ENV: "production",
    },
    extendEnv: !1,
    abortSignal: e,
    stdin: "ignore",
    stdout: "ignore",
    stderr: "ignore",
  }).then((r) => r.exitCode);
}
export { hgn };
