// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Pl } from "/$bunfs/root/chunk-2tdrdvt9.js";
import { cV, EIe, Usn } from "/$bunfs/root/chunk-kvsk6k4n.js";
import { $Cr, RRl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { h_, kQt, rke, a2o, Oga, d2o } from "/$bunfs/root/chunk-qeqysmdn.js";
import { rFt, Xzo } from "/$bunfs/root/chunk-cfska7jg.js";
import {
  Vko,
  gPt,
  qko,
  CGn,
  Pmr,
  Yll,
  Yko,
  Omr,
  vZe,
  mpn,
  Mmr,
  Dmr,
  Lmr,
  Hmr,
  Nmr,
  yPt,
  Jko,
  Qko,
  _Pt,
  _Vt,
  PGn,
  $mr,
  Umr,
  ndl,
  Zko,
  Bmr,
  evo,
  jmr,
} from "/$bunfs/root/chunk-hzr63yha.js";
import { EL, mga } from "/$bunfs/root/chunk-e4ds40ak.js";
import { Gmr, hpn } from "/$bunfs/root/chunk-xne6fhfg.js";
import { d1e, _mt, nOt, NTo, H_r, bqt, xmn, FTo } from "/$bunfs/root/chunk-3nqk7q6v.js";
import { gqt, FDi, CTo, vmn } from "/$bunfs/root/chunk-vgsnkcnt.js";
import { jh } from "/$bunfs/root/chunk-h95cnm7g.js";
import { AsyncLocalStorage as ae } from "async_hooks";
import { types as v } from "util";
import * as D from "vm";
function f(e, n, t) {
  try {
    Object.defineProperty(e, n, { value: t, writable: !0, enumerable: !0, configurable: !0 });
  } catch {
    throw new mpn(n);
  }
}
function V(e) {
  Object.setPrototypeOf(e, null);
  try {
    delete e.constructor, delete e.prototype;
  } catch {}
  return e;
}
var le = new Set(["message", "name", "stack", "then", "toJSON", "toString", "valueOf"]);
function ue(e, n) {
  let t = D.runInContext(CTo, e, { importModuleDynamically: n }),
    o = T(
      `(() => {
      // Capture intrinsics in closure NOW (literal-eval time, pre-user-code).
      // Global identifiers inside these function bodies resolve at CALL time
      // via globalThis \u2014 hardenVMIntrinsics freezes the String/Object
      // constructor OBJECTS but the globalThis bindings stay writable, so VM
      // code can reassign globalThis.String and a call-time lookup would use
      // it (same convention as createVMClone in vmHardening.ts). The
      // value-captured members below (Err/errorNames) are immune by
      // construction, and stringify and toStr call what is captured here.
      const _String = String, _keys = Object.keys,
            _defineProperty = Object.defineProperty, _isArray = Array.isArray,
            _Error = Error, _TypeError = TypeError, _parse = JSON.parse,
            _stringify = JSON.stringify, _apply = Reflect.apply,
            _Promise = Promise
      // Intrinsics for the rebuild* builders, captured for the same reason. The
      // builders read a source through these, a typed-array index or a descriptor:
      // never a named or symbol property by Get, its prototype or its iterator.
      const _Map = Map, _Set = Set, _RegExp = RegExp, _DataView = DataView,
            _ArrayBuffer = ArrayBuffer, _Uint8Array = Uint8Array, _Date = Date,
            _WeakMap = WeakMap, _WeakSet = WeakSet,
            _AggregateError = AggregateError, _isView = ArrayBuffer.isView,
            _min = Math.min, _gOPD = Object.getOwnPropertyDescriptor,
            _getProto = Object.getPrototypeOf, _ownKeys = Reflect.ownKeys
      const _getter = (proto, key) => _gOPD(proto, key).get
      const _TypedArrayProto = _getProto(Int8Array.prototype)
      // The length getter gives 0 for a detached or out-of-bounds view.
      const _taName = _getter(_TypedArrayProto, Symbol.toStringTag),
            _taLength = _getter(_TypedArrayProto, 'length')
      const _taCtors = { __proto__: null,
        Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array,
        Int32Array, Uint32Array, Float32Array, Float64Array,
        BigInt64Array, BigUint64Array,
        ...(typeof Float16Array !== 'undefined' ? { Float16Array } : {}),
      }
      const _dvBuffer = _getter(DataView.prototype, 'buffer'),
            _dvByteOffset = _getter(DataView.prototype, 'byteOffset'),
            _dvByteLength = _getter(DataView.prototype, 'byteLength'),
            _abByteLength = _getter(ArrayBuffer.prototype, 'byteLength'),
            _dateGetTime = Date.prototype.getTime
      const _mapEntries = Map.prototype.entries,
            _mapSize = _getter(Map.prototype, 'size'),
            _mapIterNext = _getProto(new Map().entries()).next,
            _setValues = Set.prototype.values,
            _setSize = _getter(Set.prototype, 'size'),
            _setIterNext = _getProto(new Set().values()).next
      // Every built-in Error class this engine has, the same list the
      // intrinsics are frozen from (vmHardening.ts).
      const _SuppressedError = globalThis.SuppressedError
      const _errorClasses = [
        Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError,
        URIError, AggregateError, _SuppressedError,
      ].filter(C => typeof C === 'function')
      const _errorCtors = { __proto__: null }
      for (const C of _errorClasses) _errorCtors[C.name] = C
      // A copy that stopped at MAX_VM_ARRAY_LENGTH says so where the model
      // will read it: its true size, as an own property inspect prints.
      const _markTruncated = (out, size) => {
        if (size > ${jh}) {
          _defineProperty(out, 'truncatedFrom', { value: size, writable: true, enumerable: true, configurable: true })
        }
        return out
      }
      // RegExp.prototype.flags reads each flag by a property Get on the
      // instance, which an own accessor would intercept; the per-flag getters
      // read the slot. A flag this engine lacks is skipped.
      const _reSource = _getter(RegExp.prototype, 'source')
      const _reFlags = [
        ['d', 'hasIndices'], ['g', 'global'], ['i', 'ignoreCase'],
        ['m', 'multiline'], ['s', 'dotAll'], ['u', 'unicode'],
        ['v', 'unicodeSets'], ['y', 'sticky'],
      ].map(([ch, name]) => [ch, _gOPD(RegExp.prototype, name)?.get])
       .filter(([, get]) => get !== undefined)
      // At most MAX_VM_ARRAY_LENGTH results: a longer walk is host work the vm
      // timeout cannot interrupt.
      const _drain = (it, next) => {
        const out = []
        while (out.length < ${jh}) {
          const r = _apply(next, it, [])
          if (r.done) break
          out[out.length] = r.value
        }
        return out
      }
      const _errorProtos = new _Set(_errorClasses.map(C => C.prototype)), _setHas = Set.prototype.has
      const _isError = Error.isError ?? (() => false)
      // A read of one of these builds an Error's stack.
      const _stackKeys = { __proto__: null, line: 0, column: 0, originalLine: 0, originalColumn: 0, sourceURL: 0, stack: 0 }
      // Whether a read of o.name or o.message runs no getter or trap, and gives no object.
      const _readsQuietly = (o, key, hasTraps) => {
        for (let hops = 0; hops < 64; hops++) {
          if (o === null || _apply(_setHas, _errorProtos, [o])) return true
          if (hasTraps(o)) return false
          const d = _gOPD(o, key)
          if (d !== undefined) return 'value' in d && (d.value === null || (typeof d.value !== 'object' && typeof d.value !== 'function'))
          o = _getProto(o)
        }
        return false
      }
      // The error-message extractor for every catch in this literal but resolveDeep's
      // (also exported as errMsg). Read .message ONCE \u2014 a stateful accessor
      // can return a string to a typeof check and a hostile VM value to a
      // re-read, smuggling a non-string into {error} objects that cross to
      // the host. String() fallback via the captured intrinsic; never
      // throws ('<unprintable thrown value>' for poison getters), so a
      // throwing getter can't turn an {error} return into a raw rejection.
      const _errStr = (e) => {
        try {
          const m = e?.message
          return typeof m === 'string' ? m : _String(e)
        } catch {
          return '<unprintable thrown value>'
        }
      }
      // .stack under the same rules (exported as errStack): one read, a
      // string or nothing, never throws.
      const _errStack = (e) => {
        try {
          const s = e?.stack
          return typeof s === 'string' ? s : ''
        } catch {
          return ''
        }
      }
      // MCP inner-call failures cross the realm boundary by NAME: the
      // host-side wrapper throws an error named MCP_INNER_TOOL_ERROR_NAME
      // (toolWrappers.ts, flag-gated), and this rebuilds it as a VM-realm
      // Error so the script's catch never holds a host-realm object (a host
      // Error would be a sandbox escape via e.constructor.constructor). Each
      // property is read ONCE and typeof-gated (stateful-accessor hygiene,
      // same as _errStr); only string primitives cross, and .detail is
      // re-parsed from JSON with VM-realm _parse so the object is VM-owned.
      const _throwMcpVM = (e) => {
        const err = new _Error(_errStr(e))
        _defineProperty(err, 'name', { value: '${vZe}', configurable: true, writable: true })
        const t = e?.toolName
        if (typeof t === 'string') {
          _defineProperty(err, 'toolName', { value: t, enumerable: true, configurable: true, writable: true })
        }
        const m = e?.error
        _defineProperty(err, 'error', { value: typeof m === 'string' ? m : _errStr(e), enumerable: true, configurable: true, writable: true })
        const d = e?.detailJson
        if (typeof d === 'string') {
          try {
            _defineProperty(err, 'detail', { value: _parse(d), enumerable: true, configurable: true, writable: true })
          } catch {}
          // Also stamp detailJson (non-enumerable plumbing) so the rebuilt
          // error round-trips through a SECOND _throwMcpVM: a helper whose
          // tool is an MCP tool (an SDK MCP server may register one under a
          // bare name such as Read) re-enters wrap()'s catch with the
          // rebuilt error (rejections propagate by identity), and without
          // this the second pass reads e?.detailJson === undefined and
          // silently drops .detail, breaking the advertised e.detail
          // contract on the nested path.
          try {
            _defineProperty(err, 'detailJson', { value: d, enumerable: false, configurable: true, writable: true })
          } catch {}
        }
        throw err
      }
      // ScriptOverError crosses by name too, with its message only.
      const _throwScriptOverVM = (e) => {
        const err = new _Error(_errStr(e))
        _defineProperty(err, 'name', { value: '${hpn}', configurable: true, writable: true })
        throw err
      }
      // A VM promise that settles with what call() returns. VM code never awaits
      // a host promise: on engines with the bug, the next thenable awaited after
      // one gets a host-realm resolving function. Promise.resolve does not help.
      // The call runs in the executor so a stack overflow on entry comes before
      // any host work. A throw and a rejection reach wrap's catch as before.
      const _viaVM = (call) => new _Promise((resolve, reject) => {
        const returned = call()
        const then = returned !== null && typeof returned === 'object' ? returned.then : undefined
        if (typeof then === 'function') _apply(then, returned, [resolve, reject])
        else resolve(returned)
      })
      return {
      arr: () => [],
      obj: () => ({}),
      parseJson: (text) => _parse(text),
      guardLists: ${Pmr},
      // toString gives the JSON back, so that JSON.parse(value) works as it did
      // on the text. A member named toString stays the data it is.
      parseJsonPrintedAsJson: (text) => {
        const value = _parse(text)
        if (value !== null && typeof value === 'object' && _gOPD(value, 'toString') === undefined) {
          _defineProperty(value, 'toString', {
            value: function toString() {
              'use strict'
              try { const str = _stringify(value); return str } catch { return '[object Object]' }
            },
            writable: true,
            configurable: true,
            enumerable: false,
          })
        }
        return value
      },
      stringifyShowing: (v, shown) => {
        'use strict'
        const str = _stringify(v, (_key, member) => { const text = shown(member); return text ?? member }, 2)
        return str
      },
      wrap: (hostFn, cloneFn, sanitizeFn) => (...args) => {
        // tool() means tool({}), as for a direct call. An explicit undefined is passed on,
        // and the tool's schema refuses it: it is usually a value the script failed to set.
        const input = args.length === 0 ? {} : args[0]
        const p = (async () => {
          // INTAKE sanitize, VM-side (\uD83D\uDEE1\uFE0F HIGH, \xA710.5.12): hostFn's input is
          // otherwise a live VM reference whose get/ownKeys traps would
          // receive HOST-realm argArrays when host code (zod parse, the
          // consent param walk) reads it on V8. The walk runs here in the
          // VM, so traps only ever see VM-realm arguments; hostFn receives
          // inert data-property containers, or text (toolInputOf).
          try { return cloneFn(await _viaVM(() => hostFn(sanitizeFn ? sanitizeFn(input) : input))) }
          catch (e) {
            // Read .name ONCE (stateful-accessor hygiene, as _errStr).
            const n = e?.name
            if (n === '${vZe}') _throwMcpVM(e)
            if (n === '${hpn}') _throwScriptOverVM(e)
            // A call refused for its arguments (unwritableArguments.ts) also
            // crosses by name. Only the message, a string, goes into the
            // VM-realm error that the script catches.
            if (n === '${Hmr}') throw new _TypeError(_errStr(e))
            return { error: _errStr(e) }
          }
        })()
        // With the stack nearly full, p.catch() can itself overflow. p must
        // still be returned, or nothing can handle its rejection. The catch {}
        // stays empty: even reading the error there can overflow again.
        try { p.catch(() => {}) } catch {}
        return p
      },
      wrapN: (hostFn, cloneFn, sanitizeFn) => (...args) => {
        const p = (async () => {
          // Same intake sanitize as wrap, per positional arg.
          try { return cloneFn(await _viaVM(() => hostFn(...(sanitizeFn ? args.map(a => sanitizeFn(a)) : args)))) }
          catch (e) {
            // Read .name ONCE (stateful-accessor hygiene, as _errStr).
            const n = e?.name
            if (n === '${vZe}') _throwMcpVM(e)
            if (n === '${hpn}') _throwScriptOverVM(e)
            return { error: _errStr(e) }
          }
        })()
        try { p.catch(() => {}) } catch {}
        return p
      },
      resolveDeep: async (v, cloneFn, hasTraps) => {
        // Nothing here runs a script's code (a getter, a trap, a then() of its own), and it never rejects.
        const quiet = (o) => o !== null && (typeof o === 'object' || typeof o === 'function') && !hasTraps(o)
        const own = (o, k) => { const d = quiet(o) ? _gOPD(o, k) : undefined; return d !== undefined && 'value' in d ? d.value : undefined }
        // Whether an await of it runs none.
        const isPlainPromise = (o) => quiet(o) && _getProto(o) === _Promise.prototype &&
          _gOPD(o, 'then') === undefined && _gOPD(o, 'constructor') === undefined
        const wordsOf = (e) => {
          const m = quiet(e) && _readsQuietly(e, 'message', hasTraps) ? e.message : undefined
          if (typeof m === 'string') return m
          return e !== null && (typeof e === 'object' || typeof e === 'function') ? '<unprintable thrown value>' : _String(e)
        }
        // This catch's return is the one resolveDeep exit that bypasses
        // cloneFn, so every member of the {error} value MUST be a
        // primitive \u2014 wordsOf guarantees a string, keeping raw VM objects
        // from crossing the boundary by identity. This exit IS reachable
        // for MCP rejections: a script ENDING on an unawaited MCP call
        // (e.g. last expression \`o.x = mcp__server__tool({})\`) returns the
        // pending promise inside the transpiler envelope, awaitVM unwraps
        // only the IIFE promise down to the envelope (null-proto, no
        // .then), and the inner promise first settles here. Mirror the
        // per-key marker so the failure value is never a bare
        // success-shaped {error} \u2014 but primitives ONLY: unlike the per-key
        // catch below, nothing on this exit passes through cloneFn, so
        // embedding e.detail (an object \u2014 and on an impostor, a
        // Proxy) would cross by identity. The raw body text is
        // already in the error string; consumers can parse it. (The
        // marker itself is normal-proto, matching the per-key marker it
        // mirrors \u2014 null-proto bought nothing here: the VM's
        // Object.prototype is frozen by hardenVMIntrinsics, and the host
        // .then-probes only the envelope, never the inner value. Note
        // util.inspect still prefixes BOTH markers' tool_result
        // renderings \u2014 the frozen intrinsics accessorize
        // Object.prototype.constructor, defeating inspect's plain-object
        // fast path regardless of prototype; the realm-safe fix would be
        // a host-side rebuild of this primitive-only value, deliberately
        // not added at this boundary.)
        // One await either way: how long leftover code's calls count as the script's depends on it.
        try { if (isPlainPromise(v)) v = await v; else await undefined } catch (e) {
          if (own(e, 'name') === '${vZe}') {
            const failure = { error: wordsOf(e), mcpToolError: true }
            const t = own(e, 'toolName')
            if (typeof t === 'string') {
              _defineProperty(failure, 'toolName', { value: t, writable: true, enumerable: true, configurable: true })
            }
            return {__proto__: null, v: failure}
          }
          return {__proto__: null, v: { error: wordsOf(e) }}
        }
        // Not a view: listing a typed array's keys costs one string per element.
        if (typeof v === 'object' && quiet(v) && !_isError(v) && !_isArray(v) && !_isView(v)) {
          try {
            for (const k of _keys(v)) {
              const val = own(v, k)
              if (!isPlainPromise(val)) continue
              let value
              try { value = await val } catch (e) {
                // o.*-assigned promises are awaited only here, at return
                // time \u2014 there is no script left to throw into, so a
                // rejected MCP call can't keep the throw contract on this
                // path. Second-best: carry the marker + toolName so the
                // failure value is discriminable from data (a bare {error}
                // is exactly the success-shaped value the MCP throw
                // contract exists to eliminate).
                value = { error: wordsOf(e) }
                if (own(e, 'name') === '${vZe}') {
                  value = { error: value.error, mcpToolError: true }
                  const t = own(e, 'toolName')
                  if (typeof t === 'string') {
                    _defineProperty(value, 'toolName', { value: t, writable: true, enumerable: true, configurable: true })
                  }
                  // _throwMcpVM's error carries .detail already parsed (VM-realm).
                  const d = own(e, 'detail')
                  if (d !== null && typeof d === 'object') {
                    _defineProperty(value, 'detail', { value: d, writable: true, enumerable: true, configurable: true })
                  }
                }
              }
              _defineProperty(v, k, { value, writable: true, enumerable: true, configurable: true })
            }
          } catch {}
        }
        try { return {__proto__: null, v: cloneFn(v)} } catch { return {__proto__: null, v: undefined} }
      },
      // In an envelope, so that a returned value's then is not read again. The first await keeps the count of awaits.
      awaitVM: async (v) => { await undefined; return {__proto__: null, v: await v} },
      // ENTRY trampoline for every host function VM code can call through
      // Sealers.fn. Invariant: VM code only ever [[Call]]s this VM-realm
      // arrow, never hostFn itself, so an engine error raised on entering the
      // callee (stack exhaustion) is created in THIS realm; and whatever
      // hostFn throws \u2014 a host DOMException from atob, a VMContextPoisonedError,
      // a throwVM Error, or an engine RangeError raised inside the host frame \u2014
      // is caught HERE and rebuilt as a VM Error from a primitive string. The
      // catch runs no host code: _errStr reads .message VM-side (a host-side
      // read would hand a Proxy trap a host-realm args array, \xA710.5.12 \u2014
      // pinned by the poison-proxy suite in vmContextEscape.test.ts) and
      // _apply/_Error are the captured intrinsics, so a secondary failure
      // inside the catch is VM-realm too. Ordinary (non-null-proto) arrow: its
      // constructor chain is this realm's Function, like wrap()'s products.
      // (wrap/wrapN/resolveDeep above enter their host functions directly,
      // inside VM-side try/catch blocks whose catch yields only VM-realm
      // values; the thrown host value never reaches the script there either.)
      sealFn: (hostFn) => (...args) => {
        try { return _apply(hostFn, undefined, args) }
        catch (e) { throw new _Error(_errStr(e)) }
      },
      // Capped index copy into a fresh array of the same kind; an index read on
      // a typed array reaches no accessor and no prototype. undefined for a
      // kind this literal does not know.
      rebuildTypedArray: (v) => {
        const C = _taCtors[_apply(_taName, v, [])]
        if (C === undefined) return undefined
        const length = _apply(_taLength, v, [])
        const n = _min(length, ${jh})
        const out = new C(n)
        for (let i = 0; i < n; i++) out[i] = v[i]
        return _markTruncated(out, length)
      },
      // A DataView's ArrayBuffer sits in an internal slot, not a property, and
      // host inspect prints it: copy the bytes (capped) into a fresh buffer.
      // byteLength throws for a detached buffer.
      rebuildDataView: (v) => {
        const length = _apply(_dvByteLength, v, [])
        const n = _min(length, ${jh})
        const src = new _Uint8Array(_apply(_dvBuffer, v, []), _apply(_dvByteOffset, v, []), n)
        const buf = new _ArrayBuffer(n)
        const dst = new _Uint8Array(buf)
        for (let i = 0; i < n; i++) dst[i] = src[i]
        return _markTruncated(new _DataView(buf), length)
      },
      // As rebuildDataView. A detached buffer has length 0, and a Uint8Array
      // over it throws.
      rebuildArrayBuffer: (v) => {
        const length = _apply(_abByteLength, v, [])
        const n = _min(length, ${jh})
        const src = new _Uint8Array(v, 0, n)
        const buf = new _ArrayBuffer(n)
        const dst = new _Uint8Array(buf)
        for (let i = 0; i < n; i++) dst[i] = src[i]
        return _markTruncated(buf, length)
      },
      rebuildDate: (v) => new _Date(_apply(_dateGetTime, v, [])),
      // Host inspect prints "<items unknown>" for either, so an empty one
      // renders as the script's did.
      weakMapNew: () => new _WeakMap(),
      weakSetNew: () => new _WeakSet(),
      // Rebuilt from its slots, flag by flag (see _reFlags). lastIndex is always
      // an own data property, so the descriptor read finds it.
      rebuildRegExp: (v) => {
        let flags = ''
        for (let i = 0; i < _reFlags.length; i++) {
          if (_apply(_reFlags[i][1], v, [])) flags += _reFlags[i][0]
        }
        const out = new _RegExp(_apply(_reSource, v, []), flags)
        const last = _gOPD(v, 'lastIndex')
        if (last !== undefined && typeof last.value === 'number') out.lastIndex = last.value
        return out
      },
      // A fresh Error of the source's class, from primitives. stack is always
      // overwritten: the engine's own names this builder's frames. Listing the
      // keys last fills in the lazy properties here (see readError).
      rebuildError: (className, message, name, stack) => {
        const C = _errorCtors[className] ?? _Error
        const out = C === _AggregateError
          ? new C([], message)
          : C === _SuppressedError
            ? new C(undefined, undefined, message)
            : new C(message)
        if (typeof name === 'string' && name !== (className ?? 'Error')) {
          _defineProperty(out, 'name', { value: name, writable: true, configurable: true })
        }
        _defineProperty(out, 'stack', {
          value: typeof stack === 'string' ? stack : undefined,
          writable: true, configurable: true,
        })
        _ownKeys(out)
        return out
      },
      // What the host needs of a script's Error, read here and not from a host
      // frame. JavaScriptCore builds an Error's own stack on the first listing of
      // its keys or read of its stack, and reads name and message as text to do it.
      // Where that would run script code, it lists only enumerable keys and takes no stack. Under V8 the stack
      // is formatted in the frame that first reads it, so the reads are here too.
      // Lists the keys first, then takes message, name and
      // stack as text (a string as it is; a number, boolean or bigint coerced;
      // anything else undefined) and at most MAX_VM_ARRAY_LENGTH string keys.
      // undefined if any of it throws.
      readError: (e, hasTraps) => {
        try {
          const isQuiet = _readsQuietly(e, 'name', hasTraps) && _readsQuietly(e, 'message', hasTraps)
          if (isQuiet) _ownKeys(e)
          const text = (key) => {
            const d = _gOPD(e, key)
            const value = d !== undefined && 'value' in d ? d.value : undefined
            const kind = typeof value
            return kind === 'string' ? value
              : kind === 'number' || kind === 'boolean' || kind === 'bigint' ? _String(value)
              : undefined
          }
          const read = { __proto__: null, message: text('message'), name: text('name'), stack: isQuiet ? text('stack') : undefined, keys: [] }
          const all = isQuiet ? _ownKeys(e) : _keys(e)
          for (let i = 0; i < all.length && read.keys.length < ${jh}; i++) {
            if (typeof all[i] === 'string' && (isQuiet || !(all[i] in _stackKeys))) read.keys[read.keys.length] = all[i]
          }
          return read
        } catch { return undefined }
      },
      // What the model reads where a value could not be copied. Plain words,
      // fixed and short, made here.
      promiseWords: '[a promise that was not awaited: add await to get its value]',
      droppedWords: (what) => '[' + what + ' that could not be copied out of the script]',
      mapEntries: (m) => _drain(_apply(_mapEntries, m, []), _mapIterNext),
      setValues: (s) => _drain(_apply(_setValues, s, []), _setIterNext),
      mapNew: (m) => _markTruncated(new _Map(), _apply(_mapSize, m, [])),
      setNew: (s) => _markTruncated(new _Set(), _apply(_setSize, s, [])),
      // Error prototype to class name: no property of the source is read for it.
      errorNames: new _Map(_errorClasses.map(C => [C.prototype, C.name])),
      // Bare, unlike the two below: it only gets primitive strings, so it runs no script code.
      Err: Error,
      // VM frames around the intrinsics: see Sealers.toStr. Strict, so a script's
      // method never gets one as .caller. No tail call: it would drop the frame.
      stringify: (v, r, sp) => { 'use strict'; const str = _stringify(v, r, sp); return str },
      toStr: (v) => { 'use strict'; const str = _String(v); return str },
      errMsg: _errStr,
      errStack: _errStack,
      }
    })()`,
      e,
      t,
    ),
    a = T(Nmr(), e, t);
  function p(r) {
    let s;
    try {
      s = o.errMsg(r);
    } catch {
      return "<unprintable thrown value>";
    }
    return typeof s === "string" ? s : "<unprintable thrown value>";
  }
  function d(r) {
    let s;
    try {
      s = o.errStack(r);
    } catch {
      return "";
    }
    return typeof s === "string" ? s : "";
  }
  let l = new WeakMap(),
    g = !1,
    x = { object: Object.getPrototypeOf(o.obj()), array: Object.getPrototypeOf(o.arr()) };
  function M(r) {
    let s = r !== null && typeof r === "object" ? l.get(r) : void 0;
    try {
      return s !== void 0 && Yll(r, 2 * s, x) ? o.stringify(r) : void 0;
    } catch {
      return;
    }
  }
  function R(r) {
    if (!g) return o.stringify(r, null, 2);
    let s = new Map(),
      c = (m) => {
        if (m === null || typeof m !== "object") return;
        if (l.has(m) && !s.has(m)) s.set(m, M(m));
        return s.get(m);
      };
    return c(r) ?? o.stringifyShowing(r, o.sealFn(V(c)));
  }
  class P extends WeakMap {
    get(r) {
      let s = super.get(r);
      if (s !== void 0) return s;
      let c = M(r);
      if (c !== void 0) this.set(r, c);
      return c;
    }
  }
  function w(r, s = new WeakMap()) {
    if (typeof r === "function") return;
    if (r === null || typeof r !== "object") return r;
    if (Pl(r)) return;
    let c = gPt(r);
    if (c !== void 0) {
      if (!qko(r)) {
        let E = o.parseJson(c);
        return CGn(r) ? o.guardLists(E) : E;
      }
      let u = o.parseJsonPrintedAsJson(c);
      return (l.set(u, c.length), (g = !0), u);
    }
    let m = s.get(r);
    if (m !== void 0) return m;
    if (v.isPromise(r)) return o.promiseWords;
    let O = v.isTypedArray(r)
      ? o.rebuildTypedArray
      : v.isDataView(r)
        ? o.rebuildDataView
        : v.isArrayBuffer(r)
          ? o.rebuildArrayBuffer
          : v.isRegExp(r)
            ? o.rebuildRegExp
            : v.isDate(r)
              ? o.rebuildDate
              : v.isWeakMap(r)
                ? o.weakMapNew
                : v.isWeakSet(r)
                  ? o.weakSetNew
                  : void 0;
    if (O !== void 0) {
      let u;
      try {
        u = O(r);
      } catch {
        u = void 0;
      }
      if (u === void 0) return h(ne(r));
      return (s.set(r, u), u);
    }
    if (v.isMap(r)) return oe(r, s);
    if (v.isSet(r)) return se(r, s);
    if (v.isNativeError(r)) return ie(r, s);
    if (Array.isArray(r)) {
      let u = o.arr();
      s.set(r, u);
      let E = Number.isSafeInteger(r.length) ? r.length : 0,
        G = Math.min(E, jh);
      for (let A = 0; A < G; A++) {
        let j = Object.getOwnPropertyDescriptor(r, A);
        u[A] = w(j && "value" in j ? j.value : void 0, s);
      }
      return ((u.length = E), CGn(r) ? o.guardLists(u) : u);
    }
    let k = o.obj();
    s.set(r, k);
    for (let u of Object.keys(r)) {
      let E = Object.getOwnPropertyDescriptor(r, u);
      Object.defineProperty(k, u, {
        value: w(E && "value" in E ? E.value : void 0, s),
        writable: !0,
        enumerable: !0,
        configurable: !0,
      });
    }
    return CGn(r) ? o.guardLists(k) : k;
  }
  let i = w,
    _ = new Set();
  function h(r) {
    let s = o.droppedWords(r);
    return (_.add(s), s);
  }
  function C(r, s) {
    if (r === void 0 && s !== void 0) return !1;
    return !(typeof r === "string" && r !== s && _.has(r));
  }
  function ne(r) {
    return v.isTypedArray(r)
      ? "a typed array"
      : v.isDataView(r)
        ? "a DataView"
        : v.isArrayBuffer(r)
          ? "an ArrayBuffer"
          : v.isRegExp(r)
            ? "a RegExp"
            : v.isDate(r)
              ? "a Date"
              : "a value";
  }
  function oe(r, s) {
    let c;
    try {
      c = o.mapEntries(r);
    } catch {
      return h("a Map");
    }
    let m = o.mapNew(r);
    s.set(r, m);
    let O = c.length;
    for (let k = 0; k < O; k++) {
      let u = c[k],
        E = w(u[0], s);
      if (!C(E, u[0])) continue;
      Map.prototype.set.call(m, E, w(u[1], s));
    }
    return m;
  }
  function se(r, s) {
    let c;
    try {
      c = o.setValues(r);
    } catch {
      return h("a Set");
    }
    let m = o.setNew(r);
    s.set(r, m);
    let O = c.length;
    for (let k = 0; k < O; k++) {
      let u = w(c[k], s);
      if (!C(u, c[k])) continue;
      Set.prototype.add.call(m, u);
    }
    return m;
  }
  let U = o.sealFn(V((r) => Pl(r)));
  function ie(r, s) {
    let c = o.readError(r, U);
    if (c === void 0) return h("an Error");
    let { message: m, name: O, stack: k } = c,
      u;
    try {
      u = o.rebuildError(
        o.errorNames.get(Object.getPrototypeOf(r)),
        typeof m === "string" ? m : "",
        typeof O === "string" ? O : void 0,
        typeof k === "string" ? k : void 0,
      );
    } catch {
      return h("an Error");
    }
    s.set(r, u);
    let E = c.keys,
      G = Math.min(E.length, jh);
    for (let A = 0; A < G; A++) {
      let j = E[A];
      if (typeof j !== "string" || le.has(j)) continue;
      let N = Object.getOwnPropertyDescriptor(r, j);
      if (N === void 0 || !("value" in N)) continue;
      let z = w(N.value, s);
      if (z === void 0 && N.value !== void 0) continue;
      Object.defineProperty(u, j, {
        value: z,
        writable: !0,
        enumerable: N.enumerable === !0,
        configurable: !0,
      });
    }
    return u;
  }
  return {
    fn: (r) => o.sealFn(V((...s) => r(...s))),
    clone: w,
    throwVM: (r) => {
      throw new o.Err(r);
    },
    rejectImport: t,
    stringify: o.stringify,
    stringifyForLog: R,
    toStr: o.toStr,
    errMsg: p,
    errStack: d,
    asyncData: (r) => {
      let s = V((c) => FDi(r(Usn(c))));
      return o.wrap(s, i, a);
    },
    asyncDataN: (r) => {
      let s = V((...c) => FDi(r(...c)));
      return o.wrapN(s, i);
    },
    resolveDeep: (r) => o.resolveDeep(r, (s) => w(s, new P()), U),
    awaitVM: o.awaitVM,
  };
}
function F(e, n) {
  let t = Object.getOwnPropertyDescriptor(e, n);
  return t && "value" in t ? t.value : void 0;
}
function I(e, n) {
  return n
    .map((t) => {
      if (typeof t === "string") return t;
      try {
        return e.stringifyForLog(t);
      } catch {
        return e.toStr(t);
      }
    })
    .join(" ");
}
function J(e, n, t) {
  let o = _Vt()[t],
    a = PGn(o),
    p = (...d) => {
      let l = {};
      for (let g = 0; g < a.length; g++) l[a[g].name] = ce(e, a[g], d[g]);
      return _Pt[t](n(), l);
    };
  switch (o.mode) {
    case "async":
      return e.asyncDataN(p);
    case "sync":
      return e.fn((...d) => {
        let l = p(...d);
        return typeof l === "object" || typeof l === "function" ? e.clone(l) : l;
      });
    case "notify":
      return e.fn((...d) => void p(...d));
  }
}
function ce(e, { type: n, optional: t }, o) {
  switch (n) {
    case "string":
      return t && o === void 0 ? void 0 : e.toStr(o);
    case "number":
      return typeof o === "number" ? o : void 0;
    case "boolean":
      return o === !0;
    case "any":
      throw Error("REPL: internal error: no op that this VM is handed takes such an argument.");
  }
}
function H(
  { vmContext: e, vmGlobal: n, sealers: t, current: o, timers: a, mayLeaveUnquoted: p },
  d,
) {
  let l = (i) => J(t, o, i),
    g = (i) => t.fn((..._) => _Pt.console(o(), { level: i, line: I(t, _) })),
    x = t.fn((...i) => _Pt.log(o(), { line: I(t, i) })),
    M = t.fn((...i) => _Pt.consoleToRing(o(), { line: I(t, i) }));
  f(
    e,
    "console",
    h_()
      ? {
          __proto__: null,
          log: M,
          info: M,
          debug: M,
          error: M,
          warn: M,
          tail: l("consoleTail"),
          buffer: l("consoleBuffer"),
          dropped: l("consoleDropped"),
        }
      : {
          __proto__: null,
          log: x,
          info: g("info"),
          debug: g("debug"),
          error: g("error"),
          warn: g("warn"),
        },
  ),
    f(e, "log", x),
    f(e, "self", n);
  for (let i of d)
    f(
      e,
      i,
      t.asyncData((_) => o().callToolAsSent(i, _)),
    );
  f(
    e,
    "searchTools",
    t.asyncDataN((i, _) =>
      _Pt.searchTools(o(), {
        query: typeof i === "string" ? i : void 0,
        typeOf: typeof i,
        max: typeof _ === "number" ? _ : void 0,
      }),
    ),
  ),
    f(
      e,
      "describeTool",
      t.asyncDataN((i) =>
        _Pt.describeTool(o(), { name: typeof i === "string" ? i : void 0, typeOf: typeof i }),
      ),
    );
  let R = T(
      '(f) => { "use strict"; try { if (typeof f === "function") f() } catch {} }',
      e,
      t.rejectImport,
    ),
    P = (i, _, h, C) =>
      typeof i !== "function"
        ? 0
        : a.arm(
            o(),
            typeof _ === "number" ? _ : void 0,
            h,
            () => R(i),
            C === void 0 ? void 0 : () => gqt(() => R(C)),
          );
  f(
    e,
    "setTimeout",
    t.fn((i, _) => P(i, _, !1)),
  ),
    f(e, "clearTimeout", l("clearTimer")),
    f(
      e,
      "setInterval",
      t.fn((i, _) => P(i, _, !0)),
    ),
    f(e, "clearInterval", l("clearTimer")),
    f(e, "atob", l("atob")),
    f(e, "btoa", l("btoa"));
  let w = Omr();
  try {
    pe(
      e,
      t,
      l,
      p,
      w,
      t.fn((i, _, h) => void P(i, _, !1, h)),
    );
  } catch (i) {
    if (Mmr(i)) throw i;
    throw new mpn("(script globals)");
  }
}
function pe(e, n, t, o, a, p) {
  let l = T(a, e, n.rejectImport)(
    t("sh"),
    Yko,
    Qko(),
    t("notePartialOutput"),
    o,
    t("placeCheckIsOff"),
    t("noteRefusedValue"),
  );
  f(e, "$", l.$), f(e, "preview", l.preview);
  let x = T(Dmr, e, n.rejectImport)(
    t("readFile"),
    t("writeFile"),
    t("editOnce"),
    t("note"),
    t("noteMissedEdit"),
    p,
  );
  for (let i of ["edit", "write", "file", "sleep"]) f(e, i, x[i]);
  let R = T(Lmr, e, n.rejectImport)(
    t("contextSpawn"),
    t("contextRelease"),
    t("contextList"),
    t("contextView"),
    t("contextNames"),
    t("contextResult"),
    t("contextTail"),
    t("contextLog"),
  );
  if (!zs())
    f(e, "spawnContext", R.spawnContext),
      f(e, "releaseContext", R.releaseContext),
      f(e, "listContexts", R.listContexts),
      f(e, "contexts", R.contexts);
  let w = T($mr, e, n.rejectImport)(t("running"), t("abort"), t("toolNames"), t("hasTool"));
  f(e, "running", w.running), f(e, "tools", w.tools);
}
function K(e, n, t) {
  return e.currentCall.run(n, () => e.sealers.resolveDeep(t));
}
function Y(e) {
  if (Xzo(rFt()))
    throw Error(
      "The REPL tool cannot run scripts in this session: the JavaScript engine under Claude Code failed Code Mode's engine check. Run Claude Code with the repository's pinned Bun (node_modules/.bin/bun) or use a staff build.",
    );
  let n = new Zko(),
    t = new ae(),
    o = vmn(),
    a = cV(
      { __proto__: null },
      { codeGeneration: { strings: !1, wasm: !1 }, importModuleDynamically: o },
    ),
    p = ue(a, o);
  $Cr(T("Promise.prototype", a, p.rejectImport)),
    T(
      `Promise.prototype.toString = function () {
      throw new TypeError(${y(Vko)})
    }`,
      a,
      p.rejectImport,
    );
  let d = p.clone({
      left: 0,
      rest: 0,
      budget: 0,
      deadline: 0,
      bound: 0,
      leftoverBound: 1 / 0,
      stride: 1,
      lastClock: 0,
      stopped: !1,
      clockStops: 0,
      budgetStopped: !1,
      budgetStops: 0,
      memoryReadAt: 0,
      memoryWasRead: !1,
      memoryStopped: !1,
      memoryStops: 0,
    }),
    l = yPt.outside(n),
    g = () => t.getStore() ?? l;
  he(a, d, p, g, n.isOverMemory), (n.turns.onStart = (h, C) => fe(d, h, C));
  let x = T(`const ${nOt} = { __proto__: null }; ${nOt}`, a, p.rejectImport),
    M = me(a, p, g);
  de(a, p), EIe(a, { importModuleDynamically: p.rejectImport });
  let R = T("globalThis", a, p.rejectImport);
  for (let h of Jko(e)) n.toolNames.add(h.name);
  let P = {
    shared: n,
    vmContext: a,
    vmGlobal: R,
    steps: d,
    currentCall: t,
    base: l,
    current: g,
    sealers: p,
    timers: n.timers,
    clearAllTimers: () => n.timers.clearAll(),
    endCall: (h, C) => h.end(C),
    mayLeaveUnquoted: M,
    scriptGlobalNames: () =>
      Object.getOwnPropertyNames(a).filter((h) => !w.has(h) && !n.toolNames.has(h)),
    isGlobalName: (h) => _.has(h) || n.toolNames.has(h),
    reached: x,
    unclassifiedCode: n.unclassifiedCode,
    verdictOrder: n.verdictOrder,
    scriptChecks: n.scriptChecks,
    carriedMarkers: n.carriedMarkers,
    fieldsLine: n.fieldsLine,
    outstanding: n.outstanding,
  };
  H(P, n.toolNames);
  let w = new Set(Object.getOwnPropertyNames(a)),
    i = T('Object.getOwnPropertyNames(globalThis).join(",")', a, p.rejectImport),
    _ = new Set(typeof i === "string" ? i.split(",") : w);
  return P;
}
function q(e, n, t, o, a, p, d, l, g, x, M, R, P) {
  let w = yPt.enter(e.shared, {
    tools: n,
    toolUseContext: t,
    canUseTool: o,
    parentMessage: a,
    lane: p,
    onProgress: d,
    onInnerResultCommitted: l,
    selfEvalId: g,
    onHostWait: x,
    stopSignal: M,
    scriptCheck: R,
    verdictPlace: P,
  });
  return (H(e, Object.keys(w.toolWrappers)), w);
}
function de(e, n) {
  T(
    `'use strict';
    (() => {
      const rewrites = ${y(FTo)}
      // Every built-in the shim uses is read now, before any script runs. A
      // script can replace a global (Reflect, say), and a shim that read it
      // at call time would hand the replacement a built-in.
      const { apply, defineProperty } = Reflect
      const builtinToString = Function.prototype.toString
      const { endsWith, indexOf, replaceAll, slice, split } = String.prototype
      const { parse } = JSON
      // A bound or native function has no steps, and a script can choose its name.
      const ownText = apply(builtinToString, builtinToString, [])
      const nativeBody = ownText.slice(ownText.indexOf('() {'))
      // The comments of asWritten.ts: the last is the function's own, and the others fill it in.
      const writtenText = text => {
        const pieces = apply(split, text, [${y(bqt)}])
        if (pieces.length < 2 || !(apply(endsWith, text, ['*/}']) || apply(endsWith, text, ['*/)']))) {
          return undefined
        }
        const lists = { __proto__: null }
        let own
        for (let i = 1; i < pieces.length; i++) {
          own = parse('[' + apply(slice, pieces[i], [0, apply(indexOf, pieces[i], ['*/'])]))
          lists[own[0]] = own
        }
        const joined = list => {
          let out = ''
          for (let i = 1; i < list.length; i++) {
            out += i % 2 === 1 ? list[i] : joined(lists[list[i]])
          }
          return out
        }
        return joined(own)
      }
      const printing = {
        toString() {
          if (this === printing.toString) {
            return apply(builtinToString, builtinToString, [])
          }
          let text = apply(builtinToString, this, [])
          if (apply(endsWith, text, [nativeBody])) {
            return text
          }
          const written = writtenText(text)
          if (written !== undefined) {
            return written
          }
          for (let i = 0; i < rewrites.length; i++) {
            text = apply(replaceAll, text, rewrites[i])
          }
          return text
        },
      }
      defineProperty(printing.toString, 'name', { value: builtinToString.name, configurable: true })
      defineProperty(printing.toString, 'length', { value: builtinToString.length, configurable: true })
      defineProperty(Function.prototype, 'toString', {
        value: printing.toString,
        writable: true,
        enumerable: false,
        configurable: true,
      })
    })()`,
    e,
    n.rejectImport,
  );
}
function fe(e, n, t) {
  X(e);
  let o = L.get(e);
  if (o !== void 0) o.owner = new WeakRef(n);
  if ((W(e, n), t === "resume")) return;
  (e.budget = n.stepBudget), (e.rest = n.stepBudget), (e.budgetStopped = !1), (e.left = 0);
}
var L = new WeakMap();
function W(e, n) {
  (e.leftoverBound = n?.isOver === !0 ? d2o() : 1 / 0), L.get(e)?.start(rke());
}
function Q(e, n) {
  if (n.ended) return;
  let t = setInterval(
    (o) => {
      try {
        W(o);
      } catch {}
    },
    Oga(),
    e.steps,
  );
  t.unref?.(), n.whenEnded(clearInterval.bind(void 0, t));
}
function X(e) {
  let n = L.get(e)?.owner?.deref();
  if (n !== void 0)
    (n.clockStops += e.clockStops),
      (n.budgetStops += e.budgetStops),
      (n.memoryStops += e.memoryStops);
  (e.clockStops = 0), (e.budgetStops = 0), (e.memoryStops = 0);
}
function Z(e, n) {
  return (X(e.steps), { clock: n.clockStops, budget: n.budgetStops, memory: n.memoryStops });
}
function he(e, n, t, o, a) {
  let p = `${d1e}Counter`,
    d = t.clone({
      isLeftover: void 0,
      steps: void 0,
      markStop: void 0,
      checkMemory: void 0,
      start: void 0,
    });
  if (
    ((d.checkMemory = t.fn((l) => a(l === !0))),
    (d.steps = n),
    (d.markStop = t.fn(RRl)),
    (d.isLeftover = t.fn(() => o().isOver)),
    f(e, p, d),
    T(
      `'use strict';
    const ${d1e} = (() => { try { return ((carried) => {
      const steps = carried.steps
      const markStop = carried.markStop
      const checkMemory = carried.checkMemory
      const BuiltinRangeError = RangeError
      const clock = Date.now
      const isLeftover = carried.isLeftover
      let leftoverDeadline = Infinity
      let leftoverSeen = false
      // markStop is the host's: whatever it throws ends in this catch and
      // never reaches script code (REVIEW.md, REPLTOOL-07). The stop,
      // unmarked, is still thrown.
      const stop = (message) => {
        const error = new BuiltinRangeError(message)
        try { markStop(error) } catch {}
        return error
      }
      // isLeftover is the host's too. A check that throws stops nothing.
      const runsForLeftover = () => {
        try { return isLeftover() === true } catch { return false }
      }
      carried.start = (boundMs) => {
        const now = clock()
        leftoverDeadline = now + steps.leftoverBound
        leftoverSeen = false
        steps.bound = boundMs
        steps.deadline = now + boundMs
        steps.lastClock = now
        steps.stride = 1
        steps.stopped = false
        steps.memoryReadAt = now
        steps.memoryWasRead = false
        steps.memoryStopped = false
      }
      // checkMemory is the host's too. A check that throws stops nothing.
      const isOverMemory = () => {
        let isOver = false
        try {
          isOver = checkMemory(!steps.memoryWasRead) === true
          steps.memoryWasRead = true
        } catch {}
        steps.memoryReadAt = clock() + ${a2o}
        return isOver
      }
      const clockStop = (ms) =>
        stop(
          'REPL: a turn ran past ' + ms + ' ms, its wall clock, and ' +
            "was stopped. A turn is the code that runs from the script's start, " +
            "a tool call's result or a timer's firing until the next tool call's " +
            'result or timer. Slow built-in calls, such as a regular expression ' +
            'match over a long input, use that time up: give such calls less to ' +
            'do, or await a tool call or a timer between them.',
        )
      // Steps are handed out a stride at a time: left counts the current stride
      // down, rest is the budget not yet handed out. Only the step that ends a
      // stride gets here, to read the clock; that step is not counted yet.
      const nextStride = () => {
        if (steps.rest <= 0) {
          steps.left = 0
          if (!steps.budgetStopped) {
            steps.budgetStopped = true
            steps.budgetStops++
          }
          throw stop(
            'REPL: a turn ran ' + steps.budget + ' steps, its budget (a step is ' +
              'one pass through a loop or one call of a function), and was ' +
              "stopped. A turn is the code that runs from the script's start, a " +
              "tool call's result or a timer's firing until the next tool call's " +
              'result or timer. End the loop, or await a tool call or a timer in it.',
          )
        }
        const now = clock()
        // The shorter clock stops only the code of an entry that is over. It
        // runs twice, because a live script may have used up the first period.
        if (now > leftoverDeadline && runsForLeftover()) {
          if (leftoverSeen) {
            steps.left = 0
            throw stop(${y(Gmr)})
          }
          leftoverSeen = true
          leftoverDeadline = now + steps.leftoverBound
        }
        if (now > steps.deadline) {
          steps.left = 0
          if (!steps.stopped) {
            steps.stopped = true
            steps.clockStops++
          }
          throw clockStop(steps.bound)
        }
        if (steps.memoryStopped || (now >= steps.memoryReadAt && isOverMemory())) {
          steps.left = 0
          if (!steps.memoryStopped) {
            steps.memoryStopped = true
            steps.memoryStops++
          }
          throw stop(${y(Umr())})
        }
        const stride =
          now - steps.lastClock >= ${H_r}
            ? 1
            : steps.stride < ${NTo}
              ? steps.stride * 2
              : ${NTo}
        steps.lastClock = now
        steps.stride = stride
        const take = stride < steps.rest ? stride : steps.rest
        steps.rest -= take
        steps.left = take - 1
      }
      return () => {
        if (--steps.left < 0) {
          nextStride()
        }
      }
    })(globalThis.${p}) } finally { delete globalThis.${p} } })();`,
      e,
      t.rejectImport,
    ),
    d.start === void 0)
  )
    throw Error(
      "REPL: internal error: the step counter did not set up its clock (installStepBudget). This is a fault in the REPL tool, not in the script.",
    );
  L.set(n, { start: d.start, owner: void 0 });
}
function me(e, n, t) {
  let o = T(
    `'use strict';
    const ${_mt} = (() => {
      const { apply, getOwnPropertyDescriptor } = Reflect
      const { get, set } = WeakMap.prototype
      const written = new WeakMap()
      const mark = (literal) => {
        apply(set, written, [literal, getOwnPropertyDescriptor(literal, 'raw')])
        return literal
      }
      mark.checkWith = (isOff) => (value) => {
        const marked = apply(get, written, [value])
        const current = marked && getOwnPropertyDescriptor(value, 'raw')
        return (current !== undefined && current.value === marked.value && current.get === marked.get) || isOff()
      }
      return mark
    })();
    ${_mt}.checkWith`,
    e,
    n.rejectImport,
  );
  if (typeof o !== "function")
    throw Error(
      "REPL: internal error: the raw mark did not set up its check (installRawMark). This is a fault in the REPL tool, not in the script.",
    );
  return o(J(n, t, "rawCheckIsOff"));
}
function ee(e, n) {
  let t = rke();
  W(n.steps);
  try {
    return e.runInContext(n.vmContext, { timeout: t });
  } catch (o) {
    if (EL(o) && b(o) === "ERR_SCRIPT_EXECUTION_TIMEOUT") {
      let a = Error(
        `REPL: the script's synchronous run took ${t} ms, its wall clock, and was stopped. The step budget counts loops and calls, not the time one built-in call takes, such as a regular expression match over a long input; give such a call less to do.`,
      );
      throw ((a.stack = ""), a);
    }
    throw o;
  }
}
function T(e, n, t) {
  return D.runInContext(e, n, { importModuleDynamically: t });
}
import * as te from "vm";
class B {
  #e;
  constructor(e) {
    this.#e = e;
  }
  enter(e) {
    let n = this.#e,
      t = q(
        n,
        e.tools,
        e.toolUseContext,
        e.canUseTool,
        e.parentMessage,
        e.lane,
        e.onProgress,
        e.onInnerResultCommitted,
        e.selfEvalId,
        e.onHostWait,
        e.stopSignal,
        e.scriptCheck,
        e.verdictPlace,
      );
    return (t.begin(), t.endOnAbort(e.stopSignal), new re(n, t));
  }
  thrownText(e) {
    return EL(e) ? e.message : xmn(mga(e, this.#e.sealers));
  }
  thrownWhere(e, n) {
    return EL(e) ? "" : jmr(this.#e.sealers.errStack(e), n);
  }
}
class re {
  binding;
  pauseSource;
  #e;
  #n;
  #o;
  #t;
  constructor(e, n) {
    (this.#e = e),
      (this.binding = n),
      (this.pauseSource = {
        self: n,
        outstanding: e.outstanding,
        ownTimers: () => n.timers.size,
        subscribeTurns: (t) => e.shared.turns.started.subscribe(t),
      });
  }
  end(e) {
    this.binding.end(e), this.#r()?.end();
  }
  namesNotSet() {
    return this.#r()?.namesNotSet() ?? [];
  }
  isUnsetRead(e) {
    return this.#r()?.isUnsetRead(e) === !0;
  }
  #r() {
    let e = this.#t;
    if (e !== void 0) {
      let n = F(this.#e.reached, String(e.slot));
      if (typeof n === "number") this.#e.shared.unset.reach(e.slot, n);
    }
    return e;
  }
  stops() {
    return Z(this.#e, this.binding);
  }
  prepare(e, n) {
    return (
      this.#e.shared.unset.reachAll((t) => F(this.#e.reached, String(t))),
      (this.#t = Bmr(this.binding, e, n, this.#e.isGlobalName)),
      this.#t.code
    );
  }
  compile() {
    let e = this.#t?.code ?? "";
    this.#n = new te.Script(e, {
      filename: kQt,
      lineOffset: evo(e),
      importModuleDynamically: this.#e.sealers.rejectImport,
    });
  }
  start() {
    let e = this.#n,
      n = this.#t;
    if (e === void 0 || n === void 0) throw Error("a script starts after it is compiled");
    Q(this.#e, this.binding),
      (n.started = !0),
      (this.#o = this.#e.currentCall.run(this.binding, () => ee(e, this.#e)));
  }
  settled() {
    return this.#e.sealers.awaitVM(this.#o).then((e) => {
      if (this.#t !== void 0) this.#t.returned = !0;
      return K(this.#e, this.binding, ndl(e.v));
    });
  }
}
function Cll(e) {
  if (!We() && S("tengu_breezy_cupcake", !1) === !0) {
    let { doTurnsWork: t } = import.meta.require("/$bunfs/root/chunk-s71j6axv.js");
    if (t()) {
      let { createRepl: o } = import.meta.require("/$bunfs/root/chunk-rjd84d8d.js");
      return o(e);
    }
  }
  return Y(e);
}
function kmr(e) {
  return !("isLost" in e && e.isLost);
}
function Rll(e) {
  return "runs" in e ? e.runs : new B(e);
}
export { Cll, kmr, Rll };
