// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-ejmpcpyb.js";
import { wVe } from "/$bunfs/root/chunk-0pz3wppe.js";
import "/$bunfs/root/chunk-rp9hb2e8.js";
import "/$bunfs/root/chunk-cvfbzk1b.js";
import "/$bunfs/root/chunk-jtwnzrr9.js";
import "/$bunfs/root/chunk-km97xqf9.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import "/$bunfs/root/chunk-43ad939j.js";
import "/$bunfs/root/chunk-dbp7h2th.js";
import "/$bunfs/root/chunk-592bdwx6.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-16pxay6h.js";
import "/$bunfs/root/chunk-m9h4vw38.js";
import "/$bunfs/root/chunk-2nagfqm8.js";
import "/$bunfs/root/chunk-wc38jjpd.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-rb4mqfhk.js";
import "/$bunfs/root/chunk-9vsf23pf.js";
import "/$bunfs/root/chunk-2f28sjd2.js";
import "/$bunfs/root/chunk-at5h8wd2.js";
import "/$bunfs/root/chunk-hh04f5zh.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import "/$bunfs/root/chunk-k5vzsefg.js";
import "/$bunfs/root/chunk-jrsqz6tb.js";
import "/$bunfs/root/chunk-damdrea3.js";
import "/$bunfs/root/chunk-804jst39.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-26vejj70.js";
import "/$bunfs/root/chunk-2an4mg8z.js";
import "/$bunfs/root/chunk-0ctd58ej.js";
import "/$bunfs/root/chunk-w4a9fxt3.js";
import "/$bunfs/root/chunk-d7jxdbsq.js";
import "/$bunfs/root/chunk-fec5znh0.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-h74qjyr6.js";
import { hV, nfe, OQo } from "/$bunfs/root/chunk-92yg74mg.js";
import "/$bunfs/root/chunk-gp5zg7y0.js";
import "/$bunfs/root/chunk-hwwp0pj5.js";
import { tdo } from "/$bunfs/root/chunk-pc5q7edb.js";
import "/$bunfs/root/chunk-h56r03bj.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-axfqtr52.js";
import "/$bunfs/root/chunk-7jg200t7.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
function w(g) {
  let { [wVe]: n, ...e } = g;
  if (n === void 0 || n === null) return { tier: e, organization: null, memberLost: !1 };
  try {
    let r = tdo(n, hV(e, nfe).settings ?? {});
    if (r.notApplied.unreadable)
      return (
        m("hybrid_host_free_form_settings", "unreadable"),
        t(
          `--managed-settings: ignored all of ${wVe} (it must be a JSON object of at most 256 KiB, nested at most 32 levels)`,
          { level: "warn" },
        ),
        { tier: e, organization: null, memberLost: !0 }
      );
    let o = tdo(n, {}).settings,
      { names: d, more: s, atStrictest: l = [] } = r.notApplied;
    if (l.length > 0) a("hybrid_host_free_form_settings", "not_valid");
    else c("hybrid_host_free_form_settings");
    let f = OQo(o, {}, null, o);
    return (
      t(
        `--managed-settings: of ${wVe}, skipped, partly applied, or overridden by the host's own settings: ${d.join(", ") || "none"}${s > 0 ? `, and ${s} that Claude Code doesn't know` : ""}; not valid, so applied at a restrictive value: ${l.join(", ") || "none"}; taken, and no part of it applied in a session that a host starts: ${
          Object.keys(o)
            .filter((p) => !Object.hasOwn(f, p))
            .join(", ") || "none"
        }`,
      ),
      { tier: e, organization: { own: o, tier: r.settings }, memberLost: !1 }
    );
  } catch (r) {
    return (
      m("hybrid_host_free_form_settings", "threw"),
      i(r),
      t(`--managed-settings: ignored all of ${wVe} after an error`, { level: "warn" }),
      { tier: e, organization: null, memberLost: !0 }
    );
  }
}
export { w as takeFreeFormSettingsFromHostTier };
