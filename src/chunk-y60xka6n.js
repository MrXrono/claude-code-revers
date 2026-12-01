// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sm, xw, EH, Act, koe, Cct, Rct, Cns, Rns } from "/$bunfs/root/chunk-dp4gr656.js";
import { eIn } from "/$bunfs/root/chunk-e94tej22.js";
import { HD, _6, tNn, nNn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var A = [koe, "terminal", "browser"],
  a =
    /(< +(?:[Tt]ick|TICK|[Tt]erminal|TERMINAL|[Bb]rowser|BROWSER)\b(?! *[/>])|<\/?(?:Terminal|TERMINAL|Browser|BROWSER)\b)/,
  i = Io(() => [
    _6(C([...Act, Sm, xw, EH, Cct, eIn, ...Rct, ...Cns]).filter((e) => !A.includes(e))),
    _6(Rns, () => ""),
    tNn(),
    nNn(),
  ]),
  E = Io(() => _6(A)),
  s = new RegExp(`[${HD.open}]`, "iu");
function GX(e) {
  let T = (n) =>
      !s.test(n)
        ? n
        : i()
            .reduce((r, o) => r.replace(o, "&lt;"), n)
            .split(a)
            .map((r, o) => (o % 2 === 0 ? r.replace(E(), "&lt;") : r))
            .join(""),
    t = T(e),
    _ = T(ar(t));
  return ar(`${t}<`) === `${_}<` ? t : _;
}
export { GX };
