// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var a = f(() =>
    u({
      file_uuid: o(),
      file_name: o(),
      is_image: M().nullish(),
      sha256: o().nullish().catch(null),
      file_size: T()
        .nullish()
        .catch(void 0),
      from_connector: M().nullish().catch(!0),
      project_folder_name: o()
        .nullish()
        .catch(void 0),
      from_connector_marker: o()
        .nullish()
        .catch(void 0),
      page_count: T()
        .nullish()
        .catch(void 0),
    }),
  ),
  i = f(() => u({ from_connector: M().nullish().catch(!0) })),
  l = 256;
function EN(n) {
  if (typeof n !== "object" || n === null || !("file_attachments" in n)) return [];
  return r(n.file_attachments);
}
function r(n) {
  if (!Array.isArray(n)) return [];
  let e = a();
  return n.slice(0, l).flatMap((c) => {
    let t = e.safeParse(c);
    return t.success ? [t.data] : [];
  });
}
function Irt(n) {
  if (
    typeof n !== "object" ||
    n === null ||
    !("silent_resend_of" in n) ||
    typeof n.silent_resend_of !== "string" ||
    n.silent_resend_of === "" ||
    !("silent_resend_files" in n) ||
    "file_attachments" in n ||
    m1o(n) === !1
  )
    return [];
  return r(n.silent_resend_files).filter((e) => e.sha256 === void 0);
}
function Mrt(n) {
  return (
    EN(n).some((e) => e.from_connector === !0) ||
    Irt(n).some((e) => e.from_connector === !0) ||
    i().safeParse(n).data?.from_connector === !0
  );
}
var s = f(() => u({ shouldQuery: M().optional() }));
function m1o(n) {
  return s().safeParse(n).data?.shouldQuery;
}
export { EN, Irt, Mrt, m1o };
