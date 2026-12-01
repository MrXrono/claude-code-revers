// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B$, kye, sY, YYo, Ilt, hS, pti, Kvt, gDn, dXr } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
var dSl = 1,
  JEs = 2,
  cSl = 4,
  vFi = 7,
  dKn = 8,
  EFi = 12,
  r4t = 13,
  b1e = 14,
  uSl = 16,
  m = [
    "OK",
    "CANCELLED",
    "UNKNOWN",
    "INVALID_ARGUMENT",
    "DEADLINE_EXCEEDED",
    "NOT_FOUND",
    "ALREADY_EXISTS",
    "PERMISSION_DENIED",
    "RESOURCE_EXHAUSTED",
    "FAILED_PRECONDITION",
    "ABORTED",
    "OUT_OF_RANGE",
    "UNIMPLEMENTED",
    "INTERNAL",
    "UNAVAILABLE",
    "DATA_LOSS",
    "UNAUTHENTICATED",
  ];
class oN extends Error {
  code;
  details;
  constructor(e, t) {
    super(`${e} ${m[e ?? -1]}: ${t}`);
    this.code = e;
    this.details = t;
  }
}
var c = Et(B$(), 1);
import { readFile as f } from "fs/promises";
import { resolve as h } from "path";
var a = Et(B$(), 1);
var s4t = { DELTA: 0, CUMULATIVE: 1 },
  E = 2000;
class QEs {
  #e = [];
  #t;
  #r = !1;
  constructor({ resource: e, readers: t }) {
    this.#t = t;
    for (let r of t)
      r.start(() => {
        let o = Date.now();
        return {
          resource: e,
          scopeMetrics: this.#e.map((i) => i.collect(r, o)).filter((i) => i.metrics.length > 0),
        };
      });
  }
  getMeter(e, t = "") {
    let r = new l({ name: e, version: t, schemaUrl: void 0 }, this.#t);
    return (this.#e.push(r), r);
  }
  async forceFlush() {
    if (this.#r) return a.diag.warn("invalid attempt to force flush after MeterProvider shutdown");
    await Promise.all(this.#t.map((e) => e.forceFlush()));
  }
  async shutdown() {
    if (this.#r) return a.diag.warn("shutdown may only be called once per MeterProvider");
    (this.#r = !0), await Promise.all(this.#t.map((e) => e.shutdown()));
  }
}
class l {
  scope;
  readers;
  #e = [];
  constructor(e, t) {
    this.scope = e;
    this.readers = t;
  }
  createCounter(e, { description: t = "", unit: r = "" } = {}) {
    let o = new d(
      { name: e, type: "COUNTER", description: t, unit: r, valueType: 1, advice: {} },
      this.readers,
    );
    return (this.#e.push(o), o);
  }
  collect(e, t) {
    return {
      scope: this.scope,
      metrics: this.#e.map((r) => r.collect(e, t)).filter((r) => r.dataPoints.length > 0),
    };
  }
}
class d {
  descriptor;
  #e = new Map();
  constructor(e, t) {
    this.descriptor = e;
    for (let r of t) this.#e.set(r, { unseen: new Map(), shown: new Map(), shownAtMs: 0 });
  }
  add(e, t = {}) {
    let { name: r } = this.descriptor;
    if (e < 0) return a.diag.warn(`negative value provided to counter ${r}: ${e}`);
    if (typeof e !== "number") return a.diag.warn(`non-number value provided to metric ${r}: ${e}`);
    let o;
    for (let { unseen: i } of this.#e.values()) {
      o ??= p(t);
      let s = { key: o, attributes: t };
      if (i.size >= E - 1 && !i.has(o)) {
        let u = { "otel.metric.overflow": !0 };
        s = { key: p(u), attributes: u };
      }
      let n = i.get(s.key);
      if (n) n.value += e;
      else i.set(s.key, { attributes: s.attributes, startMs: Date.now(), value: 0 + e });
    }
  }
  collect(e, t) {
    let r = this.#e.get(e),
      o = e.temporality();
    if (o === s4t.CUMULATIVE)
      for (let [s, n] of r.unseen) {
        let u = r.shown.get(s);
        if (u) u.value += n.value;
        else r.shown.set(s, n);
      }
    else {
      for (let [s, n] of r.unseen) if (r.shown.has(s)) n.startMs = r.shownAtMs;
      r.shown = r.unseen;
    }
    (r.unseen = new Map()), (r.shownAtMs = t);
    let i = Ilt(t);
    return {
      descriptor: this.descriptor,
      aggregationTemporality: o,
      dataPointType: 3,
      dataPoints: Array.from(r.shown.values(), (s) => ({
        attributes: s.attributes,
        startTime: Ilt(s.startMs),
        endTime: i,
        value: s.value,
      })),
      isMonotonic: !0,
    };
  }
}
class ZEs {
  #e;
  #t = !1;
  start(e) {
    this.#e = e;
  }
  temporality() {
    return s4t.CUMULATIVE;
  }
  async collect() {
    if (!this.#e) throw Error("MetricReader is not bound to a MetricProducer");
    if (this.#t) throw Error("MetricReader is shutdown");
    return (await Promise.resolve(), this.#e());
  }
  async shutdown() {
    await this.onShutdown(), (this.#t = !0);
  }
}
class eTs extends ZEs {
  #e;
  #t;
  #r;
  #o;
  constructor({ exporter: e, exportIntervalMillis: t }) {
    super();
    if (t <= 0) throw Error("exportIntervalMillis must be greater than 0");
    (this.#e = e), (this.#t = t), (this.#r = t < 30000 ? t : 30000);
  }
  start(e) {
    super.start(e), (this.#o = setInterval(() => void this.#i(), this.#t).unref());
  }
  temporality() {
    return this.#e.selectAggregationTemporality?.() ?? super.temporality();
  }
  async forceFlush() {
    await this.#i(), await this.#e.forceFlush();
  }
  async onShutdown() {
    clearInterval(this.#o), await this.forceFlush(), await this.#e.shutdown();
  }
  async #i() {
    try {
      await Kvt(this.#s(), this.#r);
    } catch (e) {
      gDn(e instanceof pti ? `Export took longer than ${this.#r} milliseconds and timed out.` : e);
    }
  }
  async #s() {
    let e = await this.collect();
    if ((await e.resource.waitForAsyncAttributes(), e.scopeMetrics.length === 0)) return;
    let { code: t, error: r } = await new Promise((o) =>
      a.context.with(dXr(a.context.active()), () => this.#e.export(e, o)),
    );
    if (t !== hS.SUCCESS)
      throw Error(`PeriodicExportingMetricReader: metrics export failed (error ${r})`);
  }
}
class tTs {
  #e = !1;
  export(e, t) {
    if (this.#e) return t({ code: hS.FAILED });
    for (let r of e.scopeMetrics)
      for (let { descriptor: o, dataPointType: i, dataPoints: s } of r.metrics)
        console.dir({ descriptor: o, dataPointType: i, dataPoints: s }, { depth: null });
    t({ code: hS.SUCCESS });
  }
  async forceFlush() {}
  async shutdown() {
    this.#e = !0;
  }
}
function p(e) {
  return JSON.stringify(
    Object.keys(e)
      .sort()
      .map((t) => [t, e[t]]),
  );
}
var fbr = "OTel-OTLP-Exporter-JavaScript/0.208.0",
  g = 30;
class cKn {
  signal;
  encoding;
  transport;
  #e = new Set();
  #t;
  constructor(e, t, r) {
    this.signal = e;
    this.encoding = t;
    this.transport = r;
    this.#t = e === "metrics" ? y() : s4t.CUMULATIVE;
  }
  export(e, t) {
    if (this.#e.size >= g)
      return t({ code: hS.FAILED, error: Error("Concurrent export limit reached") });
    let r = this.transport.send(this.encoding.write[this.signal](e)).then(
      (i) => {
        this.#r(i), t({ code: hS.SUCCESS });
      },
      (i) => t({ code: hS.FAILED, error: i }),
    );
    this.#e.add(r);
    let o = () => this.#e.delete(r);
    r.then(o, o);
  }
  #r(e) {
    try {
      if (this.encoding.isPartial(e))
        c.diag.warn(`The collector took only a part of the ${this.signal}`);
    } catch {
      c.diag.warn(`The collector took the ${this.signal}, with a malformed reply`);
    }
  }
  selectAggregationTemporality() {
    return this.#t;
  }
  async forceFlush() {
    await Promise.all(this.#e);
  }
  async shutdown() {
    await this.forceFlush(), this.transport.close?.();
  }
}
function y() {
  let t = kye("OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE")?.toLowerCase() ?? "cumulative";
  if (t === "delta" || t === "lowmemory") return s4t.DELTA;
  if (t !== "cumulative")
    c.diag.warn(
      "OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is not delta, lowmemory or cumulative",
    );
  return s4t.CUMULATIVE;
}
function uKn(e, t) {
  return [t.replace("OTLP_", `OTLP_${e.toUpperCase()}_`), t];
}
function nTs(e, t) {
  let [r, o] = uKn(e, t);
  return kye(r) ?? kye(o);
}
function pbr(e) {
  let [t, r] = uKn(e, "OTEL_EXPORTER_OTLP_HEADERS").map((o) => YYo(kye(o)));
  return { ...r, ...t };
}
function mbr(e) {
  let [t, r] = uKn(e, "OTEL_EXPORTER_OTLP_TIMEOUT").map((o) => {
    let i = sY(o);
    if (i === void 0 || (i > 0 && i < 1 / 0)) return i;
    c.diag.warn(`${o} is not above 0`);
    return;
  });
  return t ?? r ?? 1e4;
}
function Phn(e) {
  let [t, r] = uKn(e, "OTEL_EXPORTER_OTLP_COMPRESSION").map((o) => {
    let i = kye(o)?.trim();
    if (i === void 0 || i === "gzip" || i === "none") return i;
    c.diag.warn(`${o} is not gzip or none`);
    return;
  });
  return (t ?? r) === "gzip";
}
async function hbr(e, t) {
  let [r, o, i] = await Promise.all(
    [
      "OTEL_EXPORTER_OTLP_CERTIFICATE",
      "OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE",
      "OTEL_EXPORTER_OTLP_CLIENT_KEY",
    ].map(async (s) => {
      let n = nTs(e, s);
      try {
        return n === void 0 ? n : await f(h(t(n)));
      } catch {
        c.diag.warn(`Cannot read the file named by ${uKn(e, s).join(" or else ")}`);
        return;
      }
    }),
  );
  return { ca: r, cert: o, key: i };
}
export {
  dSl,
  JEs,
  cSl,
  vFi,
  dKn,
  EFi,
  r4t,
  b1e,
  uSl,
  oN,
  s4t,
  QEs,
  ZEs,
  eTs,
  tTs,
  fbr,
  cKn,
  uKn,
  nTs,
  pbr,
  mbr,
  Phn,
  hbr,
};
