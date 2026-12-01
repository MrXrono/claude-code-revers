// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { LC } from "/$bunfs/root/chunk-cf3fe025.js";
function t() {
  let r;
  return {
    set: (e) => {
      r = e;
    },
    current: () => r,
  };
}
var I2s = t();
var z7t = I2s.current;
var p = new Map([
  ["cc-plugin-easel@builtin", "5b32e978-96ac-4246-9516-bacde0aa0030"],
  ["cc-plugin-plugin-authoring@builtin", "4da33628-d6e9-418b-ad07-91dbd8026ab9"],
]);
function KTn(r) {
  return r.type === "http" && z7t()?.serves?.(r.url)
    ? new URL(r.url).pathname.split("/")[1]
    : void 0;
}
function u3l(r) {
  let e = LC(r)?.pluginStorageId;
  return p.get(e);
}
export { I2s, z7t, KTn, u3l };
