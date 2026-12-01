// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { NE } from "/$bunfs/root/chunk-cvwep0y9.js";
import { sor } from "/$bunfs/root/chunk-dt7n91yb.js";
import { IE, xtr, Ptr, n4a } from "/$bunfs/root/chunk-j1694q4f.js";
import { Gl } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { J2a, t, te, ES } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { lGt, xV, RTe, Fpo, Kui, Gan } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { L_e, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ybe, m_ } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { X9t } from "/$bunfs/root/chunk-j5pd7dr0.js";
import { iao, b7, Sao, Tlt, OPa, ROe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ir, Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Wv } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { ufo, lCd } from "/$bunfs/root/chunk-gp5zg7y0.js";
import { oIe, $dt, r6, Bdt, fEe, R0n, Hue } from "/$bunfs/root/chunk-xs6bnakv.js";
import { a6 } from "/$bunfs/root/chunk-j85bstts.js";
import { Fv } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Gdo } from "/$bunfs/root/chunk-aaeye8h9.js";
import { KK } from "/$bunfs/root/chunk-bshgsv3r.js";
import { GDa } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { DQ } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { v1t } from "/$bunfs/root/chunk-z0yrs0gt.js";
import { rso, hYr, rtn, $Ta, Wc, qTa, SYr, sso } from "/$bunfs/root/chunk-abj28dzx.js";
import { cs, P6r } from "/$bunfs/root/chunk-qfz87zr9.js";
import { nrl } from "/$bunfs/root/chunk-t1nqq63y.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { createServer as A } from "net";
function xor(e, o, m) {
  return new Promise((f, E) => {
    let p = (r) => {
        i.close(), E(r);
      },
      i = A((r) => {
        let c = "";
        r.setEncoding("utf8"),
          r.on("data", (d) => {
            if (((c += d), m && c.length > 8388608)) {
              r.destroy();
              return;
            }
            let _ = c.indexOf(`
`);
            if (_ < 0) return;
            if (m) {
              let a;
              try {
                a = te(c.slice(0, _));
              } catch {
                a = void 0;
              }
              if (!a || !KK(a.auth, m)) {
                r.destroy();
                return;
              }
              i.close(), f(a);
              return;
            }
            i.close();
            try {
              f(te(c.slice(0, _)));
            } catch (a) {
              E(a);
            }
          }),
          r.on("error", m ? () => r.destroy() : p);
      });
    if ((i.on("error", p), o))
      i.once("listening", () => {
        try {
          o();
        } catch (r) {
          p(H(r));
        }
      });
    i.listen(e);
  });
}
async function Por(e, o, m) {
  let f = performance.now(),
    E = await Wv(e.cwd, void 0);
  ES(E);
  let p = { originalCwd: E, projectRoot: E, cwd: E };
  if (e.sessionId) IE(NE(e.sessionId), "spare_claim", null, p);
  else xtr(p);
  Bo(), ROe(), Tlt(), Ptr(), P6r(), a6({ warm_spare_claimed: 1 });
  let i = Le(e.env.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST);
  if (i) {
    for (let n of Object.keys(process.env))
      if ((RTe(n) || n === "ANTHROPIC_CUSTOM_HEADERS" || Fpo(n) || Gan(n)) && !Kui(n))
        delete process.env[n];
  }
  if (oIe(e.env)) $Ta();
  if (
    (s.unset("ANTHROPIC_AUTH_TOKEN"),
    s.unset("ANTHROPIC_API_KEY"),
    s.unset("CLAUDE_CODE_OAUTH_TOKEN"),
    e.env[m_])
  ) {
    s.unset("ANTHROPIC_FEDERATION_RULE_ID");
    for (let n of Ybe) s.unset(n);
  }
  s.unset("CLAUDE_CODE_CONFIG_WATCH_EVENTS"),
    s.unset("CLAUDE_CODE_WITHHOLD_PRODUCT_EVENTS"),
    s.unset("CLAUDE_BG_SOCK_ADMIT_SILENT_PEERS");
  let { kept: r, dropped: c } = hYr(e.env),
    d = i && sso(SYr(Wc() ?? {}, Object.keys(r), r), Kui);
  if ((Object.assign(process.env, r), r6())) sso(SYr(Wc(), Object.keys(r), r), $dt);
  if ((GDa(), lCd(), ufo())) {
    let { mdm: n, hkcu: g, wslInherits: S, whereAsked: h, readOutcomes: v } = await Hue();
    fEe(n, g, S, h, v), Bdt(v);
  }
  if (((process.argv = [process.argv[0], process.argv[1], ...e.argv]), !e.sessionId)) {
    let n = sor();
    if (n) IE(NE(n), "spare_claim");
  }
  if (
    (Bo(),
    (R0n().failedFor = void 0),
    ir().forgetFirstReads({ checkAgain: !0 }),
    J2a(),
    c.length > 0)
  )
    O(c);
  m?.(), OPa(), qd.reset();
  let _ = performance.now();
  if (
    (await nrl(e.argv),
    cs("spare_claim_token_file_wait_ms", performance.now() - _, _),
    n4a(),
    iao(),
    v1t(),
    DQ(),
    Sao({ preservePendingExposures: !0, preserveLoggedExposures: !0 }),
    b7(),
    qTa(Object.keys(r), r) || d)
  )
    Gdo();
  Fv();
  let { main: a } = await o;
  cs("spare_claim_apply_ms", performance.now() - f, f), await a();
}
var u = 8;
function O(e) {
  if (
    (e.slice(0, u).forEach(({ name: o, problem: m }) => {
      t(
        `[bg-spare] environment variable ${rtn(o)} was not applied to this background session: ${rso[m]}. Programs it starts will not see it.`,
        { level: "warn" },
      );
    }),
    e.length > u)
  ) {
    let o = e.length - u;
    t(
      `[bg-spare] \u2026and ${o} more environment ${P(o, "variable was", "variables were")} not applied.`,
      { level: "warn" },
    );
  }
  l("tengu_bg_claim_env_dropped", {
    dropped: e.length,
    nul_in_value: U(e, (o) => o.problem === "nul-in-value"),
    invalid_name: U(e, (o) => o.problem === "invalid-name"),
    non_string_value: U(e, (o) => o.problem === "non-string-value"),
    name_classes: Gl(C(e.map((o) => D(o.name)))),
  });
}
function D(e) {
  return e === "PATH"
    ? "path"
    : e.startsWith("CLAUDE_BG_") ||
        e === "CLAUDE_JOB_DIR" ||
        e === "CLAUDE_CODE_SESSION_KIND" ||
        e === "CLAUDE_CODE_SESSION_NAME"
      ? "bg_worker"
      : xV.includes(e)
        ? "credential"
        : lGt.includes(e)
          ? "gateway"
          : X9t.has(e)
            ? "provider"
            : L_e(s).includes(e)
              ? "declared"
              : "other";
}
export { xor, Por };
