// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { T5r } from "/$bunfs/root/chunk-t7bdwc06.js";
import { hCe } from "/$bunfs/root/chunk-80fdvzwc.js";
var sUi = new Set(["invoke-command", "start-job", "start-threadjob", "register-scheduledjob"]),
  iUi = new Set([
    "invoke-command",
    "invoke-expression",
    "start-job",
    "start-threadjob",
    "register-scheduledjob",
    "register-engineevent",
    "register-objectevent",
    "register-wmievent",
    "new-pssession",
    "enter-pssession",
  ]),
  aUi = new Set([
    "import-module",
    "ipmo",
    "install-module",
    "save-module",
    "update-module",
    "install-script",
    "save-script",
  ]),
  o = [
    "pwsh",
    "powershell",
    "cmd",
    "bash",
    "wsl",
    "sh",
    "start-process",
    "start",
    "add-type",
    "new-object",
  ];
function s(t) {
  return Object.entries(hCe)
    .filter(([, e]) => t.has(e.toLowerCase()))
    .map(([e]) => e);
}
var r = new Set(["invoke-webrequest", "invoke-restmethod"]),
  n = new Set(["set-alias", "sal", "new-alias", "nal", "set-variable", "sv", "new-variable", "nv"]),
  i = new Set(["invoke-wmimethod", "iwmi", "invoke-cimmethod", "icim", "wmic", "wmic.exe"]),
  a = new Set([
    "select-object",
    "sort-object",
    "group-object",
    "where-object",
    "measure-object",
    "write-output",
    "write-host",
    "start-sleep",
    "format-table",
    "format-list",
    "format-wide",
    "format-custom",
    "out-string",
    "out-host",
    "get-module",
    "ipconfig",
    "hostname",
    "route",
    "arp",
  ]),
  tbl = (() => {
    let t = new Set([
      ...o,
      ...sUi,
      ...iUi,
      ...aUi,
      ...r,
      ...n,
      ...i,
      ...a,
      "foreach-object",
      "module",
      "convertfrom-csv",
      "import-csv",
      "ipcsv",
      ...T5r.filter((e) => !e.includes(" ")),
    ]);
    return new Set([...t, ...s(t)]);
  })();
export { sUi, iUi, aUi, tbl };
