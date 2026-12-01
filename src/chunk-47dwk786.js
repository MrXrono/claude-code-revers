// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
async function AKt(n, e) {
  return (await Vms(n, e))?.tags ?? null;
}
async function Vms(n, e) {
  try {
    let s = e.getAccessToken ? await e.getAccessToken() : void 0,
      { getBridgeSessionOrStatus: i } = await import("/$bunfs/root/chunk-6h5x19jn.js"),
      { session: r } = await i(n, {
        baseUrl: e.baseUrl,
        ...(s && { getAccessToken: () => s }),
        credentials: e.credentials,
        useV2: !0,
      });
    if (!r || !Array.isArray(r.tags)) return null;
    let a = typeof r.created_at === "string" ? Date.parse(r.created_at) : Number.NaN;
    return { tags: r.tags, createdAtMs: Number.isNaN(a) ? void 0 : a };
  } catch (s) {
    return (t(`[bridge:session] session tag read failed: ${d(s)}`, { level: "warn" }), null);
  }
}
export { AKt, Vms };
