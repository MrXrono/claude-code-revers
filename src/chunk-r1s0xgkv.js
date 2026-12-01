// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { yis, vut } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qAt } from "/$bunfs/root/chunk-fec5znh0.js";
import { yH } from "/$bunfs/root/chunk-gf8j5gbz.js";
async function mqt() {
  await Promise.all([
    rn(vut(), 2000, "debug flush timeout (exec)").catch(() => {}),
    rn(qAt(), 2000, "diag flush timeout (exec)").catch(() => {}),
    rn(yis(), 2000, "pre-exit flush timeout (exec)").catch(() => {}),
    rn(yH(), 2000, "write queue drain timeout (exec)").catch(() => {}),
  ]);
}
export { mqt };
