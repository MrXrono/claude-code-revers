// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { awe } from "/$bunfs/root/chunk-9f9g705y.js";
import { pg } from "/$bunfs/root/chunk-f933qxrf.js";
import { ast } from "/$bunfs/root/chunk-p1rnvzex.js";
import { rYe } from "/$bunfs/root/chunk-kq6td92c.js";
import { zet, Oht } from "/$bunfs/root/chunk-xcx32k8n.js";
import { syn } from "/$bunfs/root/chunk-3dtyztqz.js";
import { nve } from "/$bunfs/root/chunk-jt0q412w.js";
function rPo(e) {
  if (rYe(e.client, e.name) !== void 0) return "file_reference";
  if (syn(e.meta) !== void 0 && ast.some((o) => nve(e.client, o))) return "listed_mark";
  if (pg(e.client.config) === void 0 && awe(e.client) === void 0) return;
  let { marked: r, unfilled: n, everyCall: i } = zet(e.schema);
  return r.length > 0 || n.length > 0 || i || Oht(e.schema).length > 0 ? "schema_mark" : void 0;
}
export { rPo };
