// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tut, o, T, x, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Lll } from "/$bunfs/root/chunk-4h86dc77.js";
import { p$e } from "/$bunfs/root/chunk-bbcnyp22.js";
import { Er, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Y$ } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { n7o } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { mSs } from "/$bunfs/root/chunk-w3zbtnpq.js";
import { yr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { CSe, YBe } from "/$bunfs/root/chunk-3hm3qbwb.js";
import { Tee } from "/$bunfs/root/chunk-0j25q3gw.js";
import { Cmr } from "/$bunfs/root/chunk-fxzm82hr.js";
import { R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { Dui } from "/$bunfs/root/chunk-0xbq7p7z.js";
import { close as E } from "fs";
function P(e, t, n) {
  (async () => {
    let r = (() => {
      try {
        return Bun.file(e).stream().getReader();
      } catch {
        return;
      }
    })();
    if (r === void 0) {
      n("read_failed");
      return;
    }
    let i = r,
      d = new TextDecoder(),
      a = "",
      s = (p) => {
        i.cancel().catch(() => {}), n(p);
      };
    for (;;) {
      let p;
      try {
        let l = await i.read();
        if (l.done) {
          n("eof");
          return;
        }
        p = l.value;
      } catch {
        s("read_failed");
        return;
      }
      a += d.decode(p, { stream: !0 });
      let h = a.split(`
`);
      a = h.pop() ?? "";
      for (let l of h) {
        let k;
        try {
          k = te(l);
        } catch {
          s("bad_line");
          return;
        }
        try {
          t(k);
        } catch {
          s("frame_threw");
          return;
        }
      }
    }
  })();
}
var GWd = 69,
  D = 77,
  MMd = 78,
  Kko = 28471,
  L = 8000,
  N = 64,
  z = 33554432,
  F = 1013,
  C = y({
    type: "error",
    error: {
      type: "not_forwarded",
      reason: "tool_server_starting",
      message: "the tool server is still starting, so this request did not run",
    },
  }),
  M = 600000,
  B = 1;
function j(e) {
  let t = mSs(e);
  if (t.ok) return p$e(t.origin) === null ? t.origin : void 0;
  let n = URL.parse(e);
  return n?.protocol === "http:" && R_(n.hostname) && (e === n.origin || e === `${n.origin}/`)
    ? n.origin
    : void 0;
}
var U = f(() =>
  u({
    v: x(1),
    session_id: o().min(1),
    session_token: o().min(1),
    api_base_url: o().transform((e, t) => {
      let n = j(e);
      if (n === void 0) return (t.addIssue({ code: "custom" }), tut);
      return n;
    }),
    session_token_expires_at: T()
      .int()
      .min(1e9)
      .optional()
      .catch(void 0),
    file_upload_path: o()
      .regex(/^\/(?!\/)/)
      .optional()
      .catch(void 0),
    tool_host: Cmr()
      .optional()
      .catch(void 0),
    git_token: o()
      .min(1)
      .optional()
      .catch(void 0),
  }),
);
function zWd(e) {
  if (e === void 0) return;
  try {
    return U().safeParse(te(e)).data;
  } catch {
    return;
  }
}
var V = f(() =>
  pt([u({ token: o().min(1) }), u({ git_token: o().min(1) }), u({ give_up: x(!0) })]),
);
class DMd extends Error {}
function KWd(e, t, n) {
  if (e !== "http" || t !== Kko) return `needs --transport http and --port ${Kko}`;
  if (n === void 0)
    return 'needs one line of JSON on standard input, which must be a pipe: "v": 1, "session_id", "session_token", and "api_base_url" set to the https origin of an Anthropic host';
  if (!Un()) return "does not dial under a provider other than Anthropic";
  return gt() && !Tn()
    ? "does not dial while CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC is set"
    : void 0;
}
function VWd(e, t, n = (i) => void yr(i), r) {
  let i = I(),
    d = A(
      t,
      new Set([e.boundPort]),
      {
        boundPort: e.boundPort,
        authToken: e.authToken,
        answerInProcess: () => (i.isOn() ? e.answer : void 0),
      },
      n,
      void 0,
      r,
    );
  return (
    c("cli_mcp_serve_session_tunnel"),
    {
      ...d,
      stop() {
        i.stop(), d.stop();
      },
    }
  );
}
function pxi(e, t = (n) => void yr(n)) {
  let n,
    r,
    i = new Set(),
    d = A(
      e,
      i,
      {
        get boundPort() {
          return n?.boundPort ?? Kko;
        },
        get authToken() {
          return n?.authToken ?? "";
        },
        answerInProcess: () => (r?.isOn() ? n?.answer : void 0),
      },
      t,
      {
        deadlineMs: L,
        maxFrames: N,
        maxBytes: z,
        answer: { statusCode: 503, contentType: "application/json", body: C },
        closeCode: F,
        onClosing: () => YBe(nr(CSe), "deadline_closed_at_ms"),
      },
    );
  return {
    async adopt(a) {
      if (((n = a), i.add(a.boundPort), (r = I()), (await d.endHold()) === "gone")) {
        r.stop();
        return;
      }
      YBe(nr(CSe), "adopted_at_ms"), c("cli_mcp_serve_session_tunnel");
      let { stop: s } = r;
      return {
        ...d,
        stop() {
          s(), d.stop();
        },
      };
    },
  };
}
function A(e, t, n, r, i, d) {
  return G(
    {
      sessionId: e.session_id,
      apiBaseUrl: e.api_base_url,
      accessToken: e.session_token,
      allowedPorts: t,
      policyStopEnforce: !0,
      livenessEnforce: !0,
      livenessDeadlineMs: M,
      quietLivenessPings: B,
      hold: i,
      toolServer: {
        get port() {
          return n.boundPort;
        },
        get authToken() {
          return n.authToken;
        },
        answerInProcess: n.answerInProcess,
        asksForBinaryFrames: LS.CLAUDE_CODE_MCP_SERVE_TUNNEL_BINARY_FRAMES,
        onOpen: () => YBe(nr(CSe), "tunnel_open_at_ms"),
      },
      ...(d && { onDialFailed: d }),
    },
    e.session_token_expires_at,
    (a, s) => {
      process.stderr.write(
        s === "policy"
          ? `--session-tunnel: ${a}
`
          : s === "runner_gave_up"
            ? `--session-tunnel: exiting: the runner cannot get this server's tunnel back after a VM move
`
            : `--session-tunnel: ${X[s]} (${a}); start another server${s === "renewed_token_unreachable" ? "" : " with a fresh token"}
`,
      ),
        m("cli_mcp_serve_session_tunnel", s === "policy" ? "relay_refused" : s),
        r(s === "policy" ? MMd : D);
    },
  );
}
function I() {
  let e = b(),
    t = Er(() => {
      e = b();
    });
  return { isOn: () => e, stop: t };
}
function b() {
  return S("tengu_compressed_marshmallow", !1);
}
function qWd(e) {
  if (e === void 0) return;
  let t = Dui(e);
  if (t !== "socket") {
    if (
      (m("cli_mcp_serve_token_update", t === "not_open" ? "not_open" : "not_a_socket"),
      t === "pipe")
    )
      E(e, () => {});
    return;
  }
  if (!nr(Tee).madeNonDumpable) {
    m("cli_mcp_serve_token_update", "not_made_non_dumpable"), E(e, () => {});
    return;
  }
  return e;
}
function YWd(e, t) {
  e.expectTokens(!0),
    P(
      t,
      (n) => {
        let r = V().safeParse(n).data;
        if (r === void 0) {
          m("cli_mcp_serve_token_update", "unreadable_line");
          return;
        }
        if ("give_up" in r) {
          e.abandon();
          return;
        }
        if ("token" in r) (nr(Tee).renewedToken = r.token), e.updateToken(r.token);
        else n7o(r.git_token);
        c("cli_mcp_serve_token_update");
      },
      (n) => {
        if ((e.expectTokens(!1), n !== "eof")) m("cli_mcp_serve_token_update", n), E(t, () => {});
      },
    );
}
function G(e, t, n) {
  let r = e.accessToken,
    i = !1,
    d = !1,
    a = 0,
    s = { token: r, renewals: a },
    p = !1,
    h = e.hold,
    l = k();
  function k() {
    let _ = a,
      H = h;
    return (
      (h = void 0),
      Lll({
        ...e,
        hold: H,
        accessToken: r,
        onEstablishedClose: () => {
          s = { token: r, renewals: a };
        },
        onDialFailed: () => {
          if (d && !p) {
            (p = !0), l.stop(), n("", "runner_gave_up");
            return;
          }
          e.onDialFailed?.();
        },
        onPermanentFailure: (g, R) => {
          if (p) return;
          if (R === "policy") {
            n(g, "policy");
            return;
          }
          let v = O(r, t);
          if (!i && v.expiry !== null && v.expiry * 1000 < Date.now()) {
            n(g, v.own ? "token_expired" : "stated_expiry_passed");
            return;
          }
          let w = O(s.token, t).expiry;
          if (_ > s.renewals && w !== null && w * 1000 < Date.now()) {
            n(g, "renewed_token_unreachable");
            return;
          }
          process.stderr.write(`--session-tunnel: cannot reach the relay (${g}); dialing again
`),
            (l = k());
        },
      })
    );
  }
  return {
    updateToken(_) {
      (r = _), a++, l.updateAccessToken(_), l.dialNow?.();
    },
    expectTokens(_) {
      i = _;
    },
    endHold: () => l.endHold(),
    abandon() {
      d = !0;
    },
    stop() {
      (p = !0), l.stop();
    },
  };
}
var X = {
  token_expired: "the token has expired",
  stated_expiry_passed: "the session_token_expires_at it was started with has passed",
  renewed_token_unreachable:
    "the relay could not be reached with a renewed token, and the token held when the relay was last reached (or at start-up) has expired",
};
function O(e, t) {
  let n = Y$(e);
  return { expiry: n ?? t ?? null, own: n !== null };
}
export { GWd, MMd, Kko, zWd, DMd, KWd, VWd, pxi, qWd, YWd };
