var Iw = Object.defineProperty;
var Aw = (e, t, n) => t in e ? Iw(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var hn = (e, t, n) => (Aw(e, typeof t != "symbol" ? t + "" : t, n), n), xd = (e, t, n) => {
  if (!t.has(e))
    throw TypeError("Cannot " + n);
};
var me = (e, t, n) => (xd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ln = (e, t, n) => {
  if (t.has(e))
    throw TypeError("Cannot add the same private member more than once");
  t instanceof WeakSet ? t.add(e) : t.set(e, n);
}, zt = (e, t, n, r) => (xd(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n);
function Fg(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const i in r)
        if (i !== "default" && !(i in e)) {
          const o = Object.getOwnPropertyDescriptor(r, i);
          o && Object.defineProperty(e, i, o.get ? o : {
            enumerable: !0,
            get: () => r[i]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
var bn = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Ro(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var zg = { exports: {} }, jl = {}, jg = { exports: {} }, le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Do = Symbol.for("react.element"), Lw = Symbol.for("react.portal"), Rw = Symbol.for("react.fragment"), Dw = Symbol.for("react.strict_mode"), _w = Symbol.for("react.profiler"), Mw = Symbol.for("react.provider"), Fw = Symbol.for("react.context"), zw = Symbol.for("react.forward_ref"), jw = Symbol.for("react.suspense"), $w = Symbol.for("react.memo"), Uw = Symbol.for("react.lazy"), kd = Symbol.iterator;
function Bw(e) {
  return e === null || typeof e != "object" ? null : (e = kd && e[kd] || e["@@iterator"], typeof e == "function" ? e : null);
}
var $g = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Ug = Object.assign, Bg = {};
function xi(e, t, n) {
  this.props = e, this.context = t, this.refs = Bg, this.updater = n || $g;
}
xi.prototype.isReactComponent = {};
xi.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
xi.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Vg() {
}
Vg.prototype = xi.prototype;
function jc(e, t, n) {
  this.props = e, this.context = t, this.refs = Bg, this.updater = n || $g;
}
var $c = jc.prototype = new Vg();
$c.constructor = jc;
Ug($c, xi.prototype);
$c.isPureReactComponent = !0;
var Ed = Array.isArray, Hg = Object.prototype.hasOwnProperty, Uc = { current: null }, Wg = { key: !0, ref: !0, __self: !0, __source: !0 };
function qg(e, t, n) {
  var r, i = {}, o = null, a = null;
  if (t != null)
    for (r in t.ref !== void 0 && (a = t.ref), t.key !== void 0 && (o = "" + t.key), t)
      Hg.call(t, r) && !Wg.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1)
    i.children = n;
  else if (1 < l) {
    for (var s = Array(l), u = 0; u < l; u++)
      s[u] = arguments[u + 2];
    i.children = s;
  }
  if (e && e.defaultProps)
    for (r in l = e.defaultProps, l)
      i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: Do, type: e, key: o, ref: a, props: i, _owner: Uc.current };
}
function Vw(e, t) {
  return { $$typeof: Do, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Bc(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Do;
}
function Hw(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Sd = /\/+/g;
function ws(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Hw("" + e.key) : t.toString(36);
}
function Oa(e, t, n, r, i) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var a = !1;
  if (e === null)
    a = !0;
  else
    switch (o) {
      case "string":
      case "number":
        a = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Do:
          case Lw:
            a = !0;
        }
    }
  if (a)
    return a = e, i = i(a), e = r === "" ? "." + ws(a, 0) : r, Ed(i) ? (n = "", e != null && (n = e.replace(Sd, "$&/") + "/"), Oa(i, t, n, "", function(u) {
      return u;
    })) : i != null && (Bc(i) && (i = Vw(i, n + (!i.key || a && a.key === i.key ? "" : ("" + i.key).replace(Sd, "$&/") + "/") + e)), t.push(i)), 1;
  if (a = 0, r = r === "" ? "." : r + ":", Ed(e))
    for (var l = 0; l < e.length; l++) {
      o = e[l];
      var s = r + ws(o, l);
      a += Oa(o, t, n, s, i);
    }
  else if (s = Bw(e), typeof s == "function")
    for (e = s.call(e), l = 0; !(o = e.next()).done; )
      o = o.value, s = r + ws(o, l++), a += Oa(o, t, n, s, i);
  else if (o === "object")
    throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return a;
}
function Jo(e, t, n) {
  if (e == null)
    return e;
  var r = [], i = 0;
  return Oa(e, r, "", "", function(o) {
    return t.call(n, o, i++);
  }), r;
}
function Ww(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1)
    return e._result.default;
  throw e._result;
}
var rt = { current: null }, Ta = { transition: null }, qw = { ReactCurrentDispatcher: rt, ReactCurrentBatchConfig: Ta, ReactCurrentOwner: Uc };
le.Children = { map: Jo, forEach: function(e, t, n) {
  Jo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Jo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Jo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Bc(e))
    throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
le.Component = xi;
le.Fragment = Rw;
le.Profiler = _w;
le.PureComponent = jc;
le.StrictMode = Dw;
le.Suspense = jw;
le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qw;
le.cloneElement = function(e, t, n) {
  if (e == null)
    throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Ug({}, e.props), i = e.key, o = e.ref, a = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, a = Uc.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps)
      var l = e.type.defaultProps;
    for (s in t)
      Hg.call(t, s) && !Wg.hasOwnProperty(s) && (r[s] = t[s] === void 0 && l !== void 0 ? l[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1)
    r.children = n;
  else if (1 < s) {
    l = Array(s);
    for (var u = 0; u < s; u++)
      l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: Do, type: e.type, key: i, ref: o, props: r, _owner: a };
};
le.createContext = function(e) {
  return e = { $$typeof: Fw, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Mw, _context: e }, e.Consumer = e;
};
le.createElement = qg;
le.createFactory = function(e) {
  var t = qg.bind(null, e);
  return t.type = e, t;
};
le.createRef = function() {
  return { current: null };
};
le.forwardRef = function(e) {
  return { $$typeof: zw, render: e };
};
le.isValidElement = Bc;
le.lazy = function(e) {
  return { $$typeof: Uw, _payload: { _status: -1, _result: e }, _init: Ww };
};
le.memo = function(e, t) {
  return { $$typeof: $w, type: e, compare: t === void 0 ? null : t };
};
le.startTransition = function(e) {
  var t = Ta.transition;
  Ta.transition = {};
  try {
    e();
  } finally {
    Ta.transition = t;
  }
};
le.unstable_act = function() {
  throw Error("act(...) is not supported in production builds of React.");
};
le.useCallback = function(e, t) {
  return rt.current.useCallback(e, t);
};
le.useContext = function(e) {
  return rt.current.useContext(e);
};
le.useDebugValue = function() {
};
le.useDeferredValue = function(e) {
  return rt.current.useDeferredValue(e);
};
le.useEffect = function(e, t) {
  return rt.current.useEffect(e, t);
};
le.useId = function() {
  return rt.current.useId();
};
le.useImperativeHandle = function(e, t, n) {
  return rt.current.useImperativeHandle(e, t, n);
};
le.useInsertionEffect = function(e, t) {
  return rt.current.useInsertionEffect(e, t);
};
le.useLayoutEffect = function(e, t) {
  return rt.current.useLayoutEffect(e, t);
};
le.useMemo = function(e, t) {
  return rt.current.useMemo(e, t);
};
le.useReducer = function(e, t, n) {
  return rt.current.useReducer(e, t, n);
};
le.useRef = function(e) {
  return rt.current.useRef(e);
};
le.useState = function(e) {
  return rt.current.useState(e);
};
le.useSyncExternalStore = function(e, t, n) {
  return rt.current.useSyncExternalStore(e, t, n);
};
le.useTransition = function() {
  return rt.current.useTransition();
};
le.version = "18.2.0";
jg.exports = le;
var O = jg.exports;
const T = /* @__PURE__ */ Ro(O), Cd = /* @__PURE__ */ Fg({
  __proto__: null,
  default: T
}, [O]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gw = O, Yw = Symbol.for("react.element"), Kw = Symbol.for("react.fragment"), Qw = Object.prototype.hasOwnProperty, Xw = Gw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Zw = { key: !0, ref: !0, __self: !0, __source: !0 };
function Gg(e, t, n) {
  var r, i = {}, o = null, a = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (a = t.ref);
  for (r in t)
    Qw.call(t, r) && !Zw.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps)
    for (r in t = e.defaultProps, t)
      i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: Yw, type: e, key: o, ref: a, props: i, _owner: Xw.current };
}
jl.Fragment = Kw;
jl.jsx = Gg;
jl.jsxs = Gg;
zg.exports = jl;
var A = zg.exports, Yg = { exports: {} }, St = {}, Kg = { exports: {} }, Qg = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(_, W) {
    var w = _.length;
    _.push(W);
    e:
      for (; 0 < w; ) {
        var ne = w - 1 >>> 1, oe = _[ne];
        if (0 < i(oe, W))
          _[ne] = W, _[w] = oe, w = ne;
        else
          break e;
      }
  }
  function n(_) {
    return _.length === 0 ? null : _[0];
  }
  function r(_) {
    if (_.length === 0)
      return null;
    var W = _[0], w = _.pop();
    if (w !== W) {
      _[0] = w;
      e:
        for (var ne = 0, oe = _.length, b = oe >>> 1; ne < b; ) {
          var se = 2 * (ne + 1) - 1, ot = _[se], he = se + 1, at = _[he];
          if (0 > i(ot, w))
            he < oe && 0 > i(at, ot) ? (_[ne] = at, _[he] = w, ne = he) : (_[ne] = ot, _[se] = w, ne = se);
          else if (he < oe && 0 > i(at, w))
            _[ne] = at, _[he] = w, ne = he;
          else
            break e;
        }
    }
    return W;
  }
  function i(_, W) {
    var w = _.sortIndex - W.sortIndex;
    return w !== 0 ? w : _.id - W.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var a = Date, l = a.now();
    e.unstable_now = function() {
      return a.now() - l;
    };
  }
  var s = [], u = [], f = 1, c = null, d = 3, p = !1, m = !1, v = !1, E = typeof setTimeout == "function" ? setTimeout : null, y = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(_) {
    for (var W = n(u); W !== null; ) {
      if (W.callback === null)
        r(u);
      else if (W.startTime <= _)
        r(u), W.sortIndex = W.expirationTime, t(s, W);
      else
        break;
      W = n(u);
    }
  }
  function x(_) {
    if (v = !1, g(_), !m)
      if (n(s) !== null)
        m = !0, D(N);
      else {
        var W = n(u);
        W !== null && U(x, W.startTime - _);
      }
  }
  function N(_, W) {
    m = !1, v && (v = !1, y(j), j = -1), p = !0;
    var w = d;
    try {
      for (g(W), c = n(s); c !== null && (!(c.expirationTime > W) || _ && !H()); ) {
        var ne = c.callback;
        if (typeof ne == "function") {
          c.callback = null, d = c.priorityLevel;
          var oe = ne(c.expirationTime <= W);
          W = e.unstable_now(), typeof oe == "function" ? c.callback = oe : c === n(s) && r(s), g(W);
        } else
          r(s);
        c = n(s);
      }
      if (c !== null)
        var b = !0;
      else {
        var se = n(u);
        se !== null && U(x, se.startTime - W), b = !1;
      }
      return b;
    } finally {
      c = null, d = w, p = !1;
    }
  }
  var k = !1, R = null, j = -1, G = 5, P = -1;
  function H() {
    return !(e.unstable_now() - P < G);
  }
  function F() {
    if (R !== null) {
      var _ = e.unstable_now();
      P = _;
      var W = !0;
      try {
        W = R(!0, _);
      } finally {
        W ? q() : (k = !1, R = null);
      }
    } else
      k = !1;
  }
  var q;
  if (typeof h == "function")
    q = function() {
      h(F);
    };
  else if (typeof MessageChannel < "u") {
    var Z = new MessageChannel(), C = Z.port2;
    Z.port1.onmessage = F, q = function() {
      C.postMessage(null);
    };
  } else
    q = function() {
      E(F, 0);
    };
  function D(_) {
    R = _, k || (k = !0, q());
  }
  function U(_, W) {
    j = E(function() {
      _(e.unstable_now());
    }, W);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(_) {
    _.callback = null;
  }, e.unstable_continueExecution = function() {
    m || p || (m = !0, D(N));
  }, e.unstable_forceFrameRate = function(_) {
    0 > _ || 125 < _ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : G = 0 < _ ? Math.floor(1e3 / _) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return d;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(_) {
    switch (d) {
      case 1:
      case 2:
      case 3:
        var W = 3;
        break;
      default:
        W = d;
    }
    var w = d;
    d = W;
    try {
      return _();
    } finally {
      d = w;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(_, W) {
    switch (_) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        _ = 3;
    }
    var w = d;
    d = _;
    try {
      return W();
    } finally {
      d = w;
    }
  }, e.unstable_scheduleCallback = function(_, W, w) {
    var ne = e.unstable_now();
    switch (typeof w == "object" && w !== null ? (w = w.delay, w = typeof w == "number" && 0 < w ? ne + w : ne) : w = ne, _) {
      case 1:
        var oe = -1;
        break;
      case 2:
        oe = 250;
        break;
      case 5:
        oe = 1073741823;
        break;
      case 4:
        oe = 1e4;
        break;
      default:
        oe = 5e3;
    }
    return oe = w + oe, _ = { id: f++, callback: W, priorityLevel: _, startTime: w, expirationTime: oe, sortIndex: -1 }, w > ne ? (_.sortIndex = w, t(u, _), n(s) === null && _ === n(u) && (v ? (y(j), j = -1) : v = !0, U(x, w - ne))) : (_.sortIndex = oe, t(s, _), m || p || (m = !0, D(N))), _;
  }, e.unstable_shouldYield = H, e.unstable_wrapCallback = function(_) {
    var W = d;
    return function() {
      var w = d;
      d = W;
      try {
        return _.apply(this, arguments);
      } finally {
        d = w;
      }
    };
  };
})(Qg);
Kg.exports = Qg;
var Jw = Kg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xg = O, kt = Jw;
function $(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Zg = /* @__PURE__ */ new Set(), ao = {};
function Tr(e, t) {
  di(e, t), di(e + "Capture", t);
}
function di(e, t) {
  for (ao[e] = t, e = 0; e < t.length; e++)
    Zg.add(t[e]);
}
var Sn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ku = Object.prototype.hasOwnProperty, eb = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Pd = {}, Nd = {};
function tb(e) {
  return ku.call(Nd, e) ? !0 : ku.call(Pd, e) ? !1 : eb.test(e) ? Nd[e] = !0 : (Pd[e] = !0, !1);
}
function nb(e, t, n, r) {
  if (n !== null && n.type === 0)
    return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function rb(e, t, n, r) {
  if (t === null || typeof t > "u" || nb(e, t, n, r))
    return !0;
  if (r)
    return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function it(e, t, n, r, i, o, a) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = a;
}
var Ve = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Ve[e] = new it(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Ve[t] = new it(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Ve[e] = new it(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Ve[e] = new it(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Ve[e] = new it(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Ve[e] = new it(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Ve[e] = new it(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Ve[e] = new it(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Ve[e] = new it(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Vc = /[\-:]([a-z])/g;
function Hc(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Vc,
    Hc
  );
  Ve[t] = new it(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Vc, Hc);
  Ve[t] = new it(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Vc, Hc);
  Ve[t] = new it(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Ve[e] = new it(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ve.xlinkHref = new it("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Ve[e] = new it(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Wc(e, t, n, r) {
  var i = Ve.hasOwnProperty(t) ? Ve[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (rb(t, n, i, r) && (n = null), r || i === null ? tb(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Tn = Xg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ea = Symbol.for("react.element"), Hr = Symbol.for("react.portal"), Wr = Symbol.for("react.fragment"), qc = Symbol.for("react.strict_mode"), Eu = Symbol.for("react.profiler"), Jg = Symbol.for("react.provider"), e0 = Symbol.for("react.context"), Gc = Symbol.for("react.forward_ref"), Su = Symbol.for("react.suspense"), Cu = Symbol.for("react.suspense_list"), Yc = Symbol.for("react.memo"), Fn = Symbol.for("react.lazy"), t0 = Symbol.for("react.offscreen"), Od = Symbol.iterator;
function Ti(e) {
  return e === null || typeof e != "object" ? null : (e = Od && e[Od] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Pe = Object.assign, bs;
function Ui(e) {
  if (bs === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      bs = t && t[1] || "";
    }
  return `
` + bs + e;
}
var xs = !1;
function ks(e, t) {
  if (!e || xs)
    return "";
  xs = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var i = u.stack.split(`
`), o = r.stack.split(`
`), a = i.length - 1, l = o.length - 1; 1 <= a && 0 <= l && i[a] !== o[l]; )
        l--;
      for (; 1 <= a && 0 <= l; a--, l--)
        if (i[a] !== o[l]) {
          if (a !== 1 || l !== 1)
            do
              if (a--, l--, 0 > l || i[a] !== o[l]) {
                var s = `
` + i[a].replace(" at new ", " at ");
                return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
              }
            while (1 <= a && 0 <= l);
          break;
        }
    }
  } finally {
    xs = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Ui(e) : "";
}
function ib(e) {
  switch (e.tag) {
    case 5:
      return Ui(e.type);
    case 16:
      return Ui("Lazy");
    case 13:
      return Ui("Suspense");
    case 19:
      return Ui("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = ks(e.type, !1), e;
    case 11:
      return e = ks(e.type.render, !1), e;
    case 1:
      return e = ks(e.type, !0), e;
    default:
      return "";
  }
}
function Pu(e) {
  if (e == null)
    return null;
  if (typeof e == "function")
    return e.displayName || e.name || null;
  if (typeof e == "string")
    return e;
  switch (e) {
    case Wr:
      return "Fragment";
    case Hr:
      return "Portal";
    case Eu:
      return "Profiler";
    case qc:
      return "StrictMode";
    case Su:
      return "Suspense";
    case Cu:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case e0:
        return (e.displayName || "Context") + ".Consumer";
      case Jg:
        return (e._context.displayName || "Context") + ".Provider";
      case Gc:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Yc:
        return t = e.displayName || null, t !== null ? t : Pu(e.type) || "Memo";
      case Fn:
        t = e._payload, e = e._init;
        try {
          return Pu(e(t));
        } catch {
        }
    }
  return null;
}
function ob(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Pu(t);
    case 8:
      return t === qc ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function")
        return t.displayName || t.name || null;
      if (typeof t == "string")
        return t;
  }
  return null;
}
function nr(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function n0(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function ab(e) {
  var t = n0(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var i = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return i.call(this);
    }, set: function(a) {
      r = "" + a, o.call(this, a);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(a) {
      r = "" + a;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function ta(e) {
  e._valueTracker || (e._valueTracker = ab(e));
}
function r0(e) {
  if (!e)
    return !1;
  var t = e._valueTracker;
  if (!t)
    return !0;
  var n = t.getValue(), r = "";
  return e && (r = n0(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function qa(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u")
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Nu(e, t) {
  var n = t.checked;
  return Pe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Td(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = nr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function i0(e, t) {
  t = t.checked, t != null && Wc(e, "checked", t, !1);
}
function Ou(e, t) {
  i0(e, t);
  var n = nr(t.value), r = t.type;
  if (n != null)
    r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Tu(e, t.type, n) : t.hasOwnProperty("defaultValue") && Tu(e, t.type, nr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Id(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
      return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Tu(e, t, n) {
  (t !== "number" || qa(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Bi = Array.isArray;
function ri(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++)
      t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + nr(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function Iu(e, t) {
  if (t.dangerouslySetInnerHTML != null)
    throw Error($(91));
  return Pe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Ad(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null)
        throw Error($(92));
      if (Bi(n)) {
        if (1 < n.length)
          throw Error($(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: nr(n) };
}
function o0(e, t) {
  var n = nr(t.value), r = nr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ld(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function a0(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Au(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? a0(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var na, l0 = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
    e.innerHTML = t;
  else {
    for (na = na || document.createElement("div"), na.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = na.firstChild; e.firstChild; )
      e.removeChild(e.firstChild);
    for (; t.firstChild; )
      e.appendChild(t.firstChild);
  }
});
function lo(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Yi = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, lb = ["Webkit", "ms", "Moz", "O"];
Object.keys(Yi).forEach(function(e) {
  lb.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Yi[t] = Yi[e];
  });
});
function s0(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Yi.hasOwnProperty(e) && Yi[e] ? ("" + t).trim() : t + "px";
}
function u0(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = s0(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
}
var sb = Pe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Lu(e, t) {
  if (t) {
    if (sb[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error($(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null)
        throw Error($(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
        throw Error($(61));
    }
    if (t.style != null && typeof t.style != "object")
      throw Error($(62));
  }
}
function Ru(e, t) {
  if (e.indexOf("-") === -1)
    return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Du = null;
function Kc(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var _u = null, ii = null, oi = null;
function Rd(e) {
  if (e = Fo(e)) {
    if (typeof _u != "function")
      throw Error($(280));
    var t = e.stateNode;
    t && (t = Hl(t), _u(e.stateNode, e.type, t));
  }
}
function c0(e) {
  ii ? oi ? oi.push(e) : oi = [e] : ii = e;
}
function f0() {
  if (ii) {
    var e = ii, t = oi;
    if (oi = ii = null, Rd(e), t)
      for (e = 0; e < t.length; e++)
        Rd(t[e]);
  }
}
function d0(e, t) {
  return e(t);
}
function p0() {
}
var Es = !1;
function h0(e, t, n) {
  if (Es)
    return e(t, n);
  Es = !0;
  try {
    return d0(e, t, n);
  } finally {
    Es = !1, (ii !== null || oi !== null) && (p0(), f0());
  }
}
function so(e, t) {
  var n = e.stateNode;
  if (n === null)
    return null;
  var r = Hl(n);
  if (r === null)
    return null;
  n = r[t];
  e:
    switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
  if (e)
    return null;
  if (n && typeof n != "function")
    throw Error($(231, t, typeof n));
  return n;
}
var Mu = !1;
if (Sn)
  try {
    var Ii = {};
    Object.defineProperty(Ii, "passive", { get: function() {
      Mu = !0;
    } }), window.addEventListener("test", Ii, Ii), window.removeEventListener("test", Ii, Ii);
  } catch {
    Mu = !1;
  }
function ub(e, t, n, r, i, o, a, l, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (f) {
    this.onError(f);
  }
}
var Ki = !1, Ga = null, Ya = !1, Fu = null, cb = { onError: function(e) {
  Ki = !0, Ga = e;
} };
function fb(e, t, n, r, i, o, a, l, s) {
  Ki = !1, Ga = null, ub.apply(cb, arguments);
}
function db(e, t, n, r, i, o, a, l, s) {
  if (fb.apply(this, arguments), Ki) {
    if (Ki) {
      var u = Ga;
      Ki = !1, Ga = null;
    } else
      throw Error($(198));
    Ya || (Ya = !0, Fu = u);
  }
}
function Ir(e) {
  var t = e, n = e;
  if (e.alternate)
    for (; t.return; )
      t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function m0(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null)
      return t.dehydrated;
  }
  return null;
}
function Dd(e) {
  if (Ir(e) !== e)
    throw Error($(188));
}
function pb(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Ir(e), t === null)
      throw Error($(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null)
      break;
    var o = i.alternate;
    if (o === null) {
      if (r = i.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === o.child) {
      for (o = i.child; o; ) {
        if (o === n)
          return Dd(i), e;
        if (o === r)
          return Dd(i), t;
        o = o.sibling;
      }
      throw Error($(188));
    }
    if (n.return !== r.return)
      n = i, r = o;
    else {
      for (var a = !1, l = i.child; l; ) {
        if (l === n) {
          a = !0, n = i, r = o;
          break;
        }
        if (l === r) {
          a = !0, r = i, n = o;
          break;
        }
        l = l.sibling;
      }
      if (!a) {
        for (l = o.child; l; ) {
          if (l === n) {
            a = !0, n = o, r = i;
            break;
          }
          if (l === r) {
            a = !0, r = o, n = i;
            break;
          }
          l = l.sibling;
        }
        if (!a)
          throw Error($(189));
      }
    }
    if (n.alternate !== r)
      throw Error($(190));
  }
  if (n.tag !== 3)
    throw Error($(188));
  return n.stateNode.current === n ? e : t;
}
function g0(e) {
  return e = pb(e), e !== null ? y0(e) : null;
}
function y0(e) {
  if (e.tag === 5 || e.tag === 6)
    return e;
  for (e = e.child; e !== null; ) {
    var t = y0(e);
    if (t !== null)
      return t;
    e = e.sibling;
  }
  return null;
}
var v0 = kt.unstable_scheduleCallback, _d = kt.unstable_cancelCallback, hb = kt.unstable_shouldYield, mb = kt.unstable_requestPaint, Ie = kt.unstable_now, gb = kt.unstable_getCurrentPriorityLevel, Qc = kt.unstable_ImmediatePriority, w0 = kt.unstable_UserBlockingPriority, Ka = kt.unstable_NormalPriority, yb = kt.unstable_LowPriority, b0 = kt.unstable_IdlePriority, $l = null, un = null;
function vb(e) {
  if (un && typeof un.onCommitFiberRoot == "function")
    try {
      un.onCommitFiberRoot($l, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
}
var Gt = Math.clz32 ? Math.clz32 : xb, wb = Math.log, bb = Math.LN2;
function xb(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (wb(e) / bb | 0) | 0;
}
var ra = 64, ia = 4194304;
function Vi(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Qa(e, t) {
  var n = e.pendingLanes;
  if (n === 0)
    return 0;
  var r = 0, i = e.suspendedLanes, o = e.pingedLanes, a = n & 268435455;
  if (a !== 0) {
    var l = a & ~i;
    l !== 0 ? r = Vi(l) : (o &= a, o !== 0 && (r = Vi(o)));
  } else
    a = n & ~i, a !== 0 ? r = Vi(a) : o !== 0 && (r = Vi(o));
  if (r === 0)
    return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, o = t & -t, i >= o || i === 16 && (o & 4194240) !== 0))
    return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
    for (e = e.entanglements, t &= r; 0 < t; )
      n = 31 - Gt(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function kb(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Eb(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var a = 31 - Gt(o), l = 1 << a, s = i[a];
    s === -1 ? (!(l & n) || l & r) && (i[a] = kb(l, t)) : s <= t && (e.expiredLanes |= l), o &= ~l;
  }
}
function zu(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function x0() {
  var e = ra;
  return ra <<= 1, !(ra & 4194240) && (ra = 64), e;
}
function Ss(e) {
  for (var t = [], n = 0; 31 > n; n++)
    t.push(e);
  return t;
}
function _o(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Gt(t), e[t] = n;
}
function Sb(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Gt(n), o = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
  }
}
function Xc(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Gt(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var pe = 0;
function k0(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var E0, Zc, S0, C0, P0, ju = !1, oa = [], Gn = null, Yn = null, Kn = null, uo = /* @__PURE__ */ new Map(), co = /* @__PURE__ */ new Map(), jn = [], Cb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Md(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Gn = null;
      break;
    case "dragenter":
    case "dragleave":
      Yn = null;
      break;
    case "mouseover":
    case "mouseout":
      Kn = null;
      break;
    case "pointerover":
    case "pointerout":
      uo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      co.delete(t.pointerId);
  }
}
function Ai(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = Fo(t), t !== null && Zc(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Pb(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Gn = Ai(Gn, e, t, n, r, i), !0;
    case "dragenter":
      return Yn = Ai(Yn, e, t, n, r, i), !0;
    case "mouseover":
      return Kn = Ai(Kn, e, t, n, r, i), !0;
    case "pointerover":
      var o = i.pointerId;
      return uo.set(o, Ai(uo.get(o) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return o = i.pointerId, co.set(o, Ai(co.get(o) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function N0(e) {
  var t = hr(e.target);
  if (t !== null) {
    var n = Ir(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = m0(n), t !== null) {
          e.blockedOn = t, P0(e.priority, function() {
            S0(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Ia(e) {
  if (e.blockedOn !== null)
    return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = $u(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Du = r, n.target.dispatchEvent(r), Du = null;
    } else
      return t = Fo(n), t !== null && Zc(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Fd(e, t, n) {
  Ia(e) && n.delete(t);
}
function Nb() {
  ju = !1, Gn !== null && Ia(Gn) && (Gn = null), Yn !== null && Ia(Yn) && (Yn = null), Kn !== null && Ia(Kn) && (Kn = null), uo.forEach(Fd), co.forEach(Fd);
}
function Li(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ju || (ju = !0, kt.unstable_scheduleCallback(kt.unstable_NormalPriority, Nb)));
}
function fo(e) {
  function t(i) {
    return Li(i, e);
  }
  if (0 < oa.length) {
    Li(oa[0], e);
    for (var n = 1; n < oa.length; n++) {
      var r = oa[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Gn !== null && Li(Gn, e), Yn !== null && Li(Yn, e), Kn !== null && Li(Kn, e), uo.forEach(t), co.forEach(t), n = 0; n < jn.length; n++)
    r = jn[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < jn.length && (n = jn[0], n.blockedOn === null); )
    N0(n), n.blockedOn === null && jn.shift();
}
var ai = Tn.ReactCurrentBatchConfig, Xa = !0;
function Ob(e, t, n, r) {
  var i = pe, o = ai.transition;
  ai.transition = null;
  try {
    pe = 1, Jc(e, t, n, r);
  } finally {
    pe = i, ai.transition = o;
  }
}
function Tb(e, t, n, r) {
  var i = pe, o = ai.transition;
  ai.transition = null;
  try {
    pe = 4, Jc(e, t, n, r);
  } finally {
    pe = i, ai.transition = o;
  }
}
function Jc(e, t, n, r) {
  if (Xa) {
    var i = $u(e, t, n, r);
    if (i === null)
      Ds(e, t, r, Za, n), Md(e, r);
    else if (Pb(i, e, t, n, r))
      r.stopPropagation();
    else if (Md(e, r), t & 4 && -1 < Cb.indexOf(e)) {
      for (; i !== null; ) {
        var o = Fo(i);
        if (o !== null && E0(o), o = $u(e, t, n, r), o === null && Ds(e, t, r, Za, n), o === i)
          break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else
      Ds(e, t, r, null, n);
  }
}
var Za = null;
function $u(e, t, n, r) {
  if (Za = null, e = Kc(r), e = hr(e), e !== null)
    if (t = Ir(e), t === null)
      e = null;
    else if (n = t.tag, n === 13) {
      if (e = m0(t), e !== null)
        return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else
      t !== e && (e = null);
  return Za = e, null;
}
function O0(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (gb()) {
        case Qc:
          return 1;
        case w0:
          return 4;
        case Ka:
        case yb:
          return 16;
        case b0:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Bn = null, ef = null, Aa = null;
function T0() {
  if (Aa)
    return Aa;
  var e, t = ef, n = t.length, r, i = "value" in Bn ? Bn.value : Bn.textContent, o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++)
    ;
  var a = n - e;
  for (r = 1; r <= a && t[n - r] === i[o - r]; r++)
    ;
  return Aa = i.slice(e, 1 < r ? 1 - r : void 0);
}
function La(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function aa() {
  return !0;
}
function zd() {
  return !1;
}
function Ct(e) {
  function t(n, r, i, o, a) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = a, this.currentTarget = null;
    for (var l in e)
      e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(o) : o[l]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? aa : zd, this.isPropagationStopped = zd, this;
  }
  return Pe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = aa);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = aa);
  }, persist: function() {
  }, isPersistent: aa }), t;
}
var ki = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, tf = Ct(ki), Mo = Pe({}, ki, { view: 0, detail: 0 }), Ib = Ct(Mo), Cs, Ps, Ri, Ul = Pe({}, Mo, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: nf, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Ri && (Ri && e.type === "mousemove" ? (Cs = e.screenX - Ri.screenX, Ps = e.screenY - Ri.screenY) : Ps = Cs = 0, Ri = e), Cs);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ps;
} }), jd = Ct(Ul), Ab = Pe({}, Ul, { dataTransfer: 0 }), Lb = Ct(Ab), Rb = Pe({}, Mo, { relatedTarget: 0 }), Ns = Ct(Rb), Db = Pe({}, ki, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), _b = Ct(Db), Mb = Pe({}, ki, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Fb = Ct(Mb), zb = Pe({}, ki, { data: 0 }), $d = Ct(zb), jb = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, $b = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Ub = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Bb(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Ub[e]) ? !!t[e] : !1;
}
function nf() {
  return Bb;
}
var Vb = Pe({}, Mo, { key: function(e) {
  if (e.key) {
    var t = jb[e.key] || e.key;
    if (t !== "Unidentified")
      return t;
  }
  return e.type === "keypress" ? (e = La(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $b[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: nf, charCode: function(e) {
  return e.type === "keypress" ? La(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? La(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Hb = Ct(Vb), Wb = Pe({}, Ul, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ud = Ct(Wb), qb = Pe({}, Mo, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: nf }), Gb = Ct(qb), Yb = Pe({}, ki, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Kb = Ct(Yb), Qb = Pe({}, Ul, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Xb = Ct(Qb), Zb = [9, 13, 27, 32], rf = Sn && "CompositionEvent" in window, Qi = null;
Sn && "documentMode" in document && (Qi = document.documentMode);
var Jb = Sn && "TextEvent" in window && !Qi, I0 = Sn && (!rf || Qi && 8 < Qi && 11 >= Qi), Bd = " ", Vd = !1;
function A0(e, t) {
  switch (e) {
    case "keyup":
      return Zb.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function L0(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var qr = !1;
function ex(e, t) {
  switch (e) {
    case "compositionend":
      return L0(t);
    case "keypress":
      return t.which !== 32 ? null : (Vd = !0, Bd);
    case "textInput":
      return e = t.data, e === Bd && Vd ? null : e;
    default:
      return null;
  }
}
function tx(e, t) {
  if (qr)
    return e === "compositionend" || !rf && A0(e, t) ? (e = T0(), Aa = ef = Bn = null, qr = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length)
          return t.char;
        if (t.which)
          return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return I0 && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var nx = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Hd(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!nx[e.type] : t === "textarea";
}
function R0(e, t, n, r) {
  c0(r), t = Ja(t, "onChange"), 0 < t.length && (n = new tf("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Xi = null, po = null;
function rx(e) {
  H0(e, 0);
}
function Bl(e) {
  var t = Kr(e);
  if (r0(t))
    return e;
}
function ix(e, t) {
  if (e === "change")
    return t;
}
var D0 = !1;
if (Sn) {
  var Os;
  if (Sn) {
    var Ts = "oninput" in document;
    if (!Ts) {
      var Wd = document.createElement("div");
      Wd.setAttribute("oninput", "return;"), Ts = typeof Wd.oninput == "function";
    }
    Os = Ts;
  } else
    Os = !1;
  D0 = Os && (!document.documentMode || 9 < document.documentMode);
}
function qd() {
  Xi && (Xi.detachEvent("onpropertychange", _0), po = Xi = null);
}
function _0(e) {
  if (e.propertyName === "value" && Bl(po)) {
    var t = [];
    R0(t, po, e, Kc(e)), h0(rx, t);
  }
}
function ox(e, t, n) {
  e === "focusin" ? (qd(), Xi = t, po = n, Xi.attachEvent("onpropertychange", _0)) : e === "focusout" && qd();
}
function ax(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Bl(po);
}
function lx(e, t) {
  if (e === "click")
    return Bl(t);
}
function sx(e, t) {
  if (e === "input" || e === "change")
    return Bl(t);
}
function ux(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Qt = typeof Object.is == "function" ? Object.is : ux;
function ho(e, t) {
  if (Qt(e, t))
    return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length)
    return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!ku.call(t, i) || !Qt(e[i], t[i]))
      return !1;
  }
  return !0;
}
function Gd(e) {
  for (; e && e.firstChild; )
    e = e.firstChild;
  return e;
}
function Yd(e, t) {
  var n = Gd(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t)
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Gd(n);
  }
}
function M0(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? M0(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function F0() {
  for (var e = window, t = qa(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n)
      e = t.contentWindow;
    else
      break;
    t = qa(e.document);
  }
  return t;
}
function of(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function cx(e) {
  var t = F0(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && M0(n.ownerDocument.documentElement, n)) {
    if (r !== null && of(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n)
        n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, o = Math.min(r.start, i);
        r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = Yd(n, o);
        var a = Yd(
          n,
          r
        );
        i && a && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; )
      e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var fx = Sn && "documentMode" in document && 11 >= document.documentMode, Gr = null, Uu = null, Zi = null, Bu = !1;
function Kd(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Bu || Gr == null || Gr !== qa(r) || (r = Gr, "selectionStart" in r && of(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Zi && ho(Zi, r) || (Zi = r, r = Ja(Uu, "onSelect"), 0 < r.length && (t = new tf("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Gr)));
}
function la(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Yr = { animationend: la("Animation", "AnimationEnd"), animationiteration: la("Animation", "AnimationIteration"), animationstart: la("Animation", "AnimationStart"), transitionend: la("Transition", "TransitionEnd") }, Is = {}, z0 = {};
Sn && (z0 = document.createElement("div").style, "AnimationEvent" in window || (delete Yr.animationend.animation, delete Yr.animationiteration.animation, delete Yr.animationstart.animation), "TransitionEvent" in window || delete Yr.transitionend.transition);
function Vl(e) {
  if (Is[e])
    return Is[e];
  if (!Yr[e])
    return e;
  var t = Yr[e], n;
  for (n in t)
    if (t.hasOwnProperty(n) && n in z0)
      return Is[e] = t[n];
  return e;
}
var j0 = Vl("animationend"), $0 = Vl("animationiteration"), U0 = Vl("animationstart"), B0 = Vl("transitionend"), V0 = /* @__PURE__ */ new Map(), Qd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ir(e, t) {
  V0.set(e, t), Tr(t, [e]);
}
for (var As = 0; As < Qd.length; As++) {
  var Ls = Qd[As], dx = Ls.toLowerCase(), px = Ls[0].toUpperCase() + Ls.slice(1);
  ir(dx, "on" + px);
}
ir(j0, "onAnimationEnd");
ir($0, "onAnimationIteration");
ir(U0, "onAnimationStart");
ir("dblclick", "onDoubleClick");
ir("focusin", "onFocus");
ir("focusout", "onBlur");
ir(B0, "onTransitionEnd");
di("onMouseEnter", ["mouseout", "mouseover"]);
di("onMouseLeave", ["mouseout", "mouseover"]);
di("onPointerEnter", ["pointerout", "pointerover"]);
di("onPointerLeave", ["pointerout", "pointerover"]);
Tr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Tr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Tr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Tr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Tr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Tr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Hi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), hx = new Set("cancel close invalid load scroll toggle".split(" ").concat(Hi));
function Xd(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, db(r, t, void 0, e), e.currentTarget = null;
}
function H0(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t)
        for (var a = r.length - 1; 0 <= a; a--) {
          var l = r[a], s = l.instance, u = l.currentTarget;
          if (l = l.listener, s !== o && i.isPropagationStopped())
            break e;
          Xd(i, l, u), o = s;
        }
      else
        for (a = 0; a < r.length; a++) {
          if (l = r[a], s = l.instance, u = l.currentTarget, l = l.listener, s !== o && i.isPropagationStopped())
            break e;
          Xd(i, l, u), o = s;
        }
    }
  }
  if (Ya)
    throw e = Fu, Ya = !1, Fu = null, e;
}
function be(e, t) {
  var n = t[Gu];
  n === void 0 && (n = t[Gu] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (W0(t, e, 2, !1), n.add(r));
}
function Rs(e, t, n) {
  var r = 0;
  t && (r |= 4), W0(n, e, r, t);
}
var sa = "_reactListening" + Math.random().toString(36).slice(2);
function mo(e) {
  if (!e[sa]) {
    e[sa] = !0, Zg.forEach(function(n) {
      n !== "selectionchange" && (hx.has(n) || Rs(n, !1, e), Rs(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[sa] || (t[sa] = !0, Rs("selectionchange", !1, t));
  }
}
function W0(e, t, n, r) {
  switch (O0(t)) {
    case 1:
      var i = Ob;
      break;
    case 4:
      i = Tb;
      break;
    default:
      i = Jc;
  }
  n = i.bind(null, t, n, e), i = void 0, !Mu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function Ds(e, t, n, r, i) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e:
      for (; ; ) {
        if (r === null)
          return;
        var a = r.tag;
        if (a === 3 || a === 4) {
          var l = r.stateNode.containerInfo;
          if (l === i || l.nodeType === 8 && l.parentNode === i)
            break;
          if (a === 4)
            for (a = r.return; a !== null; ) {
              var s = a.tag;
              if ((s === 3 || s === 4) && (s = a.stateNode.containerInfo, s === i || s.nodeType === 8 && s.parentNode === i))
                return;
              a = a.return;
            }
          for (; l !== null; ) {
            if (a = hr(l), a === null)
              return;
            if (s = a.tag, s === 5 || s === 6) {
              r = o = a;
              continue e;
            }
            l = l.parentNode;
          }
        }
        r = r.return;
      }
  h0(function() {
    var u = o, f = Kc(n), c = [];
    e: {
      var d = V0.get(e);
      if (d !== void 0) {
        var p = tf, m = e;
        switch (e) {
          case "keypress":
            if (La(n) === 0)
              break e;
          case "keydown":
          case "keyup":
            p = Hb;
            break;
          case "focusin":
            m = "focus", p = Ns;
            break;
          case "focusout":
            m = "blur", p = Ns;
            break;
          case "beforeblur":
          case "afterblur":
            p = Ns;
            break;
          case "click":
            if (n.button === 2)
              break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            p = jd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            p = Lb;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            p = Gb;
            break;
          case j0:
          case $0:
          case U0:
            p = _b;
            break;
          case B0:
            p = Kb;
            break;
          case "scroll":
            p = Ib;
            break;
          case "wheel":
            p = Xb;
            break;
          case "copy":
          case "cut":
          case "paste":
            p = Fb;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            p = Ud;
        }
        var v = (t & 4) !== 0, E = !v && e === "scroll", y = v ? d !== null ? d + "Capture" : null : d;
        v = [];
        for (var h = u, g; h !== null; ) {
          g = h;
          var x = g.stateNode;
          if (g.tag === 5 && x !== null && (g = x, y !== null && (x = so(h, y), x != null && v.push(go(h, x, g)))), E)
            break;
          h = h.return;
        }
        0 < v.length && (d = new p(d, m, null, n, f), c.push({ event: d, listeners: v }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (d = e === "mouseover" || e === "pointerover", p = e === "mouseout" || e === "pointerout", d && n !== Du && (m = n.relatedTarget || n.fromElement) && (hr(m) || m[Cn]))
          break e;
        if ((p || d) && (d = f.window === f ? f : (d = f.ownerDocument) ? d.defaultView || d.parentWindow : window, p ? (m = n.relatedTarget || n.toElement, p = u, m = m ? hr(m) : null, m !== null && (E = Ir(m), m !== E || m.tag !== 5 && m.tag !== 6) && (m = null)) : (p = null, m = u), p !== m)) {
          if (v = jd, x = "onMouseLeave", y = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (v = Ud, x = "onPointerLeave", y = "onPointerEnter", h = "pointer"), E = p == null ? d : Kr(p), g = m == null ? d : Kr(m), d = new v(x, h + "leave", p, n, f), d.target = E, d.relatedTarget = g, x = null, hr(f) === u && (v = new v(y, h + "enter", m, n, f), v.target = g, v.relatedTarget = E, x = v), E = x, p && m)
            t: {
              for (v = p, y = m, h = 0, g = v; g; g = _r(g))
                h++;
              for (g = 0, x = y; x; x = _r(x))
                g++;
              for (; 0 < h - g; )
                v = _r(v), h--;
              for (; 0 < g - h; )
                y = _r(y), g--;
              for (; h--; ) {
                if (v === y || y !== null && v === y.alternate)
                  break t;
                v = _r(v), y = _r(y);
              }
              v = null;
            }
          else
            v = null;
          p !== null && Zd(c, d, p, v, !1), m !== null && E !== null && Zd(c, E, m, v, !0);
        }
      }
      e: {
        if (d = u ? Kr(u) : window, p = d.nodeName && d.nodeName.toLowerCase(), p === "select" || p === "input" && d.type === "file")
          var N = ix;
        else if (Hd(d))
          if (D0)
            N = sx;
          else {
            N = ax;
            var k = ox;
          }
        else
          (p = d.nodeName) && p.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (N = lx);
        if (N && (N = N(e, u))) {
          R0(c, N, n, f);
          break e;
        }
        k && k(e, d, u), e === "focusout" && (k = d._wrapperState) && k.controlled && d.type === "number" && Tu(d, "number", d.value);
      }
      switch (k = u ? Kr(u) : window, e) {
        case "focusin":
          (Hd(k) || k.contentEditable === "true") && (Gr = k, Uu = u, Zi = null);
          break;
        case "focusout":
          Zi = Uu = Gr = null;
          break;
        case "mousedown":
          Bu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Bu = !1, Kd(c, n, f);
          break;
        case "selectionchange":
          if (fx)
            break;
        case "keydown":
        case "keyup":
          Kd(c, n, f);
      }
      var R;
      if (rf)
        e: {
          switch (e) {
            case "compositionstart":
              var j = "onCompositionStart";
              break e;
            case "compositionend":
              j = "onCompositionEnd";
              break e;
            case "compositionupdate":
              j = "onCompositionUpdate";
              break e;
          }
          j = void 0;
        }
      else
        qr ? A0(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
      j && (I0 && n.locale !== "ko" && (qr || j !== "onCompositionStart" ? j === "onCompositionEnd" && qr && (R = T0()) : (Bn = f, ef = "value" in Bn ? Bn.value : Bn.textContent, qr = !0)), k = Ja(u, j), 0 < k.length && (j = new $d(j, e, null, n, f), c.push({ event: j, listeners: k }), R ? j.data = R : (R = L0(n), R !== null && (j.data = R)))), (R = Jb ? ex(e, n) : tx(e, n)) && (u = Ja(u, "onBeforeInput"), 0 < u.length && (f = new $d("onBeforeInput", "beforeinput", null, n, f), c.push({ event: f, listeners: u }), f.data = R));
    }
    H0(c, t);
  });
}
function go(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ja(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, o = i.stateNode;
    i.tag === 5 && o !== null && (i = o, o = so(e, n), o != null && r.unshift(go(e, o, i)), o = so(e, t), o != null && r.push(go(e, o, i))), e = e.return;
  }
  return r;
}
function _r(e) {
  if (e === null)
    return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Zd(e, t, n, r, i) {
  for (var o = t._reactName, a = []; n !== null && n !== r; ) {
    var l = n, s = l.alternate, u = l.stateNode;
    if (s !== null && s === r)
      break;
    l.tag === 5 && u !== null && (l = u, i ? (s = so(n, o), s != null && a.unshift(go(n, s, l))) : i || (s = so(n, o), s != null && a.push(go(n, s, l)))), n = n.return;
  }
  a.length !== 0 && e.push({ event: t, listeners: a });
}
var mx = /\r\n?/g, gx = /\u0000|\uFFFD/g;
function Jd(e) {
  return (typeof e == "string" ? e : "" + e).replace(mx, `
`).replace(gx, "");
}
function ua(e, t, n) {
  if (t = Jd(t), Jd(e) !== t && n)
    throw Error($(425));
}
function el() {
}
var Vu = null, Hu = null;
function Wu(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var qu = typeof setTimeout == "function" ? setTimeout : void 0, yx = typeof clearTimeout == "function" ? clearTimeout : void 0, ep = typeof Promise == "function" ? Promise : void 0, vx = typeof queueMicrotask == "function" ? queueMicrotask : typeof ep < "u" ? function(e) {
  return ep.resolve(null).then(e).catch(wx);
} : qu;
function wx(e) {
  setTimeout(function() {
    throw e;
  });
}
function _s(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8)
      if (n = i.data, n === "/$") {
        if (r === 0) {
          e.removeChild(i), fo(t);
          return;
        }
        r--;
      } else
        n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  fo(t);
}
function Qn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3)
      break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?")
        break;
      if (t === "/$")
        return null;
    }
  }
  return e;
}
function tp(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0)
          return e;
        t--;
      } else
        n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Ei = Math.random().toString(36).slice(2), rn = "__reactFiber$" + Ei, yo = "__reactProps$" + Ei, Cn = "__reactContainer$" + Ei, Gu = "__reactEvents$" + Ei, bx = "__reactListeners$" + Ei, xx = "__reactHandles$" + Ei;
function hr(e) {
  var t = e[rn];
  if (t)
    return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Cn] || n[rn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
        for (e = tp(e); e !== null; ) {
          if (n = e[rn])
            return n;
          e = tp(e);
        }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Fo(e) {
  return e = e[rn] || e[Cn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Kr(e) {
  if (e.tag === 5 || e.tag === 6)
    return e.stateNode;
  throw Error($(33));
}
function Hl(e) {
  return e[yo] || null;
}
var Yu = [], Qr = -1;
function or(e) {
  return { current: e };
}
function xe(e) {
  0 > Qr || (e.current = Yu[Qr], Yu[Qr] = null, Qr--);
}
function we(e, t) {
  Qr++, Yu[Qr] = e.current, e.current = t;
}
var rr = {}, Ke = or(rr), ft = or(!1), kr = rr;
function pi(e, t) {
  var n = e.type.contextTypes;
  if (!n)
    return rr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, o;
  for (o in n)
    i[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function dt(e) {
  return e = e.childContextTypes, e != null;
}
function tl() {
  xe(ft), xe(Ke);
}
function np(e, t, n) {
  if (Ke.current !== rr)
    throw Error($(168));
  we(Ke, t), we(ft, n);
}
function q0(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function")
    return n;
  r = r.getChildContext();
  for (var i in r)
    if (!(i in t))
      throw Error($(108, ob(e) || "Unknown", i));
  return Pe({}, n, r);
}
function nl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || rr, kr = Ke.current, we(Ke, e), we(ft, ft.current), !0;
}
function rp(e, t, n) {
  var r = e.stateNode;
  if (!r)
    throw Error($(169));
  n ? (e = q0(e, t, kr), r.__reactInternalMemoizedMergedChildContext = e, xe(ft), xe(Ke), we(Ke, e)) : xe(ft), we(ft, n);
}
var yn = null, Wl = !1, Ms = !1;
function G0(e) {
  yn === null ? yn = [e] : yn.push(e);
}
function kx(e) {
  Wl = !0, G0(e);
}
function ar() {
  if (!Ms && yn !== null) {
    Ms = !0;
    var e = 0, t = pe;
    try {
      var n = yn;
      for (pe = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      yn = null, Wl = !1;
    } catch (i) {
      throw yn !== null && (yn = yn.slice(e + 1)), v0(Qc, ar), i;
    } finally {
      pe = t, Ms = !1;
    }
  }
  return null;
}
var Xr = [], Zr = 0, rl = null, il = 0, Nt = [], Ot = 0, Er = null, vn = 1, wn = "";
function cr(e, t) {
  Xr[Zr++] = il, Xr[Zr++] = rl, rl = e, il = t;
}
function Y0(e, t, n) {
  Nt[Ot++] = vn, Nt[Ot++] = wn, Nt[Ot++] = Er, Er = e;
  var r = vn;
  e = wn;
  var i = 32 - Gt(r) - 1;
  r &= ~(1 << i), n += 1;
  var o = 32 - Gt(t) + i;
  if (30 < o) {
    var a = i - i % 5;
    o = (r & (1 << a) - 1).toString(32), r >>= a, i -= a, vn = 1 << 32 - Gt(t) + i | n << i | r, wn = o + e;
  } else
    vn = 1 << o | n << i | r, wn = e;
}
function af(e) {
  e.return !== null && (cr(e, 1), Y0(e, 1, 0));
}
function lf(e) {
  for (; e === rl; )
    rl = Xr[--Zr], Xr[Zr] = null, il = Xr[--Zr], Xr[Zr] = null;
  for (; e === Er; )
    Er = Nt[--Ot], Nt[Ot] = null, wn = Nt[--Ot], Nt[Ot] = null, vn = Nt[--Ot], Nt[Ot] = null;
}
var bt = null, vt = null, ke = !1, Vt = null;
function K0(e, t) {
  var n = It(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function ip(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, bt = e, vt = Qn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, bt = e, vt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Er !== null ? { id: vn, overflow: wn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = It(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, bt = e, vt = null, !0) : !1;
    default:
      return !1;
  }
}
function Ku(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Qu(e) {
  if (ke) {
    var t = vt;
    if (t) {
      var n = t;
      if (!ip(e, t)) {
        if (Ku(e))
          throw Error($(418));
        t = Qn(n.nextSibling);
        var r = bt;
        t && ip(e, t) ? K0(r, n) : (e.flags = e.flags & -4097 | 2, ke = !1, bt = e);
      }
    } else {
      if (Ku(e))
        throw Error($(418));
      e.flags = e.flags & -4097 | 2, ke = !1, bt = e;
    }
  }
}
function op(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  bt = e;
}
function ca(e) {
  if (e !== bt)
    return !1;
  if (!ke)
    return op(e), ke = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Wu(e.type, e.memoizedProps)), t && (t = vt)) {
    if (Ku(e))
      throw Q0(), Error($(418));
    for (; t; )
      K0(e, t), t = Qn(t.nextSibling);
  }
  if (op(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e)
      throw Error($(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              vt = Qn(e.nextSibling);
              break e;
            }
            t--;
          } else
            n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      vt = null;
    }
  } else
    vt = bt ? Qn(e.stateNode.nextSibling) : null;
  return !0;
}
function Q0() {
  for (var e = vt; e; )
    e = Qn(e.nextSibling);
}
function hi() {
  vt = bt = null, ke = !1;
}
function sf(e) {
  Vt === null ? Vt = [e] : Vt.push(e);
}
var Ex = Tn.ReactCurrentBatchConfig;
function $t(e, t) {
  if (e && e.defaultProps) {
    t = Pe({}, t), e = e.defaultProps;
    for (var n in e)
      t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
var ol = or(null), al = null, Jr = null, uf = null;
function cf() {
  uf = Jr = al = null;
}
function ff(e) {
  var t = ol.current;
  xe(ol), e._currentValue = t;
}
function Xu(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n)
      break;
    e = e.return;
  }
}
function li(e, t) {
  al = e, uf = Jr = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (ct = !0), e.firstContext = null);
}
function Rt(e) {
  var t = e._currentValue;
  if (uf !== e)
    if (e = { context: e, memoizedValue: t, next: null }, Jr === null) {
      if (al === null)
        throw Error($(308));
      Jr = e, al.dependencies = { lanes: 0, firstContext: e };
    } else
      Jr = Jr.next = e;
  return t;
}
var mr = null;
function df(e) {
  mr === null ? mr = [e] : mr.push(e);
}
function X0(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, df(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Pn(e, r);
}
function Pn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var zn = !1;
function pf(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Z0(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function xn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Xn(e, t, n) {
  var r = e.updateQueue;
  if (r === null)
    return null;
  if (r = r.shared, ce & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Pn(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, df(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Pn(e, n);
}
function Ra(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Xc(e, n);
  }
}
function ap(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var i = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var a = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? i = o = a : o = o.next = a, n = n.next;
      } while (n !== null);
      o === null ? i = o = t : o = o.next = t;
    } else
      i = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function ll(e, t, n, r) {
  var i = e.updateQueue;
  zn = !1;
  var o = i.firstBaseUpdate, a = i.lastBaseUpdate, l = i.shared.pending;
  if (l !== null) {
    i.shared.pending = null;
    var s = l, u = s.next;
    s.next = null, a === null ? o = u : a.next = u, a = s;
    var f = e.alternate;
    f !== null && (f = f.updateQueue, l = f.lastBaseUpdate, l !== a && (l === null ? f.firstBaseUpdate = u : l.next = u, f.lastBaseUpdate = s));
  }
  if (o !== null) {
    var c = i.baseState;
    a = 0, f = u = s = null, l = o;
    do {
      var d = l.lane, p = l.eventTime;
      if ((r & d) === d) {
        f !== null && (f = f.next = {
          eventTime: p,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var m = e, v = l;
          switch (d = t, p = n, v.tag) {
            case 1:
              if (m = v.payload, typeof m == "function") {
                c = m.call(p, c, d);
                break e;
              }
              c = m;
              break e;
            case 3:
              m.flags = m.flags & -65537 | 128;
            case 0:
              if (m = v.payload, d = typeof m == "function" ? m.call(p, c, d) : m, d == null)
                break e;
              c = Pe({}, c, d);
              break e;
            case 2:
              zn = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, d = i.effects, d === null ? i.effects = [l] : d.push(l));
      } else
        p = { eventTime: p, lane: d, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, f === null ? (u = f = p, s = c) : f = f.next = p, a |= d;
      if (l = l.next, l === null) {
        if (l = i.shared.pending, l === null)
          break;
        d = l, l = d.next, d.next = null, i.lastBaseUpdate = d, i.shared.pending = null;
      }
    } while (!0);
    if (f === null && (s = c), i.baseState = s, i.firstBaseUpdate = u, i.lastBaseUpdate = f, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        a |= i.lane, i = i.next;
      while (i !== t);
    } else
      o === null && (i.shared.lanes = 0);
    Cr |= a, e.lanes = a, e.memoizedState = c;
  }
}
function lp(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null)
    for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function")
          throw Error($(191, i));
        i.call(r);
      }
    }
}
var J0 = new Xg.Component().refs;
function Zu(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Pe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ql = { isMounted: function(e) {
  return (e = e._reactInternals) ? Ir(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = nt(), i = Jn(e), o = xn(r, i);
  o.payload = t, n != null && (o.callback = n), t = Xn(e, o, i), t !== null && (Yt(t, e, i, r), Ra(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = nt(), i = Jn(e), o = xn(r, i);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Xn(e, o, i), t !== null && (Yt(t, e, i, r), Ra(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = nt(), r = Jn(e), i = xn(n, r);
  i.tag = 2, t != null && (i.callback = t), t = Xn(e, i, r), t !== null && (Yt(t, e, r, n), Ra(t, e, r));
} };
function sp(e, t, n, r, i, o, a) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, a) : t.prototype && t.prototype.isPureReactComponent ? !ho(n, r) || !ho(i, o) : !0;
}
function ey(e, t, n) {
  var r = !1, i = rr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Rt(o) : (i = dt(t) ? kr : Ke.current, r = t.contextTypes, o = (r = r != null) ? pi(e, i) : rr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ql, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function up(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ql.enqueueReplaceState(t, t.state, null);
}
function Ju(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = J0, pf(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Rt(o) : (o = dt(t) ? kr : Ke.current, i.context = pi(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Zu(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && ql.enqueueReplaceState(i, i.state, null), ll(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function Di(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1)
          throw Error($(309));
        var r = n.stateNode;
      }
      if (!r)
        throw Error($(147, e));
      var i = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(a) {
        var l = i.refs;
        l === J0 && (l = i.refs = {}), a === null ? delete l[o] : l[o] = a;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string")
      throw Error($(284));
    if (!n._owner)
      throw Error($(290, e));
  }
  return e;
}
function fa(e, t) {
  throw e = Object.prototype.toString.call(t), Error($(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function cp(e) {
  var t = e._init;
  return t(e._payload);
}
function ty(e) {
  function t(y, h) {
    if (e) {
      var g = y.deletions;
      g === null ? (y.deletions = [h], y.flags |= 16) : g.push(h);
    }
  }
  function n(y, h) {
    if (!e)
      return null;
    for (; h !== null; )
      t(y, h), h = h.sibling;
    return null;
  }
  function r(y, h) {
    for (y = /* @__PURE__ */ new Map(); h !== null; )
      h.key !== null ? y.set(h.key, h) : y.set(h.index, h), h = h.sibling;
    return y;
  }
  function i(y, h) {
    return y = er(y, h), y.index = 0, y.sibling = null, y;
  }
  function o(y, h, g) {
    return y.index = g, e ? (g = y.alternate, g !== null ? (g = g.index, g < h ? (y.flags |= 2, h) : g) : (y.flags |= 2, h)) : (y.flags |= 1048576, h);
  }
  function a(y) {
    return e && y.alternate === null && (y.flags |= 2), y;
  }
  function l(y, h, g, x) {
    return h === null || h.tag !== 6 ? (h = Vs(g, y.mode, x), h.return = y, h) : (h = i(h, g), h.return = y, h);
  }
  function s(y, h, g, x) {
    var N = g.type;
    return N === Wr ? f(y, h, g.props.children, x, g.key) : h !== null && (h.elementType === N || typeof N == "object" && N !== null && N.$$typeof === Fn && cp(N) === h.type) ? (x = i(h, g.props), x.ref = Di(y, h, g), x.return = y, x) : (x = ja(g.type, g.key, g.props, null, y.mode, x), x.ref = Di(y, h, g), x.return = y, x);
  }
  function u(y, h, g, x) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== g.containerInfo || h.stateNode.implementation !== g.implementation ? (h = Hs(g, y.mode, x), h.return = y, h) : (h = i(h, g.children || []), h.return = y, h);
  }
  function f(y, h, g, x, N) {
    return h === null || h.tag !== 7 ? (h = br(g, y.mode, x, N), h.return = y, h) : (h = i(h, g), h.return = y, h);
  }
  function c(y, h, g) {
    if (typeof h == "string" && h !== "" || typeof h == "number")
      return h = Vs("" + h, y.mode, g), h.return = y, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ea:
          return g = ja(h.type, h.key, h.props, null, y.mode, g), g.ref = Di(y, null, h), g.return = y, g;
        case Hr:
          return h = Hs(h, y.mode, g), h.return = y, h;
        case Fn:
          var x = h._init;
          return c(y, x(h._payload), g);
      }
      if (Bi(h) || Ti(h))
        return h = br(h, y.mode, g, null), h.return = y, h;
      fa(y, h);
    }
    return null;
  }
  function d(y, h, g, x) {
    var N = h !== null ? h.key : null;
    if (typeof g == "string" && g !== "" || typeof g == "number")
      return N !== null ? null : l(y, h, "" + g, x);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case ea:
          return g.key === N ? s(y, h, g, x) : null;
        case Hr:
          return g.key === N ? u(y, h, g, x) : null;
        case Fn:
          return N = g._init, d(
            y,
            h,
            N(g._payload),
            x
          );
      }
      if (Bi(g) || Ti(g))
        return N !== null ? null : f(y, h, g, x, null);
      fa(y, g);
    }
    return null;
  }
  function p(y, h, g, x, N) {
    if (typeof x == "string" && x !== "" || typeof x == "number")
      return y = y.get(g) || null, l(h, y, "" + x, N);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case ea:
          return y = y.get(x.key === null ? g : x.key) || null, s(h, y, x, N);
        case Hr:
          return y = y.get(x.key === null ? g : x.key) || null, u(h, y, x, N);
        case Fn:
          var k = x._init;
          return p(y, h, g, k(x._payload), N);
      }
      if (Bi(x) || Ti(x))
        return y = y.get(g) || null, f(h, y, x, N, null);
      fa(h, x);
    }
    return null;
  }
  function m(y, h, g, x) {
    for (var N = null, k = null, R = h, j = h = 0, G = null; R !== null && j < g.length; j++) {
      R.index > j ? (G = R, R = null) : G = R.sibling;
      var P = d(y, R, g[j], x);
      if (P === null) {
        R === null && (R = G);
        break;
      }
      e && R && P.alternate === null && t(y, R), h = o(P, h, j), k === null ? N = P : k.sibling = P, k = P, R = G;
    }
    if (j === g.length)
      return n(y, R), ke && cr(y, j), N;
    if (R === null) {
      for (; j < g.length; j++)
        R = c(y, g[j], x), R !== null && (h = o(R, h, j), k === null ? N = R : k.sibling = R, k = R);
      return ke && cr(y, j), N;
    }
    for (R = r(y, R); j < g.length; j++)
      G = p(R, y, j, g[j], x), G !== null && (e && G.alternate !== null && R.delete(G.key === null ? j : G.key), h = o(G, h, j), k === null ? N = G : k.sibling = G, k = G);
    return e && R.forEach(function(H) {
      return t(y, H);
    }), ke && cr(y, j), N;
  }
  function v(y, h, g, x) {
    var N = Ti(g);
    if (typeof N != "function")
      throw Error($(150));
    if (g = N.call(g), g == null)
      throw Error($(151));
    for (var k = N = null, R = h, j = h = 0, G = null, P = g.next(); R !== null && !P.done; j++, P = g.next()) {
      R.index > j ? (G = R, R = null) : G = R.sibling;
      var H = d(y, R, P.value, x);
      if (H === null) {
        R === null && (R = G);
        break;
      }
      e && R && H.alternate === null && t(y, R), h = o(H, h, j), k === null ? N = H : k.sibling = H, k = H, R = G;
    }
    if (P.done)
      return n(
        y,
        R
      ), ke && cr(y, j), N;
    if (R === null) {
      for (; !P.done; j++, P = g.next())
        P = c(y, P.value, x), P !== null && (h = o(P, h, j), k === null ? N = P : k.sibling = P, k = P);
      return ke && cr(y, j), N;
    }
    for (R = r(y, R); !P.done; j++, P = g.next())
      P = p(R, y, j, P.value, x), P !== null && (e && P.alternate !== null && R.delete(P.key === null ? j : P.key), h = o(P, h, j), k === null ? N = P : k.sibling = P, k = P);
    return e && R.forEach(function(F) {
      return t(y, F);
    }), ke && cr(y, j), N;
  }
  function E(y, h, g, x) {
    if (typeof g == "object" && g !== null && g.type === Wr && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case ea:
          e: {
            for (var N = g.key, k = h; k !== null; ) {
              if (k.key === N) {
                if (N = g.type, N === Wr) {
                  if (k.tag === 7) {
                    n(y, k.sibling), h = i(k, g.props.children), h.return = y, y = h;
                    break e;
                  }
                } else if (k.elementType === N || typeof N == "object" && N !== null && N.$$typeof === Fn && cp(N) === k.type) {
                  n(y, k.sibling), h = i(k, g.props), h.ref = Di(y, k, g), h.return = y, y = h;
                  break e;
                }
                n(y, k);
                break;
              } else
                t(y, k);
              k = k.sibling;
            }
            g.type === Wr ? (h = br(g.props.children, y.mode, x, g.key), h.return = y, y = h) : (x = ja(g.type, g.key, g.props, null, y.mode, x), x.ref = Di(y, h, g), x.return = y, y = x);
          }
          return a(y);
        case Hr:
          e: {
            for (k = g.key; h !== null; ) {
              if (h.key === k)
                if (h.tag === 4 && h.stateNode.containerInfo === g.containerInfo && h.stateNode.implementation === g.implementation) {
                  n(y, h.sibling), h = i(h, g.children || []), h.return = y, y = h;
                  break e;
                } else {
                  n(y, h);
                  break;
                }
              else
                t(y, h);
              h = h.sibling;
            }
            h = Hs(g, y.mode, x), h.return = y, y = h;
          }
          return a(y);
        case Fn:
          return k = g._init, E(y, h, k(g._payload), x);
      }
      if (Bi(g))
        return m(y, h, g, x);
      if (Ti(g))
        return v(y, h, g, x);
      fa(y, g);
    }
    return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g, h !== null && h.tag === 6 ? (n(y, h.sibling), h = i(h, g), h.return = y, y = h) : (n(y, h), h = Vs(g, y.mode, x), h.return = y, y = h), a(y)) : n(y, h);
  }
  return E;
}
var mi = ty(!0), ny = ty(!1), zo = {}, cn = or(zo), vo = or(zo), wo = or(zo);
function gr(e) {
  if (e === zo)
    throw Error($(174));
  return e;
}
function hf(e, t) {
  switch (we(wo, t), we(vo, e), we(cn, zo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Au(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Au(t, e);
  }
  xe(cn), we(cn, t);
}
function gi() {
  xe(cn), xe(vo), xe(wo);
}
function ry(e) {
  gr(wo.current);
  var t = gr(cn.current), n = Au(t, e.type);
  t !== n && (we(vo, e), we(cn, n));
}
function mf(e) {
  vo.current === e && (xe(cn), xe(vo));
}
var Ee = or(0);
function sl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!"))
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128)
        return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e)
      break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e)
        return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Fs = [];
function gf() {
  for (var e = 0; e < Fs.length; e++)
    Fs[e]._workInProgressVersionPrimary = null;
  Fs.length = 0;
}
var Da = Tn.ReactCurrentDispatcher, zs = Tn.ReactCurrentBatchConfig, Sr = 0, Ce = null, Re = null, Fe = null, ul = !1, Ji = !1, bo = 0, Sx = 0;
function We() {
  throw Error($(321));
}
function yf(e, t) {
  if (t === null)
    return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Qt(e[n], t[n]))
      return !1;
  return !0;
}
function vf(e, t, n, r, i, o) {
  if (Sr = o, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Da.current = e === null || e.memoizedState === null ? Ox : Tx, e = n(r, i), Ji) {
    o = 0;
    do {
      if (Ji = !1, bo = 0, 25 <= o)
        throw Error($(301));
      o += 1, Fe = Re = null, t.updateQueue = null, Da.current = Ix, e = n(r, i);
    } while (Ji);
  }
  if (Da.current = cl, t = Re !== null && Re.next !== null, Sr = 0, Fe = Re = Ce = null, ul = !1, t)
    throw Error($(300));
  return e;
}
function wf() {
  var e = bo !== 0;
  return bo = 0, e;
}
function Jt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Fe === null ? Ce.memoizedState = Fe = e : Fe = Fe.next = e, Fe;
}
function Dt() {
  if (Re === null) {
    var e = Ce.alternate;
    e = e !== null ? e.memoizedState : null;
  } else
    e = Re.next;
  var t = Fe === null ? Ce.memoizedState : Fe.next;
  if (t !== null)
    Fe = t, Re = e;
  else {
    if (e === null)
      throw Error($(310));
    Re = e, e = { memoizedState: Re.memoizedState, baseState: Re.baseState, baseQueue: Re.baseQueue, queue: Re.queue, next: null }, Fe === null ? Ce.memoizedState = Fe = e : Fe = Fe.next = e;
  }
  return Fe;
}
function xo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function js(e) {
  var t = Dt(), n = t.queue;
  if (n === null)
    throw Error($(311));
  n.lastRenderedReducer = e;
  var r = Re, i = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (i !== null) {
      var a = i.next;
      i.next = o.next, o.next = a;
    }
    r.baseQueue = i = o, n.pending = null;
  }
  if (i !== null) {
    o = i.next, r = r.baseState;
    var l = a = null, s = null, u = o;
    do {
      var f = u.lane;
      if ((Sr & f) === f)
        s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var c = {
          lane: f,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (l = s = c, a = r) : s = s.next = c, Ce.lanes |= f, Cr |= f;
      }
      u = u.next;
    } while (u !== null && u !== o);
    s === null ? a = r : s.next = l, Qt(r, t.memoizedState) || (ct = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      o = i.lane, Ce.lanes |= o, Cr |= o, i = i.next;
    while (i !== e);
  } else
    i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function $s(e) {
  var t = Dt(), n = t.queue;
  if (n === null)
    throw Error($(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, o = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var a = i = i.next;
    do
      o = e(o, a.action), a = a.next;
    while (a !== i);
    Qt(o, t.memoizedState) || (ct = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function iy() {
}
function oy(e, t) {
  var n = Ce, r = Dt(), i = t(), o = !Qt(r.memoizedState, i);
  if (o && (r.memoizedState = i, ct = !0), r = r.queue, bf(sy.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Fe !== null && Fe.memoizedState.tag & 1) {
    if (n.flags |= 2048, ko(9, ly.bind(null, n, r, i, t), void 0, null), ze === null)
      throw Error($(349));
    Sr & 30 || ay(n, t, i);
  }
  return i;
}
function ay(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ly(e, t, n, r) {
  t.value = n, t.getSnapshot = r, uy(t) && cy(e);
}
function sy(e, t, n) {
  return n(function() {
    uy(t) && cy(e);
  });
}
function uy(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Qt(e, n);
  } catch {
    return !0;
  }
}
function cy(e) {
  var t = Pn(e, 1);
  t !== null && Yt(t, e, 1, -1);
}
function fp(e) {
  var t = Jt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: xo, lastRenderedState: e }, t.queue = e, e = e.dispatch = Nx.bind(null, Ce, e), [t.memoizedState, e];
}
function ko(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function fy() {
  return Dt().memoizedState;
}
function _a(e, t, n, r) {
  var i = Jt();
  Ce.flags |= e, i.memoizedState = ko(1 | t, n, void 0, r === void 0 ? null : r);
}
function Gl(e, t, n, r) {
  var i = Dt();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (Re !== null) {
    var a = Re.memoizedState;
    if (o = a.destroy, r !== null && yf(r, a.deps)) {
      i.memoizedState = ko(t, n, o, r);
      return;
    }
  }
  Ce.flags |= e, i.memoizedState = ko(1 | t, n, o, r);
}
function dp(e, t) {
  return _a(8390656, 8, e, t);
}
function bf(e, t) {
  return Gl(2048, 8, e, t);
}
function dy(e, t) {
  return Gl(4, 2, e, t);
}
function py(e, t) {
  return Gl(4, 4, e, t);
}
function hy(e, t) {
  if (typeof t == "function")
    return e = e(), t(e), function() {
      t(null);
    };
  if (t != null)
    return e = e(), t.current = e, function() {
      t.current = null;
    };
}
function my(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Gl(4, 4, hy.bind(null, t, e), n);
}
function xf() {
}
function gy(e, t) {
  var n = Dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && yf(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function yy(e, t) {
  var n = Dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && yf(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function vy(e, t, n) {
  return Sr & 21 ? (Qt(n, t) || (n = x0(), Ce.lanes |= n, Cr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, ct = !0), e.memoizedState = n);
}
function Cx(e, t) {
  var n = pe;
  pe = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = zs.transition;
  zs.transition = {};
  try {
    e(!1), t();
  } finally {
    pe = n, zs.transition = r;
  }
}
function wy() {
  return Dt().memoizedState;
}
function Px(e, t, n) {
  var r = Jn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, by(e))
    xy(t, n);
  else if (n = X0(e, t, n, r), n !== null) {
    var i = nt();
    Yt(n, e, r, i), ky(n, t, r);
  }
}
function Nx(e, t, n) {
  var r = Jn(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (by(e))
    xy(t, i);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
      try {
        var a = t.lastRenderedState, l = o(a, n);
        if (i.hasEagerState = !0, i.eagerState = l, Qt(l, a)) {
          var s = t.interleaved;
          s === null ? (i.next = i, df(t)) : (i.next = s.next, s.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
    n = X0(e, t, i, r), n !== null && (i = nt(), Yt(n, e, r, i), ky(n, t, r));
  }
}
function by(e) {
  var t = e.alternate;
  return e === Ce || t !== null && t === Ce;
}
function xy(e, t) {
  Ji = ul = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function ky(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Xc(e, n);
  }
}
var cl = { readContext: Rt, useCallback: We, useContext: We, useEffect: We, useImperativeHandle: We, useInsertionEffect: We, useLayoutEffect: We, useMemo: We, useReducer: We, useRef: We, useState: We, useDebugValue: We, useDeferredValue: We, useTransition: We, useMutableSource: We, useSyncExternalStore: We, useId: We, unstable_isNewReconciler: !1 }, Ox = { readContext: Rt, useCallback: function(e, t) {
  return Jt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Rt, useEffect: dp, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, _a(
    4194308,
    4,
    hy.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return _a(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return _a(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Jt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Jt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Px.bind(null, Ce, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Jt();
  return e = { current: e }, t.memoizedState = e;
}, useState: fp, useDebugValue: xf, useDeferredValue: function(e) {
  return Jt().memoizedState = e;
}, useTransition: function() {
  var e = fp(!1), t = e[0];
  return e = Cx.bind(null, e[1]), Jt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Ce, i = Jt();
  if (ke) {
    if (n === void 0)
      throw Error($(407));
    n = n();
  } else {
    if (n = t(), ze === null)
      throw Error($(349));
    Sr & 30 || ay(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, dp(sy.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, ko(9, ly.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = Jt(), t = ze.identifierPrefix;
  if (ke) {
    var n = wn, r = vn;
    n = (r & ~(1 << 32 - Gt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = bo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else
    n = Sx++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Tx = {
  readContext: Rt,
  useCallback: gy,
  useContext: Rt,
  useEffect: bf,
  useImperativeHandle: my,
  useInsertionEffect: dy,
  useLayoutEffect: py,
  useMemo: yy,
  useReducer: js,
  useRef: fy,
  useState: function() {
    return js(xo);
  },
  useDebugValue: xf,
  useDeferredValue: function(e) {
    var t = Dt();
    return vy(t, Re.memoizedState, e);
  },
  useTransition: function() {
    var e = js(xo)[0], t = Dt().memoizedState;
    return [e, t];
  },
  useMutableSource: iy,
  useSyncExternalStore: oy,
  useId: wy,
  unstable_isNewReconciler: !1
}, Ix = { readContext: Rt, useCallback: gy, useContext: Rt, useEffect: bf, useImperativeHandle: my, useInsertionEffect: dy, useLayoutEffect: py, useMemo: yy, useReducer: $s, useRef: fy, useState: function() {
  return $s(xo);
}, useDebugValue: xf, useDeferredValue: function(e) {
  var t = Dt();
  return Re === null ? t.memoizedState = e : vy(t, Re.memoizedState, e);
}, useTransition: function() {
  var e = $s(xo)[0], t = Dt().memoizedState;
  return [e, t];
}, useMutableSource: iy, useSyncExternalStore: oy, useId: wy, unstable_isNewReconciler: !1 };
function yi(e, t) {
  try {
    var n = "", r = t;
    do
      n += ib(r), r = r.return;
    while (r);
    var i = n;
  } catch (o) {
    i = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Us(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ec(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Ax = typeof WeakMap == "function" ? WeakMap : Map;
function Ey(e, t, n) {
  n = xn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    dl || (dl = !0, cc = r), ec(e, t);
  }, n;
}
function Sy(e, t, n) {
  n = xn(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      ec(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    ec(e, t), typeof r != "function" && (Zn === null ? Zn = /* @__PURE__ */ new Set([this]) : Zn.add(this));
    var a = t.stack;
    this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
  }), n;
}
function pp(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ax();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else
    i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = Wx.bind(null, e, t, n), t.then(e, e));
}
function hp(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t)
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function mp(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = xn(-1, 1), t.tag = 2, Xn(n, t, 1))), n.lanes |= 1), e);
}
var Lx = Tn.ReactCurrentOwner, ct = !1;
function Je(e, t, n, r) {
  t.child = e === null ? ny(t, null, n, r) : mi(t, e.child, n, r);
}
function gp(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return li(t, i), r = vf(e, t, n, r, o, i), n = wf(), e !== null && !ct ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Nn(e, t, i)) : (ke && n && af(t), t.flags |= 1, Je(e, t, r, i), t.child);
}
function yp(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Tf(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Cy(e, t, o, r, i)) : (e = ja(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var a = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : ho, n(a, r) && e.ref === t.ref)
      return Nn(e, t, i);
  }
  return t.flags |= 1, e = er(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Cy(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (ho(o, r) && e.ref === t.ref)
      if (ct = !1, t.pendingProps = r = o, (e.lanes & i) !== 0)
        e.flags & 131072 && (ct = !0);
      else
        return t.lanes = e.lanes, Nn(e, t, i);
  }
  return tc(e, t, n, r, i);
}
function Py(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, we(ti, gt), gt |= n;
    else {
      if (!(n & 1073741824))
        return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, we(ti, gt), gt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, we(ti, gt), gt |= r;
    }
  else
    o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, we(ti, gt), gt |= r;
  return Je(e, t, i, n), t.child;
}
function Ny(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function tc(e, t, n, r, i) {
  var o = dt(n) ? kr : Ke.current;
  return o = pi(t, o), li(t, i), n = vf(e, t, n, r, o, i), r = wf(), e !== null && !ct ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Nn(e, t, i)) : (ke && r && af(t), t.flags |= 1, Je(e, t, n, i), t.child);
}
function vp(e, t, n, r, i) {
  if (dt(n)) {
    var o = !0;
    nl(t);
  } else
    o = !1;
  if (li(t, i), t.stateNode === null)
    Ma(e, t), ey(t, n, r), Ju(t, n, r, i), r = !0;
  else if (e === null) {
    var a = t.stateNode, l = t.memoizedProps;
    a.props = l;
    var s = a.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = Rt(u) : (u = dt(n) ? kr : Ke.current, u = pi(t, u));
    var f = n.getDerivedStateFromProps, c = typeof f == "function" || typeof a.getSnapshotBeforeUpdate == "function";
    c || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (l !== r || s !== u) && up(t, a, r, u), zn = !1;
    var d = t.memoizedState;
    a.state = d, ll(t, r, a, i), s = t.memoizedState, l !== r || d !== s || ft.current || zn ? (typeof f == "function" && (Zu(t, n, f, r), s = t.memoizedState), (l = zn || sp(t, n, l, r, d, s, u)) ? (c || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), a.props = r, a.state = s, a.context = u, r = l) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    a = t.stateNode, Z0(e, t), l = t.memoizedProps, u = t.type === t.elementType ? l : $t(t.type, l), a.props = u, c = t.pendingProps, d = a.context, s = n.contextType, typeof s == "object" && s !== null ? s = Rt(s) : (s = dt(n) ? kr : Ke.current, s = pi(t, s));
    var p = n.getDerivedStateFromProps;
    (f = typeof p == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (l !== c || d !== s) && up(t, a, r, s), zn = !1, d = t.memoizedState, a.state = d, ll(t, r, a, i);
    var m = t.memoizedState;
    l !== c || d !== m || ft.current || zn ? (typeof p == "function" && (Zu(t, n, p, r), m = t.memoizedState), (u = zn || sp(t, n, u, r, d, m, s) || !1) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, s), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, s)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = s, r = u) : (typeof a.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return nc(e, t, n, r, o, i);
}
function nc(e, t, n, r, i, o) {
  Ny(e, t);
  var a = (t.flags & 128) !== 0;
  if (!r && !a)
    return i && rp(t, n, !1), Nn(e, t, o);
  r = t.stateNode, Lx.current = t;
  var l = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && a ? (t.child = mi(t, e.child, null, o), t.child = mi(t, null, l, o)) : Je(e, t, l, o), t.memoizedState = r.state, i && rp(t, n, !0), t.child;
}
function Oy(e) {
  var t = e.stateNode;
  t.pendingContext ? np(e, t.pendingContext, t.pendingContext !== t.context) : t.context && np(e, t.context, !1), hf(e, t.containerInfo);
}
function wp(e, t, n, r, i) {
  return hi(), sf(i), t.flags |= 256, Je(e, t, n, r), t.child;
}
var rc = { dehydrated: null, treeContext: null, retryLane: 0 };
function ic(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ty(e, t, n) {
  var r = t.pendingProps, i = Ee.current, o = !1, a = (t.flags & 128) !== 0, l;
  if ((l = a) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), we(Ee, i & 1), e === null)
    return Qu(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (a = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, a = { mode: "hidden", children: a }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = a) : o = Ql(a, r, 0, null), e = br(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ic(n), t.memoizedState = rc, e) : kf(t, a));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null))
    return Rx(e, t, a, r, l, i, n);
  if (o) {
    o = r.fallback, a = t.mode, i = e.child, l = i.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(a & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = er(i, s), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? o = er(l, o) : (o = br(o, a, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, a = e.child.memoizedState, a = a === null ? ic(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, o.memoizedState = a, o.childLanes = e.childLanes & ~n, t.memoizedState = rc, r;
  }
  return o = e.child, e = o.sibling, r = er(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function kf(e, t) {
  return t = Ql({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function da(e, t, n, r) {
  return r !== null && sf(r), mi(t, e.child, null, n), e = kf(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Rx(e, t, n, r, i, o, a) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Us(Error($(422))), da(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = Ql({ mode: "visible", children: r.children }, i, 0, null), o = br(o, i, a, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && mi(t, e.child, null, a), t.child.memoizedState = ic(a), t.memoizedState = rc, o);
  if (!(t.mode & 1))
    return da(e, t, a, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r)
      var l = r.dgst;
    return r = l, o = Error($(419)), r = Us(o, r, void 0), da(e, t, a, r);
  }
  if (l = (a & e.childLanes) !== 0, ct || l) {
    if (r = ze, r !== null) {
      switch (a & -a) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = i & (r.suspendedLanes | a) ? 0 : i, i !== 0 && i !== o.retryLane && (o.retryLane = i, Pn(e, i), Yt(r, e, i, -1));
    }
    return Of(), r = Us(Error($(421))), da(e, t, a, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = qx.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, vt = Qn(i.nextSibling), bt = t, ke = !0, Vt = null, e !== null && (Nt[Ot++] = vn, Nt[Ot++] = wn, Nt[Ot++] = Er, vn = e.id, wn = e.overflow, Er = t), t = kf(t, r.children), t.flags |= 4096, t);
}
function bp(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Xu(e.return, t, n);
}
function Bs(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
}
function Iy(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, o = r.tail;
  if (Je(e, t, r.children, n), r = Ee.current, r & 2)
    r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128)
      e:
        for (e = t.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && bp(e, n, t);
          else if (e.tag === 19)
            bp(e, n, t);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === t)
            break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t)
              break e;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
    r &= 1;
  }
  if (we(Ee, r), !(t.mode & 1))
    t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          e = n.alternate, e !== null && sl(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Bs(t, !1, i, n, o);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && sl(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Bs(t, !0, n, null, o);
        break;
      case "together":
        Bs(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Ma(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Nn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Cr |= t.lanes, !(n & t.childLanes))
    return null;
  if (e !== null && t.child !== e.child)
    throw Error($(153));
  if (t.child !== null) {
    for (e = t.child, n = er(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
      e = e.sibling, n = n.sibling = er(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Dx(e, t, n) {
  switch (t.tag) {
    case 3:
      Oy(t), hi();
      break;
    case 5:
      ry(t);
      break;
    case 1:
      dt(t.type) && nl(t);
      break;
    case 4:
      hf(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      we(ol, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (we(Ee, Ee.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Ty(e, t, n) : (we(Ee, Ee.current & 1), e = Nn(e, t, n), e !== null ? e.sibling : null);
      we(Ee, Ee.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r)
          return Iy(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), we(Ee, Ee.current), r)
        break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Py(e, t, n);
  }
  return Nn(e, t, n);
}
var Ay, oc, Ly, Ry;
Ay = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6)
      e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t)
      break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t)
        return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
oc = function() {
};
Ly = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, gr(cn.current);
    var o = null;
    switch (n) {
      case "input":
        i = Nu(e, i), r = Nu(e, r), o = [];
        break;
      case "select":
        i = Pe({}, i, { value: void 0 }), r = Pe({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        i = Iu(e, i), r = Iu(e, r), o = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = el);
    }
    Lu(n, r);
    var a;
    n = null;
    for (u in i)
      if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
        if (u === "style") {
          var l = i[u];
          for (a in l)
            l.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
        } else
          u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (ao.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var s = r[u];
      if (l = i != null ? i[u] : void 0, r.hasOwnProperty(u) && s !== l && (s != null || l != null))
        if (u === "style")
          if (l) {
            for (a in l)
              !l.hasOwnProperty(a) || s && s.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
            for (a in s)
              s.hasOwnProperty(a) && l[a] !== s[a] && (n || (n = {}), n[a] = s[a]);
          } else
            n || (o || (o = []), o.push(
              u,
              n
            )), n = s;
        else
          u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, l = l ? l.__html : void 0, s != null && l !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (ao.hasOwnProperty(u) ? (s != null && u === "onScroll" && be("scroll", e), o || l === s || (o = [])) : (o = o || []).push(u, s));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Ry = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function _i(e, t) {
  if (!ke)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
}
function qe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t)
    for (var i = e.child; i !== null; )
      n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else
    for (i = e.child; i !== null; )
      n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function _x(e, t, n) {
  var r = t.pendingProps;
  switch (lf(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return qe(t), null;
    case 1:
      return dt(t.type) && tl(), qe(t), null;
    case 3:
      return r = t.stateNode, gi(), xe(ft), xe(Ke), gf(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ca(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Vt !== null && (pc(Vt), Vt = null))), oc(e, t), qe(t), null;
    case 5:
      mf(t);
      var i = gr(wo.current);
      if (n = t.type, e !== null && t.stateNode != null)
        Ly(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null)
            throw Error($(166));
          return qe(t), null;
        }
        if (e = gr(cn.current), ca(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[rn] = t, r[yo] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              be("cancel", r), be("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              be("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Hi.length; i++)
                be(Hi[i], r);
              break;
            case "source":
              be("error", r);
              break;
            case "img":
            case "image":
            case "link":
              be(
                "error",
                r
              ), be("load", r);
              break;
            case "details":
              be("toggle", r);
              break;
            case "input":
              Td(r, o), be("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, be("invalid", r);
              break;
            case "textarea":
              Ad(r, o), be("invalid", r);
          }
          Lu(n, o), i = null;
          for (var a in o)
            if (o.hasOwnProperty(a)) {
              var l = o[a];
              a === "children" ? typeof l == "string" ? r.textContent !== l && (o.suppressHydrationWarning !== !0 && ua(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (o.suppressHydrationWarning !== !0 && ua(
                r.textContent,
                l,
                e
              ), i = ["children", "" + l]) : ao.hasOwnProperty(a) && l != null && a === "onScroll" && be("scroll", r);
            }
          switch (n) {
            case "input":
              ta(r), Id(r, o, !0);
              break;
            case "textarea":
              ta(r), Ld(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = el);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          a = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = a0(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[rn] = t, e[yo] = r, Ay(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (a = Ru(n, r), n) {
              case "dialog":
                be("cancel", e), be("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                be("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < Hi.length; i++)
                  be(Hi[i], e);
                i = r;
                break;
              case "source":
                be("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                be(
                  "error",
                  e
                ), be("load", e), i = r;
                break;
              case "details":
                be("toggle", e), i = r;
                break;
              case "input":
                Td(e, r), i = Nu(e, r), be("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = Pe({}, r, { value: void 0 }), be("invalid", e);
                break;
              case "textarea":
                Ad(e, r), i = Iu(e, r), be("invalid", e);
                break;
              default:
                i = r;
            }
            Lu(n, i), l = i;
            for (o in l)
              if (l.hasOwnProperty(o)) {
                var s = l[o];
                o === "style" ? u0(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && l0(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && lo(e, s) : typeof s == "number" && lo(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (ao.hasOwnProperty(o) ? s != null && o === "onScroll" && be("scroll", e) : s != null && Wc(e, o, s, a));
              }
            switch (n) {
              case "input":
                ta(e), Id(e, r, !1);
                break;
              case "textarea":
                ta(e), Ld(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + nr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? ri(e, !!r.multiple, o, !1) : r.defaultValue != null && ri(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = el);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return qe(t), null;
    case 6:
      if (e && t.stateNode != null)
        Ry(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null)
          throw Error($(166));
        if (n = gr(wo.current), gr(cn.current), ca(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[rn] = t, (o = r.nodeValue !== n) && (e = bt, e !== null))
            switch (e.tag) {
              case 3:
                ua(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && ua(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          o && (t.flags |= 4);
        } else
          r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[rn] = t, t.stateNode = r;
      }
      return qe(t), null;
    case 13:
      if (xe(Ee), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (ke && vt !== null && t.mode & 1 && !(t.flags & 128))
          Q0(), hi(), t.flags |= 98560, o = !1;
        else if (o = ca(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o)
              throw Error($(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o)
              throw Error($(317));
            o[rn] = t;
          } else
            hi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          qe(t), o = !1;
        } else
          Vt !== null && (pc(Vt), Vt = null), o = !0;
        if (!o)
          return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Ee.current & 1 ? _e === 0 && (_e = 3) : Of())), t.updateQueue !== null && (t.flags |= 4), qe(t), null);
    case 4:
      return gi(), oc(e, t), e === null && mo(t.stateNode.containerInfo), qe(t), null;
    case 10:
      return ff(t.type._context), qe(t), null;
    case 17:
      return dt(t.type) && tl(), qe(t), null;
    case 19:
      if (xe(Ee), o = t.memoizedState, o === null)
        return qe(t), null;
      if (r = (t.flags & 128) !== 0, a = o.rendering, a === null)
        if (r)
          _i(o, !1);
        else {
          if (_e !== 0 || e !== null && e.flags & 128)
            for (e = t.child; e !== null; ) {
              if (a = sl(e), a !== null) {
                for (t.flags |= 128, _i(o, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; )
                  o = n, e = r, o.flags &= 14680066, a = o.alternate, a === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = a.childLanes, o.lanes = a.lanes, o.child = a.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = a.memoizedProps, o.memoizedState = a.memoizedState, o.updateQueue = a.updateQueue, o.type = a.type, e = a.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
                return we(Ee, Ee.current & 1 | 2), t.child;
              }
              e = e.sibling;
            }
          o.tail !== null && Ie() > vi && (t.flags |= 128, r = !0, _i(o, !1), t.lanes = 4194304);
        }
      else {
        if (!r)
          if (e = sl(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), _i(o, !0), o.tail === null && o.tailMode === "hidden" && !a.alternate && !ke)
              return qe(t), null;
          } else
            2 * Ie() - o.renderingStartTime > vi && n !== 1073741824 && (t.flags |= 128, r = !0, _i(o, !1), t.lanes = 4194304);
        o.isBackwards ? (a.sibling = t.child, t.child = a) : (n = o.last, n !== null ? n.sibling = a : t.child = a, o.last = a);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ie(), t.sibling = null, n = Ee.current, we(Ee, r ? n & 1 | 2 : n & 1), t) : (qe(t), null);
    case 22:
    case 23:
      return Nf(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? gt & 1073741824 && (qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : qe(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error($(156, t.tag));
}
function Mx(e, t) {
  switch (lf(t), t.tag) {
    case 1:
      return dt(t.type) && tl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return gi(), xe(ft), xe(Ke), gf(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return mf(t), null;
    case 13:
      if (xe(Ee), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null)
          throw Error($(340));
        hi();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return xe(Ee), null;
    case 4:
      return gi(), null;
    case 10:
      return ff(t.type._context), null;
    case 22:
    case 23:
      return Nf(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var pa = !1, Ge = !1, Fx = typeof WeakSet == "function" ? WeakSet : Set, X = null;
function ei(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        Ne(e, t, r);
      }
    else
      n.current = null;
}
function ac(e, t, n) {
  try {
    n();
  } catch (r) {
    Ne(e, t, r);
  }
}
var xp = !1;
function zx(e, t) {
  if (Vu = Xa, e = F0(), of(e)) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var a = 0, l = -1, s = -1, u = 0, f = 0, c = e, d = null;
          t:
            for (; ; ) {
              for (var p; c !== n || i !== 0 && c.nodeType !== 3 || (l = a + i), c !== o || r !== 0 && c.nodeType !== 3 || (s = a + r), c.nodeType === 3 && (a += c.nodeValue.length), (p = c.firstChild) !== null; )
                d = c, c = p;
              for (; ; ) {
                if (c === e)
                  break t;
                if (d === n && ++u === i && (l = a), d === o && ++f === r && (s = a), (p = c.nextSibling) !== null)
                  break;
                c = d, d = c.parentNode;
              }
              c = p;
            }
          n = l === -1 || s === -1 ? null : { start: l, end: s };
        } else
          n = null;
      }
    n = n || { start: 0, end: 0 };
  } else
    n = null;
  for (Hu = { focusedElem: e, selectionRange: n }, Xa = !1, X = t; X !== null; )
    if (t = X, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
      e.return = t, X = e;
    else
      for (; X !== null; ) {
        t = X;
        try {
          var m = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (m !== null) {
                  var v = m.memoizedProps, E = m.memoizedState, y = t.stateNode, h = y.getSnapshotBeforeUpdate(t.elementType === t.type ? v : $t(t.type, v), E);
                  y.__reactInternalSnapshotBeforeUpdate = h;
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error($(163));
            }
        } catch (x) {
          Ne(t, t.return, x);
        }
        if (e = t.sibling, e !== null) {
          e.return = t.return, X = e;
          break;
        }
        X = t.return;
      }
  return m = xp, xp = !1, m;
}
function eo(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        i.destroy = void 0, o !== void 0 && ac(t, n, o);
      }
      i = i.next;
    } while (i !== r);
  }
}
function Yl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function lc(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Dy(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Dy(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[rn], delete t[yo], delete t[Gu], delete t[bx], delete t[xx])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function _y(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function kp(e) {
  e:
    for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || _y(e.return))
          return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4)
          continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2))
        return e.stateNode;
    }
}
function sc(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = el));
  else if (r !== 4 && (e = e.child, e !== null))
    for (sc(e, t, n), e = e.sibling; e !== null; )
      sc(e, t, n), e = e.sibling;
}
function uc(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null))
    for (uc(e, t, n), e = e.sibling; e !== null; )
      uc(e, t, n), e = e.sibling;
}
var $e = null, Bt = !1;
function Rn(e, t, n) {
  for (n = n.child; n !== null; )
    My(e, t, n), n = n.sibling;
}
function My(e, t, n) {
  if (un && typeof un.onCommitFiberUnmount == "function")
    try {
      un.onCommitFiberUnmount($l, n);
    } catch {
    }
  switch (n.tag) {
    case 5:
      Ge || ei(n, t);
    case 6:
      var r = $e, i = Bt;
      $e = null, Rn(e, t, n), $e = r, Bt = i, $e !== null && (Bt ? (e = $e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : $e.removeChild(n.stateNode));
      break;
    case 18:
      $e !== null && (Bt ? (e = $e, n = n.stateNode, e.nodeType === 8 ? _s(e.parentNode, n) : e.nodeType === 1 && _s(e, n), fo(e)) : _s($e, n.stateNode));
      break;
    case 4:
      r = $e, i = Bt, $e = n.stateNode.containerInfo, Bt = !0, Rn(e, t, n), $e = r, Bt = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ge && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var o = i, a = o.destroy;
          o = o.tag, a !== void 0 && (o & 2 || o & 4) && ac(n, t, a), i = i.next;
        } while (i !== r);
      }
      Rn(e, t, n);
      break;
    case 1:
      if (!Ge && (ei(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function"))
        try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (l) {
          Ne(n, t, l);
        }
      Rn(e, t, n);
      break;
    case 21:
      Rn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Ge = (r = Ge) || n.memoizedState !== null, Rn(e, t, n), Ge = r) : Rn(e, t, n);
      break;
    default:
      Rn(e, t, n);
  }
}
function Ep(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Fx()), t.forEach(function(r) {
      var i = Gx.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function jt(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var o = e, a = t, l = a;
        e:
          for (; l !== null; ) {
            switch (l.tag) {
              case 5:
                $e = l.stateNode, Bt = !1;
                break e;
              case 3:
                $e = l.stateNode.containerInfo, Bt = !0;
                break e;
              case 4:
                $e = l.stateNode.containerInfo, Bt = !0;
                break e;
            }
            l = l.return;
          }
        if ($e === null)
          throw Error($(160));
        My(o, a, i), $e = null, Bt = !1;
        var s = i.alternate;
        s !== null && (s.return = null), i.return = null;
      } catch (u) {
        Ne(i, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; )
      Fy(t, e), t = t.sibling;
}
function Fy(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (jt(t, e), Zt(e), r & 4) {
        try {
          eo(3, e, e.return), Yl(3, e);
        } catch (v) {
          Ne(e, e.return, v);
        }
        try {
          eo(5, e, e.return);
        } catch (v) {
          Ne(e, e.return, v);
        }
      }
      break;
    case 1:
      jt(t, e), Zt(e), r & 512 && n !== null && ei(n, n.return);
      break;
    case 5:
      if (jt(t, e), Zt(e), r & 512 && n !== null && ei(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          lo(i, "");
        } catch (v) {
          Ne(e, e.return, v);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, a = n !== null ? n.memoizedProps : o, l = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null)
          try {
            l === "input" && o.type === "radio" && o.name != null && i0(i, o), Ru(l, a);
            var u = Ru(l, o);
            for (a = 0; a < s.length; a += 2) {
              var f = s[a], c = s[a + 1];
              f === "style" ? u0(i, c) : f === "dangerouslySetInnerHTML" ? l0(i, c) : f === "children" ? lo(i, c) : Wc(i, f, c, u);
            }
            switch (l) {
              case "input":
                Ou(i, o);
                break;
              case "textarea":
                o0(i, o);
                break;
              case "select":
                var d = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!o.multiple;
                var p = o.value;
                p != null ? ri(i, !!o.multiple, p, !1) : d !== !!o.multiple && (o.defaultValue != null ? ri(
                  i,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : ri(i, !!o.multiple, o.multiple ? [] : "", !1));
            }
            i[yo] = o;
          } catch (v) {
            Ne(e, e.return, v);
          }
      }
      break;
    case 6:
      if (jt(t, e), Zt(e), r & 4) {
        if (e.stateNode === null)
          throw Error($(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (v) {
          Ne(e, e.return, v);
        }
      }
      break;
    case 3:
      if (jt(t, e), Zt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        try {
          fo(t.containerInfo);
        } catch (v) {
          Ne(e, e.return, v);
        }
      break;
    case 4:
      jt(t, e), Zt(e);
      break;
    case 13:
      jt(t, e), Zt(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Cf = Ie())), r & 4 && Ep(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ge = (u = Ge) || f, jt(t, e), Ge = u) : jt(t, e), Zt(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !f && e.mode & 1)
          for (X = e, f = e.child; f !== null; ) {
            for (c = X = f; X !== null; ) {
              switch (d = X, p = d.child, d.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  eo(4, d, d.return);
                  break;
                case 1:
                  ei(d, d.return);
                  var m = d.stateNode;
                  if (typeof m.componentWillUnmount == "function") {
                    r = d, n = d.return;
                    try {
                      t = r, m.props = t.memoizedProps, m.state = t.memoizedState, m.componentWillUnmount();
                    } catch (v) {
                      Ne(r, n, v);
                    }
                  }
                  break;
                case 5:
                  ei(d, d.return);
                  break;
                case 22:
                  if (d.memoizedState !== null) {
                    Cp(c);
                    continue;
                  }
              }
              p !== null ? (p.return = d, X = p) : Cp(c);
            }
            f = f.sibling;
          }
        e:
          for (f = null, c = e; ; ) {
            if (c.tag === 5) {
              if (f === null) {
                f = c;
                try {
                  i = c.stateNode, u ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = c.stateNode, s = c.memoizedProps.style, a = s != null && s.hasOwnProperty("display") ? s.display : null, l.style.display = s0("display", a));
                } catch (v) {
                  Ne(e, e.return, v);
                }
              }
            } else if (c.tag === 6) {
              if (f === null)
                try {
                  c.stateNode.nodeValue = u ? "" : c.memoizedProps;
                } catch (v) {
                  Ne(e, e.return, v);
                }
            } else if ((c.tag !== 22 && c.tag !== 23 || c.memoizedState === null || c === e) && c.child !== null) {
              c.child.return = c, c = c.child;
              continue;
            }
            if (c === e)
              break e;
            for (; c.sibling === null; ) {
              if (c.return === null || c.return === e)
                break e;
              f === c && (f = null), c = c.return;
            }
            f === c && (f = null), c.sibling.return = c.return, c = c.sibling;
          }
      }
      break;
    case 19:
      jt(t, e), Zt(e), r & 4 && Ep(e);
      break;
    case 21:
      break;
    default:
      jt(
        t,
        e
      ), Zt(e);
  }
}
function Zt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (_y(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error($(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (lo(i, ""), r.flags &= -33);
          var o = kp(e);
          uc(e, o, i);
          break;
        case 3:
        case 4:
          var a = r.stateNode.containerInfo, l = kp(e);
          sc(e, l, a);
          break;
        default:
          throw Error($(161));
      }
    } catch (s) {
      Ne(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function jx(e, t, n) {
  X = e, zy(e);
}
function zy(e, t, n) {
  for (var r = (e.mode & 1) !== 0; X !== null; ) {
    var i = X, o = i.child;
    if (i.tag === 22 && r) {
      var a = i.memoizedState !== null || pa;
      if (!a) {
        var l = i.alternate, s = l !== null && l.memoizedState !== null || Ge;
        l = pa;
        var u = Ge;
        if (pa = a, (Ge = s) && !u)
          for (X = i; X !== null; )
            a = X, s = a.child, a.tag === 22 && a.memoizedState !== null ? Pp(i) : s !== null ? (s.return = a, X = s) : Pp(i);
        for (; o !== null; )
          X = o, zy(o), o = o.sibling;
        X = i, pa = l, Ge = u;
      }
      Sp(e);
    } else
      i.subtreeFlags & 8772 && o !== null ? (o.return = i, X = o) : Sp(e);
  }
}
function Sp(e) {
  for (; X !== null; ) {
    var t = X;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ge || Yl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ge)
                if (n === null)
                  r.componentDidMount();
                else {
                  var i = t.elementType === t.type ? n.memoizedProps : $t(t.type, n.memoizedProps);
                  r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              var o = t.updateQueue;
              o !== null && lp(t, o, r);
              break;
            case 3:
              var a = t.updateQueue;
              if (a !== null) {
                if (n = null, t.child !== null)
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                lp(t, a, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var f = u.memoizedState;
                  if (f !== null) {
                    var c = f.dehydrated;
                    c !== null && fo(c);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error($(163));
          }
        Ge || t.flags & 512 && lc(t);
      } catch (d) {
        Ne(t, t.return, d);
      }
    }
    if (t === e) {
      X = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, X = n;
      break;
    }
    X = t.return;
  }
}
function Cp(e) {
  for (; X !== null; ) {
    var t = X;
    if (t === e) {
      X = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, X = n;
      break;
    }
    X = t.return;
  }
}
function Pp(e) {
  for (; X !== null; ) {
    var t = X;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Yl(4, t);
          } catch (s) {
            Ne(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              Ne(t, i, s);
            }
          }
          var o = t.return;
          try {
            lc(t);
          } catch (s) {
            Ne(t, o, s);
          }
          break;
        case 5:
          var a = t.return;
          try {
            lc(t);
          } catch (s) {
            Ne(t, a, s);
          }
      }
    } catch (s) {
      Ne(t, t.return, s);
    }
    if (t === e) {
      X = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, X = l;
      break;
    }
    X = t.return;
  }
}
var $x = Math.ceil, fl = Tn.ReactCurrentDispatcher, Ef = Tn.ReactCurrentOwner, At = Tn.ReactCurrentBatchConfig, ce = 0, ze = null, Le = null, Be = 0, gt = 0, ti = or(0), _e = 0, Eo = null, Cr = 0, Kl = 0, Sf = 0, to = null, ut = null, Cf = 0, vi = 1 / 0, gn = null, dl = !1, cc = null, Zn = null, ha = !1, Vn = null, pl = 0, no = 0, fc = null, Fa = -1, za = 0;
function nt() {
  return ce & 6 ? Ie() : Fa !== -1 ? Fa : Fa = Ie();
}
function Jn(e) {
  return e.mode & 1 ? ce & 2 && Be !== 0 ? Be & -Be : Ex.transition !== null ? (za === 0 && (za = x0()), za) : (e = pe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : O0(e.type)), e) : 1;
}
function Yt(e, t, n, r) {
  if (50 < no)
    throw no = 0, fc = null, Error($(185));
  _o(e, n, r), (!(ce & 2) || e !== ze) && (e === ze && (!(ce & 2) && (Kl |= n), _e === 4 && $n(e, Be)), pt(e, r), n === 1 && ce === 0 && !(t.mode & 1) && (vi = Ie() + 500, Wl && ar()));
}
function pt(e, t) {
  var n = e.callbackNode;
  Eb(e, t);
  var r = Qa(e, e === ze ? Be : 0);
  if (r === 0)
    n !== null && _d(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && _d(n), t === 1)
      e.tag === 0 ? kx(Np.bind(null, e)) : G0(Np.bind(null, e)), vx(function() {
        !(ce & 6) && ar();
      }), n = null;
    else {
      switch (k0(r)) {
        case 1:
          n = Qc;
          break;
        case 4:
          n = w0;
          break;
        case 16:
          n = Ka;
          break;
        case 536870912:
          n = b0;
          break;
        default:
          n = Ka;
      }
      n = qy(n, jy.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function jy(e, t) {
  if (Fa = -1, za = 0, ce & 6)
    throw Error($(327));
  var n = e.callbackNode;
  if (si() && e.callbackNode !== n)
    return null;
  var r = Qa(e, e === ze ? Be : 0);
  if (r === 0)
    return null;
  if (r & 30 || r & e.expiredLanes || t)
    t = hl(e, r);
  else {
    t = r;
    var i = ce;
    ce |= 2;
    var o = Uy();
    (ze !== e || Be !== t) && (gn = null, vi = Ie() + 500, wr(e, t));
    do
      try {
        Vx();
        break;
      } catch (l) {
        $y(e, l);
      }
    while (!0);
    cf(), fl.current = o, ce = i, Le !== null ? t = 0 : (ze = null, Be = 0, t = _e);
  }
  if (t !== 0) {
    if (t === 2 && (i = zu(e), i !== 0 && (r = i, t = dc(e, i))), t === 1)
      throw n = Eo, wr(e, 0), $n(e, r), pt(e, Ie()), n;
    if (t === 6)
      $n(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !Ux(i) && (t = hl(e, r), t === 2 && (o = zu(e), o !== 0 && (r = o, t = dc(e, o))), t === 1))
        throw n = Eo, wr(e, 0), $n(e, r), pt(e, Ie()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error($(345));
        case 2:
          fr(e, ut, gn);
          break;
        case 3:
          if ($n(e, r), (r & 130023424) === r && (t = Cf + 500 - Ie(), 10 < t)) {
            if (Qa(e, 0) !== 0)
              break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              nt(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = qu(fr.bind(null, e, ut, gn), t);
            break;
          }
          fr(e, ut, gn);
          break;
        case 4:
          if ($n(e, r), (r & 4194240) === r)
            break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var a = 31 - Gt(r);
            o = 1 << a, a = t[a], a > i && (i = a), r &= ~o;
          }
          if (r = i, r = Ie() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * $x(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = qu(fr.bind(null, e, ut, gn), r);
            break;
          }
          fr(e, ut, gn);
          break;
        case 5:
          fr(e, ut, gn);
          break;
        default:
          throw Error($(329));
      }
    }
  }
  return pt(e, Ie()), e.callbackNode === n ? jy.bind(null, e) : null;
}
function dc(e, t) {
  var n = to;
  return e.current.memoizedState.isDehydrated && (wr(e, t).flags |= 256), e = hl(e, t), e !== 2 && (t = ut, ut = n, t !== null && pc(t)), e;
}
function pc(e) {
  ut === null ? ut = e : ut.push.apply(ut, e);
}
function Ux(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r], o = i.getSnapshot;
          i = i.value;
          try {
            if (!Qt(o(), i))
              return !1;
          } catch {
            return !1;
          }
        }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null)
      n.return = t, t = n;
    else {
      if (t === e)
        break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e)
          return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function $n(e, t) {
  for (t &= ~Sf, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Gt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Np(e) {
  if (ce & 6)
    throw Error($(327));
  si();
  var t = Qa(e, 0);
  if (!(t & 1))
    return pt(e, Ie()), null;
  var n = hl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = zu(e);
    r !== 0 && (t = r, n = dc(e, r));
  }
  if (n === 1)
    throw n = Eo, wr(e, 0), $n(e, t), pt(e, Ie()), n;
  if (n === 6)
    throw Error($(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, fr(e, ut, gn), pt(e, Ie()), null;
}
function Pf(e, t) {
  var n = ce;
  ce |= 1;
  try {
    return e(t);
  } finally {
    ce = n, ce === 0 && (vi = Ie() + 500, Wl && ar());
  }
}
function Pr(e) {
  Vn !== null && Vn.tag === 0 && !(ce & 6) && si();
  var t = ce;
  ce |= 1;
  var n = At.transition, r = pe;
  try {
    if (At.transition = null, pe = 1, e)
      return e();
  } finally {
    pe = r, At.transition = n, ce = t, !(ce & 6) && ar();
  }
}
function Nf() {
  gt = ti.current, xe(ti);
}
function wr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, yx(n)), Le !== null)
    for (n = Le.return; n !== null; ) {
      var r = n;
      switch (lf(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && tl();
          break;
        case 3:
          gi(), xe(ft), xe(Ke), gf();
          break;
        case 5:
          mf(r);
          break;
        case 4:
          gi();
          break;
        case 13:
          xe(Ee);
          break;
        case 19:
          xe(Ee);
          break;
        case 10:
          ff(r.type._context);
          break;
        case 22:
        case 23:
          Nf();
      }
      n = n.return;
    }
  if (ze = e, Le = e = er(e.current, null), Be = gt = t, _e = 0, Eo = null, Sf = Kl = Cr = 0, ut = to = null, mr !== null) {
    for (t = 0; t < mr.length; t++)
      if (n = mr[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, o = n.pending;
        if (o !== null) {
          var a = o.next;
          o.next = i, r.next = a;
        }
        n.pending = r;
      }
    mr = null;
  }
  return e;
}
function $y(e, t) {
  do {
    var n = Le;
    try {
      if (cf(), Da.current = cl, ul) {
        for (var r = Ce.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        ul = !1;
      }
      if (Sr = 0, Fe = Re = Ce = null, Ji = !1, bo = 0, Ef.current = null, n === null || n.return === null) {
        _e = 1, Eo = t, Le = null;
        break;
      }
      e: {
        var o = e, a = n.return, l = n, s = t;
        if (t = Be, l.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, f = l, c = f.tag;
          if (!(f.mode & 1) && (c === 0 || c === 11 || c === 15)) {
            var d = f.alternate;
            d ? (f.updateQueue = d.updateQueue, f.memoizedState = d.memoizedState, f.lanes = d.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var p = hp(a);
          if (p !== null) {
            p.flags &= -257, mp(p, a, l, o, t), p.mode & 1 && pp(o, u, t), t = p, s = u;
            var m = t.updateQueue;
            if (m === null) {
              var v = /* @__PURE__ */ new Set();
              v.add(s), t.updateQueue = v;
            } else
              m.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              pp(o, u, t), Of();
              break e;
            }
            s = Error($(426));
          }
        } else if (ke && l.mode & 1) {
          var E = hp(a);
          if (E !== null) {
            !(E.flags & 65536) && (E.flags |= 256), mp(E, a, l, o, t), sf(yi(s, l));
            break e;
          }
        }
        o = s = yi(s, l), _e !== 4 && (_e = 2), to === null ? to = [o] : to.push(o), o = a;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var y = Ey(o, s, t);
              ap(o, y);
              break e;
            case 1:
              l = s;
              var h = o.type, g = o.stateNode;
              if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Zn === null || !Zn.has(g)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var x = Sy(o, l, t);
                ap(o, x);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Vy(n);
    } catch (N) {
      t = N, Le === n && n !== null && (Le = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Uy() {
  var e = fl.current;
  return fl.current = cl, e === null ? cl : e;
}
function Of() {
  (_e === 0 || _e === 3 || _e === 2) && (_e = 4), ze === null || !(Cr & 268435455) && !(Kl & 268435455) || $n(ze, Be);
}
function hl(e, t) {
  var n = ce;
  ce |= 2;
  var r = Uy();
  (ze !== e || Be !== t) && (gn = null, wr(e, t));
  do
    try {
      Bx();
      break;
    } catch (i) {
      $y(e, i);
    }
  while (!0);
  if (cf(), ce = n, fl.current = r, Le !== null)
    throw Error($(261));
  return ze = null, Be = 0, _e;
}
function Bx() {
  for (; Le !== null; )
    By(Le);
}
function Vx() {
  for (; Le !== null && !hb(); )
    By(Le);
}
function By(e) {
  var t = Wy(e.alternate, e, gt);
  e.memoizedProps = e.pendingProps, t === null ? Vy(e) : Le = t, Ef.current = null;
}
function Vy(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Mx(n, t), n !== null) {
        n.flags &= 32767, Le = n;
        return;
      }
      if (e !== null)
        e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        _e = 6, Le = null;
        return;
      }
    } else if (n = _x(n, t, gt), n !== null) {
      Le = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Le = t;
      return;
    }
    Le = t = e;
  } while (t !== null);
  _e === 0 && (_e = 5);
}
function fr(e, t, n) {
  var r = pe, i = At.transition;
  try {
    At.transition = null, pe = 1, Hx(e, t, n, r);
  } finally {
    At.transition = i, pe = r;
  }
  return null;
}
function Hx(e, t, n, r) {
  do
    si();
  while (Vn !== null);
  if (ce & 6)
    throw Error($(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null)
    return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current)
    throw Error($(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Sb(e, o), e === ze && (Le = ze = null, Be = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ha || (ha = !0, qy(Ka, function() {
    return si(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = At.transition, At.transition = null;
    var a = pe;
    pe = 1;
    var l = ce;
    ce |= 4, Ef.current = null, zx(e, n), Fy(n, e), cx(Hu), Xa = !!Vu, Hu = Vu = null, e.current = n, jx(n), mb(), ce = l, pe = a, At.transition = o;
  } else
    e.current = n;
  if (ha && (ha = !1, Vn = e, pl = i), o = e.pendingLanes, o === 0 && (Zn = null), vb(n.stateNode), pt(e, Ie()), t !== null)
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (dl)
    throw dl = !1, e = cc, cc = null, e;
  return pl & 1 && e.tag !== 0 && si(), o = e.pendingLanes, o & 1 ? e === fc ? no++ : (no = 0, fc = e) : no = 0, ar(), null;
}
function si() {
  if (Vn !== null) {
    var e = k0(pl), t = At.transition, n = pe;
    try {
      if (At.transition = null, pe = 16 > e ? 16 : e, Vn === null)
        var r = !1;
      else {
        if (e = Vn, Vn = null, pl = 0, ce & 6)
          throw Error($(331));
        var i = ce;
        for (ce |= 4, X = e.current; X !== null; ) {
          var o = X, a = o.child;
          if (X.flags & 16) {
            var l = o.deletions;
            if (l !== null) {
              for (var s = 0; s < l.length; s++) {
                var u = l[s];
                for (X = u; X !== null; ) {
                  var f = X;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      eo(8, f, o);
                  }
                  var c = f.child;
                  if (c !== null)
                    c.return = f, X = c;
                  else
                    for (; X !== null; ) {
                      f = X;
                      var d = f.sibling, p = f.return;
                      if (Dy(f), f === u) {
                        X = null;
                        break;
                      }
                      if (d !== null) {
                        d.return = p, X = d;
                        break;
                      }
                      X = p;
                    }
                }
              }
              var m = o.alternate;
              if (m !== null) {
                var v = m.child;
                if (v !== null) {
                  m.child = null;
                  do {
                    var E = v.sibling;
                    v.sibling = null, v = E;
                  } while (v !== null);
                }
              }
              X = o;
            }
          }
          if (o.subtreeFlags & 2064 && a !== null)
            a.return = o, X = a;
          else
            e:
              for (; X !== null; ) {
                if (o = X, o.flags & 2048)
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      eo(9, o, o.return);
                  }
                var y = o.sibling;
                if (y !== null) {
                  y.return = o.return, X = y;
                  break e;
                }
                X = o.return;
              }
        }
        var h = e.current;
        for (X = h; X !== null; ) {
          a = X;
          var g = a.child;
          if (a.subtreeFlags & 2064 && g !== null)
            g.return = a, X = g;
          else
            e:
              for (a = h; X !== null; ) {
                if (l = X, l.flags & 2048)
                  try {
                    switch (l.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Yl(9, l);
                    }
                  } catch (N) {
                    Ne(l, l.return, N);
                  }
                if (l === a) {
                  X = null;
                  break e;
                }
                var x = l.sibling;
                if (x !== null) {
                  x.return = l.return, X = x;
                  break e;
                }
                X = l.return;
              }
        }
        if (ce = i, ar(), un && typeof un.onPostCommitFiberRoot == "function")
          try {
            un.onPostCommitFiberRoot($l, e);
          } catch {
          }
        r = !0;
      }
      return r;
    } finally {
      pe = n, At.transition = t;
    }
  }
  return !1;
}
function Op(e, t, n) {
  t = yi(n, t), t = Ey(e, t, 1), e = Xn(e, t, 1), t = nt(), e !== null && (_o(e, 1, t), pt(e, t));
}
function Ne(e, t, n) {
  if (e.tag === 3)
    Op(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Op(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Zn === null || !Zn.has(r))) {
          e = yi(n, e), e = Sy(t, e, 1), t = Xn(t, e, 1), e = nt(), t !== null && (_o(t, 1, e), pt(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Wx(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = nt(), e.pingedLanes |= e.suspendedLanes & n, ze === e && (Be & n) === n && (_e === 4 || _e === 3 && (Be & 130023424) === Be && 500 > Ie() - Cf ? wr(e, 0) : Sf |= n), pt(e, t);
}
function Hy(e, t) {
  t === 0 && (e.mode & 1 ? (t = ia, ia <<= 1, !(ia & 130023424) && (ia = 4194304)) : t = 1);
  var n = nt();
  e = Pn(e, t), e !== null && (_o(e, t, n), pt(e, n));
}
function qx(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Hy(e, n);
}
function Gx(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error($(314));
  }
  r !== null && r.delete(t), Hy(e, n);
}
var Wy;
Wy = function(e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || ft.current)
      ct = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128))
        return ct = !1, Dx(e, t, n);
      ct = !!(e.flags & 131072);
    }
  else
    ct = !1, ke && t.flags & 1048576 && Y0(t, il, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Ma(e, t), e = t.pendingProps;
      var i = pi(t, Ke.current);
      li(t, n), i = vf(null, t, r, e, i, n);
      var o = wf();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, dt(r) ? (o = !0, nl(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, pf(t), i.updater = ql, t.stateNode = i, i._reactInternals = t, Ju(t, r, e, n), t = nc(null, t, r, !0, o, n)) : (t.tag = 0, ke && o && af(t), Je(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Ma(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Kx(r), e = $t(r, e), i) {
          case 0:
            t = tc(null, t, r, e, n);
            break e;
          case 1:
            t = vp(null, t, r, e, n);
            break e;
          case 11:
            t = gp(null, t, r, e, n);
            break e;
          case 14:
            t = yp(null, t, r, $t(r.type, e), n);
            break e;
        }
        throw Error($(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : $t(r, i), tc(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : $t(r, i), vp(e, t, r, i, n);
    case 3:
      e: {
        if (Oy(t), e === null)
          throw Error($(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, Z0(e, t), ll(t, r, null, n);
        var a = t.memoizedState;
        if (r = a.element, o.isDehydrated)
          if (o = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            i = yi(Error($(423)), t), t = wp(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = yi(Error($(424)), t), t = wp(e, t, r, n, i);
            break e;
          } else
            for (vt = Qn(t.stateNode.containerInfo.firstChild), bt = t, ke = !0, Vt = null, n = ny(t, null, r, n), t.child = n; n; )
              n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (hi(), r === i) {
            t = Nn(e, t, n);
            break e;
          }
          Je(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return ry(t), e === null && Qu(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, a = i.children, Wu(r, i) ? a = null : o !== null && Wu(r, o) && (t.flags |= 32), Ny(e, t), Je(e, t, a, n), t.child;
    case 6:
      return e === null && Qu(t), null;
    case 13:
      return Ty(e, t, n);
    case 4:
      return hf(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = mi(t, null, r, n) : Je(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : $t(r, i), gp(e, t, r, i, n);
    case 7:
      return Je(e, t, t.pendingProps, n), t.child;
    case 8:
      return Je(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Je(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, a = i.value, we(ol, r._currentValue), r._currentValue = a, o !== null)
          if (Qt(o.value, a)) {
            if (o.children === i.children && !ft.current) {
              t = Nn(e, t, n);
              break e;
            }
          } else
            for (o = t.child, o !== null && (o.return = t); o !== null; ) {
              var l = o.dependencies;
              if (l !== null) {
                a = o.child;
                for (var s = l.firstContext; s !== null; ) {
                  if (s.context === r) {
                    if (o.tag === 1) {
                      s = xn(-1, n & -n), s.tag = 2;
                      var u = o.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var f = u.pending;
                        f === null ? s.next = s : (s.next = f.next, f.next = s), u.pending = s;
                      }
                    }
                    o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Xu(
                      o.return,
                      n,
                      t
                    ), l.lanes |= n;
                    break;
                  }
                  s = s.next;
                }
              } else if (o.tag === 10)
                a = o.type === t.type ? null : o.child;
              else if (o.tag === 18) {
                if (a = o.return, a === null)
                  throw Error($(341));
                a.lanes |= n, l = a.alternate, l !== null && (l.lanes |= n), Xu(a, n, t), a = o.sibling;
              } else
                a = o.child;
              if (a !== null)
                a.return = o;
              else
                for (a = o; a !== null; ) {
                  if (a === t) {
                    a = null;
                    break;
                  }
                  if (o = a.sibling, o !== null) {
                    o.return = a.return, a = o;
                    break;
                  }
                  a = a.return;
                }
              o = a;
            }
        Je(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, li(t, n), i = Rt(i), r = r(i), t.flags |= 1, Je(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = $t(r, t.pendingProps), i = $t(r.type, i), yp(e, t, r, i, n);
    case 15:
      return Cy(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : $t(r, i), Ma(e, t), t.tag = 1, dt(r) ? (e = !0, nl(t)) : e = !1, li(t, n), ey(t, r, i), Ju(t, r, i, n), nc(null, t, r, !0, e, n);
    case 19:
      return Iy(e, t, n);
    case 22:
      return Py(e, t, n);
  }
  throw Error($(156, t.tag));
};
function qy(e, t) {
  return v0(e, t);
}
function Yx(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function It(e, t, n, r) {
  return new Yx(e, t, n, r);
}
function Tf(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Kx(e) {
  if (typeof e == "function")
    return Tf(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Gc)
      return 11;
    if (e === Yc)
      return 14;
  }
  return 2;
}
function er(e, t) {
  var n = e.alternate;
  return n === null ? (n = It(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function ja(e, t, n, r, i, o) {
  var a = 2;
  if (r = e, typeof e == "function")
    Tf(e) && (a = 1);
  else if (typeof e == "string")
    a = 5;
  else
    e:
      switch (e) {
        case Wr:
          return br(n.children, i, o, t);
        case qc:
          a = 8, i |= 8;
          break;
        case Eu:
          return e = It(12, n, t, i | 2), e.elementType = Eu, e.lanes = o, e;
        case Su:
          return e = It(13, n, t, i), e.elementType = Su, e.lanes = o, e;
        case Cu:
          return e = It(19, n, t, i), e.elementType = Cu, e.lanes = o, e;
        case t0:
          return Ql(n, i, o, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Jg:
                a = 10;
                break e;
              case e0:
                a = 9;
                break e;
              case Gc:
                a = 11;
                break e;
              case Yc:
                a = 14;
                break e;
              case Fn:
                a = 16, r = null;
                break e;
            }
          throw Error($(130, e == null ? e : typeof e, ""));
      }
  return t = It(a, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function br(e, t, n, r) {
  return e = It(7, e, r, t), e.lanes = n, e;
}
function Ql(e, t, n, r) {
  return e = It(22, e, r, t), e.elementType = t0, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Vs(e, t, n) {
  return e = It(6, e, null, t), e.lanes = n, e;
}
function Hs(e, t, n) {
  return t = It(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Qx(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ss(0), this.expirationTimes = Ss(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ss(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function If(e, t, n, r, i, o, a, l, s) {
  return e = new Qx(e, t, n, l, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = It(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, pf(o), e;
}
function Xx(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Hr, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Gy(e) {
  if (!e)
    return rr;
  e = e._reactInternals;
  e: {
    if (Ir(e) !== e || e.tag !== 1)
      throw Error($(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (dt(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error($(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (dt(n))
      return q0(e, n, t);
  }
  return t;
}
function Yy(e, t, n, r, i, o, a, l, s) {
  return e = If(n, r, !0, e, i, o, a, l, s), e.context = Gy(null), n = e.current, r = nt(), i = Jn(n), o = xn(r, i), o.callback = t ?? null, Xn(n, o, i), e.current.lanes = i, _o(e, i, r), pt(e, r), e;
}
function Xl(e, t, n, r) {
  var i = t.current, o = nt(), a = Jn(i);
  return n = Gy(n), t.context === null ? t.context = n : t.pendingContext = n, t = xn(o, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Xn(i, t, a), e !== null && (Yt(e, i, a, o), Ra(e, i, a)), a;
}
function ml(e) {
  if (e = e.current, !e.child)
    return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Tp(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Af(e, t) {
  Tp(e, t), (e = e.alternate) && Tp(e, t);
}
function Zx() {
  return null;
}
var Ky = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Lf(e) {
  this._internalRoot = e;
}
Zl.prototype.render = Lf.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null)
    throw Error($(409));
  Xl(e, t, null, null);
};
Zl.prototype.unmount = Lf.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Pr(function() {
      Xl(null, e, null, null);
    }), t[Cn] = null;
  }
};
function Zl(e) {
  this._internalRoot = e;
}
Zl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = C0();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < jn.length && t !== 0 && t < jn[n].priority; n++)
      ;
    jn.splice(n, 0, e), n === 0 && N0(e);
  }
};
function Rf(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Jl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Ip() {
}
function Jx(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = ml(a);
        o.call(u);
      };
    }
    var a = Yy(t, r, e, 0, null, !1, !1, "", Ip);
    return e._reactRootContainer = a, e[Cn] = a.current, mo(e.nodeType === 8 ? e.parentNode : e), Pr(), a;
  }
  for (; i = e.lastChild; )
    e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var u = ml(s);
      l.call(u);
    };
  }
  var s = If(e, 0, !1, null, null, !1, !1, "", Ip);
  return e._reactRootContainer = s, e[Cn] = s.current, mo(e.nodeType === 8 ? e.parentNode : e), Pr(function() {
    Xl(t, s, n, r);
  }), s;
}
function es(e, t, n, r, i) {
  var o = n._reactRootContainer;
  if (o) {
    var a = o;
    if (typeof i == "function") {
      var l = i;
      i = function() {
        var s = ml(a);
        l.call(s);
      };
    }
    Xl(t, a, e, i);
  } else
    a = Jx(n, t, e, i, r);
  return ml(a);
}
E0 = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Vi(t.pendingLanes);
        n !== 0 && (Xc(t, n | 1), pt(t, Ie()), !(ce & 6) && (vi = Ie() + 500, ar()));
      }
      break;
    case 13:
      Pr(function() {
        var r = Pn(e, 1);
        if (r !== null) {
          var i = nt();
          Yt(r, e, 1, i);
        }
      }), Af(e, 1);
  }
};
Zc = function(e) {
  if (e.tag === 13) {
    var t = Pn(e, 134217728);
    if (t !== null) {
      var n = nt();
      Yt(t, e, 134217728, n);
    }
    Af(e, 134217728);
  }
};
S0 = function(e) {
  if (e.tag === 13) {
    var t = Jn(e), n = Pn(e, t);
    if (n !== null) {
      var r = nt();
      Yt(n, e, t, r);
    }
    Af(e, t);
  }
};
C0 = function() {
  return pe;
};
P0 = function(e, t) {
  var n = pe;
  try {
    return pe = e, t();
  } finally {
    pe = n;
  }
};
_u = function(e, t, n) {
  switch (t) {
    case "input":
      if (Ou(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; )
          n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Hl(r);
            if (!i)
              throw Error($(90));
            r0(r), Ou(r, i);
          }
        }
      }
      break;
    case "textarea":
      o0(e, n);
      break;
    case "select":
      t = n.value, t != null && ri(e, !!n.multiple, t, !1);
  }
};
d0 = Pf;
p0 = Pr;
var ek = { usingClientEntryPoint: !1, Events: [Fo, Kr, Hl, c0, f0, Pf] }, Mi = { findFiberByHostInstance: hr, bundleType: 0, version: "18.2.0", rendererPackageName: "react-dom" }, tk = { bundleType: Mi.bundleType, version: Mi.version, rendererPackageName: Mi.rendererPackageName, rendererConfig: Mi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Tn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = g0(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Mi.findFiberByHostInstance || Zx, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.2.0-next-9e3b772b8-20220608" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ma = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ma.isDisabled && ma.supportsFiber)
    try {
      $l = ma.inject(tk), un = ma;
    } catch {
    }
}
St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ek;
St.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Rf(t))
    throw Error($(200));
  return Xx(e, t, null, n);
};
St.createRoot = function(e, t) {
  if (!Rf(e))
    throw Error($(299));
  var n = !1, r = "", i = Ky;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = If(e, 1, !1, null, null, n, !1, r, i), e[Cn] = t.current, mo(e.nodeType === 8 ? e.parentNode : e), new Lf(t);
};
St.findDOMNode = function(e) {
  if (e == null)
    return null;
  if (e.nodeType === 1)
    return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error($(188)) : (e = Object.keys(e).join(","), Error($(268, e)));
  return e = g0(t), e = e === null ? null : e.stateNode, e;
};
St.flushSync = function(e) {
  return Pr(e);
};
St.hydrate = function(e, t, n) {
  if (!Jl(t))
    throw Error($(200));
  return es(null, e, t, !0, n);
};
St.hydrateRoot = function(e, t, n) {
  if (!Rf(e))
    throw Error($(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", a = Ky;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = Yy(t, null, e, 1, n ?? null, i, !1, o, a), e[Cn] = t.current, mo(e), r)
    for (e = 0; e < r.length; e++)
      n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
        n,
        i
      );
  return new Zl(t);
};
St.render = function(e, t, n) {
  if (!Jl(t))
    throw Error($(200));
  return es(null, e, t, !1, n);
};
St.unmountComponentAtNode = function(e) {
  if (!Jl(e))
    throw Error($(40));
  return e._reactRootContainer ? (Pr(function() {
    es(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Cn] = null;
    });
  }), !0) : !1;
};
St.unstable_batchedUpdates = Pf;
St.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Jl(n))
    throw Error($(200));
  if (e == null || e._reactInternals === void 0)
    throw Error($(38));
  return es(e, t, n, !1, r);
};
St.version = "18.2.0-next-9e3b772b8-20220608";
function Qy() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qy);
    } catch (e) {
      console.error(e);
    }
}
Qy(), Yg.exports = St;
var nk = Yg.exports, Xy, Ap = nk;
Xy = Ap.createRoot, Ap.hydrateRoot;
class Lp extends Error {
  constructor(n, r, i) {
    super(i);
    hn(this, "url");
    hn(this, "status");
    hn(this, "statusText");
    hn(this, "body");
    hn(this, "request");
    this.name = "ApiError", this.url = r.url, this.status = r.status, this.statusText = r.statusText, this.body = r.body, this.request = n;
  }
}
class rk extends Error {
  constructor(t) {
    super(t), this.name = "CancelError";
  }
  get isCancelled() {
    return !0;
  }
}
var tn, nn, Ut, Un, vr, Lo, fi;
class ik {
  constructor(t) {
    Ln(this, tn, void 0);
    Ln(this, nn, void 0);
    Ln(this, Ut, void 0);
    Ln(this, Un, void 0);
    Ln(this, vr, void 0);
    Ln(this, Lo, void 0);
    Ln(this, fi, void 0);
    zt(this, tn, !1), zt(this, nn, !1), zt(this, Ut, !1), zt(this, Un, []), zt(this, vr, new Promise((n, r) => {
      zt(this, Lo, n), zt(this, fi, r);
      const i = (l) => {
        var s;
        me(this, tn) || me(this, nn) || me(this, Ut) || (zt(this, tn, !0), (s = me(this, Lo)) == null || s.call(this, l));
      }, o = (l) => {
        var s;
        me(this, tn) || me(this, nn) || me(this, Ut) || (zt(this, nn, !0), (s = me(this, fi)) == null || s.call(this, l));
      }, a = (l) => {
        me(this, tn) || me(this, nn) || me(this, Ut) || me(this, Un).push(l);
      };
      return Object.defineProperty(a, "isResolved", {
        get: () => me(this, tn)
      }), Object.defineProperty(a, "isRejected", {
        get: () => me(this, nn)
      }), Object.defineProperty(a, "isCancelled", {
        get: () => me(this, Ut)
      }), t(i, o, a);
    }));
  }
  get [Symbol.toStringTag]() {
    return "Cancellable Promise";
  }
  then(t, n) {
    return me(this, vr).then(t, n);
  }
  catch(t) {
    return me(this, vr).catch(t);
  }
  finally(t) {
    return me(this, vr).finally(t);
  }
  cancel() {
    var t;
    if (!(me(this, tn) || me(this, nn) || me(this, Ut))) {
      if (zt(this, Ut, !0), me(this, Un).length)
        try {
          for (const n of me(this, Un))
            n();
        } catch (n) {
          console.warn("Cancellation threw an error", n);
          return;
        }
      me(this, Un).length = 0, (t = me(this, fi)) == null || t.call(this, new rk("Request aborted"));
    }
  }
  get isCancelled() {
    return me(this, Ut);
  }
}
tn = new WeakMap(), nn = new WeakMap(), Ut = new WeakMap(), Un = new WeakMap(), vr = new WeakMap(), Lo = new WeakMap(), fi = new WeakMap();
const Se = {
  BASE: "",
  VERSION: "1.0.0",
  WITH_CREDENTIALS: !1,
  CREDENTIALS: "include",
  TOKEN: void 0,
  USERNAME: void 0,
  PASSWORD: void 0,
  HEADERS: void 0,
  ENCODE_PATH: void 0
};
var Rp;
((e) => {
  ((t) => {
    t.DEFAULT = "default", t.VISITING = "visiting", t.MAILING = "mailing", t.BILLING = "billing";
  })(e.type || (e.type = {}));
})(Rp || (Rp = {}));
var Dp;
((e) => {
  ((t) => {
    t.DEFAULT = "default", t.VISITING = "visiting", t.MAILING = "mailing", t.BILLING = "billing";
  })(e.type || (e.type = {}));
})(Dp || (Dp = {}));
var _p;
((e) => {
  ((t) => {
    t.VOORZITTER = "voorzitter", t.VICEVOORZITTER = "vicevoorzitter", t.PRESIDENT = "president", t.VICEPRESIDENT = "vicepresident", t.SECRETARIS = "secretaris", t.PENNINGMEESTER = "penningmeester", t.LID = "lid";
  })(e.type || (e.type = {}));
})(_p || (_p = {}));
var Mp;
((e) => {
  ((t) => {
    t.VOORZITTER = "voorzitter", t.VICEVOORZITTER = "vicevoorzitter", t.PRESIDENT = "president", t.VICEPRESIDENT = "vicepresident", t.SECRETARIS = "secretaris", t.PENNINGMEESTER = "penningmeester", t.LID = "lid";
  })(e.type || (e.type = {}));
})(Mp || (Mp = {}));
var Fp;
((e) => {
  ((t) => {
    t.VOORZITTER = "voorzitter", t.VICEVOORZITTER = "vicevoorzitter", t.PRESIDENT = "president", t.VICEPRESIDENT = "vicepresident", t.SECRETARIS = "secretaris", t.PENNINGMEESTER = "penningmeester", t.LID = "lid";
  })(e.type || (e.type = {}));
})(Fp || (Fp = {}));
var zp;
((e) => {
  ((t) => {
    t.VOORZITTER = "voorzitter", t.VICEVOORZITTER = "vicevoorzitter", t.PRESIDENT = "president", t.VICEPRESIDENT = "vicepresident", t.SECRETARIS = "secretaris", t.PENNINGMEESTER = "penningmeester", t.LID = "lid";
  })(e.type || (e.type = {}));
})(zp || (zp = {}));
var jp;
((e) => {
  ((t) => {
    t.REGIONAL = "regional", t.SPECIALIZED = "specialized", t.YOUNG = "young", t.NONE = "none";
  })(e.type || (e.type = {}));
})(jp || (jp = {}));
var $p;
((e) => {
  ((t) => {
    t.REGIONAL = "regional", t.SPECIALIZED = "specialized", t.YOUNG = "young", t.NONE = "none";
  })(e.type || (e.type = {}));
})($p || ($p = {}));
var Up;
((e) => {
  ((t) => {
    t.REGIONAL = "regional", t.SPECIALIZED = "specialized", t.YOUNG = "young", t.NONE = "none";
  })(e.type || (e.type = {}));
})(Up || (Up = {}));
var Bp;
((e) => {
  ((t) => {
    t.SECONDARY = "secondary", t.TERTIARY = "tertiary";
  })(e.type || (e.type = {}));
})(Bp || (Bp = {}));
var Vp;
((e) => {
  ((t) => {
    t.SECONDARY = "secondary", t.TERTIARY = "tertiary";
  })(e.type || (e.type = {}));
})(Vp || (Vp = {}));
var Hp;
((e) => {
  ((t) => {
    t.WERKNEMER = "werknemer", t.GEPENSIONEERD = "gepensioneerd", t.ZELFSTANDIGE = "zelfstandige", t.OVERIGE = "overige", t.DIRECTEUR_EIGENAAR = "directeur-eigenaar", t.FREELANCER = "freelancer", t.GEDETACHEERDE = "gedetacheerde", t.STAGIAIR = "stagiair";
  })(e.employeeType || (e.employeeType = {}));
})(Hp || (Hp = {}));
var Wp;
((e) => {
  ((t) => {
    t.NON_MEMBER = "non_member", t.MEMBER = "member", t.OTHER = "other";
  })(e.type || (e.type = {}));
})(Wp || (Wp = {}));
var qp;
((e) => {
  ((t) => {
    t.NON_MEMBER = "non_member", t.MEMBER = "member", t.OTHER = "other";
  })(e.type || (e.type = {}));
})(qp || (qp = {}));
var Gp;
((e) => {
  ((t) => {
    t.OPEN = "open", t.BINARY = "binary", t.MULTIPLE = "multiple";
  })(e.type || (e.type = {}));
})(Gp || (Gp = {}));
var Yp;
((e) => {
  ((t) => {
    t.OPEN = "open", t.BINARY = "binary", t.MULTIPLE = "multiple";
  })(e.type || (e.type = {}));
})(Yp || (Yp = {}));
var Kp;
((e) => {
  ((t) => {
    t.PHYSICAL = "physical", t.ONLINE = "online";
  })(e.locationType || (e.locationType = {}));
})(Kp || (Kp = {}));
var Qp;
((e) => {
  ((t) => {
    t.PENDING = "pending", t.ACCEPTED = "accepted", t.CANCELED = "canceled";
  })(e.status || (e.status = {})), ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(Qp || (Qp = {}));
var Xp;
((e) => {
  ((t) => {
    t.PENDING = "pending", t.ACCEPTED = "accepted", t.CANCELED = "canceled";
  })(e.status || (e.status = {})), ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(Xp || (Xp = {}));
var Zp;
((e) => {
  ((t) => {
    t.PENDING = "pending", t.ACCEPTED = "accepted", t.CANCELED = "canceled";
  })(e.status || (e.status = {})), ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(Zp || (Zp = {}));
var Jp;
((e) => {
  ((t) => {
    t.PHYSICAL = "physical", t.ONLINE = "online";
  })(e.locationType || (e.locationType = {}));
})(Jp || (Jp = {}));
var eh;
((e) => {
  ((t) => {
    t.PHYSICAL = "physical", t.ONLINE = "online";
  })(e.locationType || (e.locationType = {}));
})(eh || (eh = {}));
var th;
((e) => {
  ((t) => {
    t.PUBLIC = "public", t.OPEN = "open", t.PROFILE = "profile", t.PRIVATE = "private", t.POST = "post";
  })(e.accessScope || (e.accessScope = {}));
})(th || (th = {}));
var nh;
((e) => {
  ((t) => {
    t.PUBLIC = "public", t.OPEN = "open", t.PROFILE = "profile", t.PRIVATE = "private", t.POST = "post";
  })(e.accessScope || (e.accessScope = {}));
})(nh || (nh = {}));
var rh;
((e) => {
  ((t) => {
    t.ACTIEF = "actief", t.INACTIEF = "inactief", t.NIEUW = "nieuw", t.RELATIE = "relatie", t.WEB_RELATIE = "web-relatie", t.GEBLOKKEERD = "geblokkeerd", t.EX_LID = "ex-lid", t.ABONNEE = "abonnee";
  })(e.status || (e.status = {})), ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(rh || (rh = {}));
var ih;
((e) => {
  ((t) => {
    t.NONE = "none", t.TEAM = "team", t.POST = "post", t.DEPARTMENT = "department";
  })(e.target || (e.target = {}));
})(ih || (ih = {}));
var oh;
((e) => {
  ((t) => {
    t.CREATED = "created", t.PAID = "paid", t.PENDING = "pending", t.CANCELLED = "cancelled", t.COMPLETED = "completed";
  })(e.status || (e.status = {})), ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(oh || (oh = {}));
var ah;
((e) => {
  ((t) => {
    t.CREATED = "created", t.PAID = "paid", t.PENDING = "pending", t.CANCELLED = "cancelled", t.COMPLETED = "completed";
  })(e.status || (e.status = {}));
})(ah || (ah = {}));
var lh;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(lh || (lh = {}));
var sh;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(sh || (sh = {}));
var uh;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(uh || (uh = {}));
var ch;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(ch || (ch = {}));
var fh;
((e) => {
  ((t) => {
    t.LANDLINE_PRIVATE = "landline_private", t.LANDLINE_WORK = "landline_work", t.MOBILE_PRIVATE = "mobile_private", t.MOBILE_WORK = "mobile_work";
  })(e.type || (e.type = {}));
})(fh || (fh = {}));
var dh;
((e) => {
  ((t) => {
    t.LANDLINE_PRIVATE = "landline_private", t.LANDLINE_WORK = "landline_work", t.MOBILE_PRIVATE = "mobile_private", t.MOBILE_WORK = "mobile_work";
  })(e.type || (e.type = {}));
})(dh || (dh = {}));
var ph;
((e) => {
  ((t) => {
    t.NEWS = "news", t.EVENT = "event", t.BLOG = "blog", t.POST = "post";
  })(e.type || (e.type = {}));
})(ph || (ph = {}));
var hh;
((e) => {
  ((t) => {
    t.NEWS = "news", t.EVENT = "event", t.BLOG = "blog", t.POST = "post";
  })(e.type || (e.type = {}));
})(hh || (hh = {}));
var mh;
((e) => {
  ((t) => {
    t.PERCENTAGE = "percentage", t.AMOUNT = "amount", t.FIXED_PRICE = "fixed_price";
  })(e.type || (e.type = {})), ((t) => {
    t.REGISTRATION = "registration", t.SUBSCRIPTION = "subscription";
  })(e.target || (e.target = {}));
})(mh || (mh = {}));
var gh;
((e) => {
  ((t) => {
    t.PERCENTAGE = "percentage", t.AMOUNT = "amount", t.FIXED_PRICE = "fixed_price";
  })(e.type || (e.type = {})), ((t) => {
    t.REGISTRATION = "registration", t.SUBSCRIPTION = "subscription";
  })(e.target || (e.target = {}));
})(gh || (gh = {}));
var yh;
((e) => {
  ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(yh || (yh = {}));
var vh;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(vh || (vh = {}));
var wh;
((e) => {
  ((t) => {
    t.NONE = "none", t.OPEN = "open", t.PENDING = "pending", t.AUTHORIZED = "authorized", t.CANCELED = "canceled", t.EXPIRED = "expired", t.PAID = "paid", t.FAILED = "failed";
  })(e.paymentStatus || (e.paymentStatus = {}));
})(wh || (wh = {}));
var bh;
((e) => {
  ((t) => {
    t.OPEN = "open", t.SEMI_OPEN = "semi_open", t.CLOSED = "closed", t.HIDDEN = "hidden";
  })(e.settings || (e.settings = {}));
})(bh || (bh = {}));
var xh;
((e) => {
  ((t) => {
    t.OPEN = "open", t.SEMI_OPEN = "semi_open", t.CLOSED = "closed", t.HIDDEN = "hidden";
  })(e.settings || (e.settings = {}));
})(xh || (xh = {}));
var kh;
((e) => {
  ((t) => {
    t.WERKNEMER = "werknemer", t.GEPENSIONEERD = "gepensioneerd", t.ZELFSTANDIGE = "zelfstandige", t.OVERIGE = "overige", t.DIRECTEUR_EIGENAAR = "directeur-eigenaar", t.FREELANCER = "freelancer", t.GEDETACHEERDE = "gedetacheerde", t.STAGIAIR = "stagiair";
  })(e.employeeType || (e.employeeType = {})), ((t) => {
    t.UNKNOWN = "unknown", t.REGISTRATION = "registration", t.SUBSCRIPTION = "subscription", t.BECOME_MEMBER = "become_member", t.EVENT_REGISTRATION = "event_registration", t.NEWSLETTER = "newsletter";
  })(e.leadSource || (e.leadSource = {}));
})(kh || (kh = {}));
var Eh;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(Eh || (Eh = {}));
var Sh;
((e) => {
  ((t) => {
    t.MALE = "male", t.FEMALE = "female", t.OTHER = "other", t.UNKNOWN = "unknown";
  })(e.title || (e.title = {}));
})(Sh || (Sh = {}));
var Ch;
((e) => {
  ((t) => {
    t.NONE = "none", t.MEMBER = "member", t.MANAGER = "manager";
  })(e.role || (e.role = {}));
})(Ch || (Ch = {}));
var Ph;
((e) => {
  ((t) => {
    t.NONE = "none", t.MEMBER = "member", t.MANAGER = "manager";
  })(e.role || (e.role = {}));
})(Ph || (Ph = {}));
var Nh;
((e) => {
  ((t) => {
    t.WERKNEMER = "werknemer", t.GEPENSIONEERD = "gepensioneerd", t.ZELFSTANDIGE = "zelfstandige", t.OVERIGE = "overige", t.DIRECTEUR_EIGENAAR = "directeur-eigenaar", t.FREELANCER = "freelancer", t.GEDETACHEERDE = "gedetacheerde", t.STAGIAIR = "stagiair";
  })(e.employeeType || (e.employeeType = {}));
})(Nh || (Nh = {}));
const Df = (e) => e != null, jo = (e) => typeof e == "string", Ws = (e) => jo(e) && e !== "", _f = (e) => typeof e == "object" && typeof e.type == "string" && typeof e.stream == "function" && typeof e.arrayBuffer == "function" && typeof e.constructor == "function" && typeof e.constructor.name == "string" && /^(Blob|File)$/.test(e.constructor.name) && /^(Blob|File)$/.test(e[Symbol.toStringTag]), Zy = (e) => e instanceof FormData, ok = (e) => {
  try {
    return btoa(e);
  } catch {
    return Buffer.from(e).toString("base64");
  }
}, ak = (e) => {
  const t = [], n = (i, o) => {
    t.push(`${encodeURIComponent(i)}=${encodeURIComponent(String(o))}`);
  }, r = (i, o) => {
    Df(o) && (Array.isArray(o) ? o.forEach((a) => {
      r(i, a);
    }) : typeof o == "object" ? Object.entries(o).forEach(([a, l]) => {
      r(`${i}[${a}]`, l);
    }) : n(i, o));
  };
  return Object.entries(e).forEach(([i, o]) => {
    r(i, o);
  }), t.length > 0 ? `?${t.join("&")}` : "";
}, lk = (e, t) => {
  const n = e.ENCODE_PATH || encodeURI, r = t.url.replace("{api-version}", e.VERSION).replace(/{(.*?)}/g, (o, a) => {
    var l;
    return (l = t.path) != null && l.hasOwnProperty(a) ? n(String(t.path[a])) : o;
  }), i = `${e.BASE}${r}`;
  return t.query ? `${i}${ak(t.query)}` : i;
}, sk = (e) => {
  if (e.formData) {
    const t = new FormData(), n = (r, i) => {
      jo(i) || _f(i) ? t.append(r, i) : t.append(r, JSON.stringify(i));
    };
    return Object.entries(e.formData).filter(([r, i]) => Df(i)).forEach(([r, i]) => {
      Array.isArray(i) ? i.forEach((o) => n(r, o)) : n(r, i);
    }), t;
  }
}, ga = async (e, t) => typeof t == "function" ? t(e) : t, uk = async (e, t) => {
  const n = await ga(t, e.TOKEN), r = await ga(t, e.USERNAME), i = await ga(t, e.PASSWORD), o = await ga(t, e.HEADERS), a = Object.entries({
    Accept: "application/json",
    ...o,
    ...t.headers
  }).filter(([l, s]) => Df(s)).reduce((l, [s, u]) => ({
    ...l,
    [s]: String(u)
  }), {});
  if (Ws(n) && (a.Authorization = `Bearer ${n}`), Ws(r) && Ws(i)) {
    const l = ok(`${r}:${i}`);
    a.Authorization = `Basic ${l}`;
  }
  return t.body && (t.mediaType ? a["Content-Type"] = t.mediaType : _f(t.body) ? a["Content-Type"] = t.body.type || "application/octet-stream" : jo(t.body) ? a["Content-Type"] = "text/plain" : Zy(t.body) || (a["Content-Type"] = "application/json")), new Headers(a);
}, ck = (e) => {
  var t;
  if (e.body !== void 0)
    return (t = e.mediaType) != null && t.includes("/json") ? JSON.stringify(e.body) : jo(e.body) || _f(e.body) || Zy(e.body) ? e.body : JSON.stringify(e.body);
}, fk = async (e, t, n, r, i, o, a) => {
  const l = new AbortController(), s = {
    headers: o,
    body: r ?? i,
    method: t.method,
    signal: l.signal
  };
  return e.WITH_CREDENTIALS && (s.credentials = e.CREDENTIALS), a(() => l.abort()), await fetch(n, s);
}, dk = (e, t) => {
  if (t) {
    const n = e.headers.get(t);
    if (jo(n))
      return n;
  }
}, pk = async (e) => {
  if (e.status !== 204)
    try {
      const t = e.headers.get("Content-Type");
      if (t)
        return ["application/json", "application/problem+json"].some((i) => t.toLowerCase().startsWith(i)) ? await e.json() : await e.text();
    } catch (t) {
      console.error(t);
    }
}, hk = (e, t) => {
  const r = {
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    500: "Internal Server Error",
    502: "Bad Gateway",
    503: "Service Unavailable",
    ...e.errors
  }[t.status];
  if (r)
    throw new Lp(e, t, r);
  if (!t.ok) {
    const i = t.status ?? "unknown", o = t.statusText ?? "unknown", a = (() => {
      try {
        return JSON.stringify(t.body, null, 2);
      } catch {
        return;
      }
    })();
    throw new Lp(
      e,
      t,
      `Generic Error: status: ${i}; status text: ${o}; body: ${a}`
    );
  }
}, De = (e, t) => new ik(async (n, r, i) => {
  try {
    const o = lk(e, t), a = sk(t), l = ck(t), s = await uk(e, t);
    if (!i.isCancelled) {
      const u = await fk(e, t, o, l, a, s, i), f = await pk(u), c = dk(u, t.responseHeader), d = {
        url: o,
        ok: u.ok,
        status: u.status,
        statusText: u.statusText,
        body: c ?? f
      };
      hk(t, d), n(d.body);
    }
  } catch (o) {
    r(o);
  }
});
class So {
  /**
   * Retrieves the collection of ExternalComment resources.
   * Retrieves the collection of ExternalComment resources.
   * @param page The collection page number
   * @returns any ExternalComment collection
   * @throws ApiError
   */
  static apiExternalCommentsGet(t = 1) {
    return De(Se, {
      method: "GET",
      url: "/api/external_comments",
      query: {
        page: t
      }
    });
  }
  /**
   * Creates a ExternalComment resource.
   * Creates a ExternalComment resource.
   * @param requestBody The new ExternalComment resource
   * @returns ExternalCommentRead ExternalComment resource created
   * @throws ApiError
   */
  static apiExternalCommentsPost(t) {
    return De(Se, {
      method: "POST",
      url: "/api/external_comments",
      body: t,
      mediaType: "application/json",
      errors: {
        400: "Invalid input",
        422: "Unprocessable entity"
      }
    });
  }
  /**
   * Retrieves the collection of ExternalComment resources.
   * Retrieves the collection of ExternalComment resources.
   * @param neosNodeIdentifier ExternalComment identifier
   * @param page The collection page number
   * @returns any ExternalComment collection
   * @throws ApiError
   */
  static apiExternalCommentsNeosNeosNodeIdentifierGet(t, n = 1) {
    return De(Se, {
      method: "GET",
      url: "/api/external_comments/neos/{neosNodeIdentifier}",
      path: {
        neosNodeIdentifier: t
      },
      query: {
        page: n
      }
    });
  }
  /**
   * Retrieves a ExternalComment resource.
   * Retrieves a ExternalComment resource.
   * @param uuid ExternalComment identifier
   * @returns ExternalCommentRead ExternalComment resource
   * @throws ApiError
   */
  static apiExternalCommentsUuidGet(t) {
    return De(Se, {
      method: "GET",
      url: "/api/external_comments/{uuid}",
      path: {
        uuid: t
      },
      errors: {
        404: "Resource not found"
      }
    });
  }
  /**
   * Replaces the ExternalComment resource.
   * Replaces the ExternalComment resource.
   * @param uuid ExternalComment identifier
   * @param requestBody The updated ExternalComment resource
   * @returns ExternalCommentRead ExternalComment resource updated
   * @throws ApiError
   */
  static apiExternalCommentsUuidPut(t, n) {
    return De(Se, {
      method: "PUT",
      url: "/api/external_comments/{uuid}",
      path: {
        uuid: t
      },
      body: n,
      mediaType: "application/json",
      errors: {
        400: "Invalid input",
        404: "Resource not found",
        422: "Unprocessable entity"
      }
    });
  }
}
class mk {
  /**
   * Retrieves the collection of MediaObject resources.
   * Retrieves the collection of MediaObject resources.
   * @param page The collection page number
   * @param orderCreatedAt
   * @returns any MediaObject collection
   * @throws ApiError
   */
  static apiMediaObjectsGet(t = 1, n) {
    return De(Se, {
      method: "GET",
      url: "/api/media_objects",
      query: {
        page: t,
        "order[createdAt]": n
      }
    });
  }
  /**
   * Creates a MediaObject resource.
   * Creates a MediaObject resource.
   * @param formData
   * @returns MediaObjectReadDetail MediaObject resource created
   * @throws ApiError
   */
  static apiMediaObjectsPost(t) {
    return De(Se, {
      method: "POST",
      url: "/api/media_objects",
      formData: t,
      mediaType: "multipart/form-data",
      errors: {
        400: "Invalid input",
        422: "Unprocessable entity"
      }
    });
  }
  /**
   * Retrieves a MediaObject resource.
   * Retrieves a MediaObject resource.
   * @param uuid MediaObject identifier
   * @returns MediaObjectReadDetail MediaObject resource
   * @throws ApiError
   */
  static apiMediaObjectsUuidGet(t) {
    return De(Se, {
      method: "GET",
      url: "/api/media_objects/{uuid}",
      path: {
        uuid: t
      },
      errors: {
        404: "Resource not found"
      }
    });
  }
  /**
   * Removes the MediaObject resource.
   * Removes the MediaObject resource.
   * @param uuid MediaObject identifier
   * @returns void
   * @throws ApiError
   */
  static apiMediaObjectsUuidDelete(t) {
    return De(Se, {
      method: "DELETE",
      url: "/api/media_objects/{uuid}",
      path: {
        uuid: t
      },
      errors: {
        404: "Resource not found"
      }
    });
  }
}
class gk {
  /**
   * Retrieves the collection of Membership resources.
   * Retrieves the collection of Membership resources.
   * @param page The collection page number
   * @returns any Membership collection
   * @throws ApiError
   */
  static apiMembershipsGet(t = 1) {
    return De(Se, {
      method: "GET",
      url: "/api/memberships",
      query: {
        page: t
      }
    });
  }
  /**
   * Retrieves a Membership resource.
   * Retrieves a Membership resource.
   * @param uuid Membership identifier
   * @returns MembershipRead Membership resource
   * @throws ApiError
   */
  static apiMembershipsUuidGet(t) {
    return De(Se, {
      method: "GET",
      url: "/api/memberships/{uuid}",
      path: {
        uuid: t
      },
      errors: {
        404: "Resource not found"
      }
    });
  }
}
class yk {
  /**
   * Retrieves the collection of Notification resources.
   * Retrieves the collection of Notification resources.
   * @param page The collection page number
   * @param orderCreatedAt
   * @param read
   * @returns any Notification collection
   * @throws ApiError
   */
  static apiNotificationsGet(t = 1, n, r) {
    return De(Se, {
      method: "GET",
      url: "/api/notifications",
      query: {
        page: t,
        "order[createdAt]": n,
        read: r
      }
    });
  }
  /**
   * Replaces the Notification resource.
   * Replaces the Notification resource.
   * @param uuid Notification identifier
   * @param requestBody The updated Notification resource
   * @returns NotificationRead Notification resource updated
   * @throws ApiError
   */
  static apiNotificationsUuidPut(t, n) {
    return De(Se, {
      method: "PUT",
      url: "/api/notifications/{uuid}",
      path: {
        uuid: t
      },
      body: n,
      mediaType: "application/json",
      errors: {
        400: "Invalid input",
        404: "Resource not found",
        422: "Unprocessable entity"
      }
    });
  }
}
class Jy {
  /**
   * Retrieves the collection of User resources.
   * Retrieves the collection of User resources.
   * @param page The collection page number
   * @param personaliaFirstName
   * @param personaliaInitials
   * @param personaliaMiddleName
   * @param personaliaLastName
   * @param personaliaSearchFullName
   * @param addressesCity
   * @param addressesCountry
   * @param employerName
   * @param departments
   * @param orderPersonaliaLastName
   * @returns any User collection
   * @throws ApiError
   */
  static apiUsersGet(t = 1, n, r, i, o, a, l, s, u, f, c) {
    return De(Se, {
      method: "GET",
      url: "/api/users",
      query: {
        page: t,
        "personalia.firstName": n,
        "personalia.initials": r,
        "personalia.middleName": i,
        "personalia.lastName": o,
        "personalia.searchFullName": a,
        "addresses.city": l,
        "addresses.country": s,
        "employer.name": u,
        departments: f,
        "order[personalia.lastName]": c
      }
    });
  }
  /**
   * Retrieves the collection of User resources.
   * Retrieves the collection of User resources.
   * @param page The collection page number
   * @param personaliaLastName Last name
   * @param personaliaFirstName First name
   * @param personaliaMiddleName Middle name
   * @param personaliaInitials Initials
   * @param personaliaBiography Biography
   * @param addressesCity City
   * @param addressesCountry Country
   * @param employerName Employer name
   * @param departments Departments
   * @param education Education
   * @param educationInstitutions Education institutions
   * @param disciplines Disciplines
   * @param q
   * @param orderRelevance Order based on Elasticsearch relevance
   * @param orderPersonaliaLastName
   * @returns any User collection
   * @throws ApiError
   */
  static apiUsersSearchGet(t = 1, n, r, i, o, a, l, s, u, f, c, d, p, m, v, E) {
    return De(Se, {
      method: "GET",
      url: "/api/users/search",
      query: {
        page: t,
        "personalia.lastName": n,
        "personalia.firstName": r,
        "personalia.middleName": i,
        "personalia.initials": o,
        "personalia.biography": a,
        "addresses.city": l,
        "addresses.country": s,
        "employer.name": u,
        departments: f,
        education: c,
        educationInstitutions: d,
        disciplines: p,
        q: m,
        "order[relevance]": v,
        "order[personalia.lastName]": E
      }
    });
  }
  /**
   * Retrieves a User resource.
   * Retrieves a User resource.
   * @param uuid User identifier
   * @returns UserDetailRead User resource
   * @throws ApiError
   */
  static apiUsersUuidGet(t) {
    return De(Se, {
      method: "GET",
      url: "/api/users/{uuid}",
      path: {
        uuid: t
      },
      errors: {
        404: "Resource not found"
      }
    });
  }
  /**
   * Replaces the User resource.
   * Replaces the User resource.
   * @param uuid User identifier
   * @param requestBody The updated User resource
   * @returns UserRead User resource updated
   * @throws ApiError
   */
  static apiUsersUuidPut(t, n) {
    return De(Se, {
      method: "PUT",
      url: "/api/users/{uuid}",
      path: {
        uuid: t
      },
      body: n,
      mediaType: "application/json",
      errors: {
        400: "Invalid input",
        404: "Resource not found",
        422: "Unprocessable entity"
      }
    });
  }
  /**
   * Removes the User resource.
   * Removes the User resource.
   * @param uuid User identifier
   * @returns void
   * @throws ApiError
   */
  static apiUsersUuidDelete(t) {
    return De(Se, {
      method: "DELETE",
      url: "/api/users/{uuid}",
      path: {
        uuid: t
      },
      errors: {
        404: "Resource not found"
      }
    });
  }
  /**
   * Update the roles of the user
   * Replaces the User resource.
   * @param uuid User identifier
   * @param requestBody The updated User resource
   * @returns UserRead User resource updated
   * @throws ApiError
   */
  static apiUsersUuidRolesPut(t, n) {
    return De(Se, {
      method: "PUT",
      url: "/api/users/{uuid}/roles",
      path: {
        uuid: t
      },
      body: n,
      mediaType: "application/json",
      errors: {
        400: "Invalid input",
        404: "Resource not found",
        422: "Unprocessable entity"
      }
    });
  }
}
const Hn = "SESSION_ACTION_CHANGE", Co = "USER_ACTION_CHANGE", hc = "MEMBERSHIP_ACTION_CHANGE", e1 = "DECODEDTOKEN_ACTION_CHANGE", Mf = "NOTIFICATION_ACTION_CHANGE", t1 = "LOADING_ACTION_CHANGE", vk = (e, t) => {
  switch (t.type) {
    case Hn:
      return e.session = t.session, e;
    case Co:
      return e.user = t.user, e;
    case hc:
      return e.membership = t.membership, e;
    case e1:
      return e.decodedToken = t.decodedToken, e;
    case Mf:
      return e.notifications = t.notifications, e;
    case t1:
      return e.isLoading = t.isLoading, e;
    default:
      return e;
  }
};
class Wi extends Error {
}
Wi.prototype.name = "InvalidTokenError";
function wk(e) {
  return decodeURIComponent(atob(e).replace(/(.)/g, (t, n) => {
    let r = n.charCodeAt(0).toString(16).toUpperCase();
    return r.length < 2 && (r = "0" + r), "%" + r;
  }));
}
function bk(e) {
  let t = e.replace(/-/g, "+").replace(/_/g, "/");
  switch (t.length % 4) {
    case 0:
      break;
    case 2:
      t += "==";
      break;
    case 3:
      t += "=";
      break;
    default:
      throw new Error("base64 string is not of the correct length");
  }
  try {
    return wk(t);
  } catch {
    return atob(t);
  }
}
function n1(e, t) {
  if (typeof e != "string")
    throw new Wi("Invalid token specified: must be a string");
  t || (t = {});
  const n = t.header === !0 ? 0 : 1, r = e.split(".")[n];
  if (typeof r != "string")
    throw new Wi(`Invalid token specified: missing part #${n + 1}`);
  let i;
  try {
    i = bk(r);
  } catch (o) {
    throw new Wi(`Invalid token specified: invalid base64 for part #${n + 1} (${o.message})`);
  }
  try {
    return JSON.parse(i);
  } catch (o) {
    throw new Wi(`Invalid token specified: invalid json for part #${n + 1} (${o.message})`);
  }
}
var xk = { VITE_AUTH_ENDPOINT: "https://communities.kivi.nl", VITE_API_ENDPOINT: "https://middleware.kivi.nl", VITE_KIVI_SITE: "https://kivi.nl", BASE_URL: "/", MODE: "production", DEV: !1, PROD: !0, SSR: !1 };
const Oh = (e) => {
  let t;
  const n = /* @__PURE__ */ new Set(), r = (s, u) => {
    const f = typeof s == "function" ? s(t) : s;
    if (!Object.is(f, t)) {
      const c = t;
      t = u ?? (typeof f != "object" || f === null) ? f : Object.assign({}, t, f), n.forEach((d) => d(t, c));
    }
  }, i = () => t, l = { setState: r, getState: i, subscribe: (s) => (n.add(s), () => n.delete(s)), destroy: () => {
    (xk ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), n.clear();
  } };
  return t = e(r, i, l), l;
}, kk = (e) => e ? Oh(e) : Oh;
var r1 = { exports: {} }, i1 = {}, o1 = { exports: {} }, a1 = {};
/**
 * @license React
 * use-sync-external-store-shim.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wi = O;
function Ek(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Sk = typeof Object.is == "function" ? Object.is : Ek, Ck = wi.useState, Pk = wi.useEffect, Nk = wi.useLayoutEffect, Ok = wi.useDebugValue;
function Tk(e, t) {
  var n = t(), r = Ck({ inst: { value: n, getSnapshot: t } }), i = r[0].inst, o = r[1];
  return Nk(function() {
    i.value = n, i.getSnapshot = t, qs(i) && o({ inst: i });
  }, [e, n, t]), Pk(function() {
    return qs(i) && o({ inst: i }), e(function() {
      qs(i) && o({ inst: i });
    });
  }, [e]), Ok(n), n;
}
function qs(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Sk(e, n);
  } catch {
    return !0;
  }
}
function Ik(e, t) {
  return t();
}
var Ak = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? Ik : Tk;
a1.useSyncExternalStore = wi.useSyncExternalStore !== void 0 ? wi.useSyncExternalStore : Ak;
o1.exports = a1;
var Lk = o1.exports;
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ts = O, Rk = Lk;
function Dk(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var _k = typeof Object.is == "function" ? Object.is : Dk, Mk = Rk.useSyncExternalStore, Fk = ts.useRef, zk = ts.useEffect, jk = ts.useMemo, $k = ts.useDebugValue;
i1.useSyncExternalStoreWithSelector = function(e, t, n, r, i) {
  var o = Fk(null);
  if (o.current === null) {
    var a = { hasValue: !1, value: null };
    o.current = a;
  } else
    a = o.current;
  o = jk(function() {
    function s(p) {
      if (!u) {
        if (u = !0, f = p, p = r(p), i !== void 0 && a.hasValue) {
          var m = a.value;
          if (i(m, p))
            return c = m;
        }
        return c = p;
      }
      if (m = c, _k(f, p))
        return m;
      var v = r(p);
      return i !== void 0 && i(m, v) ? m : (f = p, c = v);
    }
    var u = !1, f, c, d = n === void 0 ? null : n;
    return [function() {
      return s(t());
    }, d === null ? void 0 : function() {
      return s(d());
    }];
  }, [t, n, r, i]);
  var l = Mk(e, o[0], o[1]);
  return zk(function() {
    a.hasValue = !0, a.value = l;
  }, [l]), $k(l), l;
};
r1.exports = i1;
var Uk = r1.exports;
const Bk = /* @__PURE__ */ Ro(Uk);
var l1 = { VITE_AUTH_ENDPOINT: "https://communities.kivi.nl", VITE_API_ENDPOINT: "https://middleware.kivi.nl", VITE_KIVI_SITE: "https://kivi.nl", BASE_URL: "/", MODE: "production", DEV: !1, PROD: !0, SSR: !1 };
const { useDebugValue: Vk } = T, { useSyncExternalStoreWithSelector: Hk } = Bk;
let Th = !1;
function Wk(e, t = e.getState, n) {
  (l1 ? "production" : void 0) !== "production" && n && !Th && (console.warn(
    "[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"
  ), Th = !0);
  const r = Hk(
    e.subscribe,
    e.getState,
    e.getServerState || e.getState,
    t,
    n
  );
  return Vk(r), r;
}
const Ih = (e) => {
  (l1 ? "production" : void 0) !== "production" && typeof e != "function" && console.warn(
    "[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`."
  );
  const t = typeof e == "function" ? kk(e) : e, n = (r, i) => Wk(t, r, i);
  return Object.assign(n, t), n;
}, qk = (e) => e ? Ih(e) : Ih, s1 = qk((e, t) => ({
  users: [],
  setUser: (n) => e((r) => ({
    users: [
      ...r.users.filter((i) => i.uuid !== n.uuid),
      n
    ]
  })),
  getUser: (n) => t().users.find((i) => i.uuid === n),
  removeItem: (n) => {
    e((r) => ({
      users: [...r.users.filter((i) => i.uuid !== n)]
    }));
  }
})), $o = () => {
  const { state: e, dispatch: t } = O.useContext(Uo), n = s1();
  if (!e)
    throw new Error("useAuth must be used within a AppProvider");
  const [r, i] = O.useState(
    e.sessionState.session !== null
  ), [o, a] = O.useState(
    e.sessionState.user
  ), [l, s] = O.useState(
    e.sessionState.membership
  ), [u, f] = O.useState(
    e.sessionState.session
  );
  return O.useEffect(() => {
    i(e.sessionState.session !== null), f(e.sessionState.session);
  }, [e.sessionState.session]), O.useEffect(() => {
    a(e.sessionState.user);
  }, [e.sessionState.user]), O.useEffect(() => {
    s(e.sessionState.membership);
  }, [e.sessionState.membership]), {
    login: async (h) => {
      const g = await fetch(
        "https://communities.kivi.nl/login",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(h)
        }
      );
      if (g.ok) {
        const x = await g.json();
        return t({
          type: Hn,
          session: x
        }), Promise.resolve();
      }
      return Promise.reject({
        code: g.status,
        message: g.statusText,
        body: await g.json().catch(() => ({}))
      });
    },
    logout: async () => {
      const h = await fetch(
        "https://communities.kivi.nl/logout",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          }
        }
      );
      return h.ok ? (t({
        type: Hn,
        session: null
      }), Promise.resolve()) : Promise.reject({
        code: h.status,
        message: h.statusText,
        body: await h.json().catch(() => ({}))
      });
    },
    logoutSite: (h) => {
      let g = "https://kivi.nl/logout";
      h && (g += "?redirect=" + h), window.location.href = g;
    },
    getSession: async () => {
      const h = await fetch(
        "https://communities.kivi.nl/session",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          }
        }
      );
      if (h.ok) {
        const g = await h.json();
        return t({
          type: Hn,
          session: g
        }), Promise.resolve(g);
      }
      return Promise.resolve(null);
    },
    getToken: () => e.sessionState.session ? e.sessionState.session.token : null,
    isAuthorized: r,
    session: u,
    sessionUser: o,
    fetchSessionUser: async (h) => {
      const g = n1(h);
      if (!g.uuid)
        return Promise.reject("No valid user id");
      try {
        const x = await Jy.apiUsersUuidGet(g.uuid);
        return n.setUser(x), t({
          type: Co,
          user: x
        }), Promise.resolve(x);
      } catch {
        return t({
          type: Co,
          user: null
        }), Promise.resolve(null);
      }
    },
    membership: l,
    getRefreshSession: async () => {
      const h = await fetch(
        "https://communities.kivi.nl/refresh",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          }
        }
      );
      if (h.ok) {
        const g = await h.json();
        return g && f(g), t({
          type: Hn,
          session: g
        }), Promise.resolve(g);
      }
      return Promise.resolve(null);
    }
  };
}, Gk = () => {
  const [e, t] = O.useState(!0), n = O.useCallback(() => {
    t(document.visibilityState === "visible");
  }, []);
  return O.useEffect(() => (document.addEventListener("visibilitychange", n), () => {
    document.removeEventListener(
      "visibilitychange",
      n
    );
  }), []), e;
}, Yk = () => {
  const { state: e, dispatch: t } = O.useContext(Uo), [n, r] = O.useState(
    e.sessionState.notifications
  ), [i, o] = O.useState(0);
  return O.useEffect(() => {
    r(e.sessionState.notifications), o(
      e.sessionState.notifications.filter((l) => !l.read).length
    );
  }, [e.sessionState.notifications]), { notifications: n, notificationsUnreadCount: i, getNotifications: async () => {
    try {
      const l = await yk.apiNotificationsGet(
        1,
        "desc"
      );
      if (l)
        return t({
          type: Mf,
          notifications: l["hydra:member"]
        }), l["hydra:member"];
    } catch (l) {
      console.log(l);
    }
  } };
}, u1 = {
  sessionState: {
    session: null,
    user: null,
    membership: null,
    decodedToken: null,
    notifications: [],
    isLoading: !0
  },
  isWidget: !1
}, Uo = T.createContext({
  state: u1,
  dispatch: () => null
}), Kk = (e, t) => ({
  isWidget: e.isWidget,
  sessionState: vk(
    e.sessionState,
    t
  )
}), Qk = (e) => {
  const t = Gk(), { getSession: n, fetchSessionUser: r } = $o(), { getNotifications: i } = Yk(), o = {
    ...u1,
    isWidget: e.widget,
    sessionState: {
      session: null,
      user: null,
      membership: null,
      decodedToken: null,
      notifications: [],
      isLoading: !0
    }
  }, [a, l] = O.useReducer(Kk, o);
  O.useEffect(() => {
    n().then((u) => {
      u && (Se.TOKEN = u.token), l({
        type: Hn,
        session: u
      }), l({
        type: t1,
        isLoading: !1
      });
    });
  }, []), O.useEffect(() => {
    a.isWidget = e.widget;
  }, [e]), O.useEffect(() => {
    t && a.sessionState.session && s();
  }, [t]), O.useEffect(() => {
    if (a.sessionState.session !== null) {
      Se.TOKEN = a.sessionState.session.token;
      const u = n1(
        a.sessionState.session.token
      );
      l({
        type: e1,
        decodedToken: u
      });
      const f = u.exp * 1e3 - (/* @__PURE__ */ new Date()).getTime();
      setTimeout(s, f), r(a.sessionState.session.token).then((c) => {
        l({
          type: Co,
          user: c
        });
      }), a.isWidget || i().then((c) => {
        c && l({
          type: Mf,
          notifications: c
        });
      });
    } else
      Se.TOKEN = void 0, l({
        type: Co,
        user: null
      }), l({
        type: hc,
        membership: null
      });
  }, [a.sessionState.session]), O.useEffect(() => {
    a.sessionState.user && a.sessionState.user.membership && gk.apiMembershipsUuidGet(
      a.sessionState.user.membership.replace(
        "/api/memberships/",
        ""
      )
    ).then((u) => {
      l({
        type: hc,
        membership: u
      });
    }).catch((u) => {
      console.log(u);
    });
  }, [a.sessionState.user]);
  const s = async () => {
    try {
      const u = await n();
      l({
        type: Hn,
        session: u
      });
    } catch (u) {
      console.error("ERROR REFRESH SESSION", u), l({
        type: Hn,
        session: null
      });
    }
  };
  return /* @__PURE__ */ A.jsx(Uo.Provider, { value: { state: a, dispatch: l }, children: !a.sessionState.isLoading && e.children });
}, Gs = {
  base: "flex flex-col mb-4 last:mb-0 w-full rounded-lg shadow-sm ",
  padding: {
    lg: "lg:px-12 lg:py-8 xl:px-20 xl:py-14 "
  },
  variant: {
    primary: "bg-blue-900 text-white group is-dark",
    secondary: "bg-gray-50 ",
    light: "bg-white ",
    warning: "bg-red-50 ",
    blue: "bg-blue-500",
    success: "bg-green-50 text-green-900 border-2 border-green-500 "
  }
};
function gl({
  padding: e,
  variant: t = "light",
  ...n
}) {
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `
            ${Gs.base} 
            ${e ? Gs.padding[e] : ""} 
            ${Gs.variant[t]} 
            ${n.className || ""}
        `,
      children: n.children
    }
  );
}
var Bo = (e) => e.type === "checkbox", ni = (e) => e instanceof Date, et = (e) => e == null;
const c1 = (e) => typeof e == "object";
var Me = (e) => !et(e) && !Array.isArray(e) && c1(e) && !ni(e), f1 = (e) => Me(e) && e.target ? Bo(e.target) ? e.target.checked : e.target.value : e, Xk = (e) => e.substring(0, e.search(/\.\d+(\.|$)/)) || e, d1 = (e, t) => e.has(Xk(t)), Zk = (e) => {
  const t = e.constructor && e.constructor.prototype;
  return Me(t) && t.hasOwnProperty("isPrototypeOf");
}, Ff = typeof window < "u" && typeof window.HTMLElement < "u" && typeof document < "u";
function st(e) {
  let t;
  const n = Array.isArray(e);
  if (e instanceof Date)
    t = new Date(e);
  else if (e instanceof Set)
    t = new Set(e);
  else if (!(Ff && (e instanceof Blob || e instanceof FileList)) && (n || Me(e)))
    if (t = n ? [] : {}, !n && !Zk(e))
      t = e;
    else
      for (const r in e)
        e.hasOwnProperty(r) && (t[r] = st(e[r]));
  else
    return e;
  return t;
}
var Vo = (e) => Array.isArray(e) ? e.filter(Boolean) : [], Oe = (e) => e === void 0, K = (e, t, n) => {
  if (!t || !Me(e))
    return n;
  const r = Vo(t.split(/[,[\].]+?/)).reduce((i, o) => et(i) ? i : i[o], e);
  return Oe(r) || r === e ? Oe(e[t]) ? n : e[t] : r;
}, Ht = (e) => typeof e == "boolean";
const yl = {
  BLUR: "blur",
  FOCUS_OUT: "focusout",
  CHANGE: "change"
}, Wt = {
  onBlur: "onBlur",
  onChange: "onChange",
  onSubmit: "onSubmit",
  onTouched: "onTouched",
  all: "all"
}, mn = {
  max: "max",
  min: "min",
  maxLength: "maxLength",
  minLength: "minLength",
  pattern: "pattern",
  required: "required",
  validate: "validate"
}, Jk = T.createContext(null), zf = () => T.useContext(Jk);
var p1 = (e, t, n, r = !0) => {
  const i = {
    defaultValues: t._defaultValues
  };
  for (const o in e)
    Object.defineProperty(i, o, {
      get: () => {
        const a = o;
        return t._proxyFormState[a] !== Wt.all && (t._proxyFormState[a] = !r || Wt.all), n && (n[a] = !0), e[a];
      }
    });
  return i;
}, Pt = (e) => Me(e) && !Object.keys(e).length, h1 = (e, t, n, r) => {
  n(e);
  const { name: i, ...o } = e;
  return Pt(o) || Object.keys(o).length >= Object.keys(t).length || Object.keys(o).find((a) => t[a] === (!r || Wt.all));
}, $a = (e) => Array.isArray(e) ? e : [e], m1 = (e, t, n) => !e || !t || e === t || $a(e).some((r) => r && (n ? r === t : r.startsWith(t) || t.startsWith(r)));
function jf(e) {
  const t = T.useRef(e);
  t.current = e, T.useEffect(() => {
    const n = !e.disabled && t.current.subject && t.current.subject.subscribe({
      next: t.current.next
    });
    return () => {
      n && n.unsubscribe();
    };
  }, [e.disabled]);
}
function eE(e) {
  const t = zf(), { control: n = t.control, disabled: r, name: i, exact: o } = e || {}, [a, l] = T.useState(n._formState), s = T.useRef(!0), u = T.useRef({
    isDirty: !1,
    isLoading: !1,
    dirtyFields: !1,
    touchedFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1
  }), f = T.useRef(i);
  return f.current = i, jf({
    disabled: r,
    next: (c) => s.current && m1(f.current, c.name, o) && h1(c, u.current, n._updateFormState) && l({
      ...n._formState,
      ...c
    }),
    subject: n._subjects.state
  }), T.useEffect(() => (s.current = !0, u.current.isValid && n._updateValid(!0), () => {
    s.current = !1;
  }), [n]), p1(a, n, u.current, !1);
}
var ln = (e) => typeof e == "string", g1 = (e, t, n, r, i) => ln(e) ? (r && t.watch.add(e), K(n, e, i)) : Array.isArray(e) ? e.map((o) => (r && t.watch.add(o), K(n, o))) : (r && (t.watchAll = !0), n);
function tE(e) {
  const t = zf(), { control: n = t.control, name: r, defaultValue: i, disabled: o, exact: a } = e || {}, l = T.useRef(r);
  l.current = r, jf({
    disabled: o,
    subject: n._subjects.values,
    next: (f) => {
      m1(l.current, f.name, a) && u(st(g1(l.current, n._names, f.values || n._formValues, !1, i)));
    }
  });
  const [s, u] = T.useState(n._getWatch(r, i));
  return T.useEffect(() => n._removeUnmounted()), s;
}
var $f = (e) => /^\w*$/.test(e), y1 = (e) => Vo(e.replace(/["|']|\]/g, "").split(/\.|\[/)), ye = (e, t, n) => {
  let r = -1;
  const i = $f(t) ? [t] : y1(t), o = i.length, a = o - 1;
  for (; ++r < o; ) {
    const l = i[r];
    let s = n;
    if (r !== a) {
      const u = e[l];
      s = Me(u) || Array.isArray(u) ? u : isNaN(+i[r + 1]) ? {} : [];
    }
    e[l] = s, e = e[l];
  }
  return e;
};
function nE(e) {
  const t = zf(), { name: n, disabled: r, control: i = t.control, shouldUnregister: o } = e, a = d1(i._names.array, n), l = tE({
    control: i,
    name: n,
    defaultValue: K(i._formValues, n, K(i._defaultValues, n, e.defaultValue)),
    exact: !0
  }), s = eE({
    control: i,
    name: n
  }), u = T.useRef(i.register(n, {
    ...e.rules,
    value: l,
    ...Ht(e.disabled) ? { disabled: e.disabled } : {}
  }));
  return T.useEffect(() => {
    const f = i._options.shouldUnregister || o, c = (d, p) => {
      const m = K(i._fields, d);
      m && (m._f.mount = p);
    };
    if (c(n, !0), f) {
      const d = st(K(i._options.defaultValues, n));
      ye(i._defaultValues, n, d), Oe(K(i._formValues, n)) && ye(i._formValues, n, d);
    }
    return () => {
      (a ? f && !i._state.action : f) ? i.unregister(n) : c(n, !1);
    };
  }, [n, i, a, o]), T.useEffect(() => {
    K(i._fields, n) && i._updateDisabledField({
      disabled: r,
      fields: i._fields,
      name: n,
      value: K(i._fields, n)._f.value
    });
  }, [r, n, i]), {
    field: {
      name: n,
      value: l,
      ...Ht(r) || s.disabled ? { disabled: s.disabled || r } : {},
      onChange: T.useCallback((f) => u.current.onChange({
        target: {
          value: f1(f),
          name: n
        },
        type: yl.CHANGE
      }), [n]),
      onBlur: T.useCallback(() => u.current.onBlur({
        target: {
          value: K(i._formValues, n),
          name: n
        },
        type: yl.BLUR
      }), [n, i]),
      ref: (f) => {
        const c = K(i._fields, n);
        c && f && (c._f.ref = {
          focus: () => f.focus(),
          select: () => f.select(),
          setCustomValidity: (d) => f.setCustomValidity(d),
          reportValidity: () => f.reportValidity()
        });
      }
    },
    formState: s,
    fieldState: Object.defineProperties({}, {
      invalid: {
        enumerable: !0,
        get: () => !!K(s.errors, n)
      },
      isDirty: {
        enumerable: !0,
        get: () => !!K(s.dirtyFields, n)
      },
      isTouched: {
        enumerable: !0,
        get: () => !!K(s.touchedFields, n)
      },
      error: {
        enumerable: !0,
        get: () => K(s.errors, n)
      }
    })
  };
}
const v1 = (e) => e.render(nE(e));
var rE = (e, t, n, r, i) => t ? {
  ...n[e],
  types: {
    ...n[e] && n[e].types ? n[e].types : {},
    [r]: i || !0
  }
} : {}, Ah = (e) => ({
  isOnSubmit: !e || e === Wt.onSubmit,
  isOnBlur: e === Wt.onBlur,
  isOnChange: e === Wt.onChange,
  isOnAll: e === Wt.all,
  isOnTouch: e === Wt.onTouched
}), Lh = (e, t, n) => !n && (t.watchAll || t.watch.has(e) || [...t.watch].some((r) => e.startsWith(r) && /^\.\w+/.test(e.slice(r.length))));
const ro = (e, t, n, r) => {
  for (const i of n || Object.keys(e)) {
    const o = K(e, i);
    if (o) {
      const { _f: a, ...l } = o;
      if (a) {
        if (a.refs && a.refs[0] && t(a.refs[0], i) && !r)
          break;
        if (a.ref && t(a.ref, a.name) && !r)
          break;
        ro(l, t);
      } else
        Me(l) && ro(l, t);
    }
  }
};
var iE = (e, t, n) => {
  const r = Vo(K(e, n));
  return ye(r, "root", t[n]), ye(e, n, r), e;
}, Uf = (e) => e.type === "file", Wn = (e) => typeof e == "function", vl = (e) => {
  if (!Ff)
    return !1;
  const t = e ? e.ownerDocument : 0;
  return e instanceof (t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement);
}, Ua = (e) => ln(e), Bf = (e) => e.type === "radio", wl = (e) => e instanceof RegExp;
const Rh = {
  value: !1,
  isValid: !1
}, Dh = { value: !0, isValid: !0 };
var w1 = (e) => {
  if (Array.isArray(e)) {
    if (e.length > 1) {
      const t = e.filter((n) => n && n.checked && !n.disabled).map((n) => n.value);
      return { value: t, isValid: !!t.length };
    }
    return e[0].checked && !e[0].disabled ? (
      // @ts-expect-error expected to work in the browser
      e[0].attributes && !Oe(e[0].attributes.value) ? Oe(e[0].value) || e[0].value === "" ? Dh : { value: e[0].value, isValid: !0 } : Dh
    ) : Rh;
  }
  return Rh;
};
const _h = {
  isValid: !1,
  value: null
};
var b1 = (e) => Array.isArray(e) ? e.reduce((t, n) => n && n.checked && !n.disabled ? {
  isValid: !0,
  value: n.value
} : t, _h) : _h;
function Mh(e, t, n = "validate") {
  if (Ua(e) || Array.isArray(e) && e.every(Ua) || Ht(e) && !e)
    return {
      type: n,
      message: Ua(e) ? e : "",
      ref: t
    };
}
var Mr = (e) => Me(e) && !wl(e) ? e : {
  value: e,
  message: ""
}, Fh = async (e, t, n, r, i) => {
  const { ref: o, refs: a, required: l, maxLength: s, minLength: u, min: f, max: c, pattern: d, validate: p, name: m, valueAsNumber: v, mount: E, disabled: y } = e._f, h = K(t, m);
  if (!E || y)
    return {};
  const g = a ? a[0] : o, x = (F) => {
    r && g.reportValidity && (g.setCustomValidity(Ht(F) ? "" : F || ""), g.reportValidity());
  }, N = {}, k = Bf(o), R = Bo(o), j = k || R, G = (v || Uf(o)) && Oe(o.value) && Oe(h) || vl(o) && o.value === "" || h === "" || Array.isArray(h) && !h.length, P = rE.bind(null, m, n, N), H = (F, q, Z, C = mn.maxLength, D = mn.minLength) => {
    const U = F ? q : Z;
    N[m] = {
      type: F ? C : D,
      message: U,
      ref: o,
      ...P(F ? C : D, U)
    };
  };
  if (i ? !Array.isArray(h) || !h.length : l && (!j && (G || et(h)) || Ht(h) && !h || R && !w1(a).isValid || k && !b1(a).isValid)) {
    const { value: F, message: q } = Ua(l) ? { value: !!l, message: l } : Mr(l);
    if (F && (N[m] = {
      type: mn.required,
      message: q,
      ref: g,
      ...P(mn.required, q)
    }, !n))
      return x(q), N;
  }
  if (!G && (!et(f) || !et(c))) {
    let F, q;
    const Z = Mr(c), C = Mr(f);
    if (!et(h) && !isNaN(h)) {
      const D = o.valueAsNumber || h && +h;
      et(Z.value) || (F = D > Z.value), et(C.value) || (q = D < C.value);
    } else {
      const D = o.valueAsDate || new Date(h), U = (w) => /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).toDateString() + " " + w), _ = o.type == "time", W = o.type == "week";
      ln(Z.value) && h && (F = _ ? U(h) > U(Z.value) : W ? h > Z.value : D > new Date(Z.value)), ln(C.value) && h && (q = _ ? U(h) < U(C.value) : W ? h < C.value : D < new Date(C.value));
    }
    if ((F || q) && (H(!!F, Z.message, C.message, mn.max, mn.min), !n))
      return x(N[m].message), N;
  }
  if ((s || u) && !G && (ln(h) || i && Array.isArray(h))) {
    const F = Mr(s), q = Mr(u), Z = !et(F.value) && h.length > +F.value, C = !et(q.value) && h.length < +q.value;
    if ((Z || C) && (H(Z, F.message, q.message), !n))
      return x(N[m].message), N;
  }
  if (d && !G && ln(h)) {
    const { value: F, message: q } = Mr(d);
    if (wl(F) && !h.match(F) && (N[m] = {
      type: mn.pattern,
      message: q,
      ref: o,
      ...P(mn.pattern, q)
    }, !n))
      return x(q), N;
  }
  if (p) {
    if (Wn(p)) {
      const F = await p(h, t), q = Mh(F, g);
      if (q && (N[m] = {
        ...q,
        ...P(mn.validate, q.message)
      }, !n))
        return x(q.message), N;
    } else if (Me(p)) {
      let F = {};
      for (const q in p) {
        if (!Pt(F) && !n)
          break;
        const Z = Mh(await p[q](h, t), g, q);
        Z && (F = {
          ...Z,
          ...P(q, Z.message)
        }, x(Z.message), n && (N[m] = F));
      }
      if (!Pt(F) && (N[m] = {
        ref: g,
        ...F
      }, !n))
        return N;
    }
  }
  return x(!0), N;
};
function oE(e, t) {
  const n = t.slice(0, -1).length;
  let r = 0;
  for (; r < n; )
    e = Oe(e) ? r++ : e[t[r++]];
  return e;
}
function aE(e) {
  for (const t in e)
    if (e.hasOwnProperty(t) && !Oe(e[t]))
      return !1;
  return !0;
}
function je(e, t) {
  const n = Array.isArray(t) ? t : $f(t) ? [t] : y1(t), r = n.length === 1 ? e : oE(e, n), i = n.length - 1, o = n[i];
  return r && delete r[o], i !== 0 && (Me(r) && Pt(r) || Array.isArray(r) && aE(r)) && je(e, n.slice(0, -1)), e;
}
var Ys = () => {
  let e = [];
  return {
    get observers() {
      return e;
    },
    next: (i) => {
      for (const o of e)
        o.next && o.next(i);
    },
    subscribe: (i) => (e.push(i), {
      unsubscribe: () => {
        e = e.filter((o) => o !== i);
      }
    }),
    unsubscribe: () => {
      e = [];
    }
  };
}, bl = (e) => et(e) || !c1(e);
function yr(e, t) {
  if (bl(e) || bl(t))
    return e === t;
  if (ni(e) && ni(t))
    return e.getTime() === t.getTime();
  const n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length)
    return !1;
  for (const i of n) {
    const o = e[i];
    if (!r.includes(i))
      return !1;
    if (i !== "ref") {
      const a = t[i];
      if (ni(o) && ni(a) || Me(o) && Me(a) || Array.isArray(o) && Array.isArray(a) ? !yr(o, a) : o !== a)
        return !1;
    }
  }
  return !0;
}
var x1 = (e) => e.type === "select-multiple", lE = (e) => Bf(e) || Bo(e), Ks = (e) => vl(e) && e.isConnected, k1 = (e) => {
  for (const t in e)
    if (Wn(e[t]))
      return !0;
  return !1;
};
function xl(e, t = {}) {
  const n = Array.isArray(e);
  if (Me(e) || n)
    for (const r in e)
      Array.isArray(e[r]) || Me(e[r]) && !k1(e[r]) ? (t[r] = Array.isArray(e[r]) ? [] : {}, xl(e[r], t[r])) : et(e[r]) || (t[r] = !0);
  return t;
}
function E1(e, t, n) {
  const r = Array.isArray(e);
  if (Me(e) || r)
    for (const i in e)
      Array.isArray(e[i]) || Me(e[i]) && !k1(e[i]) ? Oe(t) || bl(n[i]) ? n[i] = Array.isArray(e[i]) ? xl(e[i], []) : { ...xl(e[i]) } : E1(e[i], et(t) ? {} : t[i], n[i]) : n[i] = !yr(e[i], t[i]);
  return n;
}
var Qs = (e, t) => E1(e, t, xl(t)), S1 = (e, { valueAsNumber: t, valueAsDate: n, setValueAs: r }) => Oe(e) ? e : t ? e === "" ? NaN : e && +e : n && ln(e) ? new Date(e) : r ? r(e) : e;
function Xs(e) {
  const t = e.ref;
  if (!(e.refs ? e.refs.every((n) => n.disabled) : t.disabled))
    return Uf(t) ? t.files : Bf(t) ? b1(e.refs).value : x1(t) ? [...t.selectedOptions].map(({ value: n }) => n) : Bo(t) ? w1(e.refs).value : S1(Oe(t.value) ? e.ref.value : t.value, e);
}
var sE = (e, t, n, r) => {
  const i = {};
  for (const o of e) {
    const a = K(t, o);
    a && ye(i, o, a._f);
  }
  return {
    criteriaMode: n,
    names: [...e],
    fields: i,
    shouldUseNativeValidation: r
  };
}, Fi = (e) => Oe(e) ? e : wl(e) ? e.source : Me(e) ? wl(e.value) ? e.value.source : e.value : e, uE = (e) => e.mount && (e.required || e.min || e.max || e.maxLength || e.minLength || e.pattern || e.validate);
function zh(e, t, n) {
  const r = K(e, n);
  if (r || $f(n))
    return {
      error: r,
      name: n
    };
  const i = n.split(".");
  for (; i.length; ) {
    const o = i.join("."), a = K(t, o), l = K(e, o);
    if (a && !Array.isArray(a) && n !== o)
      return { name: n };
    if (l && l.type)
      return {
        name: o,
        error: l
      };
    i.pop();
  }
  return {
    name: n
  };
}
var cE = (e, t, n, r, i) => i.isOnAll ? !1 : !n && i.isOnTouch ? !(t || e) : (n ? r.isOnBlur : i.isOnBlur) ? !e : (n ? r.isOnChange : i.isOnChange) ? e : !0, fE = (e, t) => !Vo(K(e, t)).length && je(e, t);
const dE = {
  mode: Wt.onSubmit,
  reValidateMode: Wt.onChange,
  shouldFocusError: !0
};
function pE(e = {}, t) {
  let n = {
    ...dE,
    ...e
  }, r = {
    submitCount: 0,
    isDirty: !1,
    isLoading: Wn(n.defaultValues),
    isValidating: !1,
    isSubmitted: !1,
    isSubmitting: !1,
    isSubmitSuccessful: !1,
    isValid: !1,
    touchedFields: {},
    dirtyFields: {},
    errors: n.errors || {},
    disabled: n.disabled || !1
  }, i = {}, o = Me(n.defaultValues) || Me(n.values) ? st(n.defaultValues || n.values) || {} : {}, a = n.shouldUnregister ? {} : st(o), l = {
    action: !1,
    mount: !1,
    watch: !1
  }, s = {
    mount: /* @__PURE__ */ new Set(),
    unMount: /* @__PURE__ */ new Set(),
    array: /* @__PURE__ */ new Set(),
    watch: /* @__PURE__ */ new Set()
  }, u, f = 0;
  const c = {
    isDirty: !1,
    dirtyFields: !1,
    touchedFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1
  }, d = {
    values: Ys(),
    array: Ys(),
    state: Ys()
  }, p = Ah(n.mode), m = Ah(n.reValidateMode), v = n.criteriaMode === Wt.all, E = (S) => (L) => {
    clearTimeout(f), f = setTimeout(S, L);
  }, y = async (S) => {
    if (c.isValid || S) {
      const L = n.resolver ? Pt((await G()).errors) : await H(i, !0);
      L !== r.isValid && d.state.next({
        isValid: L
      });
    }
  }, h = (S) => c.isValidating && d.state.next({
    isValidating: S
  }), g = (S, L = [], M, Q, Y = !0, V = !0) => {
    if (Q && M) {
      if (l.action = !0, V && Array.isArray(K(i, S))) {
        const ee = M(K(i, S), Q.argA, Q.argB);
        Y && ye(i, S, ee);
      }
      if (V && Array.isArray(K(r.errors, S))) {
        const ee = M(K(r.errors, S), Q.argA, Q.argB);
        Y && ye(r.errors, S, ee), fE(r.errors, S);
      }
      if (c.touchedFields && V && Array.isArray(K(r.touchedFields, S))) {
        const ee = M(K(r.touchedFields, S), Q.argA, Q.argB);
        Y && ye(r.touchedFields, S, ee);
      }
      c.dirtyFields && (r.dirtyFields = Qs(o, a)), d.state.next({
        name: S,
        isDirty: q(S, L),
        dirtyFields: r.dirtyFields,
        errors: r.errors,
        isValid: r.isValid
      });
    } else
      ye(a, S, L);
  }, x = (S, L) => {
    ye(r.errors, S, L), d.state.next({
      errors: r.errors
    });
  }, N = (S) => {
    r.errors = S, d.state.next({
      errors: r.errors,
      isValid: !1
    });
  }, k = (S, L, M, Q) => {
    const Y = K(i, S);
    if (Y) {
      const V = K(a, S, Oe(M) ? K(o, S) : M);
      Oe(V) || Q && Q.defaultChecked || L ? ye(a, S, L ? V : Xs(Y._f)) : D(S, V), l.mount && y();
    }
  }, R = (S, L, M, Q, Y) => {
    let V = !1, ee = !1;
    const I = {
      name: S
    }, z = !!(K(i, S) && K(i, S)._f.disabled);
    if (!M || Q) {
      c.isDirty && (ee = r.isDirty, r.isDirty = I.isDirty = q(), V = ee !== I.isDirty);
      const J = z || yr(K(o, S), L);
      ee = !!(!z && K(r.dirtyFields, S)), J || z ? je(r.dirtyFields, S) : ye(r.dirtyFields, S, !0), I.dirtyFields = r.dirtyFields, V = V || c.dirtyFields && ee !== !J;
    }
    if (M) {
      const J = K(r.touchedFields, S);
      J || (ye(r.touchedFields, S, M), I.touchedFields = r.touchedFields, V = V || c.touchedFields && J !== M);
    }
    return V && Y && d.state.next(I), V ? I : {};
  }, j = (S, L, M, Q) => {
    const Y = K(r.errors, S), V = c.isValid && Ht(L) && r.isValid !== L;
    if (e.delayError && M ? (u = E(() => x(S, M)), u(e.delayError)) : (clearTimeout(f), u = null, M ? ye(r.errors, S, M) : je(r.errors, S)), (M ? !yr(Y, M) : Y) || !Pt(Q) || V) {
      const ee = {
        ...Q,
        ...V && Ht(L) ? { isValid: L } : {},
        errors: r.errors,
        name: S
      };
      r = {
        ...r,
        ...ee
      }, d.state.next(ee);
    }
    h(!1);
  }, G = async (S) => n.resolver(a, n.context, sE(S || s.mount, i, n.criteriaMode, n.shouldUseNativeValidation)), P = async (S) => {
    const { errors: L } = await G(S);
    if (S)
      for (const M of S) {
        const Q = K(L, M);
        Q ? ye(r.errors, M, Q) : je(r.errors, M);
      }
    else
      r.errors = L;
    return L;
  }, H = async (S, L, M = {
    valid: !0
  }) => {
    for (const Q in S) {
      const Y = S[Q];
      if (Y) {
        const { _f: V, ...ee } = Y;
        if (V) {
          const I = s.array.has(V.name), z = await Fh(Y, a, v, n.shouldUseNativeValidation && !L, I);
          if (z[V.name] && (M.valid = !1, L))
            break;
          !L && (K(z, V.name) ? I ? iE(r.errors, z, V.name) : ye(r.errors, V.name, z[V.name]) : je(r.errors, V.name));
        }
        ee && await H(ee, L, M);
      }
    }
    return M.valid;
  }, F = () => {
    for (const S of s.unMount) {
      const L = K(i, S);
      L && (L._f.refs ? L._f.refs.every((M) => !Ks(M)) : !Ks(L._f.ref)) && at(S);
    }
    s.unMount = /* @__PURE__ */ new Set();
  }, q = (S, L) => (S && L && ye(a, S, L), !yr(oe(), o)), Z = (S, L, M) => g1(S, s, {
    ...l.mount ? a : Oe(L) ? o : ln(S) ? { [S]: L } : L
  }, M, L), C = (S) => Vo(K(l.mount ? a : o, S, e.shouldUnregister ? K(o, S, []) : [])), D = (S, L, M = {}) => {
    const Q = K(i, S);
    let Y = L;
    if (Q) {
      const V = Q._f;
      V && (!V.disabled && ye(a, S, S1(L, V)), Y = vl(V.ref) && et(L) ? "" : L, x1(V.ref) ? [...V.ref.options].forEach((ee) => ee.selected = Y.includes(ee.value)) : V.refs ? Bo(V.ref) ? V.refs.length > 1 ? V.refs.forEach((ee) => (!ee.defaultChecked || !ee.disabled) && (ee.checked = Array.isArray(Y) ? !!Y.find((I) => I === ee.value) : Y === ee.value)) : V.refs[0] && (V.refs[0].checked = !!Y) : V.refs.forEach((ee) => ee.checked = ee.value === Y) : Uf(V.ref) ? V.ref.value = "" : (V.ref.value = Y, V.ref.type || d.values.next({
        name: S,
        values: { ...a }
      })));
    }
    (M.shouldDirty || M.shouldTouch) && R(S, Y, M.shouldTouch, M.shouldDirty, !0), M.shouldValidate && ne(S);
  }, U = (S, L, M) => {
    for (const Q in L) {
      const Y = L[Q], V = `${S}.${Q}`, ee = K(i, V);
      (s.array.has(S) || !bl(Y) || ee && !ee._f) && !ni(Y) ? U(V, Y, M) : D(V, Y, M);
    }
  }, _ = (S, L, M = {}) => {
    const Q = K(i, S), Y = s.array.has(S), V = st(L);
    ye(a, S, V), Y ? (d.array.next({
      name: S,
      values: { ...a }
    }), (c.isDirty || c.dirtyFields) && M.shouldDirty && d.state.next({
      name: S,
      dirtyFields: Qs(o, a),
      isDirty: q(S, V)
    })) : Q && !Q._f && !et(V) ? U(S, V, M) : D(S, V, M), Lh(S, s) && d.state.next({ ...r }), d.values.next({
      name: S,
      values: { ...a }
    }), !l.mount && t();
  }, W = async (S) => {
    const L = S.target;
    let M = L.name, Q = !0;
    const Y = K(i, M), V = () => L.type ? Xs(Y._f) : f1(S), ee = (I) => {
      Q = Number.isNaN(I) || I === K(a, M, I);
    };
    if (Y) {
      let I, z;
      const J = V(), re = S.type === yl.BLUR || S.type === yl.FOCUS_OUT, fe = !uE(Y._f) && !n.resolver && !K(r.errors, M) && !Y._f.deps || cE(re, K(r.touchedFields, M), r.isSubmitted, m, p), Ze = Lh(M, s, re);
      ye(a, M, J), re ? (Y._f.onBlur && Y._f.onBlur(S), u && u(0)) : Y._f.onChange && Y._f.onChange(S);
      const Mt = R(M, J, re, !1), Ft = !Pt(Mt) || Ze;
      if (!re && d.values.next({
        name: M,
        type: S.type,
        values: { ...a }
      }), fe)
        return c.isValid && y(), Ft && d.state.next({ name: M, ...Ze ? {} : Mt });
      if (!re && Ze && d.state.next({ ...r }), h(!0), n.resolver) {
        const { errors: An } = await G([M]);
        if (ee(J), Q) {
          const sr = zh(r.errors, i, M), He = zh(An, i, sr.name || M);
          I = He.error, M = He.name, z = Pt(An);
        }
      } else
        I = (await Fh(Y, a, v, n.shouldUseNativeValidation))[M], ee(J), Q && (I ? z = !1 : c.isValid && (z = await H(i, !0)));
      Q && (Y._f.deps && ne(Y._f.deps), j(M, z, I, Mt));
    }
  }, w = (S, L) => {
    if (K(r.errors, L) && S.focus)
      return S.focus(), 1;
  }, ne = async (S, L = {}) => {
    let M, Q;
    const Y = $a(S);
    if (h(!0), n.resolver) {
      const V = await P(Oe(S) ? S : Y);
      M = Pt(V), Q = S ? !Y.some((ee) => K(V, ee)) : M;
    } else
      S ? (Q = (await Promise.all(Y.map(async (V) => {
        const ee = K(i, V);
        return await H(ee && ee._f ? { [V]: ee } : ee);
      }))).every(Boolean), !(!Q && !r.isValid) && y()) : Q = M = await H(i);
    return d.state.next({
      ...!ln(S) || c.isValid && M !== r.isValid ? {} : { name: S },
      ...n.resolver || !S ? { isValid: M } : {},
      errors: r.errors,
      isValidating: !1
    }), L.shouldFocus && !Q && ro(i, w, S ? Y : s.mount), Q;
  }, oe = (S) => {
    const L = {
      ...o,
      ...l.mount ? a : {}
    };
    return Oe(S) ? L : ln(S) ? K(L, S) : S.map((M) => K(L, M));
  }, b = (S, L) => ({
    invalid: !!K((L || r).errors, S),
    isDirty: !!K((L || r).dirtyFields, S),
    isTouched: !!K((L || r).touchedFields, S),
    error: K((L || r).errors, S)
  }), se = (S) => {
    S && $a(S).forEach((L) => je(r.errors, L)), d.state.next({
      errors: S ? r.errors : {}
    });
  }, ot = (S, L, M) => {
    const Q = (K(i, S, { _f: {} })._f || {}).ref;
    ye(r.errors, S, {
      ...L,
      ref: Q
    }), d.state.next({
      name: S,
      errors: r.errors,
      isValid: !1
    }), M && M.shouldFocus && Q && Q.focus && Q.focus();
  }, he = (S, L) => Wn(S) ? d.values.subscribe({
    next: (M) => S(Z(void 0, L), M)
  }) : Z(S, L, !0), at = (S, L = {}) => {
    for (const M of S ? $a(S) : s.mount)
      s.mount.delete(M), s.array.delete(M), L.keepValue || (je(i, M), je(a, M)), !L.keepError && je(r.errors, M), !L.keepDirty && je(r.dirtyFields, M), !L.keepTouched && je(r.touchedFields, M), !n.shouldUnregister && !L.keepDefaultValue && je(o, M);
    d.values.next({
      values: { ...a }
    }), d.state.next({
      ...r,
      ...L.keepDirty ? { isDirty: q() } : {}
    }), !L.keepIsValid && y();
  }, _t = ({ disabled: S, name: L, field: M, fields: Q, value: Y }) => {
    if (Ht(S)) {
      const V = S ? void 0 : Oe(Y) ? Xs(M ? M._f : K(Q, L)._f) : Y;
      ye(a, L, V), R(L, V, !1, !1, !0);
    }
  }, Xt = (S, L = {}) => {
    let M = K(i, S);
    const Q = Ht(L.disabled);
    return ye(i, S, {
      ...M || {},
      _f: {
        ...M && M._f ? M._f : { ref: { name: S } },
        name: S,
        mount: !0,
        ...L
      }
    }), s.mount.add(S), M ? _t({
      field: M,
      disabled: L.disabled,
      name: S,
      value: L.value
    }) : k(S, !0, L.value), {
      ...Q ? { disabled: L.disabled } : {},
      ...n.progressive ? {
        required: !!L.required,
        min: Fi(L.min),
        max: Fi(L.max),
        minLength: Fi(L.minLength),
        maxLength: Fi(L.maxLength),
        pattern: Fi(L.pattern)
      } : {},
      name: S,
      onChange: W,
      onBlur: W,
      ref: (Y) => {
        if (Y) {
          Xt(S, L), M = K(i, S);
          const V = Oe(Y.value) && Y.querySelectorAll && Y.querySelectorAll("input,select,textarea")[0] || Y, ee = lE(V), I = M._f.refs || [];
          if (ee ? I.find((z) => z === V) : V === M._f.ref)
            return;
          ye(i, S, {
            _f: {
              ...M._f,
              ...ee ? {
                refs: [
                  ...I.filter(Ks),
                  V,
                  ...Array.isArray(K(o, S)) ? [{}] : []
                ],
                ref: { type: V.type, name: S }
              } : { ref: V }
            }
          }), k(S, !1, void 0, V);
        } else
          M = K(i, S, {}), M._f && (M._f.mount = !1), (n.shouldUnregister || L.shouldUnregister) && !(d1(s.array, S) && l.action) && s.unMount.add(S);
      }
    };
  }, dn = () => n.shouldFocusError && ro(i, w, s.mount), Rr = (S) => {
    Ht(S) && (d.state.next({ disabled: S }), ro(i, (L, M) => {
      let Q = S;
      const Y = K(i, M);
      Y && Ht(Y._f.disabled) && (Q || (Q = Y._f.disabled)), L.disabled = Q;
    }, 0, !1));
  }, Xo = (S, L) => async (M) => {
    M && (M.preventDefault && M.preventDefault(), M.persist && M.persist());
    let Q = st(a);
    if (d.state.next({
      isSubmitting: !0
    }), n.resolver) {
      const { errors: Y, values: V } = await G();
      r.errors = Y, Q = V;
    } else
      await H(i);
    je(r.errors, "root"), Pt(r.errors) ? (d.state.next({
      errors: {}
    }), await S(Q, M)) : (L && await L({ ...r.errors }, M), dn(), setTimeout(dn)), d.state.next({
      isSubmitted: !0,
      isSubmitting: !1,
      isSubmitSuccessful: Pt(r.errors),
      submitCount: r.submitCount + 1,
      errors: r.errors
    });
  }, gs = (S, L = {}) => {
    K(i, S) && (Oe(L.defaultValue) ? _(S, st(K(o, S))) : (_(S, L.defaultValue), ye(o, S, st(L.defaultValue))), L.keepTouched || je(r.touchedFields, S), L.keepDirty || (je(r.dirtyFields, S), r.isDirty = L.defaultValue ? q(S, st(K(o, S))) : q()), L.keepError || (je(r.errors, S), c.isValid && y()), d.state.next({ ...r }));
  }, Zo = (S, L = {}) => {
    const M = S ? st(S) : o, Q = st(M), Y = S && !Pt(S) ? Q : o;
    if (L.keepDefaultValues || (o = M), !L.keepValues) {
      if (L.keepDirtyValues)
        for (const V of s.mount)
          K(r.dirtyFields, V) ? ye(Y, V, K(a, V)) : _(V, K(Y, V));
      else {
        if (Ff && Oe(S))
          for (const V of s.mount) {
            const ee = K(i, V);
            if (ee && ee._f) {
              const I = Array.isArray(ee._f.refs) ? ee._f.refs[0] : ee._f.ref;
              if (vl(I)) {
                const z = I.closest("form");
                if (z) {
                  z.reset();
                  break;
                }
              }
            }
          }
        i = {};
      }
      a = e.shouldUnregister ? L.keepDefaultValues ? st(o) : {} : st(Y), d.array.next({
        values: { ...Y }
      }), d.values.next({
        values: { ...Y }
      });
    }
    s = {
      mount: /* @__PURE__ */ new Set(),
      unMount: /* @__PURE__ */ new Set(),
      array: /* @__PURE__ */ new Set(),
      watch: /* @__PURE__ */ new Set(),
      watchAll: !1,
      focus: ""
    }, !l.mount && t(), l.mount = !c.isValid || !!L.keepIsValid, l.watch = !!e.shouldUnregister, d.state.next({
      submitCount: L.keepSubmitCount ? r.submitCount : 0,
      isDirty: L.keepDirty ? r.isDirty : !!(L.keepDefaultValues && !yr(S, o)),
      isSubmitted: L.keepIsSubmitted ? r.isSubmitted : !1,
      dirtyFields: L.keepDirtyValues ? r.dirtyFields : L.keepDefaultValues && S ? Qs(o, S) : {},
      touchedFields: L.keepTouched ? r.touchedFields : {},
      errors: L.keepErrors ? r.errors : {},
      isSubmitSuccessful: L.keepIsSubmitSuccessful ? r.isSubmitSuccessful : !1,
      isSubmitting: !1
    });
  }, Oi = (S, L) => Zo(Wn(S) ? S(a) : S, L);
  return {
    control: {
      register: Xt,
      unregister: at,
      getFieldState: b,
      handleSubmit: Xo,
      setError: ot,
      _executeSchema: G,
      _getWatch: Z,
      _getDirty: q,
      _updateValid: y,
      _removeUnmounted: F,
      _updateFieldArray: g,
      _updateDisabledField: _t,
      _getFieldArray: C,
      _reset: Zo,
      _resetDefaultValues: () => Wn(n.defaultValues) && n.defaultValues().then((S) => {
        Oi(S, n.resetOptions), d.state.next({
          isLoading: !1
        });
      }),
      _updateFormState: (S) => {
        r = {
          ...r,
          ...S
        };
      },
      _disableForm: Rr,
      _subjects: d,
      _proxyFormState: c,
      _setErrors: N,
      get _fields() {
        return i;
      },
      get _formValues() {
        return a;
      },
      get _state() {
        return l;
      },
      set _state(S) {
        l = S;
      },
      get _defaultValues() {
        return o;
      },
      get _names() {
        return s;
      },
      set _names(S) {
        s = S;
      },
      get _formState() {
        return r;
      },
      set _formState(S) {
        r = S;
      },
      get _options() {
        return n;
      },
      set _options(S) {
        n = {
          ...n,
          ...S
        };
      }
    },
    trigger: ne,
    register: Xt,
    handleSubmit: Xo,
    watch: he,
    setValue: _,
    getValues: oe,
    reset: Oi,
    resetField: gs,
    clearErrors: se,
    unregister: at,
    setError: ot,
    setFocus: (S, L = {}) => {
      const M = K(i, S), Q = M && M._f;
      if (Q) {
        const Y = Q.refs ? Q.refs[0] : Q.ref;
        Y.focus && (Y.focus(), L.shouldSelect && Y.select());
      }
    },
    getFieldState: b
  };
}
function C1(e = {}) {
  const t = T.useRef(), n = T.useRef(), [r, i] = T.useState({
    isDirty: !1,
    isValidating: !1,
    isLoading: Wn(e.defaultValues),
    isSubmitted: !1,
    isSubmitting: !1,
    isSubmitSuccessful: !1,
    isValid: !1,
    submitCount: 0,
    dirtyFields: {},
    touchedFields: {},
    errors: e.errors || {},
    disabled: e.disabled || !1,
    defaultValues: Wn(e.defaultValues) ? void 0 : e.defaultValues
  });
  t.current || (t.current = {
    ...pE(e, () => i((a) => ({ ...a }))),
    formState: r
  });
  const o = t.current.control;
  return o._options = e, jf({
    subject: o._subjects.state,
    next: (a) => {
      h1(a, o._proxyFormState, o._updateFormState, !0) && i({ ...o._formState });
    }
  }), T.useEffect(() => o._disableForm(e.disabled), [o, e.disabled]), T.useEffect(() => {
    if (o._proxyFormState.isDirty) {
      const a = o._getDirty();
      a !== r.isDirty && o._subjects.state.next({
        isDirty: a
      });
    }
  }, [o, r.isDirty]), T.useEffect(() => {
    e.values && !yr(e.values, n.current) ? (o._reset(e.values, o._options.resetOptions), n.current = e.values, i((a) => ({ ...a }))) : o._resetDefaultValues();
  }, [e.values, o]), T.useEffect(() => {
    e.errors && o._setErrors(e.errors);
  }, [e.errors, o]), T.useEffect(() => {
    o._state.mount || (o._updateValid(), o._state.mount = !0), o._state.watch && (o._state.watch = !1, o._subjects.state.next({ ...o._formState })), o._removeUnmounted();
  }), t.current.formState = p1(r, o), t.current;
}
function Ba(e) {
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `p-[var(--kivi-inner-gutter)] ${e.className || ""}`,
      children: e.children
    }
  );
}
const P1 = () => {
  const [e, t] = O.useState(null);
  return { avatarMedia: e, getAvatar: async (r) => {
    if (r.trim().length !== 0)
      try {
        const i = await mk.apiMediaObjectsUuidGet(
          r.replace("/api/media_objects/", "")
        );
        t(i || null);
      } catch (i) {
        console.log(i), t(null);
      }
  } };
}, hE = (e) => {
  const { getToken: t } = $o(), [n, r] = O.useState(null), { avatarMedia: i, getAvatar: o } = P1(), [a, l] = O.useState(e.mediaObject || null);
  O.useEffect(() => {
    e.mediaObjectUuid && o(e.mediaObjectUuid);
  }, [e.mediaObjectUuid]), O.useEffect(() => {
    l(i);
  }, [i]), O.useEffect(() => {
    a && s();
  }, [a]);
  const s = async () => {
    if (!a || !a.contentUrl || !a.thumbnailUrl)
      return;
    const u = `https://middleware.kivi.nl${e.thumbnail === !0 ? a.thumbnailUrl : a.contentUrl}`, f = t(), c = {
      method: "GET",
      headers: f ? { Authorization: "Bearer " + f } : void 0
    }, d = await fetch(u, c);
    if (d) {
      const p = await d.blob(), m = URL.createObjectURL(p);
      r(m);
    }
  };
  return n ? /* @__PURE__ */ A.jsx(
    "img",
    {
      src: n,
      className: `${e.className || ""}`,
      alt: `${e.alt || ""}`
    }
  ) : null;
}, Zs = {
  size: {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-28 w-28 mr-4"
  },
  textSize: {
    sm: "text-md",
    md: "text-base",
    lg: "text-base"
  }
};
function kl({
  size: e = "md",
  isLoading: t = !1,
  mediaObjectUuid: n = null,
  ...r
}) {
  const [i, o] = O.useState(r.mediaObject || null), { avatarMedia: a, getAvatar: l } = P1();
  O.useEffect(() => {
    n && l(n);
  }, [n]), O.useEffect(() => {
    o(a);
  }, [a]);
  const s = /* @__PURE__ */ A.jsx(
    "svg",
    {
      className: "size-full bg-blue-50 text-gray-300",
      fill: "currentColor",
      viewBox: "0 0 24 24",
      children: /* @__PURE__ */ A.jsx("path", { d: "M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" })
    }
  );
  return t ? /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `flex items-center gap-x-2 ${r.className || ""}`,
      children: [
        /* @__PURE__ */ A.jsx(
          "figure",
          {
            className: `overflow-hidden rounded-full ${Zs.size[e]}`,
            children: /* @__PURE__ */ A.jsx("div", { className: "size-24 bg-gray-200" })
          }
        ),
        /* @__PURE__ */ A.jsxs("div", { className: "flex flex-col gap-y-1.5 [&>span]:leading-none", children: [
          /* @__PURE__ */ A.jsx("span", { className: "h-4 w-28 bg-gray-200" }),
          /* @__PURE__ */ A.jsx("span", { className: "h-2 w-16 bg-gray-100 text-sm" })
        ] })
      ]
    }
  ) : /* @__PURE__ */ A.jsxs("div", { className: `flex items-center gap-x-2 ${r.className || ""}`, children: [
    /* @__PURE__ */ A.jsxs(
      "figure",
      {
        className: `shrink-0 overflow-hidden rounded-full ${Zs.size[e]}`,
        children: [
          r.src && /* @__PURE__ */ A.jsx("img", { src: r.src, title: r.name, alt: r.name }),
          i && /* @__PURE__ */ A.jsx(
            hE,
            {
              mediaObject: i,
              className: "size-full object-cover",
              alt: r.name,
              thumbnail: !0
            }
          ),
          !r.src && !r.mediaObject && s
        ]
      }
    ),
    (r.name || r.subtitle || r.children) && /* @__PURE__ */ A.jsxs(
      "div",
      {
        className: `flex flex-col gap-y-1.5 [&>span]:leading-none ${Zs.textSize[e]}`,
        children: [
          r.name && /* @__PURE__ */ A.jsx("span", { className: "name", children: r.name }),
          r.subtitle && /* @__PURE__ */ A.jsx("span", { className: "text-sm", children: r.subtitle }),
          r.children
        ]
      }
    )
  ] });
}
function N1({ ...e }) {
  return /* @__PURE__ */ A.jsx("div", { className: `space-y-6 ${e.className || ""}`, children: e.children });
}
const mE = {
  variant: {
    error: "border-red-500 focus:border-red-500 "
  }
}, Vf = T.forwardRef(({ errorMessage: e, error: t, label: n, ...r }, i) => /* @__PURE__ */ A.jsxs("div", { children: [
  n && /* @__PURE__ */ A.jsxs("label", { htmlFor: r.name, children: [
    n,
    r.required && /* @__PURE__ */ A.jsx("span", { className: "relative -top-0.5 ml-0.5 text-red-500", children: "*" })
  ] }),
  /* @__PURE__ */ A.jsx(
    "textarea",
    {
      ref: i,
      id: r.name,
      name: r.name,
      required: r.required,
      rows: r.rows,
      className: `${t ? mE.variant.error : ""}`,
      ...r
    }
  ),
  t && /* @__PURE__ */ A.jsx("span", { className: "ml-3 mt-1 block text-sm italic tracking-wide text-red-500 group-[.is-dark]:text-orange-400", children: e })
] }));
Vf.displayName = "Textarea";
const jh = {
  base: "flex-none w-4 h-4 animate-spin ",
  variant: {
    primary: "text-white ",
    secondary: "text-blue-900 ",
    white: "text-white ",
    gray: "text-gray-400 "
  }
}, O1 = ({
  children: e,
  className: t = "",
  variant: n = "primary"
}) => /* @__PURE__ */ A.jsxs("div", { className: `loader ${t}`, children: [
  /* @__PURE__ */ A.jsxs(
    "svg",
    {
      className: `${jh.variant[n]} ${jh.base}`,
      xmlns: "http://www.w3.org/2000/svg",
      fill: "none",
      viewBox: "0 0 24 24",
      children: [
        /* @__PURE__ */ A.jsx(
          "circle",
          {
            className: "opacity-25",
            cx: "12",
            cy: "12",
            r: "10",
            stroke: "currentColor",
            strokeWidth: "4"
          }
        ),
        /* @__PURE__ */ A.jsx(
          "path",
          {
            className: "opacity-75",
            fill: "currentColor",
            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          }
        )
      ]
    }
  ),
  e && /* @__PURE__ */ A.jsx("span", { className: "ml-2", children: e })
] }), Js = {
  base: "leading-4 antialiased relative inline-flex justify-center text-center font-medium rounded transition-all duration-200 ease-linear items-center box-border align-middle group-[.is-dark]:focus:ring-offset-blue-900 [&.is-loading>*]:opacity-0 [&.is-loading>.loader]:opacity-100 disabled:opacity-50 disabled:pointer-events-none",
  size: {
    sm: "text-sm px-3 py-2 tracking-wide",
    md: "text-sm px-6 py-3 md:text-base tracking-[.015em]"
  },
  variant: {
    primary: "bg-blue-900 hover:bg-blue-900/80 text-white border border-blue-900",
    secondary: "bg-blue-500 hover:bg-blue-550 text-blue-900 border border-blue-500",
    tertiary: "bg-orange-500 hover:bg-orange-900 text-white border border-orange-500",
    white: "bg-white text-blue-900 hover:bg-blue-50 border border-white",
    ghost: "bg-transparent text-blue-900 hover:bg-transparent hover:text-orange-500",
    outline: "bg-transparent text-blue-900 border border-blue-900 hover:border-bg-blue-900/80 hover:bg-blue-900/5",
    danger: "bg-red-600 hover:bg-red-700/80 text-white border border-red-600",
    widget: "bg-[var(--reactions-primary)] hover:bg-[var(--reactions-primary)]/80 text-white border border-[--reactions-primary]"
  }
};
function T1({
  size: e = "md",
  type: t = "button",
  loading: n = !1,
  variant: r = "primary",
  ...i
}) {
  return /* @__PURE__ */ A.jsxs(
    "button",
    {
      title: i.label,
      type: t,
      disabled: i.disabled,
      onClick: i.onClick,
      className: `
				${Js.base}
				${Js.variant[r]}
				${Js.size[e]}
				${i.className}
				${n ? "is-loading group" : ""}
			`,
      children: [
        n && /* @__PURE__ */ A.jsx(O1, { className: "absolute" }),
        i.children,
        /* @__PURE__ */ A.jsx("span", { children: i.label })
      ]
    }
  );
}
function gE() {
  if (console && console.warn) {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
      t[n] = arguments[n];
    typeof t[0] == "string" && (t[0] = `react-i18next:: ${t[0]}`), console.warn(...t);
  }
}
const $h = {};
function mc() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  typeof t[0] == "string" && $h[t[0]] || (typeof t[0] == "string" && ($h[t[0]] = /* @__PURE__ */ new Date()), gE(...t));
}
const I1 = (e, t) => () => {
  if (e.isInitialized)
    t();
  else {
    const n = () => {
      setTimeout(() => {
        e.off("initialized", n);
      }, 0), t();
    };
    e.on("initialized", n);
  }
};
function Uh(e, t, n) {
  e.loadNamespaces(t, I1(e, n));
}
function Bh(e, t, n, r) {
  typeof n == "string" && (n = [n]), n.forEach((i) => {
    e.options.ns.indexOf(i) < 0 && e.options.ns.push(i);
  }), e.loadLanguages(t, I1(e, r));
}
function yE(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  const r = t.languages[0], i = t.options ? t.options.fallbackLng : !1, o = t.languages[t.languages.length - 1];
  if (r.toLowerCase() === "cimode")
    return !0;
  const a = (l, s) => {
    const u = t.services.backendConnector.state[`${l}|${s}`];
    return u === -1 || u === 2;
  };
  return n.bindI18n && n.bindI18n.indexOf("languageChanging") > -1 && t.services.backendConnector.backend && t.isLanguageChangingTo && !a(t.isLanguageChangingTo, e) ? !1 : !!(t.hasResourceBundle(r, e) || !t.services.backendConnector.backend || t.options.resources && !t.options.partialBundledLanguages || a(r, e) && (!i || a(o, e)));
}
function vE(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  return !t.languages || !t.languages.length ? (mc("i18n.languages were undefined or empty", t.languages), !0) : t.options.ignoreJSONStructure !== void 0 ? t.hasLoadedNamespace(e, {
    lng: n.lng,
    precheck: (i, o) => {
      if (n.bindI18n && n.bindI18n.indexOf("languageChanging") > -1 && i.services.backendConnector.backend && i.isLanguageChangingTo && !o(i.isLanguageChangingTo, e))
        return !1;
    }
  }) : yE(e, t, n);
}
const wE = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g, bE = {
  "&amp;": "&",
  "&#38;": "&",
  "&lt;": "<",
  "&#60;": "<",
  "&gt;": ">",
  "&#62;": ">",
  "&apos;": "'",
  "&#39;": "'",
  "&quot;": '"',
  "&#34;": '"',
  "&nbsp;": " ",
  "&#160;": " ",
  "&copy;": "©",
  "&#169;": "©",
  "&reg;": "®",
  "&#174;": "®",
  "&hellip;": "…",
  "&#8230;": "…",
  "&#x2F;": "/",
  "&#47;": "/"
}, xE = (e) => bE[e], kE = (e) => e.replace(wE, xE);
let gc = {
  bindI18n: "languageChanged",
  bindI18nStore: "",
  transEmptyNodeValue: "",
  transSupportBasicHtmlNodes: !0,
  transWrapTextNodes: "",
  transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
  useSuspense: !0,
  unescape: kE
};
function EE() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  gc = {
    ...gc,
    ...e
  };
}
function SE() {
  return gc;
}
let A1;
function CE(e) {
  A1 = e;
}
function PE() {
  return A1;
}
const NE = {
  type: "3rdParty",
  init(e) {
    EE(e.options.react), CE(e);
  }
}, OE = O.createContext();
class TE {
  constructor() {
    this.usedNamespaces = {};
  }
  addUsedNamespaces(t) {
    t.forEach((n) => {
      this.usedNamespaces[n] || (this.usedNamespaces[n] = !0);
    });
  }
  getUsedNamespaces() {
    return Object.keys(this.usedNamespaces);
  }
}
const IE = (e, t) => {
  const n = O.useRef();
  return O.useEffect(() => {
    n.current = t ? n.current : e;
  }, [e, t]), n.current;
};
function Ho(e) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  const {
    i18n: n
  } = t, {
    i18n: r,
    defaultNS: i
  } = O.useContext(OE) || {}, o = n || r || PE();
  if (o && !o.reportNamespaces && (o.reportNamespaces = new TE()), !o) {
    mc("You will need to pass in an i18next instance by using initReactI18next");
    const g = (N, k) => typeof k == "string" ? k : k && typeof k == "object" && typeof k.defaultValue == "string" ? k.defaultValue : Array.isArray(N) ? N[N.length - 1] : N, x = [g, {}, !1];
    return x.t = g, x.i18n = {}, x.ready = !1, x;
  }
  o.options.react && o.options.react.wait !== void 0 && mc("It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.");
  const a = {
    ...SE(),
    ...o.options.react,
    ...t
  }, {
    useSuspense: l,
    keyPrefix: s
  } = a;
  let u = e || i || o.options && o.options.defaultNS;
  u = typeof u == "string" ? [u] : u || ["translation"], o.reportNamespaces.addUsedNamespaces && o.reportNamespaces.addUsedNamespaces(u);
  const f = (o.isInitialized || o.initializedStoreOnce) && u.every((g) => vE(g, o, a));
  function c() {
    return o.getFixedT(t.lng || null, a.nsMode === "fallback" ? u : u[0], s);
  }
  const [d, p] = O.useState(c);
  let m = u.join();
  t.lng && (m = `${t.lng}${m}`);
  const v = IE(m), E = O.useRef(!0);
  O.useEffect(() => {
    const {
      bindI18n: g,
      bindI18nStore: x
    } = a;
    E.current = !0, !f && !l && (t.lng ? Bh(o, t.lng, u, () => {
      E.current && p(c);
    }) : Uh(o, u, () => {
      E.current && p(c);
    })), f && v && v !== m && E.current && p(c);
    function N() {
      E.current && p(c);
    }
    return g && o && o.on(g, N), x && o && o.store.on(x, N), () => {
      E.current = !1, g && o && g.split(" ").forEach((k) => o.off(k, N)), x && o && x.split(" ").forEach((k) => o.store.off(k, N));
    };
  }, [o, m]);
  const y = O.useRef(!0);
  O.useEffect(() => {
    E.current && !y.current && p(c), y.current = !1;
  }, [o, s]);
  const h = [d, o, f];
  if (h.t = d, h.i18n = o, h.ready = f, f || !f && !l)
    return h;
  throw new Promise((g) => {
    t.lng ? Bh(o, t.lng, u, () => g()) : Uh(o, u, () => g());
  });
}
function AE(e) {
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `flex p-[var(--kivi-inner-gutter)] [&+div]:pt-0 ${e.className || ""}`,
      children: e.children
    }
  );
}
const LE = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M236,200a12,12,0,0,1-24,0,84.09,84.09,0,0,0-84-84H61l27.52,27.51a12,12,0,0,1-17,17l-48-48a12,12,0,0,1,0-17l48-48a12,12,0,0,1,17,17L61,92h67A108.12,108.12,0,0,1,236,200Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M80,56v96L32,104Z", opacity: "0.2" }), /* @__PURE__ */ T.createElement("path", { d: "M128,96H88V56a8,8,0,0,0-13.66-5.66l-48,48a8,8,0,0,0,0,11.32l48,48A8,8,0,0,0,88,152V112h40a88.1,88.1,0,0,1,88,88,8,8,0,0,0,16,0A104.11,104.11,0,0,0,128,96ZM72,132.69,43.31,104,72,75.31Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M232,200a8,8,0,0,1-16,0,88.1,88.1,0,0,0-88-88H88v40a8,8,0,0,1-13.66,5.66l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,88,56V96h40A104.11,104.11,0,0,1,232,200Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M230,200a6,6,0,0,1-12,0,90.1,90.1,0,0,0-90-90H46.49l37.75,37.76a6,6,0,1,1-8.48,8.48l-48-48a6,6,0,0,1,0-8.48l48-48a6,6,0,0,1,8.48,8.48L46.49,98H128A102.12,102.12,0,0,1,230,200Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M232,200a8,8,0,0,1-16,0,88.1,88.1,0,0,0-88-88H51.31l34.35,34.34a8,8,0,0,1-11.32,11.32l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,85.66,61.66L51.31,96H128A104.11,104.11,0,0,1,232,200Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M228,200a4,4,0,0,1-8,0,92.1,92.1,0,0,0-92-92H41.66l41.17,41.17a4,4,0,0,1-5.66,5.66l-48-48a4,4,0,0,1,0-5.66l48-48a4,4,0,0,1,5.66,5.66L41.66,100H128A100.11,100.11,0,0,1,228,200Z" }))
  ]
]), RE = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M192,64V168L88,64Z", opacity: "0.2" }), /* @__PURE__ */ T.createElement("path", { d: "M192,56H88a8,8,0,0,0-5.66,13.66L128.69,116,58.34,186.34a8,8,0,0,0,11.32,11.32L140,127.31l46.34,46.35A8,8,0,0,0,200,168V64A8,8,0,0,0,192,56Zm-8,92.69-38.34-38.34h0L107.31,72H184Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M198,64V168a6,6,0,0,1-12,0V78.48L68.24,196.24a6,6,0,0,1-8.48-8.48L177.52,70H88a6,6,0,0,1,0-12H192A6,6,0,0,1,198,64Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M196,64V168a4,4,0,0,1-8,0V73.66L66.83,194.83a4,4,0,0,1-5.66-5.66L182.34,68H88a4,4,0,0,1,0-8H192A4,4,0,0,1,196,64Z" }))
  ]
]), DE = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M160,48V208L80,128Z", opacity: "0.2" }), /* @__PURE__ */ T.createElement("path", { d: "M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z" }))
  ]
]), _E = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M176,128,96,208V48Z", opacity: "0.2" }), /* @__PURE__ */ T.createElement("path", { d: "M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z" }))
  ]
]), ME = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,40a8,8,0,1,1,8-8A8,8,0,0,1,128,136Zm0-56A32,32,0,1,0,96,48,32,32,0,0,0,128,80Zm0-40a8,8,0,1,1-8,8A8,8,0,0,1,128,40Zm0,136a32,32,0,1,0,32,32A32,32,0,0,0,128,176Zm0,40a8,8,0,1,1,8-8A8,8,0,0,1,128,216Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement(
      "path",
      {
        d: "M152,128a24,24,0,1,1-24-24A24,24,0,0,1,152,128ZM128,72a24,24,0,1,0-24-24A24,24,0,0,0,128,72Zm0,112a24,24,0,1,0,24,24A24,24,0,0,0,128,184Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ T.createElement("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144Zm0-64A32,32,0,1,0,96,48,32,32,0,0,0,128,80Zm0-48a16,16,0,1,1-16,16A16,16,0,0,1,128,32Zm0,144a32,32,0,1,0,32,32A32,32,0,0,0,128,176Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,224Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M156,128a28,28,0,1,1-28-28A28,28,0,0,1,156,128ZM128,76a28,28,0,1,0-28-28A28,28,0,0,0,128,76Zm0,104a28,28,0,1,0,28,28A28,28,0,0,0,128,180Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M128,98a30,30,0,1,0,30,30A30,30,0,0,0,128,98Zm0,48a18,18,0,1,1,18-18A18,18,0,0,1,128,146Zm0-68A30,30,0,1,0,98,48,30,30,0,0,0,128,78Zm0-48a18,18,0,1,1-18,18A18,18,0,0,1,128,30Zm0,148a30,30,0,1,0,30,30A30,30,0,0,0,128,178Zm0,48a18,18,0,1,1,18-18A18,18,0,0,1,128,226Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144Zm0-64A32,32,0,1,0,96,48,32,32,0,0,0,128,80Zm0-48a16,16,0,1,1-16,16A16,16,0,0,1,128,32Zm0,144a32,32,0,1,0,32,32A32,32,0,0,0,128,176Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,224Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement("path", { d: "M128,100a28,28,0,1,0,28,28A28,28,0,0,0,128,100Zm0,48a20,20,0,1,1,20-20A20,20,0,0,1,128,148Zm0-72a28,28,0,1,0-28-28A28,28,0,0,0,128,76Zm0-48a20,20,0,1,1-20,20A20,20,0,0,1,128,28Zm0,152a28,28,0,1,0,28,28A28,28,0,0,0,128,180Zm0,48a20,20,0,1,1,20-20A20,20,0,0,1,128,228Z" }))
  ]
]), FE = O.createContext({
  color: "currentColor",
  size: "1em",
  weight: "regular",
  mirrored: !1
});
var zE = Object.defineProperty, El = Object.getOwnPropertySymbols, L1 = Object.prototype.hasOwnProperty, R1 = Object.prototype.propertyIsEnumerable, Vh = (e, t, n) => t in e ? zE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Hh = (e, t) => {
  for (var n in t || (t = {}))
    L1.call(t, n) && Vh(e, n, t[n]);
  if (El)
    for (var n of El(t))
      R1.call(t, n) && Vh(e, n, t[n]);
  return e;
}, Wh = (e, t) => {
  var n = {};
  for (var r in e)
    L1.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && El)
    for (var r of El(e))
      t.indexOf(r) < 0 && R1.call(e, r) && (n[r] = e[r]);
  return n;
};
const D1 = O.forwardRef((e, t) => {
  const n = e, {
    alt: r,
    color: i,
    size: o,
    weight: a,
    mirrored: l,
    children: s,
    weights: u
  } = n, f = Wh(n, [
    "alt",
    "color",
    "size",
    "weight",
    "mirrored",
    "children",
    "weights"
  ]), c = O.useContext(FE), {
    color: d = "currentColor",
    size: p,
    weight: m = "regular",
    mirrored: v = !1
  } = c, E = Wh(c, [
    "color",
    "size",
    "weight",
    "mirrored"
  ]);
  return /* @__PURE__ */ T.createElement(
    "svg",
    Hh(Hh({
      ref: t,
      xmlns: "http://www.w3.org/2000/svg",
      width: o ?? p,
      height: o ?? p,
      fill: i ?? d,
      viewBox: "0 0 256 256",
      transform: l || v ? "scale(-1, 1)" : void 0
    }, E), f),
    !!r && /* @__PURE__ */ T.createElement("title", null, r),
    s,
    u.get(a ?? m)
  );
});
D1.displayName = "IconBase";
const Wo = D1;
var jE = Object.defineProperty, $E = Object.defineProperties, UE = Object.getOwnPropertyDescriptors, qh = Object.getOwnPropertySymbols, BE = Object.prototype.hasOwnProperty, VE = Object.prototype.propertyIsEnumerable, Gh = (e, t, n) => t in e ? jE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, HE = (e, t) => {
  for (var n in t || (t = {}))
    BE.call(t, n) && Gh(e, n, t[n]);
  if (qh)
    for (var n of qh(t))
      VE.call(t, n) && Gh(e, n, t[n]);
  return e;
}, WE = (e, t) => $E(e, UE(t));
const _1 = O.forwardRef((e, t) => /* @__PURE__ */ T.createElement(Wo, WE(HE({ ref: t }, e), { weights: LE })));
_1.displayName = "ArrowBendUpLeft";
var qE = Object.defineProperty, GE = Object.defineProperties, YE = Object.getOwnPropertyDescriptors, Yh = Object.getOwnPropertySymbols, KE = Object.prototype.hasOwnProperty, QE = Object.prototype.propertyIsEnumerable, Kh = (e, t, n) => t in e ? qE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, XE = (e, t) => {
  for (var n in t || (t = {}))
    KE.call(t, n) && Kh(e, n, t[n]);
  if (Yh)
    for (var n of Yh(t))
      QE.call(t, n) && Kh(e, n, t[n]);
  return e;
}, ZE = (e, t) => GE(e, YE(t));
const M1 = O.forwardRef((e, t) => /* @__PURE__ */ T.createElement(Wo, ZE(XE({ ref: t }, e), { weights: RE })));
M1.displayName = "ArrowUpRight";
var JE = Object.defineProperty, eS = Object.defineProperties, tS = Object.getOwnPropertyDescriptors, Qh = Object.getOwnPropertySymbols, nS = Object.prototype.hasOwnProperty, rS = Object.prototype.propertyIsEnumerable, Xh = (e, t, n) => t in e ? JE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, iS = (e, t) => {
  for (var n in t || (t = {}))
    nS.call(t, n) && Xh(e, n, t[n]);
  if (Qh)
    for (var n of Qh(t))
      rS.call(t, n) && Xh(e, n, t[n]);
  return e;
}, oS = (e, t) => eS(e, tS(t));
const F1 = O.forwardRef((e, t) => /* @__PURE__ */ T.createElement(Wo, oS(iS({ ref: t }, e), { weights: DE })));
F1.displayName = "CaretLeft";
var aS = Object.defineProperty, lS = Object.defineProperties, sS = Object.getOwnPropertyDescriptors, Zh = Object.getOwnPropertySymbols, uS = Object.prototype.hasOwnProperty, cS = Object.prototype.propertyIsEnumerable, Jh = (e, t, n) => t in e ? aS(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, fS = (e, t) => {
  for (var n in t || (t = {}))
    uS.call(t, n) && Jh(e, n, t[n]);
  if (Zh)
    for (var n of Zh(t))
      cS.call(t, n) && Jh(e, n, t[n]);
  return e;
}, dS = (e, t) => lS(e, sS(t));
const z1 = O.forwardRef((e, t) => /* @__PURE__ */ T.createElement(Wo, dS(fS({ ref: t }, e), { weights: _E })));
z1.displayName = "CaretRight";
var pS = Object.defineProperty, hS = Object.defineProperties, mS = Object.getOwnPropertyDescriptors, em = Object.getOwnPropertySymbols, gS = Object.prototype.hasOwnProperty, yS = Object.prototype.propertyIsEnumerable, tm = (e, t, n) => t in e ? pS(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, vS = (e, t) => {
  for (var n in t || (t = {}))
    gS.call(t, n) && tm(e, n, t[n]);
  if (em)
    for (var n of em(t))
      yS.call(t, n) && tm(e, n, t[n]);
  return e;
}, wS = (e, t) => hS(e, mS(t));
const j1 = O.forwardRef((e, t) => /* @__PURE__ */ T.createElement(Wo, wS(vS({ ref: t }, e), { weights: ME })));
j1.displayName = "DotsThreeOutlineVertical";
const ya = {
  base: "font-medium group/button antialiased relative hover:decoration-transparent inline-flex gap-1.5 transition-colors duration-200 ease-linear items-center box-border align-middle border-transparent group-[.is-dark]:focus:ring-offset-blue-900 ",
  arrow: "transition-transform duration-200 ease-linear text-lg group-hover/button:rotate-45 [&+span]:w-[calc(100%_-_24px)] ",
  variant: {
    primary: "text-blue-900 [&>span]:bg-blue-900",
    secondary: "text-orange-500 [&>span]:bg-orange-500",
    white: "text-white [&>span]:bg-white",
    widget: "text-[var(--reactions-primary)] [&>span]:bg-[var(--reactions-primary)]"
  },
  size: {
    sm: "text-sm tracking-wide",
    md: "text-sm md:text-base tracking-[.015em]"
  }
}, bS = ({
  arrow: e,
  className: t = "",
  label: n,
  onClick: r,
  type: i = "button",
  variant: o = "secondary",
  size: a = "md",
  ...l
}) => /* @__PURE__ */ A.jsxs(
  "button",
  {
    title: n,
    type: i,
    onClick: r,
    className: `
				${ya.base}
				${ya.variant[o]}
				${ya.size[a]}
				${t}
			`,
    ...l,
    children: [
      n,
      e && /* @__PURE__ */ A.jsx(M1, { className: `${ya.arrow}` }),
      /* @__PURE__ */ A.jsx(
        "span",
        {
          className: "absolute -bottom-0.5 left-0 block h-px w-full scale-x-100 transition-transform duration-400 group-hover/button:scale-x-0"
        }
      )
    ]
  }
);
function nm(e) {
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `flex p-[var(--kivi-inner-gutter)] ${e.className || ""}`,
      children: e.children
    }
  );
}
function Et(e) {
  const t = Object.prototype.toString.call(e);
  return e instanceof Date || typeof e == "object" && t === "[object Date]" ? new e.constructor(+e) : typeof e == "number" || t === "[object Number]" || typeof e == "string" || t === "[object String]" ? new Date(e) : /* @__PURE__ */ new Date(NaN);
}
function Nr(e, t) {
  return e instanceof Date ? new e.constructor(t) : new Date(t);
}
const $1 = 6048e5, xS = 864e5;
let kS = {};
function qo() {
  return kS;
}
function Po(e, t) {
  var l, s, u, f;
  const n = qo(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((s = (l = t == null ? void 0 : t.locale) == null ? void 0 : l.options) == null ? void 0 : s.weekStartsOn) ?? n.weekStartsOn ?? ((f = (u = n.locale) == null ? void 0 : u.options) == null ? void 0 : f.weekStartsOn) ?? 0, i = Et(e), o = i.getDay(), a = (o < r ? 7 : 0) + o - r;
  return i.setDate(i.getDate() - a), i.setHours(0, 0, 0, 0), i;
}
function Sl(e) {
  return Po(e, { weekStartsOn: 1 });
}
function U1(e) {
  const t = Et(e), n = t.getFullYear(), r = Nr(e, 0);
  r.setFullYear(n + 1, 0, 4), r.setHours(0, 0, 0, 0);
  const i = Sl(r), o = Nr(e, 0);
  o.setFullYear(n, 0, 4), o.setHours(0, 0, 0, 0);
  const a = Sl(o);
  return t.getTime() >= i.getTime() ? n + 1 : t.getTime() >= a.getTime() ? n : n - 1;
}
function rm(e) {
  const t = Et(e);
  return t.setHours(0, 0, 0, 0), t;
}
function im(e) {
  const t = Et(e), n = new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
  return n.setUTCFullYear(t.getFullYear()), +e - +n;
}
function B1(e, t) {
  const n = rm(e), r = rm(t), i = +n - im(n), o = +r - im(r);
  return Math.round((i - o) / xS);
}
function ES(e) {
  const t = U1(e), n = Nr(e, 0);
  return n.setFullYear(t, 0, 4), n.setHours(0, 0, 0, 0), Sl(n);
}
function SS(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function CS(e) {
  if (!SS(e) && typeof e != "number")
    return !1;
  const t = Et(e);
  return !isNaN(Number(t));
}
function PS(e) {
  const t = Et(e), n = Nr(e, 0);
  return n.setFullYear(t.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
const NS = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, OS = (e, t, n) => {
  let r;
  const i = NS[e];
  return typeof i == "string" ? r = i : t === 1 ? r = i.one : r = i.other.replace("{{count}}", t.toString()), n != null && n.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function ui(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const TS = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, IS = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, AS = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, LS = {
  date: ui({
    formats: TS,
    defaultWidth: "full"
  }),
  time: ui({
    formats: IS,
    defaultWidth: "full"
  }),
  dateTime: ui({
    formats: AS,
    defaultWidth: "full"
  })
}, RS = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, DS = (e, t, n, r) => RS[e];
function on(e) {
  return (t, n) => {
    const r = n != null && n.context ? String(n.context) : "standalone";
    let i;
    if (r === "formatting" && e.formattingValues) {
      const a = e.defaultFormattingWidth || e.defaultWidth, l = n != null && n.width ? String(n.width) : a;
      i = e.formattingValues[l] || e.formattingValues[a];
    } else {
      const a = e.defaultWidth, l = n != null && n.width ? String(n.width) : e.defaultWidth;
      i = e.values[l] || e.values[a];
    }
    const o = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[o];
  };
}
const _S = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, MS = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, FS = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, zS = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, jS = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, $S = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, US = (e, t) => {
  const n = Number(e), r = n % 100;
  if (r > 20 || r < 10)
    switch (r % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd";
    }
  return n + "th";
}, BS = {
  ordinalNumber: US,
  era: on({
    values: _S,
    defaultWidth: "wide"
  }),
  quarter: on({
    values: MS,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: on({
    values: FS,
    defaultWidth: "wide"
  }),
  day: on({
    values: zS,
    defaultWidth: "wide"
  }),
  dayPeriod: on({
    values: jS,
    defaultWidth: "wide",
    formattingValues: $S,
    defaultFormattingWidth: "wide"
  })
};
function an(e) {
  return (t, n = {}) => {
    const r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], o = t.match(i);
    if (!o)
      return null;
    const a = o[0], l = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], s = Array.isArray(l) ? HS(l, (c) => c.test(a)) : (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      VS(l, (c) => c.test(a))
    );
    let u;
    u = e.valueCallback ? e.valueCallback(s) : s, u = n.valueCallback ? (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      n.valueCallback(u)
    ) : u;
    const f = t.slice(a.length);
    return { value: u, rest: f };
  };
}
function VS(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function HS(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function V1(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern);
    if (!r)
      return null;
    const i = r[0], o = t.match(e.parsePattern);
    if (!o)
      return null;
    let a = e.valueCallback ? e.valueCallback(o[0]) : o[0];
    a = n.valueCallback ? n.valueCallback(a) : a;
    const l = t.slice(i.length);
    return { value: a, rest: l };
  };
}
const WS = /^(\d+)(th|st|nd|rd)?/i, qS = /\d+/i, GS = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, YS = {
  any: [/^b/i, /^(a|c)/i]
}, KS = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, QS = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, XS = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, ZS = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, JS = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, e2 = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, t2 = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, n2 = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, r2 = {
  ordinalNumber: V1({
    matchPattern: WS,
    parsePattern: qS,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: an({
    matchPatterns: GS,
    defaultMatchWidth: "wide",
    parsePatterns: YS,
    defaultParseWidth: "any"
  }),
  quarter: an({
    matchPatterns: KS,
    defaultMatchWidth: "wide",
    parsePatterns: QS,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: an({
    matchPatterns: XS,
    defaultMatchWidth: "wide",
    parsePatterns: ZS,
    defaultParseWidth: "any"
  }),
  day: an({
    matchPatterns: JS,
    defaultMatchWidth: "wide",
    parsePatterns: e2,
    defaultParseWidth: "any"
  }),
  dayPeriod: an({
    matchPatterns: t2,
    defaultMatchWidth: "any",
    parsePatterns: n2,
    defaultParseWidth: "any"
  })
}, H1 = {
  code: "en-US",
  formatDistance: OS,
  formatLong: LS,
  formatRelative: DS,
  localize: BS,
  match: r2,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function i2(e) {
  const t = Et(e);
  return B1(t, PS(t)) + 1;
}
function o2(e) {
  const t = Et(e), n = +Sl(t) - +ES(t);
  return Math.round(n / $1) + 1;
}
function W1(e, t) {
  var f, c, d, p;
  const n = Et(e), r = n.getFullYear(), i = qo(), o = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((c = (f = t == null ? void 0 : t.locale) == null ? void 0 : f.options) == null ? void 0 : c.firstWeekContainsDate) ?? i.firstWeekContainsDate ?? ((p = (d = i.locale) == null ? void 0 : d.options) == null ? void 0 : p.firstWeekContainsDate) ?? 1, a = Nr(e, 0);
  a.setFullYear(r + 1, 0, o), a.setHours(0, 0, 0, 0);
  const l = Po(a, t), s = Nr(e, 0);
  s.setFullYear(r, 0, o), s.setHours(0, 0, 0, 0);
  const u = Po(s, t);
  return n.getTime() >= l.getTime() ? r + 1 : n.getTime() >= u.getTime() ? r : r - 1;
}
function a2(e, t) {
  var l, s, u, f;
  const n = qo(), r = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((s = (l = t == null ? void 0 : t.locale) == null ? void 0 : l.options) == null ? void 0 : s.firstWeekContainsDate) ?? n.firstWeekContainsDate ?? ((f = (u = n.locale) == null ? void 0 : u.options) == null ? void 0 : f.firstWeekContainsDate) ?? 1, i = W1(e, t), o = Nr(e, 0);
  return o.setFullYear(i, 0, r), o.setHours(0, 0, 0, 0), Po(o, t);
}
function l2(e, t) {
  const n = Et(e), r = +Po(n, t) - +a2(n, t);
  return Math.round(r / $1) + 1;
}
function de(e, t) {
  const n = e < 0 ? "-" : "", r = Math.abs(e).toString().padStart(t, "0");
  return n + r;
}
const Dn = {
  // Year
  y(e, t) {
    const n = e.getFullYear(), r = n > 0 ? n : 1 - n;
    return de(t === "yy" ? r % 100 : r, t.length);
  },
  // Month
  M(e, t) {
    const n = e.getMonth();
    return t === "M" ? String(n + 1) : de(n + 1, 2);
  },
  // Day of the month
  d(e, t) {
    return de(e.getDate(), t.length);
  },
  // AM or PM
  a(e, t) {
    const n = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.toUpperCase();
      case "aaa":
        return n;
      case "aaaaa":
        return n[0];
      case "aaaa":
      default:
        return n === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(e, t) {
    return de(e.getHours() % 12 || 12, t.length);
  },
  // Hour [0-23]
  H(e, t) {
    return de(e.getHours(), t.length);
  },
  // Minute
  m(e, t) {
    return de(e.getMinutes(), t.length);
  },
  // Second
  s(e, t) {
    return de(e.getSeconds(), t.length);
  },
  // Fraction of second
  S(e, t) {
    const n = t.length, r = e.getMilliseconds(), i = Math.trunc(
      r * Math.pow(10, n - 3)
    );
    return de(i, t.length);
  }
}, Fr = {
  am: "am",
  pm: "pm",
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
}, om = {
  // Era
  G: function(e, t, n) {
    const r = e.getFullYear() > 0 ? 1 : 0;
    switch (t) {
      case "G":
      case "GG":
      case "GGG":
        return n.era(r, { width: "abbreviated" });
      case "GGGGG":
        return n.era(r, { width: "narrow" });
      case "GGGG":
      default:
        return n.era(r, { width: "wide" });
    }
  },
  // Year
  y: function(e, t, n) {
    if (t === "yo") {
      const r = e.getFullYear(), i = r > 0 ? r : 1 - r;
      return n.ordinalNumber(i, { unit: "year" });
    }
    return Dn.y(e, t);
  },
  // Local week-numbering year
  Y: function(e, t, n, r) {
    const i = W1(e, r), o = i > 0 ? i : 1 - i;
    if (t === "YY") {
      const a = o % 100;
      return de(a, 2);
    }
    return t === "Yo" ? n.ordinalNumber(o, { unit: "year" }) : de(o, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const n = U1(e);
    return de(n, t.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(e, t) {
    const n = e.getFullYear();
    return de(n, t.length);
  },
  // Quarter
  Q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      case "Q":
        return String(r);
      case "QQ":
        return de(r, 2);
      case "Qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      case "QQQ":
        return n.quarter(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "QQQQQ":
        return n.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return n.quarter(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      case "q":
        return String(r);
      case "qq":
        return de(r, 2);
      case "qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      case "qqq":
        return n.quarter(r, {
          width: "abbreviated",
          context: "standalone"
        });
      case "qqqqq":
        return n.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return n.quarter(r, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      case "M":
      case "MM":
        return Dn.M(e, t);
      case "Mo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      case "MMM":
        return n.month(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "MMMMM":
        return n.month(r, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return n.month(r, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      case "L":
        return String(r + 1);
      case "LL":
        return de(r + 1, 2);
      case "Lo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      case "LLL":
        return n.month(r, {
          width: "abbreviated",
          context: "standalone"
        });
      case "LLLLL":
        return n.month(r, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return n.month(r, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(e, t, n, r) {
    const i = l2(e, r);
    return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : de(i, t.length);
  },
  // ISO week of year
  I: function(e, t, n) {
    const r = o2(e);
    return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : de(r, t.length);
  },
  // Day of the month
  d: function(e, t, n) {
    return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : Dn.d(e, t);
  },
  // Day of year
  D: function(e, t, n) {
    const r = i2(e);
    return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : de(r, t.length);
  },
  // Day of week
  E: function(e, t, n) {
    const r = e.getDay();
    switch (t) {
      case "E":
      case "EE":
      case "EEE":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "EEEEE":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      case "EEEE":
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(e, t, n, r) {
    const i = e.getDay(), o = (i - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      case "e":
        return String(o);
      case "ee":
        return de(o, 2);
      case "eo":
        return n.ordinalNumber(o, { unit: "day" });
      case "eee":
        return n.day(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "eeeee":
        return n.day(i, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return n.day(i, {
          width: "short",
          context: "formatting"
        });
      case "eeee":
      default:
        return n.day(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(e, t, n, r) {
    const i = e.getDay(), o = (i - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      case "c":
        return String(o);
      case "cc":
        return de(o, t.length);
      case "co":
        return n.ordinalNumber(o, { unit: "day" });
      case "ccc":
        return n.day(i, {
          width: "abbreviated",
          context: "standalone"
        });
      case "ccccc":
        return n.day(i, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return n.day(i, {
          width: "short",
          context: "standalone"
        });
      case "cccc":
      default:
        return n.day(i, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(e, t, n) {
    const r = e.getDay(), i = r === 0 ? 7 : r;
    switch (t) {
      case "i":
        return String(i);
      case "ii":
        return de(i, t.length);
      case "io":
        return n.ordinalNumber(i, { unit: "day" });
      case "iii":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "iiiii":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      case "iiiiii":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      case "iiii":
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(e, t, n) {
    const i = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return n.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return n.dayPeriod(i, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return n.dayPeriod(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(e, t, n) {
    const r = e.getHours();
    let i;
    switch (r === 12 ? i = Fr.noon : r === 0 ? i = Fr.midnight : i = r / 12 >= 1 ? "pm" : "am", t) {
      case "b":
      case "bb":
        return n.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return n.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return n.dayPeriod(i, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return n.dayPeriod(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(e, t, n) {
    const r = e.getHours();
    let i;
    switch (r >= 17 ? i = Fr.evening : r >= 12 ? i = Fr.afternoon : r >= 4 ? i = Fr.morning : i = Fr.night, t) {
      case "B":
      case "BB":
      case "BBB":
        return n.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return n.dayPeriod(i, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return n.dayPeriod(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(e, t, n) {
    if (t === "ho") {
      let r = e.getHours() % 12;
      return r === 0 && (r = 12), n.ordinalNumber(r, { unit: "hour" });
    }
    return Dn.h(e, t);
  },
  // Hour [0-23]
  H: function(e, t, n) {
    return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : Dn.H(e, t);
  },
  // Hour [0-11]
  K: function(e, t, n) {
    const r = e.getHours() % 12;
    return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : de(r, t.length);
  },
  // Hour [1-24]
  k: function(e, t, n) {
    let r = e.getHours();
    return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : de(r, t.length);
  },
  // Minute
  m: function(e, t, n) {
    return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : Dn.m(e, t);
  },
  // Second
  s: function(e, t, n) {
    return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : Dn.s(e, t);
  },
  // Fraction of second
  S: function(e, t) {
    return Dn.S(e, t);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(e, t, n) {
    const r = e.getTimezoneOffset();
    if (r === 0)
      return "Z";
    switch (t) {
      case "X":
        return lm(r);
      case "XXXX":
      case "XX":
        return dr(r);
      case "XXXXX":
      case "XXX":
      default:
        return dr(r, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      case "x":
        return lm(r);
      case "xxxx":
      case "xx":
        return dr(r);
      case "xxxxx":
      case "xxx":
      default:
        return dr(r, ":");
    }
  },
  // Timezone (GMT)
  O: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + am(r, ":");
      case "OOOO":
      default:
        return "GMT" + dr(r, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + am(r, ":");
      case "zzzz":
      default:
        return "GMT" + dr(r, ":");
    }
  },
  // Seconds timestamp
  t: function(e, t, n) {
    const r = Math.trunc(e.getTime() / 1e3);
    return de(r, t.length);
  },
  // Milliseconds timestamp
  T: function(e, t, n) {
    const r = e.getTime();
    return de(r, t.length);
  }
};
function am(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), o = r % 60;
  return o === 0 ? n + String(i) : n + String(i) + t + de(o, 2);
}
function lm(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + de(Math.abs(e) / 60, 2) : dr(e, t);
}
function dr(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), i = de(Math.trunc(r / 60), 2), o = de(r % 60, 2);
  return n + i + t + o;
}
const sm = (e, t) => {
  switch (e) {
    case "P":
      return t.date({ width: "short" });
    case "PP":
      return t.date({ width: "medium" });
    case "PPP":
      return t.date({ width: "long" });
    case "PPPP":
    default:
      return t.date({ width: "full" });
  }
}, q1 = (e, t) => {
  switch (e) {
    case "p":
      return t.time({ width: "short" });
    case "pp":
      return t.time({ width: "medium" });
    case "ppp":
      return t.time({ width: "long" });
    case "pppp":
    default:
      return t.time({ width: "full" });
  }
}, s2 = (e, t) => {
  const n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
  if (!i)
    return sm(e, t);
  let o;
  switch (r) {
    case "P":
      o = t.dateTime({ width: "short" });
      break;
    case "PP":
      o = t.dateTime({ width: "medium" });
      break;
    case "PPP":
      o = t.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      o = t.dateTime({ width: "full" });
      break;
  }
  return o.replace("{{date}}", sm(r, t)).replace("{{time}}", q1(i, t));
}, u2 = {
  p: q1,
  P: s2
}, c2 = /^D+$/, f2 = /^Y+$/, d2 = ["D", "DD", "YY", "YYYY"];
function p2(e) {
  return c2.test(e);
}
function h2(e) {
  return f2.test(e);
}
function m2(e, t, n) {
  const r = g2(e, t, n);
  if (console.warn(r), d2.includes(e))
    throw new RangeError(r);
}
function g2(e, t, n) {
  const r = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const y2 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, v2 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, w2 = /^'([^]*?)'?$/, b2 = /''/g, x2 = /[a-zA-Z]/;
function k2(e, t, n) {
  var f, c, d, p, m, v, E, y;
  const r = qo(), i = (n == null ? void 0 : n.locale) ?? r.locale ?? H1, o = (n == null ? void 0 : n.firstWeekContainsDate) ?? ((c = (f = n == null ? void 0 : n.locale) == null ? void 0 : f.options) == null ? void 0 : c.firstWeekContainsDate) ?? r.firstWeekContainsDate ?? ((p = (d = r.locale) == null ? void 0 : d.options) == null ? void 0 : p.firstWeekContainsDate) ?? 1, a = (n == null ? void 0 : n.weekStartsOn) ?? ((v = (m = n == null ? void 0 : n.locale) == null ? void 0 : m.options) == null ? void 0 : v.weekStartsOn) ?? r.weekStartsOn ?? ((y = (E = r.locale) == null ? void 0 : E.options) == null ? void 0 : y.weekStartsOn) ?? 0, l = Et(e);
  if (!CS(l))
    throw new RangeError("Invalid time value");
  let s = t.match(v2).map((h) => {
    const g = h[0];
    if (g === "p" || g === "P") {
      const x = u2[g];
      return x(h, i.formatLong);
    }
    return h;
  }).join("").match(y2).map((h) => {
    if (h === "''")
      return { isToken: !1, value: "'" };
    const g = h[0];
    if (g === "'")
      return { isToken: !1, value: E2(h) };
    if (om[g])
      return { isToken: !0, value: h };
    if (g.match(x2))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + g + "`"
      );
    return { isToken: !1, value: h };
  });
  i.localize.preprocessor && (s = i.localize.preprocessor(l, s));
  const u = {
    firstWeekContainsDate: o,
    weekStartsOn: a,
    locale: i
  };
  return s.map((h) => {
    if (!h.isToken)
      return h.value;
    const g = h.value;
    (!(n != null && n.useAdditionalWeekYearTokens) && h2(g) || !(n != null && n.useAdditionalDayOfYearTokens) && p2(g)) && m2(g, t, String(e));
    const x = om[g[0]];
    return x(l, g, i.localize, u);
  }).join("");
}
function E2(e) {
  const t = e.match(w2);
  return t ? t[1].replace(b2, "'") : e;
}
function um(e, t, n) {
  var c, d, p, m;
  const r = Et(e), i = Et(t), o = qo(), a = (n == null ? void 0 : n.locale) ?? o.locale ?? H1, l = (n == null ? void 0 : n.weekStartsOn) ?? ((d = (c = n == null ? void 0 : n.locale) == null ? void 0 : c.options) == null ? void 0 : d.weekStartsOn) ?? o.weekStartsOn ?? ((m = (p = o.locale) == null ? void 0 : p.options) == null ? void 0 : m.weekStartsOn) ?? 0, s = B1(r, i);
  if (isNaN(s))
    throw new RangeError("Invalid time value");
  let u;
  s < -6 ? u = "other" : s < -1 ? u = "lastWeek" : s < 0 ? u = "yesterday" : s < 1 ? u = "today" : s < 2 ? u = "tomorrow" : s < 7 ? u = "nextWeek" : u = "other";
  const f = a.formatRelative(u, r, i, {
    locale: a,
    weekStartsOn: l
  });
  return k2(r, f, { locale: a, weekStartsOn: l });
}
const S2 = {
  lessThanXSeconds: {
    one: "minder dan een seconde",
    other: "minder dan {{count}} seconden"
  },
  xSeconds: {
    one: "1 seconde",
    other: "{{count}} seconden"
  },
  halfAMinute: "een halve minuut",
  lessThanXMinutes: {
    one: "minder dan een minuut",
    other: "minder dan {{count}} minuten"
  },
  xMinutes: {
    one: "een minuut",
    other: "{{count}} minuten"
  },
  aboutXHours: {
    one: "ongeveer 1 uur",
    other: "ongeveer {{count}} uur"
  },
  xHours: {
    one: "1 uur",
    other: "{{count}} uur"
  },
  xDays: {
    one: "1 dag",
    other: "{{count}} dagen"
  },
  aboutXWeeks: {
    one: "ongeveer 1 week",
    other: "ongeveer {{count}} weken"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weken"
  },
  aboutXMonths: {
    one: "ongeveer 1 maand",
    other: "ongeveer {{count}} maanden"
  },
  xMonths: {
    one: "1 maand",
    other: "{{count}} maanden"
  },
  aboutXYears: {
    one: "ongeveer 1 jaar",
    other: "ongeveer {{count}} jaar"
  },
  xYears: {
    one: "1 jaar",
    other: "{{count}} jaar"
  },
  overXYears: {
    one: "meer dan 1 jaar",
    other: "meer dan {{count}} jaar"
  },
  almostXYears: {
    one: "bijna 1 jaar",
    other: "bijna {{count}} jaar"
  }
}, C2 = (e, t, n) => {
  let r;
  const i = S2[e];
  return typeof i == "string" ? r = i : t === 1 ? r = i.one : r = i.other.replace("{{count}}", String(t)), n != null && n.addSuffix ? n.comparison && n.comparison > 0 ? "over " + r : r + " geleden" : r;
}, P2 = {
  full: "EEEE d MMMM y",
  long: "d MMMM y",
  medium: "d MMM y",
  short: "dd-MM-y"
}, N2 = {
  full: "HH:mm:ss zzzz",
  long: "HH:mm:ss z",
  medium: "HH:mm:ss",
  short: "HH:mm"
}, O2 = {
  full: "{{date}} 'om' {{time}}",
  long: "{{date}} 'om' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, T2 = {
  date: ui({
    formats: P2,
    defaultWidth: "full"
  }),
  time: ui({
    formats: N2,
    defaultWidth: "full"
  }),
  dateTime: ui({
    formats: O2,
    defaultWidth: "full"
  })
}, I2 = {
  lastWeek: "'afgelopen' eeee 'om' p",
  yesterday: "'gisteren om' p",
  today: "'vandaag om' p",
  tomorrow: "'morgen om' p",
  nextWeek: "eeee 'om' p",
  other: "P"
}, A2 = (e, t, n, r) => I2[e], L2 = {
  narrow: ["v.C.", "n.C."],
  abbreviated: ["v.Chr.", "n.Chr."],
  wide: ["voor Christus", "na Christus"]
}, R2 = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["K1", "K2", "K3", "K4"],
  wide: ["1e kwartaal", "2e kwartaal", "3e kwartaal", "4e kwartaal"]
}, D2 = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "jan.",
    "feb.",
    "mrt.",
    "apr.",
    "mei",
    "jun.",
    "jul.",
    "aug.",
    "sep.",
    "okt.",
    "nov.",
    "dec."
  ],
  wide: [
    "januari",
    "februari",
    "maart",
    "april",
    "mei",
    "juni",
    "juli",
    "augustus",
    "september",
    "oktober",
    "november",
    "december"
  ]
}, _2 = {
  narrow: ["Z", "M", "D", "W", "D", "V", "Z"],
  short: ["zo", "ma", "di", "wo", "do", "vr", "za"],
  abbreviated: ["zon", "maa", "din", "woe", "don", "vri", "zat"],
  wide: [
    "zondag",
    "maandag",
    "dinsdag",
    "woensdag",
    "donderdag",
    "vrijdag",
    "zaterdag"
  ]
}, M2 = {
  narrow: {
    am: "AM",
    pm: "PM",
    midnight: "middernacht",
    noon: "het middaguur",
    morning: "'s ochtends",
    afternoon: "'s middags",
    evening: "'s avonds",
    night: "'s nachts"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "middernacht",
    noon: "het middaguur",
    morning: "'s ochtends",
    afternoon: "'s middags",
    evening: "'s avonds",
    night: "'s nachts"
  },
  wide: {
    am: "AM",
    pm: "PM",
    midnight: "middernacht",
    noon: "het middaguur",
    morning: "'s ochtends",
    afternoon: "'s middags",
    evening: "'s avonds",
    night: "'s nachts"
  }
}, F2 = (e, t) => Number(e) + "e", z2 = {
  ordinalNumber: F2,
  era: on({
    values: L2,
    defaultWidth: "wide"
  }),
  quarter: on({
    values: R2,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: on({
    values: D2,
    defaultWidth: "wide"
  }),
  day: on({
    values: _2,
    defaultWidth: "wide"
  }),
  dayPeriod: on({
    values: M2,
    defaultWidth: "wide"
  })
}, j2 = /^(\d+)e?/i, $2 = /\d+/i, U2 = {
  narrow: /^([vn]\.? ?C\.?)/,
  abbreviated: /^([vn]\. ?Chr\.?)/,
  wide: /^((voor|na) Christus)/
}, B2 = {
  any: [/^v/, /^n/]
}, V2 = {
  narrow: /^[1234]/i,
  abbreviated: /^K[1234]/i,
  wide: /^[1234]e kwartaal/i
}, H2 = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, W2 = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan.|feb.|mrt.|apr.|mei|jun.|jul.|aug.|sep.|okt.|nov.|dec.)/i,
  wide: /^(januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)/i
}, q2 = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^jan/i,
    /^feb/i,
    /^m(r|a)/i,
    /^apr/i,
    /^mei/i,
    /^jun/i,
    /^jul/i,
    /^aug/i,
    /^sep/i,
    /^okt/i,
    /^nov/i,
    /^dec/i
  ]
}, G2 = {
  narrow: /^[zmdwv]/i,
  short: /^(zo|ma|di|wo|do|vr|za)/i,
  abbreviated: /^(zon|maa|din|woe|don|vri|zat)/i,
  wide: /^(zondag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag)/i
}, Y2 = {
  narrow: [/^z/i, /^m/i, /^d/i, /^w/i, /^d/i, /^v/i, /^z/i],
  any: [/^zo/i, /^ma/i, /^di/i, /^wo/i, /^do/i, /^vr/i, /^za/i]
}, K2 = {
  any: /^(am|pm|middernacht|het middaguur|'s (ochtends|middags|avonds|nachts))/i
}, Q2 = {
  any: {
    am: /^am/i,
    pm: /^pm/i,
    midnight: /^middernacht/i,
    noon: /^het middaguur/i,
    morning: /ochtend/i,
    afternoon: /middag/i,
    evening: /avond/i,
    night: /nacht/i
  }
}, X2 = {
  ordinalNumber: V1({
    matchPattern: j2,
    parsePattern: $2,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: an({
    matchPatterns: U2,
    defaultMatchWidth: "wide",
    parsePatterns: B2,
    defaultParseWidth: "any"
  }),
  quarter: an({
    matchPatterns: V2,
    defaultMatchWidth: "wide",
    parsePatterns: H2,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: an({
    matchPatterns: W2,
    defaultMatchWidth: "wide",
    parsePatterns: q2,
    defaultParseWidth: "any"
  }),
  day: an({
    matchPatterns: G2,
    defaultMatchWidth: "wide",
    parsePatterns: Y2,
    defaultParseWidth: "any"
  }),
  dayPeriod: an({
    matchPatterns: K2,
    defaultMatchWidth: "any",
    parsePatterns: Q2,
    defaultParseWidth: "any"
  })
}, cm = {
  code: "nl",
  formatDistance: C2,
  formatLong: T2,
  formatRelative: A2,
  localize: z2,
  match: X2,
  options: {
    weekStartsOn: 1,
    firstWeekContainsDate: 4
  }
};
/**
 * @remix-run/router v1.19.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function yc() {
  return yc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, yc.apply(this, arguments);
}
var fm;
(function(e) {
  e.Pop = "POP", e.Push = "PUSH", e.Replace = "REPLACE";
})(fm || (fm = {}));
function kn(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function dm(e) {
  let {
    pathname: t = "/",
    search: n = "",
    hash: r = ""
  } = e;
  return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n), r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r), t;
}
function G1(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && (t.hash = e.substr(n), e = e.substr(0, n));
    let r = e.indexOf("?");
    r >= 0 && (t.search = e.substr(r), e = e.substr(0, r)), e && (t.pathname = e);
  }
  return t;
}
var pm;
(function(e) {
  e.data = "data", e.deferred = "deferred", e.redirect = "redirect", e.error = "error";
})(pm || (pm = {}));
function Z2(e, t) {
  if (t === "/")
    return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length, r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function J2(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: n,
    search: r = "",
    hash: i = ""
  } = typeof e == "string" ? G1(e) : e;
  return {
    pathname: n ? n.startsWith("/") ? n : eC(n, t) : t,
    search: nC(r),
    hash: rC(i)
  };
}
function eC(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return e.split("/").forEach((i) => {
    i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i);
  }), n.length > 1 ? n.join("/") : "/";
}
function eu(e, t, n, r) {
  return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.';
}
function tC(e) {
  return e.filter((t, n) => n === 0 || t.route.path && t.route.path.length > 0);
}
function Y1(e, t) {
  let n = tC(e);
  return t ? n.map((r, i) => i === n.length - 1 ? r.pathname : r.pathnameBase) : n.map((r) => r.pathnameBase);
}
function K1(e, t, n, r) {
  r === void 0 && (r = !1);
  let i;
  typeof e == "string" ? i = G1(e) : (i = yc({}, e), kn(!i.pathname || !i.pathname.includes("?"), eu("?", "pathname", "search", i)), kn(!i.pathname || !i.pathname.includes("#"), eu("#", "pathname", "hash", i)), kn(!i.search || !i.search.includes("#"), eu("#", "search", "hash", i)));
  let o = e === "" || i.pathname === "", a = o ? "/" : i.pathname, l;
  if (a == null)
    l = n;
  else {
    let c = t.length - 1;
    if (!r && a.startsWith("..")) {
      let d = a.split("/");
      for (; d[0] === ".."; )
        d.shift(), c -= 1;
      i.pathname = d.join("/");
    }
    l = c >= 0 ? t[c] : "/";
  }
  let s = J2(i, l), u = a && a !== "/" && a.endsWith("/"), f = (o || a === ".") && n.endsWith("/");
  return !s.pathname.endsWith("/") && (u || f) && (s.pathname += "/"), s;
}
const Q1 = (e) => e.join("/").replace(/\/\/+/g, "/"), nC = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, rC = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e, X1 = ["post", "put", "patch", "delete"];
new Set(X1);
const iC = ["get", ...X1];
new Set(iC);
/**
 * React Router v6.26.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function vc() {
  return vc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, vc.apply(this, arguments);
}
const Z1 = /* @__PURE__ */ O.createContext(null), Go = /* @__PURE__ */ O.createContext(null), J1 = /* @__PURE__ */ O.createContext(null), ns = /* @__PURE__ */ O.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
function oC(e, t) {
  let {
    relative: n
  } = t === void 0 ? {} : t;
  Hf() || kn(!1);
  let {
    basename: r,
    navigator: i
  } = O.useContext(Go), {
    hash: o,
    pathname: a,
    search: l
  } = tv(e, {
    relative: n
  }), s = a;
  return r !== "/" && (s = a === "/" ? r : Q1([r, a])), i.createHref({
    pathname: s,
    search: l,
    hash: o
  });
}
function Hf() {
  return O.useContext(J1) != null;
}
function Wf() {
  return Hf() || kn(!1), O.useContext(J1).location;
}
function ev(e) {
  O.useContext(Go).static || O.useLayoutEffect(e);
}
function aC() {
  let {
    isDataRoute: e
  } = O.useContext(ns);
  return e ? fC() : lC();
}
function lC() {
  Hf() || kn(!1);
  let e = O.useContext(Z1), {
    basename: t,
    future: n,
    navigator: r
  } = O.useContext(Go), {
    matches: i
  } = O.useContext(ns), {
    pathname: o
  } = Wf(), a = JSON.stringify(Y1(i, n.v7_relativeSplatPath)), l = O.useRef(!1);
  return ev(() => {
    l.current = !0;
  }), O.useCallback(function(u, f) {
    if (f === void 0 && (f = {}), !l.current)
      return;
    if (typeof u == "number") {
      r.go(u);
      return;
    }
    let c = K1(u, JSON.parse(a), o, f.relative === "path");
    e == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : Q1([t, c.pathname])), (f.replace ? r.replace : r.push)(c, f.state, f);
  }, [t, r, a, o, e]);
}
function tv(e, t) {
  let {
    relative: n
  } = t === void 0 ? {} : t, {
    future: r
  } = O.useContext(Go), {
    matches: i
  } = O.useContext(ns), {
    pathname: o
  } = Wf(), a = JSON.stringify(Y1(i, r.v7_relativeSplatPath));
  return O.useMemo(() => K1(e, JSON.parse(a), o, n === "path"), [e, a, o, n]);
}
var nv = /* @__PURE__ */ function(e) {
  return e.UseBlocker = "useBlocker", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e;
}(nv || {}), rv = /* @__PURE__ */ function(e) {
  return e.UseBlocker = "useBlocker", e.UseLoaderData = "useLoaderData", e.UseActionData = "useActionData", e.UseRouteError = "useRouteError", e.UseNavigation = "useNavigation", e.UseRouteLoaderData = "useRouteLoaderData", e.UseMatches = "useMatches", e.UseRevalidator = "useRevalidator", e.UseNavigateStable = "useNavigate", e.UseRouteId = "useRouteId", e;
}(rv || {});
function sC(e) {
  let t = O.useContext(Z1);
  return t || kn(!1), t;
}
function uC(e) {
  let t = O.useContext(ns);
  return t || kn(!1), t;
}
function cC(e) {
  let t = uC(), n = t.matches[t.matches.length - 1];
  return n.route.id || kn(!1), n.route.id;
}
function fC() {
  let {
    router: e
  } = sC(nv.UseNavigateStable), t = cC(rv.UseNavigateStable), n = O.useRef(!1);
  return ev(() => {
    n.current = !0;
  }), O.useCallback(function(i, o) {
    o === void 0 && (o = {}), n.current && (typeof i == "number" ? e.navigate(i) : e.navigate(i, vc({
      fromRouteId: t
    }, o)));
  }, [e, t]);
}
new Promise(() => {
});
/**
 * React Router DOM v6.26.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function wc() {
  return wc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n)
        Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }, wc.apply(this, arguments);
}
function dC(e, t) {
  if (e == null)
    return {};
  var n = {}, r = Object.keys(e), i, o;
  for (o = 0; o < r.length; o++)
    i = r[o], !(t.indexOf(i) >= 0) && (n[i] = e[i]);
  return n;
}
function pC(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function hC(e, t) {
  return e.button === 0 && // Ignore everything but left clicks
  (!t || t === "_self") && // Let browser handle "target=_blank" etc.
  !pC(e);
}
const mC = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "unstable_viewTransition"], gC = "6";
try {
  window.__reactRouterVersion = gC;
} catch {
}
const yC = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", vC = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, wC = /* @__PURE__ */ O.forwardRef(function(t, n) {
  let {
    onClick: r,
    relative: i,
    reloadDocument: o,
    replace: a,
    state: l,
    target: s,
    to: u,
    preventScrollReset: f,
    unstable_viewTransition: c
  } = t, d = dC(t, mC), {
    basename: p
  } = O.useContext(Go), m, v = !1;
  if (typeof u == "string" && vC.test(u) && (m = u, yC))
    try {
      let g = new URL(window.location.href), x = u.startsWith("//") ? new URL(g.protocol + u) : new URL(u), N = Z2(x.pathname, p);
      x.origin === g.origin && N != null ? u = N + x.search + x.hash : v = !0;
    } catch {
    }
  let E = oC(u, {
    relative: i
  }), y = bC(u, {
    replace: a,
    state: l,
    target: s,
    preventScrollReset: f,
    relative: i,
    unstable_viewTransition: c
  });
  function h(g) {
    r && r(g), g.defaultPrevented || y(g);
  }
  return (
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    /* @__PURE__ */ O.createElement("a", wc({}, d, {
      href: m || E,
      onClick: v || o ? r : h,
      ref: n,
      target: s
    }))
  );
});
var hm;
(function(e) {
  e.UseScrollRestoration = "useScrollRestoration", e.UseSubmit = "useSubmit", e.UseSubmitFetcher = "useSubmitFetcher", e.UseFetcher = "useFetcher", e.useViewTransitionState = "useViewTransitionState";
})(hm || (hm = {}));
var mm;
(function(e) {
  e.UseFetcher = "useFetcher", e.UseFetchers = "useFetchers", e.UseScrollRestoration = "useScrollRestoration";
})(mm || (mm = {}));
function bC(e, t) {
  let {
    target: n,
    replace: r,
    state: i,
    preventScrollReset: o,
    relative: a,
    unstable_viewTransition: l
  } = t === void 0 ? {} : t, s = aC(), u = Wf(), f = tv(e, {
    relative: a
  });
  return O.useCallback((c) => {
    if (hC(c, n)) {
      c.preventDefault();
      let d = r !== void 0 ? r : dm(u) === dm(f);
      s(e, {
        replace: d,
        state: i,
        preventScrollReset: o,
        relative: a,
        unstable_viewTransition: l
      });
    }
  }, [u, s, f, r, i, n, e, o, a, l]);
}
function xC(e) {
  var l, s, u;
  const { t } = Ho(), { state: n } = O.useContext(Uo), r = s1(), [i, o] = O.useState(e.user || null);
  O.useEffect(() => {
    if (e.uuid) {
      const f = r.getUser(
        e.uuid.replace("/api/users/", "")
      );
      o(f || null), f || a(e.uuid);
    }
  }, [e.uuid]);
  const a = async (f) => {
    const c = await Jy.apiUsersUuidGet(
      f.replace("/api/users/", "")
    );
    c && (r.setUser(c), o(c));
  };
  return n.isWidget ? /* @__PURE__ */ A.jsx(
    kl,
    {
      isLoading: !1,
      mediaObjectUuid: i == null ? void 0 : i.avatar,
      name: e.name || ((l = i == null ? void 0 : i.personalia) == null ? void 0 : l.fullName) || t("unknown-user"),
      subtitle: um(
        new Date(e.date ? e.date : ""),
        /* @__PURE__ */ new Date(),
        { locale: cm }
      )
    }
  ) : /* @__PURE__ */ A.jsx(
    wC,
    {
      to: "/members/" + ((s = e.user) == null ? void 0 : s.uuid),
      className: "cursor-pointer text-blue-900 no-underline transition-colors duration-200 hover:text-blue-900/80",
      children: /* @__PURE__ */ A.jsx(
        kl,
        {
          isLoading: !1,
          mediaObjectUuid: i == null ? void 0 : i.avatar,
          name: e.name || ((u = i == null ? void 0 : i.personalia) == null ? void 0 : u.fullName) || t("unknown-user"),
          subtitle: um(
            new Date(e.date ? e.date : ""),
            /* @__PURE__ */ new Date(),
            { locale: cm }
          )
        }
      )
    }
  );
}
function kC(e, t) {
  const n = t || {};
  return (e[e.length - 1] === "" ? [...e, ""] : e).join(
    (n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " ")
  ).trim();
}
const EC = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, SC = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, CC = {};
function gm(e, t) {
  return ((t || CC).jsx ? SC : EC).test(e);
}
const PC = /[ \t\n\f\r]/g;
function NC(e) {
  return typeof e == "object" ? e.type === "text" ? ym(e.value) : !1 : ym(e);
}
function ym(e) {
  return e.replace(PC, "") === "";
}
class Yo {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(t, n, r) {
    this.normal = n, this.property = t, r && (this.space = r);
  }
}
Yo.prototype.normal = {};
Yo.prototype.property = {};
Yo.prototype.space = void 0;
function iv(e, t) {
  const n = {}, r = {};
  for (const i of e)
    Object.assign(n, i.property), Object.assign(r, i.normal);
  return new Yo(n, r, t);
}
function bc(e) {
  return e.toLowerCase();
}
class ht {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(t, n) {
    this.attribute = n, this.property = t;
  }
}
ht.prototype.attribute = "";
ht.prototype.booleanish = !1;
ht.prototype.boolean = !1;
ht.prototype.commaOrSpaceSeparated = !1;
ht.prototype.commaSeparated = !1;
ht.prototype.defined = !1;
ht.prototype.mustUseProperty = !1;
ht.prototype.number = !1;
ht.prototype.overloadedBoolean = !1;
ht.prototype.property = "";
ht.prototype.spaceSeparated = !1;
ht.prototype.space = void 0;
let OC = 0;
const ie = Ar(), Ae = Ar(), xc = Ar(), B = Ar(), ve = Ar(), ci = Ar(), mt = Ar();
function Ar() {
  return 2 ** ++OC;
}
const kc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  boolean: ie,
  booleanish: Ae,
  commaOrSpaceSeparated: mt,
  commaSeparated: ci,
  number: B,
  overloadedBoolean: xc,
  spaceSeparated: ve
}, Symbol.toStringTag, { value: "Module" })), tu = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(kc)
);
class qf extends ht {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(t, n, r, i) {
    let o = -1;
    if (super(t, n), vm(this, "space", i), typeof r == "number")
      for (; ++o < tu.length; ) {
        const a = tu[o];
        vm(this, tu[o], (r & kc[a]) === kc[a]);
      }
  }
}
qf.prototype.defined = !0;
function vm(e, t, n) {
  n && (e[t] = n);
}
function Si(e) {
  const t = {}, n = {};
  for (const [r, i] of Object.entries(e.properties)) {
    const o = new qf(
      r,
      e.transform(e.attributes || {}, r),
      i,
      e.space
    );
    e.mustUseProperty && e.mustUseProperty.includes(r) && (o.mustUseProperty = !0), t[r] = o, n[bc(r)] = r, n[bc(o.attribute)] = r;
  }
  return new Yo(t, n, e.space);
}
const ov = Si({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: Ae,
    ariaAutoComplete: null,
    ariaBusy: Ae,
    ariaChecked: Ae,
    ariaColCount: B,
    ariaColIndex: B,
    ariaColSpan: B,
    ariaControls: ve,
    ariaCurrent: null,
    ariaDescribedBy: ve,
    ariaDetails: null,
    ariaDisabled: Ae,
    ariaDropEffect: ve,
    ariaErrorMessage: null,
    ariaExpanded: Ae,
    ariaFlowTo: ve,
    ariaGrabbed: Ae,
    ariaHasPopup: null,
    ariaHidden: Ae,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: ve,
    ariaLevel: B,
    ariaLive: null,
    ariaModal: Ae,
    ariaMultiLine: Ae,
    ariaMultiSelectable: Ae,
    ariaOrientation: null,
    ariaOwns: ve,
    ariaPlaceholder: null,
    ariaPosInSet: B,
    ariaPressed: Ae,
    ariaReadOnly: Ae,
    ariaRelevant: null,
    ariaRequired: Ae,
    ariaRoleDescription: ve,
    ariaRowCount: B,
    ariaRowIndex: B,
    ariaRowSpan: B,
    ariaSelected: Ae,
    ariaSetSize: B,
    ariaSort: null,
    ariaValueMax: B,
    ariaValueMin: B,
    ariaValueNow: B,
    ariaValueText: null,
    role: null
  },
  transform(e, t) {
    return t === "role" ? t : "aria-" + t.slice(4).toLowerCase();
  }
});
function av(e, t) {
  return t in e ? e[t] : t;
}
function lv(e, t) {
  return av(e, t.toLowerCase());
}
const TC = Si({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: ci,
    acceptCharset: ve,
    accessKey: ve,
    action: null,
    allow: null,
    allowFullScreen: ie,
    allowPaymentRequest: ie,
    allowUserMedia: ie,
    alt: null,
    as: null,
    async: ie,
    autoCapitalize: null,
    autoComplete: ve,
    autoFocus: ie,
    autoPlay: ie,
    blocking: ve,
    capture: null,
    charSet: null,
    checked: ie,
    cite: null,
    className: ve,
    cols: B,
    colSpan: null,
    content: null,
    contentEditable: Ae,
    controls: ie,
    controlsList: ve,
    coords: B | ci,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: ie,
    defer: ie,
    dir: null,
    dirName: null,
    disabled: ie,
    download: xc,
    draggable: Ae,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: ie,
    formTarget: null,
    headers: ve,
    height: B,
    hidden: xc,
    high: B,
    href: null,
    hrefLang: null,
    htmlFor: ve,
    httpEquiv: ve,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: ie,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: ie,
    itemId: null,
    itemProp: ve,
    itemRef: ve,
    itemScope: ie,
    itemType: ve,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: ie,
    low: B,
    manifest: null,
    max: null,
    maxLength: B,
    media: null,
    method: null,
    min: null,
    minLength: B,
    multiple: ie,
    muted: ie,
    name: null,
    nonce: null,
    noModule: ie,
    noValidate: ie,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: ie,
    optimum: B,
    pattern: null,
    ping: ve,
    placeholder: null,
    playsInline: ie,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: ie,
    referrerPolicy: null,
    rel: ve,
    required: ie,
    reversed: ie,
    rows: B,
    rowSpan: B,
    sandbox: ve,
    scope: null,
    scoped: ie,
    seamless: ie,
    selected: ie,
    shadowRootClonable: ie,
    shadowRootDelegatesFocus: ie,
    shadowRootMode: null,
    shape: null,
    size: B,
    sizes: null,
    slot: null,
    span: B,
    spellCheck: Ae,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: B,
    step: null,
    style: null,
    tabIndex: B,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: ie,
    useMap: null,
    value: Ae,
    width: B,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: ve,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: B,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: B,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: ie,
    // Lists. Use CSS to reduce space between items instead
    declare: ie,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: B,
    // `<img>` and `<object>`
    leftMargin: B,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: B,
    // `<body>`
    marginWidth: B,
    // `<body>`
    noResize: ie,
    // `<frame>`
    noHref: ie,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: ie,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: ie,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: B,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: Ae,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: B,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: B,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    disablePictureInPicture: ie,
    disableRemotePlayback: ie,
    prefix: null,
    property: null,
    results: B,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: lv
}), IC = Si({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: mt,
    accentHeight: B,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: B,
    amplitude: B,
    arabicForm: null,
    ascent: B,
    attributeName: null,
    attributeType: null,
    azimuth: B,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: B,
    by: null,
    calcMode: null,
    capHeight: B,
    className: ve,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: B,
    diffuseConstant: B,
    direction: null,
    display: null,
    dur: null,
    divisor: B,
    dominantBaseline: null,
    download: ie,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: B,
    enableBackground: null,
    end: null,
    event: null,
    exponent: B,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: B,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: ci,
    g2: ci,
    glyphName: ci,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: B,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: B,
    horizOriginX: B,
    horizOriginY: B,
    id: null,
    ideographic: B,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: B,
    k: B,
    k1: B,
    k2: B,
    k3: B,
    k4: B,
    kernelMatrix: mt,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: B,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: B,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: B,
    overlineThickness: B,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: B,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: ve,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: B,
    pointsAtY: B,
    pointsAtZ: B,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: mt,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: mt,
    rev: mt,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: mt,
    requiredFeatures: mt,
    requiredFonts: mt,
    requiredFormats: mt,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: B,
    specularExponent: B,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: B,
    strikethroughThickness: B,
    string: null,
    stroke: null,
    strokeDashArray: mt,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: B,
    strokeOpacity: B,
    strokeWidth: null,
    style: null,
    surfaceScale: B,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: mt,
    tabIndex: B,
    tableValues: null,
    target: null,
    targetX: B,
    targetY: B,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: mt,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: B,
    underlineThickness: B,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: B,
    values: null,
    vAlphabetic: B,
    vMathematical: B,
    vectorEffect: null,
    vHanging: B,
    vIdeographic: B,
    version: null,
    vertAdvY: B,
    vertOriginX: B,
    vertOriginY: B,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: B,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: av
}), sv = Si({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(e, t) {
    return "xlink:" + t.slice(5).toLowerCase();
  }
}), uv = Si({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: lv
}), cv = Si({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(e, t) {
    return "xml:" + t.slice(3).toLowerCase();
  }
}), AC = {
  classId: "classID",
  dataType: "datatype",
  itemId: "itemID",
  strokeDashArray: "strokeDasharray",
  strokeDashOffset: "strokeDashoffset",
  strokeLineCap: "strokeLinecap",
  strokeLineJoin: "strokeLinejoin",
  strokeMiterLimit: "strokeMiterlimit",
  typeOf: "typeof",
  xLinkActuate: "xlinkActuate",
  xLinkArcRole: "xlinkArcrole",
  xLinkHref: "xlinkHref",
  xLinkRole: "xlinkRole",
  xLinkShow: "xlinkShow",
  xLinkTitle: "xlinkTitle",
  xLinkType: "xlinkType",
  xmlnsXLink: "xmlnsXlink"
}, LC = /[A-Z]/g, wm = /-[a-z]/g, RC = /^data[-\w.:]+$/i;
function DC(e, t) {
  const n = bc(t);
  let r = t, i = ht;
  if (n in e.normal)
    return e.property[e.normal[n]];
  if (n.length > 4 && n.slice(0, 4) === "data" && RC.test(t)) {
    if (t.charAt(4) === "-") {
      const o = t.slice(5).replace(wm, MC);
      r = "data" + o.charAt(0).toUpperCase() + o.slice(1);
    } else {
      const o = t.slice(4);
      if (!wm.test(o)) {
        let a = o.replace(LC, _C);
        a.charAt(0) !== "-" && (a = "-" + a), t = "data" + a;
      }
    }
    i = qf;
  }
  return new i(r, t);
}
function _C(e) {
  return "-" + e.toLowerCase();
}
function MC(e) {
  return e.charAt(1).toUpperCase();
}
const FC = iv([ov, TC, sv, uv, cv], "html"), Gf = iv([ov, IC, sv, uv, cv], "svg");
function zC(e) {
  return e.join(" ").trim();
}
var Yf = {}, bm = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, jC = /\n/g, $C = /^\s*/, UC = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, BC = /^:\s*/, VC = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/, HC = /^[;\s]*/, WC = /^\s+|\s+$/g, qC = `
`, xm = "/", km = "*", pr = "", GC = "comment", YC = "declaration", KC = function(e, t) {
  if (typeof e != "string")
    throw new TypeError("First argument must be a string");
  if (!e)
    return [];
  t = t || {};
  var n = 1, r = 1;
  function i(m) {
    var v = m.match(jC);
    v && (n += v.length);
    var E = m.lastIndexOf(qC);
    r = ~E ? m.length - E : r + m.length;
  }
  function o() {
    var m = { line: n, column: r };
    return function(v) {
      return v.position = new a(m), u(), v;
    };
  }
  function a(m) {
    this.start = m, this.end = { line: n, column: r }, this.source = t.source;
  }
  a.prototype.content = e;
  function l(m) {
    var v = new Error(
      t.source + ":" + n + ":" + r + ": " + m
    );
    if (v.reason = m, v.filename = t.source, v.line = n, v.column = r, v.source = e, !t.silent)
      throw v;
  }
  function s(m) {
    var v = m.exec(e);
    if (v) {
      var E = v[0];
      return i(E), e = e.slice(E.length), v;
    }
  }
  function u() {
    s($C);
  }
  function f(m) {
    var v;
    for (m = m || []; v = c(); )
      v !== !1 && m.push(v);
    return m;
  }
  function c() {
    var m = o();
    if (!(xm != e.charAt(0) || km != e.charAt(1))) {
      for (var v = 2; pr != e.charAt(v) && (km != e.charAt(v) || xm != e.charAt(v + 1)); )
        ++v;
      if (v += 2, pr === e.charAt(v - 1))
        return l("End of comment missing");
      var E = e.slice(2, v - 2);
      return r += 2, i(E), e = e.slice(v), r += 2, m({
        type: GC,
        comment: E
      });
    }
  }
  function d() {
    var m = o(), v = s(UC);
    if (v) {
      if (c(), !s(BC))
        return l("property missing ':'");
      var E = s(VC), y = m({
        type: YC,
        property: Em(v[0].replace(bm, pr)),
        value: E ? Em(E[0].replace(bm, pr)) : pr
      });
      return s(HC), y;
    }
  }
  function p() {
    var m = [];
    f(m);
    for (var v; v = d(); )
      v !== !1 && (m.push(v), f(m));
    return m;
  }
  return u(), p();
};
function Em(e) {
  return e ? e.replace(WC, pr) : pr;
}
var QC = bn && bn.__importDefault || function(e) {
  return e && e.__esModule ? e : { default: e };
};
Object.defineProperty(Yf, "__esModule", { value: !0 });
Yf.default = ZC;
var XC = QC(KC);
function ZC(e, t) {
  var n = null;
  if (!e || typeof e != "string")
    return n;
  var r = (0, XC.default)(e), i = typeof t == "function";
  return r.forEach(function(o) {
    if (o.type === "declaration") {
      var a = o.property, l = o.value;
      i ? t(a, l, o) : l && (n = n || {}, n[a] = l);
    }
  }), n;
}
var rs = {};
Object.defineProperty(rs, "__esModule", { value: !0 });
rs.camelCase = void 0;
var JC = /^--[a-zA-Z0-9_-]+$/, eP = /-([a-z])/g, tP = /^[^-]+$/, nP = /^-(webkit|moz|ms|o|khtml)-/, rP = /^-(ms)-/, iP = function(e) {
  return !e || tP.test(e) || JC.test(e);
}, oP = function(e, t) {
  return t.toUpperCase();
}, Sm = function(e, t) {
  return "".concat(t, "-");
}, aP = function(e, t) {
  return t === void 0 && (t = {}), iP(e) ? e : (e = e.toLowerCase(), t.reactCompat ? e = e.replace(rP, Sm) : e = e.replace(nP, Sm), e.replace(eP, oP));
};
rs.camelCase = aP;
var lP = bn && bn.__importDefault || function(e) {
  return e && e.__esModule ? e : { default: e };
}, sP = lP(Yf), uP = rs;
function Ec(e, t) {
  var n = {};
  return !e || typeof e != "string" || (0, sP.default)(e, function(r, i) {
    r && i && (n[(0, uP.camelCase)(r, t)] = i);
  }), n;
}
Ec.default = Ec;
var cP = Ec;
const fP = /* @__PURE__ */ Ro(cP), fv = dv("end"), Kf = dv("start");
function dv(e) {
  return t;
  function t(n) {
    const r = n && n.position && n.position[e] || {};
    if (typeof r.line == "number" && r.line > 0 && typeof r.column == "number" && r.column > 0)
      return {
        line: r.line,
        column: r.column,
        offset: typeof r.offset == "number" && r.offset > -1 ? r.offset : void 0
      };
  }
}
function dP(e) {
  const t = Kf(e), n = fv(e);
  if (t && n)
    return { start: t, end: n };
}
function io(e) {
  return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? Cm(e.position) : "start" in e || "end" in e ? Cm(e) : "line" in e || "column" in e ? Sc(e) : "";
}
function Sc(e) {
  return Pm(e && e.line) + ":" + Pm(e && e.column);
}
function Cm(e) {
  return Sc(e && e.start) + "-" + Sc(e && e.end);
}
function Pm(e) {
  return e && typeof e == "number" ? e : 1;
}
class Qe extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {Options | null | undefined} [options]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(t, n, r) {
    super(), typeof n == "string" && (r = n, n = void 0);
    let i = "", o = {}, a = !1;
    if (n && ("line" in n && "column" in n ? o = { place: n } : "start" in n && "end" in n ? o = { place: n } : "type" in n ? o = {
      ancestors: [n],
      place: n.position
    } : o = { ...n }), typeof t == "string" ? i = t : !o.cause && t && (a = !0, i = t.message, o.cause = t), !o.ruleId && !o.source && typeof r == "string") {
      const s = r.indexOf(":");
      s === -1 ? o.ruleId = r : (o.source = r.slice(0, s), o.ruleId = r.slice(s + 1));
    }
    if (!o.place && o.ancestors && o.ancestors) {
      const s = o.ancestors[o.ancestors.length - 1];
      s && (o.place = s.position);
    }
    const l = o.place && "start" in o.place ? o.place.start : o.place;
    this.ancestors = o.ancestors || void 0, this.cause = o.cause || void 0, this.column = l ? l.column : void 0, this.fatal = void 0, this.file = "", this.message = i, this.line = l ? l.line : void 0, this.name = io(o.place) || "1:1", this.place = o.place || void 0, this.reason = this.message, this.ruleId = o.ruleId || void 0, this.source = o.source || void 0, this.stack = a && o.cause && typeof o.cause.stack == "string" ? o.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
  }
}
Qe.prototype.file = "";
Qe.prototype.name = "";
Qe.prototype.reason = "";
Qe.prototype.message = "";
Qe.prototype.stack = "";
Qe.prototype.column = void 0;
Qe.prototype.line = void 0;
Qe.prototype.ancestors = void 0;
Qe.prototype.cause = void 0;
Qe.prototype.fatal = void 0;
Qe.prototype.place = void 0;
Qe.prototype.ruleId = void 0;
Qe.prototype.source = void 0;
const Qf = {}.hasOwnProperty, pP = /* @__PURE__ */ new Map(), hP = /[A-Z]/g, mP = /* @__PURE__ */ new Set(["table", "tbody", "thead", "tfoot", "tr"]), gP = /* @__PURE__ */ new Set(["td", "th"]), pv = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function yP(e, t) {
  if (!t || t.Fragment === void 0)
    throw new TypeError("Expected `Fragment` in options");
  const n = t.filePath || void 0;
  let r;
  if (t.development) {
    if (typeof t.jsxDEV != "function")
      throw new TypeError(
        "Expected `jsxDEV` in options when `development: true`"
      );
    r = CP(n, t.jsxDEV);
  } else {
    if (typeof t.jsx != "function")
      throw new TypeError("Expected `jsx` in production options");
    if (typeof t.jsxs != "function")
      throw new TypeError("Expected `jsxs` in production options");
    r = SP(n, t.jsx, t.jsxs);
  }
  const i = {
    Fragment: t.Fragment,
    ancestors: [],
    components: t.components || {},
    create: r,
    elementAttributeNameCase: t.elementAttributeNameCase || "react",
    evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
    filePath: n,
    ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
    passKeys: t.passKeys !== !1,
    passNode: t.passNode || !1,
    schema: t.space === "svg" ? Gf : FC,
    stylePropertyNameCase: t.stylePropertyNameCase || "dom",
    tableCellAlignToStyle: t.tableCellAlignToStyle !== !1
  }, o = hv(i, e, void 0);
  return o && typeof o != "string" ? o : i.create(
    e,
    i.Fragment,
    { children: o || void 0 },
    void 0
  );
}
function hv(e, t, n) {
  if (t.type === "element")
    return vP(e, t, n);
  if (t.type === "mdxFlowExpression" || t.type === "mdxTextExpression")
    return wP(e, t);
  if (t.type === "mdxJsxFlowElement" || t.type === "mdxJsxTextElement")
    return xP(e, t, n);
  if (t.type === "mdxjsEsm")
    return bP(e, t);
  if (t.type === "root")
    return kP(e, t, n);
  if (t.type === "text")
    return EP(e, t);
}
function vP(e, t, n) {
  const r = e.schema;
  let i = r;
  t.tagName.toLowerCase() === "svg" && r.space === "html" && (i = Gf, e.schema = i), e.ancestors.push(t);
  const o = gv(e, t.tagName, !1), a = PP(e, t);
  let l = Zf(e, t);
  return mP.has(t.tagName) && (l = l.filter(function(s) {
    return typeof s == "string" ? !NC(s) : !0;
  })), mv(e, a, o, t), Xf(a, l), e.ancestors.pop(), e.schema = r, e.create(t, o, a, n);
}
function wP(e, t) {
  if (t.data && t.data.estree && e.evaluater) {
    const r = t.data.estree.body[0];
    return r.type, /** @type {Child | undefined} */
    e.evaluater.evaluateExpression(r.expression);
  }
  No(e, t.position);
}
function bP(e, t) {
  if (t.data && t.data.estree && e.evaluater)
    return (
      /** @type {Child | undefined} */
      e.evaluater.evaluateProgram(t.data.estree)
    );
  No(e, t.position);
}
function xP(e, t, n) {
  const r = e.schema;
  let i = r;
  t.name === "svg" && r.space === "html" && (i = Gf, e.schema = i), e.ancestors.push(t);
  const o = t.name === null ? e.Fragment : gv(e, t.name, !0), a = NP(e, t), l = Zf(e, t);
  return mv(e, a, o, t), Xf(a, l), e.ancestors.pop(), e.schema = r, e.create(t, o, a, n);
}
function kP(e, t, n) {
  const r = {};
  return Xf(r, Zf(e, t)), e.create(t, e.Fragment, r, n);
}
function EP(e, t) {
  return t.value;
}
function mv(e, t, n, r) {
  typeof n != "string" && n !== e.Fragment && e.passNode && (t.node = r);
}
function Xf(e, t) {
  if (t.length > 0) {
    const n = t.length > 1 ? t : t[0];
    n && (e.children = n);
  }
}
function SP(e, t, n) {
  return r;
  function r(i, o, a, l) {
    const u = Array.isArray(a.children) ? n : t;
    return l ? u(o, a, l) : u(o, a);
  }
}
function CP(e, t) {
  return n;
  function n(r, i, o, a) {
    const l = Array.isArray(o.children), s = Kf(r);
    return t(
      i,
      o,
      a,
      l,
      {
        columnNumber: s ? s.column - 1 : void 0,
        fileName: e,
        lineNumber: s ? s.line : void 0
      },
      void 0
    );
  }
}
function PP(e, t) {
  const n = {};
  let r, i;
  for (i in t.properties)
    if (i !== "children" && Qf.call(t.properties, i)) {
      const o = OP(e, i, t.properties[i]);
      if (o) {
        const [a, l] = o;
        e.tableCellAlignToStyle && a === "align" && typeof l == "string" && gP.has(t.tagName) ? r = l : n[a] = l;
      }
    }
  if (r) {
    const o = (
      /** @type {Style} */
      n.style || (n.style = {})
    );
    o[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = r;
  }
  return n;
}
function NP(e, t) {
  const n = {};
  for (const r of t.attributes)
    if (r.type === "mdxJsxExpressionAttribute")
      if (r.data && r.data.estree && e.evaluater) {
        const o = r.data.estree.body[0];
        o.type;
        const a = o.expression;
        a.type;
        const l = a.properties[0];
        l.type, Object.assign(
          n,
          e.evaluater.evaluateExpression(l.argument)
        );
      } else
        No(e, t.position);
    else {
      const i = r.name;
      let o;
      if (r.value && typeof r.value == "object")
        if (r.value.data && r.value.data.estree && e.evaluater) {
          const l = r.value.data.estree.body[0];
          l.type, o = e.evaluater.evaluateExpression(l.expression);
        } else
          No(e, t.position);
      else
        o = r.value === null ? !0 : r.value;
      n[i] = /** @type {Props[keyof Props]} */
      o;
    }
  return n;
}
function Zf(e, t) {
  const n = [];
  let r = -1;
  const i = e.passKeys ? /* @__PURE__ */ new Map() : pP;
  for (; ++r < t.children.length; ) {
    const o = t.children[r];
    let a;
    if (e.passKeys) {
      const s = o.type === "element" ? o.tagName : o.type === "mdxJsxFlowElement" || o.type === "mdxJsxTextElement" ? o.name : void 0;
      if (s) {
        const u = i.get(s) || 0;
        a = s + "-" + u, i.set(s, u + 1);
      }
    }
    const l = hv(e, o, a);
    l !== void 0 && n.push(l);
  }
  return n;
}
function OP(e, t, n) {
  const r = DC(e.schema, t);
  if (!(n == null || typeof n == "number" && Number.isNaN(n))) {
    if (Array.isArray(n) && (n = r.commaSeparated ? kC(n) : zC(n)), r.property === "style") {
      let i = typeof n == "object" ? n : TP(e, String(n));
      return e.stylePropertyNameCase === "css" && (i = IP(i)), ["style", i];
    }
    return [
      e.elementAttributeNameCase === "react" && r.space ? AC[r.property] || r.property : r.attribute,
      n
    ];
  }
}
function TP(e, t) {
  try {
    return fP(t, { reactCompat: !0 });
  } catch (n) {
    if (e.ignoreInvalidStyle)
      return {};
    const r = (
      /** @type {Error} */
      n
    ), i = new Qe("Cannot parse `style` attribute", {
      ancestors: e.ancestors,
      cause: r,
      ruleId: "style",
      source: "hast-util-to-jsx-runtime"
    });
    throw i.file = e.filePath || void 0, i.url = pv + "#cannot-parse-style-attribute", i;
  }
}
function gv(e, t, n) {
  let r;
  if (!n)
    r = { type: "Literal", value: t };
  else if (t.includes(".")) {
    const i = t.split(".");
    let o = -1, a;
    for (; ++o < i.length; ) {
      const l = gm(i[o]) ? { type: "Identifier", name: i[o] } : { type: "Literal", value: i[o] };
      a = a ? {
        type: "MemberExpression",
        object: a,
        property: l,
        computed: !!(o && l.type === "Literal"),
        optional: !1
      } : l;
    }
    r = a;
  } else
    r = gm(t) && !/^[a-z]/.test(t) ? { type: "Identifier", name: t } : { type: "Literal", value: t };
  if (r.type === "Literal") {
    const i = (
      /** @type {string | number} */
      r.value
    );
    return Qf.call(e.components, i) ? e.components[i] : i;
  }
  if (e.evaluater)
    return e.evaluater.evaluateExpression(r);
  No(e);
}
function No(e, t) {
  const n = new Qe(
    "Cannot handle MDX estrees without `createEvaluater`",
    {
      ancestors: e.ancestors,
      place: t,
      ruleId: "mdx-estree",
      source: "hast-util-to-jsx-runtime"
    }
  );
  throw n.file = e.filePath || void 0, n.url = pv + "#cannot-handle-mdx-estrees-without-createevaluater", n;
}
function IP(e) {
  const t = {};
  let n;
  for (n in e)
    Qf.call(e, n) && (t[AP(n)] = e[n]);
  return t;
}
function AP(e) {
  let t = e.replace(hP, LP);
  return t.slice(0, 3) === "ms-" && (t = "-" + t), t;
}
function LP(e) {
  return "-" + e.toLowerCase();
}
const nu = {
  action: ["form"],
  cite: ["blockquote", "del", "ins", "q"],
  data: ["object"],
  formAction: ["button", "input"],
  href: ["a", "area", "base", "link"],
  icon: ["menuitem"],
  itemId: null,
  manifest: ["html"],
  ping: ["a", "area"],
  poster: ["video"],
  src: [
    "audio",
    "embed",
    "iframe",
    "img",
    "input",
    "script",
    "source",
    "track",
    "video"
  ]
}, RP = {};
function Jf(e, t) {
  const n = t || RP, r = typeof n.includeImageAlt == "boolean" ? n.includeImageAlt : !0, i = typeof n.includeHtml == "boolean" ? n.includeHtml : !0;
  return yv(e, r, i);
}
function yv(e, t, n) {
  if (DP(e)) {
    if ("value" in e)
      return e.type === "html" && !n ? "" : e.value;
    if (t && "alt" in e && e.alt)
      return e.alt;
    if ("children" in e)
      return Nm(e.children, t, n);
  }
  return Array.isArray(e) ? Nm(e, t, n) : "";
}
function Nm(e, t, n) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; )
    r[i] = yv(e[i], t, n);
  return r.join("");
}
function DP(e) {
  return !!(e && typeof e == "object");
}
const Om = document.createElement("i");
function ed(e) {
  const t = "&" + e + ";";
  Om.innerHTML = t;
  const n = Om.textContent;
  return (
    // @ts-expect-error: TypeScript is wrong that `textContent` on elements can
    // yield `null`.
    n.charCodeAt(n.length - 1) === 59 && e !== "semi" || n === t ? !1 : n
  );
}
function xt(e, t, n, r) {
  const i = e.length;
  let o = 0, a;
  if (t < 0 ? t = -t > i ? 0 : i + t : t = t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4)
    a = Array.from(r), a.unshift(t, n), e.splice(...a);
  else
    for (n && e.splice(t, n); o < r.length; )
      a = r.slice(o, o + 1e4), a.unshift(t, 0), e.splice(...a), o += 1e4, t += 1e4;
}
function Tt(e, t) {
  return e.length > 0 ? (xt(e, e.length, 0, t), e) : t;
}
const Tm = {}.hasOwnProperty;
function vv(e) {
  const t = {};
  let n = -1;
  for (; ++n < e.length; )
    _P(t, e[n]);
  return t;
}
function _P(e, t) {
  let n;
  for (n in t) {
    const i = (Tm.call(e, n) ? e[n] : void 0) || (e[n] = {}), o = t[n];
    let a;
    if (o)
      for (a in o) {
        Tm.call(i, a) || (i[a] = []);
        const l = o[a];
        MP(
          // @ts-expect-error Looks like a list.
          i[a],
          Array.isArray(l) ? l : l ? [l] : []
        );
      }
  }
}
function MP(e, t) {
  let n = -1;
  const r = [];
  for (; ++n < t.length; )
    (t[n].add === "after" ? e : r).push(t[n]);
  xt(e, 0, 0, r);
}
function wv(e, t) {
  const n = Number.parseInt(e, t);
  return (
    // C0 except for HT, LF, FF, CR, space.
    n < 9 || n === 11 || n > 13 && n < 32 || // Control character (DEL) of C0, and C1 controls.
    n > 126 && n < 160 || // Lone high surrogates and low surrogates.
    n > 55295 && n < 57344 || // Noncharacters.
    n > 64975 && n < 65008 || /* eslint-disable no-bitwise */
    (n & 65535) === 65535 || (n & 65535) === 65534 || /* eslint-enable no-bitwise */
    // Out of range
    n > 1114111 ? "�" : String.fromCodePoint(n)
  );
}
function Kt(e) {
  return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
const tt = lr(/[A-Za-z]/), Ye = lr(/[\dA-Za-z]/), FP = lr(/[#-'*+\--9=?A-Z^-~]/);
function Cl(e) {
  return (
    // Special whitespace codes (which have negative values), C0 and Control
    // character DEL
    e !== null && (e < 32 || e === 127)
  );
}
const Cc = lr(/\d/), zP = lr(/[\dA-Fa-f]/), jP = lr(/[!-/:-@[-`{-~]/);
function te(e) {
  return e !== null && e < -2;
}
function ge(e) {
  return e !== null && (e < 0 || e === 32);
}
function ae(e) {
  return e === -2 || e === -1 || e === 32;
}
const is = lr(new RegExp("\\p{P}|\\p{S}", "u")), Or = lr(/\s/);
function lr(e) {
  return t;
  function t(n) {
    return n !== null && n > -1 && e.test(String.fromCharCode(n));
  }
}
function Ci(e) {
  const t = [];
  let n = -1, r = 0, i = 0;
  for (; ++n < e.length; ) {
    const o = e.charCodeAt(n);
    let a = "";
    if (o === 37 && Ye(e.charCodeAt(n + 1)) && Ye(e.charCodeAt(n + 2)))
      i = 2;
    else if (o < 128)
      /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (a = String.fromCharCode(o));
    else if (o > 55295 && o < 57344) {
      const l = e.charCodeAt(n + 1);
      o < 56320 && l > 56319 && l < 57344 ? (a = String.fromCharCode(o, l), i = 1) : a = "�";
    } else
      a = String.fromCharCode(o);
    a && (t.push(e.slice(r, n), encodeURIComponent(a)), r = n + i + 1, a = ""), i && (n += i, i = 0);
  }
  return t.join("") + e.slice(r);
}
function ue(e, t, n, r) {
  const i = r ? r - 1 : Number.POSITIVE_INFINITY;
  let o = 0;
  return a;
  function a(s) {
    return ae(s) ? (e.enter(n), l(s)) : t(s);
  }
  function l(s) {
    return ae(s) && o++ < i ? (e.consume(s), l) : (e.exit(n), t(s));
  }
}
const $P = {
  tokenize: UP
};
function UP(e) {
  const t = e.attempt(this.parser.constructs.contentInitial, r, i);
  let n;
  return t;
  function r(l) {
    if (l === null) {
      e.consume(l);
      return;
    }
    return e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), ue(e, t, "linePrefix");
  }
  function i(l) {
    return e.enter("paragraph"), o(l);
  }
  function o(l) {
    const s = e.enter("chunkText", {
      contentType: "text",
      previous: n
    });
    return n && (n.next = s), n = s, a(l);
  }
  function a(l) {
    if (l === null) {
      e.exit("chunkText"), e.exit("paragraph"), e.consume(l);
      return;
    }
    return te(l) ? (e.consume(l), e.exit("chunkText"), o) : (e.consume(l), a);
  }
}
const BP = {
  tokenize: VP
}, Im = {
  tokenize: HP
};
function VP(e) {
  const t = this, n = [];
  let r = 0, i, o, a;
  return l;
  function l(g) {
    if (r < n.length) {
      const x = n[r];
      return t.containerState = x[1], e.attempt(x[0].continuation, s, u)(g);
    }
    return u(g);
  }
  function s(g) {
    if (r++, t.containerState._closeFlow) {
      t.containerState._closeFlow = void 0, i && h();
      const x = t.events.length;
      let N = x, k;
      for (; N--; )
        if (t.events[N][0] === "exit" && t.events[N][1].type === "chunkFlow") {
          k = t.events[N][1].end;
          break;
        }
      y(r);
      let R = x;
      for (; R < t.events.length; )
        t.events[R][1].end = {
          ...k
        }, R++;
      return xt(t.events, N + 1, 0, t.events.slice(x)), t.events.length = R, u(g);
    }
    return l(g);
  }
  function u(g) {
    if (r === n.length) {
      if (!i)
        return d(g);
      if (i.currentConstruct && i.currentConstruct.concrete)
        return m(g);
      t.interrupt = !!(i.currentConstruct && !i._gfmTableDynamicInterruptHack);
    }
    return t.containerState = {}, e.check(Im, f, c)(g);
  }
  function f(g) {
    return i && h(), y(r), d(g);
  }
  function c(g) {
    return t.parser.lazy[t.now().line] = r !== n.length, a = t.now().offset, m(g);
  }
  function d(g) {
    return t.containerState = {}, e.attempt(Im, p, m)(g);
  }
  function p(g) {
    return r++, n.push([t.currentConstruct, t.containerState]), d(g);
  }
  function m(g) {
    if (g === null) {
      i && h(), y(0), e.consume(g);
      return;
    }
    return i = i || t.parser.flow(t.now()), e.enter("chunkFlow", {
      _tokenizer: i,
      contentType: "flow",
      previous: o
    }), v(g);
  }
  function v(g) {
    if (g === null) {
      E(e.exit("chunkFlow"), !0), y(0), e.consume(g);
      return;
    }
    return te(g) ? (e.consume(g), E(e.exit("chunkFlow")), r = 0, t.interrupt = void 0, l) : (e.consume(g), v);
  }
  function E(g, x) {
    const N = t.sliceStream(g);
    if (x && N.push(null), g.previous = o, o && (o.next = g), o = g, i.defineSkip(g.start), i.write(N), t.parser.lazy[g.start.line]) {
      let k = i.events.length;
      for (; k--; )
        if (
          // The token starts before the line ending…
          i.events[k][1].start.offset < a && // …and either is not ended yet…
          (!i.events[k][1].end || // …or ends after it.
          i.events[k][1].end.offset > a)
        )
          return;
      const R = t.events.length;
      let j = R, G, P;
      for (; j--; )
        if (t.events[j][0] === "exit" && t.events[j][1].type === "chunkFlow") {
          if (G) {
            P = t.events[j][1].end;
            break;
          }
          G = !0;
        }
      for (y(r), k = R; k < t.events.length; )
        t.events[k][1].end = {
          ...P
        }, k++;
      xt(t.events, j + 1, 0, t.events.slice(R)), t.events.length = k;
    }
  }
  function y(g) {
    let x = n.length;
    for (; x-- > g; ) {
      const N = n[x];
      t.containerState = N[1], N[0].exit.call(t, e);
    }
    n.length = g;
  }
  function h() {
    i.write([null]), o = void 0, i = void 0, t.containerState._closeFlow = void 0;
  }
}
function HP(e, t, n) {
  return ue(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
function bi(e) {
  if (e === null || ge(e) || Or(e))
    return 1;
  if (is(e))
    return 2;
}
function os(e, t, n) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; ) {
    const o = e[i].resolveAll;
    o && !r.includes(o) && (t = o(t, n), r.push(o));
  }
  return t;
}
const Pc = {
  name: "attention",
  resolveAll: WP,
  tokenize: qP
};
function WP(e, t) {
  let n = -1, r, i, o, a, l, s, u, f;
  for (; ++n < e.length; )
    if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
      for (r = n; r--; )
        if (e[r][0] === "exit" && e[r][1].type === "attentionSequence" && e[r][1]._open && // If the markers are the same:
        t.sliceSerialize(e[r][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
          if ((e[r][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[r][1].end.offset - e[r][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3))
            continue;
          s = e[r][1].end.offset - e[r][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1;
          const c = {
            ...e[r][1].end
          }, d = {
            ...e[n][1].start
          };
          Am(c, -s), Am(d, s), a = {
            type: s > 1 ? "strongSequence" : "emphasisSequence",
            start: c,
            end: {
              ...e[r][1].end
            }
          }, l = {
            type: s > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...e[n][1].start
            },
            end: d
          }, o = {
            type: s > 1 ? "strongText" : "emphasisText",
            start: {
              ...e[r][1].end
            },
            end: {
              ...e[n][1].start
            }
          }, i = {
            type: s > 1 ? "strong" : "emphasis",
            start: {
              ...a.start
            },
            end: {
              ...l.end
            }
          }, e[r][1].end = {
            ...a.start
          }, e[n][1].start = {
            ...l.end
          }, u = [], e[r][1].end.offset - e[r][1].start.offset && (u = Tt(u, [["enter", e[r][1], t], ["exit", e[r][1], t]])), u = Tt(u, [["enter", i, t], ["enter", a, t], ["exit", a, t], ["enter", o, t]]), u = Tt(u, os(t.parser.constructs.insideSpan.null, e.slice(r + 1, n), t)), u = Tt(u, [["exit", o, t], ["enter", l, t], ["exit", l, t], ["exit", i, t]]), e[n][1].end.offset - e[n][1].start.offset ? (f = 2, u = Tt(u, [["enter", e[n][1], t], ["exit", e[n][1], t]])) : f = 0, xt(e, r - 1, n - r + 3, u), n = r + u.length - f - 2;
          break;
        }
    }
  for (n = -1; ++n < e.length; )
    e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
  return e;
}
function qP(e, t) {
  const n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = bi(r);
  let o;
  return a;
  function a(s) {
    return o = s, e.enter("attentionSequence"), l(s);
  }
  function l(s) {
    if (s === o)
      return e.consume(s), l;
    const u = e.exit("attentionSequence"), f = bi(s), c = !f || f === 2 && i || n.includes(s), d = !i || i === 2 && f || n.includes(r);
    return u._open = !!(o === 42 ? c : c && (i || !d)), u._close = !!(o === 42 ? d : d && (f || !c)), t(s);
  }
}
function Am(e, t) {
  e.column += t, e.offset += t, e._bufferIndex += t;
}
const GP = {
  name: "autolink",
  tokenize: YP
};
function YP(e, t, n) {
  let r = 0;
  return i;
  function i(p) {
    return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(p), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), o;
  }
  function o(p) {
    return tt(p) ? (e.consume(p), a) : p === 64 ? n(p) : u(p);
  }
  function a(p) {
    return p === 43 || p === 45 || p === 46 || Ye(p) ? (r = 1, l(p)) : u(p);
  }
  function l(p) {
    return p === 58 ? (e.consume(p), r = 0, s) : (p === 43 || p === 45 || p === 46 || Ye(p)) && r++ < 32 ? (e.consume(p), l) : (r = 0, u(p));
  }
  function s(p) {
    return p === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(p), e.exit("autolinkMarker"), e.exit("autolink"), t) : p === null || p === 32 || p === 60 || Cl(p) ? n(p) : (e.consume(p), s);
  }
  function u(p) {
    return p === 64 ? (e.consume(p), f) : FP(p) ? (e.consume(p), u) : n(p);
  }
  function f(p) {
    return Ye(p) ? c(p) : n(p);
  }
  function c(p) {
    return p === 46 ? (e.consume(p), r = 0, f) : p === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(p), e.exit("autolinkMarker"), e.exit("autolink"), t) : d(p);
  }
  function d(p) {
    if ((p === 45 || Ye(p)) && r++ < 63) {
      const m = p === 45 ? d : c;
      return e.consume(p), m;
    }
    return n(p);
  }
}
const Ko = {
  partial: !0,
  tokenize: KP
};
function KP(e, t, n) {
  return r;
  function r(o) {
    return ae(o) ? ue(e, i, "linePrefix")(o) : i(o);
  }
  function i(o) {
    return o === null || te(o) ? t(o) : n(o);
  }
}
const bv = {
  continuation: {
    tokenize: XP
  },
  exit: ZP,
  name: "blockQuote",
  tokenize: QP
};
function QP(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    if (a === 62) {
      const l = r.containerState;
      return l.open || (e.enter("blockQuote", {
        _container: !0
      }), l.open = !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(a), e.exit("blockQuoteMarker"), o;
    }
    return n(a);
  }
  function o(a) {
    return ae(a) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(a), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(a));
  }
}
function XP(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return ae(a) ? ue(e, o, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(a) : o(a);
  }
  function o(a) {
    return e.attempt(bv, t, n)(a);
  }
}
function ZP(e) {
  e.exit("blockQuote");
}
const xv = {
  name: "characterEscape",
  tokenize: JP
};
function JP(e, t, n) {
  return r;
  function r(o) {
    return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(o), e.exit("escapeMarker"), i;
  }
  function i(o) {
    return jP(o) ? (e.enter("characterEscapeValue"), e.consume(o), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(o);
  }
}
const kv = {
  name: "characterReference",
  tokenize: eN
};
function eN(e, t, n) {
  const r = this;
  let i = 0, o, a;
  return l;
  function l(c) {
    return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(c), e.exit("characterReferenceMarker"), s;
  }
  function s(c) {
    return c === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(c), e.exit("characterReferenceMarkerNumeric"), u) : (e.enter("characterReferenceValue"), o = 31, a = Ye, f(c));
  }
  function u(c) {
    return c === 88 || c === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(c), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), o = 6, a = zP, f) : (e.enter("characterReferenceValue"), o = 7, a = Cc, f(c));
  }
  function f(c) {
    if (c === 59 && i) {
      const d = e.exit("characterReferenceValue");
      return a === Ye && !ed(r.sliceSerialize(d)) ? n(c) : (e.enter("characterReferenceMarker"), e.consume(c), e.exit("characterReferenceMarker"), e.exit("characterReference"), t);
    }
    return a(c) && i++ < o ? (e.consume(c), f) : n(c);
  }
}
const Lm = {
  partial: !0,
  tokenize: nN
}, Rm = {
  concrete: !0,
  name: "codeFenced",
  tokenize: tN
};
function tN(e, t, n) {
  const r = this, i = {
    partial: !0,
    tokenize: N
  };
  let o = 0, a = 0, l;
  return s;
  function s(k) {
    return u(k);
  }
  function u(k) {
    const R = r.events[r.events.length - 1];
    return o = R && R[1].type === "linePrefix" ? R[2].sliceSerialize(R[1], !0).length : 0, l = k, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), f(k);
  }
  function f(k) {
    return k === l ? (a++, e.consume(k), f) : a < 3 ? n(k) : (e.exit("codeFencedFenceSequence"), ae(k) ? ue(e, c, "whitespace")(k) : c(k));
  }
  function c(k) {
    return k === null || te(k) ? (e.exit("codeFencedFence"), r.interrupt ? t(k) : e.check(Lm, v, x)(k)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", {
      contentType: "string"
    }), d(k));
  }
  function d(k) {
    return k === null || te(k) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), c(k)) : ae(k) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), ue(e, p, "whitespace")(k)) : k === 96 && k === l ? n(k) : (e.consume(k), d);
  }
  function p(k) {
    return k === null || te(k) ? c(k) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", {
      contentType: "string"
    }), m(k));
  }
  function m(k) {
    return k === null || te(k) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), c(k)) : k === 96 && k === l ? n(k) : (e.consume(k), m);
  }
  function v(k) {
    return e.attempt(i, x, E)(k);
  }
  function E(k) {
    return e.enter("lineEnding"), e.consume(k), e.exit("lineEnding"), y;
  }
  function y(k) {
    return o > 0 && ae(k) ? ue(e, h, "linePrefix", o + 1)(k) : h(k);
  }
  function h(k) {
    return k === null || te(k) ? e.check(Lm, v, x)(k) : (e.enter("codeFlowValue"), g(k));
  }
  function g(k) {
    return k === null || te(k) ? (e.exit("codeFlowValue"), h(k)) : (e.consume(k), g);
  }
  function x(k) {
    return e.exit("codeFenced"), t(k);
  }
  function N(k, R, j) {
    let G = 0;
    return P;
    function P(C) {
      return k.enter("lineEnding"), k.consume(C), k.exit("lineEnding"), H;
    }
    function H(C) {
      return k.enter("codeFencedFence"), ae(C) ? ue(k, F, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(C) : F(C);
    }
    function F(C) {
      return C === l ? (k.enter("codeFencedFenceSequence"), q(C)) : j(C);
    }
    function q(C) {
      return C === l ? (G++, k.consume(C), q) : G >= a ? (k.exit("codeFencedFenceSequence"), ae(C) ? ue(k, Z, "whitespace")(C) : Z(C)) : j(C);
    }
    function Z(C) {
      return C === null || te(C) ? (k.exit("codeFencedFence"), R(C)) : j(C);
    }
  }
}
function nN(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return a === null ? n(a) : (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), o);
  }
  function o(a) {
    return r.parser.lazy[r.now().line] ? n(a) : t(a);
  }
}
const ru = {
  name: "codeIndented",
  tokenize: iN
}, rN = {
  partial: !0,
  tokenize: oN
};
function iN(e, t, n) {
  const r = this;
  return i;
  function i(u) {
    return e.enter("codeIndented"), ue(e, o, "linePrefix", 5)(u);
  }
  function o(u) {
    const f = r.events[r.events.length - 1];
    return f && f[1].type === "linePrefix" && f[2].sliceSerialize(f[1], !0).length >= 4 ? a(u) : n(u);
  }
  function a(u) {
    return u === null ? s(u) : te(u) ? e.attempt(rN, a, s)(u) : (e.enter("codeFlowValue"), l(u));
  }
  function l(u) {
    return u === null || te(u) ? (e.exit("codeFlowValue"), a(u)) : (e.consume(u), l);
  }
  function s(u) {
    return e.exit("codeIndented"), t(u);
  }
}
function oN(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return r.parser.lazy[r.now().line] ? n(a) : te(a) ? (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), i) : ue(e, o, "linePrefix", 5)(a);
  }
  function o(a) {
    const l = r.events[r.events.length - 1];
    return l && l[1].type === "linePrefix" && l[2].sliceSerialize(l[1], !0).length >= 4 ? t(a) : te(a) ? i(a) : n(a);
  }
}
const aN = {
  name: "codeText",
  previous: sN,
  resolve: lN,
  tokenize: uN
};
function lN(e) {
  let t = e.length - 4, n = 3, r, i;
  if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
    for (r = n; ++r < t; )
      if (e[r][1].type === "codeTextData") {
        e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
        break;
      }
  }
  for (r = n - 1, t++; ++r <= t; )
    i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
  return e;
}
function sN(e) {
  return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function uN(e, t, n) {
  let r = 0, i, o;
  return a;
  function a(c) {
    return e.enter("codeText"), e.enter("codeTextSequence"), l(c);
  }
  function l(c) {
    return c === 96 ? (e.consume(c), r++, l) : (e.exit("codeTextSequence"), s(c));
  }
  function s(c) {
    return c === null ? n(c) : c === 32 ? (e.enter("space"), e.consume(c), e.exit("space"), s) : c === 96 ? (o = e.enter("codeTextSequence"), i = 0, f(c)) : te(c) ? (e.enter("lineEnding"), e.consume(c), e.exit("lineEnding"), s) : (e.enter("codeTextData"), u(c));
  }
  function u(c) {
    return c === null || c === 32 || c === 96 || te(c) ? (e.exit("codeTextData"), s(c)) : (e.consume(c), u);
  }
  function f(c) {
    return c === 96 ? (e.consume(c), i++, f) : i === r ? (e.exit("codeTextSequence"), e.exit("codeText"), t(c)) : (o.type = "codeTextData", u(c));
  }
}
class cN {
  /**
   * @param {ReadonlyArray<T> | null | undefined} [initial]
   *   Initial items (optional).
   * @returns
   *   Splice buffer.
   */
  constructor(t) {
    this.left = t ? [...t] : [], this.right = [];
  }
  /**
   * Array access;
   * does not move the cursor.
   *
   * @param {number} index
   *   Index.
   * @return {T}
   *   Item.
   */
  get(t) {
    if (t < 0 || t >= this.left.length + this.right.length)
      throw new RangeError("Cannot access index `" + t + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    return t < this.left.length ? this.left[t] : this.right[this.right.length - t + this.left.length - 1];
  }
  /**
   * The length of the splice buffer, one greater than the largest index in the
   * array.
   */
  get length() {
    return this.left.length + this.right.length;
  }
  /**
   * Remove and return `list[0]`;
   * moves the cursor to `0`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  shift() {
    return this.setCursor(0), this.right.pop();
  }
  /**
   * Slice the buffer to get an array;
   * does not move the cursor.
   *
   * @param {number} start
   *   Start.
   * @param {number | null | undefined} [end]
   *   End (optional).
   * @returns {Array<T>}
   *   Array of items.
   */
  slice(t, n) {
    const r = n ?? Number.POSITIVE_INFINITY;
    return r < this.left.length ? this.left.slice(t, r) : t > this.left.length ? this.right.slice(this.right.length - r + this.left.length, this.right.length - t + this.left.length).reverse() : this.left.slice(t).concat(this.right.slice(this.right.length - r + this.left.length).reverse());
  }
  /**
   * Mimics the behavior of Array.prototype.splice() except for the change of
   * interface necessary to avoid segfaults when patching in very large arrays.
   *
   * This operation moves cursor is moved to `start` and results in the cursor
   * placed after any inserted items.
   *
   * @param {number} start
   *   Start;
   *   zero-based index at which to start changing the array;
   *   negative numbers count backwards from the end of the array and values
   *   that are out-of bounds are clamped to the appropriate end of the array.
   * @param {number | null | undefined} [deleteCount=0]
   *   Delete count (default: `0`);
   *   maximum number of elements to delete, starting from start.
   * @param {Array<T> | null | undefined} [items=[]]
   *   Items to include in place of the deleted items (default: `[]`).
   * @return {Array<T>}
   *   Any removed items.
   */
  splice(t, n, r) {
    const i = n || 0;
    this.setCursor(Math.trunc(t));
    const o = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
    return r && zi(this.left, r), o.reverse();
  }
  /**
   * Remove and return the highest-numbered item in the array, so
   * `list[list.length - 1]`;
   * Moves the cursor to `length`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  pop() {
    return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
  }
  /**
   * Inserts a single item to the high-numbered side of the array;
   * moves the cursor to `length`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  push(t) {
    this.setCursor(Number.POSITIVE_INFINITY), this.left.push(t);
  }
  /**
   * Inserts many items to the high-numbered side of the array.
   * Moves the cursor to `length`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  pushMany(t) {
    this.setCursor(Number.POSITIVE_INFINITY), zi(this.left, t);
  }
  /**
   * Inserts a single item to the low-numbered side of the array;
   * Moves the cursor to `0`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  unshift(t) {
    this.setCursor(0), this.right.push(t);
  }
  /**
   * Inserts many items to the low-numbered side of the array;
   * moves the cursor to `0`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  unshiftMany(t) {
    this.setCursor(0), zi(this.right, t.reverse());
  }
  /**
   * Move the cursor to a specific position in the array. Requires
   * time proportional to the distance moved.
   *
   * If `n < 0`, the cursor will end up at the beginning.
   * If `n > length`, the cursor will end up at the end.
   *
   * @param {number} n
   *   Position.
   * @return {undefined}
   *   Nothing.
   */
  setCursor(t) {
    if (!(t === this.left.length || t > this.left.length && this.right.length === 0 || t < 0 && this.left.length === 0))
      if (t < this.left.length) {
        const n = this.left.splice(t, Number.POSITIVE_INFINITY);
        zi(this.right, n.reverse());
      } else {
        const n = this.right.splice(this.left.length + this.right.length - t, Number.POSITIVE_INFINITY);
        zi(this.left, n.reverse());
      }
  }
}
function zi(e, t) {
  let n = 0;
  if (t.length < 1e4)
    e.push(...t);
  else
    for (; n < t.length; )
      e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
function Ev(e) {
  const t = {};
  let n = -1, r, i, o, a, l, s, u;
  const f = new cN(e);
  for (; ++n < f.length; ) {
    for (; n in t; )
      n = t[n];
    if (r = f.get(n), n && r[1].type === "chunkFlow" && f.get(n - 1)[1].type === "listItemPrefix" && (s = r[1]._tokenizer.events, o = 0, o < s.length && s[o][1].type === "lineEndingBlank" && (o += 2), o < s.length && s[o][1].type === "content"))
      for (; ++o < s.length && s[o][1].type !== "content"; )
        s[o][1].type === "chunkText" && (s[o][1]._isInFirstContentOfListItem = !0, o++);
    if (r[0] === "enter")
      r[1].contentType && (Object.assign(t, fN(f, n)), n = t[n], u = !0);
    else if (r[1]._container) {
      for (o = n, i = void 0; o--; )
        if (a = f.get(o), a[1].type === "lineEnding" || a[1].type === "lineEndingBlank")
          a[0] === "enter" && (i && (f.get(i)[1].type = "lineEndingBlank"), a[1].type = "lineEnding", i = o);
        else if (!(a[1].type === "linePrefix" || a[1].type === "listItemIndent"))
          break;
      i && (r[1].end = {
        ...f.get(i)[1].start
      }, l = f.slice(i, n), l.unshift(r), f.splice(i, n - i + 1, l));
    }
  }
  return xt(e, 0, Number.POSITIVE_INFINITY, f.slice(0)), !u;
}
function fN(e, t) {
  const n = e.get(t)[1], r = e.get(t)[2];
  let i = t - 1;
  const o = [];
  let a = n._tokenizer;
  a || (a = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (a._contentTypeTextTrailing = !0));
  const l = a.events, s = [], u = {};
  let f, c, d = -1, p = n, m = 0, v = 0;
  const E = [v];
  for (; p; ) {
    for (; e.get(++i)[1] !== p; )
      ;
    o.push(i), p._tokenizer || (f = r.sliceStream(p), p.next || f.push(null), c && a.defineSkip(p.start), p._isInFirstContentOfListItem && (a._gfmTasklistFirstContentOfListItem = !0), a.write(f), p._isInFirstContentOfListItem && (a._gfmTasklistFirstContentOfListItem = void 0)), c = p, p = p.next;
  }
  for (p = n; ++d < l.length; )
    // Find a void token that includes a break.
    l[d][0] === "exit" && l[d - 1][0] === "enter" && l[d][1].type === l[d - 1][1].type && l[d][1].start.line !== l[d][1].end.line && (v = d + 1, E.push(v), p._tokenizer = void 0, p.previous = void 0, p = p.next);
  for (a.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : E.pop(), d = E.length; d--; ) {
    const y = l.slice(E[d], E[d + 1]), h = o.pop();
    s.push([h, h + y.length - 1]), e.splice(h, 2, y);
  }
  for (s.reverse(), d = -1; ++d < s.length; )
    u[m + s[d][0]] = m + s[d][1], m += s[d][1] - s[d][0] - 1;
  return u;
}
const dN = {
  resolve: hN,
  tokenize: mN
}, pN = {
  partial: !0,
  tokenize: gN
};
function hN(e) {
  return Ev(e), e;
}
function mN(e, t) {
  let n;
  return r;
  function r(l) {
    return e.enter("content"), n = e.enter("chunkContent", {
      contentType: "content"
    }), i(l);
  }
  function i(l) {
    return l === null ? o(l) : te(l) ? e.check(pN, a, o)(l) : (e.consume(l), i);
  }
  function o(l) {
    return e.exit("chunkContent"), e.exit("content"), t(l);
  }
  function a(l) {
    return e.consume(l), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
      contentType: "content",
      previous: n
    }), n = n.next, i;
  }
}
function gN(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), ue(e, o, "linePrefix");
  }
  function o(a) {
    if (a === null || te(a))
      return n(a);
    const l = r.events[r.events.length - 1];
    return !r.parser.constructs.disable.null.includes("codeIndented") && l && l[1].type === "linePrefix" && l[2].sliceSerialize(l[1], !0).length >= 4 ? t(a) : e.interrupt(r.parser.constructs.flow, n, t)(a);
  }
}
function Sv(e, t, n, r, i, o, a, l, s) {
  const u = s || Number.POSITIVE_INFINITY;
  let f = 0;
  return c;
  function c(y) {
    return y === 60 ? (e.enter(r), e.enter(i), e.enter(o), e.consume(y), e.exit(o), d) : y === null || y === 32 || y === 41 || Cl(y) ? n(y) : (e.enter(r), e.enter(a), e.enter(l), e.enter("chunkString", {
      contentType: "string"
    }), v(y));
  }
  function d(y) {
    return y === 62 ? (e.enter(o), e.consume(y), e.exit(o), e.exit(i), e.exit(r), t) : (e.enter(l), e.enter("chunkString", {
      contentType: "string"
    }), p(y));
  }
  function p(y) {
    return y === 62 ? (e.exit("chunkString"), e.exit(l), d(y)) : y === null || y === 60 || te(y) ? n(y) : (e.consume(y), y === 92 ? m : p);
  }
  function m(y) {
    return y === 60 || y === 62 || y === 92 ? (e.consume(y), p) : p(y);
  }
  function v(y) {
    return !f && (y === null || y === 41 || ge(y)) ? (e.exit("chunkString"), e.exit(l), e.exit(a), e.exit(r), t(y)) : f < u && y === 40 ? (e.consume(y), f++, v) : y === 41 ? (e.consume(y), f--, v) : y === null || y === 32 || y === 40 || Cl(y) ? n(y) : (e.consume(y), y === 92 ? E : v);
  }
  function E(y) {
    return y === 40 || y === 41 || y === 92 ? (e.consume(y), v) : v(y);
  }
}
function Cv(e, t, n, r, i, o) {
  const a = this;
  let l = 0, s;
  return u;
  function u(p) {
    return e.enter(r), e.enter(i), e.consume(p), e.exit(i), e.enter(o), f;
  }
  function f(p) {
    return l > 999 || p === null || p === 91 || p === 93 && !s || // To do: remove in the future once we’ve switched from
    // `micromark-extension-footnote` to `micromark-extension-gfm-footnote`,
    // which doesn’t need this.
    // Hidden footnotes hook.
    /* c8 ignore next 3 */
    p === 94 && !l && "_hiddenFootnoteSupport" in a.parser.constructs ? n(p) : p === 93 ? (e.exit(o), e.enter(i), e.consume(p), e.exit(i), e.exit(r), t) : te(p) ? (e.enter("lineEnding"), e.consume(p), e.exit("lineEnding"), f) : (e.enter("chunkString", {
      contentType: "string"
    }), c(p));
  }
  function c(p) {
    return p === null || p === 91 || p === 93 || te(p) || l++ > 999 ? (e.exit("chunkString"), f(p)) : (e.consume(p), s || (s = !ae(p)), p === 92 ? d : c);
  }
  function d(p) {
    return p === 91 || p === 92 || p === 93 ? (e.consume(p), l++, c) : c(p);
  }
}
function Pv(e, t, n, r, i, o) {
  let a;
  return l;
  function l(d) {
    return d === 34 || d === 39 || d === 40 ? (e.enter(r), e.enter(i), e.consume(d), e.exit(i), a = d === 40 ? 41 : d, s) : n(d);
  }
  function s(d) {
    return d === a ? (e.enter(i), e.consume(d), e.exit(i), e.exit(r), t) : (e.enter(o), u(d));
  }
  function u(d) {
    return d === a ? (e.exit(o), s(a)) : d === null ? n(d) : te(d) ? (e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), ue(e, u, "linePrefix")) : (e.enter("chunkString", {
      contentType: "string"
    }), f(d));
  }
  function f(d) {
    return d === a || d === null || te(d) ? (e.exit("chunkString"), u(d)) : (e.consume(d), d === 92 ? c : f);
  }
  function c(d) {
    return d === a || d === 92 ? (e.consume(d), f) : f(d);
  }
}
function oo(e, t) {
  let n;
  return r;
  function r(i) {
    return te(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : ae(i) ? ue(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i);
  }
}
const yN = {
  name: "definition",
  tokenize: wN
}, vN = {
  partial: !0,
  tokenize: bN
};
function wN(e, t, n) {
  const r = this;
  let i;
  return o;
  function o(p) {
    return e.enter("definition"), a(p);
  }
  function a(p) {
    return Cv.call(
      r,
      e,
      l,
      // Note: we don’t need to reset the way `markdown-rs` does.
      n,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString"
    )(p);
  }
  function l(p) {
    return i = Kt(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), p === 58 ? (e.enter("definitionMarker"), e.consume(p), e.exit("definitionMarker"), s) : n(p);
  }
  function s(p) {
    return ge(p) ? oo(e, u)(p) : u(p);
  }
  function u(p) {
    return Sv(
      e,
      f,
      // Note: we don’t need to reset the way `markdown-rs` does.
      n,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString"
    )(p);
  }
  function f(p) {
    return e.attempt(vN, c, c)(p);
  }
  function c(p) {
    return ae(p) ? ue(e, d, "whitespace")(p) : d(p);
  }
  function d(p) {
    return p === null || te(p) ? (e.exit("definition"), r.parser.defined.push(i), t(p)) : n(p);
  }
}
function bN(e, t, n) {
  return r;
  function r(l) {
    return ge(l) ? oo(e, i)(l) : n(l);
  }
  function i(l) {
    return Pv(e, o, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(l);
  }
  function o(l) {
    return ae(l) ? ue(e, a, "whitespace")(l) : a(l);
  }
  function a(l) {
    return l === null || te(l) ? t(l) : n(l);
  }
}
const xN = {
  name: "hardBreakEscape",
  tokenize: kN
};
function kN(e, t, n) {
  return r;
  function r(o) {
    return e.enter("hardBreakEscape"), e.consume(o), i;
  }
  function i(o) {
    return te(o) ? (e.exit("hardBreakEscape"), t(o)) : n(o);
  }
}
const EN = {
  name: "headingAtx",
  resolve: SN,
  tokenize: CN
};
function SN(e, t) {
  let n = e.length - 2, r = 3, i, o;
  return e[r][1].type === "whitespace" && (r += 2), n - 2 > r && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && e[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r && (i = {
    type: "atxHeadingText",
    start: e[r][1].start,
    end: e[n][1].end
  }, o = {
    type: "chunkText",
    start: e[r][1].start,
    end: e[n][1].end,
    contentType: "text"
  }, xt(e, r, n - r + 1, [["enter", i, t], ["enter", o, t], ["exit", o, t], ["exit", i, t]])), e;
}
function CN(e, t, n) {
  let r = 0;
  return i;
  function i(f) {
    return e.enter("atxHeading"), o(f);
  }
  function o(f) {
    return e.enter("atxHeadingSequence"), a(f);
  }
  function a(f) {
    return f === 35 && r++ < 6 ? (e.consume(f), a) : f === null || ge(f) ? (e.exit("atxHeadingSequence"), l(f)) : n(f);
  }
  function l(f) {
    return f === 35 ? (e.enter("atxHeadingSequence"), s(f)) : f === null || te(f) ? (e.exit("atxHeading"), t(f)) : ae(f) ? ue(e, l, "whitespace")(f) : (e.enter("atxHeadingText"), u(f));
  }
  function s(f) {
    return f === 35 ? (e.consume(f), s) : (e.exit("atxHeadingSequence"), l(f));
  }
  function u(f) {
    return f === null || f === 35 || ge(f) ? (e.exit("atxHeadingText"), l(f)) : (e.consume(f), u);
  }
}
const PN = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
], Dm = ["pre", "script", "style", "textarea"], NN = {
  concrete: !0,
  name: "htmlFlow",
  resolveTo: IN,
  tokenize: AN
}, ON = {
  partial: !0,
  tokenize: RN
}, TN = {
  partial: !0,
  tokenize: LN
};
function IN(e) {
  let t = e.length;
  for (; t-- && !(e[t][0] === "enter" && e[t][1].type === "htmlFlow"); )
    ;
  return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
}
function AN(e, t, n) {
  const r = this;
  let i, o, a, l, s;
  return u;
  function u(b) {
    return f(b);
  }
  function f(b) {
    return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(b), c;
  }
  function c(b) {
    return b === 33 ? (e.consume(b), d) : b === 47 ? (e.consume(b), o = !0, v) : b === 63 ? (e.consume(b), i = 3, r.interrupt ? t : w) : tt(b) ? (e.consume(b), a = String.fromCharCode(b), E) : n(b);
  }
  function d(b) {
    return b === 45 ? (e.consume(b), i = 2, p) : b === 91 ? (e.consume(b), i = 5, l = 0, m) : tt(b) ? (e.consume(b), i = 4, r.interrupt ? t : w) : n(b);
  }
  function p(b) {
    return b === 45 ? (e.consume(b), r.interrupt ? t : w) : n(b);
  }
  function m(b) {
    const se = "CDATA[";
    return b === se.charCodeAt(l++) ? (e.consume(b), l === se.length ? r.interrupt ? t : F : m) : n(b);
  }
  function v(b) {
    return tt(b) ? (e.consume(b), a = String.fromCharCode(b), E) : n(b);
  }
  function E(b) {
    if (b === null || b === 47 || b === 62 || ge(b)) {
      const se = b === 47, ot = a.toLowerCase();
      return !se && !o && Dm.includes(ot) ? (i = 1, r.interrupt ? t(b) : F(b)) : PN.includes(a.toLowerCase()) ? (i = 6, se ? (e.consume(b), y) : r.interrupt ? t(b) : F(b)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(b) : o ? h(b) : g(b));
    }
    return b === 45 || Ye(b) ? (e.consume(b), a += String.fromCharCode(b), E) : n(b);
  }
  function y(b) {
    return b === 62 ? (e.consume(b), r.interrupt ? t : F) : n(b);
  }
  function h(b) {
    return ae(b) ? (e.consume(b), h) : P(b);
  }
  function g(b) {
    return b === 47 ? (e.consume(b), P) : b === 58 || b === 95 || tt(b) ? (e.consume(b), x) : ae(b) ? (e.consume(b), g) : P(b);
  }
  function x(b) {
    return b === 45 || b === 46 || b === 58 || b === 95 || Ye(b) ? (e.consume(b), x) : N(b);
  }
  function N(b) {
    return b === 61 ? (e.consume(b), k) : ae(b) ? (e.consume(b), N) : g(b);
  }
  function k(b) {
    return b === null || b === 60 || b === 61 || b === 62 || b === 96 ? n(b) : b === 34 || b === 39 ? (e.consume(b), s = b, R) : ae(b) ? (e.consume(b), k) : j(b);
  }
  function R(b) {
    return b === s ? (e.consume(b), s = null, G) : b === null || te(b) ? n(b) : (e.consume(b), R);
  }
  function j(b) {
    return b === null || b === 34 || b === 39 || b === 47 || b === 60 || b === 61 || b === 62 || b === 96 || ge(b) ? N(b) : (e.consume(b), j);
  }
  function G(b) {
    return b === 47 || b === 62 || ae(b) ? g(b) : n(b);
  }
  function P(b) {
    return b === 62 ? (e.consume(b), H) : n(b);
  }
  function H(b) {
    return b === null || te(b) ? F(b) : ae(b) ? (e.consume(b), H) : n(b);
  }
  function F(b) {
    return b === 45 && i === 2 ? (e.consume(b), D) : b === 60 && i === 1 ? (e.consume(b), U) : b === 62 && i === 4 ? (e.consume(b), ne) : b === 63 && i === 3 ? (e.consume(b), w) : b === 93 && i === 5 ? (e.consume(b), W) : te(b) && (i === 6 || i === 7) ? (e.exit("htmlFlowData"), e.check(ON, oe, q)(b)) : b === null || te(b) ? (e.exit("htmlFlowData"), q(b)) : (e.consume(b), F);
  }
  function q(b) {
    return e.check(TN, Z, oe)(b);
  }
  function Z(b) {
    return e.enter("lineEnding"), e.consume(b), e.exit("lineEnding"), C;
  }
  function C(b) {
    return b === null || te(b) ? q(b) : (e.enter("htmlFlowData"), F(b));
  }
  function D(b) {
    return b === 45 ? (e.consume(b), w) : F(b);
  }
  function U(b) {
    return b === 47 ? (e.consume(b), a = "", _) : F(b);
  }
  function _(b) {
    if (b === 62) {
      const se = a.toLowerCase();
      return Dm.includes(se) ? (e.consume(b), ne) : F(b);
    }
    return tt(b) && a.length < 8 ? (e.consume(b), a += String.fromCharCode(b), _) : F(b);
  }
  function W(b) {
    return b === 93 ? (e.consume(b), w) : F(b);
  }
  function w(b) {
    return b === 62 ? (e.consume(b), ne) : b === 45 && i === 2 ? (e.consume(b), w) : F(b);
  }
  function ne(b) {
    return b === null || te(b) ? (e.exit("htmlFlowData"), oe(b)) : (e.consume(b), ne);
  }
  function oe(b) {
    return e.exit("htmlFlow"), t(b);
  }
}
function LN(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return te(a) ? (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), o) : n(a);
  }
  function o(a) {
    return r.parser.lazy[r.now().line] ? n(a) : t(a);
  }
}
function RN(e, t, n) {
  return r;
  function r(i) {
    return e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), e.attempt(Ko, t, n);
  }
}
const DN = {
  name: "htmlText",
  tokenize: _N
};
function _N(e, t, n) {
  const r = this;
  let i, o, a;
  return l;
  function l(w) {
    return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(w), s;
  }
  function s(w) {
    return w === 33 ? (e.consume(w), u) : w === 47 ? (e.consume(w), N) : w === 63 ? (e.consume(w), g) : tt(w) ? (e.consume(w), j) : n(w);
  }
  function u(w) {
    return w === 45 ? (e.consume(w), f) : w === 91 ? (e.consume(w), o = 0, m) : tt(w) ? (e.consume(w), h) : n(w);
  }
  function f(w) {
    return w === 45 ? (e.consume(w), p) : n(w);
  }
  function c(w) {
    return w === null ? n(w) : w === 45 ? (e.consume(w), d) : te(w) ? (a = c, U(w)) : (e.consume(w), c);
  }
  function d(w) {
    return w === 45 ? (e.consume(w), p) : c(w);
  }
  function p(w) {
    return w === 62 ? D(w) : w === 45 ? d(w) : c(w);
  }
  function m(w) {
    const ne = "CDATA[";
    return w === ne.charCodeAt(o++) ? (e.consume(w), o === ne.length ? v : m) : n(w);
  }
  function v(w) {
    return w === null ? n(w) : w === 93 ? (e.consume(w), E) : te(w) ? (a = v, U(w)) : (e.consume(w), v);
  }
  function E(w) {
    return w === 93 ? (e.consume(w), y) : v(w);
  }
  function y(w) {
    return w === 62 ? D(w) : w === 93 ? (e.consume(w), y) : v(w);
  }
  function h(w) {
    return w === null || w === 62 ? D(w) : te(w) ? (a = h, U(w)) : (e.consume(w), h);
  }
  function g(w) {
    return w === null ? n(w) : w === 63 ? (e.consume(w), x) : te(w) ? (a = g, U(w)) : (e.consume(w), g);
  }
  function x(w) {
    return w === 62 ? D(w) : g(w);
  }
  function N(w) {
    return tt(w) ? (e.consume(w), k) : n(w);
  }
  function k(w) {
    return w === 45 || Ye(w) ? (e.consume(w), k) : R(w);
  }
  function R(w) {
    return te(w) ? (a = R, U(w)) : ae(w) ? (e.consume(w), R) : D(w);
  }
  function j(w) {
    return w === 45 || Ye(w) ? (e.consume(w), j) : w === 47 || w === 62 || ge(w) ? G(w) : n(w);
  }
  function G(w) {
    return w === 47 ? (e.consume(w), D) : w === 58 || w === 95 || tt(w) ? (e.consume(w), P) : te(w) ? (a = G, U(w)) : ae(w) ? (e.consume(w), G) : D(w);
  }
  function P(w) {
    return w === 45 || w === 46 || w === 58 || w === 95 || Ye(w) ? (e.consume(w), P) : H(w);
  }
  function H(w) {
    return w === 61 ? (e.consume(w), F) : te(w) ? (a = H, U(w)) : ae(w) ? (e.consume(w), H) : G(w);
  }
  function F(w) {
    return w === null || w === 60 || w === 61 || w === 62 || w === 96 ? n(w) : w === 34 || w === 39 ? (e.consume(w), i = w, q) : te(w) ? (a = F, U(w)) : ae(w) ? (e.consume(w), F) : (e.consume(w), Z);
  }
  function q(w) {
    return w === i ? (e.consume(w), i = void 0, C) : w === null ? n(w) : te(w) ? (a = q, U(w)) : (e.consume(w), q);
  }
  function Z(w) {
    return w === null || w === 34 || w === 39 || w === 60 || w === 61 || w === 96 ? n(w) : w === 47 || w === 62 || ge(w) ? G(w) : (e.consume(w), Z);
  }
  function C(w) {
    return w === 47 || w === 62 || ge(w) ? G(w) : n(w);
  }
  function D(w) {
    return w === 62 ? (e.consume(w), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(w);
  }
  function U(w) {
    return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(w), e.exit("lineEnding"), _;
  }
  function _(w) {
    return ae(w) ? ue(e, W, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(w) : W(w);
  }
  function W(w) {
    return e.enter("htmlTextData"), a(w);
  }
}
const td = {
  name: "labelEnd",
  resolveAll: jN,
  resolveTo: $N,
  tokenize: UN
}, MN = {
  tokenize: BN
}, FN = {
  tokenize: VN
}, zN = {
  tokenize: HN
};
function jN(e) {
  let t = -1;
  const n = [];
  for (; ++t < e.length; ) {
    const r = e[t][1];
    if (n.push(e[t]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
      const i = r.type === "labelImage" ? 4 : 2;
      r.type = "data", t += i;
    }
  }
  return e.length !== n.length && xt(e, 0, e.length, n), e;
}
function $N(e, t) {
  let n = e.length, r = 0, i, o, a, l;
  for (; n--; )
    if (i = e[n][1], o) {
      if (i.type === "link" || i.type === "labelLink" && i._inactive)
        break;
      e[n][0] === "enter" && i.type === "labelLink" && (i._inactive = !0);
    } else if (a) {
      if (e[n][0] === "enter" && (i.type === "labelImage" || i.type === "labelLink") && !i._balanced && (o = n, i.type !== "labelLink")) {
        r = 2;
        break;
      }
    } else
      i.type === "labelEnd" && (a = n);
  const s = {
    type: e[o][1].type === "labelLink" ? "link" : "image",
    start: {
      ...e[o][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  }, u = {
    type: "label",
    start: {
      ...e[o][1].start
    },
    end: {
      ...e[a][1].end
    }
  }, f = {
    type: "labelText",
    start: {
      ...e[o + r + 2][1].end
    },
    end: {
      ...e[a - 2][1].start
    }
  };
  return l = [["enter", s, t], ["enter", u, t]], l = Tt(l, e.slice(o + 1, o + r + 3)), l = Tt(l, [["enter", f, t]]), l = Tt(l, os(t.parser.constructs.insideSpan.null, e.slice(o + r + 4, a - 3), t)), l = Tt(l, [["exit", f, t], e[a - 2], e[a - 1], ["exit", u, t]]), l = Tt(l, e.slice(a + 1)), l = Tt(l, [["exit", s, t]]), xt(e, o, e.length, l), e;
}
function UN(e, t, n) {
  const r = this;
  let i = r.events.length, o, a;
  for (; i--; )
    if ((r.events[i][1].type === "labelImage" || r.events[i][1].type === "labelLink") && !r.events[i][1]._balanced) {
      o = r.events[i][1];
      break;
    }
  return l;
  function l(d) {
    return o ? o._inactive ? c(d) : (a = r.parser.defined.includes(Kt(r.sliceSerialize({
      start: o.end,
      end: r.now()
    }))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(d), e.exit("labelMarker"), e.exit("labelEnd"), s) : n(d);
  }
  function s(d) {
    return d === 40 ? e.attempt(MN, f, a ? f : c)(d) : d === 91 ? e.attempt(FN, f, a ? u : c)(d) : a ? f(d) : c(d);
  }
  function u(d) {
    return e.attempt(zN, f, c)(d);
  }
  function f(d) {
    return t(d);
  }
  function c(d) {
    return o._balanced = !0, n(d);
  }
}
function BN(e, t, n) {
  return r;
  function r(c) {
    return e.enter("resource"), e.enter("resourceMarker"), e.consume(c), e.exit("resourceMarker"), i;
  }
  function i(c) {
    return ge(c) ? oo(e, o)(c) : o(c);
  }
  function o(c) {
    return c === 41 ? f(c) : Sv(e, a, l, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(c);
  }
  function a(c) {
    return ge(c) ? oo(e, s)(c) : f(c);
  }
  function l(c) {
    return n(c);
  }
  function s(c) {
    return c === 34 || c === 39 || c === 40 ? Pv(e, u, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(c) : f(c);
  }
  function u(c) {
    return ge(c) ? oo(e, f)(c) : f(c);
  }
  function f(c) {
    return c === 41 ? (e.enter("resourceMarker"), e.consume(c), e.exit("resourceMarker"), e.exit("resource"), t) : n(c);
  }
}
function VN(e, t, n) {
  const r = this;
  return i;
  function i(l) {
    return Cv.call(r, e, o, a, "reference", "referenceMarker", "referenceString")(l);
  }
  function o(l) {
    return r.parser.defined.includes(Kt(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(l) : n(l);
  }
  function a(l) {
    return n(l);
  }
}
function HN(e, t, n) {
  return r;
  function r(o) {
    return e.enter("reference"), e.enter("referenceMarker"), e.consume(o), e.exit("referenceMarker"), i;
  }
  function i(o) {
    return o === 93 ? (e.enter("referenceMarker"), e.consume(o), e.exit("referenceMarker"), e.exit("reference"), t) : n(o);
  }
}
const WN = {
  name: "labelStartImage",
  resolveAll: td.resolveAll,
  tokenize: qN
};
function qN(e, t, n) {
  const r = this;
  return i;
  function i(l) {
    return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(l), e.exit("labelImageMarker"), o;
  }
  function o(l) {
    return l === 91 ? (e.enter("labelMarker"), e.consume(l), e.exit("labelMarker"), e.exit("labelImage"), a) : n(l);
  }
  function a(l) {
    return l === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(l) : t(l);
  }
}
const GN = {
  name: "labelStartLink",
  resolveAll: td.resolveAll,
  tokenize: YN
};
function YN(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return e.enter("labelLink"), e.enter("labelMarker"), e.consume(a), e.exit("labelMarker"), e.exit("labelLink"), o;
  }
  function o(a) {
    return a === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(a) : t(a);
  }
}
const iu = {
  name: "lineEnding",
  tokenize: KN
};
function KN(e, t) {
  return n;
  function n(r) {
    return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), ue(e, t, "linePrefix");
  }
}
const Va = {
  name: "thematicBreak",
  tokenize: QN
};
function QN(e, t, n) {
  let r = 0, i;
  return o;
  function o(u) {
    return e.enter("thematicBreak"), a(u);
  }
  function a(u) {
    return i = u, l(u);
  }
  function l(u) {
    return u === i ? (e.enter("thematicBreakSequence"), s(u)) : r >= 3 && (u === null || te(u)) ? (e.exit("thematicBreak"), t(u)) : n(u);
  }
  function s(u) {
    return u === i ? (e.consume(u), r++, s) : (e.exit("thematicBreakSequence"), ae(u) ? ue(e, l, "whitespace")(u) : l(u));
  }
}
const lt = {
  continuation: {
    tokenize: eO
  },
  exit: nO,
  name: "list",
  tokenize: JN
}, XN = {
  partial: !0,
  tokenize: rO
}, ZN = {
  partial: !0,
  tokenize: tO
};
function JN(e, t, n) {
  const r = this, i = r.events[r.events.length - 1];
  let o = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, a = 0;
  return l;
  function l(p) {
    const m = r.containerState.type || (p === 42 || p === 43 || p === 45 ? "listUnordered" : "listOrdered");
    if (m === "listUnordered" ? !r.containerState.marker || p === r.containerState.marker : Cc(p)) {
      if (r.containerState.type || (r.containerState.type = m, e.enter(m, {
        _container: !0
      })), m === "listUnordered")
        return e.enter("listItemPrefix"), p === 42 || p === 45 ? e.check(Va, n, u)(p) : u(p);
      if (!r.interrupt || p === 49)
        return e.enter("listItemPrefix"), e.enter("listItemValue"), s(p);
    }
    return n(p);
  }
  function s(p) {
    return Cc(p) && ++a < 10 ? (e.consume(p), s) : (!r.interrupt || a < 2) && (r.containerState.marker ? p === r.containerState.marker : p === 41 || p === 46) ? (e.exit("listItemValue"), u(p)) : n(p);
  }
  function u(p) {
    return e.enter("listItemMarker"), e.consume(p), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || p, e.check(
      Ko,
      // Can’t be empty when interrupting.
      r.interrupt ? n : f,
      e.attempt(XN, d, c)
    );
  }
  function f(p) {
    return r.containerState.initialBlankLine = !0, o++, d(p);
  }
  function c(p) {
    return ae(p) ? (e.enter("listItemPrefixWhitespace"), e.consume(p), e.exit("listItemPrefixWhitespace"), d) : n(p);
  }
  function d(p) {
    return r.containerState.size = o + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(p);
  }
}
function eO(e, t, n) {
  const r = this;
  return r.containerState._closeFlow = void 0, e.check(Ko, i, o);
  function i(l) {
    return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, ue(e, t, "listItemIndent", r.containerState.size + 1)(l);
  }
  function o(l) {
    return r.containerState.furtherBlankLines || !ae(l) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, a(l)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(ZN, t, a)(l));
  }
  function a(l) {
    return r.containerState._closeFlow = !0, r.interrupt = void 0, ue(e, e.attempt(lt, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(l);
  }
}
function tO(e, t, n) {
  const r = this;
  return ue(e, i, "listItemIndent", r.containerState.size + 1);
  function i(o) {
    const a = r.events[r.events.length - 1];
    return a && a[1].type === "listItemIndent" && a[2].sliceSerialize(a[1], !0).length === r.containerState.size ? t(o) : n(o);
  }
}
function nO(e) {
  e.exit(this.containerState.type);
}
function rO(e, t, n) {
  const r = this;
  return ue(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  function i(o) {
    const a = r.events[r.events.length - 1];
    return !ae(o) && a && a[1].type === "listItemPrefixWhitespace" ? t(o) : n(o);
  }
}
const _m = {
  name: "setextUnderline",
  resolveTo: iO,
  tokenize: oO
};
function iO(e, t) {
  let n = e.length, r, i, o;
  for (; n--; )
    if (e[n][0] === "enter") {
      if (e[n][1].type === "content") {
        r = n;
        break;
      }
      e[n][1].type === "paragraph" && (i = n);
    } else
      e[n][1].type === "content" && e.splice(n, 1), !o && e[n][1].type === "definition" && (o = n);
  const a = {
    type: "setextHeading",
    start: {
      ...e[r][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  };
  return e[i][1].type = "setextHeadingText", o ? (e.splice(i, 0, ["enter", a, t]), e.splice(o + 1, 0, ["exit", e[r][1], t]), e[r][1].end = {
    ...e[o][1].end
  }) : e[r][1] = a, e.push(["exit", a, t]), e;
}
function oO(e, t, n) {
  const r = this;
  let i;
  return o;
  function o(u) {
    let f = r.events.length, c;
    for (; f--; )
      if (r.events[f][1].type !== "lineEnding" && r.events[f][1].type !== "linePrefix" && r.events[f][1].type !== "content") {
        c = r.events[f][1].type === "paragraph";
        break;
      }
    return !r.parser.lazy[r.now().line] && (r.interrupt || c) ? (e.enter("setextHeadingLine"), i = u, a(u)) : n(u);
  }
  function a(u) {
    return e.enter("setextHeadingLineSequence"), l(u);
  }
  function l(u) {
    return u === i ? (e.consume(u), l) : (e.exit("setextHeadingLineSequence"), ae(u) ? ue(e, s, "lineSuffix")(u) : s(u));
  }
  function s(u) {
    return u === null || te(u) ? (e.exit("setextHeadingLine"), t(u)) : n(u);
  }
}
const aO = {
  tokenize: lO
};
function lO(e) {
  const t = this, n = e.attempt(
    // Try to parse a blank line.
    Ko,
    r,
    // Try to parse initial flow (essentially, only code).
    e.attempt(this.parser.constructs.flowInitial, i, ue(e, e.attempt(this.parser.constructs.flow, i, e.attempt(dN, i)), "linePrefix"))
  );
  return n;
  function r(o) {
    if (o === null) {
      e.consume(o);
      return;
    }
    return e.enter("lineEndingBlank"), e.consume(o), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
  }
  function i(o) {
    if (o === null) {
      e.consume(o);
      return;
    }
    return e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), t.currentConstruct = void 0, n;
  }
}
const sO = {
  resolveAll: Ov()
}, uO = Nv("string"), cO = Nv("text");
function Nv(e) {
  return {
    resolveAll: Ov(e === "text" ? fO : void 0),
    tokenize: t
  };
  function t(n) {
    const r = this, i = this.parser.constructs[e], o = n.attempt(i, a, l);
    return a;
    function a(f) {
      return u(f) ? o(f) : l(f);
    }
    function l(f) {
      if (f === null) {
        n.consume(f);
        return;
      }
      return n.enter("data"), n.consume(f), s;
    }
    function s(f) {
      return u(f) ? (n.exit("data"), o(f)) : (n.consume(f), s);
    }
    function u(f) {
      if (f === null)
        return !0;
      const c = i[f];
      let d = -1;
      if (c)
        for (; ++d < c.length; ) {
          const p = c[d];
          if (!p.previous || p.previous.call(r, r.previous))
            return !0;
        }
      return !1;
    }
  }
}
function Ov(e) {
  return t;
  function t(n, r) {
    let i = -1, o;
    for (; ++i <= n.length; )
      o === void 0 ? n[i] && n[i][1].type === "data" && (o = i, i++) : (!n[i] || n[i][1].type !== "data") && (i !== o + 2 && (n[o][1].end = n[i - 1][1].end, n.splice(o + 2, i - o - 2), i = o + 2), o = void 0);
    return e ? e(n, r) : n;
  }
}
function fO(e, t) {
  let n = 0;
  for (; ++n <= e.length; )
    if ((n === e.length || e[n][1].type === "lineEnding") && e[n - 1][1].type === "data") {
      const r = e[n - 1][1], i = t.sliceStream(r);
      let o = i.length, a = -1, l = 0, s;
      for (; o--; ) {
        const u = i[o];
        if (typeof u == "string") {
          for (a = u.length; u.charCodeAt(a - 1) === 32; )
            l++, a--;
          if (a)
            break;
          a = -1;
        } else if (u === -2)
          s = !0, l++;
        else if (u !== -1) {
          o++;
          break;
        }
      }
      if (t._contentTypeTextTrailing && n === e.length && (l = 0), l) {
        const u = {
          type: n === e.length || s || l < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: o ? a : r.start._bufferIndex + a,
            _index: r.start._index + o,
            line: r.end.line,
            column: r.end.column - l,
            offset: r.end.offset - l
          },
          end: {
            ...r.end
          }
        };
        r.end = {
          ...u.start
        }, r.start.offset === r.end.offset ? Object.assign(r, u) : (e.splice(n, 0, ["enter", u, t], ["exit", u, t]), n += 2);
      }
      n++;
    }
  return e;
}
const dO = {
  42: lt,
  43: lt,
  45: lt,
  48: lt,
  49: lt,
  50: lt,
  51: lt,
  52: lt,
  53: lt,
  54: lt,
  55: lt,
  56: lt,
  57: lt,
  62: bv
}, pO = {
  91: yN
}, hO = {
  [-2]: ru,
  [-1]: ru,
  32: ru
}, mO = {
  35: EN,
  42: Va,
  45: [_m, Va],
  60: NN,
  61: _m,
  95: Va,
  96: Rm,
  126: Rm
}, gO = {
  38: kv,
  92: xv
}, yO = {
  [-5]: iu,
  [-4]: iu,
  [-3]: iu,
  33: WN,
  38: kv,
  42: Pc,
  60: [GP, DN],
  91: GN,
  92: [xN, xv],
  93: td,
  95: Pc,
  96: aN
}, vO = {
  null: [Pc, sO]
}, wO = {
  null: [42, 95]
}, bO = {
  null: []
}, xO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  attentionMarkers: wO,
  contentInitial: pO,
  disable: bO,
  document: dO,
  flow: mO,
  flowInitial: hO,
  insideSpan: vO,
  string: gO,
  text: yO
}, Symbol.toStringTag, { value: "Module" }));
function kO(e, t, n) {
  let r = {
    _bufferIndex: -1,
    _index: 0,
    line: n && n.line || 1,
    column: n && n.column || 1,
    offset: n && n.offset || 0
  };
  const i = {}, o = [];
  let a = [], l = [];
  const s = {
    attempt: R(N),
    check: R(k),
    consume: h,
    enter: g,
    exit: x,
    interrupt: R(k, {
      interrupt: !0
    })
  }, u = {
    code: null,
    containerState: {},
    defineSkip: v,
    events: [],
    now: m,
    parser: e,
    previous: null,
    sliceSerialize: d,
    sliceStream: p,
    write: c
  };
  let f = t.tokenize.call(u, s);
  return t.resolveAll && o.push(t), u;
  function c(H) {
    return a = Tt(a, H), E(), a[a.length - 1] !== null ? [] : (j(t, 0), u.events = os(o, u.events, u), u.events);
  }
  function d(H, F) {
    return SO(p(H), F);
  }
  function p(H) {
    return EO(a, H);
  }
  function m() {
    const {
      _bufferIndex: H,
      _index: F,
      line: q,
      column: Z,
      offset: C
    } = r;
    return {
      _bufferIndex: H,
      _index: F,
      line: q,
      column: Z,
      offset: C
    };
  }
  function v(H) {
    i[H.line] = H.column, P();
  }
  function E() {
    let H;
    for (; r._index < a.length; ) {
      const F = a[r._index];
      if (typeof F == "string")
        for (H = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === H && r._bufferIndex < F.length; )
          y(F.charCodeAt(r._bufferIndex));
      else
        y(F);
    }
  }
  function y(H) {
    f = f(H);
  }
  function h(H) {
    te(H) ? (r.line++, r.column = 1, r.offset += H === -3 ? 2 : 1, P()) : H !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === // Points w/ non-negative `_bufferIndex` reference
    // strings.
    /** @type {string} */
    a[r._index].length && (r._bufferIndex = -1, r._index++)), u.previous = H;
  }
  function g(H, F) {
    const q = F || {};
    return q.type = H, q.start = m(), u.events.push(["enter", q, u]), l.push(q), q;
  }
  function x(H) {
    const F = l.pop();
    return F.end = m(), u.events.push(["exit", F, u]), F;
  }
  function N(H, F) {
    j(H, F.from);
  }
  function k(H, F) {
    F.restore();
  }
  function R(H, F) {
    return q;
    function q(Z, C, D) {
      let U, _, W, w;
      return Array.isArray(Z) ? (
        /* c8 ignore next 1 */
        oe(Z)
      ) : "tokenize" in Z ? (
        // Looks like a construct.
        oe([
          /** @type {Construct} */
          Z
        ])
      ) : ne(Z);
      function ne(he) {
        return at;
        function at(_t) {
          const Xt = _t !== null && he[_t], dn = _t !== null && he.null, Rr = [
            // To do: add more extension tests.
            /* c8 ignore next 2 */
            ...Array.isArray(Xt) ? Xt : Xt ? [Xt] : [],
            ...Array.isArray(dn) ? dn : dn ? [dn] : []
          ];
          return oe(Rr)(_t);
        }
      }
      function oe(he) {
        return U = he, _ = 0, he.length === 0 ? D : b(he[_]);
      }
      function b(he) {
        return at;
        function at(_t) {
          return w = G(), W = he, he.partial || (u.currentConstruct = he), he.name && u.parser.constructs.disable.null.includes(he.name) ? ot() : he.tokenize.call(
            // If we do have fields, create an object w/ `context` as its
            // prototype.
            // This allows a “live binding”, which is needed for `interrupt`.
            F ? Object.assign(Object.create(u), F) : u,
            s,
            se,
            ot
          )(_t);
        }
      }
      function se(he) {
        return H(W, w), C;
      }
      function ot(he) {
        return w.restore(), ++_ < U.length ? b(U[_]) : D;
      }
    }
  }
  function j(H, F) {
    H.resolveAll && !o.includes(H) && o.push(H), H.resolve && xt(u.events, F, u.events.length - F, H.resolve(u.events.slice(F), u)), H.resolveTo && (u.events = H.resolveTo(u.events, u));
  }
  function G() {
    const H = m(), F = u.previous, q = u.currentConstruct, Z = u.events.length, C = Array.from(l);
    return {
      from: Z,
      restore: D
    };
    function D() {
      r = H, u.previous = F, u.currentConstruct = q, u.events.length = Z, l = C, P();
    }
  }
  function P() {
    r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
  }
}
function EO(e, t) {
  const n = t.start._index, r = t.start._bufferIndex, i = t.end._index, o = t.end._bufferIndex;
  let a;
  if (n === i)
    a = [e[n].slice(r, o)];
  else {
    if (a = e.slice(n, i), r > -1) {
      const l = a[0];
      typeof l == "string" ? a[0] = l.slice(r) : a.shift();
    }
    o > 0 && a.push(e[i].slice(0, o));
  }
  return a;
}
function SO(e, t) {
  let n = -1;
  const r = [];
  let i;
  for (; ++n < e.length; ) {
    const o = e[n];
    let a;
    if (typeof o == "string")
      a = o;
    else
      switch (o) {
        case -5: {
          a = "\r";
          break;
        }
        case -4: {
          a = `
`;
          break;
        }
        case -3: {
          a = `\r
`;
          break;
        }
        case -2: {
          a = t ? " " : "	";
          break;
        }
        case -1: {
          if (!t && i)
            continue;
          a = " ";
          break;
        }
        default:
          a = String.fromCharCode(o);
      }
    i = o === -2, r.push(a);
  }
  return r.join("");
}
function CO(e) {
  const r = {
    constructs: (
      /** @type {FullNormalizedExtension} */
      vv([xO, ...(e || {}).extensions || []])
    ),
    content: i($P),
    defined: [],
    document: i(BP),
    flow: i(aO),
    lazy: {},
    string: i(uO),
    text: i(cO)
  };
  return r;
  function i(o) {
    return a;
    function a(l) {
      return kO(r, o, l);
    }
  }
}
function PO(e) {
  for (; !Ev(e); )
    ;
  return e;
}
const Mm = /[\0\t\n\r]/g;
function NO() {
  let e = 1, t = "", n = !0, r;
  return i;
  function i(o, a, l) {
    const s = [];
    let u, f, c, d, p;
    for (o = t + (typeof o == "string" ? o.toString() : new TextDecoder(a || void 0).decode(o)), c = 0, t = "", n && (o.charCodeAt(0) === 65279 && c++, n = void 0); c < o.length; ) {
      if (Mm.lastIndex = c, u = Mm.exec(o), d = u && u.index !== void 0 ? u.index : o.length, p = o.charCodeAt(d), !u) {
        t = o.slice(c);
        break;
      }
      if (p === 10 && c === d && r)
        s.push(-3), r = void 0;
      else
        switch (r && (s.push(-5), r = void 0), c < d && (s.push(o.slice(c, d)), e += d - c), p) {
          case 0: {
            s.push(65533), e++;
            break;
          }
          case 9: {
            for (f = Math.ceil(e / 4) * 4, s.push(-2); e++ < f; )
              s.push(-1);
            break;
          }
          case 10: {
            s.push(-4), e = 1;
            break;
          }
          default:
            r = !0, e = 1;
        }
      c = d + 1;
    }
    return l && (r && s.push(-5), t && s.push(t), s.push(null)), s;
  }
}
const OO = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function TO(e) {
  return e.replace(OO, IO);
}
function IO(e, t, n) {
  if (t)
    return t;
  if (n.charCodeAt(0) === 35) {
    const i = n.charCodeAt(1), o = i === 120 || i === 88;
    return wv(n.slice(o ? 2 : 1), o ? 16 : 10);
  }
  return ed(n) || e;
}
const Tv = {}.hasOwnProperty;
function AO(e, t, n) {
  return typeof t != "string" && (n = t, t = void 0), LO(n)(PO(CO(n).document().write(NO()(e, t, !0))));
}
function LO(e) {
  const t = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: o(S),
      autolinkProtocol: G,
      autolinkEmail: G,
      atxHeading: o(Oi),
      blockQuote: o(dn),
      characterEscape: G,
      characterReference: G,
      codeFenced: o(Rr),
      codeFencedFenceInfo: a,
      codeFencedFenceMeta: a,
      codeIndented: o(Rr, a),
      codeText: o(Xo, a),
      codeTextData: G,
      data: G,
      codeFlowValue: G,
      definition: o(gs),
      definitionDestinationString: a,
      definitionLabelString: a,
      definitionTitleString: a,
      emphasis: o(Zo),
      hardBreakEscape: o(ys),
      hardBreakTrailing: o(ys),
      htmlFlow: o(vs, a),
      htmlFlowData: G,
      htmlText: o(vs, a),
      htmlTextData: G,
      image: o(bd),
      label: a,
      link: o(S),
      listItem: o(M),
      listItemValue: d,
      listOrdered: o(L, c),
      listUnordered: o(L),
      paragraph: o(Q),
      reference: b,
      referenceString: a,
      resourceDestinationString: a,
      resourceTitleString: a,
      setextHeading: o(Oi),
      strong: o(Y),
      thematicBreak: o(ee)
    },
    exit: {
      atxHeading: s(),
      atxHeadingSequence: N,
      autolink: s(),
      autolinkEmail: Xt,
      autolinkProtocol: _t,
      blockQuote: s(),
      characterEscapeValue: P,
      characterReferenceMarkerHexadecimal: ot,
      characterReferenceMarkerNumeric: ot,
      characterReferenceValue: he,
      characterReference: at,
      codeFenced: s(E),
      codeFencedFence: v,
      codeFencedFenceInfo: p,
      codeFencedFenceMeta: m,
      codeFlowValue: P,
      codeIndented: s(y),
      codeText: s(C),
      codeTextData: P,
      data: P,
      definition: s(),
      definitionDestinationString: x,
      definitionLabelString: h,
      definitionTitleString: g,
      emphasis: s(),
      hardBreakEscape: s(F),
      hardBreakTrailing: s(F),
      htmlFlow: s(q),
      htmlFlowData: P,
      htmlText: s(Z),
      htmlTextData: P,
      image: s(U),
      label: W,
      labelText: _,
      lineEnding: H,
      link: s(D),
      listItem: s(),
      listOrdered: s(),
      listUnordered: s(),
      paragraph: s(),
      referenceString: se,
      resourceDestinationString: w,
      resourceTitleString: ne,
      resource: oe,
      setextHeading: s(j),
      setextHeadingLineSequence: R,
      setextHeadingText: k,
      strong: s(),
      thematicBreak: s()
    }
  };
  Iv(t, (e || {}).mdastExtensions || []);
  const n = {};
  return r;
  function r(I) {
    let z = {
      type: "root",
      children: []
    };
    const J = {
      stack: [z],
      tokenStack: [],
      config: t,
      enter: l,
      exit: u,
      buffer: a,
      resume: f,
      data: n
    }, re = [];
    let fe = -1;
    for (; ++fe < I.length; )
      if (I[fe][1].type === "listOrdered" || I[fe][1].type === "listUnordered")
        if (I[fe][0] === "enter")
          re.push(fe);
        else {
          const Ze = re.pop();
          fe = i(I, Ze, fe);
        }
    for (fe = -1; ++fe < I.length; ) {
      const Ze = t[I[fe][0]];
      Tv.call(Ze, I[fe][1].type) && Ze[I[fe][1].type].call(Object.assign({
        sliceSerialize: I[fe][2].sliceSerialize
      }, J), I[fe][1]);
    }
    if (J.tokenStack.length > 0) {
      const Ze = J.tokenStack[J.tokenStack.length - 1];
      (Ze[1] || Fm).call(J, void 0, Ze[0]);
    }
    for (z.position = {
      start: _n(I.length > 0 ? I[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: _n(I.length > 0 ? I[I.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    }, fe = -1; ++fe < t.transforms.length; )
      z = t.transforms[fe](z) || z;
    return z;
  }
  function i(I, z, J) {
    let re = z - 1, fe = -1, Ze = !1, Mt, Ft, An, sr;
    for (; ++re <= J; ) {
      const He = I[re];
      switch (He[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          He[0] === "enter" ? fe++ : fe--, sr = void 0;
          break;
        }
        case "lineEndingBlank": {
          He[0] === "enter" && (Mt && !sr && !fe && !An && (An = re), sr = void 0);
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          sr = void 0;
      }
      if (!fe && He[0] === "enter" && He[1].type === "listItemPrefix" || fe === -1 && He[0] === "exit" && (He[1].type === "listUnordered" || He[1].type === "listOrdered")) {
        if (Mt) {
          let Dr = re;
          for (Ft = void 0; Dr--; ) {
            const pn = I[Dr];
            if (pn[1].type === "lineEnding" || pn[1].type === "lineEndingBlank") {
              if (pn[0] === "exit")
                continue;
              Ft && (I[Ft][1].type = "lineEndingBlank", Ze = !0), pn[1].type = "lineEnding", Ft = Dr;
            } else if (!(pn[1].type === "linePrefix" || pn[1].type === "blockQuotePrefix" || pn[1].type === "blockQuotePrefixWhitespace" || pn[1].type === "blockQuoteMarker" || pn[1].type === "listItemIndent"))
              break;
          }
          An && (!Ft || An < Ft) && (Mt._spread = !0), Mt.end = Object.assign({}, Ft ? I[Ft][1].start : He[1].end), I.splice(Ft || re, 0, ["exit", Mt, He[2]]), re++, J++;
        }
        if (He[1].type === "listItemPrefix") {
          const Dr = {
            type: "listItem",
            _spread: !1,
            start: Object.assign({}, He[1].start),
            // @ts-expect-error: we’ll add `end` in a second.
            end: void 0
          };
          Mt = Dr, I.splice(re, 0, ["enter", Dr, He[2]]), re++, J++, An = void 0, sr = !0;
        }
      }
    }
    return I[z][1]._spread = Ze, J;
  }
  function o(I, z) {
    return J;
    function J(re) {
      l.call(this, I(re), re), z && z.call(this, re);
    }
  }
  function a() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function l(I, z, J) {
    this.stack[this.stack.length - 1].children.push(I), this.stack.push(I), this.tokenStack.push([z, J || void 0]), I.position = {
      start: _n(z.start),
      // @ts-expect-error: `end` will be patched later.
      end: void 0
    };
  }
  function s(I) {
    return z;
    function z(J) {
      I && I.call(this, J), u.call(this, J);
    }
  }
  function u(I, z) {
    const J = this.stack.pop(), re = this.tokenStack.pop();
    if (re)
      re[0].type !== I.type && (z ? z.call(this, I, re[0]) : (re[1] || Fm).call(this, I, re[0]));
    else
      throw new Error("Cannot close `" + I.type + "` (" + io({
        start: I.start,
        end: I.end
      }) + "): it’s not open");
    J.position.end = _n(I.end);
  }
  function f() {
    return Jf(this.stack.pop());
  }
  function c() {
    this.data.expectingFirstListItemValue = !0;
  }
  function d(I) {
    if (this.data.expectingFirstListItemValue) {
      const z = this.stack[this.stack.length - 2];
      z.start = Number.parseInt(this.sliceSerialize(I), 10), this.data.expectingFirstListItemValue = void 0;
    }
  }
  function p() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.lang = I;
  }
  function m() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.meta = I;
  }
  function v() {
    this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
  }
  function E() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.value = I.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
  }
  function y() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.value = I.replace(/(\r?\n|\r)$/g, "");
  }
  function h(I) {
    const z = this.resume(), J = this.stack[this.stack.length - 1];
    J.label = z, J.identifier = Kt(this.sliceSerialize(I)).toLowerCase();
  }
  function g() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.title = I;
  }
  function x() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.url = I;
  }
  function N(I) {
    const z = this.stack[this.stack.length - 1];
    if (!z.depth) {
      const J = this.sliceSerialize(I).length;
      z.depth = J;
    }
  }
  function k() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function R(I) {
    const z = this.stack[this.stack.length - 1];
    z.depth = this.sliceSerialize(I).codePointAt(0) === 61 ? 1 : 2;
  }
  function j() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function G(I) {
    const J = this.stack[this.stack.length - 1].children;
    let re = J[J.length - 1];
    (!re || re.type !== "text") && (re = V(), re.position = {
      start: _n(I.start),
      // @ts-expect-error: we’ll add `end` later.
      end: void 0
    }, J.push(re)), this.stack.push(re);
  }
  function P(I) {
    const z = this.stack.pop();
    z.value += this.sliceSerialize(I), z.position.end = _n(I.end);
  }
  function H(I) {
    const z = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const J = z.children[z.children.length - 1];
      J.position.end = _n(I.end), this.data.atHardBreak = void 0;
      return;
    }
    !this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(z.type) && (G.call(this, I), P.call(this, I));
  }
  function F() {
    this.data.atHardBreak = !0;
  }
  function q() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.value = I;
  }
  function Z() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.value = I;
  }
  function C() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.value = I;
  }
  function D() {
    const I = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const z = this.data.referenceType || "shortcut";
      I.type += "Reference", I.referenceType = z, delete I.url, delete I.title;
    } else
      delete I.identifier, delete I.label;
    this.data.referenceType = void 0;
  }
  function U() {
    const I = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const z = this.data.referenceType || "shortcut";
      I.type += "Reference", I.referenceType = z, delete I.url, delete I.title;
    } else
      delete I.identifier, delete I.label;
    this.data.referenceType = void 0;
  }
  function _(I) {
    const z = this.sliceSerialize(I), J = this.stack[this.stack.length - 2];
    J.label = TO(z), J.identifier = Kt(z).toLowerCase();
  }
  function W() {
    const I = this.stack[this.stack.length - 1], z = this.resume(), J = this.stack[this.stack.length - 1];
    if (this.data.inReference = !0, J.type === "link") {
      const re = I.children;
      J.children = re;
    } else
      J.alt = z;
  }
  function w() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.url = I;
  }
  function ne() {
    const I = this.resume(), z = this.stack[this.stack.length - 1];
    z.title = I;
  }
  function oe() {
    this.data.inReference = void 0;
  }
  function b() {
    this.data.referenceType = "collapsed";
  }
  function se(I) {
    const z = this.resume(), J = this.stack[this.stack.length - 1];
    J.label = z, J.identifier = Kt(this.sliceSerialize(I)).toLowerCase(), this.data.referenceType = "full";
  }
  function ot(I) {
    this.data.characterReferenceType = I.type;
  }
  function he(I) {
    const z = this.sliceSerialize(I), J = this.data.characterReferenceType;
    let re;
    J ? (re = wv(z, J === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : re = ed(z);
    const fe = this.stack[this.stack.length - 1];
    fe.value += re;
  }
  function at(I) {
    const z = this.stack.pop();
    z.position.end = _n(I.end);
  }
  function _t(I) {
    P.call(this, I);
    const z = this.stack[this.stack.length - 1];
    z.url = this.sliceSerialize(I);
  }
  function Xt(I) {
    P.call(this, I);
    const z = this.stack[this.stack.length - 1];
    z.url = "mailto:" + this.sliceSerialize(I);
  }
  function dn() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function Rr() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function Xo() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function gs() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function Zo() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function Oi() {
    return {
      type: "heading",
      // @ts-expect-error `depth` will be set later.
      depth: 0,
      children: []
    };
  }
  function ys() {
    return {
      type: "break"
    };
  }
  function vs() {
    return {
      type: "html",
      value: ""
    };
  }
  function bd() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function S() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function L(I) {
    return {
      type: "list",
      ordered: I.type === "listOrdered",
      start: null,
      spread: I._spread,
      children: []
    };
  }
  function M(I) {
    return {
      type: "listItem",
      spread: I._spread,
      checked: null,
      children: []
    };
  }
  function Q() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function Y() {
    return {
      type: "strong",
      children: []
    };
  }
  function V() {
    return {
      type: "text",
      value: ""
    };
  }
  function ee() {
    return {
      type: "thematicBreak"
    };
  }
}
function _n(e) {
  return {
    line: e.line,
    column: e.column,
    offset: e.offset
  };
}
function Iv(e, t) {
  let n = -1;
  for (; ++n < t.length; ) {
    const r = t[n];
    Array.isArray(r) ? Iv(e, r) : RO(e, r);
  }
}
function RO(e, t) {
  let n;
  for (n in t)
    if (Tv.call(t, n))
      switch (n) {
        case "canContainEols": {
          const r = t[n];
          r && e[n].push(...r);
          break;
        }
        case "transforms": {
          const r = t[n];
          r && e[n].push(...r);
          break;
        }
        case "enter":
        case "exit": {
          const r = t[n];
          r && Object.assign(e[n], r);
          break;
        }
      }
}
function Fm(e, t) {
  throw e ? new Error("Cannot close `" + e.type + "` (" + io({
    start: e.start,
    end: e.end
  }) + "): a different token (`" + t.type + "`, " + io({
    start: t.start,
    end: t.end
  }) + ") is open") : new Error("Cannot close document, a token (`" + t.type + "`, " + io({
    start: t.start,
    end: t.end
  }) + ") is still open");
}
function DO(e) {
  const t = this;
  t.parser = n;
  function n(r) {
    return AO(r, {
      ...t.data("settings"),
      ...e,
      // Note: these options are not in the readme.
      // The goal is for them to be set by plugins on `data` instead of being
      // passed by users.
      extensions: t.data("micromarkExtensions") || [],
      mdastExtensions: t.data("fromMarkdownExtensions") || []
    });
  }
}
function _O(e, t) {
  const n = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(t), !0)
  };
  return e.patch(t, n), e.applyData(t, n);
}
function MO(e, t) {
  const n = { type: "element", tagName: "br", properties: {}, children: [] };
  return e.patch(t, n), [e.applyData(t, n), { type: "text", value: `
` }];
}
function FO(e, t) {
  const n = t.value ? t.value + `
` : "", r = {};
  t.lang && (r.className = ["language-" + t.lang]);
  let i = {
    type: "element",
    tagName: "code",
    properties: r,
    children: [{ type: "text", value: n }]
  };
  return t.meta && (i.data = { meta: t.meta }), e.patch(t, i), i = e.applyData(t, i), i = { type: "element", tagName: "pre", properties: {}, children: [i] }, e.patch(t, i), i;
}
function zO(e, t) {
  const n = {
    type: "element",
    tagName: "del",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
function jO(e, t) {
  const n = {
    type: "element",
    tagName: "em",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
function $O(e, t) {
  const n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", r = String(t.identifier).toUpperCase(), i = Ci(r.toLowerCase()), o = e.footnoteOrder.indexOf(r);
  let a, l = e.footnoteCounts.get(r);
  l === void 0 ? (l = 0, e.footnoteOrder.push(r), a = e.footnoteOrder.length) : a = o + 1, l += 1, e.footnoteCounts.set(r, l);
  const s = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + n + "fn-" + i,
      id: n + "fnref-" + i + (l > 1 ? "-" + l : ""),
      dataFootnoteRef: !0,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{ type: "text", value: String(a) }]
  };
  e.patch(t, s);
  const u = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [s]
  };
  return e.patch(t, u), e.applyData(t, u);
}
function UO(e, t) {
  const n = {
    type: "element",
    tagName: "h" + t.depth,
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
function BO(e, t) {
  if (e.options.allowDangerousHtml) {
    const n = { type: "raw", value: t.value };
    return e.patch(t, n), e.applyData(t, n);
  }
}
function Av(e, t) {
  const n = t.referenceType;
  let r = "]";
  if (n === "collapsed" ? r += "[]" : n === "full" && (r += "[" + (t.label || t.identifier) + "]"), t.type === "imageReference")
    return [{ type: "text", value: "![" + t.alt + r }];
  const i = e.all(t), o = i[0];
  o && o.type === "text" ? o.value = "[" + o.value : i.unshift({ type: "text", value: "[" });
  const a = i[i.length - 1];
  return a && a.type === "text" ? a.value += r : i.push({ type: "text", value: r }), i;
}
function VO(e, t) {
  const n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
  if (!r)
    return Av(e, t);
  const i = { src: Ci(r.url || ""), alt: t.alt };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  const o = { type: "element", tagName: "img", properties: i, children: [] };
  return e.patch(t, o), e.applyData(t, o);
}
function HO(e, t) {
  const n = { src: Ci(t.url) };
  t.alt !== null && t.alt !== void 0 && (n.alt = t.alt), t.title !== null && t.title !== void 0 && (n.title = t.title);
  const r = { type: "element", tagName: "img", properties: n, children: [] };
  return e.patch(t, r), e.applyData(t, r);
}
function WO(e, t) {
  const n = { type: "text", value: t.value.replace(/\r?\n|\r/g, " ") };
  e.patch(t, n);
  const r = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [n]
  };
  return e.patch(t, r), e.applyData(t, r);
}
function qO(e, t) {
  const n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
  if (!r)
    return Av(e, t);
  const i = { href: Ci(r.url || "") };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  const o = {
    type: "element",
    tagName: "a",
    properties: i,
    children: e.all(t)
  };
  return e.patch(t, o), e.applyData(t, o);
}
function GO(e, t) {
  const n = { href: Ci(t.url) };
  t.title !== null && t.title !== void 0 && (n.title = t.title);
  const r = {
    type: "element",
    tagName: "a",
    properties: n,
    children: e.all(t)
  };
  return e.patch(t, r), e.applyData(t, r);
}
function YO(e, t, n) {
  const r = e.all(t), i = n ? KO(n) : Lv(t), o = {}, a = [];
  if (typeof t.checked == "boolean") {
    const f = r[0];
    let c;
    f && f.type === "element" && f.tagName === "p" ? c = f : (c = { type: "element", tagName: "p", properties: {}, children: [] }, r.unshift(c)), c.children.length > 0 && c.children.unshift({ type: "text", value: " " }), c.children.unshift({
      type: "element",
      tagName: "input",
      properties: { type: "checkbox", checked: t.checked, disabled: !0 },
      children: []
    }), o.className = ["task-list-item"];
  }
  let l = -1;
  for (; ++l < r.length; ) {
    const f = r[l];
    (i || l !== 0 || f.type !== "element" || f.tagName !== "p") && a.push({ type: "text", value: `
` }), f.type === "element" && f.tagName === "p" && !i ? a.push(...f.children) : a.push(f);
  }
  const s = r[r.length - 1];
  s && (i || s.type !== "element" || s.tagName !== "p") && a.push({ type: "text", value: `
` });
  const u = { type: "element", tagName: "li", properties: o, children: a };
  return e.patch(t, u), e.applyData(t, u);
}
function KO(e) {
  let t = !1;
  if (e.type === "list") {
    t = e.spread || !1;
    const n = e.children;
    let r = -1;
    for (; !t && ++r < n.length; )
      t = Lv(n[r]);
  }
  return t;
}
function Lv(e) {
  const t = e.spread;
  return t ?? e.children.length > 1;
}
function QO(e, t) {
  const n = {}, r = e.all(t);
  let i = -1;
  for (typeof t.start == "number" && t.start !== 1 && (n.start = t.start); ++i < r.length; ) {
    const a = r[i];
    if (a.type === "element" && a.tagName === "li" && a.properties && Array.isArray(a.properties.className) && a.properties.className.includes("task-list-item")) {
      n.className = ["contains-task-list"];
      break;
    }
  }
  const o = {
    type: "element",
    tagName: t.ordered ? "ol" : "ul",
    properties: n,
    children: e.wrap(r, !0)
  };
  return e.patch(t, o), e.applyData(t, o);
}
function XO(e, t) {
  const n = {
    type: "element",
    tagName: "p",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
function ZO(e, t) {
  const n = { type: "root", children: e.wrap(e.all(t)) };
  return e.patch(t, n), e.applyData(t, n);
}
function JO(e, t) {
  const n = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
function eT(e, t) {
  const n = e.all(t), r = n.shift(), i = [];
  if (r) {
    const a = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: e.wrap([r], !0)
    };
    e.patch(t.children[0], a), i.push(a);
  }
  if (n.length > 0) {
    const a = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: e.wrap(n, !0)
    }, l = Kf(t.children[1]), s = fv(t.children[t.children.length - 1]);
    l && s && (a.position = { start: l, end: s }), i.push(a);
  }
  const o = {
    type: "element",
    tagName: "table",
    properties: {},
    children: e.wrap(i, !0)
  };
  return e.patch(t, o), e.applyData(t, o);
}
function tT(e, t, n) {
  const r = n ? n.children : void 0, o = (r ? r.indexOf(t) : 1) === 0 ? "th" : "td", a = n && n.type === "table" ? n.align : void 0, l = a ? a.length : t.children.length;
  let s = -1;
  const u = [];
  for (; ++s < l; ) {
    const c = t.children[s], d = {}, p = a ? a[s] : void 0;
    p && (d.align = p);
    let m = { type: "element", tagName: o, properties: d, children: [] };
    c && (m.children = e.all(c), e.patch(c, m), m = e.applyData(c, m)), u.push(m);
  }
  const f = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: e.wrap(u, !0)
  };
  return e.patch(t, f), e.applyData(t, f);
}
function nT(e, t) {
  const n = {
    type: "element",
    tagName: "td",
    // Assume body cell.
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, n), e.applyData(t, n);
}
const zm = 9, jm = 32;
function rT(e) {
  const t = String(e), n = /\r?\n|\r/g;
  let r = n.exec(t), i = 0;
  const o = [];
  for (; r; )
    o.push(
      $m(t.slice(i, r.index), i > 0, !0),
      r[0]
    ), i = r.index + r[0].length, r = n.exec(t);
  return o.push($m(t.slice(i), i > 0, !1)), o.join("");
}
function $m(e, t, n) {
  let r = 0, i = e.length;
  if (t) {
    let o = e.codePointAt(r);
    for (; o === zm || o === jm; )
      r++, o = e.codePointAt(r);
  }
  if (n) {
    let o = e.codePointAt(i - 1);
    for (; o === zm || o === jm; )
      i--, o = e.codePointAt(i - 1);
  }
  return i > r ? e.slice(r, i) : "";
}
function iT(e, t) {
  const n = { type: "text", value: rT(String(t.value)) };
  return e.patch(t, n), e.applyData(t, n);
}
function oT(e, t) {
  const n = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  return e.patch(t, n), e.applyData(t, n);
}
const aT = {
  blockquote: _O,
  break: MO,
  code: FO,
  delete: zO,
  emphasis: jO,
  footnoteReference: $O,
  heading: UO,
  html: BO,
  imageReference: VO,
  image: HO,
  inlineCode: WO,
  linkReference: qO,
  link: GO,
  listItem: YO,
  list: QO,
  paragraph: XO,
  // @ts-expect-error: root is different, but hard to type.
  root: ZO,
  strong: JO,
  table: eT,
  tableCell: nT,
  tableRow: tT,
  text: iT,
  thematicBreak: oT,
  toml: va,
  yaml: va,
  definition: va,
  footnoteDefinition: va
};
function va() {
}
const Rv = -1, as = 0, Pl = 1, Nl = 2, nd = 3, rd = 4, id = 5, od = 6, Dv = 7, _v = 8, Um = typeof self == "object" ? self : globalThis, lT = (e, t) => {
  const n = (i, o) => (e.set(o, i), i), r = (i) => {
    if (e.has(i))
      return e.get(i);
    const [o, a] = t[i];
    switch (o) {
      case as:
      case Rv:
        return n(a, i);
      case Pl: {
        const l = n([], i);
        for (const s of a)
          l.push(r(s));
        return l;
      }
      case Nl: {
        const l = n({}, i);
        for (const [s, u] of a)
          l[r(s)] = r(u);
        return l;
      }
      case nd:
        return n(new Date(a), i);
      case rd: {
        const { source: l, flags: s } = a;
        return n(new RegExp(l, s), i);
      }
      case id: {
        const l = n(/* @__PURE__ */ new Map(), i);
        for (const [s, u] of a)
          l.set(r(s), r(u));
        return l;
      }
      case od: {
        const l = n(/* @__PURE__ */ new Set(), i);
        for (const s of a)
          l.add(r(s));
        return l;
      }
      case Dv: {
        const { name: l, message: s } = a;
        return n(new Um[l](s), i);
      }
      case _v:
        return n(BigInt(a), i);
      case "BigInt":
        return n(Object(BigInt(a)), i);
    }
    return n(new Um[o](a), i);
  };
  return r;
}, Bm = (e) => lT(/* @__PURE__ */ new Map(), e)(0), zr = "", { toString: sT } = {}, { keys: uT } = Object, ji = (e) => {
  const t = typeof e;
  if (t !== "object" || !e)
    return [as, t];
  const n = sT.call(e).slice(8, -1);
  switch (n) {
    case "Array":
      return [Pl, zr];
    case "Object":
      return [Nl, zr];
    case "Date":
      return [nd, zr];
    case "RegExp":
      return [rd, zr];
    case "Map":
      return [id, zr];
    case "Set":
      return [od, zr];
  }
  return n.includes("Array") ? [Pl, n] : n.includes("Error") ? [Dv, n] : [Nl, n];
}, wa = ([e, t]) => e === as && (t === "function" || t === "symbol"), cT = (e, t, n, r) => {
  const i = (a, l) => {
    const s = r.push(a) - 1;
    return n.set(l, s), s;
  }, o = (a) => {
    if (n.has(a))
      return n.get(a);
    let [l, s] = ji(a);
    switch (l) {
      case as: {
        let f = a;
        switch (s) {
          case "bigint":
            l = _v, f = a.toString();
            break;
          case "function":
          case "symbol":
            if (e)
              throw new TypeError("unable to serialize " + s);
            f = null;
            break;
          case "undefined":
            return i([Rv], a);
        }
        return i([l, f], a);
      }
      case Pl: {
        if (s)
          return i([s, [...a]], a);
        const f = [], c = i([l, f], a);
        for (const d of a)
          f.push(o(d));
        return c;
      }
      case Nl: {
        if (s)
          switch (s) {
            case "BigInt":
              return i([s, a.toString()], a);
            case "Boolean":
            case "Number":
            case "String":
              return i([s, a.valueOf()], a);
          }
        if (t && "toJSON" in a)
          return o(a.toJSON());
        const f = [], c = i([l, f], a);
        for (const d of uT(a))
          (e || !wa(ji(a[d]))) && f.push([o(d), o(a[d])]);
        return c;
      }
      case nd:
        return i([l, a.toISOString()], a);
      case rd: {
        const { source: f, flags: c } = a;
        return i([l, { source: f, flags: c }], a);
      }
      case id: {
        const f = [], c = i([l, f], a);
        for (const [d, p] of a)
          (e || !(wa(ji(d)) || wa(ji(p)))) && f.push([o(d), o(p)]);
        return c;
      }
      case od: {
        const f = [], c = i([l, f], a);
        for (const d of a)
          (e || !wa(ji(d))) && f.push(o(d));
        return c;
      }
    }
    const { message: u } = a;
    return i([l, { name: s, message: u }], a);
  };
  return o;
}, Vm = (e, { json: t, lossy: n } = {}) => {
  const r = [];
  return cT(!(t || n), !!t, /* @__PURE__ */ new Map(), r)(e), r;
}, Ol = typeof structuredClone == "function" ? (
  /* c8 ignore start */
  (e, t) => t && ("json" in t || "lossy" in t) ? Bm(Vm(e, t)) : structuredClone(e)
) : (e, t) => Bm(Vm(e, t));
function fT(e, t) {
  const n = [{ type: "text", value: "↩" }];
  return t > 1 && n.push({
    type: "element",
    tagName: "sup",
    properties: {},
    children: [{ type: "text", value: String(t) }]
  }), n;
}
function dT(e, t) {
  return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
}
function pT(e) {
  const t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", n = e.options.footnoteBackContent || fT, r = e.options.footnoteBackLabel || dT, i = e.options.footnoteLabel || "Footnotes", o = e.options.footnoteLabelTagName || "h2", a = e.options.footnoteLabelProperties || {
    className: ["sr-only"]
  }, l = [];
  let s = -1;
  for (; ++s < e.footnoteOrder.length; ) {
    const u = e.footnoteById.get(
      e.footnoteOrder[s]
    );
    if (!u)
      continue;
    const f = e.all(u), c = String(u.identifier).toUpperCase(), d = Ci(c.toLowerCase());
    let p = 0;
    const m = [], v = e.footnoteCounts.get(c);
    for (; v !== void 0 && ++p <= v; ) {
      m.length > 0 && m.push({ type: "text", value: " " });
      let h = typeof n == "string" ? n : n(s, p);
      typeof h == "string" && (h = { type: "text", value: h }), m.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + t + "fnref-" + d + (p > 1 ? "-" + p : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof r == "string" ? r : r(s, p),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(h) ? h : [h]
      });
    }
    const E = f[f.length - 1];
    if (E && E.type === "element" && E.tagName === "p") {
      const h = E.children[E.children.length - 1];
      h && h.type === "text" ? h.value += " " : E.children.push({ type: "text", value: " " }), E.children.push(...m);
    } else
      f.push(...m);
    const y = {
      type: "element",
      tagName: "li",
      properties: { id: t + "fn-" + d },
      children: e.wrap(f, !0)
    };
    e.patch(u, y), l.push(y);
  }
  if (l.length !== 0)
    return {
      type: "element",
      tagName: "section",
      properties: { dataFootnotes: !0, className: ["footnotes"] },
      children: [
        {
          type: "element",
          tagName: o,
          properties: {
            ...Ol(a),
            id: "footnote-label"
          },
          children: [{ type: "text", value: i }]
        },
        { type: "text", value: `
` },
        {
          type: "element",
          tagName: "ol",
          properties: {},
          children: e.wrap(l, !0)
        },
        { type: "text", value: `
` }
      ]
    };
}
const ls = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * @param {Test} [test]
   * @returns {Check}
   */
  function(e) {
    if (e == null)
      return yT;
    if (typeof e == "function")
      return ss(e);
    if (typeof e == "object")
      return Array.isArray(e) ? hT(e) : mT(e);
    if (typeof e == "string")
      return gT(e);
    throw new Error("Expected function, string, or object as test");
  }
);
function hT(e) {
  const t = [];
  let n = -1;
  for (; ++n < e.length; )
    t[n] = ls(e[n]);
  return ss(r);
  function r(...i) {
    let o = -1;
    for (; ++o < t.length; )
      if (t[o].apply(this, i))
        return !0;
    return !1;
  }
}
function mT(e) {
  const t = (
    /** @type {Record<string, unknown>} */
    e
  );
  return ss(n);
  function n(r) {
    const i = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      r
    );
    let o;
    for (o in e)
      if (i[o] !== t[o])
        return !1;
    return !0;
  }
}
function gT(e) {
  return ss(t);
  function t(n) {
    return n && n.type === e;
  }
}
function ss(e) {
  return t;
  function t(n, r, i) {
    return !!(vT(n) && e.call(
      this,
      n,
      typeof r == "number" ? r : void 0,
      i || void 0
    ));
  }
}
function yT() {
  return !0;
}
function vT(e) {
  return e !== null && typeof e == "object" && "type" in e;
}
const Mv = [], wT = !0, Nc = !1, bT = "skip";
function Fv(e, t, n, r) {
  let i;
  typeof t == "function" && typeof n != "function" ? (r = n, n = t) : i = t;
  const o = ls(i), a = r ? -1 : 1;
  l(e, void 0, [])();
  function l(s, u, f) {
    const c = (
      /** @type {Record<string, unknown>} */
      s && typeof s == "object" ? s : {}
    );
    if (typeof c.type == "string") {
      const p = (
        // `hast`
        typeof c.tagName == "string" ? c.tagName : (
          // `xast`
          typeof c.name == "string" ? c.name : void 0
        )
      );
      Object.defineProperty(d, "name", {
        value: "node (" + (s.type + (p ? "<" + p + ">" : "")) + ")"
      });
    }
    return d;
    function d() {
      let p = Mv, m, v, E;
      if ((!t || o(s, u, f[f.length - 1] || void 0)) && (p = xT(n(s, f)), p[0] === Nc))
        return p;
      if ("children" in s && s.children) {
        const y = (
          /** @type {UnistParent} */
          s
        );
        if (y.children && p[0] !== bT)
          for (v = (r ? y.children.length : -1) + a, E = f.concat(y); v > -1 && v < y.children.length; ) {
            const h = y.children[v];
            if (m = l(h, v, E)(), m[0] === Nc)
              return m;
            v = typeof m[1] == "number" ? m[1] : v + a;
          }
      }
      return p;
    }
  }
}
function xT(e) {
  return Array.isArray(e) ? e : typeof e == "number" ? [wT, e] : e == null ? Mv : [e];
}
function ad(e, t, n, r) {
  let i, o, a;
  typeof t == "function" && typeof n != "function" ? (o = void 0, a = t, i = n) : (o = t, a = n, i = r), Fv(e, o, l, i);
  function l(s, u) {
    const f = u[u.length - 1], c = f ? f.children.indexOf(s) : void 0;
    return a(s, c, f);
  }
}
const Oc = {}.hasOwnProperty, kT = {};
function ET(e, t) {
  const n = t || kT, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = { ...aT, ...n.handlers }, l = {
    all: u,
    applyData: CT,
    definitionById: r,
    footnoteById: i,
    footnoteCounts: o,
    footnoteOrder: [],
    handlers: a,
    one: s,
    options: n,
    patch: ST,
    wrap: NT
  };
  return ad(e, function(f) {
    if (f.type === "definition" || f.type === "footnoteDefinition") {
      const c = f.type === "definition" ? r : i, d = String(f.identifier).toUpperCase();
      c.has(d) || c.set(d, f);
    }
  }), l;
  function s(f, c) {
    const d = f.type, p = l.handlers[d];
    if (Oc.call(l.handlers, d) && p)
      return p(l, f, c);
    if (l.options.passThrough && l.options.passThrough.includes(d)) {
      if ("children" in f) {
        const { children: v, ...E } = f, y = Ol(E);
        return y.children = l.all(f), y;
      }
      return Ol(f);
    }
    return (l.options.unknownHandler || PT)(l, f, c);
  }
  function u(f) {
    const c = [];
    if ("children" in f) {
      const d = f.children;
      let p = -1;
      for (; ++p < d.length; ) {
        const m = l.one(d[p], f);
        if (m) {
          if (p && d[p - 1].type === "break" && (!Array.isArray(m) && m.type === "text" && (m.value = Hm(m.value)), !Array.isArray(m) && m.type === "element")) {
            const v = m.children[0];
            v && v.type === "text" && (v.value = Hm(v.value));
          }
          Array.isArray(m) ? c.push(...m) : c.push(m);
        }
      }
    }
    return c;
  }
}
function ST(e, t) {
  e.position && (t.position = dP(e));
}
function CT(e, t) {
  let n = t;
  if (e && e.data) {
    const r = e.data.hName, i = e.data.hChildren, o = e.data.hProperties;
    if (typeof r == "string")
      if (n.type === "element")
        n.tagName = r;
      else {
        const a = "children" in n ? n.children : [n];
        n = { type: "element", tagName: r, properties: {}, children: a };
      }
    n.type === "element" && o && Object.assign(n.properties, Ol(o)), "children" in n && n.children && i !== null && i !== void 0 && (n.children = i);
  }
  return n;
}
function PT(e, t) {
  const n = t.data || {}, r = "value" in t && !(Oc.call(n, "hProperties") || Oc.call(n, "hChildren")) ? { type: "text", value: t.value } : {
    type: "element",
    tagName: "div",
    properties: {},
    children: e.all(t)
  };
  return e.patch(t, r), e.applyData(t, r);
}
function NT(e, t) {
  const n = [];
  let r = -1;
  for (t && n.push({ type: "text", value: `
` }); ++r < e.length; )
    r && n.push({ type: "text", value: `
` }), n.push(e[r]);
  return t && e.length > 0 && n.push({ type: "text", value: `
` }), n;
}
function Hm(e) {
  let t = 0, n = e.charCodeAt(t);
  for (; n === 9 || n === 32; )
    t++, n = e.charCodeAt(t);
  return e.slice(t);
}
function Wm(e, t) {
  const n = ET(e, t), r = n.one(e, void 0), i = pT(n), o = Array.isArray(r) ? { type: "root", children: r } : r || { type: "root", children: [] };
  return i && o.children.push({ type: "text", value: `
` }, i), o;
}
function OT(e, t) {
  return e && "run" in e ? async function(n, r) {
    const i = (
      /** @type {HastRoot} */
      Wm(n, { file: r, ...t })
    );
    await e.run(i, r);
  } : function(n, r) {
    return (
      /** @type {HastRoot} */
      Wm(n, { file: r, ...e || t })
    );
  };
}
function qm(e) {
  if (e)
    throw e;
}
var Ha = Object.prototype.hasOwnProperty, zv = Object.prototype.toString, Gm = Object.defineProperty, Ym = Object.getOwnPropertyDescriptor, Km = function(t) {
  return typeof Array.isArray == "function" ? Array.isArray(t) : zv.call(t) === "[object Array]";
}, Qm = function(t) {
  if (!t || zv.call(t) !== "[object Object]")
    return !1;
  var n = Ha.call(t, "constructor"), r = t.constructor && t.constructor.prototype && Ha.call(t.constructor.prototype, "isPrototypeOf");
  if (t.constructor && !n && !r)
    return !1;
  var i;
  for (i in t)
    ;
  return typeof i > "u" || Ha.call(t, i);
}, Xm = function(t, n) {
  Gm && n.name === "__proto__" ? Gm(t, n.name, {
    enumerable: !0,
    configurable: !0,
    value: n.newValue,
    writable: !0
  }) : t[n.name] = n.newValue;
}, Zm = function(t, n) {
  if (n === "__proto__")
    if (Ha.call(t, n)) {
      if (Ym)
        return Ym(t, n).value;
    } else
      return;
  return t[n];
}, TT = function e() {
  var t, n, r, i, o, a, l = arguments[0], s = 1, u = arguments.length, f = !1;
  for (typeof l == "boolean" && (f = l, l = arguments[1] || {}, s = 2), (l == null || typeof l != "object" && typeof l != "function") && (l = {}); s < u; ++s)
    if (t = arguments[s], t != null)
      for (n in t)
        r = Zm(l, n), i = Zm(t, n), l !== i && (f && i && (Qm(i) || (o = Km(i))) ? (o ? (o = !1, a = r && Km(r) ? r : []) : a = r && Qm(r) ? r : {}, Xm(l, { name: n, newValue: e(f, a, i) })) : typeof i < "u" && Xm(l, { name: n, newValue: i }));
  return l;
};
const ou = /* @__PURE__ */ Ro(TT);
function Tc(e) {
  if (typeof e != "object" || e === null)
    return !1;
  const t = Object.getPrototypeOf(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
function IT() {
  const e = [], t = { run: n, use: r };
  return t;
  function n(...i) {
    let o = -1;
    const a = i.pop();
    if (typeof a != "function")
      throw new TypeError("Expected function as last argument, not " + a);
    l(null, ...i);
    function l(s, ...u) {
      const f = e[++o];
      let c = -1;
      if (s) {
        a(s);
        return;
      }
      for (; ++c < i.length; )
        (u[c] === null || u[c] === void 0) && (u[c] = i[c]);
      i = u, f ? AT(f, l)(...u) : a(null, ...u);
    }
  }
  function r(i) {
    if (typeof i != "function")
      throw new TypeError(
        "Expected `middelware` to be a function, not " + i
      );
    return e.push(i), t;
  }
}
function AT(e, t) {
  let n;
  return r;
  function r(...a) {
    const l = e.length > a.length;
    let s;
    l && a.push(i);
    try {
      s = e.apply(this, a);
    } catch (u) {
      const f = (
        /** @type {Error} */
        u
      );
      if (l && n)
        throw f;
      return i(f);
    }
    l || (s && s.then && typeof s.then == "function" ? s.then(o, i) : s instanceof Error ? i(s) : o(s));
  }
  function i(a, ...l) {
    n || (n = !0, t(a, ...l));
  }
  function o(a) {
    i(null, a);
  }
}
const en = { basename: LT, dirname: RT, extname: DT, join: _T, sep: "/" };
function LT(e, t) {
  if (t !== void 0 && typeof t != "string")
    throw new TypeError('"ext" argument must be a string');
  Qo(e);
  let n = 0, r = -1, i = e.length, o;
  if (t === void 0 || t.length === 0 || t.length > e.length) {
    for (; i--; )
      if (e.codePointAt(i) === 47) {
        if (o) {
          n = i + 1;
          break;
        }
      } else
        r < 0 && (o = !0, r = i + 1);
    return r < 0 ? "" : e.slice(n, r);
  }
  if (t === e)
    return "";
  let a = -1, l = t.length - 1;
  for (; i--; )
    if (e.codePointAt(i) === 47) {
      if (o) {
        n = i + 1;
        break;
      }
    } else
      a < 0 && (o = !0, a = i + 1), l > -1 && (e.codePointAt(i) === t.codePointAt(l--) ? l < 0 && (r = i) : (l = -1, r = a));
  return n === r ? r = a : r < 0 && (r = e.length), e.slice(n, r);
}
function RT(e) {
  if (Qo(e), e.length === 0)
    return ".";
  let t = -1, n = e.length, r;
  for (; --n; )
    if (e.codePointAt(n) === 47) {
      if (r) {
        t = n;
        break;
      }
    } else
      r || (r = !0);
  return t < 0 ? e.codePointAt(0) === 47 ? "/" : "." : t === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, t);
}
function DT(e) {
  Qo(e);
  let t = e.length, n = -1, r = 0, i = -1, o = 0, a;
  for (; t--; ) {
    const l = e.codePointAt(t);
    if (l === 47) {
      if (a) {
        r = t + 1;
        break;
      }
      continue;
    }
    n < 0 && (a = !0, n = t + 1), l === 46 ? i < 0 ? i = t : o !== 1 && (o = 1) : i > -1 && (o = -1);
  }
  return i < 0 || n < 0 || // We saw a non-dot character immediately before the dot.
  o === 0 || // The (right-most) trimmed path component is exactly `..`.
  o === 1 && i === n - 1 && i === r + 1 ? "" : e.slice(i, n);
}
function _T(...e) {
  let t = -1, n;
  for (; ++t < e.length; )
    Qo(e[t]), e[t] && (n = n === void 0 ? e[t] : n + "/" + e[t]);
  return n === void 0 ? "." : MT(n);
}
function MT(e) {
  Qo(e);
  const t = e.codePointAt(0) === 47;
  let n = FT(e, !t);
  return n.length === 0 && !t && (n = "."), n.length > 0 && e.codePointAt(e.length - 1) === 47 && (n += "/"), t ? "/" + n : n;
}
function FT(e, t) {
  let n = "", r = 0, i = -1, o = 0, a = -1, l, s;
  for (; ++a <= e.length; ) {
    if (a < e.length)
      l = e.codePointAt(a);
    else {
      if (l === 47)
        break;
      l = 47;
    }
    if (l === 47) {
      if (!(i === a - 1 || o === 1))
        if (i !== a - 1 && o === 2) {
          if (n.length < 2 || r !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
            if (n.length > 2) {
              if (s = n.lastIndexOf("/"), s !== n.length - 1) {
                s < 0 ? (n = "", r = 0) : (n = n.slice(0, s), r = n.length - 1 - n.lastIndexOf("/")), i = a, o = 0;
                continue;
              }
            } else if (n.length > 0) {
              n = "", r = 0, i = a, o = 0;
              continue;
            }
          }
          t && (n = n.length > 0 ? n + "/.." : "..", r = 2);
        } else
          n.length > 0 ? n += "/" + e.slice(i + 1, a) : n = e.slice(i + 1, a), r = a - i - 1;
      i = a, o = 0;
    } else
      l === 46 && o > -1 ? o++ : o = -1;
  }
  return n;
}
function Qo(e) {
  if (typeof e != "string")
    throw new TypeError(
      "Path must be a string. Received " + JSON.stringify(e)
    );
}
const zT = { cwd: jT };
function jT() {
  return "/";
}
function Ic(e) {
  return !!(e !== null && typeof e == "object" && "href" in e && e.href && "protocol" in e && e.protocol && // @ts-expect-error: indexing is fine.
  e.auth === void 0);
}
function $T(e) {
  if (typeof e == "string")
    e = new URL(e);
  else if (!Ic(e)) {
    const t = new TypeError(
      'The "path" argument must be of type string or an instance of URL. Received `' + e + "`"
    );
    throw t.code = "ERR_INVALID_ARG_TYPE", t;
  }
  if (e.protocol !== "file:") {
    const t = new TypeError("The URL must be of scheme file");
    throw t.code = "ERR_INVALID_URL_SCHEME", t;
  }
  return UT(e);
}
function UT(e) {
  if (e.hostname !== "") {
    const r = new TypeError(
      'File URL host must be "localhost" or empty on darwin'
    );
    throw r.code = "ERR_INVALID_FILE_URL_HOST", r;
  }
  const t = e.pathname;
  let n = -1;
  for (; ++n < t.length; )
    if (t.codePointAt(n) === 37 && t.codePointAt(n + 1) === 50) {
      const r = t.codePointAt(n + 2);
      if (r === 70 || r === 102) {
        const i = new TypeError(
          "File URL path must not include encoded / characters"
        );
        throw i.code = "ERR_INVALID_FILE_URL_PATH", i;
      }
    }
  return decodeURIComponent(t);
}
const au = (
  /** @type {const} */
  [
    "history",
    "path",
    "basename",
    "stem",
    "extname",
    "dirname"
  ]
);
class jv {
  /**
   * Create a new virtual file.
   *
   * `options` is treated as:
   *
   * *   `string` or `Uint8Array` — `{value: options}`
   * *   `URL` — `{path: options}`
   * *   `VFile` — shallow copies its data over to the new file
   * *   `object` — all fields are shallow copied over to the new file
   *
   * Path related fields are set in the following order (least specific to
   * most specific): `history`, `path`, `basename`, `stem`, `extname`,
   * `dirname`.
   *
   * You cannot set `dirname` or `extname` without setting either `history`,
   * `path`, `basename`, or `stem` too.
   *
   * @param {Compatible | null | undefined} [value]
   *   File value.
   * @returns
   *   New instance.
   */
  constructor(t) {
    let n;
    t ? Ic(t) ? n = { path: t } : typeof t == "string" || BT(t) ? n = { value: t } : n = t : n = {}, this.cwd = "cwd" in n ? "" : zT.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
    let r = -1;
    for (; ++r < au.length; ) {
      const o = au[r];
      o in n && n[o] !== void 0 && n[o] !== null && (this[o] = o === "history" ? [...n[o]] : n[o]);
    }
    let i;
    for (i in n)
      au.includes(i) || (this[i] = n[i]);
  }
  /**
   * Get the basename (including extname) (example: `'index.min.js'`).
   *
   * @returns {string | undefined}
   *   Basename.
   */
  get basename() {
    return typeof this.path == "string" ? en.basename(this.path) : void 0;
  }
  /**
   * Set basename (including extname) (`'index.min.js'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} basename
   *   Basename.
   * @returns {undefined}
   *   Nothing.
   */
  set basename(t) {
    su(t, "basename"), lu(t, "basename"), this.path = en.join(this.dirname || "", t);
  }
  /**
   * Get the parent path (example: `'~'`).
   *
   * @returns {string | undefined}
   *   Dirname.
   */
  get dirname() {
    return typeof this.path == "string" ? en.dirname(this.path) : void 0;
  }
  /**
   * Set the parent path (example: `'~'`).
   *
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} dirname
   *   Dirname.
   * @returns {undefined}
   *   Nothing.
   */
  set dirname(t) {
    Jm(this.basename, "dirname"), this.path = en.join(t || "", this.basename);
  }
  /**
   * Get the extname (including dot) (example: `'.js'`).
   *
   * @returns {string | undefined}
   *   Extname.
   */
  get extname() {
    return typeof this.path == "string" ? en.extname(this.path) : void 0;
  }
  /**
   * Set the extname (including dot) (example: `'.js'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} extname
   *   Extname.
   * @returns {undefined}
   *   Nothing.
   */
  set extname(t) {
    if (lu(t, "extname"), Jm(this.dirname, "extname"), t) {
      if (t.codePointAt(0) !== 46)
        throw new Error("`extname` must start with `.`");
      if (t.includes(".", 1))
        throw new Error("`extname` cannot contain multiple dots");
    }
    this.path = en.join(this.dirname, this.stem + (t || ""));
  }
  /**
   * Get the full path (example: `'~/index.min.js'`).
   *
   * @returns {string}
   *   Path.
   */
  get path() {
    return this.history[this.history.length - 1];
  }
  /**
   * Set the full path (example: `'~/index.min.js'`).
   *
   * Cannot be nullified.
   * You can set a file URL (a `URL` object with a `file:` protocol) which will
   * be turned into a path with `url.fileURLToPath`.
   *
   * @param {URL | string} path
   *   Path.
   * @returns {undefined}
   *   Nothing.
   */
  set path(t) {
    Ic(t) && (t = $T(t)), su(t, "path"), this.path !== t && this.history.push(t);
  }
  /**
   * Get the stem (basename w/o extname) (example: `'index.min'`).
   *
   * @returns {string | undefined}
   *   Stem.
   */
  get stem() {
    return typeof this.path == "string" ? en.basename(this.path, this.extname) : void 0;
  }
  /**
   * Set the stem (basename w/o extname) (example: `'index.min'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} stem
   *   Stem.
   * @returns {undefined}
   *   Nothing.
   */
  set stem(t) {
    su(t, "stem"), lu(t, "stem"), this.path = en.join(this.dirname || "", t + (this.extname || ""));
  }
  // Normal prototypal methods.
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `true` (error; file not usable)
   * and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {never}
   *   Never.
   * @throws {VFileMessage}
   *   Message.
   */
  fail(t, n, r) {
    const i = this.message(t, n, r);
    throw i.fatal = !0, i;
  }
  /**
   * Create an info message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `undefined` (info; change
   * likely not needed) and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  info(t, n, r) {
    const i = this.message(t, n, r);
    return i.fatal = void 0, i;
  }
  /**
   * Create a message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `false` (warning; change may be
   * needed) and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  message(t, n, r) {
    const i = new Qe(
      // @ts-expect-error: the overloads are fine.
      t,
      n,
      r
    );
    return this.path && (i.name = this.path + ":" + i.name, i.file = this.path), i.fatal = !1, this.messages.push(i), i;
  }
  /**
   * Serialize the file.
   *
   * > **Note**: which encodings are supported depends on the engine.
   * > For info on Node.js, see:
   * > <https://nodejs.org/api/util.html#whatwg-supported-encodings>.
   *
   * @param {string | null | undefined} [encoding='utf8']
   *   Character encoding to understand `value` as when it’s a `Uint8Array`
   *   (default: `'utf-8'`).
   * @returns {string}
   *   Serialized file.
   */
  toString(t) {
    return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(t || void 0).decode(this.value);
  }
}
function lu(e, t) {
  if (e && e.includes(en.sep))
    throw new Error(
      "`" + t + "` cannot be a path: did not expect `" + en.sep + "`"
    );
}
function su(e, t) {
  if (!e)
    throw new Error("`" + t + "` cannot be empty");
}
function Jm(e, t) {
  if (!e)
    throw new Error("Setting `" + t + "` requires `path` to be set too");
}
function BT(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const VT = (
  /**
   * @type {new <Parameters extends Array<unknown>, Result>(property: string | symbol) => (...parameters: Parameters) => Result}
   */
  /** @type {unknown} */
  /**
   * @this {Function}
   * @param {string | symbol} property
   * @returns {(...parameters: Array<unknown>) => unknown}
   */
  function(e) {
    const r = (
      /** @type {Record<string | symbol, Function>} */
      // Prototypes do exist.
      // type-coverage:ignore-next-line
      this.constructor.prototype
    ), i = r[e], o = function() {
      return i.apply(o, arguments);
    };
    return Object.setPrototypeOf(o, r), o;
  }
), HT = {}.hasOwnProperty;
class ld extends VT {
  /**
   * Create a processor.
   */
  constructor() {
    super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = IT();
  }
  /**
   * Copy a processor.
   *
   * @deprecated
   *   This is a private internal method and should not be used.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   New *unfrozen* processor ({@linkcode Processor}) that is
   *   configured to work the same as its ancestor.
   *   When the descendant processor is configured in the future it does not
   *   affect the ancestral processor.
   */
  copy() {
    const t = (
      /** @type {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>} */
      new ld()
    );
    let n = -1;
    for (; ++n < this.attachers.length; ) {
      const r = this.attachers[n];
      t.use(...r);
    }
    return t.data(ou(!0, {}, this.namespace)), t;
  }
  /**
   * Configure the processor with info available to all plugins.
   * Information is stored in an object.
   *
   * Typically, options can be given to a specific plugin, but sometimes it
   * makes sense to have information shared with several plugins.
   * For example, a list of HTML elements that are self-closing, which is
   * needed during all phases.
   *
   * > **Note**: setting information cannot occur on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * > **Note**: to register custom data in TypeScript, augment the
   * > {@linkcode Data} interface.
   *
   * @example
   *   This example show how to get and set info:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   const processor = unified().data('alpha', 'bravo')
   *
   *   processor.data('alpha') // => 'bravo'
   *
   *   processor.data() // => {alpha: 'bravo'}
   *
   *   processor.data({charlie: 'delta'})
   *
   *   processor.data() // => {charlie: 'delta'}
   *   ```
   *
   * @template {keyof Data} Key
   *
   * @overload
   * @returns {Data}
   *
   * @overload
   * @param {Data} dataset
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {Key} key
   * @returns {Data[Key]}
   *
   * @overload
   * @param {Key} key
   * @param {Data[Key]} value
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @param {Data | Key} [key]
   *   Key to get or set, or entire dataset to set, or nothing to get the
   *   entire dataset (optional).
   * @param {Data[Key]} [value]
   *   Value to set (optional).
   * @returns {unknown}
   *   The current processor when setting, the value at `key` when getting, or
   *   the entire dataset when getting without key.
   */
  data(t, n) {
    return typeof t == "string" ? arguments.length === 2 ? (fu("data", this.frozen), this.namespace[t] = n, this) : HT.call(this.namespace, t) && this.namespace[t] || void 0 : t ? (fu("data", this.frozen), this.namespace = t, this) : this.namespace;
  }
  /**
   * Freeze a processor.
   *
   * Frozen processors are meant to be extended and not to be configured
   * directly.
   *
   * When a processor is frozen it cannot be unfrozen.
   * New processors working the same way can be created by calling the
   * processor.
   *
   * It’s possible to freeze processors explicitly by calling `.freeze()`.
   * Processors freeze automatically when `.parse()`, `.run()`, `.runSync()`,
   * `.stringify()`, `.process()`, or `.processSync()` are called.
   *
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   The current processor.
   */
  freeze() {
    if (this.frozen)
      return this;
    const t = (
      /** @type {Processor} */
      /** @type {unknown} */
      this
    );
    for (; ++this.freezeIndex < this.attachers.length; ) {
      const [n, ...r] = this.attachers[this.freezeIndex];
      if (r[0] === !1)
        continue;
      r[0] === !0 && (r[0] = void 0);
      const i = n.call(t, ...r);
      typeof i == "function" && this.transformers.use(i);
    }
    return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
  }
  /**
   * Parse text to a syntax tree.
   *
   * > **Note**: `parse` freezes the processor if not already *frozen*.
   *
   * > **Note**: `parse` performs the parse phase, not the run phase or other
   * > phases.
   *
   * @param {Compatible | undefined} [file]
   *   file to parse (optional); typically `string` or `VFile`; any value
   *   accepted as `x` in `new VFile(x)`.
   * @returns {ParseTree extends undefined ? Node : ParseTree}
   *   Syntax tree representing `file`.
   */
  parse(t) {
    this.freeze();
    const n = ba(t), r = this.parser || this.Parser;
    return uu("parse", r), r(String(n), n);
  }
  /**
   * Process the given file as configured on the processor.
   *
   * > **Note**: `process` freezes the processor if not already *frozen*.
   *
   * > **Note**: `process` performs the parse, run, and stringify phases.
   *
   * @overload
   * @param {Compatible | undefined} file
   * @param {ProcessCallback<VFileWithOutput<CompileResult>>} done
   * @returns {undefined}
   *
   * @overload
   * @param {Compatible | undefined} [file]
   * @returns {Promise<VFileWithOutput<CompileResult>>}
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`]; any value accepted as
   *   `x` in `new VFile(x)`.
   * @param {ProcessCallback<VFileWithOutput<CompileResult>> | undefined} [done]
   *   Callback (optional).
   * @returns {Promise<VFile> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise a promise, rejected with a fatal error or resolved with the
   *   processed file.
   *
   *   The parsed, transformed, and compiled value is available at
   *   `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most
   *   > compilers return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  process(t, n) {
    const r = this;
    return this.freeze(), uu("process", this.parser || this.Parser), cu("process", this.compiler || this.Compiler), n ? i(void 0, n) : new Promise(i);
    function i(o, a) {
      const l = ba(t), s = (
        /** @type {HeadTree extends undefined ? Node : HeadTree} */
        /** @type {unknown} */
        r.parse(l)
      );
      r.run(s, l, function(f, c, d) {
        if (f || !c || !d)
          return u(f);
        const p = (
          /** @type {CompileTree extends undefined ? Node : CompileTree} */
          /** @type {unknown} */
          c
        ), m = r.stringify(p, d);
        GT(m) ? d.value = m : d.result = m, u(
          f,
          /** @type {VFileWithOutput<CompileResult>} */
          d
        );
      });
      function u(f, c) {
        f || !c ? a(f) : o ? o(c) : n(void 0, c);
      }
    }
  }
  /**
   * Process the given file as configured on the processor.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `processSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `processSync` performs the parse, run, and stringify phases.
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`; any value accepted as
   *   `x` in `new VFile(x)`.
   * @returns {VFileWithOutput<CompileResult>}
   *   The processed file.
   *
   *   The parsed, transformed, and compiled value is available at
   *   `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most
   *   > compilers return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  processSync(t) {
    let n = !1, r;
    return this.freeze(), uu("processSync", this.parser || this.Parser), cu("processSync", this.compiler || this.Compiler), this.process(t, i), tg("processSync", "process", n), r;
    function i(o, a) {
      n = !0, qm(o), r = a;
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * > **Note**: `run` freezes the processor if not already *frozen*.
   *
   * > **Note**: `run` performs the run phase, not other phases.
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} file
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} [file]
   * @returns {Promise<TailTree extends undefined ? Node : TailTree>}
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {(
   *   RunCallback<TailTree extends undefined ? Node : TailTree> |
   *   Compatible
   * )} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} [done]
   *   Callback (optional).
   * @returns {Promise<TailTree extends undefined ? Node : TailTree> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise, a promise rejected with a fatal error or resolved with the
   *   transformed tree.
   */
  run(t, n, r) {
    eg(t), this.freeze();
    const i = this.transformers;
    return !r && typeof n == "function" && (r = n, n = void 0), r ? o(void 0, r) : new Promise(o);
    function o(a, l) {
      const s = ba(n);
      i.run(t, s, u);
      function u(f, c, d) {
        const p = (
          /** @type {TailTree extends undefined ? Node : TailTree} */
          c || t
        );
        f ? l(f) : a ? a(p) : r(void 0, p, d);
      }
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `runSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `runSync` performs the run phase, not other phases.
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {Compatible | undefined} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @returns {TailTree extends undefined ? Node : TailTree}
   *   Transformed tree.
   */
  runSync(t, n) {
    let r = !1, i;
    return this.run(t, n, o), tg("runSync", "run", r), i;
    function o(a, l) {
      qm(a), i = l, r = !0;
    }
  }
  /**
   * Compile a syntax tree.
   *
   * > **Note**: `stringify` freezes the processor if not already *frozen*.
   *
   * > **Note**: `stringify` performs the stringify phase, not the run phase
   * > or other phases.
   *
   * @param {CompileTree extends undefined ? Node : CompileTree} tree
   *   Tree to compile.
   * @param {Compatible | undefined} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @returns {CompileResult extends undefined ? Value : CompileResult}
   *   Textual representation of the tree (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most compilers
   *   > return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  stringify(t, n) {
    this.freeze();
    const r = ba(n), i = this.compiler || this.Compiler;
    return cu("stringify", i), eg(t), i(t, r);
  }
  /**
   * Configure the processor to use a plugin, a list of usable values, or a
   * preset.
   *
   * If the processor is already using a plugin, the previous plugin
   * configuration is changed based on the options that are passed in.
   * In other words, the plugin is not added a second time.
   *
   * > **Note**: `use` cannot be called on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * @example
   *   There are many ways to pass plugins to `.use()`.
   *   This example gives an overview:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   unified()
   *     // Plugin with options:
   *     .use(pluginA, {x: true, y: true})
   *     // Passing the same plugin again merges configuration (to `{x: true, y: false, z: true}`):
   *     .use(pluginA, {y: false, z: true})
   *     // Plugins:
   *     .use([pluginB, pluginC])
   *     // Two plugins, the second with options:
   *     .use([pluginD, [pluginE, {}]])
   *     // Preset with plugins and settings:
   *     .use({plugins: [pluginF, [pluginG, {}]], settings: {position: false}})
   *     // Settings only:
   *     .use({settings: {position: false}})
   *   ```
   *
   * @template {Array<unknown>} [Parameters=[]]
   * @template {Node | string | undefined} [Input=undefined]
   * @template [Output=Input]
   *
   * @overload
   * @param {Preset | null | undefined} [preset]
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {PluggableList} list
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {Plugin<Parameters, Input, Output>} plugin
   * @param {...(Parameters | [boolean])} parameters
   * @returns {UsePlugin<ParseTree, HeadTree, TailTree, CompileTree, CompileResult, Input, Output>}
   *
   * @param {PluggableList | Plugin | Preset | null | undefined} value
   *   Usable value.
   * @param {...unknown} parameters
   *   Parameters, when a plugin is given as a usable value.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   Current processor.
   */
  use(t, ...n) {
    const r = this.attachers, i = this.namespace;
    if (fu("use", this.frozen), t != null)
      if (typeof t == "function")
        s(t, n);
      else if (typeof t == "object")
        Array.isArray(t) ? l(t) : a(t);
      else
        throw new TypeError("Expected usable value, not `" + t + "`");
    return this;
    function o(u) {
      if (typeof u == "function")
        s(u, []);
      else if (typeof u == "object")
        if (Array.isArray(u)) {
          const [f, ...c] = (
            /** @type {PluginTuple<Array<unknown>>} */
            u
          );
          s(f, c);
        } else
          a(u);
      else
        throw new TypeError("Expected usable value, not `" + u + "`");
    }
    function a(u) {
      if (!("plugins" in u) && !("settings" in u))
        throw new Error(
          "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
        );
      l(u.plugins), u.settings && (i.settings = ou(!0, i.settings, u.settings));
    }
    function l(u) {
      let f = -1;
      if (u != null)
        if (Array.isArray(u))
          for (; ++f < u.length; ) {
            const c = u[f];
            o(c);
          }
        else
          throw new TypeError("Expected a list of plugins, not `" + u + "`");
    }
    function s(u, f) {
      let c = -1, d = -1;
      for (; ++c < r.length; )
        if (r[c][0] === u) {
          d = c;
          break;
        }
      if (d === -1)
        r.push([u, ...f]);
      else if (f.length > 0) {
        let [p, ...m] = f;
        const v = r[d][1];
        Tc(v) && Tc(p) && (p = ou(!0, v, p)), r[d] = [u, p, ...m];
      }
    }
  }
}
const WT = new ld().freeze();
function uu(e, t) {
  if (typeof t != "function")
    throw new TypeError("Cannot `" + e + "` without `parser`");
}
function cu(e, t) {
  if (typeof t != "function")
    throw new TypeError("Cannot `" + e + "` without `compiler`");
}
function fu(e, t) {
  if (t)
    throw new Error(
      "Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
    );
}
function eg(e) {
  if (!Tc(e) || typeof e.type != "string")
    throw new TypeError("Expected node, got `" + e + "`");
}
function tg(e, t, n) {
  if (!n)
    throw new Error(
      "`" + e + "` finished async. Use `" + t + "` instead"
    );
}
function ba(e) {
  return qT(e) ? e : new jv(e);
}
function qT(e) {
  return !!(e && typeof e == "object" && "message" in e && "messages" in e);
}
function GT(e) {
  return typeof e == "string" || YT(e);
}
function YT(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const KT = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md", ng = [], rg = { allowDangerousHtml: !0 }, QT = /^(https?|ircs?|mailto|xmpp)$/i, XT = [
  { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
  { from: "allowDangerousHtml", id: "remove-buggy-html-in-markdown-parser" },
  {
    from: "allowNode",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowElement"
  },
  {
    from: "allowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowedElements"
  },
  { from: "className", id: "remove-classname" },
  {
    from: "disallowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "disallowedElements"
  },
  { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
  { from: "includeElementIndex", id: "#remove-includeelementindex" },
  {
    from: "includeNodeIndex",
    id: "change-includenodeindex-to-includeelementindex"
  },
  { from: "linkTarget", id: "remove-linktarget" },
  { from: "plugins", id: "change-plugins-to-remarkplugins", to: "remarkPlugins" },
  { from: "rawSourcePos", id: "#remove-rawsourcepos" },
  { from: "renderers", id: "change-renderers-to-components", to: "components" },
  { from: "source", id: "change-source-to-children", to: "children" },
  { from: "sourcePos", id: "#remove-sourcepos" },
  { from: "transformImageUri", id: "#add-urltransform", to: "urlTransform" },
  { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" }
];
function ZT(e) {
  const t = JT(e), n = eI(e);
  return tI(t.runSync(t.parse(n), n), e);
}
function JT(e) {
  const t = e.rehypePlugins || ng, n = e.remarkPlugins || ng, r = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...rg } : rg;
  return WT().use(DO).use(n).use(OT, r).use(t);
}
function eI(e) {
  const t = e.children || "", n = new jv();
  return typeof t == "string" && (n.value = t), n;
}
function tI(e, t) {
  const n = t.allowedElements, r = t.allowElement, i = t.components, o = t.disallowedElements, a = t.skipHtml, l = t.unwrapDisallowed, s = t.urlTransform || nI;
  for (const f of XT)
    Object.hasOwn(t, f.from) && ("" + f.from + (f.to ? "use `" + f.to + "` instead" : "remove it") + KT + f.id, void 0);
  return ad(e, u), yP(e, {
    Fragment: A.Fragment,
    components: i,
    ignoreInvalidStyle: !0,
    jsx: A.jsx,
    jsxs: A.jsxs,
    passKeys: !0,
    passNode: !0
  });
  function u(f, c, d) {
    if (f.type === "raw" && d && typeof c == "number")
      return a ? d.children.splice(c, 1) : d.children[c] = { type: "text", value: f.value }, c;
    if (f.type === "element") {
      let p;
      for (p in nu)
        if (Object.hasOwn(nu, p) && Object.hasOwn(f.properties, p)) {
          const m = f.properties[p], v = nu[p];
          (v === null || v.includes(f.tagName)) && (f.properties[p] = s(String(m || ""), p, f));
        }
    }
    if (f.type === "element") {
      let p = n ? !n.includes(f.tagName) : o ? o.includes(f.tagName) : !1;
      if (!p && r && typeof c == "number" && (p = !r(f, c, d)), p && d && typeof c == "number")
        return l && f.children ? d.children.splice(c, 1, ...f.children) : d.children.splice(c, 1), c;
    }
  }
}
function nI(e) {
  const t = e.indexOf(":"), n = e.indexOf("?"), r = e.indexOf("#"), i = e.indexOf("/");
  return (
    // If there is no protocol, it’s relative.
    t === -1 || // If the first colon is after a `?`, `#`, or `/`, it’s not a protocol.
    i !== -1 && t > i || n !== -1 && t > n || r !== -1 && t > r || // It is a protocol, it should be allowed.
    QT.test(e.slice(0, t)) ? e : ""
  );
}
function ig(e, t) {
  const n = String(e);
  if (typeof t != "string")
    throw new TypeError("Expected character");
  let r = 0, i = n.indexOf(t);
  for (; i !== -1; )
    r++, i = n.indexOf(t, i + t.length);
  return r;
}
function rI(e) {
  if (typeof e != "string")
    throw new TypeError("Expected a string");
  return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
function iI(e, t, n) {
  const i = ls((n || {}).ignore || []), o = oI(t);
  let a = -1;
  for (; ++a < o.length; )
    Fv(e, "text", l);
  function l(u, f) {
    let c = -1, d;
    for (; ++c < f.length; ) {
      const p = f[c], m = d ? d.children : void 0;
      if (i(
        p,
        m ? m.indexOf(p) : void 0,
        d
      ))
        return;
      d = p;
    }
    if (d)
      return s(u, f);
  }
  function s(u, f) {
    const c = f[f.length - 1], d = o[a][0], p = o[a][1];
    let m = 0;
    const E = c.children.indexOf(u);
    let y = !1, h = [];
    d.lastIndex = 0;
    let g = d.exec(u.value);
    for (; g; ) {
      const x = g.index, N = {
        index: g.index,
        input: g.input,
        stack: [...f, u]
      };
      let k = p(...g, N);
      if (typeof k == "string" && (k = k.length > 0 ? { type: "text", value: k } : void 0), k === !1 ? d.lastIndex = x + 1 : (m !== x && h.push({
        type: "text",
        value: u.value.slice(m, x)
      }), Array.isArray(k) ? h.push(...k) : k && h.push(k), m = x + g[0].length, y = !0), !d.global)
        break;
      g = d.exec(u.value);
    }
    return y ? (m < u.value.length && h.push({ type: "text", value: u.value.slice(m) }), c.children.splice(E, 1, ...h)) : h = [u], E + h.length;
  }
}
function oI(e) {
  const t = [];
  if (!Array.isArray(e))
    throw new TypeError("Expected find and replace tuple or list of tuples");
  const n = !e[0] || Array.isArray(e[0]) ? e : [e];
  let r = -1;
  for (; ++r < n.length; ) {
    const i = n[r];
    t.push([aI(i[0]), lI(i[1])]);
  }
  return t;
}
function aI(e) {
  return typeof e == "string" ? new RegExp(rI(e), "g") : e;
}
function lI(e) {
  return typeof e == "function" ? e : function() {
    return e;
  };
}
const du = "phrasing", pu = ["autolink", "link", "image", "label"];
function sI() {
  return {
    transforms: [mI],
    enter: {
      literalAutolink: cI,
      literalAutolinkEmail: hu,
      literalAutolinkHttp: hu,
      literalAutolinkWww: hu
    },
    exit: {
      literalAutolink: hI,
      literalAutolinkEmail: pI,
      literalAutolinkHttp: fI,
      literalAutolinkWww: dI
    }
  };
}
function uI() {
  return {
    unsafe: [
      {
        character: "@",
        before: "[+\\-.\\w]",
        after: "[\\-.\\w]",
        inConstruct: du,
        notInConstruct: pu
      },
      {
        character: ".",
        before: "[Ww]",
        after: "[\\-.\\w]",
        inConstruct: du,
        notInConstruct: pu
      },
      {
        character: ":",
        before: "[ps]",
        after: "\\/",
        inConstruct: du,
        notInConstruct: pu
      }
    ]
  };
}
function cI(e) {
  this.enter({ type: "link", title: null, url: "", children: [] }, e);
}
function hu(e) {
  this.config.enter.autolinkProtocol.call(this, e);
}
function fI(e) {
  this.config.exit.autolinkProtocol.call(this, e);
}
function dI(e) {
  this.config.exit.data.call(this, e);
  const t = this.stack[this.stack.length - 1];
  t.type, t.url = "http://" + this.sliceSerialize(e);
}
function pI(e) {
  this.config.exit.autolinkEmail.call(this, e);
}
function hI(e) {
  this.exit(e);
}
function mI(e) {
  iI(
    e,
    [
      [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, gI],
      [new RegExp("(?<=^|\\s|\\p{P}|\\p{S})([-.\\w+]+)@([-\\w]+(?:\\.[-\\w]+)+)", "gu"), yI]
    ],
    { ignore: ["link", "linkReference"] }
  );
}
function gI(e, t, n, r, i) {
  let o = "";
  if (!$v(i) || (/^w/i.test(t) && (n = t + n, t = "", o = "http://"), !vI(n)))
    return !1;
  const a = wI(n + r);
  if (!a[0])
    return !1;
  const l = {
    type: "link",
    title: null,
    url: o + t + a[0],
    children: [{ type: "text", value: t + a[0] }]
  };
  return a[1] ? [l, { type: "text", value: a[1] }] : l;
}
function yI(e, t, n, r) {
  return (
    // Not an expected previous character.
    !$v(r, !0) || // Label ends in not allowed character.
    /[-\d_]$/.test(n) ? !1 : {
      type: "link",
      title: null,
      url: "mailto:" + t + "@" + n,
      children: [{ type: "text", value: t + "@" + n }]
    }
  );
}
function vI(e) {
  const t = e.split(".");
  return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function wI(e) {
  const t = /[!"&'),.:;<>?\]}]+$/.exec(e);
  if (!t)
    return [e, void 0];
  e = e.slice(0, t.index);
  let n = t[0], r = n.indexOf(")");
  const i = ig(e, "(");
  let o = ig(e, ")");
  for (; r !== -1 && i > o; )
    e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), o++;
  return [e, n];
}
function $v(e, t) {
  const n = e.input.charCodeAt(e.index - 1);
  return (e.index === 0 || Or(n) || is(n)) && // If it’s an email, the previous character should not be a slash.
  (!t || n !== 47);
}
Uv.peek = OI;
function bI() {
  this.buffer();
}
function xI(e) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, e);
}
function kI() {
  this.buffer();
}
function EI(e) {
  this.enter(
    { type: "footnoteDefinition", identifier: "", label: "", children: [] },
    e
  );
}
function SI(e) {
  const t = this.resume(), n = this.stack[this.stack.length - 1];
  n.type, n.identifier = Kt(
    this.sliceSerialize(e)
  ).toLowerCase(), n.label = t;
}
function CI(e) {
  this.exit(e);
}
function PI(e) {
  const t = this.resume(), n = this.stack[this.stack.length - 1];
  n.type, n.identifier = Kt(
    this.sliceSerialize(e)
  ).toLowerCase(), n.label = t;
}
function NI(e) {
  this.exit(e);
}
function OI() {
  return "[";
}
function Uv(e, t, n, r) {
  const i = n.createTracker(r);
  let o = i.move("[^");
  const a = n.enter("footnoteReference"), l = n.enter("reference");
  return o += i.move(
    n.safe(n.associationId(e), { after: "]", before: o })
  ), l(), a(), o += i.move("]"), o;
}
function TI() {
  return {
    enter: {
      gfmFootnoteCallString: bI,
      gfmFootnoteCall: xI,
      gfmFootnoteDefinitionLabelString: kI,
      gfmFootnoteDefinition: EI
    },
    exit: {
      gfmFootnoteCallString: SI,
      gfmFootnoteCall: CI,
      gfmFootnoteDefinitionLabelString: PI,
      gfmFootnoteDefinition: NI
    }
  };
}
function II(e) {
  let t = !1;
  return e && e.firstLineBlank && (t = !0), {
    handlers: { footnoteDefinition: n, footnoteReference: Uv },
    // This is on by default already.
    unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }]
  };
  function n(r, i, o, a) {
    const l = o.createTracker(a);
    let s = l.move("[^");
    const u = o.enter("footnoteDefinition"), f = o.enter("label");
    return s += l.move(
      o.safe(o.associationId(r), { before: s, after: "]" })
    ), f(), s += l.move("]:"), r.children && r.children.length > 0 && (l.shift(4), s += l.move(
      (t ? `
` : " ") + o.indentLines(
        o.containerFlow(r, l.current()),
        t ? Bv : AI
      )
    )), u(), s;
  }
}
function AI(e, t, n) {
  return t === 0 ? e : Bv(e, t, n);
}
function Bv(e, t, n) {
  return (n ? "" : "    ") + e;
}
const LI = [
  "autolink",
  "destinationLiteral",
  "destinationRaw",
  "reference",
  "titleQuote",
  "titleApostrophe"
];
Vv.peek = FI;
function RI() {
  return {
    canContainEols: ["delete"],
    enter: { strikethrough: _I },
    exit: { strikethrough: MI }
  };
}
function DI() {
  return {
    unsafe: [
      {
        character: "~",
        inConstruct: "phrasing",
        notInConstruct: LI
      }
    ],
    handlers: { delete: Vv }
  };
}
function _I(e) {
  this.enter({ type: "delete", children: [] }, e);
}
function MI(e) {
  this.exit(e);
}
function Vv(e, t, n, r) {
  const i = n.createTracker(r), o = n.enter("strikethrough");
  let a = i.move("~~");
  return a += n.containerPhrasing(e, {
    ...i.current(),
    before: a,
    after: "~"
  }), a += i.move("~~"), o(), a;
}
function FI() {
  return "~";
}
function zI(e) {
  return e.length;
}
function jI(e, t) {
  const n = t || {}, r = (n.align || []).concat(), i = n.stringLength || zI, o = [], a = [], l = [], s = [];
  let u = 0, f = -1;
  for (; ++f < e.length; ) {
    const v = [], E = [];
    let y = -1;
    for (e[f].length > u && (u = e[f].length); ++y < e[f].length; ) {
      const h = $I(e[f][y]);
      if (n.alignDelimiters !== !1) {
        const g = i(h);
        E[y] = g, (s[y] === void 0 || g > s[y]) && (s[y] = g);
      }
      v.push(h);
    }
    a[f] = v, l[f] = E;
  }
  let c = -1;
  if (typeof r == "object" && "length" in r)
    for (; ++c < u; )
      o[c] = og(r[c]);
  else {
    const v = og(r);
    for (; ++c < u; )
      o[c] = v;
  }
  c = -1;
  const d = [], p = [];
  for (; ++c < u; ) {
    const v = o[c];
    let E = "", y = "";
    v === 99 ? (E = ":", y = ":") : v === 108 ? E = ":" : v === 114 && (y = ":");
    let h = n.alignDelimiters === !1 ? 1 : Math.max(
      1,
      s[c] - E.length - y.length
    );
    const g = E + "-".repeat(h) + y;
    n.alignDelimiters !== !1 && (h = E.length + h + y.length, h > s[c] && (s[c] = h), p[c] = h), d[c] = g;
  }
  a.splice(1, 0, d), l.splice(1, 0, p), f = -1;
  const m = [];
  for (; ++f < a.length; ) {
    const v = a[f], E = l[f];
    c = -1;
    const y = [];
    for (; ++c < u; ) {
      const h = v[c] || "";
      let g = "", x = "";
      if (n.alignDelimiters !== !1) {
        const N = s[c] - (E[c] || 0), k = o[c];
        k === 114 ? g = " ".repeat(N) : k === 99 ? N % 2 ? (g = " ".repeat(N / 2 + 0.5), x = " ".repeat(N / 2 - 0.5)) : (g = " ".repeat(N / 2), x = g) : x = " ".repeat(N);
      }
      n.delimiterStart !== !1 && !c && y.push("|"), n.padding !== !1 && // Don’t add the opening space if we’re not aligning and the cell is
      // empty: there will be a closing space.
      !(n.alignDelimiters === !1 && h === "") && (n.delimiterStart !== !1 || c) && y.push(" "), n.alignDelimiters !== !1 && y.push(g), y.push(h), n.alignDelimiters !== !1 && y.push(x), n.padding !== !1 && y.push(" "), (n.delimiterEnd !== !1 || c !== u - 1) && y.push("|");
    }
    m.push(
      n.delimiterEnd === !1 ? y.join("").replace(/ +$/, "") : y.join("")
    );
  }
  return m.join(`
`);
}
function $I(e) {
  return e == null ? "" : String(e);
}
function og(e) {
  const t = typeof e == "string" ? e.codePointAt(0) : 0;
  return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
function UI(e, t, n, r) {
  const i = n.enter("blockquote"), o = n.createTracker(r);
  o.move("> "), o.shift(2);
  const a = n.indentLines(
    n.containerFlow(e, o.current()),
    BI
  );
  return i(), a;
}
function BI(e, t, n) {
  return ">" + (n ? "" : " ") + e;
}
function VI(e, t) {
  return ag(e, t.inConstruct, !0) && !ag(e, t.notInConstruct, !1);
}
function ag(e, t, n) {
  if (typeof t == "string" && (t = [t]), !t || t.length === 0)
    return n;
  let r = -1;
  for (; ++r < t.length; )
    if (e.includes(t[r]))
      return !0;
  return !1;
}
function lg(e, t, n, r) {
  let i = -1;
  for (; ++i < n.unsafe.length; )
    if (n.unsafe[i].character === `
` && VI(n.stack, n.unsafe[i]))
      return /[ \t]/.test(r.before) ? "" : " ";
  return `\\
`;
}
function HI(e, t) {
  const n = String(e);
  let r = n.indexOf(t), i = r, o = 0, a = 0;
  if (typeof t != "string")
    throw new TypeError("Expected substring");
  for (; r !== -1; )
    r === i ? ++o > a && (a = o) : o = 1, i = r + t.length, r = n.indexOf(t, i);
  return a;
}
function WI(e, t) {
  return !!(t.options.fences === !1 && e.value && // If there’s no info…
  !e.lang && // And there’s a non-whitespace character…
  /[^ \r\n]/.test(e.value) && // And the value doesn’t start or end in a blank…
  !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value));
}
function qI(e) {
  const t = e.options.fence || "`";
  if (t !== "`" && t !== "~")
    throw new Error(
      "Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`"
    );
  return t;
}
function GI(e, t, n, r) {
  const i = qI(n), o = e.value || "", a = i === "`" ? "GraveAccent" : "Tilde";
  if (WI(e, n)) {
    const c = n.enter("codeIndented"), d = n.indentLines(o, YI);
    return c(), d;
  }
  const l = n.createTracker(r), s = i.repeat(Math.max(HI(o, i) + 1, 3)), u = n.enter("codeFenced");
  let f = l.move(s);
  if (e.lang) {
    const c = n.enter(`codeFencedLang${a}`);
    f += l.move(
      n.safe(e.lang, {
        before: f,
        after: " ",
        encode: ["`"],
        ...l.current()
      })
    ), c();
  }
  if (e.lang && e.meta) {
    const c = n.enter(`codeFencedMeta${a}`);
    f += l.move(" "), f += l.move(
      n.safe(e.meta, {
        before: f,
        after: `
`,
        encode: ["`"],
        ...l.current()
      })
    ), c();
  }
  return f += l.move(`
`), o && (f += l.move(o + `
`)), f += l.move(s), u(), f;
}
function YI(e, t, n) {
  return (n ? "" : "    ") + e;
}
function sd(e) {
  const t = e.options.quote || '"';
  if (t !== '"' && t !== "'")
    throw new Error(
      "Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`"
    );
  return t;
}
function KI(e, t, n, r) {
  const i = sd(n), o = i === '"' ? "Quote" : "Apostrophe", a = n.enter("definition");
  let l = n.enter("label");
  const s = n.createTracker(r);
  let u = s.move("[");
  return u += s.move(
    n.safe(n.associationId(e), {
      before: u,
      after: "]",
      ...s.current()
    })
  ), u += s.move("]: "), l(), // If there’s no url, or…
  !e.url || // If there are control characters or whitespace.
  /[\0- \u007F]/.test(e.url) ? (l = n.enter("destinationLiteral"), u += s.move("<"), u += s.move(
    n.safe(e.url, { before: u, after: ">", ...s.current() })
  ), u += s.move(">")) : (l = n.enter("destinationRaw"), u += s.move(
    n.safe(e.url, {
      before: u,
      after: e.title ? " " : `
`,
      ...s.current()
    })
  )), l(), e.title && (l = n.enter(`title${o}`), u += s.move(" " + i), u += s.move(
    n.safe(e.title, {
      before: u,
      after: i,
      ...s.current()
    })
  ), u += s.move(i), l()), a(), u;
}
function QI(e) {
  const t = e.options.emphasis || "*";
  if (t !== "*" && t !== "_")
    throw new Error(
      "Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`"
    );
  return t;
}
function Oo(e) {
  return "&#x" + e.toString(16).toUpperCase() + ";";
}
function Tl(e, t, n) {
  const r = bi(e), i = bi(t);
  return r === void 0 ? i === void 0 ? (
    // Letter inside:
    // we have to encode *both* letters for `_` as it is looser.
    // it already forms for `*` (and GFMs `~`).
    n === "_" ? { inside: !0, outside: !0 } : { inside: !1, outside: !1 }
  ) : i === 1 ? (
    // Whitespace inside: encode both (letter, whitespace).
    { inside: !0, outside: !0 }
  ) : (
    // Punctuation inside: encode outer (letter)
    { inside: !1, outside: !0 }
  ) : r === 1 ? i === void 0 ? (
    // Letter inside: already forms.
    { inside: !1, outside: !1 }
  ) : i === 1 ? (
    // Whitespace inside: encode both (whitespace).
    { inside: !0, outside: !0 }
  ) : (
    // Punctuation inside: already forms.
    { inside: !1, outside: !1 }
  ) : i === void 0 ? (
    // Letter inside: already forms.
    { inside: !1, outside: !1 }
  ) : i === 1 ? (
    // Whitespace inside: encode inner (whitespace).
    { inside: !0, outside: !1 }
  ) : (
    // Punctuation inside: already forms.
    { inside: !1, outside: !1 }
  );
}
Hv.peek = XI;
function Hv(e, t, n, r) {
  const i = QI(n), o = n.enter("emphasis"), a = n.createTracker(r), l = a.move(i);
  let s = a.move(
    n.containerPhrasing(e, {
      after: i,
      before: l,
      ...a.current()
    })
  );
  const u = s.charCodeAt(0), f = Tl(
    r.before.charCodeAt(r.before.length - 1),
    u,
    i
  );
  f.inside && (s = Oo(u) + s.slice(1));
  const c = s.charCodeAt(s.length - 1), d = Tl(r.after.charCodeAt(0), c, i);
  d.inside && (s = s.slice(0, -1) + Oo(c));
  const p = a.move(i);
  return o(), n.attentionEncodeSurroundingInfo = {
    after: d.outside,
    before: f.outside
  }, l + s + p;
}
function XI(e, t, n) {
  return n.options.emphasis || "*";
}
function ZI(e, t) {
  let n = !1;
  return ad(e, function(r) {
    if ("value" in r && /\r?\n|\r/.test(r.value) || r.type === "break")
      return n = !0, Nc;
  }), !!((!e.depth || e.depth < 3) && Jf(e) && (t.options.setext || n));
}
function JI(e, t, n, r) {
  const i = Math.max(Math.min(6, e.depth || 1), 1), o = n.createTracker(r);
  if (ZI(e, n)) {
    const f = n.enter("headingSetext"), c = n.enter("phrasing"), d = n.containerPhrasing(e, {
      ...o.current(),
      before: `
`,
      after: `
`
    });
    return c(), f(), d + `
` + (i === 1 ? "=" : "-").repeat(
      // The whole size…
      d.length - // Minus the position of the character after the last EOL (or
      // 0 if there is none)…
      (Math.max(d.lastIndexOf("\r"), d.lastIndexOf(`
`)) + 1)
    );
  }
  const a = "#".repeat(i), l = n.enter("headingAtx"), s = n.enter("phrasing");
  o.move(a + " ");
  let u = n.containerPhrasing(e, {
    before: "# ",
    after: `
`,
    ...o.current()
  });
  return /^[\t ]/.test(u) && (u = Oo(u.charCodeAt(0)) + u.slice(1)), u = u ? a + " " + u : a, n.options.closeAtx && (u += " " + a), s(), l(), u;
}
Wv.peek = e4;
function Wv(e) {
  return e.value || "";
}
function e4() {
  return "<";
}
qv.peek = t4;
function qv(e, t, n, r) {
  const i = sd(n), o = i === '"' ? "Quote" : "Apostrophe", a = n.enter("image");
  let l = n.enter("label");
  const s = n.createTracker(r);
  let u = s.move("![");
  return u += s.move(
    n.safe(e.alt, { before: u, after: "]", ...s.current() })
  ), u += s.move("]("), l(), // If there’s no url but there is a title…
  !e.url && e.title || // If there are control characters or whitespace.
  /[\0- \u007F]/.test(e.url) ? (l = n.enter("destinationLiteral"), u += s.move("<"), u += s.move(
    n.safe(e.url, { before: u, after: ">", ...s.current() })
  ), u += s.move(">")) : (l = n.enter("destinationRaw"), u += s.move(
    n.safe(e.url, {
      before: u,
      after: e.title ? " " : ")",
      ...s.current()
    })
  )), l(), e.title && (l = n.enter(`title${o}`), u += s.move(" " + i), u += s.move(
    n.safe(e.title, {
      before: u,
      after: i,
      ...s.current()
    })
  ), u += s.move(i), l()), u += s.move(")"), a(), u;
}
function t4() {
  return "!";
}
Gv.peek = n4;
function Gv(e, t, n, r) {
  const i = e.referenceType, o = n.enter("imageReference");
  let a = n.enter("label");
  const l = n.createTracker(r);
  let s = l.move("![");
  const u = n.safe(e.alt, {
    before: s,
    after: "]",
    ...l.current()
  });
  s += l.move(u + "]["), a();
  const f = n.stack;
  n.stack = [], a = n.enter("reference");
  const c = n.safe(n.associationId(e), {
    before: s,
    after: "]",
    ...l.current()
  });
  return a(), n.stack = f, o(), i === "full" || !u || u !== c ? s += l.move(c + "]") : i === "shortcut" ? s = s.slice(0, -1) : s += l.move("]"), s;
}
function n4() {
  return "!";
}
Yv.peek = r4;
function Yv(e, t, n) {
  let r = e.value || "", i = "`", o = -1;
  for (; new RegExp("(^|[^`])" + i + "([^`]|$)").test(r); )
    i += "`";
  for (/[^ \r\n]/.test(r) && (/^[ \r\n]/.test(r) && /[ \r\n]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++o < n.unsafe.length; ) {
    const a = n.unsafe[o], l = n.compilePattern(a);
    let s;
    if (a.atBreak)
      for (; s = l.exec(r); ) {
        let u = s.index;
        r.charCodeAt(u) === 10 && r.charCodeAt(u - 1) === 13 && u--, r = r.slice(0, u) + " " + r.slice(s.index + 1);
      }
  }
  return i + r + i;
}
function r4() {
  return "`";
}
function Kv(e, t) {
  const n = Jf(e);
  return !!(!t.options.resourceLink && // If there’s a url…
  e.url && // And there’s a no title…
  !e.title && // And the content of `node` is a single text node…
  e.children && e.children.length === 1 && e.children[0].type === "text" && // And if the url is the same as the content…
  (n === e.url || "mailto:" + n === e.url) && // And that starts w/ a protocol…
  /^[a-z][a-z+.-]+:/i.test(e.url) && // And that doesn’t contain ASCII control codes (character escapes and
  // references don’t work), space, or angle brackets…
  !/[\0- <>\u007F]/.test(e.url));
}
Qv.peek = i4;
function Qv(e, t, n, r) {
  const i = sd(n), o = i === '"' ? "Quote" : "Apostrophe", a = n.createTracker(r);
  let l, s;
  if (Kv(e, n)) {
    const f = n.stack;
    n.stack = [], l = n.enter("autolink");
    let c = a.move("<");
    return c += a.move(
      n.containerPhrasing(e, {
        before: c,
        after: ">",
        ...a.current()
      })
    ), c += a.move(">"), l(), n.stack = f, c;
  }
  l = n.enter("link"), s = n.enter("label");
  let u = a.move("[");
  return u += a.move(
    n.containerPhrasing(e, {
      before: u,
      after: "](",
      ...a.current()
    })
  ), u += a.move("]("), s(), // If there’s no url but there is a title…
  !e.url && e.title || // If there are control characters or whitespace.
  /[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), u += a.move("<"), u += a.move(
    n.safe(e.url, { before: u, after: ">", ...a.current() })
  ), u += a.move(">")) : (s = n.enter("destinationRaw"), u += a.move(
    n.safe(e.url, {
      before: u,
      after: e.title ? " " : ")",
      ...a.current()
    })
  )), s(), e.title && (s = n.enter(`title${o}`), u += a.move(" " + i), u += a.move(
    n.safe(e.title, {
      before: u,
      after: i,
      ...a.current()
    })
  ), u += a.move(i), s()), u += a.move(")"), l(), u;
}
function i4(e, t, n) {
  return Kv(e, n) ? "<" : "[";
}
Xv.peek = o4;
function Xv(e, t, n, r) {
  const i = e.referenceType, o = n.enter("linkReference");
  let a = n.enter("label");
  const l = n.createTracker(r);
  let s = l.move("[");
  const u = n.containerPhrasing(e, {
    before: s,
    after: "]",
    ...l.current()
  });
  s += l.move(u + "]["), a();
  const f = n.stack;
  n.stack = [], a = n.enter("reference");
  const c = n.safe(n.associationId(e), {
    before: s,
    after: "]",
    ...l.current()
  });
  return a(), n.stack = f, o(), i === "full" || !u || u !== c ? s += l.move(c + "]") : i === "shortcut" ? s = s.slice(0, -1) : s += l.move("]"), s;
}
function o4() {
  return "[";
}
function ud(e) {
  const t = e.options.bullet || "*";
  if (t !== "*" && t !== "+" && t !== "-")
    throw new Error(
      "Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`"
    );
  return t;
}
function a4(e) {
  const t = ud(e), n = e.options.bulletOther;
  if (!n)
    return t === "*" ? "-" : "*";
  if (n !== "*" && n !== "+" && n !== "-")
    throw new Error(
      "Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`"
    );
  if (n === t)
    throw new Error(
      "Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different"
    );
  return n;
}
function l4(e) {
  const t = e.options.bulletOrdered || ".";
  if (t !== "." && t !== ")")
    throw new Error(
      "Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`"
    );
  return t;
}
function Zv(e) {
  const t = e.options.rule || "*";
  if (t !== "*" && t !== "-" && t !== "_")
    throw new Error(
      "Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`"
    );
  return t;
}
function s4(e, t, n, r) {
  const i = n.enter("list"), o = n.bulletCurrent;
  let a = e.ordered ? l4(n) : ud(n);
  const l = e.ordered ? a === "." ? ")" : "." : a4(n);
  let s = t && n.bulletLastUsed ? a === n.bulletLastUsed : !1;
  if (!e.ordered) {
    const f = e.children ? e.children[0] : void 0;
    if (
      // Bullet could be used as a thematic break marker:
      (a === "*" || a === "-") && // Empty first list item:
      f && (!f.children || !f.children[0]) && // Directly in two other list items:
      n.stack[n.stack.length - 1] === "list" && n.stack[n.stack.length - 2] === "listItem" && n.stack[n.stack.length - 3] === "list" && n.stack[n.stack.length - 4] === "listItem" && // That are each the first child.
      n.indexStack[n.indexStack.length - 1] === 0 && n.indexStack[n.indexStack.length - 2] === 0 && n.indexStack[n.indexStack.length - 3] === 0 && (s = !0), Zv(n) === a && f
    ) {
      let c = -1;
      for (; ++c < e.children.length; ) {
        const d = e.children[c];
        if (d && d.type === "listItem" && d.children && d.children[0] && d.children[0].type === "thematicBreak") {
          s = !0;
          break;
        }
      }
    }
  }
  s && (a = l), n.bulletCurrent = a;
  const u = n.containerFlow(e, r);
  return n.bulletLastUsed = a, n.bulletCurrent = o, i(), u;
}
function u4(e) {
  const t = e.options.listItemIndent || "one";
  if (t !== "tab" && t !== "one" && t !== "mixed")
    throw new Error(
      "Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`"
    );
  return t;
}
function c4(e, t, n, r) {
  const i = u4(n);
  let o = n.bulletCurrent || ud(n);
  t && t.type === "list" && t.ordered && (o = (typeof t.start == "number" && t.start > -1 ? t.start : 1) + (n.options.incrementListMarker === !1 ? 0 : t.children.indexOf(e)) + o);
  let a = o.length + 1;
  (i === "tab" || i === "mixed" && (t && t.type === "list" && t.spread || e.spread)) && (a = Math.ceil(a / 4) * 4);
  const l = n.createTracker(r);
  l.move(o + " ".repeat(a - o.length)), l.shift(a);
  const s = n.enter("listItem"), u = n.indentLines(
    n.containerFlow(e, l.current()),
    f
  );
  return s(), u;
  function f(c, d, p) {
    return d ? (p ? "" : " ".repeat(a)) + c : (p ? o : o + " ".repeat(a - o.length)) + c;
  }
}
function f4(e, t, n, r) {
  const i = n.enter("paragraph"), o = n.enter("phrasing"), a = n.containerPhrasing(e, r);
  return o(), i(), a;
}
const d4 = (
  /** @type {(node?: unknown) => node is Exclude<PhrasingContent, Html>} */
  ls([
    "break",
    "delete",
    "emphasis",
    // To do: next major: removed since footnotes were added to GFM.
    "footnote",
    "footnoteReference",
    "image",
    "imageReference",
    "inlineCode",
    // Enabled by `mdast-util-math`:
    "inlineMath",
    "link",
    "linkReference",
    // Enabled by `mdast-util-mdx`:
    "mdxJsxTextElement",
    // Enabled by `mdast-util-mdx`:
    "mdxTextExpression",
    "strong",
    "text",
    // Enabled by `mdast-util-directive`:
    "textDirective"
  ])
);
function p4(e, t, n, r) {
  return (e.children.some(function(a) {
    return d4(a);
  }) ? n.containerPhrasing : n.containerFlow).call(n, e, r);
}
function h4(e) {
  const t = e.options.strong || "*";
  if (t !== "*" && t !== "_")
    throw new Error(
      "Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`"
    );
  return t;
}
Jv.peek = m4;
function Jv(e, t, n, r) {
  const i = h4(n), o = n.enter("strong"), a = n.createTracker(r), l = a.move(i + i);
  let s = a.move(
    n.containerPhrasing(e, {
      after: i,
      before: l,
      ...a.current()
    })
  );
  const u = s.charCodeAt(0), f = Tl(
    r.before.charCodeAt(r.before.length - 1),
    u,
    i
  );
  f.inside && (s = Oo(u) + s.slice(1));
  const c = s.charCodeAt(s.length - 1), d = Tl(r.after.charCodeAt(0), c, i);
  d.inside && (s = s.slice(0, -1) + Oo(c));
  const p = a.move(i + i);
  return o(), n.attentionEncodeSurroundingInfo = {
    after: d.outside,
    before: f.outside
  }, l + s + p;
}
function m4(e, t, n) {
  return n.options.strong || "*";
}
function g4(e, t, n, r) {
  return n.safe(e.value, r);
}
function y4(e) {
  const t = e.options.ruleRepetition || 3;
  if (t < 3)
    throw new Error(
      "Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more"
    );
  return t;
}
function v4(e, t, n) {
  const r = (Zv(n) + (n.options.ruleSpaces ? " " : "")).repeat(y4(n));
  return n.options.ruleSpaces ? r.slice(0, -1) : r;
}
const ew = {
  blockquote: UI,
  break: lg,
  code: GI,
  definition: KI,
  emphasis: Hv,
  hardBreak: lg,
  heading: JI,
  html: Wv,
  image: qv,
  imageReference: Gv,
  inlineCode: Yv,
  link: Qv,
  linkReference: Xv,
  list: s4,
  listItem: c4,
  paragraph: f4,
  root: p4,
  strong: Jv,
  text: g4,
  thematicBreak: v4
};
function w4() {
  return {
    enter: {
      table: b4,
      tableData: sg,
      tableHeader: sg,
      tableRow: k4
    },
    exit: {
      codeText: E4,
      table: x4,
      tableData: mu,
      tableHeader: mu,
      tableRow: mu
    }
  };
}
function b4(e) {
  const t = e._align;
  this.enter(
    {
      type: "table",
      align: t.map(function(n) {
        return n === "none" ? null : n;
      }),
      children: []
    },
    e
  ), this.data.inTable = !0;
}
function x4(e) {
  this.exit(e), this.data.inTable = void 0;
}
function k4(e) {
  this.enter({ type: "tableRow", children: [] }, e);
}
function mu(e) {
  this.exit(e);
}
function sg(e) {
  this.enter({ type: "tableCell", children: [] }, e);
}
function E4(e) {
  let t = this.resume();
  this.data.inTable && (t = t.replace(/\\([\\|])/g, S4));
  const n = this.stack[this.stack.length - 1];
  n.type, n.value = t, this.exit(e);
}
function S4(e, t) {
  return t === "|" ? t : e;
}
function C4(e) {
  const t = e || {}, n = t.tableCellPadding, r = t.tablePipeAlign, i = t.stringLength, o = n ? " " : "|";
  return {
    unsafe: [
      { character: "\r", inConstruct: "tableCell" },
      { character: `
`, inConstruct: "tableCell" },
      // A pipe, when followed by a tab or space (padding), or a dash or colon
      // (unpadded delimiter row), could result in a table.
      { atBreak: !0, character: "|", after: "[	 :-]" },
      // A pipe in a cell must be encoded.
      { character: "|", inConstruct: "tableCell" },
      // A colon must be followed by a dash, in which case it could start a
      // delimiter row.
      { atBreak: !0, character: ":", after: "-" },
      // A delimiter row can also start with a dash, when followed by more
      // dashes, a colon, or a pipe.
      // This is a stricter version than the built in check for lists, thematic
      // breaks, and setex heading underlines though:
      // <https://github.com/syntax-tree/mdast-util-to-markdown/blob/51a2038/lib/unsafe.js#L57>
      { atBreak: !0, character: "-", after: "[:|-]" }
    ],
    handlers: {
      inlineCode: d,
      table: a,
      tableCell: s,
      tableRow: l
    }
  };
  function a(p, m, v, E) {
    return u(f(p, v, E), p.align);
  }
  function l(p, m, v, E) {
    const y = c(p, v, E), h = u([y]);
    return h.slice(0, h.indexOf(`
`));
  }
  function s(p, m, v, E) {
    const y = v.enter("tableCell"), h = v.enter("phrasing"), g = v.containerPhrasing(p, {
      ...E,
      before: o,
      after: o
    });
    return h(), y(), g;
  }
  function u(p, m) {
    return jI(p, {
      align: m,
      // @ts-expect-error: `markdown-table` types should support `null`.
      alignDelimiters: r,
      // @ts-expect-error: `markdown-table` types should support `null`.
      padding: n,
      // @ts-expect-error: `markdown-table` types should support `null`.
      stringLength: i
    });
  }
  function f(p, m, v) {
    const E = p.children;
    let y = -1;
    const h = [], g = m.enter("table");
    for (; ++y < E.length; )
      h[y] = c(E[y], m, v);
    return g(), h;
  }
  function c(p, m, v) {
    const E = p.children;
    let y = -1;
    const h = [], g = m.enter("tableRow");
    for (; ++y < E.length; )
      h[y] = s(E[y], p, m, v);
    return g(), h;
  }
  function d(p, m, v) {
    let E = ew.inlineCode(p, m, v);
    return v.stack.includes("tableCell") && (E = E.replace(/\|/g, "\\$&")), E;
  }
}
function P4() {
  return {
    exit: {
      taskListCheckValueChecked: ug,
      taskListCheckValueUnchecked: ug,
      paragraph: O4
    }
  };
}
function N4() {
  return {
    unsafe: [{ atBreak: !0, character: "-", after: "[:|-]" }],
    handlers: { listItem: T4 }
  };
}
function ug(e) {
  const t = this.stack[this.stack.length - 2];
  t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function O4(e) {
  const t = this.stack[this.stack.length - 2];
  if (t && t.type === "listItem" && typeof t.checked == "boolean") {
    const n = this.stack[this.stack.length - 1];
    n.type;
    const r = n.children[0];
    if (r && r.type === "text") {
      const i = t.children;
      let o = -1, a;
      for (; ++o < i.length; ) {
        const l = i[o];
        if (l.type === "paragraph") {
          a = l;
          break;
        }
      }
      a === n && (r.value = r.value.slice(1), r.value.length === 0 ? n.children.shift() : n.position && r.position && typeof r.position.start.offset == "number" && (r.position.start.column++, r.position.start.offset++, n.position.start = Object.assign({}, r.position.start)));
    }
  }
  this.exit(e);
}
function T4(e, t, n, r) {
  const i = e.children[0], o = typeof e.checked == "boolean" && i && i.type === "paragraph", a = "[" + (e.checked ? "x" : " ") + "] ", l = n.createTracker(r);
  o && l.move(a);
  let s = ew.listItem(e, t, n, {
    ...r,
    ...l.current()
  });
  return o && (s = s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, u)), s;
  function u(f) {
    return f + a;
  }
}
function I4() {
  return [
    sI(),
    TI(),
    RI(),
    w4(),
    P4()
  ];
}
function A4(e) {
  return {
    extensions: [
      uI(),
      II(e),
      DI(),
      C4(e),
      N4()
    ]
  };
}
const L4 = {
  tokenize: z4,
  partial: !0
}, tw = {
  tokenize: j4,
  partial: !0
}, nw = {
  tokenize: $4,
  partial: !0
}, rw = {
  tokenize: U4,
  partial: !0
}, R4 = {
  tokenize: B4,
  partial: !0
}, iw = {
  name: "wwwAutolink",
  tokenize: M4,
  previous: aw
}, ow = {
  name: "protocolAutolink",
  tokenize: F4,
  previous: lw
}, In = {
  name: "emailAutolink",
  tokenize: _4,
  previous: sw
}, fn = {};
function D4() {
  return {
    text: fn
  };
}
let ur = 48;
for (; ur < 123; )
  fn[ur] = In, ur++, ur === 58 ? ur = 65 : ur === 91 && (ur = 97);
fn[43] = In;
fn[45] = In;
fn[46] = In;
fn[95] = In;
fn[72] = [In, ow];
fn[104] = [In, ow];
fn[87] = [In, iw];
fn[119] = [In, iw];
function _4(e, t, n) {
  const r = this;
  let i, o;
  return a;
  function a(c) {
    return !Ac(c) || !sw.call(r, r.previous) || cd(r.events) ? n(c) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), l(c));
  }
  function l(c) {
    return Ac(c) ? (e.consume(c), l) : c === 64 ? (e.consume(c), s) : n(c);
  }
  function s(c) {
    return c === 46 ? e.check(R4, f, u)(c) : c === 45 || c === 95 || Ye(c) ? (o = !0, e.consume(c), s) : f(c);
  }
  function u(c) {
    return e.consume(c), i = !0, s;
  }
  function f(c) {
    return o && i && tt(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(c)) : n(c);
  }
}
function M4(e, t, n) {
  const r = this;
  return i;
  function i(a) {
    return a !== 87 && a !== 119 || !aw.call(r, r.previous) || cd(r.events) ? n(a) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(L4, e.attempt(tw, e.attempt(nw, o), n), n)(a));
  }
  function o(a) {
    return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(a);
  }
}
function F4(e, t, n) {
  const r = this;
  let i = "", o = !1;
  return a;
  function a(c) {
    return (c === 72 || c === 104) && lw.call(r, r.previous) && !cd(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(c), e.consume(c), l) : n(c);
  }
  function l(c) {
    if (tt(c) && i.length < 5)
      return i += String.fromCodePoint(c), e.consume(c), l;
    if (c === 58) {
      const d = i.toLowerCase();
      if (d === "http" || d === "https")
        return e.consume(c), s;
    }
    return n(c);
  }
  function s(c) {
    return c === 47 ? (e.consume(c), o ? u : (o = !0, s)) : n(c);
  }
  function u(c) {
    return c === null || Cl(c) || ge(c) || Or(c) || is(c) ? n(c) : e.attempt(tw, e.attempt(nw, f), n)(c);
  }
  function f(c) {
    return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(c);
  }
}
function z4(e, t, n) {
  let r = 0;
  return i;
  function i(a) {
    return (a === 87 || a === 119) && r < 3 ? (r++, e.consume(a), i) : a === 46 && r === 3 ? (e.consume(a), o) : n(a);
  }
  function o(a) {
    return a === null ? n(a) : t(a);
  }
}
function j4(e, t, n) {
  let r, i, o;
  return a;
  function a(u) {
    return u === 46 || u === 95 ? e.check(rw, s, l)(u) : u === null || ge(u) || Or(u) || u !== 45 && is(u) ? s(u) : (o = !0, e.consume(u), a);
  }
  function l(u) {
    return u === 95 ? r = !0 : (i = r, r = void 0), e.consume(u), a;
  }
  function s(u) {
    return i || r || !o ? n(u) : t(u);
  }
}
function $4(e, t) {
  let n = 0, r = 0;
  return i;
  function i(a) {
    return a === 40 ? (n++, e.consume(a), i) : a === 41 && r < n ? o(a) : a === 33 || a === 34 || a === 38 || a === 39 || a === 41 || a === 42 || a === 44 || a === 46 || a === 58 || a === 59 || a === 60 || a === 63 || a === 93 || a === 95 || a === 126 ? e.check(rw, t, o)(a) : a === null || ge(a) || Or(a) ? t(a) : (e.consume(a), i);
  }
  function o(a) {
    return a === 41 && r++, e.consume(a), i;
  }
}
function U4(e, t, n) {
  return r;
  function r(l) {
    return l === 33 || l === 34 || l === 39 || l === 41 || l === 42 || l === 44 || l === 46 || l === 58 || l === 59 || l === 63 || l === 95 || l === 126 ? (e.consume(l), r) : l === 38 ? (e.consume(l), o) : l === 93 ? (e.consume(l), i) : (
      // `<` is an end.
      l === 60 || // So is whitespace.
      l === null || ge(l) || Or(l) ? t(l) : n(l)
    );
  }
  function i(l) {
    return l === null || l === 40 || l === 91 || ge(l) || Or(l) ? t(l) : r(l);
  }
  function o(l) {
    return tt(l) ? a(l) : n(l);
  }
  function a(l) {
    return l === 59 ? (e.consume(l), r) : tt(l) ? (e.consume(l), a) : n(l);
  }
}
function B4(e, t, n) {
  return r;
  function r(o) {
    return e.consume(o), i;
  }
  function i(o) {
    return Ye(o) ? n(o) : t(o);
  }
}
function aw(e) {
  return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || ge(e);
}
function lw(e) {
  return !tt(e);
}
function sw(e) {
  return !(e === 47 || Ac(e));
}
function Ac(e) {
  return e === 43 || e === 45 || e === 46 || e === 95 || Ye(e);
}
function cd(e) {
  let t = e.length, n = !1;
  for (; t--; ) {
    const r = e[t][1];
    if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
      n = !0;
      break;
    }
    if (r._gfmAutolinkLiteralWalkedInto) {
      n = !1;
      break;
    }
  }
  return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
const V4 = {
  tokenize: X4,
  partial: !0
};
function H4() {
  return {
    document: {
      91: {
        name: "gfmFootnoteDefinition",
        tokenize: Y4,
        continuation: {
          tokenize: K4
        },
        exit: Q4
      }
    },
    text: {
      91: {
        name: "gfmFootnoteCall",
        tokenize: G4
      },
      93: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: W4,
        resolveTo: q4
      }
    }
  };
}
function W4(e, t, n) {
  const r = this;
  let i = r.events.length;
  const o = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let a;
  for (; i--; ) {
    const s = r.events[i][1];
    if (s.type === "labelImage") {
      a = s;
      break;
    }
    if (s.type === "gfmFootnoteCall" || s.type === "labelLink" || s.type === "label" || s.type === "image" || s.type === "link")
      break;
  }
  return l;
  function l(s) {
    if (!a || !a._balanced)
      return n(s);
    const u = Kt(r.sliceSerialize({
      start: a.end,
      end: r.now()
    }));
    return u.codePointAt(0) !== 94 || !o.includes(u.slice(1)) ? n(s) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), t(s));
  }
}
function q4(e, t) {
  let n = e.length;
  for (; n--; )
    if (e[n][1].type === "labelImage" && e[n][0] === "enter") {
      e[n][1];
      break;
    }
  e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
  const r = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, e[n + 3][1].start),
    end: Object.assign({}, e[e.length - 1][1].end)
  }, i = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, e[n + 3][1].end),
    end: Object.assign({}, e[n + 3][1].end)
  };
  i.end.column++, i.end.offset++, i.end._bufferIndex++;
  const o = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, i.end),
    end: Object.assign({}, e[e.length - 1][1].start)
  }, a = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, o.start),
    end: Object.assign({}, o.end)
  }, l = [
    // Take the `labelImageMarker` (now `data`, the `!`)
    e[n + 1],
    e[n + 2],
    ["enter", r, t],
    // The `[`
    e[n + 3],
    e[n + 4],
    // The `^`.
    ["enter", i, t],
    ["exit", i, t],
    // Everything in between.
    ["enter", o, t],
    ["enter", a, t],
    ["exit", a, t],
    ["exit", o, t],
    // The ending (`]`, properly parsed and labelled).
    e[e.length - 2],
    e[e.length - 1],
    ["exit", r, t]
  ];
  return e.splice(n, e.length - n + 1, ...l), e;
}
function G4(e, t, n) {
  const r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let o = 0, a;
  return l;
  function l(c) {
    return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), s;
  }
  function s(c) {
    return c !== 94 ? n(c) : (e.enter("gfmFootnoteCallMarker"), e.consume(c), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", u);
  }
  function u(c) {
    if (
      // Too long.
      o > 999 || // Closing brace with nothing.
      c === 93 && !a || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      c === null || c === 91 || ge(c)
    )
      return n(c);
    if (c === 93) {
      e.exit("chunkString");
      const d = e.exit("gfmFootnoteCallString");
      return i.includes(Kt(r.sliceSerialize(d))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(c);
    }
    return ge(c) || (a = !0), o++, e.consume(c), c === 92 ? f : u;
  }
  function f(c) {
    return c === 91 || c === 92 || c === 93 ? (e.consume(c), o++, u) : u(c);
  }
}
function Y4(e, t, n) {
  const r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
  let o, a = 0, l;
  return s;
  function s(m) {
    return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(m), e.exit("gfmFootnoteDefinitionLabelMarker"), u;
  }
  function u(m) {
    return m === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(m), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", f) : n(m);
  }
  function f(m) {
    if (
      // Too long.
      a > 999 || // Closing brace with nothing.
      m === 93 && !l || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      m === null || m === 91 || ge(m)
    )
      return n(m);
    if (m === 93) {
      e.exit("chunkString");
      const v = e.exit("gfmFootnoteDefinitionLabelString");
      return o = Kt(r.sliceSerialize(v)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(m), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), d;
    }
    return ge(m) || (l = !0), a++, e.consume(m), m === 92 ? c : f;
  }
  function c(m) {
    return m === 91 || m === 92 || m === 93 ? (e.consume(m), a++, f) : f(m);
  }
  function d(m) {
    return m === 58 ? (e.enter("definitionMarker"), e.consume(m), e.exit("definitionMarker"), i.includes(o) || i.push(o), ue(e, p, "gfmFootnoteDefinitionWhitespace")) : n(m);
  }
  function p(m) {
    return t(m);
  }
}
function K4(e, t, n) {
  return e.check(Ko, t, e.attempt(V4, t, n));
}
function Q4(e) {
  e.exit("gfmFootnoteDefinition");
}
function X4(e, t, n) {
  const r = this;
  return ue(e, i, "gfmFootnoteDefinitionIndent", 5);
  function i(o) {
    const a = r.events[r.events.length - 1];
    return a && a[1].type === "gfmFootnoteDefinitionIndent" && a[2].sliceSerialize(a[1], !0).length === 4 ? t(o) : n(o);
  }
}
function Z4(e) {
  let n = (e || {}).singleTilde;
  const r = {
    name: "strikethrough",
    tokenize: o,
    resolveAll: i
  };
  return n == null && (n = !0), {
    text: {
      126: r
    },
    insideSpan: {
      null: [r]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function i(a, l) {
    let s = -1;
    for (; ++s < a.length; )
      if (a[s][0] === "enter" && a[s][1].type === "strikethroughSequenceTemporary" && a[s][1]._close) {
        let u = s;
        for (; u--; )
          if (a[u][0] === "exit" && a[u][1].type === "strikethroughSequenceTemporary" && a[u][1]._open && // If the sizes are the same:
          a[s][1].end.offset - a[s][1].start.offset === a[u][1].end.offset - a[u][1].start.offset) {
            a[s][1].type = "strikethroughSequence", a[u][1].type = "strikethroughSequence";
            const f = {
              type: "strikethrough",
              start: Object.assign({}, a[u][1].start),
              end: Object.assign({}, a[s][1].end)
            }, c = {
              type: "strikethroughText",
              start: Object.assign({}, a[u][1].end),
              end: Object.assign({}, a[s][1].start)
            }, d = [["enter", f, l], ["enter", a[u][1], l], ["exit", a[u][1], l], ["enter", c, l]], p = l.parser.constructs.insideSpan.null;
            p && xt(d, d.length, 0, os(p, a.slice(u + 1, s), l)), xt(d, d.length, 0, [["exit", c, l], ["enter", a[s][1], l], ["exit", a[s][1], l], ["exit", f, l]]), xt(a, u - 1, s - u + 3, d), s = u + d.length - 2;
            break;
          }
      }
    for (s = -1; ++s < a.length; )
      a[s][1].type === "strikethroughSequenceTemporary" && (a[s][1].type = "data");
    return a;
  }
  function o(a, l, s) {
    const u = this.previous, f = this.events;
    let c = 0;
    return d;
    function d(m) {
      return u === 126 && f[f.length - 1][1].type !== "characterEscape" ? s(m) : (a.enter("strikethroughSequenceTemporary"), p(m));
    }
    function p(m) {
      const v = bi(u);
      if (m === 126)
        return c > 1 ? s(m) : (a.consume(m), c++, p);
      if (c < 2 && !n)
        return s(m);
      const E = a.exit("strikethroughSequenceTemporary"), y = bi(m);
      return E._open = !y || y === 2 && !!v, E._close = !v || v === 2 && !!y, l(m);
    }
  }
}
class J4 {
  /**
   * Create a new edit map.
   */
  constructor() {
    this.map = [];
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   * @param {number} remove
   * @param {Array<Event>} add
   * @returns {undefined}
   */
  add(t, n, r) {
    eA(this, t, n, r);
  }
  // To do: add this when moving to `micromark`.
  // /**
  //  * Create an edit: but insert `add` before existing additions.
  //  *
  //  * @param {number} index
  //  * @param {number} remove
  //  * @param {Array<Event>} add
  //  * @returns {undefined}
  //  */
  // addBefore(index, remove, add) {
  //   addImplementation(this, index, remove, add, true)
  // }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   * @returns {undefined}
   */
  consume(t) {
    if (this.map.sort(function(o, a) {
      return o[0] - a[0];
    }), this.map.length === 0)
      return;
    let n = this.map.length;
    const r = [];
    for (; n > 0; )
      n -= 1, r.push(t.slice(this.map[n][0] + this.map[n][1]), this.map[n][2]), t.length = this.map[n][0];
    r.push(t.slice()), t.length = 0;
    let i = r.pop();
    for (; i; ) {
      for (const o of i)
        t.push(o);
      i = r.pop();
    }
    this.map.length = 0;
  }
}
function eA(e, t, n, r) {
  let i = 0;
  if (!(n === 0 && r.length === 0)) {
    for (; i < e.map.length; ) {
      if (e.map[i][0] === t) {
        e.map[i][1] += n, e.map[i][2].push(...r);
        return;
      }
      i += 1;
    }
    e.map.push([t, n, r]);
  }
}
function tA(e, t) {
  let n = !1;
  const r = [];
  for (; t < e.length; ) {
    const i = e[t];
    if (n) {
      if (i[0] === "enter")
        i[1].type === "tableContent" && r.push(e[t + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
      else if (i[1].type === "tableContent") {
        if (e[t - 1][1].type === "tableDelimiterMarker") {
          const o = r.length - 1;
          r[o] = r[o] === "left" ? "center" : "right";
        }
      } else if (i[1].type === "tableDelimiterRow")
        break;
    } else
      i[0] === "enter" && i[1].type === "tableDelimiterRow" && (n = !0);
    t += 1;
  }
  return r;
}
function nA() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: rA,
        resolveAll: iA
      }
    }
  };
}
function rA(e, t, n) {
  const r = this;
  let i = 0, o = 0, a;
  return l;
  function l(P) {
    let H = r.events.length - 1;
    for (; H > -1; ) {
      const Z = r.events[H][1].type;
      if (Z === "lineEnding" || // Note: markdown-rs uses `whitespace` instead of `linePrefix`
      Z === "linePrefix")
        H--;
      else
        break;
    }
    const F = H > -1 ? r.events[H][1].type : null, q = F === "tableHead" || F === "tableRow" ? k : s;
    return q === k && r.parser.lazy[r.now().line] ? n(P) : q(P);
  }
  function s(P) {
    return e.enter("tableHead"), e.enter("tableRow"), u(P);
  }
  function u(P) {
    return P === 124 || (a = !0, o += 1), f(P);
  }
  function f(P) {
    return P === null ? n(P) : te(P) ? o > 1 ? (o = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(P), e.exit("lineEnding"), p) : n(P) : ae(P) ? ue(e, f, "whitespace")(P) : (o += 1, a && (a = !1, i += 1), P === 124 ? (e.enter("tableCellDivider"), e.consume(P), e.exit("tableCellDivider"), a = !0, f) : (e.enter("data"), c(P)));
  }
  function c(P) {
    return P === null || P === 124 || ge(P) ? (e.exit("data"), f(P)) : (e.consume(P), P === 92 ? d : c);
  }
  function d(P) {
    return P === 92 || P === 124 ? (e.consume(P), c) : c(P);
  }
  function p(P) {
    return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(P) : (e.enter("tableDelimiterRow"), a = !1, ae(P) ? ue(e, m, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(P) : m(P));
  }
  function m(P) {
    return P === 45 || P === 58 ? E(P) : P === 124 ? (a = !0, e.enter("tableCellDivider"), e.consume(P), e.exit("tableCellDivider"), v) : N(P);
  }
  function v(P) {
    return ae(P) ? ue(e, E, "whitespace")(P) : E(P);
  }
  function E(P) {
    return P === 58 ? (o += 1, a = !0, e.enter("tableDelimiterMarker"), e.consume(P), e.exit("tableDelimiterMarker"), y) : P === 45 ? (o += 1, y(P)) : P === null || te(P) ? x(P) : N(P);
  }
  function y(P) {
    return P === 45 ? (e.enter("tableDelimiterFiller"), h(P)) : N(P);
  }
  function h(P) {
    return P === 45 ? (e.consume(P), h) : P === 58 ? (a = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(P), e.exit("tableDelimiterMarker"), g) : (e.exit("tableDelimiterFiller"), g(P));
  }
  function g(P) {
    return ae(P) ? ue(e, x, "whitespace")(P) : x(P);
  }
  function x(P) {
    return P === 124 ? m(P) : P === null || te(P) ? !a || i !== o ? N(P) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(P)) : N(P);
  }
  function N(P) {
    return n(P);
  }
  function k(P) {
    return e.enter("tableRow"), R(P);
  }
  function R(P) {
    return P === 124 ? (e.enter("tableCellDivider"), e.consume(P), e.exit("tableCellDivider"), R) : P === null || te(P) ? (e.exit("tableRow"), t(P)) : ae(P) ? ue(e, R, "whitespace")(P) : (e.enter("data"), j(P));
  }
  function j(P) {
    return P === null || P === 124 || ge(P) ? (e.exit("data"), R(P)) : (e.consume(P), P === 92 ? G : j);
  }
  function G(P) {
    return P === 92 || P === 124 ? (e.consume(P), j) : j(P);
  }
}
function iA(e, t) {
  let n = -1, r = !0, i = 0, o = [0, 0, 0, 0], a = [0, 0, 0, 0], l = !1, s = 0, u, f, c;
  const d = new J4();
  for (; ++n < e.length; ) {
    const p = e[n], m = p[1];
    p[0] === "enter" ? m.type === "tableHead" ? (l = !1, s !== 0 && (cg(d, t, s, u, f), f = void 0, s = 0), u = {
      type: "table",
      start: Object.assign({}, m.start),
      // Note: correct end is set later.
      end: Object.assign({}, m.end)
    }, d.add(n, 0, [["enter", u, t]])) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (r = !0, c = void 0, o = [0, 0, 0, 0], a = [0, n + 1, 0, 0], l && (l = !1, f = {
      type: "tableBody",
      start: Object.assign({}, m.start),
      // Note: correct end is set later.
      end: Object.assign({}, m.end)
    }, d.add(n, 0, [["enter", f, t]])), i = m.type === "tableDelimiterRow" ? 2 : f ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, a[2] === 0 && (o[1] !== 0 && (a[0] = a[1], c = xa(d, t, o, i, void 0, c), o = [0, 0, 0, 0]), a[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (o[1] !== 0 && (a[0] = a[1], c = xa(d, t, o, i, void 0, c)), o = a, a = [o[1], n, 0, 0])) : m.type === "tableHead" ? (l = !0, s = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (s = n, o[1] !== 0 ? (a[0] = a[1], c = xa(d, t, o, i, n, c)) : a[1] !== 0 && (c = xa(d, t, a, i, n, c)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (a[3] = n);
  }
  for (s !== 0 && cg(d, t, s, u, f), d.consume(t.events), n = -1; ++n < t.events.length; ) {
    const p = t.events[n];
    p[0] === "enter" && p[1].type === "table" && (p[1]._align = tA(t.events, n));
  }
  return e;
}
function xa(e, t, n, r, i, o) {
  const a = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData", l = "tableContent";
  n[0] !== 0 && (o.end = Object.assign({}, Vr(t.events, n[0])), e.add(n[0], 0, [["exit", o, t]]));
  const s = Vr(t.events, n[1]);
  if (o = {
    type: a,
    start: Object.assign({}, s),
    // Note: correct end is set later.
    end: Object.assign({}, s)
  }, e.add(n[1], 0, [["enter", o, t]]), n[2] !== 0) {
    const u = Vr(t.events, n[2]), f = Vr(t.events, n[3]), c = {
      type: l,
      start: Object.assign({}, u),
      end: Object.assign({}, f)
    };
    if (e.add(n[2], 0, [["enter", c, t]]), r !== 2) {
      const d = t.events[n[2]], p = t.events[n[3]];
      if (d[1].end = Object.assign({}, p[1].end), d[1].type = "chunkText", d[1].contentType = "text", n[3] > n[2] + 1) {
        const m = n[2] + 1, v = n[3] - n[2] - 1;
        e.add(m, v, []);
      }
    }
    e.add(n[3] + 1, 0, [["exit", c, t]]);
  }
  return i !== void 0 && (o.end = Object.assign({}, Vr(t.events, i)), e.add(i, 0, [["exit", o, t]]), o = void 0), o;
}
function cg(e, t, n, r, i) {
  const o = [], a = Vr(t.events, n);
  i && (i.end = Object.assign({}, a), o.push(["exit", i, t])), r.end = Object.assign({}, a), o.push(["exit", r, t]), e.add(n + 1, 0, o);
}
function Vr(e, t) {
  const n = e[t], r = n[0] === "enter" ? "start" : "end";
  return n[1][r];
}
const oA = {
  name: "tasklistCheck",
  tokenize: lA
};
function aA() {
  return {
    text: {
      91: oA
    }
  };
}
function lA(e, t, n) {
  const r = this;
  return i;
  function i(s) {
    return (
      // Exit if there’s stuff before.
      r.previous !== null || // Exit if not in the first content that is the first child of a list
      // item.
      !r._gfmTasklistFirstContentOfListItem ? n(s) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(s), e.exit("taskListCheckMarker"), o)
    );
  }
  function o(s) {
    return ge(s) ? (e.enter("taskListCheckValueUnchecked"), e.consume(s), e.exit("taskListCheckValueUnchecked"), a) : s === 88 || s === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(s), e.exit("taskListCheckValueChecked"), a) : n(s);
  }
  function a(s) {
    return s === 93 ? (e.enter("taskListCheckMarker"), e.consume(s), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), l) : n(s);
  }
  function l(s) {
    return te(s) ? t(s) : ae(s) ? e.check({
      tokenize: sA
    }, t, n)(s) : n(s);
  }
}
function sA(e, t, n) {
  return ue(e, r, "whitespace");
  function r(i) {
    return i === null ? n(i) : t(i);
  }
}
function uA(e) {
  return vv([
    D4(),
    H4(),
    Z4(e),
    nA(),
    aA()
  ]);
}
const cA = {};
function fA(e) {
  const t = (
    /** @type {Processor<Root>} */
    this
  ), n = e || cA, r = t.data(), i = r.micromarkExtensions || (r.micromarkExtensions = []), o = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []), a = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
  i.push(uA(n)), o.push(I4()), a.push(A4(n));
}
function dA(e) {
  return (
    // <div className="whitespace-break-spaces">
    //     <Linkify options={linkifyOptions}>{props.children}</Linkify>
    // </div>
    /* @__PURE__ */ A.jsx("div", { className: "whitespace-break-spaces break-words", children: /* @__PURE__ */ A.jsx(
      ZT,
      {
        remarkPlugins: [fA],
        allowedElements: ["p", "a", "strong", "em", "img"],
        unwrapDisallowed: !0,
        components: {
          p: ({ ...t }) => /* @__PURE__ */ A.jsx("p", { ...t, className: "mb-0" }),
          a: ({ ...t }) => {
            const r = (t.href || "").match(
              /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/
            );
            if (r) {
              const i = r[1];
              return /* @__PURE__ */ A.jsx("div", { className: "my-4 aspect-video", children: /* @__PURE__ */ A.jsx(
                "iframe",
                {
                  width: "100%",
                  height: "100%",
                  src: "https://www.youtube.com/embed/" + i,
                  title: "YouTube video player",
                  allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                  referrerPolicy: "strict-origin-when-cross-origin",
                  allowFullScreen: !0
                }
              ) });
            }
            return (
              // eslint-disable-next-line jsx-a11y/anchor-has-content
              /* @__PURE__ */ A.jsx(
                "a",
                {
                  ...t,
                  target: "_blank",
                  rel: "noreferrer noopener"
                }
              )
            );
          }
        },
        children: e.children
      }
    ) })
  );
}
var pA = Object.defineProperty, hA = (e, t, n) => t in e ? pA(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, gu = (e, t, n) => (hA(e, typeof t != "symbol" ? t + "" : t, n), n);
let mA = class {
  constructor() {
    gu(this, "current", this.detect()), gu(this, "handoffState", "pending"), gu(this, "currentId", 0);
  }
  set(t) {
    this.current !== t && (this.handoffState = "pending", this.currentId = 0, this.current = t);
  }
  reset() {
    this.set(this.detect());
  }
  nextId() {
    return ++this.currentId;
  }
  get isServer() {
    return this.current === "server";
  }
  get isClient() {
    return this.current === "client";
  }
  detect() {
    return typeof window > "u" || typeof document > "u" ? "server" : "client";
  }
  handoff() {
    this.handoffState === "pending" && (this.handoffState = "complete");
  }
  get isHandoffComplete() {
    return this.handoffState === "complete";
  }
}, xr = new mA(), Lt = (e, t) => {
  xr.isServer ? O.useEffect(e, t) : O.useLayoutEffect(e, t);
};
function tr(e) {
  let t = O.useRef(e);
  return Lt(() => {
    t.current = e;
  }, [e]), t;
}
let Te = function(e) {
  let t = tr(e);
  return T.useCallback((...n) => t.current(...n), [t]);
};
function gA(e) {
  typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((t) => setTimeout(() => {
    throw t;
  }));
}
function On() {
  let e = [], t = { addEventListener(n, r, i, o) {
    return n.addEventListener(r, i, o), t.add(() => n.removeEventListener(r, i, o));
  }, requestAnimationFrame(...n) {
    let r = requestAnimationFrame(...n);
    return t.add(() => cancelAnimationFrame(r));
  }, nextFrame(...n) {
    return t.requestAnimationFrame(() => t.requestAnimationFrame(...n));
  }, setTimeout(...n) {
    let r = setTimeout(...n);
    return t.add(() => clearTimeout(r));
  }, microTask(...n) {
    let r = { current: !0 };
    return gA(() => {
      r.current && n[0]();
    }), t.add(() => {
      r.current = !1;
    });
  }, style(n, r, i) {
    let o = n.style.getPropertyValue(r);
    return Object.assign(n.style, { [r]: i }), this.add(() => {
      Object.assign(n.style, { [r]: o });
    });
  }, group(n) {
    let r = On();
    return n(r), this.add(() => r.dispose());
  }, add(n) {
    return e.push(n), () => {
      let r = e.indexOf(n);
      if (r >= 0)
        for (let i of e.splice(r, 1))
          i();
    };
  }, dispose() {
    for (let n of e.splice(0))
      n();
  } };
  return t;
}
function us() {
  let [e] = O.useState(On);
  return O.useEffect(() => () => e.dispose(), [e]), e;
}
function yA() {
  let e = typeof document > "u";
  return "useSyncExternalStore" in Cd ? ((t) => t.useSyncExternalStore)(Cd)(() => () => {
  }, () => !1, () => !e) : !1;
}
function fd() {
  let e = yA(), [t, n] = O.useState(xr.isHandoffComplete);
  return t && xr.isHandoffComplete === !1 && n(!1), O.useEffect(() => {
    t !== !0 && n(!0);
  }, [t]), O.useEffect(() => xr.handoff(), []), e ? !1 : t;
}
var fg;
let dd = (fg = T.useId) != null ? fg : function() {
  let e = fd(), [t, n] = T.useState(e ? () => xr.nextId() : null);
  return Lt(() => {
    t === null && n(xr.nextId());
  }, [t]), t != null ? "" + t : void 0;
};
function wt(e, t, ...n) {
  if (e in t) {
    let i = t[e];
    return typeof i == "function" ? i(...n) : i;
  }
  let r = new Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((i) => `"${i}"`).join(", ")}.`);
  throw Error.captureStackTrace && Error.captureStackTrace(r, wt), r;
}
function cs(e) {
  return xr.isServer ? null : e instanceof Node ? e.ownerDocument : e != null && e.hasOwnProperty("current") && e.current instanceof Node ? e.current.ownerDocument : document;
}
let Lc = ["[contentEditable=true]", "[tabindex]", "a[href]", "area[href]", "button:not([disabled])", "iframe", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])"].map((e) => `${e}:not([tabindex='-1'])`).join(",");
var Rc = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e))(Rc || {}), vA = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(vA || {}), wA = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(wA || {});
function uw(e = document.body) {
  return e == null ? [] : Array.from(e.querySelectorAll(Lc)).sort((t, n) => Math.sign((t.tabIndex || Number.MAX_SAFE_INTEGER) - (n.tabIndex || Number.MAX_SAFE_INTEGER)));
}
var pd = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(pd || {});
function hd(e, t = 0) {
  var n;
  return e === ((n = cs(e)) == null ? void 0 : n.body) ? !1 : wt(t, { 0() {
    return e.matches(Lc);
  }, 1() {
    let r = e;
    for (; r !== null; ) {
      if (r.matches(Lc))
        return !0;
      r = r.parentElement;
    }
    return !1;
  } });
}
function cw(e) {
  let t = cs(e);
  On().nextFrame(() => {
    t && !hd(t.activeElement, 0) && xA(e);
  });
}
var bA = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(bA || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
  e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
  e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0));
function xA(e) {
  e == null || e.focus({ preventScroll: !0 });
}
let kA = ["textarea", "input"].join(",");
function EA(e) {
  var t, n;
  return (n = (t = e == null ? void 0 : e.matches) == null ? void 0 : t.call(e, kA)) != null ? n : !1;
}
function fw(e, t = (n) => n) {
  return e.slice().sort((n, r) => {
    let i = t(n), o = t(r);
    if (i === null || o === null)
      return 0;
    let a = i.compareDocumentPosition(o);
    return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
  });
}
function SA(e, t) {
  return CA(uw(), t, { relativeTo: e });
}
function CA(e, t, { sorted: n = !0, relativeTo: r = null, skipElements: i = [] } = {}) {
  let o = Array.isArray(e) ? e.length > 0 ? e[0].ownerDocument : document : e.ownerDocument, a = Array.isArray(e) ? n ? fw(e) : e : uw(e);
  i.length > 0 && a.length > 1 && (a = a.filter((p) => !i.includes(p))), r = r ?? o.activeElement;
  let l = (() => {
    if (t & 5)
      return 1;
    if (t & 10)
      return -1;
    throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
  })(), s = (() => {
    if (t & 1)
      return 0;
    if (t & 2)
      return Math.max(0, a.indexOf(r)) - 1;
    if (t & 4)
      return Math.max(0, a.indexOf(r)) + 1;
    if (t & 8)
      return a.length - 1;
    throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
  })(), u = t & 32 ? { preventScroll: !0 } : {}, f = 0, c = a.length, d;
  do {
    if (f >= c || f + c <= 0)
      return 0;
    let p = s + f;
    if (t & 16)
      p = (p + c) % c;
    else {
      if (p < 0)
        return 3;
      if (p >= c)
        return 1;
    }
    d = a[p], d == null || d.focus(u), f += l;
  } while (d !== o.activeElement);
  return t & 6 && EA(d) && d.select(), 2;
}
function PA() {
  return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function NA() {
  return /Android/gi.test(window.navigator.userAgent);
}
function OA() {
  return PA() || NA();
}
function ka(e, t, n) {
  let r = tr(t);
  O.useEffect(() => {
    function i(o) {
      r.current(o);
    }
    return document.addEventListener(e, i, n), () => document.removeEventListener(e, i, n);
  }, [e, n]);
}
function TA(e, t, n) {
  let r = tr(t);
  O.useEffect(() => {
    function i(o) {
      r.current(o);
    }
    return window.addEventListener(e, i, n), () => window.removeEventListener(e, i, n);
  }, [e, n]);
}
function IA(e, t, n = !0) {
  let r = O.useRef(!1);
  O.useEffect(() => {
    requestAnimationFrame(() => {
      r.current = n;
    });
  }, [n]);
  function i(a, l) {
    if (!r.current || a.defaultPrevented)
      return;
    let s = l(a);
    if (s === null || !s.getRootNode().contains(s) || !s.isConnected)
      return;
    let u = function f(c) {
      return typeof c == "function" ? f(c()) : Array.isArray(c) || c instanceof Set ? c : [c];
    }(e);
    for (let f of u) {
      if (f === null)
        continue;
      let c = f instanceof HTMLElement ? f : f.current;
      if (c != null && c.contains(s) || a.composed && a.composedPath().includes(c))
        return;
    }
    return !hd(s, pd.Loose) && s.tabIndex !== -1 && a.preventDefault(), t(a, s);
  }
  let o = O.useRef(null);
  ka("pointerdown", (a) => {
    var l, s;
    r.current && (o.current = ((s = (l = a.composedPath) == null ? void 0 : l.call(a)) == null ? void 0 : s[0]) || a.target);
  }, !0), ka("mousedown", (a) => {
    var l, s;
    r.current && (o.current = ((s = (l = a.composedPath) == null ? void 0 : l.call(a)) == null ? void 0 : s[0]) || a.target);
  }, !0), ka("click", (a) => {
    OA() || o.current && (i(a, () => o.current), o.current = null);
  }, !0), ka("touchend", (a) => i(a, () => a.target instanceof HTMLElement ? a.target : null), !0), TA("blur", (a) => i(a, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null), !0);
}
function AA(...e) {
  return O.useMemo(() => cs(...e), [...e]);
}
function dg(e) {
  var t;
  if (e.type)
    return e.type;
  let n = (t = e.as) != null ? t : "button";
  if (typeof n == "string" && n.toLowerCase() === "button")
    return "button";
}
function LA(e, t) {
  let [n, r] = O.useState(() => dg(e));
  return Lt(() => {
    r(dg(e));
  }, [e.type, e.as]), Lt(() => {
    n || t.current && t.current instanceof HTMLButtonElement && !t.current.hasAttribute("type") && r("button");
  }, [n, t]), n;
}
let RA = Symbol();
function Pi(...e) {
  let t = O.useRef(e);
  O.useEffect(() => {
    t.current = e;
  }, [e]);
  let n = Te((r) => {
    for (let i of t.current)
      i != null && (typeof i == "function" ? i(r) : i.current = r);
  });
  return e.every((r) => r == null || (r == null ? void 0 : r[RA])) ? void 0 : n;
}
function pg(e) {
  return [e.screenX, e.screenY];
}
function DA() {
  let e = O.useRef([-1, -1]);
  return { wasMoved(t) {
    let n = pg(t);
    return e.current[0] === n[0] && e.current[1] === n[1] ? !1 : (e.current = n, !0);
  }, update(t) {
    e.current = pg(t);
  } };
}
function _A({ container: e, accept: t, walk: n, enabled: r = !0 }) {
  let i = O.useRef(t), o = O.useRef(n);
  O.useEffect(() => {
    i.current = t, o.current = n;
  }, [t, n]), Lt(() => {
    if (!e || !r)
      return;
    let a = cs(e);
    if (!a)
      return;
    let l = i.current, s = o.current, u = Object.assign((c) => l(c), { acceptNode: l }), f = a.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, u, !1);
    for (; f.nextNode(); )
      s(f.currentNode);
  }, [e, r, i, o]);
}
function Il(...e) {
  return Array.from(new Set(e.flatMap((t) => typeof t == "string" ? t.split(" ") : []))).filter(Boolean).join(" ");
}
var Al = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(Al || {}), qn = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(qn || {});
function Ni({ ourProps: e, theirProps: t, slot: n, defaultTag: r, features: i, visible: o = !0, name: a, mergeRefs: l }) {
  l = l ?? MA;
  let s = dw(t, e);
  if (o)
    return Ea(s, n, r, a, l);
  let u = i ?? 0;
  if (u & 2) {
    let { static: f = !1, ...c } = s;
    if (f)
      return Ea(c, n, r, a, l);
  }
  if (u & 1) {
    let { unmount: f = !0, ...c } = s;
    return wt(f ? 0 : 1, { 0() {
      return null;
    }, 1() {
      return Ea({ ...c, hidden: !0, style: { display: "none" } }, n, r, a, l);
    } });
  }
  return Ea(s, n, r, a, l);
}
function Ea(e, t = {}, n, r, i) {
  let { as: o = n, children: a, refName: l = "ref", ...s } = yu(e, ["unmount", "static"]), u = e.ref !== void 0 ? { [l]: e.ref } : {}, f = typeof a == "function" ? a(t) : a;
  "className" in s && s.className && typeof s.className == "function" && (s.className = s.className(t));
  let c = {};
  if (t) {
    let d = !1, p = [];
    for (let [m, v] of Object.entries(t))
      typeof v == "boolean" && (d = !0), v === !0 && p.push(m);
    d && (c["data-headlessui-state"] = p.join(" "));
  }
  if (o === O.Fragment && Object.keys(hg(s)).length > 0) {
    if (!O.isValidElement(f) || Array.isArray(f) && f.length > 1)
      throw new Error(['Passing props on "Fragment"!', "", `The current component <${r} /> is rendering a "Fragment".`, "However we need to passthrough the following props:", Object.keys(s).map((v) => `  - ${v}`).join(`
`), "", "You can apply a few solutions:", ['Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".', "Render a single element as the child so that we can forward the props onto that element."].map((v) => `  - ${v}`).join(`
`)].join(`
`));
    let d = f.props, p = typeof (d == null ? void 0 : d.className) == "function" ? (...v) => Il(d == null ? void 0 : d.className(...v), s.className) : Il(d == null ? void 0 : d.className, s.className), m = p ? { className: p } : {};
    return O.cloneElement(f, Object.assign({}, dw(f.props, hg(yu(s, ["ref"]))), c, u, { ref: i(f.ref, u.ref) }, m));
  }
  return O.createElement(o, Object.assign({}, yu(s, ["ref"]), o !== O.Fragment && u, o !== O.Fragment && c), f);
}
function MA(...e) {
  return e.every((t) => t == null) ? void 0 : (t) => {
    for (let n of e)
      n != null && (typeof n == "function" ? n(t) : n.current = t);
  };
}
function dw(...e) {
  if (e.length === 0)
    return {};
  if (e.length === 1)
    return e[0];
  let t = {}, n = {};
  for (let r of e)
    for (let i in r)
      i.startsWith("on") && typeof r[i] == "function" ? (n[i] != null || (n[i] = []), n[i].push(r[i])) : t[i] = r[i];
  if (t.disabled || t["aria-disabled"])
    return Object.assign(t, Object.fromEntries(Object.keys(n).map((r) => [r, void 0])));
  for (let r in n)
    Object.assign(t, { [r](i, ...o) {
      let a = n[r];
      for (let l of a) {
        if ((i instanceof Event || (i == null ? void 0 : i.nativeEvent) instanceof Event) && i.defaultPrevented)
          return;
        l(i, ...o);
      }
    } });
  return t;
}
function Lr(e) {
  var t;
  return Object.assign(O.forwardRef(e), { displayName: (t = e.displayName) != null ? t : e.name });
}
function hg(e) {
  let t = Object.assign({}, e);
  for (let n in t)
    t[n] === void 0 && delete t[n];
  return t;
}
function yu(e, t = []) {
  let n = Object.assign({}, e);
  for (let r of t)
    r in n && delete n[r];
  return n;
}
let md = O.createContext(null);
md.displayName = "OpenClosedContext";
var yt = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(yt || {});
function gd() {
  return O.useContext(md);
}
function pw({ value: e, children: t }) {
  return T.createElement(md.Provider, { value: e }, t);
}
function FA(e) {
  let t = e.parentElement, n = null;
  for (; t && !(t instanceof HTMLFieldSetElement); )
    t instanceof HTMLLegendElement && (n = t), t = t.parentElement;
  let r = (t == null ? void 0 : t.getAttribute("disabled")) === "";
  return r && zA(n) ? !1 : r;
}
function zA(e) {
  if (!e)
    return !1;
  let t = e.previousElementSibling;
  for (; t !== null; ) {
    if (t instanceof HTMLLegendElement)
      return !1;
    t = t.previousElementSibling;
  }
  return !0;
}
function jA(e) {
  throw new Error("Unexpected object: " + e);
}
var qt = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))(qt || {});
function $A(e, t) {
  let n = t.resolveItems();
  if (n.length <= 0)
    return null;
  let r = t.resolveActiveIndex(), i = r ?? -1;
  switch (e.focus) {
    case 0: {
      for (let o = 0; o < n.length; ++o)
        if (!t.resolveDisabled(n[o], o, n))
          return o;
      return r;
    }
    case 1: {
      for (let o = i - 1; o >= 0; --o)
        if (!t.resolveDisabled(n[o], o, n))
          return o;
      return r;
    }
    case 2: {
      for (let o = i + 1; o < n.length; ++o)
        if (!t.resolveDisabled(n[o], o, n))
          return o;
      return r;
    }
    case 3: {
      for (let o = n.length - 1; o >= 0; --o)
        if (!t.resolveDisabled(n[o], o, n))
          return o;
      return r;
    }
    case 4: {
      for (let o = 0; o < n.length; ++o)
        if (t.resolveId(n[o], o, n) === e.id)
          return o;
      return r;
    }
    case 5:
      return null;
    default:
      jA(e);
  }
}
var Ue = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(Ue || {});
function yd() {
  let e = O.useRef(!1);
  return Lt(() => (e.current = !0, () => {
    e.current = !1;
  }), []), e;
}
let mg = /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g;
function gg(e) {
  var t, n;
  let r = (t = e.innerText) != null ? t : "", i = e.cloneNode(!0);
  if (!(i instanceof HTMLElement))
    return r;
  let o = !1;
  for (let l of i.querySelectorAll('[hidden],[aria-hidden],[role="img"]'))
    l.remove(), o = !0;
  let a = o ? (n = i.innerText) != null ? n : "" : r;
  return mg.test(a) && (a = a.replace(mg, "")), a;
}
function UA(e) {
  let t = e.getAttribute("aria-label");
  if (typeof t == "string")
    return t.trim();
  let n = e.getAttribute("aria-labelledby");
  if (n) {
    let r = n.split(" ").map((i) => {
      let o = document.getElementById(i);
      if (o) {
        let a = o.getAttribute("aria-label");
        return typeof a == "string" ? a.trim() : gg(o).trim();
      }
      return null;
    }).filter(Boolean);
    if (r.length > 0)
      return r.join(", ");
  }
  return gg(e).trim();
}
function BA(e) {
  let t = O.useRef(""), n = O.useRef("");
  return Te(() => {
    let r = e.current;
    if (!r)
      return "";
    let i = r.innerText;
    if (t.current === i)
      return n.current;
    let o = UA(r).trim().toLowerCase();
    return t.current = i, n.current = o, o;
  });
}
var VA = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(VA || {}), HA = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Other = 1] = "Other", e))(HA || {}), WA = ((e) => (e[e.OpenMenu = 0] = "OpenMenu", e[e.CloseMenu = 1] = "CloseMenu", e[e.GoToItem = 2] = "GoToItem", e[e.Search = 3] = "Search", e[e.ClearSearch = 4] = "ClearSearch", e[e.RegisterItem = 5] = "RegisterItem", e[e.UnregisterItem = 6] = "UnregisterItem", e))(WA || {});
function vu(e, t = (n) => n) {
  let n = e.activeItemIndex !== null ? e.items[e.activeItemIndex] : null, r = fw(t(e.items.slice()), (o) => o.dataRef.current.domRef.current), i = n ? r.indexOf(n) : null;
  return i === -1 && (i = null), { items: r, activeItemIndex: i };
}
let qA = { 1(e) {
  return e.menuState === 1 ? e : { ...e, activeItemIndex: null, menuState: 1 };
}, 0(e) {
  return e.menuState === 0 ? e : { ...e, __demoMode: !1, menuState: 0 };
}, 2: (e, t) => {
  var n;
  let r = vu(e), i = $A(t, { resolveItems: () => r.items, resolveActiveIndex: () => r.activeItemIndex, resolveId: (o) => o.id, resolveDisabled: (o) => o.dataRef.current.disabled });
  return { ...e, ...r, searchQuery: "", activeItemIndex: i, activationTrigger: (n = t.trigger) != null ? n : 1 };
}, 3: (e, t) => {
  let n = e.searchQuery !== "" ? 0 : 1, r = e.searchQuery + t.value.toLowerCase(), i = (e.activeItemIndex !== null ? e.items.slice(e.activeItemIndex + n).concat(e.items.slice(0, e.activeItemIndex + n)) : e.items).find((a) => {
    var l;
    return ((l = a.dataRef.current.textValue) == null ? void 0 : l.startsWith(r)) && !a.dataRef.current.disabled;
  }), o = i ? e.items.indexOf(i) : -1;
  return o === -1 || o === e.activeItemIndex ? { ...e, searchQuery: r } : { ...e, searchQuery: r, activeItemIndex: o, activationTrigger: 1 };
}, 4(e) {
  return e.searchQuery === "" ? e : { ...e, searchQuery: "", searchActiveItemIndex: null };
}, 5: (e, t) => {
  let n = vu(e, (r) => [...r, { id: t.id, dataRef: t.dataRef }]);
  return { ...e, ...n };
}, 6: (e, t) => {
  let n = vu(e, (r) => {
    let i = r.findIndex((o) => o.id === t.id);
    return i !== -1 && r.splice(i, 1), r;
  });
  return { ...e, ...n, activationTrigger: 1 };
} }, vd = O.createContext(null);
vd.displayName = "MenuContext";
function fs(e) {
  let t = O.useContext(vd);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <Menu /> component.`);
    throw Error.captureStackTrace && Error.captureStackTrace(n, fs), n;
  }
  return t;
}
function GA(e, t) {
  return wt(t.type, qA, e, t);
}
let YA = O.Fragment;
function KA(e, t) {
  let { __demoMode: n = !1, ...r } = e, i = O.useReducer(GA, { __demoMode: n, menuState: n ? 0 : 1, buttonRef: O.createRef(), itemsRef: O.createRef(), items: [], searchQuery: "", activeItemIndex: null, activationTrigger: 1 }), [{ menuState: o, itemsRef: a, buttonRef: l }, s] = i, u = Pi(t);
  IA([l, a], (p, m) => {
    var v;
    s({ type: 1 }), hd(m, pd.Loose) || (p.preventDefault(), (v = l.current) == null || v.focus());
  }, o === 0);
  let f = Te(() => {
    s({ type: 1 });
  }), c = O.useMemo(() => ({ open: o === 0, close: f }), [o, f]), d = { ref: u };
  return T.createElement(vd.Provider, { value: i }, T.createElement(pw, { value: wt(o, { 0: yt.Open, 1: yt.Closed }) }, Ni({ ourProps: d, theirProps: r, slot: c, defaultTag: YA, name: "Menu" })));
}
let QA = "button";
function XA(e, t) {
  var n;
  let r = dd(), { id: i = `headlessui-menu-button-${r}`, ...o } = e, [a, l] = fs("Menu.Button"), s = Pi(a.buttonRef, t), u = us(), f = Te((v) => {
    switch (v.key) {
      case Ue.Space:
      case Ue.Enter:
      case Ue.ArrowDown:
        v.preventDefault(), v.stopPropagation(), l({ type: 0 }), u.nextFrame(() => l({ type: 2, focus: qt.First }));
        break;
      case Ue.ArrowUp:
        v.preventDefault(), v.stopPropagation(), l({ type: 0 }), u.nextFrame(() => l({ type: 2, focus: qt.Last }));
        break;
    }
  }), c = Te((v) => {
    switch (v.key) {
      case Ue.Space:
        v.preventDefault();
        break;
    }
  }), d = Te((v) => {
    if (FA(v.currentTarget))
      return v.preventDefault();
    e.disabled || (a.menuState === 0 ? (l({ type: 1 }), u.nextFrame(() => {
      var E;
      return (E = a.buttonRef.current) == null ? void 0 : E.focus({ preventScroll: !0 });
    })) : (v.preventDefault(), l({ type: 0 })));
  }), p = O.useMemo(() => ({ open: a.menuState === 0 }), [a]), m = { ref: s, id: i, type: LA(e, a.buttonRef), "aria-haspopup": "menu", "aria-controls": (n = a.itemsRef.current) == null ? void 0 : n.id, "aria-expanded": a.menuState === 0, onKeyDown: f, onKeyUp: c, onClick: d };
  return Ni({ ourProps: m, theirProps: o, slot: p, defaultTag: QA, name: "Menu.Button" });
}
let ZA = "div", JA = Al.RenderStrategy | Al.Static;
function eL(e, t) {
  var n, r;
  let i = dd(), { id: o = `headlessui-menu-items-${i}`, ...a } = e, [l, s] = fs("Menu.Items"), u = Pi(l.itemsRef, t), f = AA(l.itemsRef), c = us(), d = gd(), p = d !== null ? (d & yt.Open) === yt.Open : l.menuState === 0;
  O.useEffect(() => {
    let h = l.itemsRef.current;
    h && l.menuState === 0 && h !== (f == null ? void 0 : f.activeElement) && h.focus({ preventScroll: !0 });
  }, [l.menuState, l.itemsRef, f]), _A({ container: l.itemsRef.current, enabled: l.menuState === 0, accept(h) {
    return h.getAttribute("role") === "menuitem" ? NodeFilter.FILTER_REJECT : h.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
  }, walk(h) {
    h.setAttribute("role", "none");
  } });
  let m = Te((h) => {
    var g, x;
    switch (c.dispose(), h.key) {
      case Ue.Space:
        if (l.searchQuery !== "")
          return h.preventDefault(), h.stopPropagation(), s({ type: 3, value: h.key });
      case Ue.Enter:
        if (h.preventDefault(), h.stopPropagation(), s({ type: 1 }), l.activeItemIndex !== null) {
          let { dataRef: N } = l.items[l.activeItemIndex];
          (x = (g = N.current) == null ? void 0 : g.domRef.current) == null || x.click();
        }
        cw(l.buttonRef.current);
        break;
      case Ue.ArrowDown:
        return h.preventDefault(), h.stopPropagation(), s({ type: 2, focus: qt.Next });
      case Ue.ArrowUp:
        return h.preventDefault(), h.stopPropagation(), s({ type: 2, focus: qt.Previous });
      case Ue.Home:
      case Ue.PageUp:
        return h.preventDefault(), h.stopPropagation(), s({ type: 2, focus: qt.First });
      case Ue.End:
      case Ue.PageDown:
        return h.preventDefault(), h.stopPropagation(), s({ type: 2, focus: qt.Last });
      case Ue.Escape:
        h.preventDefault(), h.stopPropagation(), s({ type: 1 }), On().nextFrame(() => {
          var N;
          return (N = l.buttonRef.current) == null ? void 0 : N.focus({ preventScroll: !0 });
        });
        break;
      case Ue.Tab:
        h.preventDefault(), h.stopPropagation(), s({ type: 1 }), On().nextFrame(() => {
          SA(l.buttonRef.current, h.shiftKey ? Rc.Previous : Rc.Next);
        });
        break;
      default:
        h.key.length === 1 && (s({ type: 3, value: h.key }), c.setTimeout(() => s({ type: 4 }), 350));
        break;
    }
  }), v = Te((h) => {
    switch (h.key) {
      case Ue.Space:
        h.preventDefault();
        break;
    }
  }), E = O.useMemo(() => ({ open: l.menuState === 0 }), [l]), y = { "aria-activedescendant": l.activeItemIndex === null || (n = l.items[l.activeItemIndex]) == null ? void 0 : n.id, "aria-labelledby": (r = l.buttonRef.current) == null ? void 0 : r.id, id: o, onKeyDown: m, onKeyUp: v, role: "menu", tabIndex: 0, ref: u };
  return Ni({ ourProps: y, theirProps: a, slot: E, defaultTag: ZA, features: JA, visible: p, name: "Menu.Items" });
}
let tL = O.Fragment;
function nL(e, t) {
  let n = dd(), { id: r = `headlessui-menu-item-${n}`, disabled: i = !1, ...o } = e, [a, l] = fs("Menu.Item"), s = a.activeItemIndex !== null ? a.items[a.activeItemIndex].id === r : !1, u = O.useRef(null), f = Pi(t, u);
  Lt(() => {
    if (a.__demoMode || a.menuState !== 0 || !s || a.activationTrigger === 0)
      return;
    let N = On();
    return N.requestAnimationFrame(() => {
      var k, R;
      (R = (k = u.current) == null ? void 0 : k.scrollIntoView) == null || R.call(k, { block: "nearest" });
    }), N.dispose;
  }, [a.__demoMode, u, s, a.menuState, a.activationTrigger, a.activeItemIndex]);
  let c = BA(u), d = O.useRef({ disabled: i, domRef: u, get textValue() {
    return c();
  } });
  Lt(() => {
    d.current.disabled = i;
  }, [d, i]), Lt(() => (l({ type: 5, id: r, dataRef: d }), () => l({ type: 6, id: r })), [d, r]);
  let p = Te(() => {
    l({ type: 1 });
  }), m = Te((N) => {
    if (i)
      return N.preventDefault();
    l({ type: 1 }), cw(a.buttonRef.current);
  }), v = Te(() => {
    if (i)
      return l({ type: 2, focus: qt.Nothing });
    l({ type: 2, focus: qt.Specific, id: r });
  }), E = DA(), y = Te((N) => E.update(N)), h = Te((N) => {
    E.wasMoved(N) && (i || s || l({ type: 2, focus: qt.Specific, id: r, trigger: 0 }));
  }), g = Te((N) => {
    E.wasMoved(N) && (i || s && l({ type: 2, focus: qt.Nothing }));
  }), x = O.useMemo(() => ({ active: s, disabled: i, close: p }), [s, i, p]);
  return Ni({ ourProps: { id: r, ref: f, role: "menuitem", tabIndex: i === !0 ? void 0 : -1, "aria-disabled": i === !0 ? !0 : void 0, disabled: void 0, onClick: m, onFocus: v, onPointerEnter: y, onMouseEnter: y, onPointerMove: h, onMouseMove: h, onPointerLeave: g, onMouseLeave: g }, theirProps: o, slot: x, defaultTag: tL, name: "Menu.Item" });
}
let rL = Lr(KA), iL = Lr(XA), oL = Lr(eL), aL = Lr(nL), Sa = Object.assign(rL, { Button: iL, Items: oL, Item: aL });
function lL(e = 0) {
  let [t, n] = O.useState(e), r = yd(), i = O.useCallback((s) => {
    r.current && n((u) => u | s);
  }, [t, r]), o = O.useCallback((s) => !!(t & s), [t]), a = O.useCallback((s) => {
    r.current && n((u) => u & ~s);
  }, [n, r]), l = O.useCallback((s) => {
    r.current && n((u) => u ^ s);
  }, [n]);
  return { flags: t, addFlag: i, hasFlag: o, removeFlag: a, toggleFlag: l };
}
function sL(e) {
  let t = { called: !1 };
  return (...n) => {
    if (!t.called)
      return t.called = !0, e(...n);
  };
}
function wu(e, ...t) {
  e && t.length > 0 && e.classList.add(...t);
}
function bu(e, ...t) {
  e && t.length > 0 && e.classList.remove(...t);
}
function uL(e, t) {
  let n = On();
  if (!e)
    return n.dispose;
  let { transitionDuration: r, transitionDelay: i } = getComputedStyle(e), [o, a] = [r, i].map((s) => {
    let [u = 0] = s.split(",").filter(Boolean).map((f) => f.includes("ms") ? parseFloat(f) : parseFloat(f) * 1e3).sort((f, c) => c - f);
    return u;
  }), l = o + a;
  if (l !== 0) {
    n.group((u) => {
      u.setTimeout(() => {
        t(), u.dispose();
      }, l), u.addEventListener(e, "transitionrun", (f) => {
        f.target === f.currentTarget && u.dispose();
      });
    });
    let s = n.addEventListener(e, "transitionend", (u) => {
      u.target === u.currentTarget && (t(), s());
    });
  } else
    t();
  return n.add(() => t()), n.dispose;
}
function cL(e, t, n, r) {
  let i = n ? "enter" : "leave", o = On(), a = r !== void 0 ? sL(r) : () => {
  };
  i === "enter" && (e.removeAttribute("hidden"), e.style.display = "");
  let l = wt(i, { enter: () => t.enter, leave: () => t.leave }), s = wt(i, { enter: () => t.enterTo, leave: () => t.leaveTo }), u = wt(i, { enter: () => t.enterFrom, leave: () => t.leaveFrom });
  return bu(e, ...t.base, ...t.enter, ...t.enterTo, ...t.enterFrom, ...t.leave, ...t.leaveFrom, ...t.leaveTo, ...t.entered), wu(e, ...t.base, ...l, ...u), o.nextFrame(() => {
    bu(e, ...t.base, ...l, ...u), wu(e, ...t.base, ...l, ...s), uL(e, () => (bu(e, ...t.base, ...l), wu(e, ...t.base, ...t.entered), a()));
  }), o.dispose;
}
function fL({ immediate: e, container: t, direction: n, classes: r, onStart: i, onStop: o }) {
  let a = yd(), l = us(), s = tr(n);
  Lt(() => {
    e && (s.current = "enter");
  }, [e]), Lt(() => {
    let u = On();
    l.add(u.dispose);
    let f = t.current;
    if (f && s.current !== "idle" && a.current)
      return u.dispose(), i.current(s.current), u.add(cL(f, r.current, s.current === "enter", () => {
        u.dispose(), o.current(s.current);
      })), u.dispose;
  }, [n]);
}
function Mn(e = "") {
  return e.split(/\s+/).filter((t) => t.length > 1);
}
let ds = O.createContext(null);
ds.displayName = "TransitionContext";
var dL = ((e) => (e.Visible = "visible", e.Hidden = "hidden", e))(dL || {});
function pL() {
  let e = O.useContext(ds);
  if (e === null)
    throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
  return e;
}
function hL() {
  let e = O.useContext(ps);
  if (e === null)
    throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
  return e;
}
let ps = O.createContext(null);
ps.displayName = "NestingContext";
function hs(e) {
  return "children" in e ? hs(e.children) : e.current.filter(({ el: t }) => t.current !== null).filter(({ state: t }) => t === "visible").length > 0;
}
function hw(e, t) {
  let n = tr(e), r = O.useRef([]), i = yd(), o = us(), a = Te((p, m = qn.Hidden) => {
    let v = r.current.findIndex(({ el: E }) => E === p);
    v !== -1 && (wt(m, { [qn.Unmount]() {
      r.current.splice(v, 1);
    }, [qn.Hidden]() {
      r.current[v].state = "hidden";
    } }), o.microTask(() => {
      var E;
      !hs(r) && i.current && ((E = n.current) == null || E.call(n));
    }));
  }), l = Te((p) => {
    let m = r.current.find(({ el: v }) => v === p);
    return m ? m.state !== "visible" && (m.state = "visible") : r.current.push({ el: p, state: "visible" }), () => a(p, qn.Unmount);
  }), s = O.useRef([]), u = O.useRef(Promise.resolve()), f = O.useRef({ enter: [], leave: [], idle: [] }), c = Te((p, m, v) => {
    s.current.splice(0), t && (t.chains.current[m] = t.chains.current[m].filter(([E]) => E !== p)), t == null || t.chains.current[m].push([p, new Promise((E) => {
      s.current.push(E);
    })]), t == null || t.chains.current[m].push([p, new Promise((E) => {
      Promise.all(f.current[m].map(([y, h]) => h)).then(() => E());
    })]), m === "enter" ? u.current = u.current.then(() => t == null ? void 0 : t.wait.current).then(() => v(m)) : v(m);
  }), d = Te((p, m, v) => {
    Promise.all(f.current[m].splice(0).map(([E, y]) => y)).then(() => {
      var E;
      (E = s.current.shift()) == null || E();
    }).then(() => v(m));
  });
  return O.useMemo(() => ({ children: r, register: l, unregister: a, onStart: c, onStop: d, wait: u, chains: f }), [l, a, r, c, d, f, u]);
}
function mL() {
}
let gL = ["beforeEnter", "afterEnter", "beforeLeave", "afterLeave"];
function yg(e) {
  var t;
  let n = {};
  for (let r of gL)
    n[r] = (t = e[r]) != null ? t : mL;
  return n;
}
function yL(e) {
  let t = O.useRef(yg(e));
  return O.useEffect(() => {
    t.current = yg(e);
  }, [e]), t;
}
let vL = "div", mw = Al.RenderStrategy;
function wL(e, t) {
  var n, r;
  let { beforeEnter: i, afterEnter: o, beforeLeave: a, afterLeave: l, enter: s, enterFrom: u, enterTo: f, entered: c, leave: d, leaveFrom: p, leaveTo: m, ...v } = e, E = O.useRef(null), y = Pi(E, t), h = (n = v.unmount) == null || n ? qn.Unmount : qn.Hidden, { show: g, appear: x, initial: N } = pL(), [k, R] = O.useState(g ? "visible" : "hidden"), j = hL(), { register: G, unregister: P } = j;
  O.useEffect(() => G(E), [G, E]), O.useEffect(() => {
    if (h === qn.Hidden && E.current) {
      if (g && k !== "visible") {
        R("visible");
        return;
      }
      return wt(k, { hidden: () => P(E), visible: () => G(E) });
    }
  }, [k, E, G, P, g, h]);
  let H = tr({ base: Mn(v.className), enter: Mn(s), enterFrom: Mn(u), enterTo: Mn(f), entered: Mn(c), leave: Mn(d), leaveFrom: Mn(p), leaveTo: Mn(m) }), F = yL({ beforeEnter: i, afterEnter: o, beforeLeave: a, afterLeave: l }), q = fd();
  O.useEffect(() => {
    if (q && k === "visible" && E.current === null)
      throw new Error("Did you forget to passthrough the `ref` to the actual DOM node?");
  }, [E, k, q]);
  let Z = N && !x, C = x && g && N, D = !q || Z ? "idle" : g ? "enter" : "leave", U = lL(0), _ = Te((se) => wt(se, { enter: () => {
    U.addFlag(yt.Opening), F.current.beforeEnter();
  }, leave: () => {
    U.addFlag(yt.Closing), F.current.beforeLeave();
  }, idle: () => {
  } })), W = Te((se) => wt(se, { enter: () => {
    U.removeFlag(yt.Opening), F.current.afterEnter();
  }, leave: () => {
    U.removeFlag(yt.Closing), F.current.afterLeave();
  }, idle: () => {
  } })), w = hw(() => {
    R("hidden"), P(E);
  }, j), ne = O.useRef(!1);
  fL({ immediate: C, container: E, classes: H, direction: D, onStart: tr((se) => {
    ne.current = !0, w.onStart(E, se, _);
  }), onStop: tr((se) => {
    ne.current = !1, w.onStop(E, se, W), se === "leave" && !hs(w) && (R("hidden"), P(E));
  }) });
  let oe = v, b = { ref: y };
  return C ? oe = { ...oe, className: Il(v.className, ...H.current.enter, ...H.current.enterFrom) } : ne.current && (oe.className = Il(v.className, (r = E.current) == null ? void 0 : r.className), oe.className === "" && delete oe.className), T.createElement(ps.Provider, { value: w }, T.createElement(pw, { value: wt(k, { visible: yt.Open, hidden: yt.Closed }) | U.flags }, Ni({ ourProps: b, theirProps: oe, defaultTag: vL, features: mw, visible: k === "visible", name: "Transition.Child" })));
}
function bL(e, t) {
  let { show: n, appear: r = !1, unmount: i = !0, ...o } = e, a = O.useRef(null), l = Pi(a, t);
  fd();
  let s = gd();
  if (n === void 0 && s !== null && (n = (s & yt.Open) === yt.Open), ![!0, !1].includes(n))
    throw new Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");
  let [u, f] = O.useState(n ? "visible" : "hidden"), c = hw(() => {
    f("hidden");
  }), [d, p] = O.useState(!0), m = O.useRef([n]);
  Lt(() => {
    d !== !1 && m.current[m.current.length - 1] !== n && (m.current.push(n), p(!1));
  }, [m, n]);
  let v = O.useMemo(() => ({ show: n, appear: r, initial: d }), [n, r, d]);
  O.useEffect(() => {
    if (n)
      f("visible");
    else if (!hs(c))
      f("hidden");
    else {
      let g = a.current;
      if (!g)
        return;
      let x = g.getBoundingClientRect();
      x.x === 0 && x.y === 0 && x.width === 0 && x.height === 0 && f("hidden");
    }
  }, [n, c]);
  let E = { unmount: i }, y = Te(() => {
    var g;
    d && p(!1), (g = e.beforeEnter) == null || g.call(e);
  }), h = Te(() => {
    var g;
    d && p(!1), (g = e.beforeLeave) == null || g.call(e);
  });
  return T.createElement(ps.Provider, { value: c }, T.createElement(ds.Provider, { value: v }, Ni({ ourProps: { ...E, as: O.Fragment, children: T.createElement(gw, { ref: l, ...E, ...o, beforeEnter: y, beforeLeave: h }) }, theirProps: {}, defaultTag: O.Fragment, features: mw, visible: u === "visible", name: "Transition" })));
}
function xL(e, t) {
  let n = O.useContext(ds) !== null, r = gd() !== null;
  return T.createElement(T.Fragment, null, !n && r ? T.createElement(Dc, { ref: t, ...e }) : T.createElement(gw, { ref: t, ...e }));
}
let Dc = Lr(bL), gw = Lr(wL), kL = Lr(xL), EL = Object.assign(Dc, { Child: kL, Root: Dc });
const SL = (e, t) => e.length === 0 ? !0 : e.some(
  (n) => n.every((r) => t.includes(r))
), CL = (e) => {
  const { sessionUser: t } = $o(), [n, r] = O.useState(!1);
  return O.useEffect(() => {
    r(
      SL(
        e.roles,
        t != null && t.roles ? t.roles : []
      )
    );
  }, [t]), n ? /* @__PURE__ */ A.jsx(A.Fragment, { children: e.children }) : null;
};
var qi = /* @__PURE__ */ ((e) => (e.ROLE_APPLICATION_ADMIN = "ROLE_APPLICATION_ADMIN", e.ROLE_USER = "ROLE_USER", e.ROLE_USER_MEMBER = "ROLE_USER_MEMBER", e.ROLE_USER_MEMBER_NEW = "ROLE_USER_MEMBER_NEW", e.ROLE_TEAM_ALL = "ROLE_TEAM_ALL", e.ROLE_TEAM_CREATE = "ROLE_TEAM_CREATE", e.ROLE_DEPARTMENT_ADMIN = "ROLE_DEPARTMENT_ADMIN", e.ROLE_USER_WEB_RELATION = "ROLE_USER_WEB_RELATION", e.ROLE_USER_SUBSCRIBER = "ROLE_USER_SUBSCRIBER", e.ROLE_USER_BOARD_MEMBER = "ROLE_USER_BOARD_MEMBER", e))(qi || {});
function PL(e) {
  const { t } = Ho(["common", "error", "post"]), [n, r] = O.useState(
    e.comment
  );
  O.useEffect(() => {
    r(e.comment);
  }, [e.comment]);
  const i = async () => {
    var o;
    if (!(!n || !n.uuid))
      try {
        await So.apiExternalCommentsUuidPut(
          n.uuid,
          {
            body: n.body,
            user: ((o = n.user) == null ? void 0 : o["@id"]) || null,
            hidden: !n.hidden,
            neosNodeIdentifier: n.neosNodeIdentifier
          }
        ), e.onCallback && e.onCallback();
      } catch (a) {
        console.log(a);
      }
  };
  return /* @__PURE__ */ A.jsx(
    CL,
    {
      roles: [
        [qi.ROLE_USER, qi.ROLE_DEPARTMENT_ADMIN],
        [qi.ROLE_USER, qi.ROLE_APPLICATION_ADMIN]
      ],
      children: /* @__PURE__ */ A.jsxs(Sa, { as: "div", className: "relative", children: [
        /* @__PURE__ */ A.jsx(Sa.Button, { children: /* @__PURE__ */ A.jsx("span", { className: "font-medium box-border inline-flex size-8 items-center justify-center rounded bg-black/0 p-0 text-center align-middle text-[20px] leading-8 antialiased transition-all duration-200 ease-linear hover:bg-black/10", children: /* @__PURE__ */ A.jsx(j1, { size: 22, weight: "light" }) }) }),
        /* @__PURE__ */ A.jsx(
          EL,
          {
            as: O.Fragment,
            enter: "transition ease-out duration-200",
            enterFrom: "transform opacity-0 scale-95",
            enterTo: "transform opacity-100 scale-100",
            leave: "transition ease-in duration-75",
            leaveFrom: "transform opacity-100 scale-100",
            leaveTo: "transform opacity-0 scale-95",
            children: /* @__PURE__ */ A.jsx(Sa.Items, { className: " absolute right-0 z-10 mt-2 max-w-52 origin-top-right divide-y divide-gray-100 rounded-lg border border-blue-50 bg-white px-2 shadow-sm focus:outline-none", children: /* @__PURE__ */ A.jsx("div", { children: /* @__PURE__ */ A.jsx(Sa.Item, { children: /* @__PURE__ */ A.jsx(
              "button",
              {
                className: "block whitespace-nowrap py-2 text-md text-blue-900 no-underline hover:text-orange-600",
                onClick: () => i(),
                children: e.comment.hidden ? t("reaction-visible", {
                  ns: "post"
                }) : t("reaction-hide", {
                  ns: "post"
                })
              }
            ) }) }) })
          }
        )
      ] })
    }
  );
}
function yw(e) {
  var m, v, E, y;
  const { t } = Ho([
    "common",
    "error",
    "post",
    "externalcomments"
  ]), { sessionUser: n } = $o(), [r, i] = O.useState(
    e.comment
  ), [o, a] = O.useState(!1), {
    control: l,
    handleSubmit: s,
    reset: u,
    formState: { errors: f, isSubmitting: c }
  } = C1({
    mode: "onTouched"
  }), d = async (h) => {
    if (h)
      try {
        const g = await So.apiExternalCommentsUuidGet(h);
        g && i(g);
      } catch (g) {
        console.log(g);
      }
  }, p = async (h) => {
    if (!c && r)
      try {
        const g = {
          parent: r == null ? void 0 : r["@id"],
          body: h.body,
          user: n == null ? void 0 : n["@id"],
          neosNodeIdentifier: r == null ? void 0 : r.neosNodeIdentifier
        };
        await So.apiExternalCommentsPost(
          g
        ) && (d(r.uuid), u(), a(!1));
      } catch (g) {
        console.log(g);
      }
  };
  return r ? /* @__PURE__ */ A.jsxs(
    gl,
    {
      className: ` ${r.hidden ? "bg-gray-600/20" : "bg-white/70"} `,
      children: [
        /* @__PURE__ */ A.jsxs(AE, { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ A.jsx(xC, { user: r.user, date: r == null ? void 0 : r.createdAt }),
          /* @__PURE__ */ A.jsxs("div", { className: "flex items-center space-x-2", children: [
            e.respondToUser && /* @__PURE__ */ A.jsxs("div", { className: "hidden text-sm sm:block", children: [
              /* @__PURE__ */ A.jsx(
                _1,
                {
                  size: 16,
                  className: "mr-1.5 inline"
                }
              ),
              /* @__PURE__ */ A.jsx("span", { children: t("responded-to", { ns: "post" }) }),
              /* @__PURE__ */ A.jsx("strong", { children: ((v = (m = e.respondToUser) == null ? void 0 : m.personalia) == null ? void 0 : v.fullName) || t("unknown-user") })
            ] }),
            /* @__PURE__ */ A.jsx(
              PL,
              {
                comment: r,
                onCallback: () => d(r == null ? void 0 : r.uuid)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ A.jsxs(Ba, { children: [
          /* @__PURE__ */ A.jsx(
            "div",
            {
              className: ` ${r.hidden ? "opacity-50" : "opacity-100"}`,
              children: /* @__PURE__ */ A.jsx(dA, { children: r == null ? void 0 : r.body })
            }
          ),
          r.hidden && /* @__PURE__ */ A.jsx("span", { className: "text-sm italic text-gray-500", children: "(Deze reactie is momenteel verborgen voor reguliere leden.)" })
        ] }),
        r.children && ((E = r.children) == null ? void 0 : E.length) > 0 && /* @__PURE__ */ A.jsx(
          Ba,
          {
            className: ` ${r.hidden ? "opacity-50" : "opacity-100"} py-0`,
            children: (y = r.children) == null ? void 0 : y.map((h) => /* @__PURE__ */ A.jsx(
              yw,
              {
                comment: h,
                respondToUser: r.user
              },
              h.uuid
            ))
          }
        ),
        !r.hidden && !r.parent && /* @__PURE__ */ A.jsx(nm, { children: o ? /* @__PURE__ */ A.jsx(gl, { className: "bg-white/70 py-0", children: /* @__PURE__ */ A.jsxs(Ba, { children: [
          /* @__PURE__ */ A.jsx("h5", { className: "text-lg", children: "Plaats reactie" }),
          /* @__PURE__ */ A.jsxs("div", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ A.jsx(
              kl,
              {
                mediaObjectUuid: n == null ? void 0 : n.avatar
              }
            ),
            /* @__PURE__ */ A.jsx("div", { className: "grow", children: /* @__PURE__ */ A.jsx(
              "form",
              {
                onSubmit: s(p),
                noValidate: !0,
                children: /* @__PURE__ */ A.jsxs(N1, { children: [
                  /* @__PURE__ */ A.jsx(
                    v1,
                    {
                      name: "body",
                      rules: {
                        required: t("required")
                      },
                      control: l,
                      defaultValue: "",
                      render: ({ field: h }) => /* @__PURE__ */ A.jsx(
                        Vf,
                        {
                          ...h,
                          label: "",
                          placeholder: t(
                            "reaction-post",
                            {
                              ns: "externalcomments"
                            }
                          ),
                          rows: 1,
                          error: !!f.body,
                          errorMessage: t(
                            "Field required",
                            {
                              ns: "error"
                            }
                          ),
                          required: !0
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ A.jsx("div", { className: "flex gap-2", children: /* @__PURE__ */ A.jsx(
                    T1,
                    {
                      variant: "widget",
                      size: "sm",
                      loading: c,
                      type: "submit",
                      label: t(
                        "post-reaction",
                        {
                          ns: "post"
                        }
                      )
                    }
                  ) })
                ] })
              }
            ) })
          ] })
        ] }) }) : /* @__PURE__ */ A.jsx(
          bS,
          {
            variant: "widget",
            label: t("react", { ns: "post" }),
            onClick: () => a(!0)
          }
        ) }),
        r.hidden && /* @__PURE__ */ A.jsx(nm, {})
      ]
    }
  ) : null;
}
const Gi = "...", Ca = (e, t) => {
  const n = t - e + 1;
  return Array.from({ length: n }, (r, i) => i + e);
}, NL = (e, t, n = 1, r) => O.useMemo(() => {
  const i = Math.ceil(e / t);
  if (n + 5 >= i)
    return Ca(1, i);
  const a = Math.max(r - n, 1), l = Math.min(
    r + n,
    i
  ), s = a > 2, u = l < i - 2, f = 1, c = i;
  if (!s && u) {
    const d = 3 + 2 * n;
    return [...Ca(1, d), Gi, i];
  }
  if (s && !u) {
    const d = 3 + 2 * n, p = Ca(
      i - d + 1,
      i
    );
    return [f, Gi, ...p];
  }
  if (s && u) {
    const d = Ca(a, l);
    return [f, Gi, ...d, Gi, c];
  }
}, [e, t, n, r]);
function OL(e) {
  return window.addEventListener("popstate", e), window.addEventListener("searchparamschange", e), () => {
    window.removeEventListener("popstate", e), window.removeEventListener("searchparamschange", e);
  };
}
function TL() {
  return window.location.search;
}
function vw() {
  const e = O.useSyncExternalStore(OL, TL), t = new URLSearchParams(e), n = O.useCallback(
    (r, i = {}) => {
      const o = new URLSearchParams(window.location.search);
      for (const [s, u] of Object.entries(r))
        u == null || u === "" ? o.delete(s) : o.set(s, String(u));
      const a = o.toString(), l = `${window.location.pathname}${a ? `?${a}` : ""}${window.location.hash}`;
      i.replace ? window.history.replaceState(null, "", l) : window.history.pushState(null, "", l), window.dispatchEvent(new Event("searchparamschange"));
    },
    []
  );
  return [t, n];
}
const vg = {
  base: "inline-flex relative z-10 items-center h-8 w-8 rounded-sm justify-center "
}, IL = ({
  totalCount: e,
  siblingCount: t = 1,
  pageSize: n,
  pageChange: r
}) => {
  const [i, o] = vw(), [a, l] = O.useState(
    parseInt(i.get("page") || "1")
  ), s = NL(
    e,
    n,
    t,
    a
  );
  O.useEffect(() => {
    l(parseInt(i.get("page") || "1"));
  }, [i]);
  const u = async (d) => {
    o({ page: d.toString() }), r && r(d);
  }, f = async () => {
    s && a !== s[s.length - 1] && await u(a + 1);
  }, c = async () => {
    a !== 1 && await u(a - 1);
  };
  return s === void 0 ? /* @__PURE__ */ A.jsx(A.Fragment, {}) : a === 0 || s.length < 2 ? null : /* @__PURE__ */ A.jsx("div", { className: "flex items-center justify-between py-3", children: /* @__PURE__ */ A.jsxs(
    "nav",
    {
      className: "relative inline-flex items-center gap-x-4",
      "aria-label": "Pagination",
      children: [
        /* @__PURE__ */ A.jsxs(
          "button",
          {
            onClick: () => c(),
            className: "relative inline-flex items-center justify-center text-blue-900 underline",
            rel: "prev",
            children: [
              /* @__PURE__ */ A.jsx("span", { className: "sr-only", children: "Previous" }),
              /* @__PURE__ */ A.jsx(
                F1,
                {
                  size: 20,
                  "aaria-hidden": "true",
                  fill: "text-blue-900",
                  className: "border-b border-transparent transition-all duration-400 ease-in-out hover:border-blue-900"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ A.jsx(
          "div",
          {
            className: `${vg.base} items-center whitespace-nowrap break-keep md:hidden`,
            children: `${a} / ${s[s.length - 1]}`
          }
        ),
        /* @__PURE__ */ A.jsx("div", { className: "hidden items-center gap-x-4 md:flex", children: s.map((d) => d === Gi ? /* @__PURE__ */ A.jsx(
          "div",
          {
            className: "inline-flex items-center p-4 text-sm text-gray-500",
            children: "…"
          },
          d
        ) : /* @__PURE__ */ A.jsx(
          "button",
          {
            className: `
                             ${vg.base} 
                                ${a === d ? "bg-orange-500 text-white no-underline hover:bg-orange-700 hover:text-white" : "bg-transparent text-blue-900 underline decoration-transparent hover:text-blue-900 hover:decoration-blue-900"}
                               
                            `,
            onClick: () => u(parseInt(d)),
            children: d
          },
          d
        )) }),
        /* @__PURE__ */ A.jsxs(
          "button",
          {
            onClick: () => f(),
            className: "relative inline-flex items-center justify-center text-blue-900 underline",
            rel: "next",
            children: [
              /* @__PURE__ */ A.jsx("span", { className: "sr-only", children: "Next" }),
              /* @__PURE__ */ A.jsx(
                z1,
                {
                  size: 20,
                  "aria-hidden": "true",
                  fill: "text-blue-900",
                  className: "border-b border-transparent transition-all duration-400 ease-in-out hover:border-blue-900"
                }
              )
            ]
          }
        )
      ]
    }
  ) });
};
function AL({
  title: e = void 0,
  nodeIdentifier: t = void 0,
  disabled: n = !1
}) {
  Se.BASE = "https://middleware.kivi.nl";
  const { t: r } = Ho(["common", "externalcomments"]);
  return /* @__PURE__ */ A.jsx("div", { className: "widget-container mx-auto max-w-screen-lg p-[var(--kivi-body-gutter)]", children: /* @__PURE__ */ A.jsxs("div", { className: " mb-4 w-full flex-col rounded-lg bg-[var(--reactions-main-panel-color)] p-[var(--kivi-outer-gutter)] shadow-md last:mb-0", children: [
    e && /* @__PURE__ */ A.jsx("h4", { children: e }),
    n && /* @__PURE__ */ A.jsx("p", { children: r("disabled", { ns: "externalcomments" }) }),
    !n && /* @__PURE__ */ A.jsxs(Qk, { widget: !0, children: [
      !t && /* @__PURE__ */ A.jsx("p", { children: "No identifier supplied" }),
      t && /* @__PURE__ */ A.jsx(
        LL,
        {
          nodeIdentifier: t
        }
      )
    ] })
  ] }) });
}
function LL(e) {
  const [t] = vw(), { t: n } = Ho([
    "common",
    "post",
    "externalcomments",
    "error"
  ]), { sessionUser: r } = $o(), [i, o] = O.useState(!1), [a, l] = O.useState([]), [s, u] = O.useState(-1), { state: f } = O.useContext(Uo), c = Number(t.get("page") ?? 1), {
    control: d,
    handleSubmit: p,
    reset: m,
    formState: { errors: v, isSubmitting: E }
  } = C1({
    mode: "onTouched"
  });
  O.useEffect(() => {
    e.nodeIdentifier && y(e.nodeIdentifier, c);
  }, [e.nodeIdentifier, f.sessionState.session, c]);
  const y = async (g, x = 1) => {
    o(!0);
    try {
      const N = await So.apiExternalCommentsNeosNeosNodeIdentifierGet(
        g,
        x
      );
      N && (l(N["hydra:member"]), u(N["hydra:totalItems"] || 0));
    } catch (N) {
      console.log(N);
    } finally {
      o(!1);
    }
  }, h = async (g) => {
    if (!E)
      try {
        const x = {
          body: g.body,
          user: r == null ? void 0 : r["@id"],
          neosNodeIdentifier: e.nodeIdentifier
        };
        await So.apiExternalCommentsPost(
          x
        ) && (e.nodeIdentifier && y(e.nodeIdentifier), m());
      } catch (x) {
        console.log(x);
      }
  };
  return /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    f.sessionState.session && /* @__PURE__ */ A.jsx(gl, { children: /* @__PURE__ */ A.jsxs("div", { className: "w-full bg-[var(--reactions-main-panel-color)]", children: [
      a == null ? void 0 : a.map((g) => /* @__PURE__ */ A.jsx(yw, { comment: g }, g.uuid)),
      i && /* @__PURE__ */ A.jsx("div", { className: "flex items-center justify-center p-4", children: /* @__PURE__ */ A.jsx(O1, { variant: "secondary" }) }),
      /* @__PURE__ */ A.jsx(
        IL,
        {
          totalCount: s,
          pageSize: 30
        }
      ),
      s === 0 && !i && /* @__PURE__ */ A.jsx("p", { className: "mb-4", children: n("no-external-comments", {
        ns: "externalcomments"
      }) }),
      /* @__PURE__ */ A.jsx(gl, { className: "bg-white/70", children: /* @__PURE__ */ A.jsxs(Ba, { children: [
        /* @__PURE__ */ A.jsx("h5", { className: "text-lg", children: n("place-reaction", { ns: "post" }) }),
        /* @__PURE__ */ A.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ A.jsx(
            kl,
            {
              mediaObjectUuid: r == null ? void 0 : r.avatar
            }
          ),
          /* @__PURE__ */ A.jsx("div", { className: "grow", children: /* @__PURE__ */ A.jsx(
            "form",
            {
              onSubmit: p(h),
              noValidate: !0,
              children: /* @__PURE__ */ A.jsxs(N1, { children: [
                /* @__PURE__ */ A.jsx(
                  v1,
                  {
                    name: "body",
                    rules: {
                      required: n("required")
                    },
                    control: d,
                    defaultValue: "",
                    render: ({ field: g }) => /* @__PURE__ */ A.jsx(
                      Vf,
                      {
                        ...g,
                        label: "",
                        placeholder: n(
                          "reaction-post",
                          {
                            ns: "externalcomments"
                          }
                        ),
                        rows: 1,
                        error: !!v.body,
                        errorMessage: n(
                          "Field required",
                          {
                            ns: "error"
                          }
                        ),
                        required: !0
                      }
                    )
                  }
                ),
                /* @__PURE__ */ A.jsx("div", { className: "flex gap-2", children: /* @__PURE__ */ A.jsx(
                  T1,
                  {
                    variant: "widget",
                    size: "sm",
                    type: "submit",
                    loading: E,
                    label: n(
                      "post-reaction",
                      {
                        ns: "post"
                      }
                    )
                  }
                ) })
              ] })
            }
          ) })
        ] })
      ] }) })
    ] }) }),
    !f.sessionState.session && !f.sessionState.isLoading && /* @__PURE__ */ A.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ A.jsx("p", { children: n("login-description", { ns: "externalcomments" }) }),
      /* @__PURE__ */ A.jsx("div", { children: /* @__PURE__ */ A.jsx(
        "a",
        {
          href: "https://communities.kivi.nl/login?redirect=" + document.location,
          className: "font-medium relative box-border items-center justify-center rounded border border-[--reactions-primary] bg-[var(--reactions-primary)] px-3 py-2 text-center align-middle text-md leading-4 tracking-wide text-white antialiased transition-all duration-200 ease-linear hover:bg-[var(--reactions-primary)/80] group-[.is-dark]:focus:ring-offset-blue-900 [&.is-loading>*]:opacity-0 [&.is-loading>.loader]:opacity-100",
          children: n("login", { ns: "externalcomments" })
        }
      ) })
    ] })
  ] });
}
const RL = '@import"https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap";*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]{display:none}label[for]{font-weight:500;margin-bottom:.375rem;font-size:.875rem;display:block;letter-spacing:.025em}[type=text],[type=email],[type=url],[type=password],[type=number],[type=date],[type=datetime-local],[type=month],[type=search],[type=tel],[type=time],[type=week],[multiple],textarea,select,.select-button,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input{position:relative;display:block;width:100%;color:#011e41;padding:.5rem 1rem;line-height:1.5rem;background:#fff;border-radius:.25rem;border:1px;border-color:#c2c9d1;border-style:solid;-webkit-appearance:none;-moz-appearance:none;appearance:none;transition-duration:.2s;transition-timing-function:linear;transition-property:all}[type=text]::-moz-placeholder,[type=email]::-moz-placeholder,[type=url]::-moz-placeholder,[type=password]::-moz-placeholder,[type=number]::-moz-placeholder,[type=date]::-moz-placeholder,[type=datetime-local]::-moz-placeholder,[type=month]::-moz-placeholder,[type=search]::-moz-placeholder,[type=tel]::-moz-placeholder,[type=time]::-moz-placeholder,[type=week]::-moz-placeholder,[multiple]::-moz-placeholder,textarea::-moz-placeholder,select::-moz-placeholder,.select-button::-moz-placeholder,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input::-moz-placeholder{color:#9ca3af;transition-duration:.2s;transition-timing-function:linear;-moz-transition-property:opacity;transition-property:opacity;text-transform:none}[type=text]::placeholder,[type=email]::placeholder,[type=url]::placeholder,[type=password]::placeholder,[type=number]::placeholder,[type=date]::placeholder,[type=datetime-local]::placeholder,[type=month]::placeholder,[type=search]::placeholder,[type=tel]::placeholder,[type=time]::placeholder,[type=week]::placeholder,[multiple]::placeholder,textarea::placeholder,select::placeholder,.select-button::placeholder,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input::placeholder{color:#9ca3af;transition-duration:.2s;transition-timing-function:linear;transition-property:opacity;text-transform:none}[type=text]::-moz-placeholder:active,[type=email]::-moz-placeholder:active,[type=url]::-moz-placeholder:active,[type=password]::-moz-placeholder:active,[type=number]::-moz-placeholder:active,[type=date]::-moz-placeholder:active,[type=datetime-local]::-moz-placeholder:active,[type=month]::-moz-placeholder:active,[type=search]::-moz-placeholder:active,[type=tel]::-moz-placeholder:active,[type=time]::-moz-placeholder:active,[type=week]::-moz-placeholder:active,[multiple]::-moz-placeholder:active,textarea::-moz-placeholder:active,select::-moz-placeholder:active,.select-button::-moz-placeholder:active,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input::-moz-placeholder:active{opacity:0}[type=text]::placeholder:active,[type=email]::placeholder:active,[type=url]::placeholder:active,[type=password]::placeholder:active,[type=number]::placeholder:active,[type=date]::placeholder:active,[type=datetime-local]::placeholder:active,[type=month]::placeholder:active,[type=search]::placeholder:active,[type=tel]::placeholder:active,[type=time]::placeholder:active,[type=week]::placeholder:active,[multiple]::placeholder:active,textarea::placeholder:active,select::placeholder:active,.select-button::placeholder:active,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input::placeholder:active{opacity:0}[type=text]::-moz-placeholder:focus,[type=email]::-moz-placeholder:focus,[type=url]::-moz-placeholder:focus,[type=password]::-moz-placeholder:focus,[type=number]::-moz-placeholder:focus,[type=date]::-moz-placeholder:focus,[type=datetime-local]::-moz-placeholder:focus,[type=month]::-moz-placeholder:focus,[type=search]::-moz-placeholder:focus,[type=tel]::-moz-placeholder:focus,[type=time]::-moz-placeholder:focus,[type=week]::-moz-placeholder:focus,[multiple]::-moz-placeholder:focus,textarea::-moz-placeholder:focus,select::-moz-placeholder:focus,.select-button::-moz-placeholder:focus,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input::-moz-placeholder:focus{opacity:0}[type=text]::placeholder:focus,[type=email]::placeholder:focus,[type=url]::placeholder:focus,[type=password]::placeholder:focus,[type=number]::placeholder:focus,[type=date]::placeholder:focus,[type=datetime-local]::placeholder:focus,[type=month]::placeholder:focus,[type=search]::placeholder:focus,[type=tel]::placeholder:focus,[type=time]::placeholder:focus,[type=week]::placeholder:focus,[multiple]::placeholder:focus,textarea::placeholder:focus,select::placeholder:focus,.select-button::placeholder:focus,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input::placeholder:focus{opacity:0}[type=text]:focus-visible,[type=email]:focus-visible,[type=url]:focus-visible,[type=password]:focus-visible,[type=number]:focus-visible,[type=date]:focus-visible,[type=datetime-local]:focus-visible,[type=month]:focus-visible,[type=search]:focus-visible,[type=tel]:focus-visible,[type=time]:focus-visible,[type=week]:focus-visible,[multiple]:focus-visible,textarea:focus-visible,select:focus-visible,.select-button:focus-visible,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input:focus-visible{transition-duration:.15s;transition-timing-function:linear;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,-webkit-backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-backdrop-filter}[type=text]:focus-visible::-moz-placeholder,[type=email]:focus-visible::-moz-placeholder,[type=url]:focus-visible::-moz-placeholder,[type=password]:focus-visible::-moz-placeholder,[type=number]:focus-visible::-moz-placeholder,[type=date]:focus-visible::-moz-placeholder,[type=datetime-local]:focus-visible::-moz-placeholder,[type=month]:focus-visible::-moz-placeholder,[type=search]:focus-visible::-moz-placeholder,[type=tel]:focus-visible::-moz-placeholder,[type=time]:focus-visible::-moz-placeholder,[type=week]:focus-visible::-moz-placeholder,[multiple]:focus-visible::-moz-placeholder,textarea:focus-visible::-moz-placeholder,select:focus-visible::-moz-placeholder,.select-button:focus-visible::-moz-placeholder,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input:focus-visible::-moz-placeholder{opacity:0;transition-timing-function:linear;-moz-transition-property:opacity;transition-property:opacity}[type=text]:focus-visible::placeholder,[type=email]:focus-visible::placeholder,[type=url]:focus-visible::placeholder,[type=password]:focus-visible::placeholder,[type=number]:focus-visible::placeholder,[type=date]:focus-visible::placeholder,[type=datetime-local]:focus-visible::placeholder,[type=month]:focus-visible::placeholder,[type=search]:focus-visible::placeholder,[type=tel]:focus-visible::placeholder,[type=time]:focus-visible::placeholder,[type=week]:focus-visible::placeholder,[multiple]:focus-visible::placeholder,textarea:focus-visible::placeholder,select:focus-visible::placeholder,.select-button:focus-visible::placeholder,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input:focus-visible::placeholder{opacity:0;transition-timing-function:linear;transition-property:opacity}[type=text]:disabled,[type=email]:disabled,[type=url]:disabled,[type=password]:disabled,[type=number]:disabled,[type=date]:disabled,[type=datetime-local]:disabled,[type=month]:disabled,[type=search]:disabled,[type=tel]:disabled,[type=time]:disabled,[type=week]:disabled,[multiple]:disabled,textarea:disabled,select:disabled,.select-button:disabled,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input:disabled{background:#f0f3f3;cursor:no-drop}[type=text]:disabled::-moz-placeholder,[type=email]:disabled::-moz-placeholder,[type=url]:disabled::-moz-placeholder,[type=password]:disabled::-moz-placeholder,[type=number]:disabled::-moz-placeholder,[type=date]:disabled::-moz-placeholder,[type=datetime-local]:disabled::-moz-placeholder,[type=month]:disabled::-moz-placeholder,[type=search]:disabled::-moz-placeholder,[type=tel]:disabled::-moz-placeholder,[type=time]:disabled::-moz-placeholder,[type=week]:disabled::-moz-placeholder,[multiple]:disabled::-moz-placeholder,textarea:disabled::-moz-placeholder,select:disabled::-moz-placeholder,.select-button:disabled::-moz-placeholder,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input:disabled::-moz-placeholder{opacity:1}[type=text]:disabled::placeholder,[type=email]:disabled::placeholder,[type=url]:disabled::placeholder,[type=password]:disabled::placeholder,[type=number]:disabled::placeholder,[type=date]:disabled::placeholder,[type=datetime-local]:disabled::placeholder,[type=month]:disabled::placeholder,[type=search]:disabled::placeholder,[type=tel]:disabled::placeholder,[type=time]:disabled::placeholder,[type=week]:disabled::placeholder,[multiple]:disabled::placeholder,textarea:disabled::placeholder,select:disabled::placeholder,.select-button:disabled::placeholder,.editor.editor--toolbar .rdw-link-wrapper.rdw-link-modal-input:disabled::placeholder{opacity:1}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}input[type=number]{-moz-appearance:textfield}input[type=file]{width:100%;color:#011e41;font-size:.875rem;padding:.5rem 1rem;line-height:1.5rem;background:#fff;border-radius:.25rem;border:1px;border-color:#c2c9d1;border-style:solid}input[type=file]::file-selector-button{color:#fff;background:#011e41;border:0px;border-radius:.25rem;padding:.5rem 1rem}input[type=search]{width:100%;max-width:100%;padding-right:2rem}input[type=search]+svg{width:24px;fill:#9ca3af;position:absolute;right:.75rem;top:0;bottom:0;z-index:10;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:linear;transition-duration:.2s}input[type=search]:focus+svg{fill:#4b5563}input[type=search]::-webkit-search-cancel-button{display:none}[type=checkbox],[type=radio]{color:#e8633b;border-color:#c2c9d1;outline-color:#e8633b;transition-duration:.2s;transition-timing-function:linear;transition-property:background-color,color;box-shadow:none!important}[type=checkbox]:focus,[type=radio]:focus{--tw-ring-color: rgba(232, 99, 59, 1);border-color:#e8633b}select{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NCIgaGVpZ2h0PSI0NCIgZmlsbD0iIzAwMDAwMCIgdmlld0JveD0iMCAwIDI1NiAyNTYiPjxwYXRoIGQ9Ik0yMTMuNjYsMTAxLjY2bC04MCw4MGE4LDgsMCwwLDEtMTEuMzIsMGwtODAtODBBOCw4LDAsMCwxLDUzLjY2LDkwLjM0TDEyOCwxNjQuNjlsNzQuMzQtNzQuMzVhOCw4LDAsMCwxLDExLjMyLDExLjMyWiI+PC9wYXRoPjwvc3ZnPg==);background-repeat:no-repeat;background-position:right .7rem top 50%;background-size:1.25rem auto}:host{--kivi-body-gutter: 1rem;--kivi-outer-gutter: 1rem;--kivi-inner-gutter: 1rem;--reactions-font-family: "Ubuntu", sans-serif;--reactions-primary: rgba(232, 99, 59, 1);--reactions-main-panel-color: rgba(202, 229, 238, 1);--reactions-text-color: rgba(1, 30, 65, 1);font-family:var(--reactions-font-family),Helvetica,Arial,serif}::-moz-selection{color:#fff;background:var(--reactions-primary)}::selection{color:#fff;background:var(--reactions-primary)}.widget-container{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;scroll-behavior:smooth;overflow:clip!important;-webkit-overflow-scrolling:touch;color:var(--reactions-text-color);height:100%;box-sizing:border-box;overflow-x:hidden}.group.is-dark a:focus-visible{--tw-ring-offset-color: rgba(1, 30, 65, 1)}a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible{border-radius:.375rem;outline-width:0px;--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}a:focus-visible,button:focus-visible{--tw-ring-color: rgba(232, 99, 59, 1);--tw-ring-offset-width: 2px}input:focus-visible,textarea:focus-visible,select:focus-visible{--tw-ring-color: rgba(202, 229, 238, 1);--tw-ring-offset-width: 0px}.-translate-y-2\\/4,.translate-x-0,.translate-x-5,.translate-y-0,.translate-y-4,.rotate-0,.rotate-45,.scale-100,.scale-95,.scale-x-100,.transform,.group-hover\\/button\\:rotate-45,.group-hover\\:rotate-45,.group-hover\\:scale-105,.group-hover\\/button\\:scale-x-0,.sm\\:translate-y-0,.sm\\:scale-100,.sm\\:scale-95{--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1}.from-white\\/0,.via-white\\/70,.to-white\\/100{--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: }.shadow,.shadow-\\[0_5px_10px_-4px_rgba\\(0\\,0\\,0\\,0\\.05\\)\\],.shadow-md,.shadow-none,.shadow-sm{--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000}a,button,input,textarea,.ring-0,.ring-2,.focus-within\\:ring-2,.focus\\:ring-2,.focus\\:ring-4,.focus\\:ring-inset{--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgba(202, 229, 238, .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000}.drop-shadow-md,.drop-shadow-sm,.filter{--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: }.backdrop-blur-\\[2px\\],.backdrop-blur-md{--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: }.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.\\!visible{visibility:visible!important}.visible{visibility:visible}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.-inset-0{top:-0px;right:-0px;bottom:-0px;left:-0px}.-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.-inset-1{top:-.25rem;right:-.25rem;bottom:-.25rem;left:-.25rem}.-inset-1\\.5{top:-.375rem;right:-.375rem;bottom:-.375rem;left:-.375rem}.inset-0{top:0;right:0;bottom:0;left:0}.\\!inset-y-1\\/2{top:50%!important;bottom:50%!important}.inset-x-0{left:0;right:0}.inset-y-0{top:0;bottom:0}.-bottom-0{bottom:-0px}.-bottom-0\\.5{bottom:-.125rem}.-top-0{top:-0px}.-top-0\\.5{top:-.125rem}.bottom-0{bottom:0}.bottom-2{bottom:.5rem}.bottom-2\\.5{bottom:.625rem}.end-0{inset-inline-end:0px}.end-2{inset-inline-end:.5rem}.end-2\\.5{inset-inline-end:.625rem}.left-0{left:0}.left-4{left:1rem}.right-0{right:0}.start-0{inset-inline-start:0px}.top-0{top:0}.top-5{top:1.25rem}.top-\\[calc\\(var\\(--kivi-mainbar-height\\)\\+var\\(--kivi-breadcrumb-height\\)\\)\\]{top:calc(var(--kivi-mainbar-height) + var(--kivi-breadcrumb-height))}.z-10{z-index:10}.z-20{z-index:20}.z-40{z-index:40}.z-50{z-index:50}.z-\\[100\\]{z-index:100}.col-span-1{grid-column:span 1 / span 1}.col-span-12{grid-column:span 12 / span 12}.col-span-2{grid-column:span 2 / span 2}.col-span-6{grid-column:span 6 / span 6}.-m-1{margin:-.25rem}.-m-1\\.5{margin:-.375rem}.-m-2{margin:-.5rem}.-m-2\\.5{margin:-.625rem}.mx-4{margin-left:1rem;margin-right:1rem}.mx-\\[var\\(--kivi-body-gutter\\)\\]{margin-left:var(--kivi-body-gutter);margin-right:var(--kivi-body-gutter)}.mx-auto{margin-left:auto;margin-right:auto}.my-4{margin-top:1rem;margin-bottom:1rem}.my-8{margin-top:2rem;margin-bottom:2rem}.\\!mb-0{margin-bottom:0!important}.\\!mt-0{margin-top:0!important}.-mr-2{margin-right:-.5rem}.-mt-2{margin-top:-.5rem}.mb-0{margin-bottom:0}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.mb-8{margin-bottom:2rem}.mb-\\[var\\(--kivi-gutter\\)\\]{margin-bottom:var(--kivi-gutter)}.ml-0{margin-left:0}.ml-0\\.5{margin-left:.125rem}.ml-1{margin-left:.25rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.ml-auto{margin-left:auto}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mr-2{margin-right:.5rem}.mr-4{margin-right:1rem}.mt-1{margin-top:.25rem}.mt-10{margin-top:2.5rem}.mt-12{margin-top:3rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-5{margin-top:1.25rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.line-clamp-4{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.hidden{display:none}.aspect-4\\/3{aspect-ratio:4 / 3}.aspect-video{aspect-ratio:16 / 9}.size-10{width:2.5rem;height:2.5rem}.size-12{width:3rem;height:3rem}.size-2{width:.5rem;height:.5rem}.size-24{width:6rem;height:6rem}.size-4{width:1rem;height:1rem}.size-44{width:11rem;height:11rem}.size-5{width:1.25rem;height:1.25rem}.size-6{width:1.5rem;height:1.5rem}.size-8{width:2rem;height:2rem}.size-\\[12\\.5rem\\]{width:12.5rem;height:12.5rem}.size-full{width:100%;height:100%}.h-10{height:2.5rem}.h-2{height:.5rem}.h-28{height:7rem}.h-32{height:8rem}.h-4{height:1rem}.h-48{height:12rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-\\[12\\.5rem\\]{height:12.5rem}.h-\\[30px\\]{height:30px}.h-\\[var\\(--kivi-breadcrumb-height\\)\\]{height:var(--kivi-breadcrumb-height)}.h-\\[var\\(--kivi-mainbar-height\\)\\]{height:var(--kivi-mainbar-height)}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-0{max-height:0px}.max-h-\\[calc\\(100dvh_-_106px\\)\\]{max-height:calc(100dvh - 106px)}.max-h-\\[calc\\(100vh-4rem-1px\\)\\]{max-height:calc(100vh - 4rem - 1px)}.max-h-screen{max-height:100vh}.min-h-full{min-height:100%}.w-1\\/2{width:50%}.w-10{width:2.5rem}.w-16{width:4rem}.w-28{width:7rem}.w-4{width:1rem}.w-52{width:13rem}.w-6{width:1.5rem}.w-60{width:15rem}.w-8{width:2rem}.w-80{width:20rem}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-\\[320px\\]{min-width:320px}.min-w-\\[var\\(--kivi-aside-right-width\\)\\]{min-width:var(--kivi-aside-right-width)}.min-w-full{min-width:100%}.max-w-52{max-width:13rem}.max-w-8xl{max-width:1440px}.max-w-full{max-width:100%}.max-w-prose{max-width:65ch}.max-w-screen-lg{max-width:1024px}.max-w-sm{max-width:24rem}.flex-1{flex:1 1 0%}.flex-auto{flex:1 1 auto}.flex-none{flex:none}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.origin-left{transform-origin:left}.origin-top-right{transform-origin:top right}.-translate-y-2\\/4{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-0{--tw-translate-x: 0px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-5{--tw-translate-x: 1.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-0{--tw-translate-y: 0px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-4{--tw-translate-y: 1rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-0{--tw-rotate: 0deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-45{--tw-rotate: 45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-95{--tw-scale-x: .95;--tw-scale-y: .95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-x-100{--tw-scale-x: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}@keyframes wiggle{0%,to{transform:scale(1)}50%{transform:scale(1.05)}}.animate-wiggle-once{animation:wiggle .2s ease-in-out 1}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.cursor-text{cursor:text}.appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.columns-2{-moz-columns:2;columns:2}.break-inside-avoid{-moz-column-break-inside:avoid;break-inside:avoid}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-row{flex-direction:row}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-4{gap:1rem}.gap-\\[var\\(--kivi-inner-gutter\\)\\]{gap:var(--kivi-inner-gutter)}.gap-x-2{-moz-column-gap:.5rem;column-gap:.5rem}.gap-x-4{-moz-column-gap:1rem;column-gap:1rem}.gap-x-8{-moz-column-gap:2rem;column-gap:2rem}.gap-x-\\[var\\(--kivi-gutter\\)\\]{-moz-column-gap:var(--kivi-gutter);column-gap:var(--kivi-gutter)}.gap-y-1{row-gap:.25rem}.gap-y-1\\.5{row-gap:.375rem}.gap-y-4{row-gap:1rem}.gap-y-\\[var\\(--kivi-inner-gutter\\)\\]{row-gap:var(--kivi-inner-gutter)}.space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.space-x-4>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(1rem * var(--tw-space-x-reverse));margin-left:calc(1rem * calc(1 - var(--tw-space-x-reverse)))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-blue-100>:not([hidden])~:not([hidden]){border-color:#d6dbe1}.divide-blue-50>:not([hidden])~:not([hidden]){border-color:#f0f3f3}.divide-gray-100>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(243 244 246 / var(--tw-divide-opacity))}.divide-white\\/30>:not([hidden])~:not([hidden]){border-color:#ffffff4d}.overflow-auto{overflow:auto}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-break-spaces{white-space:break-spaces}.break-words{overflow-wrap:break-word}.break-keep{word-break:keep-all}.\\!rounded{border-radius:.25rem!important}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-none{border-radius:0}.rounded-sm{border-radius:.125rem}.rounded-e-md{border-start-end-radius:.375rem;border-end-end-radius:.375rem}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r-2{border-right-width:2px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-\\[--reactions-primary\\]{border-color:var(--reactions-primary)}.border-blue-100{border-color:#d6dbe1}.border-blue-100\\/50{border-color:#d6dbe180}.border-blue-300{border-color:#c2c9d1}.border-blue-50{border-color:#f0f3f3}.border-blue-500{border-color:#cae5ee}.border-blue-900{border-color:#011e41}.border-gray-100{--tw-border-opacity: 1;border-color:rgb(243 244 246 / var(--tw-border-opacity))}.border-gray-200{--tw-border-opacity: 1;border-color:rgb(229 231 235 / var(--tw-border-opacity))}.border-gray-300{--tw-border-opacity: 1;border-color:rgb(209 213 219 / var(--tw-border-opacity))}.border-gray-400{--tw-border-opacity: 1;border-color:rgb(156 163 175 / var(--tw-border-opacity))}.border-gray-500{--tw-border-opacity: 1;border-color:rgb(107 114 128 / var(--tw-border-opacity))}.border-green-500{border-color:#0acf83}.border-indigo-500{--tw-border-opacity: 1;border-color:rgb(99 102 241 / var(--tw-border-opacity))}.border-orange-500{border-color:#e8633b}.border-red-500{--tw-border-opacity: 1;border-color:rgb(239 68 68 / var(--tw-border-opacity))}.border-red-600{--tw-border-opacity: 1;border-color:rgb(220 38 38 / var(--tw-border-opacity))}.border-transparent{border-color:transparent}.border-white{--tw-border-opacity: 1;border-color:rgb(255 255 255 / var(--tw-border-opacity))}.bg-\\[var\\(--reactions-main-panel-color\\)\\]{background-color:var(--reactions-main-panel-color)}.bg-\\[var\\(--reactions-primary\\)\\]{background-color:var(--reactions-primary)}.bg-black\\/0{background-color:#0000}.bg-black\\/20{background-color:#0003}.bg-black\\/40{background-color:#0006}.bg-black\\/5{background-color:#0000000d}.bg-black\\/50{background-color:#00000080}.bg-blue-50{background-color:#f0f3f3}.bg-blue-500{background-color:#cae5ee}.bg-blue-700{background-color:#586b80}.bg-blue-900{background-color:#011e41}.bg-blue-900\\/30{background-color:#011e414d}.bg-gray-100{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity: 1;background-color:rgb(229 231 235 / var(--tw-bg-opacity))}.bg-gray-400{--tw-bg-opacity: 1;background-color:rgb(156 163 175 / var(--tw-bg-opacity))}.bg-gray-50{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity))}.bg-gray-600\\/20{background-color:#4b556333}.bg-green-50{--tw-bg-opacity: 1;background-color:rgb(240 253 244 / var(--tw-bg-opacity))}.bg-green-700{--tw-bg-opacity: 1;background-color:rgb(21 128 61 / var(--tw-bg-opacity))}.bg-indigo-50{--tw-bg-opacity: 1;background-color:rgb(238 242 255 / var(--tw-bg-opacity))}.bg-orange-400{--tw-bg-opacity: 1;background-color:rgb(251 146 60 / var(--tw-bg-opacity))}.bg-orange-500{background-color:#e8633b}.bg-red-100{--tw-bg-opacity: 1;background-color:rgb(254 226 226 / var(--tw-bg-opacity))}.bg-red-400{--tw-bg-opacity: 1;background-color:rgb(248 113 113 / var(--tw-bg-opacity))}.bg-red-50{--tw-bg-opacity: 1;background-color:rgb(254 242 242 / var(--tw-bg-opacity))}.bg-red-600{--tw-bg-opacity: 1;background-color:rgb(220 38 38 / var(--tw-bg-opacity))}.bg-slate-200{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity))}.bg-white\\/70{background-color:#ffffffb3}.bg-white\\/90{background-color:#ffffffe6}.bg-yellow-50{--tw-bg-opacity: 1;background-color:rgb(254 252 232 / var(--tw-bg-opacity))}.bg-gradient-to-b{background-image:linear-gradient(to bottom,var(--tw-gradient-stops))}.from-white\\/0{--tw-gradient-from: rgb(255 255 255 / 0) var(--tw-gradient-from-position);--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-white\\/70{--tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(255 255 255 / .7) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-white\\/100{--tw-gradient-to: rgb(255 255 255 / 1) var(--tw-gradient-to-position)}.fill-current{fill:currentColor}.fill-orange-500{fill:#e8633b}.object-cover{-o-object-fit:cover;object-fit:cover}.object-center{-o-object-position:center;object-position:center}.p-0{padding:0}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-4{padding:1rem}.p-6{padding:1.5rem}.p-\\[var\\(--kivi-body-gutter\\)\\]{padding:var(--kivi-body-gutter)}.p-\\[var\\(--kivi-inner-gutter\\)\\]{padding:var(--kivi-inner-gutter)}.p-\\[var\\(--kivi-outer-gutter\\)\\]{padding:var(--kivi-outer-gutter)}.px-1{padding-left:.25rem;padding-right:.25rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-\\[var\\(--kivi-body-gutter\\)\\]{padding-left:var(--kivi-body-gutter);padding-right:var(--kivi-body-gutter)}.py-0{padding-top:0;padding-bottom:0}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-\\[var\\(--kivi-inner-gutter\\)\\]{padding-top:var(--kivi-inner-gutter);padding-bottom:var(--kivi-inner-gutter)}.pb-4{padding-bottom:1rem}.pb-\\[var\\(--kivi-inner-gutter\\)\\]{padding-bottom:var(--kivi-inner-gutter)}.pe-3{padding-inline-end:.75rem}.pl-0{padding-left:0}.pl-1{padding-left:.25rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-\\[calc\\(var\\(--kivi-inner-gutter\\)_\\+_34px\\)\\]{padding-left:calc(var(--kivi-inner-gutter) + 34px)}.pr-12{padding-right:3rem}.pr-4{padding-right:1rem}.pr-\\[var\\(--kivi-inner-gutter\\)\\]{padding-right:var(--kivi-inner-gutter)}.ps-10{padding-inline-start:2.5rem}.ps-3{padding-inline-start:.75rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-4{padding-top:1rem}.pt-6{padding-top:1.5rem}.pt-\\[var\\(--kivi-inner-gutter\\)\\]{padding-top:var(--kivi-inner-gutter)}.text-left{text-align:left}.text-center{text-align:center}.align-middle{vertical-align:middle}.text-\\[20px\\]{font-size:20px}.text-base{font-size:1rem;line-height:1.5}.text-lg{font-size:1.125rem;line-height:1.8}.text-md{font-size:.875rem;line-height:1.25rem}.text-sm{font-size:.75rem;line-height:1.125rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.italic{font-style:italic}.leading-4{line-height:1rem}.leading-6{line-height:1.5rem}.leading-7{line-height:1.75rem}.leading-8{line-height:2rem}.leading-\\[30px\\]{line-height:30px}.leading-none{line-height:1}.leading-tight{line-height:1.25}.tracking-\\[\\.015em\\]{letter-spacing:.015em}.tracking-wide{letter-spacing:.025em}.text-\\[var\\(--reactions-primary\\)\\]{color:var(--reactions-primary)}.text-blue-100{color:#d6dbe1}.text-blue-700{color:#586b80}.text-blue-800{--tw-text-opacity: 1;color:rgb(30 64 175 / var(--tw-text-opacity))}.text-blue-900{color:#011e41}.text-gray-300{--tw-text-opacity: 1;color:rgb(209 213 219 / var(--tw-text-opacity))}.text-gray-400{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity))}.text-gray-600{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity))}.text-green-600{--tw-text-opacity: 1;color:rgb(22 163 74 / var(--tw-text-opacity))}.text-green-700{--tw-text-opacity: 1;color:rgb(21 128 61 / var(--tw-text-opacity))}.text-green-900{--tw-text-opacity: 1;color:rgb(20 83 45 / var(--tw-text-opacity))}.text-indigo-700{--tw-text-opacity: 1;color:rgb(67 56 202 / var(--tw-text-opacity))}.text-orange-500{color:#e8633b}.text-red-500{--tw-text-opacity: 1;color:rgb(239 68 68 / var(--tw-text-opacity))}.text-red-700{--tw-text-opacity: 1;color:rgb(185 28 28 / var(--tw-text-opacity))}.text-red-900{--tw-text-opacity: 1;color:rgb(127 29 29 / var(--tw-text-opacity))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity))}.text-yellow-500{--tw-text-opacity: 1;color:rgb(234 179 8 / var(--tw-text-opacity))}.text-yellow-700{--tw-text-opacity: 1;color:rgb(161 98 7 / var(--tw-text-opacity))}.underline{text-decoration-line:underline}.no-underline{text-decoration-line:none}.decoration-transparent{text-decoration-color:transparent}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-25{opacity:.25}.opacity-50{opacity:.5}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_5px_10px_-4px_rgba\\(0\\,0\\,0\\,0\\.05\\)\\]{--tw-shadow: 0 5px 10px -4px rgba(0,0,0,.05);--tw-shadow-colored: 0 5px 10px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline{outline-style:solid}.ring-0{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-blue-50{--tw-ring-color: rgba(240, 243, 243, 1)}.drop-shadow-md{--tw-drop-shadow: drop-shadow(0 4px 3px rgb(0 0 0 / .07)) drop-shadow(0 2px 2px rgb(0 0 0 / .06));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.drop-shadow-sm{--tw-drop-shadow: drop-shadow(0 1px 1px rgb(0 0 0 / .05));filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur: blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,-webkit-backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-\\[max-height\\]{transition-property:max-height;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}.duration-400{transition-duration:.4s}.duration-500{transition-duration:.5s}.duration-700{transition-duration:.7s}.duration-75{transition-duration:75ms}.ease-in{transition-timing-function:cubic-bezier(.4,0,1,1)}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}.ease-linear{transition-timing-function:linear}.ease-out{transition-timing-function:cubic-bezier(0,0,.2,1)}.first\\:mt-0:first-child{margin-top:0}.first\\:pt-0:first-child{padding-top:0}.last\\:mb-0:last-child{margin-bottom:0}.last\\:pb-0:last-child{padding-bottom:0}.empty\\:hidden:empty{display:none}.focus-within\\:outline-none:focus-within{outline:2px solid transparent;outline-offset:2px}.focus-within\\:ring-2:focus-within{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-within\\:ring-orange-500:focus-within{--tw-ring-color: rgba(232, 99, 59, 1)}.focus-within\\:ring-offset-2:focus-within{--tw-ring-offset-width: 2px}.hover\\:cursor-pointer:hover{cursor:pointer}.hover\\:border-blue-900:hover{border-color:#011e41}.hover\\:border-gray-300:hover{--tw-border-opacity: 1;border-color:rgb(209 213 219 / var(--tw-border-opacity))}.hover\\:border-gray-400:hover{--tw-border-opacity: 1;border-color:rgb(156 163 175 / var(--tw-border-opacity))}.hover\\:bg-\\[var\\(--reactions-primary\\)\\/80\\]:hover{background-color:var(--reactions-primary)/80}.hover\\:bg-black\\/10:hover{background-color:#0000001a}.hover\\:bg-blue-50:hover{background-color:#f0f3f3}.hover\\:bg-blue-500\\/80:hover{background-color:#cae5eecc}.hover\\:bg-blue-550:hover{background-color:#b0d5e1}.hover\\:bg-blue-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 64 175 / var(--tw-bg-opacity))}.hover\\:bg-blue-900\\/5:hover{background-color:#011e410d}.hover\\:bg-blue-900\\/80:hover{background-color:#011e41cc}.hover\\:bg-gray-100:hover{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity))}.hover\\:bg-gray-100\\/50:hover{background-color:#f3f4f680}.hover\\:bg-gray-300:hover{--tw-bg-opacity: 1;background-color:rgb(209 213 219 / var(--tw-bg-opacity))}.hover\\:bg-gray-50:hover{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity))}.hover\\:bg-gray-50\\/50:hover{background-color:#f9fafb80}.hover\\:bg-gray-500:hover{--tw-bg-opacity: 1;background-color:rgb(107 114 128 / var(--tw-bg-opacity))}.hover\\:bg-orange-300\\/10:hover{background-color:#fdba741a}.hover\\:bg-orange-700:hover{background-color:#f24e1e}.hover\\:bg-orange-900:hover{background-color:#d5451a}.hover\\:bg-red-100:hover{--tw-bg-opacity: 1;background-color:rgb(254 226 226 / var(--tw-bg-opacity))}.hover\\:bg-red-700\\/80:hover{background-color:#b91c1ccc}.hover\\:bg-transparent:hover{background-color:transparent}.hover\\:text-blue-700:hover{color:#586b80}.hover\\:text-blue-900:hover{color:#011e41}.hover\\:text-blue-900\\/80:hover{color:#011e41cc}.hover\\:text-gray-300:hover{--tw-text-opacity: 1;color:rgb(209 213 219 / var(--tw-text-opacity))}.hover\\:text-gray-400:hover{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity))}.hover\\:text-gray-500:hover{--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity))}.hover\\:text-gray-700:hover{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity))}.hover\\:text-orange-500:hover{color:#e8633b}.hover\\:text-orange-500\\/80:hover{color:#e8633bcc}.hover\\:text-orange-600:hover{color:#e65429}.hover\\:text-orange-700:hover{color:#f24e1e}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:decoration-blue-900:hover{text-decoration-color:#011e41}.hover\\:decoration-transparent:hover{text-decoration-color:transparent}.hover\\:opacity-60:hover{opacity:.6}.hover\\:opacity-80:hover{opacity:.8}.focus\\:border-orange-500:focus{border-color:#e8633b}.focus\\:border-red-500:focus{--tw-border-opacity: 1;border-color:rgb(239 68 68 / var(--tw-border-opacity))}.focus\\:border-transparent:focus{border-color:transparent}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-4:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-inset:focus{--tw-ring-inset: inset}.focus\\:ring-blue-300:focus{--tw-ring-color: rgba(194, 201, 209, 1)}.focus\\:ring-orange-500:focus{--tw-ring-color: rgba(232, 99, 59, 1)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group\\/button:hover .group-hover\\/button\\:rotate-45,.group:hover .group-hover\\:rotate-45{--tw-rotate: 45deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .group-hover\\:scale-105{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group\\/button:hover .group-hover\\/button\\:scale-x-0{--tw-scale-x: 0;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .group-hover\\:border-blue-900{border-color:#011e41}.group:hover .group-hover\\:text-blue-900{color:#011e41}.group:hover .group-hover\\:underline{text-decoration-line:underline}.group:hover .group-hover\\:decoration-blue-900{text-decoration-color:#011e41}.group\\/upload:hover .group-hover\\/upload\\:opacity-100{opacity:1}.group.is-dark .group-\\[\\.is-dark\\]\\:border-gray-100\\/20{border-color:#f3f4f633}.group.is-dark .group-\\[\\.is-dark\\]\\:bg-blue-50{background-color:#f0f3f3}.group.is-dark .group-\\[\\.is-dark\\]\\:bg-blue-700{background-color:#586b80}.group.is-dark .group-\\[\\.is-dark\\]\\:text-orange-400{--tw-text-opacity: 1;color:rgb(251 146 60 / var(--tw-text-opacity))}.group.is-dark .group-\\[\\.is-dark\\]\\:text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity))}.group.is-dark .group-\\[\\.is-dark\\]\\:focus\\:ring-offset-blue-900:focus{--tw-ring-offset-color: rgba(1, 30, 65, 1)}@media (min-width: 640px){.sm\\:sticky{position:sticky}.sm\\:top-0{top:0}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-12{grid-column:span 12 / span 12}.sm\\:ml-4{margin-left:1rem}.sm\\:ml-6{margin-left:1.5rem}.sm\\:block{display:block}.sm\\:w-full{width:100%}.sm\\:max-w-lg{max-width:32rem}.sm\\:translate-y-0{--tw-translate-y: 0px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.sm\\:scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.sm\\:scale-95{--tw-scale-x: .95;--tw-scale-y: .95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.sm\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.sm\\:items-center{align-items:center}.sm\\:space-x-4>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(1rem * var(--tw-space-x-reverse));margin-left:calc(1rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:p-0{padding:0}}@media (min-width: 768px){.md\\:sticky{position:sticky}.md\\:top-\\[calc\\(var\\(--kivi-mainbar-height\\)_\\+_1\\.0625rem\\)\\]{top:calc(var(--kivi-mainbar-height) + 1.0625rem)}.md\\:col-span-1{grid-column:span 1 / span 1}.md\\:col-span-12{grid-column:span 12 / span 12}.md\\:col-span-2{grid-column:span 2 / span 2}.md\\:col-span-3{grid-column:span 3 / span 3}.md\\:col-span-4{grid-column:span 4 / span 4}.md\\:col-span-6{grid-column:span 6 / span 6}.md\\:block{display:block}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:shrink-0{flex-shrink:0}.md\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.md\\:items-start{align-items:flex-start}.md\\:justify-end{justify-content:flex-end}.md\\:pt-6{padding-top:1.5rem}.md\\:text-base{font-size:1rem;line-height:1.5}.md\\:text-md{font-size:.875rem;line-height:1.25rem}.md\\:text-xl{font-size:1.625rem;line-height:2.1rem}}@media (min-width: 1024px){.lg\\:ml-8{margin-left:2rem}.lg\\:block{display:block}.lg\\:max-w-\\[var\\(--kivi-aside-left-width\\)\\]{max-width:var(--kivi-aside-left-width)}.lg\\:flex-row{flex-direction:row}.lg\\:space-x-8>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(2rem * var(--tw-space-x-reverse));margin-left:calc(2rem * calc(1 - var(--tw-space-x-reverse)))}.lg\\:px-12{padding-left:3rem;padding-right:3rem}.lg\\:py-8{padding-top:2rem;padding-bottom:2rem}}@media (min-width: 1280px){.xl\\:ml-\\[calc\\(var\\(--kivi-body-gutter\\)_\\*_2\\)\\]{margin-left:calc(var(--kivi-body-gutter) * 2)}.xl\\:mt-0{margin-top:0}.xl\\:block{display:block}.xl\\:w-\\[var\\(--kivi-aside-right-width\\)\\]{width:var(--kivi-aside-right-width)}.xl\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.xl\\:flex-row{flex-direction:row}.xl\\:px-20{padding-left:5rem;padding-right:5rem}.xl\\:py-14{padding-top:3.5rem;padding-bottom:3.5rem}.xl\\:pt-8{padding-top:2rem}}@media (prefers-color-scheme: dark){.dark\\:bg-blue-600{--tw-bg-opacity: 1;background-color:rgb(37 99 235 / var(--tw-bg-opacity))}.dark\\:text-gray-400{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity))}.dark\\:hover\\:bg-blue-700:hover{background-color:#586b80}.dark\\:focus\\:ring-blue-800:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(30 64 175 / var(--tw-ring-opacity))}}@media print{.print\\:hidden{display:none}}.\\[\\&\\+div\\]\\:pt-0+div{padding-top:0}.\\[\\&\\+span\\]\\:w-\\[calc\\(100\\%_-_24px\\)\\]+span{width:calc(100% - 24px)}.\\[\\&\\.is-loading\\>\\*\\]\\:opacity-0.is-loading>*{opacity:0}.\\[\\&\\.is-loading\\>\\.loader\\]\\:opacity-100.is-loading>.loader{opacity:1}.\\[\\&\\>p\\:last-child\\]\\:mb-0>p:last-child{margin-bottom:0}.\\[\\&\\>span\\]\\:hidden>span{display:none}.\\[\\&\\>span\\]\\:bg-\\[var\\(--reactions-primary\\)\\]>span{background-color:var(--reactions-primary)}.\\[\\&\\>span\\]\\:bg-blue-900>span{background-color:#011e41}.\\[\\&\\>span\\]\\:bg-orange-500>span{background-color:#e8633b}.\\[\\&\\>span\\]\\:bg-white>span{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity))}.\\[\\&\\>span\\]\\:leading-none>span{line-height:1}', DL = {
  type: "logger",
  log(e) {
    this.output("log", e);
  },
  warn(e) {
    this.output("warn", e);
  },
  error(e) {
    this.output("error", e);
  },
  output(e, t) {
    console && console[e] && console[e].apply(console, t);
  }
};
class Ll {
  constructor(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    this.init(t, n);
  }
  init(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    this.prefix = n.prefix || "i18next:", this.logger = t || DL, this.options = n, this.debug = n.debug;
  }
  log() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
      n[r] = arguments[r];
    return this.forward(n, "log", "", !0);
  }
  warn() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
      n[r] = arguments[r];
    return this.forward(n, "warn", "", !0);
  }
  error() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
      n[r] = arguments[r];
    return this.forward(n, "error", "");
  }
  deprecate() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
      n[r] = arguments[r];
    return this.forward(n, "warn", "WARNING DEPRECATED: ", !0);
  }
  forward(t, n, r, i) {
    return i && !this.debug ? null : (typeof t[0] == "string" && (t[0] = `${r}${this.prefix} ${t[0]}`), this.logger[n](t));
  }
  create(t) {
    return new Ll(this.logger, {
      prefix: `${this.prefix}:${t}:`,
      ...this.options
    });
  }
  clone(t) {
    return t = t || this.options, t.prefix = t.prefix || this.prefix, new Ll(this.logger, t);
  }
}
var sn = new Ll();
class ms {
  constructor() {
    this.observers = {};
  }
  on(t, n) {
    return t.split(" ").forEach((r) => {
      this.observers[r] = this.observers[r] || [], this.observers[r].push(n);
    }), this;
  }
  off(t, n) {
    if (this.observers[t]) {
      if (!n) {
        delete this.observers[t];
        return;
      }
      this.observers[t] = this.observers[t].filter((r) => r !== n);
    }
  }
  emit(t) {
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++)
      r[i - 1] = arguments[i];
    this.observers[t] && [].concat(this.observers[t]).forEach((a) => {
      a(...r);
    }), this.observers["*"] && [].concat(this.observers["*"]).forEach((a) => {
      a.apply(a, [t, ...r]);
    });
  }
}
function $i() {
  let e, t;
  const n = new Promise((r, i) => {
    e = r, t = i;
  });
  return n.resolve = e, n.reject = t, n;
}
function wg(e) {
  return e == null ? "" : "" + e;
}
function _L(e, t, n) {
  e.forEach((r) => {
    t[r] && (n[r] = t[r]);
  });
}
function wd(e, t, n) {
  function r(a) {
    return a && a.indexOf("###") > -1 ? a.replace(/###/g, ".") : a;
  }
  function i() {
    return !e || typeof e == "string";
  }
  const o = typeof t != "string" ? [].concat(t) : t.split(".");
  for (; o.length > 1; ) {
    if (i())
      return {};
    const a = r(o.shift());
    !e[a] && n && (e[a] = new n()), Object.prototype.hasOwnProperty.call(e, a) ? e = e[a] : e = {};
  }
  return i() ? {} : {
    obj: e,
    k: r(o.shift())
  };
}
function bg(e, t, n) {
  const {
    obj: r,
    k: i
  } = wd(e, t, Object);
  r[i] = n;
}
function ML(e, t, n, r) {
  const {
    obj: i,
    k: o
  } = wd(e, t, Object);
  i[o] = i[o] || [], r && (i[o] = i[o].concat(n)), r || i[o].push(n);
}
function Rl(e, t) {
  const {
    obj: n,
    k: r
  } = wd(e, t);
  if (n)
    return n[r];
}
function FL(e, t, n) {
  const r = Rl(e, n);
  return r !== void 0 ? r : Rl(t, n);
}
function ww(e, t, n) {
  for (const r in t)
    r !== "__proto__" && r !== "constructor" && (r in e ? typeof e[r] == "string" || e[r] instanceof String || typeof t[r] == "string" || t[r] instanceof String ? n && (e[r] = t[r]) : ww(e[r], t[r], n) : e[r] = t[r]);
  return e;
}
function jr(e) {
  return e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
}
var zL = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;"
};
function jL(e) {
  return typeof e == "string" ? e.replace(/[&<>"'\/]/g, (t) => zL[t]) : e;
}
const $L = [" ", ",", "?", "!", ";"];
function UL(e, t, n) {
  t = t || "", n = n || "";
  const r = $L.filter((a) => t.indexOf(a) < 0 && n.indexOf(a) < 0);
  if (r.length === 0)
    return !0;
  const i = new RegExp(`(${r.map((a) => a === "?" ? "\\?" : a).join("|")})`);
  let o = !i.test(e);
  if (!o) {
    const a = e.indexOf(n);
    a > 0 && !i.test(e.substring(0, a)) && (o = !0);
  }
  return o;
}
function Dl(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ".";
  if (!e)
    return;
  if (e[t])
    return e[t];
  const r = t.split(n);
  let i = e;
  for (let o = 0; o < r.length; ++o) {
    if (!i || typeof i[r[o]] == "string" && o + 1 < r.length)
      return;
    if (i[r[o]] === void 0) {
      let a = 2, l = r.slice(o, o + a).join(n), s = i[l];
      for (; s === void 0 && r.length > o + a; )
        a++, l = r.slice(o, o + a).join(n), s = i[l];
      if (s === void 0)
        return;
      if (s === null)
        return null;
      if (t.endsWith(l)) {
        if (typeof s == "string")
          return s;
        if (l && typeof s[l] == "string")
          return s[l];
      }
      const u = r.slice(o + a).join(n);
      return u ? Dl(s, u, n) : void 0;
    }
    i = i[r[o]];
  }
  return i;
}
function _l(e) {
  return e && e.indexOf("_") > 0 ? e.replace("_", "-") : e;
}
class xg extends ms {
  constructor(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
      ns: ["translation"],
      defaultNS: "translation"
    };
    super(), this.data = t || {}, this.options = n, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0);
  }
  addNamespaces(t) {
    this.options.ns.indexOf(t) < 0 && this.options.ns.push(t);
  }
  removeNamespaces(t) {
    const n = this.options.ns.indexOf(t);
    n > -1 && this.options.ns.splice(n, 1);
  }
  getResource(t, n, r) {
    let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
    const o = i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator, a = i.ignoreJSONStructure !== void 0 ? i.ignoreJSONStructure : this.options.ignoreJSONStructure;
    let l = [t, n];
    r && typeof r != "string" && (l = l.concat(r)), r && typeof r == "string" && (l = l.concat(o ? r.split(o) : r)), t.indexOf(".") > -1 && (l = t.split("."));
    const s = Rl(this.data, l);
    return s || !a || typeof r != "string" ? s : Dl(this.data && this.data[t] && this.data[t][n], r, o);
  }
  addResource(t, n, r, i) {
    let o = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
      silent: !1
    };
    const a = o.keySeparator !== void 0 ? o.keySeparator : this.options.keySeparator;
    let l = [t, n];
    r && (l = l.concat(a ? r.split(a) : r)), t.indexOf(".") > -1 && (l = t.split("."), i = n, n = l[1]), this.addNamespaces(n), bg(this.data, l, i), o.silent || this.emit("added", t, n, r, i);
  }
  addResources(t, n, r) {
    let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {
      silent: !1
    };
    for (const o in r)
      (typeof r[o] == "string" || Object.prototype.toString.apply(r[o]) === "[object Array]") && this.addResource(t, n, o, r[o], {
        silent: !0
      });
    i.silent || this.emit("added", t, n, r);
  }
  addResourceBundle(t, n, r, i, o) {
    let a = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : {
      silent: !1
    }, l = [t, n];
    t.indexOf(".") > -1 && (l = t.split("."), i = r, r = n, n = l[1]), this.addNamespaces(n);
    let s = Rl(this.data, l) || {};
    i ? ww(s, r, o) : s = {
      ...s,
      ...r
    }, bg(this.data, l, s), a.silent || this.emit("added", t, n, r);
  }
  removeResourceBundle(t, n) {
    this.hasResourceBundle(t, n) && delete this.data[t][n], this.removeNamespaces(n), this.emit("removed", t, n);
  }
  hasResourceBundle(t, n) {
    return this.getResource(t, n) !== void 0;
  }
  getResourceBundle(t, n) {
    return n || (n = this.options.defaultNS), this.options.compatibilityAPI === "v1" ? {
      ...this.getResource(t, n)
    } : this.getResource(t, n);
  }
  getDataByLanguage(t) {
    return this.data[t];
  }
  hasLanguageSomeTranslations(t) {
    const n = this.getDataByLanguage(t);
    return !!(n && Object.keys(n) || []).find((i) => n[i] && Object.keys(n[i]).length > 0);
  }
  toJSON() {
    return this.data;
  }
}
var bw = {
  processors: {},
  addPostProcessor(e) {
    this.processors[e.name] = e;
  },
  handle(e, t, n, r, i) {
    return e.forEach((o) => {
      this.processors[o] && (t = this.processors[o].process(t, n, r, i));
    }), t;
  }
};
const kg = {};
class Ml extends ms {
  constructor(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    super(), _L(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], t, this), this.options = n, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = sn.create("translator");
  }
  changeLanguage(t) {
    t && (this.language = t);
  }
  exists(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
      interpolation: {}
    };
    if (t == null)
      return !1;
    const r = this.resolve(t, n);
    return r && r.res !== void 0;
  }
  extractFromKey(t, n) {
    let r = n.nsSeparator !== void 0 ? n.nsSeparator : this.options.nsSeparator;
    r === void 0 && (r = ":");
    const i = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator;
    let o = n.ns || this.options.defaultNS || [];
    const a = r && t.indexOf(r) > -1, l = !this.options.userDefinedKeySeparator && !n.keySeparator && !this.options.userDefinedNsSeparator && !n.nsSeparator && !UL(t, r, i);
    if (a && !l) {
      const s = t.match(this.interpolator.nestingRegexp);
      if (s && s.length > 0)
        return {
          key: t,
          namespaces: o
        };
      const u = t.split(r);
      (r !== i || r === i && this.options.ns.indexOf(u[0]) > -1) && (o = u.shift()), t = u.join(i);
    }
    return typeof o == "string" && (o = [o]), {
      key: t,
      namespaces: o
    };
  }
  translate(t, n, r) {
    if (typeof n != "object" && this.options.overloadTranslationOptionHandler && (n = this.options.overloadTranslationOptionHandler(arguments)), typeof n == "object" && (n = {
      ...n
    }), n || (n = {}), t == null)
      return "";
    Array.isArray(t) || (t = [String(t)]);
    const i = n.returnDetails !== void 0 ? n.returnDetails : this.options.returnDetails, o = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator, {
      key: a,
      namespaces: l
    } = this.extractFromKey(t[t.length - 1], n), s = l[l.length - 1], u = n.lng || this.language, f = n.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
    if (u && u.toLowerCase() === "cimode") {
      if (f) {
        const x = n.nsSeparator || this.options.nsSeparator;
        return i ? {
          res: `${s}${x}${a}`,
          usedKey: a,
          exactUsedKey: a,
          usedLng: u,
          usedNS: s,
          usedParams: this.getUsedParamsDetails(n)
        } : `${s}${x}${a}`;
      }
      return i ? {
        res: a,
        usedKey: a,
        exactUsedKey: a,
        usedLng: u,
        usedNS: s,
        usedParams: this.getUsedParamsDetails(n)
      } : a;
    }
    const c = this.resolve(t, n);
    let d = c && c.res;
    const p = c && c.usedKey || a, m = c && c.exactUsedKey || a, v = Object.prototype.toString.apply(d), E = ["[object Number]", "[object Function]", "[object RegExp]"], y = n.joinArrays !== void 0 ? n.joinArrays : this.options.joinArrays, h = !this.i18nFormat || this.i18nFormat.handleAsObject;
    if (h && d && (typeof d != "string" && typeof d != "boolean" && typeof d != "number") && E.indexOf(v) < 0 && !(typeof y == "string" && v === "[object Array]")) {
      if (!n.returnObjects && !this.options.returnObjects) {
        this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
        const x = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(p, d, {
          ...n,
          ns: l
        }) : `key '${a} (${this.language})' returned an object instead of string.`;
        return i ? (c.res = x, c.usedParams = this.getUsedParamsDetails(n), c) : x;
      }
      if (o) {
        const x = v === "[object Array]", N = x ? [] : {}, k = x ? m : p;
        for (const R in d)
          if (Object.prototype.hasOwnProperty.call(d, R)) {
            const j = `${k}${o}${R}`;
            N[R] = this.translate(j, {
              ...n,
              joinArrays: !1,
              ns: l
            }), N[R] === j && (N[R] = d[R]);
          }
        d = N;
      }
    } else if (h && typeof y == "string" && v === "[object Array]")
      d = d.join(y), d && (d = this.extendTranslation(d, t, n, r));
    else {
      let x = !1, N = !1;
      const k = n.count !== void 0 && typeof n.count != "string", R = Ml.hasDefaultValue(n), j = k ? this.pluralResolver.getSuffix(u, n.count, n) : "", G = n.ordinal && k ? this.pluralResolver.getSuffix(u, n.count, {
        ordinal: !1
      }) : "", P = n[`defaultValue${j}`] || n[`defaultValue${G}`] || n.defaultValue;
      !this.isValidLookup(d) && R && (x = !0, d = P), this.isValidLookup(d) || (N = !0, d = a);
      const F = (n.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && N ? void 0 : d, q = R && P !== d && this.options.updateMissing;
      if (N || x || q) {
        if (this.logger.log(q ? "updateKey" : "missingKey", u, s, a, q ? P : d), o) {
          const U = this.resolve(a, {
            ...n,
            keySeparator: !1
          });
          U && U.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
        }
        let Z = [];
        const C = this.languageUtils.getFallbackCodes(this.options.fallbackLng, n.lng || this.language);
        if (this.options.saveMissingTo === "fallback" && C && C[0])
          for (let U = 0; U < C.length; U++)
            Z.push(C[U]);
        else
          this.options.saveMissingTo === "all" ? Z = this.languageUtils.toResolveHierarchy(n.lng || this.language) : Z.push(n.lng || this.language);
        const D = (U, _, W) => {
          const w = R && W !== d ? W : F;
          this.options.missingKeyHandler ? this.options.missingKeyHandler(U, s, _, w, q, n) : this.backendConnector && this.backendConnector.saveMissing && this.backendConnector.saveMissing(U, s, _, w, q, n), this.emit("missingKey", U, s, _, d);
        };
        this.options.saveMissing && (this.options.saveMissingPlurals && k ? Z.forEach((U) => {
          this.pluralResolver.getSuffixes(U, n).forEach((_) => {
            D([U], a + _, n[`defaultValue${_}`] || P);
          });
        }) : D(Z, a, P));
      }
      d = this.extendTranslation(d, t, n, c, r), N && d === a && this.options.appendNamespaceToMissingKey && (d = `${s}:${a}`), (N || x) && this.options.parseMissingKeyHandler && (this.options.compatibilityAPI !== "v1" ? d = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${s}:${a}` : a, x ? d : void 0) : d = this.options.parseMissingKeyHandler(d));
    }
    return i ? (c.res = d, c.usedParams = this.getUsedParamsDetails(n), c) : d;
  }
  extendTranslation(t, n, r, i, o) {
    var a = this;
    if (this.i18nFormat && this.i18nFormat.parse)
      t = this.i18nFormat.parse(t, {
        ...this.options.interpolation.defaultVariables,
        ...r
      }, r.lng || this.language || i.usedLng, i.usedNS, i.usedKey, {
        resolved: i
      });
    else if (!r.skipInterpolation) {
      r.interpolation && this.interpolator.init({
        ...r,
        interpolation: {
          ...this.options.interpolation,
          ...r.interpolation
        }
      });
      const u = typeof t == "string" && (r && r.interpolation && r.interpolation.skipOnVariables !== void 0 ? r.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
      let f;
      if (u) {
        const d = t.match(this.interpolator.nestingRegexp);
        f = d && d.length;
      }
      let c = r.replace && typeof r.replace != "string" ? r.replace : r;
      if (this.options.interpolation.defaultVariables && (c = {
        ...this.options.interpolation.defaultVariables,
        ...c
      }), t = this.interpolator.interpolate(t, c, r.lng || this.language, r), u) {
        const d = t.match(this.interpolator.nestingRegexp), p = d && d.length;
        f < p && (r.nest = !1);
      }
      !r.lng && this.options.compatibilityAPI !== "v1" && i && i.res && (r.lng = i.usedLng), r.nest !== !1 && (t = this.interpolator.nest(t, function() {
        for (var d = arguments.length, p = new Array(d), m = 0; m < d; m++)
          p[m] = arguments[m];
        return o && o[0] === p[0] && !r.context ? (a.logger.warn(`It seems you are nesting recursively key: ${p[0]} in key: ${n[0]}`), null) : a.translate(...p, n);
      }, r)), r.interpolation && this.interpolator.reset();
    }
    const l = r.postProcess || this.options.postProcess, s = typeof l == "string" ? [l] : l;
    return t != null && s && s.length && r.applyPostProcessor !== !1 && (t = bw.handle(s, t, n, this.options && this.options.postProcessPassResolved ? {
      i18nResolved: {
        ...i,
        usedParams: this.getUsedParamsDetails(r)
      },
      ...r
    } : r, this)), t;
  }
  resolve(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r, i, o, a, l;
    return typeof t == "string" && (t = [t]), t.forEach((s) => {
      if (this.isValidLookup(r))
        return;
      const u = this.extractFromKey(s, n), f = u.key;
      i = f;
      let c = u.namespaces;
      this.options.fallbackNS && (c = c.concat(this.options.fallbackNS));
      const d = n.count !== void 0 && typeof n.count != "string", p = d && !n.ordinal && n.count === 0 && this.pluralResolver.shouldUseIntlApi(), m = n.context !== void 0 && (typeof n.context == "string" || typeof n.context == "number") && n.context !== "", v = n.lngs ? n.lngs : this.languageUtils.toResolveHierarchy(n.lng || this.language, n.fallbackLng);
      c.forEach((E) => {
        this.isValidLookup(r) || (l = E, !kg[`${v[0]}-${E}`] && this.utils && this.utils.hasLoadedNamespace && !this.utils.hasLoadedNamespace(l) && (kg[`${v[0]}-${E}`] = !0, this.logger.warn(`key "${i}" for languages "${v.join(", ")}" won't get resolved as namespace "${l}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), v.forEach((y) => {
          if (this.isValidLookup(r))
            return;
          a = y;
          const h = [f];
          if (this.i18nFormat && this.i18nFormat.addLookupKeys)
            this.i18nFormat.addLookupKeys(h, f, y, E, n);
          else {
            let x;
            d && (x = this.pluralResolver.getSuffix(y, n.count, n));
            const N = `${this.options.pluralSeparator}zero`, k = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
            if (d && (h.push(f + x), n.ordinal && x.indexOf(k) === 0 && h.push(f + x.replace(k, this.options.pluralSeparator)), p && h.push(f + N)), m) {
              const R = `${f}${this.options.contextSeparator}${n.context}`;
              h.push(R), d && (h.push(R + x), n.ordinal && x.indexOf(k) === 0 && h.push(R + x.replace(k, this.options.pluralSeparator)), p && h.push(R + N));
            }
          }
          let g;
          for (; g = h.pop(); )
            this.isValidLookup(r) || (o = g, r = this.getResource(y, E, g, n));
        }));
      });
    }), {
      res: r,
      usedKey: i,
      exactUsedKey: o,
      usedLng: a,
      usedNS: l
    };
  }
  isValidLookup(t) {
    return t !== void 0 && !(!this.options.returnNull && t === null) && !(!this.options.returnEmptyString && t === "");
  }
  getResource(t, n, r) {
    let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
    return this.i18nFormat && this.i18nFormat.getResource ? this.i18nFormat.getResource(t, n, r, i) : this.resourceStore.getResource(t, n, r, i);
  }
  getUsedParamsDetails() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    const n = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"], r = t.replace && typeof t.replace != "string";
    let i = r ? t.replace : t;
    if (r && typeof t.count < "u" && (i.count = t.count), this.options.interpolation.defaultVariables && (i = {
      ...this.options.interpolation.defaultVariables,
      ...i
    }), !r) {
      i = {
        ...i
      };
      for (const o of n)
        delete i[o];
    }
    return i;
  }
  static hasDefaultValue(t) {
    const n = "defaultValue";
    for (const r in t)
      if (Object.prototype.hasOwnProperty.call(t, r) && n === r.substring(0, n.length) && t[r] !== void 0)
        return !0;
    return !1;
  }
}
function xu(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
class Eg {
  constructor(t) {
    this.options = t, this.supportedLngs = this.options.supportedLngs || !1, this.logger = sn.create("languageUtils");
  }
  getScriptPartFromCode(t) {
    if (t = _l(t), !t || t.indexOf("-") < 0)
      return null;
    const n = t.split("-");
    return n.length === 2 || (n.pop(), n[n.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(n.join("-"));
  }
  getLanguagePartFromCode(t) {
    if (t = _l(t), !t || t.indexOf("-") < 0)
      return t;
    const n = t.split("-");
    return this.formatLanguageCode(n[0]);
  }
  formatLanguageCode(t) {
    if (typeof t == "string" && t.indexOf("-") > -1) {
      const n = ["hans", "hant", "latn", "cyrl", "cans", "mong", "arab"];
      let r = t.split("-");
      return this.options.lowerCaseLng ? r = r.map((i) => i.toLowerCase()) : r.length === 2 ? (r[0] = r[0].toLowerCase(), r[1] = r[1].toUpperCase(), n.indexOf(r[1].toLowerCase()) > -1 && (r[1] = xu(r[1].toLowerCase()))) : r.length === 3 && (r[0] = r[0].toLowerCase(), r[1].length === 2 && (r[1] = r[1].toUpperCase()), r[0] !== "sgn" && r[2].length === 2 && (r[2] = r[2].toUpperCase()), n.indexOf(r[1].toLowerCase()) > -1 && (r[1] = xu(r[1].toLowerCase())), n.indexOf(r[2].toLowerCase()) > -1 && (r[2] = xu(r[2].toLowerCase()))), r.join("-");
    }
    return this.options.cleanCode || this.options.lowerCaseLng ? t.toLowerCase() : t;
  }
  isSupportedCode(t) {
    return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (t = this.getLanguagePartFromCode(t)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(t) > -1;
  }
  getBestMatchFromCodes(t) {
    if (!t)
      return null;
    let n;
    return t.forEach((r) => {
      if (n)
        return;
      const i = this.formatLanguageCode(r);
      (!this.options.supportedLngs || this.isSupportedCode(i)) && (n = i);
    }), !n && this.options.supportedLngs && t.forEach((r) => {
      if (n)
        return;
      const i = this.getLanguagePartFromCode(r);
      if (this.isSupportedCode(i))
        return n = i;
      n = this.options.supportedLngs.find((o) => {
        if (o === i)
          return o;
        if (!(o.indexOf("-") < 0 && i.indexOf("-") < 0) && o.indexOf(i) === 0)
          return o;
      });
    }), n || (n = this.getFallbackCodes(this.options.fallbackLng)[0]), n;
  }
  getFallbackCodes(t, n) {
    if (!t)
      return [];
    if (typeof t == "function" && (t = t(n)), typeof t == "string" && (t = [t]), Object.prototype.toString.apply(t) === "[object Array]")
      return t;
    if (!n)
      return t.default || [];
    let r = t[n];
    return r || (r = t[this.getScriptPartFromCode(n)]), r || (r = t[this.formatLanguageCode(n)]), r || (r = t[this.getLanguagePartFromCode(n)]), r || (r = t.default), r || [];
  }
  toResolveHierarchy(t, n) {
    const r = this.getFallbackCodes(n || this.options.fallbackLng || [], t), i = [], o = (a) => {
      a && (this.isSupportedCode(a) ? i.push(a) : this.logger.warn(`rejecting language code not found in supportedLngs: ${a}`));
    };
    return typeof t == "string" && (t.indexOf("-") > -1 || t.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && o(this.formatLanguageCode(t)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && o(this.getScriptPartFromCode(t)), this.options.load !== "currentOnly" && o(this.getLanguagePartFromCode(t))) : typeof t == "string" && o(this.formatLanguageCode(t)), r.forEach((a) => {
      i.indexOf(a) < 0 && o(this.formatLanguageCode(a));
    }), i;
  }
}
let BL = [{
  lngs: ["ach", "ak", "am", "arn", "br", "fil", "gun", "ln", "mfe", "mg", "mi", "oc", "pt", "pt-BR", "tg", "tl", "ti", "tr", "uz", "wa"],
  nr: [1, 2],
  fc: 1
}, {
  lngs: ["af", "an", "ast", "az", "bg", "bn", "ca", "da", "de", "dev", "el", "en", "eo", "es", "et", "eu", "fi", "fo", "fur", "fy", "gl", "gu", "ha", "hi", "hu", "hy", "ia", "it", "kk", "kn", "ku", "lb", "mai", "ml", "mn", "mr", "nah", "nap", "nb", "ne", "nl", "nn", "no", "nso", "pa", "pap", "pms", "ps", "pt-PT", "rm", "sco", "se", "si", "so", "son", "sq", "sv", "sw", "ta", "te", "tk", "ur", "yo"],
  nr: [1, 2],
  fc: 2
}, {
  lngs: ["ay", "bo", "cgg", "fa", "ht", "id", "ja", "jbo", "ka", "km", "ko", "ky", "lo", "ms", "sah", "su", "th", "tt", "ug", "vi", "wo", "zh"],
  nr: [1],
  fc: 3
}, {
  lngs: ["be", "bs", "cnr", "dz", "hr", "ru", "sr", "uk"],
  nr: [1, 2, 5],
  fc: 4
}, {
  lngs: ["ar"],
  nr: [0, 1, 2, 3, 11, 100],
  fc: 5
}, {
  lngs: ["cs", "sk"],
  nr: [1, 2, 5],
  fc: 6
}, {
  lngs: ["csb", "pl"],
  nr: [1, 2, 5],
  fc: 7
}, {
  lngs: ["cy"],
  nr: [1, 2, 3, 8],
  fc: 8
}, {
  lngs: ["fr"],
  nr: [1, 2],
  fc: 9
}, {
  lngs: ["ga"],
  nr: [1, 2, 3, 7, 11],
  fc: 10
}, {
  lngs: ["gd"],
  nr: [1, 2, 3, 20],
  fc: 11
}, {
  lngs: ["is"],
  nr: [1, 2],
  fc: 12
}, {
  lngs: ["jv"],
  nr: [0, 1],
  fc: 13
}, {
  lngs: ["kw"],
  nr: [1, 2, 3, 4],
  fc: 14
}, {
  lngs: ["lt"],
  nr: [1, 2, 10],
  fc: 15
}, {
  lngs: ["lv"],
  nr: [1, 2, 0],
  fc: 16
}, {
  lngs: ["mk"],
  nr: [1, 2],
  fc: 17
}, {
  lngs: ["mnk"],
  nr: [0, 1, 2],
  fc: 18
}, {
  lngs: ["mt"],
  nr: [1, 2, 11, 20],
  fc: 19
}, {
  lngs: ["or"],
  nr: [2, 1],
  fc: 2
}, {
  lngs: ["ro"],
  nr: [1, 2, 20],
  fc: 20
}, {
  lngs: ["sl"],
  nr: [5, 1, 2, 3],
  fc: 21
}, {
  lngs: ["he", "iw"],
  nr: [1, 2, 20, 21],
  fc: 22
}], VL = {
  1: function(e) {
    return +(e > 1);
  },
  2: function(e) {
    return +(e != 1);
  },
  3: function(e) {
    return 0;
  },
  4: function(e) {
    return e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2;
  },
  5: function(e) {
    return e == 0 ? 0 : e == 1 ? 1 : e == 2 ? 2 : e % 100 >= 3 && e % 100 <= 10 ? 3 : e % 100 >= 11 ? 4 : 5;
  },
  6: function(e) {
    return e == 1 ? 0 : e >= 2 && e <= 4 ? 1 : 2;
  },
  7: function(e) {
    return e == 1 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2;
  },
  8: function(e) {
    return e == 1 ? 0 : e == 2 ? 1 : e != 8 && e != 11 ? 2 : 3;
  },
  9: function(e) {
    return +(e >= 2);
  },
  10: function(e) {
    return e == 1 ? 0 : e == 2 ? 1 : e < 7 ? 2 : e < 11 ? 3 : 4;
  },
  11: function(e) {
    return e == 1 || e == 11 ? 0 : e == 2 || e == 12 ? 1 : e > 2 && e < 20 ? 2 : 3;
  },
  12: function(e) {
    return +(e % 10 != 1 || e % 100 == 11);
  },
  13: function(e) {
    return +(e !== 0);
  },
  14: function(e) {
    return e == 1 ? 0 : e == 2 ? 1 : e == 3 ? 2 : 3;
  },
  15: function(e) {
    return e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2;
  },
  16: function(e) {
    return e % 10 == 1 && e % 100 != 11 ? 0 : e !== 0 ? 1 : 2;
  },
  17: function(e) {
    return e == 1 || e % 10 == 1 && e % 100 != 11 ? 0 : 1;
  },
  18: function(e) {
    return e == 0 ? 0 : e == 1 ? 1 : 2;
  },
  19: function(e) {
    return e == 1 ? 0 : e == 0 || e % 100 > 1 && e % 100 < 11 ? 1 : e % 100 > 10 && e % 100 < 20 ? 2 : 3;
  },
  20: function(e) {
    return e == 1 ? 0 : e == 0 || e % 100 > 0 && e % 100 < 20 ? 1 : 2;
  },
  21: function(e) {
    return e % 100 == 1 ? 1 : e % 100 == 2 ? 2 : e % 100 == 3 || e % 100 == 4 ? 3 : 0;
  },
  22: function(e) {
    return e == 1 ? 0 : e == 2 ? 1 : (e < 0 || e > 10) && e % 10 == 0 ? 2 : 3;
  }
};
const HL = ["v1", "v2", "v3"], WL = ["v4"], Sg = {
  zero: 0,
  one: 1,
  two: 2,
  few: 3,
  many: 4,
  other: 5
};
function qL() {
  const e = {};
  return BL.forEach((t) => {
    t.lngs.forEach((n) => {
      e[n] = {
        numbers: t.nr,
        plurals: VL[t.fc]
      };
    });
  }), e;
}
class GL {
  constructor(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    this.languageUtils = t, this.options = n, this.logger = sn.create("pluralResolver"), (!this.options.compatibilityJSON || WL.includes(this.options.compatibilityJSON)) && (typeof Intl > "u" || !Intl.PluralRules) && (this.options.compatibilityJSON = "v3", this.logger.error("Your environment seems not to be Intl API compatible, use an Intl.PluralRules polyfill. Will fallback to the compatibilityJSON v3 format handling.")), this.rules = qL();
  }
  addRule(t, n) {
    this.rules[t] = n;
  }
  getRule(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (this.shouldUseIntlApi())
      try {
        return new Intl.PluralRules(_l(t), {
          type: n.ordinal ? "ordinal" : "cardinal"
        });
      } catch {
        return;
      }
    return this.rules[t] || this.rules[this.languageUtils.getLanguagePartFromCode(t)];
  }
  needsPlural(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const r = this.getRule(t, n);
    return this.shouldUseIntlApi() ? r && r.resolvedOptions().pluralCategories.length > 1 : r && r.numbers.length > 1;
  }
  getPluralFormsOfKey(t, n) {
    let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    return this.getSuffixes(t, r).map((i) => `${n}${i}`);
  }
  getSuffixes(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const r = this.getRule(t, n);
    return r ? this.shouldUseIntlApi() ? r.resolvedOptions().pluralCategories.sort((i, o) => Sg[i] - Sg[o]).map((i) => `${this.options.prepend}${n.ordinal ? `ordinal${this.options.prepend}` : ""}${i}`) : r.numbers.map((i) => this.getSuffix(t, i, n)) : [];
  }
  getSuffix(t, n) {
    let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    const i = this.getRule(t, r);
    return i ? this.shouldUseIntlApi() ? `${this.options.prepend}${r.ordinal ? `ordinal${this.options.prepend}` : ""}${i.select(n)}` : this.getSuffixRetroCompatible(i, n) : (this.logger.warn(`no plural rule found for: ${t}`), "");
  }
  getSuffixRetroCompatible(t, n) {
    const r = t.noAbs ? t.plurals(n) : t.plurals(Math.abs(n));
    let i = t.numbers[r];
    this.options.simplifyPluralSuffix && t.numbers.length === 2 && t.numbers[0] === 1 && (i === 2 ? i = "plural" : i === 1 && (i = ""));
    const o = () => this.options.prepend && i.toString() ? this.options.prepend + i.toString() : i.toString();
    return this.options.compatibilityJSON === "v1" ? i === 1 ? "" : typeof i == "number" ? `_plural_${i.toString()}` : o() : this.options.compatibilityJSON === "v2" || this.options.simplifyPluralSuffix && t.numbers.length === 2 && t.numbers[0] === 1 ? o() : this.options.prepend && r.toString() ? this.options.prepend + r.toString() : r.toString();
  }
  shouldUseIntlApi() {
    return !HL.includes(this.options.compatibilityJSON);
  }
}
function Cg(e, t, n) {
  let r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : ".", i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !0, o = FL(e, t, n);
  return !o && i && typeof n == "string" && (o = Dl(e, n, r), o === void 0 && (o = Dl(t, n, r))), o;
}
class YL {
  constructor() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    this.logger = sn.create("interpolator"), this.options = t, this.format = t.interpolation && t.interpolation.format || ((n) => n), this.init(t);
  }
  init() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    t.interpolation || (t.interpolation = {
      escapeValue: !0
    });
    const n = t.interpolation;
    this.escape = n.escape !== void 0 ? n.escape : jL, this.escapeValue = n.escapeValue !== void 0 ? n.escapeValue : !0, this.useRawValueToEscape = n.useRawValueToEscape !== void 0 ? n.useRawValueToEscape : !1, this.prefix = n.prefix ? jr(n.prefix) : n.prefixEscaped || "{{", this.suffix = n.suffix ? jr(n.suffix) : n.suffixEscaped || "}}", this.formatSeparator = n.formatSeparator ? n.formatSeparator : n.formatSeparator || ",", this.unescapePrefix = n.unescapeSuffix ? "" : n.unescapePrefix || "-", this.unescapeSuffix = this.unescapePrefix ? "" : n.unescapeSuffix || "", this.nestingPrefix = n.nestingPrefix ? jr(n.nestingPrefix) : n.nestingPrefixEscaped || jr("$t("), this.nestingSuffix = n.nestingSuffix ? jr(n.nestingSuffix) : n.nestingSuffixEscaped || jr(")"), this.nestingOptionsSeparator = n.nestingOptionsSeparator ? n.nestingOptionsSeparator : n.nestingOptionsSeparator || ",", this.maxReplaces = n.maxReplaces ? n.maxReplaces : 1e3, this.alwaysFormat = n.alwaysFormat !== void 0 ? n.alwaysFormat : !1, this.resetRegExp();
  }
  reset() {
    this.options && this.init(this.options);
  }
  resetRegExp() {
    const t = `${this.prefix}(.+?)${this.suffix}`;
    this.regexp = new RegExp(t, "g");
    const n = `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`;
    this.regexpUnescape = new RegExp(n, "g");
    const r = `${this.nestingPrefix}(.+?)${this.nestingSuffix}`;
    this.nestingRegexp = new RegExp(r, "g");
  }
  interpolate(t, n, r, i) {
    let o, a, l;
    const s = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {};
    function u(m) {
      return m.replace(/\$/g, "$$$$");
    }
    const f = (m) => {
      if (m.indexOf(this.formatSeparator) < 0) {
        const h = Cg(n, s, m, this.options.keySeparator, this.options.ignoreJSONStructure);
        return this.alwaysFormat ? this.format(h, void 0, r, {
          ...i,
          ...n,
          interpolationkey: m
        }) : h;
      }
      const v = m.split(this.formatSeparator), E = v.shift().trim(), y = v.join(this.formatSeparator).trim();
      return this.format(Cg(n, s, E, this.options.keySeparator, this.options.ignoreJSONStructure), y, r, {
        ...i,
        ...n,
        interpolationkey: E
      });
    };
    this.resetRegExp();
    const c = i && i.missingInterpolationHandler || this.options.missingInterpolationHandler, d = i && i.interpolation && i.interpolation.skipOnVariables !== void 0 ? i.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
    return [{
      regex: this.regexpUnescape,
      safeValue: (m) => u(m)
    }, {
      regex: this.regexp,
      safeValue: (m) => this.escapeValue ? u(this.escape(m)) : u(m)
    }].forEach((m) => {
      for (l = 0; o = m.regex.exec(t); ) {
        const v = o[1].trim();
        if (a = f(v), a === void 0)
          if (typeof c == "function") {
            const y = c(t, o, i);
            a = typeof y == "string" ? y : "";
          } else if (i && Object.prototype.hasOwnProperty.call(i, v))
            a = "";
          else if (d) {
            a = o[0];
            continue;
          } else
            this.logger.warn(`missed to pass in variable ${v} for interpolating ${t}`), a = "";
        else
          typeof a != "string" && !this.useRawValueToEscape && (a = wg(a));
        const E = m.safeValue(a);
        if (t = t.replace(o[0], E), d ? (m.regex.lastIndex += a.length, m.regex.lastIndex -= o[0].length) : m.regex.lastIndex = 0, l++, l >= this.maxReplaces)
          break;
      }
    }), t;
  }
  nest(t, n) {
    let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i, o, a;
    function l(s, u) {
      const f = this.nestingOptionsSeparator;
      if (s.indexOf(f) < 0)
        return s;
      const c = s.split(new RegExp(`${f}[ ]*{`));
      let d = `{${c[1]}`;
      s = c[0], d = this.interpolate(d, a);
      const p = d.match(/'/g), m = d.match(/"/g);
      (p && p.length % 2 === 0 && !m || m.length % 2 !== 0) && (d = d.replace(/'/g, '"'));
      try {
        a = JSON.parse(d), u && (a = {
          ...u,
          ...a
        });
      } catch (v) {
        return this.logger.warn(`failed parsing options string in nesting for key ${s}`, v), `${s}${f}${d}`;
      }
      return delete a.defaultValue, s;
    }
    for (; i = this.nestingRegexp.exec(t); ) {
      let s = [];
      a = {
        ...r
      }, a = a.replace && typeof a.replace != "string" ? a.replace : a, a.applyPostProcessor = !1, delete a.defaultValue;
      let u = !1;
      if (i[0].indexOf(this.formatSeparator) !== -1 && !/{.*}/.test(i[1])) {
        const f = i[1].split(this.formatSeparator).map((c) => c.trim());
        i[1] = f.shift(), s = f, u = !0;
      }
      if (o = n(l.call(this, i[1].trim(), a), a), o && i[0] === t && typeof o != "string")
        return o;
      typeof o != "string" && (o = wg(o)), o || (this.logger.warn(`missed to resolve ${i[1]} for nesting ${t}`), o = ""), u && (o = s.reduce((f, c) => this.format(f, c, r.lng, {
        ...r,
        interpolationkey: i[1].trim()
      }), o.trim())), t = t.replace(i[0], o), this.regexp.lastIndex = 0;
    }
    return t;
  }
}
function KL(e) {
  let t = e.toLowerCase().trim();
  const n = {};
  if (e.indexOf("(") > -1) {
    const r = e.split("(");
    t = r[0].toLowerCase().trim();
    const i = r[1].substring(0, r[1].length - 1);
    t === "currency" && i.indexOf(":") < 0 ? n.currency || (n.currency = i.trim()) : t === "relativetime" && i.indexOf(":") < 0 ? n.range || (n.range = i.trim()) : i.split(";").forEach((a) => {
      if (!a)
        return;
      const [l, ...s] = a.split(":"), u = s.join(":").trim().replace(/^'+|'+$/g, "");
      n[l.trim()] || (n[l.trim()] = u), u === "false" && (n[l.trim()] = !1), u === "true" && (n[l.trim()] = !0), isNaN(u) || (n[l.trim()] = parseInt(u, 10));
    });
  }
  return {
    formatName: t,
    formatOptions: n
  };
}
function $r(e) {
  const t = {};
  return function(r, i, o) {
    const a = i + JSON.stringify(o);
    let l = t[a];
    return l || (l = e(_l(i), o), t[a] = l), l(r);
  };
}
class QL {
  constructor() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    this.logger = sn.create("formatter"), this.options = t, this.formats = {
      number: $r((n, r) => {
        const i = new Intl.NumberFormat(n, {
          ...r
        });
        return (o) => i.format(o);
      }),
      currency: $r((n, r) => {
        const i = new Intl.NumberFormat(n, {
          ...r,
          style: "currency"
        });
        return (o) => i.format(o);
      }),
      datetime: $r((n, r) => {
        const i = new Intl.DateTimeFormat(n, {
          ...r
        });
        return (o) => i.format(o);
      }),
      relativetime: $r((n, r) => {
        const i = new Intl.RelativeTimeFormat(n, {
          ...r
        });
        return (o) => i.format(o, r.range || "day");
      }),
      list: $r((n, r) => {
        const i = new Intl.ListFormat(n, {
          ...r
        });
        return (o) => i.format(o);
      })
    }, this.init(t);
  }
  init(t) {
    const r = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
      interpolation: {}
    }).interpolation;
    this.formatSeparator = r.formatSeparator ? r.formatSeparator : r.formatSeparator || ",";
  }
  add(t, n) {
    this.formats[t.toLowerCase().trim()] = n;
  }
  addCached(t, n) {
    this.formats[t.toLowerCase().trim()] = $r(n);
  }
  format(t, n, r) {
    let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
    return n.split(this.formatSeparator).reduce((l, s) => {
      const {
        formatName: u,
        formatOptions: f
      } = KL(s);
      if (this.formats[u]) {
        let c = l;
        try {
          const d = i && i.formatParams && i.formatParams[i.interpolationkey] || {}, p = d.locale || d.lng || i.locale || i.lng || r;
          c = this.formats[u](l, p, {
            ...f,
            ...i,
            ...d
          });
        } catch (d) {
          this.logger.warn(d);
        }
        return c;
      } else
        this.logger.warn(`there was no format function for ${u}`);
      return l;
    }, t);
  }
}
function XL(e, t) {
  e.pending[t] !== void 0 && (delete e.pending[t], e.pendingCount--);
}
class ZL extends ms {
  constructor(t, n, r) {
    let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {};
    super(), this.backend = t, this.store = n, this.services = r, this.languageUtils = r.languageUtils, this.options = i, this.logger = sn.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = i.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = i.maxRetries >= 0 ? i.maxRetries : 5, this.retryTimeout = i.retryTimeout >= 1 ? i.retryTimeout : 350, this.state = {}, this.queue = [], this.backend && this.backend.init && this.backend.init(r, i.backend, i);
  }
  queueLoad(t, n, r, i) {
    const o = {}, a = {}, l = {}, s = {};
    return t.forEach((u) => {
      let f = !0;
      n.forEach((c) => {
        const d = `${u}|${c}`;
        !r.reload && this.store.hasResourceBundle(u, c) ? this.state[d] = 2 : this.state[d] < 0 || (this.state[d] === 1 ? a[d] === void 0 && (a[d] = !0) : (this.state[d] = 1, f = !1, a[d] === void 0 && (a[d] = !0), o[d] === void 0 && (o[d] = !0), s[c] === void 0 && (s[c] = !0)));
      }), f || (l[u] = !0);
    }), (Object.keys(o).length || Object.keys(a).length) && this.queue.push({
      pending: a,
      pendingCount: Object.keys(a).length,
      loaded: {},
      errors: [],
      callback: i
    }), {
      toLoad: Object.keys(o),
      pending: Object.keys(a),
      toLoadLanguages: Object.keys(l),
      toLoadNamespaces: Object.keys(s)
    };
  }
  loaded(t, n, r) {
    const i = t.split("|"), o = i[0], a = i[1];
    n && this.emit("failedLoading", o, a, n), r && this.store.addResourceBundle(o, a, r), this.state[t] = n ? -1 : 2;
    const l = {};
    this.queue.forEach((s) => {
      ML(s.loaded, [o], a), XL(s, t), n && s.errors.push(n), s.pendingCount === 0 && !s.done && (Object.keys(s.loaded).forEach((u) => {
        l[u] || (l[u] = {});
        const f = s.loaded[u];
        f.length && f.forEach((c) => {
          l[u][c] === void 0 && (l[u][c] = !0);
        });
      }), s.done = !0, s.errors.length ? s.callback(s.errors) : s.callback());
    }), this.emit("loaded", l), this.queue = this.queue.filter((s) => !s.done);
  }
  read(t, n, r) {
    let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0, o = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : this.retryTimeout, a = arguments.length > 5 ? arguments[5] : void 0;
    if (!t.length)
      return a(null, {});
    if (this.readingCalls >= this.maxParallelReads) {
      this.waitingReads.push({
        lng: t,
        ns: n,
        fcName: r,
        tried: i,
        wait: o,
        callback: a
      });
      return;
    }
    this.readingCalls++;
    const l = (u, f) => {
      if (this.readingCalls--, this.waitingReads.length > 0) {
        const c = this.waitingReads.shift();
        this.read(c.lng, c.ns, c.fcName, c.tried, c.wait, c.callback);
      }
      if (u && f && i < this.maxRetries) {
        setTimeout(() => {
          this.read.call(this, t, n, r, i + 1, o * 2, a);
        }, o);
        return;
      }
      a(u, f);
    }, s = this.backend[r].bind(this.backend);
    if (s.length === 2) {
      try {
        const u = s(t, n);
        u && typeof u.then == "function" ? u.then((f) => l(null, f)).catch(l) : l(null, u);
      } catch (u) {
        l(u);
      }
      return;
    }
    return s(t, n, l);
  }
  prepareLoading(t, n) {
    let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = arguments.length > 3 ? arguments[3] : void 0;
    if (!this.backend)
      return this.logger.warn("No backend was added via i18next.use. Will not load resources."), i && i();
    typeof t == "string" && (t = this.languageUtils.toResolveHierarchy(t)), typeof n == "string" && (n = [n]);
    const o = this.queueLoad(t, n, r, i);
    if (!o.toLoad.length)
      return o.pending.length || i(), null;
    o.toLoad.forEach((a) => {
      this.loadOne(a);
    });
  }
  load(t, n, r) {
    this.prepareLoading(t, n, {}, r);
  }
  reload(t, n, r) {
    this.prepareLoading(t, n, {
      reload: !0
    }, r);
  }
  loadOne(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    const r = t.split("|"), i = r[0], o = r[1];
    this.read(i, o, "read", void 0, void 0, (a, l) => {
      a && this.logger.warn(`${n}loading namespace ${o} for language ${i} failed`, a), !a && l && this.logger.log(`${n}loaded namespace ${o} for language ${i}`, l), this.loaded(t, a, l);
    });
  }
  saveMissing(t, n, r, i, o) {
    let a = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : {}, l = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : () => {
    };
    if (this.services.utils && this.services.utils.hasLoadedNamespace && !this.services.utils.hasLoadedNamespace(n)) {
      this.logger.warn(`did not save key "${r}" as the namespace "${n}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
      return;
    }
    if (!(r == null || r === "")) {
      if (this.backend && this.backend.create) {
        const s = {
          ...a,
          isUpdate: o
        }, u = this.backend.create.bind(this.backend);
        if (u.length < 6)
          try {
            let f;
            u.length === 5 ? f = u(t, n, r, i, s) : f = u(t, n, r, i), f && typeof f.then == "function" ? f.then((c) => l(null, c)).catch(l) : l(null, f);
          } catch (f) {
            l(f);
          }
        else
          u(t, n, r, i, l, s);
      }
      !t || !t[0] || this.store.addResource(t[0], n, r, i);
    }
  }
}
function Pg() {
  return {
    debug: !1,
    initImmediate: !0,
    ns: ["translation"],
    defaultNS: ["translation"],
    fallbackLng: ["dev"],
    fallbackNS: !1,
    supportedLngs: !1,
    nonExplicitSupportedLngs: !1,
    load: "all",
    preload: !1,
    simplifyPluralSuffix: !0,
    keySeparator: ".",
    nsSeparator: ":",
    pluralSeparator: "_",
    contextSeparator: "_",
    partialBundledLanguages: !1,
    saveMissing: !1,
    updateMissing: !1,
    saveMissingTo: "fallback",
    saveMissingPlurals: !0,
    missingKeyHandler: !1,
    missingInterpolationHandler: !1,
    postProcess: !1,
    postProcessPassResolved: !1,
    returnNull: !1,
    returnEmptyString: !0,
    returnObjects: !1,
    joinArrays: !1,
    returnedObjectHandler: !1,
    parseMissingKeyHandler: !1,
    appendNamespaceToMissingKey: !1,
    appendNamespaceToCIMode: !1,
    overloadTranslationOptionHandler: function(t) {
      let n = {};
      if (typeof t[1] == "object" && (n = t[1]), typeof t[1] == "string" && (n.defaultValue = t[1]), typeof t[2] == "string" && (n.tDescription = t[2]), typeof t[2] == "object" || typeof t[3] == "object") {
        const r = t[3] || t[2];
        Object.keys(r).forEach((i) => {
          n[i] = r[i];
        });
      }
      return n;
    },
    interpolation: {
      escapeValue: !0,
      format: (e) => e,
      prefix: "{{",
      suffix: "}}",
      formatSeparator: ",",
      unescapePrefix: "-",
      nestingPrefix: "$t(",
      nestingSuffix: ")",
      nestingOptionsSeparator: ",",
      maxReplaces: 1e3,
      skipOnVariables: !0
    }
  };
}
function Ng(e) {
  return typeof e.ns == "string" && (e.ns = [e.ns]), typeof e.fallbackLng == "string" && (e.fallbackLng = [e.fallbackLng]), typeof e.fallbackNS == "string" && (e.fallbackNS = [e.fallbackNS]), e.supportedLngs && e.supportedLngs.indexOf("cimode") < 0 && (e.supportedLngs = e.supportedLngs.concat(["cimode"])), e;
}
function Pa() {
}
function JL(e) {
  Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach((n) => {
    typeof e[n] == "function" && (e[n] = e[n].bind(e));
  });
}
class To extends ms {
  constructor() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0;
    if (super(), this.options = Ng(t), this.services = {}, this.logger = sn, this.modules = {
      external: []
    }, JL(this), n && !this.isInitialized && !t.isClone) {
      if (!this.options.initImmediate)
        return this.init(t, n), this;
      setTimeout(() => {
        this.init(t, n);
      }, 0);
    }
  }
  init() {
    var t = this;
    let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = arguments.length > 1 ? arguments[1] : void 0;
    typeof n == "function" && (r = n, n = {}), !n.defaultNS && n.defaultNS !== !1 && n.ns && (typeof n.ns == "string" ? n.defaultNS = n.ns : n.ns.indexOf("translation") < 0 && (n.defaultNS = n.ns[0]));
    const i = Pg();
    this.options = {
      ...i,
      ...this.options,
      ...Ng(n)
    }, this.options.compatibilityAPI !== "v1" && (this.options.interpolation = {
      ...i.interpolation,
      ...this.options.interpolation
    }), n.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = n.keySeparator), n.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = n.nsSeparator);
    function o(f) {
      return f ? typeof f == "function" ? new f() : f : null;
    }
    if (!this.options.isClone) {
      this.modules.logger ? sn.init(o(this.modules.logger), this.options) : sn.init(null, this.options);
      let f;
      this.modules.formatter ? f = this.modules.formatter : typeof Intl < "u" && (f = QL);
      const c = new Eg(this.options);
      this.store = new xg(this.options.resources, this.options);
      const d = this.services;
      d.logger = sn, d.resourceStore = this.store, d.languageUtils = c, d.pluralResolver = new GL(c, {
        prepend: this.options.pluralSeparator,
        compatibilityJSON: this.options.compatibilityJSON,
        simplifyPluralSuffix: this.options.simplifyPluralSuffix
      }), f && (!this.options.interpolation.format || this.options.interpolation.format === i.interpolation.format) && (d.formatter = o(f), d.formatter.init(d, this.options), this.options.interpolation.format = d.formatter.format.bind(d.formatter)), d.interpolator = new YL(this.options), d.utils = {
        hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
      }, d.backendConnector = new ZL(o(this.modules.backend), d.resourceStore, d, this.options), d.backendConnector.on("*", function(p) {
        for (var m = arguments.length, v = new Array(m > 1 ? m - 1 : 0), E = 1; E < m; E++)
          v[E - 1] = arguments[E];
        t.emit(p, ...v);
      }), this.modules.languageDetector && (d.languageDetector = o(this.modules.languageDetector), d.languageDetector.init && d.languageDetector.init(d, this.options.detection, this.options)), this.modules.i18nFormat && (d.i18nFormat = o(this.modules.i18nFormat), d.i18nFormat.init && d.i18nFormat.init(this)), this.translator = new Ml(this.services, this.options), this.translator.on("*", function(p) {
        for (var m = arguments.length, v = new Array(m > 1 ? m - 1 : 0), E = 1; E < m; E++)
          v[E - 1] = arguments[E];
        t.emit(p, ...v);
      }), this.modules.external.forEach((p) => {
        p.init && p.init(this);
      });
    }
    if (this.format = this.options.interpolation.format, r || (r = Pa), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
      const f = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
      f.length > 0 && f[0] !== "dev" && (this.options.lng = f[0]);
    }
    !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach((f) => {
      this[f] = function() {
        return t.store[f](...arguments);
      };
    }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach((f) => {
      this[f] = function() {
        return t.store[f](...arguments), t;
      };
    });
    const s = $i(), u = () => {
      const f = (c, d) => {
        this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), s.resolve(d), r(c, d);
      };
      if (this.languages && this.options.compatibilityAPI !== "v1" && !this.isInitialized)
        return f(null, this.t.bind(this));
      this.changeLanguage(this.options.lng, f);
    };
    return this.options.resources || !this.options.initImmediate ? u() : setTimeout(u, 0), s;
  }
  loadResources(t) {
    let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Pa;
    const i = typeof t == "string" ? t : this.language;
    if (typeof t == "function" && (r = t), !this.options.resources || this.options.partialBundledLanguages) {
      if (i && i.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0))
        return r();
      const o = [], a = (l) => {
        if (!l || l === "cimode")
          return;
        this.services.languageUtils.toResolveHierarchy(l).forEach((u) => {
          u !== "cimode" && o.indexOf(u) < 0 && o.push(u);
        });
      };
      i ? a(i) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((s) => a(s)), this.options.preload && this.options.preload.forEach((l) => a(l)), this.services.backendConnector.load(o, this.options.ns, (l) => {
        !l && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language), r(l);
      });
    } else
      r(null);
  }
  reloadResources(t, n, r) {
    const i = $i();
    return t || (t = this.languages), n || (n = this.options.ns), r || (r = Pa), this.services.backendConnector.reload(t, n, (o) => {
      i.resolve(), r(o);
    }), i;
  }
  use(t) {
    if (!t)
      throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
    if (!t.type)
      throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
    return t.type === "backend" && (this.modules.backend = t), (t.type === "logger" || t.log && t.warn && t.error) && (this.modules.logger = t), t.type === "languageDetector" && (this.modules.languageDetector = t), t.type === "i18nFormat" && (this.modules.i18nFormat = t), t.type === "postProcessor" && bw.addPostProcessor(t), t.type === "formatter" && (this.modules.formatter = t), t.type === "3rdParty" && this.modules.external.push(t), this;
  }
  setResolvedLanguage(t) {
    if (!(!t || !this.languages) && !(["cimode", "dev"].indexOf(t) > -1))
      for (let n = 0; n < this.languages.length; n++) {
        const r = this.languages[n];
        if (!(["cimode", "dev"].indexOf(r) > -1) && this.store.hasLanguageSomeTranslations(r)) {
          this.resolvedLanguage = r;
          break;
        }
      }
  }
  changeLanguage(t, n) {
    var r = this;
    this.isLanguageChangingTo = t;
    const i = $i();
    this.emit("languageChanging", t);
    const o = (s) => {
      this.language = s, this.languages = this.services.languageUtils.toResolveHierarchy(s), this.resolvedLanguage = void 0, this.setResolvedLanguage(s);
    }, a = (s, u) => {
      u ? (o(u), this.translator.changeLanguage(u), this.isLanguageChangingTo = void 0, this.emit("languageChanged", u), this.logger.log("languageChanged", u)) : this.isLanguageChangingTo = void 0, i.resolve(function() {
        return r.t(...arguments);
      }), n && n(s, function() {
        return r.t(...arguments);
      });
    }, l = (s) => {
      !t && !s && this.services.languageDetector && (s = []);
      const u = typeof s == "string" ? s : this.services.languageUtils.getBestMatchFromCodes(s);
      u && (this.language || o(u), this.translator.language || this.translator.changeLanguage(u), this.services.languageDetector && this.services.languageDetector.cacheUserLanguage && this.services.languageDetector.cacheUserLanguage(u)), this.loadResources(u, (f) => {
        a(f, u);
      });
    };
    return !t && this.services.languageDetector && !this.services.languageDetector.async ? l(this.services.languageDetector.detect()) : !t && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(l) : this.services.languageDetector.detect(l) : l(t), i;
  }
  getFixedT(t, n, r) {
    var i = this;
    const o = function(a, l) {
      let s;
      if (typeof l != "object") {
        for (var u = arguments.length, f = new Array(u > 2 ? u - 2 : 0), c = 2; c < u; c++)
          f[c - 2] = arguments[c];
        s = i.options.overloadTranslationOptionHandler([a, l].concat(f));
      } else
        s = {
          ...l
        };
      s.lng = s.lng || o.lng, s.lngs = s.lngs || o.lngs, s.ns = s.ns || o.ns, s.keyPrefix = s.keyPrefix || r || o.keyPrefix;
      const d = i.options.keySeparator || ".";
      let p;
      return s.keyPrefix && Array.isArray(a) ? p = a.map((m) => `${s.keyPrefix}${d}${m}`) : p = s.keyPrefix ? `${s.keyPrefix}${d}${a}` : a, i.t(p, s);
    };
    return typeof t == "string" ? o.lng = t : o.lngs = t, o.ns = n, o.keyPrefix = r, o;
  }
  t() {
    return this.translator && this.translator.translate(...arguments);
  }
  exists() {
    return this.translator && this.translator.exists(...arguments);
  }
  setDefaultNamespace(t) {
    this.options.defaultNS = t;
  }
  hasLoadedNamespace(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (!this.isInitialized)
      return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
    if (!this.languages || !this.languages.length)
      return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
    const r = n.lng || this.resolvedLanguage || this.languages[0], i = this.options ? this.options.fallbackLng : !1, o = this.languages[this.languages.length - 1];
    if (r.toLowerCase() === "cimode")
      return !0;
    const a = (l, s) => {
      const u = this.services.backendConnector.state[`${l}|${s}`];
      return u === -1 || u === 2;
    };
    if (n.precheck) {
      const l = n.precheck(this, a);
      if (l !== void 0)
        return l;
    }
    return !!(this.hasResourceBundle(r, t) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || a(r, t) && (!i || a(o, t)));
  }
  loadNamespaces(t, n) {
    const r = $i();
    return this.options.ns ? (typeof t == "string" && (t = [t]), t.forEach((i) => {
      this.options.ns.indexOf(i) < 0 && this.options.ns.push(i);
    }), this.loadResources((i) => {
      r.resolve(), n && n(i);
    }), r) : (n && n(), Promise.resolve());
  }
  loadLanguages(t, n) {
    const r = $i();
    typeof t == "string" && (t = [t]);
    const i = this.options.preload || [], o = t.filter((a) => i.indexOf(a) < 0);
    return o.length ? (this.options.preload = i.concat(o), this.loadResources((a) => {
      r.resolve(), n && n(a);
    }), r) : (n && n(), Promise.resolve());
  }
  dir(t) {
    if (t || (t = this.resolvedLanguage || (this.languages && this.languages.length > 0 ? this.languages[0] : this.language)), !t)
      return "rtl";
    const n = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"], r = this.services && this.services.languageUtils || new Eg(Pg());
    return n.indexOf(r.getLanguagePartFromCode(t)) > -1 || t.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
  }
  static createInstance() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0;
    return new To(t, n);
  }
  cloneInstance() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Pa;
    const r = t.forkResourceStore;
    r && delete t.forkResourceStore;
    const i = {
      ...this.options,
      ...t,
      isClone: !0
    }, o = new To(i);
    return (t.debug !== void 0 || t.prefix !== void 0) && (o.logger = o.logger.clone(t)), ["store", "services", "language"].forEach((l) => {
      o[l] = this[l];
    }), o.services = {
      ...this.services
    }, o.services.utils = {
      hasLoadedNamespace: o.hasLoadedNamespace.bind(o)
    }, r && (o.store = new xg(this.store.data, i), o.services.resourceStore = o.store), o.translator = new Ml(o.services, i), o.translator.on("*", function(l) {
      for (var s = arguments.length, u = new Array(s > 1 ? s - 1 : 0), f = 1; f < s; f++)
        u[f - 1] = arguments[f];
      o.emit(l, ...u);
    }), o.init(i, n), o.translator.options = i, o.translator.backendConnector.services.utils = {
      hasLoadedNamespace: o.hasLoadedNamespace.bind(o)
    }, o;
  }
  toJSON() {
    return {
      options: this.options,
      store: this.store,
      language: this.language,
      languages: this.languages,
      resolvedLanguage: this.resolvedLanguage
    };
  }
}
const Xe = To.createInstance();
Xe.createInstance = To.createInstance;
Xe.createInstance;
Xe.dir;
Xe.init;
Xe.loadResources;
Xe.reloadResources;
Xe.use;
Xe.changeLanguage;
Xe.getFixedT;
Xe.t;
Xe.exists;
Xe.setDefaultNamespace;
Xe.hasLoadedNamespace;
Xe.loadNamespaces;
Xe.loadLanguages;
function _c(e) {
  "@babel/helpers - typeof";
  return _c = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _c(e);
}
var xw = [], eR = xw.forEach, tR = xw.slice;
function Mc(e) {
  return eR.call(tR.call(arguments, 1), function(t) {
    if (t)
      for (var n in t)
        e[n] === void 0 && (e[n] = t[n]);
  }), e;
}
function kw() {
  return typeof XMLHttpRequest == "function" || (typeof XMLHttpRequest > "u" ? "undefined" : _c(XMLHttpRequest)) === "object";
}
function nR(e) {
  return !!e && typeof e.then == "function";
}
function rR(e) {
  return nR(e) ? e : Promise.resolve(e);
}
function iR(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Fc = { exports: {} }, Na = { exports: {} }, Og;
function oR() {
  return Og || (Og = 1, function(e, t) {
    var n = typeof globalThis < "u" && globalThis || typeof self < "u" && self || typeof bn < "u" && bn, r = function() {
      function o() {
        this.fetch = !1, this.DOMException = n.DOMException;
      }
      return o.prototype = n, new o();
    }();
    (function(o) {
      (function(a) {
        var l = typeof o < "u" && o || typeof self < "u" && self || typeof l < "u" && l, s = {
          searchParams: "URLSearchParams" in l,
          iterable: "Symbol" in l && "iterator" in Symbol,
          blob: "FileReader" in l && "Blob" in l && function() {
            try {
              return new Blob(), !0;
            } catch {
              return !1;
            }
          }(),
          formData: "FormData" in l,
          arrayBuffer: "ArrayBuffer" in l
        };
        function u(C) {
          return C && DataView.prototype.isPrototypeOf(C);
        }
        if (s.arrayBuffer)
          var f = [
            "[object Int8Array]",
            "[object Uint8Array]",
            "[object Uint8ClampedArray]",
            "[object Int16Array]",
            "[object Uint16Array]",
            "[object Int32Array]",
            "[object Uint32Array]",
            "[object Float32Array]",
            "[object Float64Array]"
          ], c = ArrayBuffer.isView || function(C) {
            return C && f.indexOf(Object.prototype.toString.call(C)) > -1;
          };
        function d(C) {
          if (typeof C != "string" && (C = String(C)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(C) || C === "")
            throw new TypeError('Invalid character in header field name: "' + C + '"');
          return C.toLowerCase();
        }
        function p(C) {
          return typeof C != "string" && (C = String(C)), C;
        }
        function m(C) {
          var D = {
            next: function() {
              var U = C.shift();
              return { done: U === void 0, value: U };
            }
          };
          return s.iterable && (D[Symbol.iterator] = function() {
            return D;
          }), D;
        }
        function v(C) {
          this.map = {}, C instanceof v ? C.forEach(function(D, U) {
            this.append(U, D);
          }, this) : Array.isArray(C) ? C.forEach(function(D) {
            this.append(D[0], D[1]);
          }, this) : C && Object.getOwnPropertyNames(C).forEach(function(D) {
            this.append(D, C[D]);
          }, this);
        }
        v.prototype.append = function(C, D) {
          C = d(C), D = p(D);
          var U = this.map[C];
          this.map[C] = U ? U + ", " + D : D;
        }, v.prototype.delete = function(C) {
          delete this.map[d(C)];
        }, v.prototype.get = function(C) {
          return C = d(C), this.has(C) ? this.map[C] : null;
        }, v.prototype.has = function(C) {
          return this.map.hasOwnProperty(d(C));
        }, v.prototype.set = function(C, D) {
          this.map[d(C)] = p(D);
        }, v.prototype.forEach = function(C, D) {
          for (var U in this.map)
            this.map.hasOwnProperty(U) && C.call(D, this.map[U], U, this);
        }, v.prototype.keys = function() {
          var C = [];
          return this.forEach(function(D, U) {
            C.push(U);
          }), m(C);
        }, v.prototype.values = function() {
          var C = [];
          return this.forEach(function(D) {
            C.push(D);
          }), m(C);
        }, v.prototype.entries = function() {
          var C = [];
          return this.forEach(function(D, U) {
            C.push([U, D]);
          }), m(C);
        }, s.iterable && (v.prototype[Symbol.iterator] = v.prototype.entries);
        function E(C) {
          if (C.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          C.bodyUsed = !0;
        }
        function y(C) {
          return new Promise(function(D, U) {
            C.onload = function() {
              D(C.result);
            }, C.onerror = function() {
              U(C.error);
            };
          });
        }
        function h(C) {
          var D = new FileReader(), U = y(D);
          return D.readAsArrayBuffer(C), U;
        }
        function g(C) {
          var D = new FileReader(), U = y(D);
          return D.readAsText(C), U;
        }
        function x(C) {
          for (var D = new Uint8Array(C), U = new Array(D.length), _ = 0; _ < D.length; _++)
            U[_] = String.fromCharCode(D[_]);
          return U.join("");
        }
        function N(C) {
          if (C.slice)
            return C.slice(0);
          var D = new Uint8Array(C.byteLength);
          return D.set(new Uint8Array(C)), D.buffer;
        }
        function k() {
          return this.bodyUsed = !1, this._initBody = function(C) {
            this.bodyUsed = this.bodyUsed, this._bodyInit = C, C ? typeof C == "string" ? this._bodyText = C : s.blob && Blob.prototype.isPrototypeOf(C) ? this._bodyBlob = C : s.formData && FormData.prototype.isPrototypeOf(C) ? this._bodyFormData = C : s.searchParams && URLSearchParams.prototype.isPrototypeOf(C) ? this._bodyText = C.toString() : s.arrayBuffer && s.blob && u(C) ? (this._bodyArrayBuffer = N(C.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : s.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(C) || c(C)) ? this._bodyArrayBuffer = N(C) : this._bodyText = C = Object.prototype.toString.call(C) : this._bodyText = "", this.headers.get("content-type") || (typeof C == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : s.searchParams && URLSearchParams.prototype.isPrototypeOf(C) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
          }, s.blob && (this.blob = function() {
            var C = E(this);
            if (C)
              return C;
            if (this._bodyBlob)
              return Promise.resolve(this._bodyBlob);
            if (this._bodyArrayBuffer)
              return Promise.resolve(new Blob([this._bodyArrayBuffer]));
            if (this._bodyFormData)
              throw new Error("could not read FormData body as blob");
            return Promise.resolve(new Blob([this._bodyText]));
          }, this.arrayBuffer = function() {
            if (this._bodyArrayBuffer) {
              var C = E(this);
              return C || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
                this._bodyArrayBuffer.buffer.slice(
                  this._bodyArrayBuffer.byteOffset,
                  this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
                )
              ) : Promise.resolve(this._bodyArrayBuffer));
            } else
              return this.blob().then(h);
          }), this.text = function() {
            var C = E(this);
            if (C)
              return C;
            if (this._bodyBlob)
              return g(this._bodyBlob);
            if (this._bodyArrayBuffer)
              return Promise.resolve(x(this._bodyArrayBuffer));
            if (this._bodyFormData)
              throw new Error("could not read FormData body as text");
            return Promise.resolve(this._bodyText);
          }, s.formData && (this.formData = function() {
            return this.text().then(P);
          }), this.json = function() {
            return this.text().then(JSON.parse);
          }, this;
        }
        var R = ["DELETE", "GET", "HEAD", "OPTIONS", "POST", "PUT"];
        function j(C) {
          var D = C.toUpperCase();
          return R.indexOf(D) > -1 ? D : C;
        }
        function G(C, D) {
          if (!(this instanceof G))
            throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
          D = D || {};
          var U = D.body;
          if (C instanceof G) {
            if (C.bodyUsed)
              throw new TypeError("Already read");
            this.url = C.url, this.credentials = C.credentials, D.headers || (this.headers = new v(C.headers)), this.method = C.method, this.mode = C.mode, this.signal = C.signal, !U && C._bodyInit != null && (U = C._bodyInit, C.bodyUsed = !0);
          } else
            this.url = String(C);
          if (this.credentials = D.credentials || this.credentials || "same-origin", (D.headers || !this.headers) && (this.headers = new v(D.headers)), this.method = j(D.method || this.method || "GET"), this.mode = D.mode || this.mode || null, this.signal = D.signal || this.signal, this.referrer = null, (this.method === "GET" || this.method === "HEAD") && U)
            throw new TypeError("Body not allowed for GET or HEAD requests");
          if (this._initBody(U), (this.method === "GET" || this.method === "HEAD") && (D.cache === "no-store" || D.cache === "no-cache")) {
            var _ = /([?&])_=[^&]*/;
            if (_.test(this.url))
              this.url = this.url.replace(_, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
            else {
              var W = /\?/;
              this.url += (W.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
            }
          }
        }
        G.prototype.clone = function() {
          return new G(this, { body: this._bodyInit });
        };
        function P(C) {
          var D = new FormData();
          return C.trim().split("&").forEach(function(U) {
            if (U) {
              var _ = U.split("="), W = _.shift().replace(/\+/g, " "), w = _.join("=").replace(/\+/g, " ");
              D.append(decodeURIComponent(W), decodeURIComponent(w));
            }
          }), D;
        }
        function H(C) {
          var D = new v(), U = C.replace(/\r?\n[\t ]+/g, " ");
          return U.split("\r").map(function(_) {
            return _.indexOf(`
`) === 0 ? _.substr(1, _.length) : _;
          }).forEach(function(_) {
            var W = _.split(":"), w = W.shift().trim();
            if (w) {
              var ne = W.join(":").trim();
              D.append(w, ne);
            }
          }), D;
        }
        k.call(G.prototype);
        function F(C, D) {
          if (!(this instanceof F))
            throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
          D || (D = {}), this.type = "default", this.status = D.status === void 0 ? 200 : D.status, this.ok = this.status >= 200 && this.status < 300, this.statusText = D.statusText === void 0 ? "" : "" + D.statusText, this.headers = new v(D.headers), this.url = D.url || "", this._initBody(C);
        }
        k.call(F.prototype), F.prototype.clone = function() {
          return new F(this._bodyInit, {
            status: this.status,
            statusText: this.statusText,
            headers: new v(this.headers),
            url: this.url
          });
        }, F.error = function() {
          var C = new F(null, { status: 0, statusText: "" });
          return C.type = "error", C;
        };
        var q = [301, 302, 303, 307, 308];
        F.redirect = function(C, D) {
          if (q.indexOf(D) === -1)
            throw new RangeError("Invalid status code");
          return new F(null, { status: D, headers: { location: C } });
        }, a.DOMException = l.DOMException;
        try {
          new a.DOMException();
        } catch {
          a.DOMException = function(D, U) {
            this.message = D, this.name = U;
            var _ = Error(D);
            this.stack = _.stack;
          }, a.DOMException.prototype = Object.create(Error.prototype), a.DOMException.prototype.constructor = a.DOMException;
        }
        function Z(C, D) {
          return new Promise(function(U, _) {
            var W = new G(C, D);
            if (W.signal && W.signal.aborted)
              return _(new a.DOMException("Aborted", "AbortError"));
            var w = new XMLHttpRequest();
            function ne() {
              w.abort();
            }
            w.onload = function() {
              var b = {
                status: w.status,
                statusText: w.statusText,
                headers: H(w.getAllResponseHeaders() || "")
              };
              b.url = "responseURL" in w ? w.responseURL : b.headers.get("X-Request-URL");
              var se = "response" in w ? w.response : w.responseText;
              setTimeout(function() {
                U(new F(se, b));
              }, 0);
            }, w.onerror = function() {
              setTimeout(function() {
                _(new TypeError("Network request failed"));
              }, 0);
            }, w.ontimeout = function() {
              setTimeout(function() {
                _(new TypeError("Network request failed"));
              }, 0);
            }, w.onabort = function() {
              setTimeout(function() {
                _(new a.DOMException("Aborted", "AbortError"));
              }, 0);
            };
            function oe(b) {
              try {
                return b === "" && l.location.href ? l.location.href : b;
              } catch {
                return b;
              }
            }
            w.open(W.method, oe(W.url), !0), W.credentials === "include" ? w.withCredentials = !0 : W.credentials === "omit" && (w.withCredentials = !1), "responseType" in w && (s.blob ? w.responseType = "blob" : s.arrayBuffer && W.headers.get("Content-Type") && W.headers.get("Content-Type").indexOf("application/octet-stream") !== -1 && (w.responseType = "arraybuffer")), D && typeof D.headers == "object" && !(D.headers instanceof v) ? Object.getOwnPropertyNames(D.headers).forEach(function(b) {
              w.setRequestHeader(b, p(D.headers[b]));
            }) : W.headers.forEach(function(b, se) {
              w.setRequestHeader(se, b);
            }), W.signal && (W.signal.addEventListener("abort", ne), w.onreadystatechange = function() {
              w.readyState === 4 && W.signal.removeEventListener("abort", ne);
            }), w.send(typeof W._bodyInit > "u" ? null : W._bodyInit);
          });
        }
        return Z.polyfill = !0, l.fetch || (l.fetch = Z, l.Headers = v, l.Request = G, l.Response = F), a.Headers = v, a.Request = G, a.Response = F, a.fetch = Z, a;
      })({});
    })(r), r.fetch.ponyfill = !0, delete r.fetch.polyfill;
    var i = n.fetch ? n : r;
    t = i.fetch, t.default = i.fetch, t.fetch = i.fetch, t.Headers = i.Headers, t.Request = i.Request, t.Response = i.Response, e.exports = t;
  }(Na, Na.exports)), Na.exports;
}
(function(e, t) {
  var n;
  if (typeof fetch == "function" && (typeof bn < "u" && bn.fetch ? n = bn.fetch : typeof window < "u" && window.fetch ? n = window.fetch : n = fetch), typeof iR < "u" && (typeof window > "u" || typeof window.document > "u")) {
    var r = n || oR();
    r.default && (r = r.default), t.default = r, e.exports = t.default;
  }
})(Fc, Fc.exports);
var Ew = Fc.exports;
const Sw = /* @__PURE__ */ Ro(Ew), Tg = /* @__PURE__ */ Fg({
  __proto__: null,
  default: Sw
}, [Ew]);
function Fl(e) {
  "@babel/helpers - typeof";
  return Fl = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Fl(e);
}
var En;
typeof fetch == "function" && (typeof global < "u" && global.fetch ? En = global.fetch : typeof window < "u" && window.fetch ? En = window.fetch : En = fetch);
var Io;
kw() && (typeof global < "u" && global.XMLHttpRequest ? Io = global.XMLHttpRequest : typeof window < "u" && window.XMLHttpRequest && (Io = window.XMLHttpRequest));
var zl;
typeof ActiveXObject == "function" && (typeof global < "u" && global.ActiveXObject ? zl = global.ActiveXObject : typeof window < "u" && window.ActiveXObject && (zl = window.ActiveXObject));
!En && Tg && !Io && !zl && (En = Sw || Tg);
typeof En != "function" && (En = void 0);
var zc = function(t, n) {
  if (n && Fl(n) === "object") {
    var r = "";
    for (var i in n)
      r += "&" + encodeURIComponent(i) + "=" + encodeURIComponent(n[i]);
    if (!r)
      return t;
    t = t + (t.indexOf("?") !== -1 ? "&" : "?") + r.slice(1);
  }
  return t;
}, Ig = function(t, n, r) {
  var i = function(a) {
    if (!a.ok)
      return r(a.statusText || "Error", {
        status: a.status
      });
    a.text().then(function(l) {
      r(null, {
        status: a.status,
        data: l
      });
    }).catch(r);
  };
  typeof fetch == "function" ? fetch(t, n).then(i).catch(r) : En(t, n).then(i).catch(r);
}, Ag = !1, aR = function(t, n, r, i) {
  t.queryStringParams && (n = zc(n, t.queryStringParams));
  var o = Mc({}, typeof t.customHeaders == "function" ? t.customHeaders() : t.customHeaders);
  typeof window > "u" && typeof global < "u" && typeof global.process < "u" && global.process.versions && global.process.versions.node && (o["User-Agent"] = "i18next-http-backend (node/".concat(global.process.version, "; ").concat(global.process.platform, " ").concat(global.process.arch, ")")), r && (o["Content-Type"] = "application/json");
  var a = typeof t.requestOptions == "function" ? t.requestOptions(r) : t.requestOptions, l = Mc({
    method: r ? "POST" : "GET",
    body: r ? t.stringify(r) : void 0,
    headers: o
  }, Ag ? {} : a);
  try {
    Ig(n, l, i);
  } catch (s) {
    if (!a || Object.keys(a).length === 0 || !s.message || s.message.indexOf("not implemented") < 0)
      return i(s);
    try {
      Object.keys(a).forEach(function(u) {
        delete l[u];
      }), Ig(n, l, i), Ag = !0;
    } catch (u) {
      i(u);
    }
  }
}, lR = function(t, n, r, i) {
  r && Fl(r) === "object" && (r = zc("", r).slice(1)), t.queryStringParams && (n = zc(n, t.queryStringParams));
  try {
    var o;
    Io ? o = new Io() : o = new zl("MSXML2.XMLHTTP.3.0"), o.open(r ? "POST" : "GET", n, 1), t.crossDomain || o.setRequestHeader("X-Requested-With", "XMLHttpRequest"), o.withCredentials = !!t.withCredentials, r && o.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"), o.overrideMimeType && o.overrideMimeType("application/json");
    var a = t.customHeaders;
    if (a = typeof a == "function" ? a() : a, a)
      for (var l in a)
        o.setRequestHeader(l, a[l]);
    o.onreadystatechange = function() {
      o.readyState > 3 && i(o.status >= 400 ? o.statusText : null, {
        status: o.status,
        data: o.responseText
      });
    }, o.send(r);
  } catch (s) {
    console && console.log(s);
  }
}, sR = function(t, n, r, i) {
  if (typeof r == "function" && (i = r, r = void 0), i = i || function() {
  }, En && n.indexOf("file:") !== 0)
    return aR(t, n, r, i);
  if (kw() || typeof ActiveXObject == "function")
    return lR(t, n, r, i);
  i(new Error("No fetch and no xhr implementation found!"));
};
function Ao(e) {
  "@babel/helpers - typeof";
  return Ao = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ao(e);
}
function uR(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Lg(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, Cw(r.key), r);
  }
}
function cR(e, t, n) {
  return t && Lg(e.prototype, t), n && Lg(e, n), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function fR(e, t, n) {
  return t = Cw(t), t in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Cw(e) {
  var t = dR(e, "string");
  return Ao(t) === "symbol" ? t : String(t);
}
function dR(e, t) {
  if (Ao(e) !== "object" || e === null)
    return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || "default");
    if (Ao(r) !== "object")
      return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pR = function() {
  return {
    loadPath: "/locales/{{lng}}/{{ns}}.json",
    addPath: "/locales/add/{{lng}}/{{ns}}",
    parse: function(n) {
      return JSON.parse(n);
    },
    stringify: JSON.stringify,
    parsePayload: function(n, r, i) {
      return fR({}, r, i || "");
    },
    parseLoadPayload: function(n, r) {
    },
    request: sR,
    reloadInterval: typeof window < "u" ? !1 : 60 * 60 * 1e3,
    customHeaders: {},
    queryStringParams: {},
    crossDomain: !1,
    withCredentials: !1,
    overrideMimeType: !1,
    requestOptions: {
      mode: "cors",
      credentials: "same-origin",
      cache: "default"
    }
  };
}, Pw = function() {
  function e(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    uR(this, e), this.services = t, this.options = n, this.allOptions = r, this.type = "backend", this.init(t, n, r);
  }
  return cR(e, [{
    key: "init",
    value: function(n) {
      var r = this, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      this.services = n, this.options = Mc(i, this.options || {}, pR()), this.allOptions = o, this.services && this.options.reloadInterval && setInterval(function() {
        return r.reload();
      }, this.options.reloadInterval);
    }
  }, {
    key: "readMulti",
    value: function(n, r, i) {
      this._readAny(n, n, r, r, i);
    }
  }, {
    key: "read",
    value: function(n, r, i) {
      this._readAny([n], n, [r], r, i);
    }
  }, {
    key: "_readAny",
    value: function(n, r, i, o, a) {
      var l = this, s = this.options.loadPath;
      typeof this.options.loadPath == "function" && (s = this.options.loadPath(n, i)), s = rR(s), s.then(function(u) {
        if (!u)
          return a(null, {});
        var f = l.services.interpolator.interpolate(u, {
          lng: n.join("+"),
          ns: i.join("+")
        });
        l.loadUrl(f, a, r, o);
      });
    }
  }, {
    key: "loadUrl",
    value: function(n, r, i, o) {
      var a = this, l = typeof i == "string" ? [i] : i, s = typeof o == "string" ? [o] : o, u = this.options.parseLoadPayload(l, s);
      this.options.request(this.options, n, u, function(f, c) {
        if (c && (c.status >= 500 && c.status < 600 || !c.status))
          return r("failed loading " + n + "; status code: " + c.status, !0);
        if (c && c.status >= 400 && c.status < 500)
          return r("failed loading " + n + "; status code: " + c.status, !1);
        if (!c && f && f.message && f.message.indexOf("Failed to fetch") > -1)
          return r("failed loading " + n + ": " + f.message, !0);
        if (f)
          return r(f, !1);
        var d, p;
        try {
          typeof c.data == "string" ? d = a.options.parse(c.data, i, o) : d = c.data;
        } catch {
          p = "failed parsing " + n + " to json";
        }
        if (p)
          return r(p, !1);
        r(null, d);
      });
    }
  }, {
    key: "create",
    value: function(n, r, i, o, a) {
      var l = this;
      if (this.options.addPath) {
        typeof n == "string" && (n = [n]);
        var s = this.options.parsePayload(r, i, o), u = 0, f = [], c = [];
        n.forEach(function(d) {
          var p = l.options.addPath;
          typeof l.options.addPath == "function" && (p = l.options.addPath(d, r));
          var m = l.services.interpolator.interpolate(p, {
            lng: d,
            ns: r
          });
          l.options.request(l.options, m, s, function(v, E) {
            u += 1, f.push(v), c.push(E), u === n.length && typeof a == "function" && a(f, c);
          });
        });
      }
    }
  }, {
    key: "reload",
    value: function() {
      var n = this, r = this.services, i = r.backendConnector, o = r.languageUtils, a = r.logger, l = i.language;
      if (!(l && l.toLowerCase() === "cimode")) {
        var s = [], u = function(c) {
          var d = o.toResolveHierarchy(c);
          d.forEach(function(p) {
            s.indexOf(p) < 0 && s.push(p);
          });
        };
        u(l), this.allOptions.preload && this.allOptions.preload.forEach(function(f) {
          return u(f);
        }), s.forEach(function(f) {
          n.allOptions.ns.forEach(function(c) {
            i.read(f, c, "read", null, null, function(d, p) {
              d && a.warn("loading namespace ".concat(c, " for language ").concat(f, " failed"), d), !d && p && a.log("loaded namespace ".concat(c, " for language ").concat(f), p), i.loaded("".concat(f, "|").concat(c), d, p);
            });
          });
        });
      }
    }
  }]), e;
}();
Pw.type = "backend";
const {
  slice: hR,
  forEach: mR
} = [];
function gR(e) {
  return mR.call(hR.call(arguments, 1), (t) => {
    if (t)
      for (const n in t)
        e[n] === void 0 && (e[n] = t[n]);
  }), e;
}
function yR(e) {
  return typeof e != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some((n) => n.test(e));
}
const Rg = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/, vR = function(e, t) {
  const r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    path: "/"
  }, i = encodeURIComponent(t);
  let o = `${e}=${i}`;
  if (r.maxAge > 0) {
    const a = r.maxAge - 0;
    if (Number.isNaN(a))
      throw new Error("maxAge should be a Number");
    o += `; Max-Age=${Math.floor(a)}`;
  }
  if (r.domain) {
    if (!Rg.test(r.domain))
      throw new TypeError("option domain is invalid");
    o += `; Domain=${r.domain}`;
  }
  if (r.path) {
    if (!Rg.test(r.path))
      throw new TypeError("option path is invalid");
    o += `; Path=${r.path}`;
  }
  if (r.expires) {
    if (typeof r.expires.toUTCString != "function")
      throw new TypeError("option expires is invalid");
    o += `; Expires=${r.expires.toUTCString()}`;
  }
  if (r.httpOnly && (o += "; HttpOnly"), r.secure && (o += "; Secure"), r.sameSite)
    switch (typeof r.sameSite == "string" ? r.sameSite.toLowerCase() : r.sameSite) {
      case !0:
        o += "; SameSite=Strict";
        break;
      case "lax":
        o += "; SameSite=Lax";
        break;
      case "strict":
        o += "; SameSite=Strict";
        break;
      case "none":
        o += "; SameSite=None";
        break;
      default:
        throw new TypeError("option sameSite is invalid");
    }
  return r.partitioned && (o += "; Partitioned"), o;
}, Dg = {
  create(e, t, n, r) {
    let i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
      path: "/",
      sameSite: "strict"
    };
    n && (i.expires = /* @__PURE__ */ new Date(), i.expires.setTime(i.expires.getTime() + n * 60 * 1e3)), r && (i.domain = r), document.cookie = vR(e, t, i);
  },
  read(e) {
    const t = `${e}=`, n = document.cookie.split(";");
    for (let r = 0; r < n.length; r++) {
      let i = n[r];
      for (; i.charAt(0) === " "; )
        i = i.substring(1, i.length);
      if (i.indexOf(t) === 0)
        return i.substring(t.length, i.length);
    }
    return null;
  },
  remove(e, t) {
    this.create(e, "", -1, t);
  }
};
var wR = {
  name: "cookie",
  // Deconstruct the options object and extract the lookupCookie property
  lookup(e) {
    let {
      lookupCookie: t
    } = e;
    if (t && typeof document < "u")
      return Dg.read(t) || void 0;
  },
  // Deconstruct the options object and extract the lookupCookie, cookieMinutes, cookieDomain, and cookieOptions properties
  cacheUserLanguage(e, t) {
    let {
      lookupCookie: n,
      cookieMinutes: r,
      cookieDomain: i,
      cookieOptions: o
    } = t;
    n && typeof document < "u" && Dg.create(n, e, r, i, o);
  }
}, bR = {
  name: "querystring",
  // Deconstruct the options object and extract the lookupQuerystring property
  lookup(e) {
    var r;
    let {
      lookupQuerystring: t
    } = e, n;
    if (typeof window < "u") {
      let {
        search: i
      } = window.location;
      !window.location.search && ((r = window.location.hash) == null ? void 0 : r.indexOf("?")) > -1 && (i = window.location.hash.substring(window.location.hash.indexOf("?")));
      const a = i.substring(1).split("&");
      for (let l = 0; l < a.length; l++) {
        const s = a[l].indexOf("=");
        s > 0 && a[l].substring(0, s) === t && (n = a[l].substring(s + 1));
      }
    }
    return n;
  }
}, xR = {
  name: "hash",
  // Deconstruct the options object and extract the lookupHash property and the lookupFromHashIndex property
  lookup(e) {
    var i;
    let {
      lookupHash: t,
      lookupFromHashIndex: n
    } = e, r;
    if (typeof window < "u") {
      const {
        hash: o
      } = window.location;
      if (o && o.length > 2) {
        const a = o.substring(1);
        if (t) {
          const l = a.split("&");
          for (let s = 0; s < l.length; s++) {
            const u = l[s].indexOf("=");
            u > 0 && l[s].substring(0, u) === t && (r = l[s].substring(u + 1));
          }
        }
        if (r)
          return r;
        if (!r && n > -1) {
          const l = o.match(/\/([a-zA-Z-]*)/g);
          return Array.isArray(l) ? (i = l[typeof n == "number" ? n : 0]) == null ? void 0 : i.replace("/", "") : void 0;
        }
      }
    }
    return r;
  }
};
let Ur = null;
const _g = () => {
  if (Ur !== null)
    return Ur;
  try {
    if (Ur = typeof window < "u" && window.localStorage !== null, !Ur)
      return !1;
    const e = "i18next.translate.boo";
    window.localStorage.setItem(e, "foo"), window.localStorage.removeItem(e);
  } catch {
    Ur = !1;
  }
  return Ur;
};
var kR = {
  name: "localStorage",
  // Deconstruct the options object and extract the lookupLocalStorage property
  lookup(e) {
    let {
      lookupLocalStorage: t
    } = e;
    if (t && _g())
      return window.localStorage.getItem(t) || void 0;
  },
  // Deconstruct the options object and extract the lookupLocalStorage property
  cacheUserLanguage(e, t) {
    let {
      lookupLocalStorage: n
    } = t;
    n && _g() && window.localStorage.setItem(n, e);
  }
};
let Br = null;
const Mg = () => {
  if (Br !== null)
    return Br;
  try {
    if (Br = typeof window < "u" && window.sessionStorage !== null, !Br)
      return !1;
    const e = "i18next.translate.boo";
    window.sessionStorage.setItem(e, "foo"), window.sessionStorage.removeItem(e);
  } catch {
    Br = !1;
  }
  return Br;
};
var ER = {
  name: "sessionStorage",
  lookup(e) {
    let {
      lookupSessionStorage: t
    } = e;
    if (t && Mg())
      return window.sessionStorage.getItem(t) || void 0;
  },
  cacheUserLanguage(e, t) {
    let {
      lookupSessionStorage: n
    } = t;
    n && Mg() && window.sessionStorage.setItem(n, e);
  }
}, SR = {
  name: "navigator",
  lookup(e) {
    const t = [];
    if (typeof navigator < "u") {
      const {
        languages: n,
        userLanguage: r,
        language: i
      } = navigator;
      if (n)
        for (let o = 0; o < n.length; o++)
          t.push(n[o]);
      r && t.push(r), i && t.push(i);
    }
    return t.length > 0 ? t : void 0;
  }
}, CR = {
  name: "htmlTag",
  // Deconstruct the options object and extract the htmlTag property
  lookup(e) {
    let {
      htmlTag: t
    } = e, n;
    const r = t || (typeof document < "u" ? document.documentElement : null);
    return r && typeof r.getAttribute == "function" && (n = r.getAttribute("lang")), n;
  }
}, PR = {
  name: "path",
  // Deconstruct the options object and extract the lookupFromPathIndex property
  lookup(e) {
    var i;
    let {
      lookupFromPathIndex: t
    } = e;
    if (typeof window > "u")
      return;
    const n = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
    return Array.isArray(n) ? (i = n[typeof t == "number" ? t : 0]) == null ? void 0 : i.replace("/", "") : void 0;
  }
}, NR = {
  name: "subdomain",
  lookup(e) {
    var i, o;
    let {
      lookupFromSubdomainIndex: t
    } = e;
    const n = typeof t == "number" ? t + 1 : 1, r = typeof window < "u" && ((o = (i = window.location) == null ? void 0 : i.hostname) == null ? void 0 : o.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i));
    if (r)
      return r[n];
  }
};
let Nw = !1;
try {
  document.cookie, Nw = !0;
} catch {
}
const Ow = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
Nw || Ow.splice(1, 1);
const OR = () => ({
  order: Ow,
  lookupQuerystring: "lng",
  lookupCookie: "i18next",
  lookupLocalStorage: "i18nextLng",
  lookupSessionStorage: "i18nextLng",
  // cache user language
  caches: ["localStorage"],
  excludeCacheFor: ["cimode"],
  // cookieMinutes: 10,
  // cookieDomain: 'myDomain'
  convertDetectedLanguage: (e) => e
});
class Tw {
  constructor(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    this.type = "languageDetector", this.detectors = {}, this.init(t, n);
  }
  init() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
      languageUtils: {}
    }, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    this.services = t, this.options = gR(n, this.options || {}, OR()), typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = (i) => i.replace("-", "_")), this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex), this.i18nOptions = r, this.addDetector(wR), this.addDetector(bR), this.addDetector(kR), this.addDetector(ER), this.addDetector(SR), this.addDetector(CR), this.addDetector(PR), this.addDetector(NR), this.addDetector(xR);
  }
  addDetector(t) {
    return this.detectors[t.name] = t, this;
  }
  detect() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order, n = [];
    return t.forEach((r) => {
      if (this.detectors[r]) {
        let i = this.detectors[r].lookup(this.options);
        i && typeof i == "string" && (i = [i]), i && (n = n.concat(i));
      }
    }), n = n.filter((r) => r != null && !yR(r)).map((r) => this.options.convertDetectedLanguage(r)), this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? n : n.length > 0 ? n[0] : null;
  }
  cacheUserLanguage(t) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
    n && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(t) > -1 || n.forEach((r) => {
      this.detectors[r] && this.detectors[r].cacheUserLanguage(t, this.options);
    }));
  }
}
Tw.type = "languageDetector";
let Wa = "https://communities.kivi.nl";
Wa = Wa.includes("localhost") ? "." : Wa;
const TR = new Tw(null, {
  order: ["htmlTag", "querystring"],
  htmlTag: document.documentElement
});
Xe.use(Pw).use(NE).use(TR).init({
  supportedLngs: ["nl", "en"],
  backend: {
    loadPath: Wa + "/assets/locales/{{lng}}/{{ns}}.json"
    // http backend options
  },
  // lng: getLanguage(),
  fallbackLng: "nl",
  fallbackNS: "common",
  defaultNS: !1,
  partialBundledLanguages: !0,
  debug: !1,
  nsSeparator: !1,
  keySeparator: ".",
  interpolation: {
    escapeValue: !1
  }
});
class IR extends HTMLElement {
  constructor() {
    super(...arguments);
    hn(this, "root");
    hn(this, "shadow");
    hn(this, "mountPoint");
  }
  static get observedAttributes() {
    return ["title"];
  }
  connectedCallback() {
    if (this.mountPoint || this.shadow)
      return;
    this.shadow = this.attachShadow({ mode: "open" });
    const n = document.createElement("style");
    n.textContent = RL, this.shadow.appendChild(n), this.mountPoint = document.createElement("div"), this.shadow.appendChild(this.mountPoint), this.root = Xy(this.mountPoint), this.renderWidget();
  }
  attributeChangedCallback() {
    this.renderWidget();
  }
  disconnectedCallback() {
    var n;
    (n = this.root) == null || n.unmount(), this.root = void 0, this.mountPoint = void 0, this.shadow = void 0;
  }
  renderWidget() {
    if (!this.root)
      return;
    const n = this.getAttribute("title") ?? void 0, r = this.getAttribute("nodeIdentifier") ?? "testnodeidentifier-1", i = this.getAttribute("disabled") ?? "false";
    this.root.render(
      /* @__PURE__ */ A.jsx(
        AL,
        {
          title: n,
          nodeIdentifier: r,
          disabled: i === "true"
        }
      )
    );
  }
}
customElements.get("reactions-widget") || customElements.define("reactions-widget", IR);
