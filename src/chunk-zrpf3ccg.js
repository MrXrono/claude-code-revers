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
import { _P } from "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import { eh } from "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { spawn as S } from "child_process";
import { readFile as N } from "fs/promises";
class k {
  audioNapi = null;
  audioNapiPromise = null;
  arecordProbe = null;
  linuxAlsaCardsProbe = null;
  activeRecorder = null;
  activeForwardedSocket = null;
  forwardedStartGeneration = 0;
  nativeRecordingActive = !1;
}
var u = new W(() => new k()),
  F = 5000;
function R(e) {
  e.kill("SIGTERM");
  let o = setTimeout((r) => r.kill("SIGKILL"), F, e);
  o.unref(), e.once("close", () => clearTimeout(o));
}
import { homedir as x } from "os";
import { join as y } from "path";
var Z = y(x(), ".cache", "coder-audio", "port"),
  ee = y(x(), ".cache", "coder-audio", "token");
var w = { started: !0 },
  C = { started: !1, superseded: !0 };
function p(e) {
  return (
    (e.audioNapiPromise ??= (async () => {
      let o = Date.now(),
        r = await import("/$bunfs/root/chunk-dcnz2m9j.js");
      return (
        r.isNativeAudioAvailable(),
        (e.audioNapi = r),
        t(`[voice] audio-capture-napi loaded in ${Date.now() - o}ms`),
        r
      );
    })()),
    e.audioNapiPromise
  );
}
var b = 16000,
  A = 1,
  T = "2.0",
  P = "3%";
async function l(e) {
  return (await At(e, ["--version"], { timeout: 3000, useCwd: !1 })).code === 0;
}
function D(e) {
  return (
    (e.arecordProbe ??= new Promise((o) => {
      let r = S(
          "arecord",
          ["-f", "S16_LE", "-r", String(b), "-c", String(A), "-t", "raw", "/dev/null"],
          { stdio: ["ignore", "ignore", "pipe"], windowsHide: !0 },
        ),
        n = "";
      r.stderr?.on("data", (d) => {
        n += d.toString();
      });
      let i = setTimeout(
        (d, a) => {
          d.kill("SIGTERM"), a({ ok: !0, stderr: "" });
        },
        150,
        r,
        o,
      );
      r.once("close", (d) => {
        clearTimeout(i), o({ ok: d === 0, stderr: n.trim() });
      }),
        r.once("error", () => {
          clearTimeout(i), o({ ok: !1, stderr: "arecord: command not found" });
        });
    })),
    e.arecordProbe
  );
}
function h(e) {
  return (
    (e.linuxAlsaCardsProbe ??= N("/proc/asound/cards", "utf8").then(
      (o) => {
        let r = o.trim();
        return r !== "" && !r.includes("no soundcards");
      },
      () => !1,
    )),
    e.linuxAlsaCardsProbe
  );
}
async function O() {
  if (await l("apt-get"))
    return {
      cmd: "sudo",
      args: ["apt-get", "install", "-y", "sox"],
      displayCommand: "sudo apt-get install sox",
    };
  if (await l("dnf"))
    return {
      cmd: "sudo",
      args: ["dnf", "install", "-y", "sox"],
      displayCommand: "sudo dnf install sox",
    };
  if (await l("pacman"))
    return {
      cmd: "sudo",
      args: ["pacman", "-S", "--noconfirm", "sox"],
      displayCommand: "sudo pacman -S sox",
    };
  return null;
}
async function Ee(e) {
  let o = u.of(e);
  if ((await p(o)).isNativeAudioAvailable() && (await h(o)))
    return { available: !0, missing: [], installCommand: null };
  if (await l("arecord")) return { available: !0, missing: [], installCommand: null };
  let n = [];
  if (!(await l("sox"))) n.push("sox (rec command)");
  let i = n.length > 0 ? await O() : null;
  return { available: n.length === 0, missing: n, installCommand: i?.displayCommand ?? null };
}
async function he(e) {
  let o = u.of(e);
  if (!(await p(o)).isNativeAudioAvailable()) return !0;
  let n = await _(
    e,
    (i) => {},
    () => {},
    { silenceDetection: !1, stillWanted: () => !o.activeRecorder && !o.nativeRecordingActive },
  );
  if (n.started) return (U(e), !0);
  return n.superseded;
}
async function ke(e, o = {}) {
  if (_P() || s.CLAUDE_CODE_REMOTE)
    return {
      available: !1,
      reason: `Voice mode needs a microphone, and there's no audio device here.

Run Claude Code on your computer to use voice mode.`,
    };
  let r = u.of(e);
  if ((await p(r)).isNativeAudioAvailable() && (await h(r))) return { available: !0, reason: null };
  let i =
    `Voice mode could not find a working audio recorder in WSL.

` +
    `WSL2 with WSLg provides audio via PulseAudio \u2014 install SoX with its PulseAudio backend (sudo apt install sox libsox-fmt-pulse) so Claude Code can record through it.

` +
    "If WSLg is not available (for example WSL1), run Claude Code in native Windows instead.";
  if (await l("arecord")) {
    let a = await D(r);
    if (a.ok) return { available: !0, reason: null };
    t(`[voice] arecord probe failed: ${a.stderr}`);
  }
  let d = await l("sox");
  if (d && (await l("rec"))) return { available: !0, reason: null };
  if (E() === "wsl") return { available: !1, reason: i };
  if (!d) {
    let a = await O();
    return {
      available: !1,
      reason: a
        ? `Voice mode needs SoX to record. Install it with: ${a.displayCommand}`
        : `Voice mode needs SoX to record. Install it:
  macOS: brew install sox
  Ubuntu/Debian: sudo apt-get install sox
  Fedora: sudo dnf install sox`,
    };
  }
  return {
    available: !1,
    reason: `Voice mode needs a microphone, and SoX couldn't open one.

Remote servers usually have no microphone. Run Claude Code on a computer with a microphone.`,
  };
}
async function _(e, o, r, n) {
  t("[voice] startRecording called, platform=linux");
  let i = u.of(e);
  return I(i, o, r, n);
}
async function I(e, o, r, n) {
  let i = await p(e),
    d = i.isNativeAudioAvailable() && (await h(e)),
    a = n?.silenceDetection !== !1;
  if (n?.stillWanted?.() === !1) return C;
  if (d) {
    if (e.nativeRecordingActive || i.isNativeRecordingActive())
      i.stopNativeRecording(), (e.nativeRecordingActive = !1);
    if (
      (m(e),
      i.startNativeRecording(
        (g) => {
          o(Buffer.from(g));
        },
        () => {
          if (a) (e.nativeRecordingActive = !1), r(!1);
        },
      ))
    )
      return ((e.nativeRecordingActive = !0), w);
  }
  let c = (await l("arecord")) && (await D(e)).ok;
  if (n?.stillWanted?.() === !1) return C;
  if (c) return (L(e, o, r), w);
  return (H(e, o, r, n), w);
}
function H(e, o, r, n) {
  let i = n?.silenceDetection !== !1,
    d = [
      "-q",
      "--buffer",
      "1024",
      "-t",
      "raw",
      "-r",
      String(b),
      "-e",
      "signed",
      "-b",
      "16",
      "-c",
      String(A),
      "-",
    ];
  if (i) d.push("silence", "1", "0.1", P, "1", T, P);
  m(e);
  let a = S("rec", d, { stdio: ["pipe", "pipe", "pipe"], windowsHide: !0, ...eh("helper") });
  (e.activeRecorder = a),
    a.stdout?.on("data", (c) => {
      o(c);
    }),
    a.stderr?.on("data", () => {}),
    a.on("close", () => {
      f(e, a, r);
    }),
    a.on("error", (c) => {
      t(`[voice] SoX rec spawn failed: ${c instanceof Error ? c.message : String(c)}`, {
        level: "error",
      }),
        f(e, a, r);
    });
}
function L(e, o, r) {
  let n = ["-f", "S16_LE", "-r", String(b), "-c", String(A), "-t", "raw", "-q", "-"];
  m(e);
  let i = S("arecord", n, { stdio: ["pipe", "pipe", "pipe"], windowsHide: !0, ...eh("helper") });
  (e.activeRecorder = i),
    i.stdout?.on("data", (d) => {
      o(d);
    }),
    i.stderr?.on("data", () => {}),
    i.on("close", () => {
      f(e, i, r);
    }),
    i.on("error", (d) => {
      t(`[voice] arecord recorder spawn error: ${d}`, { level: "error" }), f(e, i, r);
    });
}
function U(e) {
  let o = u.of(e);
  if (o.nativeRecordingActive && o.audioNapi)
    o.audioNapi.stopNativeRecording(), (o.nativeRecordingActive = !1);
  m(o);
}
function f(e, o, r) {
  let n = e.activeRecorder !== o;
  if (!n) e.activeRecorder = null;
  r(n);
}
function m(e) {
  let o = e.activeRecorder;
  if (!o) return;
  (e.activeRecorder = null), R(o);
}
export {
  ke as checkRecordingAvailability,
  Ee as checkVoiceDependencies,
  he as requestMicrophonePermission,
  _ as startRecording,
  U as stopRecording,
};
