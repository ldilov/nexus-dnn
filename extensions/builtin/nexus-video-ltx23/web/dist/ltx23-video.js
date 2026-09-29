function ay(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Yr = { exports: {} }, ji = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hh;
function iy() {
  if (Hh) return ji;
  Hh = 1;
  var a = Symbol.for("react.transitional.element"), s = Symbol.for("react.fragment");
  function r(o, m, g) {
    var h = null;
    if (g !== void 0 && (h = "" + g), m.key !== void 0 && (h = "" + m.key), "key" in m) {
      g = {};
      for (var y in m)
        y !== "key" && (g[y] = m[y]);
    } else g = m;
    return m = g.ref, {
      $$typeof: a,
      type: o,
      key: h,
      ref: m !== void 0 ? m : null,
      props: g
    };
  }
  return ji.Fragment = s, ji.jsx = r, ji.jsxs = r, ji;
}
var Bh;
function uy() {
  return Bh || (Bh = 1, Yr.exports = iy()), Yr.exports;
}
var c = uy(), kr = { exports: {} }, se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qh;
function sy() {
  if (qh) return se;
  qh = 1;
  var a = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), h = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), A = Symbol.for("react.activity"), j = Symbol.iterator;
  function C(S) {
    return S === null || typeof S != "object" ? null : (S = j && S[j] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var B = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, G = Object.assign, K = {};
  function P(S, w, Y) {
    this.props = S, this.context = w, this.refs = K, this.updater = Y || B;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(S, w) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, w, "setState");
  }, P.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function q() {
  }
  q.prototype = P.prototype;
  function te(S, w, Y) {
    this.props = S, this.context = w, this.refs = K, this.updater = Y || B;
  }
  var X = te.prototype = new q();
  X.constructor = te, G(X, P.prototype), X.isPureReactComponent = !0;
  var le = Array.isArray;
  function ae() {
  }
  var V = { H: null, A: null, T: null, S: null }, I = Object.prototype.hasOwnProperty;
  function L(S, w, Y) {
    var $ = Y.ref;
    return {
      $$typeof: a,
      type: S,
      key: w,
      ref: $ !== void 0 ? $ : null,
      props: Y
    };
  }
  function W(S, w) {
    return L(S.type, w, S.props);
  }
  function Q(S) {
    return typeof S == "object" && S !== null && S.$$typeof === a;
  }
  function ce(S) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(Y) {
      return w[Y];
    });
  }
  var nt = /\/+/g;
  function Ge(S, w) {
    return typeof S == "object" && S !== null && S.key != null ? ce("" + S.key) : w.toString(36);
  }
  function Ze(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(ae, ae) : (S.status = "pending", S.then(
          function(w) {
            S.status === "pending" && (S.status = "fulfilled", S.value = w);
          },
          function(w) {
            S.status === "pending" && (S.status = "rejected", S.reason = w);
          }
        )), S.status) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function D(S, w, Y, $, ie) {
    var re = typeof S;
    (re === "undefined" || re === "boolean") && (S = null);
    var de = !1;
    if (S === null) de = !0;
    else
      switch (re) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case a:
            case s:
              de = !0;
              break;
            case _:
              return de = S._init, D(
                de(S._payload),
                w,
                Y,
                $,
                ie
              );
          }
      }
    if (de)
      return ie = ie(S), de = $ === "" ? "." + Ge(S, 0) : $, le(ie) ? (Y = "", de != null && (Y = de.replace(nt, "$&/") + "/"), D(ie, w, Y, "", function(zl) {
        return zl;
      })) : ie != null && (Q(ie) && (ie = W(
        ie,
        Y + (ie.key == null || S && S.key === ie.key ? "" : ("" + ie.key).replace(
          nt,
          "$&/"
        ) + "/") + de
      )), w.push(ie)), 1;
    de = 0;
    var Ke = $ === "" ? "." : $ + ":";
    if (le(S))
      for (var Xe = 0; Xe < S.length; Xe++)
        $ = S[Xe], re = Ke + Ge($, Xe), de += D(
          $,
          w,
          Y,
          re,
          ie
        );
    else if (Xe = C(S), typeof Xe == "function")
      for (S = Xe.call(S), Xe = 0; !($ = S.next()).done; )
        $ = $.value, re = Ke + Ge($, Xe++), de += D(
          $,
          w,
          Y,
          re,
          ie
        );
    else if (re === "object") {
      if (typeof S.then == "function")
        return D(
          Ze(S),
          w,
          Y,
          $,
          ie
        );
      throw w = String(S), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function k(S, w, Y) {
    if (S == null) return S;
    var $ = [], ie = 0;
    return D(S, $, "", "", function(re) {
      return w.call(Y, re, ie++);
    }), $;
  }
  function ee(S) {
    if (S._status === -1) {
      var w = S._result;
      w = w(), w.then(
        function(Y) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = Y);
        },
        function(Y) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = Y);
        }
      ), S._status === -1 && (S._status = 0, S._result = w);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var je = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  }, be = {
    map: k,
    forEach: function(S, w, Y) {
      k(
        S,
        function() {
          w.apply(this, arguments);
        },
        Y
      );
    },
    count: function(S) {
      var w = 0;
      return k(S, function() {
        w++;
      }), w;
    },
    toArray: function(S) {
      return k(S, function(w) {
        return w;
      }) || [];
    },
    only: function(S) {
      if (!Q(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return se.Activity = A, se.Children = be, se.Component = P, se.Fragment = r, se.Profiler = m, se.PureComponent = te, se.StrictMode = o, se.Suspense = p, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return V.H.useMemoCache(S);
    }
  }, se.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, se.cacheSignal = function() {
    return null;
  }, se.cloneElement = function(S, w, Y) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var $ = G({}, S.props), ie = S.key;
    if (w != null)
      for (re in w.key !== void 0 && (ie = "" + w.key), w)
        !I.call(w, re) || re === "key" || re === "__self" || re === "__source" || re === "ref" && w.ref === void 0 || ($[re] = w[re]);
    var re = arguments.length - 2;
    if (re === 1) $.children = Y;
    else if (1 < re) {
      for (var de = Array(re), Ke = 0; Ke < re; Ke++)
        de[Ke] = arguments[Ke + 2];
      $.children = de;
    }
    return L(S.type, ie, $);
  }, se.createContext = function(S) {
    return S = {
      $$typeof: h,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: g,
      _context: S
    }, S;
  }, se.createElement = function(S, w, Y) {
    var $, ie = {}, re = null;
    if (w != null)
      for ($ in w.key !== void 0 && (re = "" + w.key), w)
        I.call(w, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ie[$] = w[$]);
    var de = arguments.length - 2;
    if (de === 1) ie.children = Y;
    else if (1 < de) {
      for (var Ke = Array(de), Xe = 0; Xe < de; Xe++)
        Ke[Xe] = arguments[Xe + 2];
      ie.children = Ke;
    }
    if (S && S.defaultProps)
      for ($ in de = S.defaultProps, de)
        ie[$] === void 0 && (ie[$] = de[$]);
    return L(S, re, ie);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(S) {
    return { $$typeof: y, render: S };
  }, se.isValidElement = Q, se.lazy = function(S) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: S },
      _init: ee
    };
  }, se.memo = function(S, w) {
    return {
      $$typeof: v,
      type: S,
      compare: w === void 0 ? null : w
    };
  }, se.startTransition = function(S) {
    var w = V.T, Y = {};
    V.T = Y;
    try {
      var $ = S(), ie = V.S;
      ie !== null && ie(Y, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(ae, je);
    } catch (re) {
      je(re);
    } finally {
      w !== null && Y.types !== null && (w.types = Y.types), V.T = w;
    }
  }, se.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, se.use = function(S) {
    return V.H.use(S);
  }, se.useActionState = function(S, w, Y) {
    return V.H.useActionState(S, w, Y);
  }, se.useCallback = function(S, w) {
    return V.H.useCallback(S, w);
  }, se.useContext = function(S) {
    return V.H.useContext(S);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(S, w) {
    return V.H.useDeferredValue(S, w);
  }, se.useEffect = function(S, w) {
    return V.H.useEffect(S, w);
  }, se.useEffectEvent = function(S) {
    return V.H.useEffectEvent(S);
  }, se.useId = function() {
    return V.H.useId();
  }, se.useImperativeHandle = function(S, w, Y) {
    return V.H.useImperativeHandle(S, w, Y);
  }, se.useInsertionEffect = function(S, w) {
    return V.H.useInsertionEffect(S, w);
  }, se.useLayoutEffect = function(S, w) {
    return V.H.useLayoutEffect(S, w);
  }, se.useMemo = function(S, w) {
    return V.H.useMemo(S, w);
  }, se.useOptimistic = function(S, w) {
    return V.H.useOptimistic(S, w);
  }, se.useReducer = function(S, w, Y) {
    return V.H.useReducer(S, w, Y);
  }, se.useRef = function(S) {
    return V.H.useRef(S);
  }, se.useState = function(S) {
    return V.H.useState(S);
  }, se.useSyncExternalStore = function(S, w, Y) {
    return V.H.useSyncExternalStore(
      S,
      w,
      Y
    );
  }, se.useTransition = function() {
    return V.H.useTransition();
  }, se.version = "19.2.6", se;
}
var Lh;
function hs() {
  return Lh || (Lh = 1, kr.exports = sy()), kr.exports;
}
var E = hs();
const _o = /* @__PURE__ */ ay(E);
var Xr = { exports: {} }, Ei = {}, $r = { exports: {} }, Vr = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gh;
function cy() {
  return Gh || (Gh = 1, (function(a) {
    function s(D, k) {
      var ee = D.length;
      D.push(k);
      e: for (; 0 < ee; ) {
        var je = ee - 1 >>> 1, be = D[je];
        if (0 < m(be, k))
          D[je] = k, D[ee] = be, ee = je;
        else break e;
      }
    }
    function r(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var k = D[0], ee = D.pop();
      if (ee !== k) {
        D[0] = ee;
        e: for (var je = 0, be = D.length, S = be >>> 1; je < S; ) {
          var w = 2 * (je + 1) - 1, Y = D[w], $ = w + 1, ie = D[$];
          if (0 > m(Y, ee))
            $ < be && 0 > m(ie, Y) ? (D[je] = ie, D[$] = ee, je = $) : (D[je] = Y, D[w] = ee, je = w);
          else if ($ < be && 0 > m(ie, ee))
            D[je] = ie, D[$] = ee, je = $;
          else break e;
        }
      }
      return k;
    }
    function m(D, k) {
      var ee = D.sortIndex - k.sortIndex;
      return ee !== 0 ? ee : D.id - k.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      a.unstable_now = function() {
        return g.now();
      };
    } else {
      var h = Date, y = h.now();
      a.unstable_now = function() {
        return h.now() - y;
      };
    }
    var p = [], v = [], _ = 1, A = null, j = 3, C = !1, B = !1, G = !1, K = !1, P = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function X(D) {
      for (var k = r(v); k !== null; ) {
        if (k.callback === null) o(v);
        else if (k.startTime <= D)
          o(v), k.sortIndex = k.expirationTime, s(p, k);
        else break;
        k = r(v);
      }
    }
    function le(D) {
      if (G = !1, X(D), !B)
        if (r(p) !== null)
          B = !0, ae || (ae = !0, ce());
        else {
          var k = r(v);
          k !== null && Ze(le, k.startTime - D);
        }
    }
    var ae = !1, V = -1, I = 5, L = -1;
    function W() {
      return K ? !0 : !(a.unstable_now() - L < I);
    }
    function Q() {
      if (K = !1, ae) {
        var D = a.unstable_now();
        L = D;
        var k = !0;
        try {
          e: {
            B = !1, G && (G = !1, q(V), V = -1), C = !0;
            var ee = j;
            try {
              t: {
                for (X(D), A = r(p); A !== null && !(A.expirationTime > D && W()); ) {
                  var je = A.callback;
                  if (typeof je == "function") {
                    A.callback = null, j = A.priorityLevel;
                    var be = je(
                      A.expirationTime <= D
                    );
                    if (D = a.unstable_now(), typeof be == "function") {
                      A.callback = be, X(D), k = !0;
                      break t;
                    }
                    A === r(p) && o(p), X(D);
                  } else o(p);
                  A = r(p);
                }
                if (A !== null) k = !0;
                else {
                  var S = r(v);
                  S !== null && Ze(
                    le,
                    S.startTime - D
                  ), k = !1;
                }
              }
              break e;
            } finally {
              A = null, j = ee, C = !1;
            }
            k = void 0;
          }
        } finally {
          k ? ce() : ae = !1;
        }
      }
    }
    var ce;
    if (typeof te == "function")
      ce = function() {
        te(Q);
      };
    else if (typeof MessageChannel < "u") {
      var nt = new MessageChannel(), Ge = nt.port2;
      nt.port1.onmessage = Q, ce = function() {
        Ge.postMessage(null);
      };
    } else
      ce = function() {
        P(Q, 0);
      };
    function Ze(D, k) {
      V = P(function() {
        D(a.unstable_now());
      }, k);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, a.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : I = 0 < D ? Math.floor(1e3 / D) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, a.unstable_next = function(D) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var k = 3;
          break;
        default:
          k = j;
      }
      var ee = j;
      j = k;
      try {
        return D();
      } finally {
        j = ee;
      }
    }, a.unstable_requestPaint = function() {
      K = !0;
    }, a.unstable_runWithPriority = function(D, k) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var ee = j;
      j = D;
      try {
        return k();
      } finally {
        j = ee;
      }
    }, a.unstable_scheduleCallback = function(D, k, ee) {
      var je = a.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? je + ee : je) : ee = je, D) {
        case 1:
          var be = -1;
          break;
        case 2:
          be = 250;
          break;
        case 5:
          be = 1073741823;
          break;
        case 4:
          be = 1e4;
          break;
        default:
          be = 5e3;
      }
      return be = ee + be, D = {
        id: _++,
        callback: k,
        priorityLevel: D,
        startTime: ee,
        expirationTime: be,
        sortIndex: -1
      }, ee > je ? (D.sortIndex = ee, s(v, D), r(p) === null && D === r(v) && (G ? (q(V), V = -1) : G = !0, Ze(le, ee - je))) : (D.sortIndex = be, s(p, D), B || C || (B = !0, ae || (ae = !0, ce()))), D;
    }, a.unstable_shouldYield = W, a.unstable_wrapCallback = function(D) {
      var k = j;
      return function() {
        var ee = j;
        j = k;
        try {
          return D.apply(this, arguments);
        } finally {
          j = ee;
        }
      };
    };
  })(Vr)), Vr;
}
var Yh;
function ry() {
  return Yh || (Yh = 1, $r.exports = cy()), $r.exports;
}
var Qr = { exports: {} }, mt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kh;
function oy() {
  if (kh) return mt;
  kh = 1;
  var a = hs();
  function s(p) {
    var v = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        v += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + p + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var o = {
    d: {
      f: r,
      r: function() {
        throw Error(s(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, m = Symbol.for("react.portal");
  function g(p, v, _) {
    var A = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: A == null ? null : "" + A,
      children: p,
      containerInfo: v,
      implementation: _
    };
  }
  var h = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, v) {
    if (p === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return mt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, mt.createPortal = function(p, v) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(s(299));
    return g(p, v, null, _);
  }, mt.flushSync = function(p) {
    var v = h.T, _ = o.p;
    try {
      if (h.T = null, o.p = 2, p) return p();
    } finally {
      h.T = v, o.p = _, o.d.f();
    }
  }, mt.preconnect = function(p, v) {
    typeof p == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, o.d.C(p, v));
  }, mt.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, mt.preinit = function(p, v) {
    if (typeof p == "string" && v && typeof v.as == "string") {
      var _ = v.as, A = y(_, v.crossOrigin), j = typeof v.integrity == "string" ? v.integrity : void 0, C = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      _ === "style" ? o.d.S(
        p,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: A,
          integrity: j,
          fetchPriority: C
        }
      ) : _ === "script" && o.d.X(p, {
        crossOrigin: A,
        integrity: j,
        fetchPriority: C,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, mt.preinitModule = function(p, v) {
    if (typeof p == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var _ = y(
            v.as,
            v.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: _,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && o.d.M(p);
  }, mt.preload = function(p, v) {
    if (typeof p == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var _ = v.as, A = y(_, v.crossOrigin);
      o.d.L(p, _, {
        crossOrigin: A,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, mt.preloadModule = function(p, v) {
    if (typeof p == "string")
      if (v) {
        var _ = y(v.as, v.crossOrigin);
        o.d.m(p, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: _,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else o.d.m(p);
  }, mt.requestFormReset = function(p) {
    o.d.r(p);
  }, mt.unstable_batchedUpdates = function(p, v) {
    return p(v);
  }, mt.useFormState = function(p, v, _) {
    return h.H.useFormState(p, v, _);
  }, mt.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, mt.version = "19.2.6", mt;
}
var Xh;
function fy() {
  if (Xh) return Qr.exports;
  Xh = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (s) {
        console.error(s);
      }
  }
  return a(), Qr.exports = oy(), Qr.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $h;
function dy() {
  if ($h) return Ei;
  $h = 1;
  var a = ry(), s = hs(), r = fy();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function g(e) {
    var t = e, l = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? l : null;
  }
  function h(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (g(e) !== e)
      throw Error(o(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = g(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, n = t; ; ) {
      var i = l.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (n = i.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === l) return p(i), e;
          if (u === n) return p(i), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== n.return) l = i, n = u;
      else {
        for (var f = !1, d = i.child; d; ) {
          if (d === l) {
            f = !0, l = i, n = u;
            break;
          }
          if (d === n) {
            f = !0, n = i, l = u;
            break;
          }
          d = d.sibling;
        }
        if (!f) {
          for (d = u.child; d; ) {
            if (d === l) {
              f = !0, l = u, n = i;
              break;
            }
            if (d === n) {
              f = !0, n = u, l = i;
              break;
            }
            d = d.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (l.alternate !== n) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? e : t;
  }
  function _(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = _(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var A = Object.assign, j = Symbol.for("react.element"), C = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), G = Symbol.for("react.fragment"), K = Symbol.for("react.strict_mode"), P = Symbol.for("react.profiler"), q = Symbol.for("react.consumer"), te = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), le = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), I = Symbol.for("react.lazy"), L = Symbol.for("react.activity"), W = Symbol.for("react.memo_cache_sentinel"), Q = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var nt = Symbol.for("react.client.reference");
  function Ge(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === nt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case G:
        return "Fragment";
      case P:
        return "Profiler";
      case K:
        return "StrictMode";
      case le:
        return "Suspense";
      case ae:
        return "SuspenseList";
      case L:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case B:
          return "Portal";
        case te:
          return e.displayName || "Context";
        case q:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case V:
          return t = e.displayName || null, t !== null ? t : Ge(e.type) || "Memo";
        case I:
          t = e._payload, e = e._init;
          try {
            return Ge(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ze = Array.isArray, D = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, je = [], be = -1;
  function S(e) {
    return { current: e };
  }
  function w(e) {
    0 > be || (e.current = je[be], je[be] = null, be--);
  }
  function Y(e, t) {
    be++, je[be] = e.current, e.current = t;
  }
  var $ = S(null), ie = S(null), re = S(null), de = S(null);
  function Ke(e, t) {
    switch (Y(re, t), Y(ie, e), Y($, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ih(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ih(t), e = uh(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    w($), Y($, e);
  }
  function Xe() {
    w($), w(ie), w(re);
  }
  function zl(e) {
    e.memoizedState !== null && Y(de, e);
    var t = $.current, l = uh(t, e.type);
    t !== l && (Y(ie, e), Y($, l));
  }
  function mn(e) {
    ie.current === e && (w($), w(ie)), de.current === e && (w(de), xi._currentValue = ee);
  }
  var Oa, Bi;
  function Rt(e) {
    if (Oa === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Oa = t && t[1] || "", Bi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Oa + e + Bi;
  }
  var Ln = !1;
  function qi(e, t) {
    if (!e || Ln) return "";
    Ln = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (O) {
                  var M = O;
                }
                Reflect.construct(e, [], H);
              } else {
                try {
                  H.call();
                } catch (O) {
                  M = O;
                }
                e.call(H.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                M = O;
              }
              (H = e()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (O) {
            if (O && M && typeof O.stack == "string")
              return [O.stack, M.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = n.DetermineComponentFrameRoot(), f = u[0], d = u[1];
      if (f && d) {
        var b = f.split(`
`), R = d.split(`
`);
        for (i = n = 0; n < b.length && !b[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; i < R.length && !R[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (n === b.length || i === R.length)
          for (n = b.length - 1, i = R.length - 1; 1 <= n && 0 <= i && b[n] !== R[i]; )
            i--;
        for (; 1 <= n && 0 <= i; n--, i--)
          if (b[n] !== R[i]) {
            if (n !== 1 || i !== 1)
              do
                if (n--, i--, 0 > i || b[n] !== R[i]) {
                  var z = `
` + b[n].replace(" at new ", " at ");
                  return e.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", e.displayName)), z;
                }
              while (1 <= n && 0 <= i);
            break;
          }
      }
    } finally {
      Ln = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Rt(l) : "";
  }
  function Me(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Rt(e.type);
      case 16:
        return Rt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Rt("Suspense Fallback") : Rt("Suspense");
      case 19:
        return Rt("SuspenseList");
      case 0:
      case 15:
        return qi(e.type, !1);
      case 11:
        return qi(e.type.render, !1);
      case 1:
        return qi(e.type, !0);
      case 31:
        return Rt("Activity");
      default:
        return "";
    }
  }
  function Ye(e) {
    try {
      var t = "", l = null;
      do
        t += Me(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var we = Object.prototype.hasOwnProperty, He = a.unstable_scheduleCallback, pt = a.unstable_cancelCallback, vt = a.unstable_shouldYield, Fe = a.unstable_requestPaint, Be = a.unstable_now, hn = a.unstable_getCurrentPriorityLevel, Ul = a.unstable_ImmediatePriority, Ca = a.unstable_UserBlockingPriority, gn = a.unstable_NormalPriority, yt = a.unstable_LowPriority, qt = a.unstable_IdlePriority, Da = a.log, Ms = a.unstable_setDisableYieldValue, rl = null, Mt = null;
  function wl(e) {
    if (typeof Da == "function" && Ms(e), Mt && typeof Mt.setStrictMode == "function")
      try {
        Mt.setStrictMode(rl, e);
      } catch {
      }
  }
  var At = Math.clz32 ? Math.clz32 : $p, kp = Math.log, Xp = Math.LN2;
  function $p(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (kp(e) / Xp | 0) | 0;
  }
  var Li = 256, Gi = 262144, Yi = 4194304;
  function pn(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
        return 64;
      case 128:
        return 128;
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ki(e, t, l) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, u = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var d = n & 134217727;
    return d !== 0 ? (n = d & ~u, n !== 0 ? i = pn(n) : (f &= d, f !== 0 ? i = pn(f) : l || (l = d & ~e, l !== 0 && (i = pn(l))))) : (d = n & ~u, d !== 0 ? i = pn(d) : f !== 0 ? i = pn(f) : l || (l = n & ~e, l !== 0 && (i = pn(l)))), i === 0 ? 0 : t !== 0 && t !== i && (t & u) === 0 && (u = i & -i, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : i;
  }
  function za(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Vp(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Lo() {
    var e = Yi;
    return Yi <<= 1, (Yi & 62914560) === 0 && (Yi = 4194304), e;
  }
  function As(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Ua(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Qp(e, t, l, n, i, u) {
    var f = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var d = e.entanglements, b = e.expirationTimes, R = e.hiddenUpdates;
    for (l = f & ~l; 0 < l; ) {
      var z = 31 - At(l), H = 1 << z;
      d[z] = 0, b[z] = -1;
      var M = R[z];
      if (M !== null)
        for (R[z] = null, z = 0; z < M.length; z++) {
          var O = M[z];
          O !== null && (O.lane &= -536870913);
        }
      l &= ~H;
    }
    n !== 0 && Go(e, n, 0), u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function Go(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var n = 31 - At(t);
    e.entangledLanes |= t, e.entanglements[n] = e.entanglements[n] | 1073741824 | l & 261930;
  }
  function Yo(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var n = 31 - At(l), i = 1 << n;
      i & t | e[n] & t && (e[n] |= t), l &= ~i;
    }
  }
  function ko(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Os(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Os(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Cs(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Xo() {
    var e = k.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ah(e.type));
  }
  function $o(e, t) {
    var l = k.p;
    try {
      return k.p = e, t();
    } finally {
      k.p = l;
    }
  }
  var Hl = Math.random().toString(36).slice(2), st = "__reactFiber$" + Hl, bt = "__reactProps$" + Hl, Gn = "__reactContainer$" + Hl, Ds = "__reactEvents$" + Hl, Zp = "__reactListeners$" + Hl, Kp = "__reactHandles$" + Hl, Vo = "__reactResources$" + Hl, wa = "__reactMarker$" + Hl;
  function zs(e) {
    delete e[st], delete e[bt], delete e[Ds], delete e[Zp], delete e[Kp];
  }
  function Yn(e) {
    var t = e[st];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Gn] || l[st]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = mh(e); e !== null; ) {
            if (l = e[st]) return l;
            e = mh(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function kn(e) {
    if (e = e[st] || e[Gn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Ha(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Xn(e) {
    var t = e[Vo];
    return t || (t = e[Vo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function it(e) {
    e[wa] = !0;
  }
  var Qo = /* @__PURE__ */ new Set(), Zo = {};
  function vn(e, t) {
    $n(e, t), $n(e + "Capture", t);
  }
  function $n(e, t) {
    for (Zo[e] = t, e = 0; e < t.length; e++)
      Qo.add(t[e]);
  }
  var Fp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ko = {}, Fo = {};
  function Jp(e) {
    return we.call(Fo, e) ? !0 : we.call(Ko, e) ? !1 : Fp.test(e) ? Fo[e] = !0 : (Ko[e] = !0, !1);
  }
  function Xi(e, t, l) {
    if (Jp(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function $i(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + l);
    }
  }
  function ol(e, t, l, n) {
    if (n === null) e.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + n);
    }
  }
  function Lt(e) {
    switch (typeof e) {
      case "bigint":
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
  function Jo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Wp(e, t, l) {
    var n = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, u = n.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(f) {
          l = "" + f, u.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(f) {
          l = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Us(e) {
    if (!e._valueTracker) {
      var t = Jo(e) ? "checked" : "value";
      e._valueTracker = Wp(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Wo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), n = "";
    return e && (n = Jo(e) ? e.checked ? "true" : "false" : e.value), e = n, e !== l ? (t.setValue(e), !0) : !1;
  }
  function Vi(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Ip = /[\n"\\]/g;
  function Gt(e) {
    return e.replace(
      Ip,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ws(e, t, l, n, i, u, f, d) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Lt(t)) : e.value !== "" + Lt(t) && (e.value = "" + Lt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? Hs(e, f, Lt(t)) : l != null ? Hs(e, f, Lt(l)) : n != null && e.removeAttribute("value"), i == null && u != null && (e.defaultChecked = !!u), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.name = "" + Lt(d) : e.removeAttribute("name");
  }
  function Io(e, t, l, n, i, u, f, d) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Us(e);
        return;
      }
      l = l != null ? "" + Lt(l) : "", t = t != null ? "" + Lt(t) : l, d || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = n ?? i, n = typeof n != "function" && typeof n != "symbol" && !!n, e.checked = d ? e.checked : !!n, e.defaultChecked = !!n, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Us(e);
  }
  function Hs(e, t, l) {
    t === "number" && Vi(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function Vn(e, t, l, n) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < l.length; i++)
        t["$" + l[i]] = !0;
      for (l = 0; l < e.length; l++)
        i = t.hasOwnProperty("$" + e[l].value), e[l].selected !== i && (e[l].selected = i), i && n && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Lt(l), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === l) {
          e[i].selected = !0, n && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Po(e, t, l) {
    if (t != null && (t = "" + Lt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Lt(l) : "";
  }
  function ef(e, t, l, n) {
    if (t == null) {
      if (n != null) {
        if (l != null) throw Error(o(92));
        if (Ze(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), t = l;
    }
    l = Lt(t), e.defaultValue = l, n = e.textContent, n === l && n !== "" && n !== null && (e.value = n), Us(e);
  }
  function Qn(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Pp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tf(e, t, l) {
    var n = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : n ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Pp.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function lf(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || t != null && t.hasOwnProperty(n) || (n.indexOf("--") === 0 ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "");
      for (var i in t)
        n = t[i], t.hasOwnProperty(i) && l[i] !== n && tf(e, i, n);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && tf(e, u, t[u]);
  }
  function Bs(e) {
    if (e.indexOf("-") === -1) return !1;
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
  var ev = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), tv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Qi(e) {
    return tv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function fl() {
  }
  var qs = null;
  function Ls(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Zn = null, Kn = null;
  function nf(e) {
    var t = kn(e);
    if (t && (e = t.stateNode)) {
      var l = e[bt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (ws(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Gt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var n = l[t];
              if (n !== e && n.form === e.form) {
                var i = n[bt] || null;
                if (!i) throw Error(o(90));
                ws(
                  n,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              n = l[t], n.form === e.form && Wo(n);
          }
          break e;
        case "textarea":
          Po(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Vn(e, !!l.multiple, t, !1);
      }
    }
  }
  var Gs = !1;
  function af(e, t, l) {
    if (Gs) return e(t, l);
    Gs = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (Gs = !1, (Zn !== null || Kn !== null) && (zu(), Zn && (t = Zn, e = Kn, Kn = Zn = null, nf(t), e)))
        for (t = 0; t < e.length; t++) nf(e[t]);
    }
  }
  function Ba(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var n = l[bt] || null;
    if (n === null) return null;
    l = n[t];
    e: switch (t) {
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
        (n = !n.disabled) || (e = e.type, n = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !n;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, t, typeof l)
      );
    return l;
  }
  var dl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ys = !1;
  if (dl)
    try {
      var qa = {};
      Object.defineProperty(qa, "passive", {
        get: function() {
          Ys = !0;
        }
      }), window.addEventListener("test", qa, qa), window.removeEventListener("test", qa, qa);
    } catch {
      Ys = !1;
    }
  var Bl = null, ks = null, Zi = null;
  function uf() {
    if (Zi) return Zi;
    var e, t = ks, l = t.length, n, i = "value" in Bl ? Bl.value : Bl.textContent, u = i.length;
    for (e = 0; e < l && t[e] === i[e]; e++) ;
    var f = l - e;
    for (n = 1; n <= f && t[l - n] === i[u - n]; n++) ;
    return Zi = i.slice(e, 1 < n ? 1 - n : void 0);
  }
  function Ki(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Fi() {
    return !0;
  }
  function sf() {
    return !1;
  }
  function xt(e) {
    function t(l, n, i, u, f) {
      this._reactName = l, this._targetInst = i, this.type = n, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var d in e)
        e.hasOwnProperty(d) && (l = e[d], this[d] = l ? l(u) : u[d]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Fi : sf, this.isPropagationStopped = sf, this;
    }
    return A(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Fi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Fi);
      },
      persist: function() {
      },
      isPersistent: Fi
    }), t;
  }
  var yn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ji = xt(yn), La = A({}, yn, { view: 0, detail: 0 }), lv = xt(La), Xs, $s, Ga, Wi = A({}, La, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Qs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ga && (Ga && e.type === "mousemove" ? (Xs = e.screenX - Ga.screenX, $s = e.screenY - Ga.screenY) : $s = Xs = 0, Ga = e), Xs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : $s;
    }
  }), cf = xt(Wi), nv = A({}, Wi, { dataTransfer: 0 }), av = xt(nv), iv = A({}, La, { relatedTarget: 0 }), Vs = xt(iv), uv = A({}, yn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), sv = xt(uv), cv = A({}, yn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), rv = xt(cv), ov = A({}, yn, { data: 0 }), rf = xt(ov), fv = {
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
  }, dv = {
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
  }, mv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function hv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = mv[e]) ? !!t[e] : !1;
  }
  function Qs() {
    return hv;
  }
  var gv = A({}, La, {
    key: function(e) {
      if (e.key) {
        var t = fv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ki(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? dv[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Qs,
    charCode: function(e) {
      return e.type === "keypress" ? Ki(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ki(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), pv = xt(gv), vv = A({}, Wi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), of = xt(vv), yv = A({}, La, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Qs
  }), bv = xt(yv), xv = A({}, yn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Sv = xt(xv), _v = A({}, Wi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Nv = xt(_v), jv = A({}, yn, {
    newState: 0,
    oldState: 0
  }), Ev = xt(jv), Tv = [9, 13, 27, 32], Zs = dl && "CompositionEvent" in window, Ya = null;
  dl && "documentMode" in document && (Ya = document.documentMode);
  var Rv = dl && "TextEvent" in window && !Ya, ff = dl && (!Zs || Ya && 8 < Ya && 11 >= Ya), df = " ", mf = !1;
  function hf(e, t) {
    switch (e) {
      case "keyup":
        return Tv.indexOf(t.keyCode) !== -1;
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
  function gf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Fn = !1;
  function Mv(e, t) {
    switch (e) {
      case "compositionend":
        return gf(t);
      case "keypress":
        return t.which !== 32 ? null : (mf = !0, df);
      case "textInput":
        return e = t.data, e === df && mf ? null : e;
      default:
        return null;
    }
  }
  function Av(e, t) {
    if (Fn)
      return e === "compositionend" || !Zs && hf(e, t) ? (e = uf(), Zi = ks = Bl = null, Fn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ff && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ov = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function pf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ov[e.type] : t === "textarea";
  }
  function vf(e, t, l, n) {
    Zn ? Kn ? Kn.push(n) : Kn = [n] : Zn = n, t = Gu(t, "onChange"), 0 < t.length && (l = new Ji(
      "onChange",
      "change",
      null,
      l,
      n
    ), e.push({ event: l, listeners: t }));
  }
  var ka = null, Xa = null;
  function Cv(e) {
    Pm(e, 0);
  }
  function Ii(e) {
    var t = Ha(e);
    if (Wo(t)) return e;
  }
  function yf(e, t) {
    if (e === "change") return t;
  }
  var bf = !1;
  if (dl) {
    var Ks;
    if (dl) {
      var Fs = "oninput" in document;
      if (!Fs) {
        var xf = document.createElement("div");
        xf.setAttribute("oninput", "return;"), Fs = typeof xf.oninput == "function";
      }
      Ks = Fs;
    } else Ks = !1;
    bf = Ks && (!document.documentMode || 9 < document.documentMode);
  }
  function Sf() {
    ka && (ka.detachEvent("onpropertychange", _f), Xa = ka = null);
  }
  function _f(e) {
    if (e.propertyName === "value" && Ii(Xa)) {
      var t = [];
      vf(
        t,
        Xa,
        e,
        Ls(e)
      ), af(Cv, t);
    }
  }
  function Dv(e, t, l) {
    e === "focusin" ? (Sf(), ka = t, Xa = l, ka.attachEvent("onpropertychange", _f)) : e === "focusout" && Sf();
  }
  function zv(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ii(Xa);
  }
  function Uv(e, t) {
    if (e === "click") return Ii(t);
  }
  function wv(e, t) {
    if (e === "input" || e === "change")
      return Ii(t);
  }
  function Hv(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ot = typeof Object.is == "function" ? Object.is : Hv;
  function $a(e, t) {
    if (Ot(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), n = Object.keys(t);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var i = l[n];
      if (!we.call(t, i) || !Ot(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function Nf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function jf(e, t) {
    var l = Nf(e);
    e = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = e + l.textContent.length, e <= t && n >= t)
          return { node: l, offset: t - e };
        e = n;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Nf(l);
    }
  }
  function Ef(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ef(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Tf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Vi(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Vi(e.document);
    }
    return t;
  }
  function Js(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Bv = dl && "documentMode" in document && 11 >= document.documentMode, Jn = null, Ws = null, Va = null, Is = !1;
  function Rf(e, t, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Is || Jn == null || Jn !== Vi(n) || (n = Jn, "selectionStart" in n && Js(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Va && $a(Va, n) || (Va = n, n = Gu(Ws, "onSelect"), 0 < n.length && (t = new Ji(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: n }), t.target = Jn)));
  }
  function bn(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Wn = {
    animationend: bn("Animation", "AnimationEnd"),
    animationiteration: bn("Animation", "AnimationIteration"),
    animationstart: bn("Animation", "AnimationStart"),
    transitionrun: bn("Transition", "TransitionRun"),
    transitionstart: bn("Transition", "TransitionStart"),
    transitioncancel: bn("Transition", "TransitionCancel"),
    transitionend: bn("Transition", "TransitionEnd")
  }, Ps = {}, Mf = {};
  dl && (Mf = document.createElement("div").style, "AnimationEvent" in window || (delete Wn.animationend.animation, delete Wn.animationiteration.animation, delete Wn.animationstart.animation), "TransitionEvent" in window || delete Wn.transitionend.transition);
  function xn(e) {
    if (Ps[e]) return Ps[e];
    if (!Wn[e]) return e;
    var t = Wn[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Mf)
        return Ps[e] = t[l];
    return e;
  }
  var Af = xn("animationend"), Of = xn("animationiteration"), Cf = xn("animationstart"), qv = xn("transitionrun"), Lv = xn("transitionstart"), Gv = xn("transitioncancel"), Df = xn("transitionend"), zf = /* @__PURE__ */ new Map(), ec = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ec.push("scrollEnd");
  function Jt(e, t) {
    zf.set(e, t), vn(t, [e]);
  }
  var Pi = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Yt = [], In = 0, tc = 0;
  function eu() {
    for (var e = In, t = tc = In = 0; t < e; ) {
      var l = Yt[t];
      Yt[t++] = null;
      var n = Yt[t];
      Yt[t++] = null;
      var i = Yt[t];
      Yt[t++] = null;
      var u = Yt[t];
      if (Yt[t++] = null, n !== null && i !== null) {
        var f = n.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), n.pending = i;
      }
      u !== 0 && Uf(l, i, u);
    }
  }
  function tu(e, t, l, n) {
    Yt[In++] = e, Yt[In++] = t, Yt[In++] = l, Yt[In++] = n, tc |= n, e.lanes |= n, e = e.alternate, e !== null && (e.lanes |= n);
  }
  function lc(e, t, l, n) {
    return tu(e, t, l, n), lu(e);
  }
  function Sn(e, t) {
    return tu(e, null, null, t), lu(e);
  }
  function Uf(e, t, l) {
    e.lanes |= l;
    var n = e.alternate;
    n !== null && (n.lanes |= l);
    for (var i = !1, u = e.return; u !== null; )
      u.childLanes |= l, n = u.alternate, n !== null && (n.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (i = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, i && t !== null && (i = 31 - At(l), e = u.hiddenUpdates, n = e[i], n === null ? e[i] = [t] : n.push(t), t.lane = l | 536870912), u) : null;
  }
  function lu(e) {
    if (50 < mi)
      throw mi = 0, fr = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Pn = {};
  function Yv(e, t, l, n) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ct(e, t, l, n) {
    return new Yv(e, t, l, n);
  }
  function nc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ml(e, t) {
    var l = e.alternate;
    return l === null ? (l = Ct(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 65011712, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function wf(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function nu(e, t, l, n, i, u) {
    var f = 0;
    if (n = e, typeof e == "function") nc(e) && (f = 1);
    else if (typeof e == "string")
      f = Q0(
        e,
        l,
        $.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case L:
          return e = Ct(31, l, t, i), e.elementType = L, e.lanes = u, e;
        case G:
          return _n(l.children, i, u, t);
        case K:
          f = 8, i |= 24;
          break;
        case P:
          return e = Ct(12, l, t, i | 2), e.elementType = P, e.lanes = u, e;
        case le:
          return e = Ct(13, l, t, i), e.elementType = le, e.lanes = u, e;
        case ae:
          return e = Ct(19, l, t, i), e.elementType = ae, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case te:
                f = 10;
                break e;
              case q:
                f = 9;
                break e;
              case X:
                f = 11;
                break e;
              case V:
                f = 14;
                break e;
              case I:
                f = 16, n = null;
                break e;
            }
          f = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), n = null;
      }
    return t = Ct(f, l, t, i), t.elementType = e, t.type = n, t.lanes = u, t;
  }
  function _n(e, t, l, n) {
    return e = Ct(7, e, n, t), e.lanes = l, e;
  }
  function ac(e, t, l) {
    return e = Ct(6, e, null, t), e.lanes = l, e;
  }
  function Hf(e) {
    var t = Ct(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ic(e, t, l) {
    return t = Ct(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Bf = /* @__PURE__ */ new WeakMap();
  function kt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Bf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Ye(t)
      }, Bf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ye(t)
    };
  }
  var ea = [], ta = 0, au = null, Qa = 0, Xt = [], $t = 0, ql = null, tl = 1, ll = "";
  function hl(e, t) {
    ea[ta++] = Qa, ea[ta++] = au, au = e, Qa = t;
  }
  function qf(e, t, l) {
    Xt[$t++] = tl, Xt[$t++] = ll, Xt[$t++] = ql, ql = e;
    var n = tl;
    e = ll;
    var i = 32 - At(n) - 1;
    n &= ~(1 << i), l += 1;
    var u = 32 - At(t) + i;
    if (30 < u) {
      var f = i - i % 5;
      u = (n & (1 << f) - 1).toString(32), n >>= f, i -= f, tl = 1 << 32 - At(t) + i | l << i | n, ll = u + e;
    } else
      tl = 1 << u | l << i | n, ll = e;
  }
  function uc(e) {
    e.return !== null && (hl(e, 1), qf(e, 1, 0));
  }
  function sc(e) {
    for (; e === au; )
      au = ea[--ta], ea[ta] = null, Qa = ea[--ta], ea[ta] = null;
    for (; e === ql; )
      ql = Xt[--$t], Xt[$t] = null, ll = Xt[--$t], Xt[$t] = null, tl = Xt[--$t], Xt[$t] = null;
  }
  function Lf(e, t) {
    Xt[$t++] = tl, Xt[$t++] = ll, Xt[$t++] = ql, tl = t.id, ll = t.overflow, ql = e;
  }
  var ct = null, qe = null, ye = !1, Ll = null, Vt = !1, cc = Error(o(519));
  function Gl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Za(kt(t, e)), cc;
  }
  function Gf(e) {
    var t = e.stateNode, l = e.type, n = e.memoizedProps;
    switch (t[st] = e, t[bt] = n, l) {
      case "dialog":
        he("cancel", t), he("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        he("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < gi.length; l++)
          he(gi[l], t);
        break;
      case "source":
        he("error", t);
        break;
      case "img":
      case "image":
      case "link":
        he("error", t), he("load", t);
        break;
      case "details":
        he("toggle", t);
        break;
      case "input":
        he("invalid", t), Io(
          t,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        he("invalid", t);
        break;
      case "textarea":
        he("invalid", t), ef(t, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || n.suppressHydrationWarning === !0 || nh(t.textContent, l) ? (n.popover != null && (he("beforetoggle", t), he("toggle", t)), n.onScroll != null && he("scroll", t), n.onScrollEnd != null && he("scrollend", t), n.onClick != null && (t.onclick = fl), t = !0) : t = !1, t || Gl(e, !0);
  }
  function Yf(e) {
    for (ct = e.return; ct; )
      switch (ct.tag) {
        case 5:
        case 31:
        case 13:
          Vt = !1;
          return;
        case 27:
        case 3:
          Vt = !0;
          return;
        default:
          ct = ct.return;
      }
  }
  function la(e) {
    if (e !== ct) return !1;
    if (!ye) return Yf(e), ye = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Tr(e.type, e.memoizedProps)), l = !l), l && qe && Gl(e), Yf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      qe = dh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      qe = dh(e);
    } else
      t === 27 ? (t = qe, en(e.type) ? (e = Cr, Cr = null, qe = e) : qe = t) : qe = ct ? Zt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Nn() {
    qe = ct = null, ye = !1;
  }
  function rc() {
    var e = Ll;
    return e !== null && (jt === null ? jt = e : jt.push.apply(
      jt,
      e
    ), Ll = null), e;
  }
  function Za(e) {
    Ll === null ? Ll = [e] : Ll.push(e);
  }
  var oc = S(null), jn = null, gl = null;
  function Yl(e, t, l) {
    Y(oc, t._currentValue), t._currentValue = l;
  }
  function pl(e) {
    e._currentValue = oc.current, w(oc);
  }
  function fc(e, t, l) {
    for (; e !== null; ) {
      var n = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function dc(e, t, l, n) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var u = i.dependencies;
      if (u !== null) {
        var f = i.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var d = u;
          u = i;
          for (var b = 0; b < t.length; b++)
            if (d.context === t[b]) {
              u.lanes |= l, d = u.alternate, d !== null && (d.lanes |= l), fc(
                u.return,
                l,
                e
              ), n || (f = null);
              break e;
            }
          u = d.next;
        }
      } else if (i.tag === 18) {
        if (f = i.return, f === null) throw Error(o(341));
        f.lanes |= l, u = f.alternate, u !== null && (u.lanes |= l), fc(f, l, e), f = null;
      } else f = i.child;
      if (f !== null) f.return = i;
      else
        for (f = i; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (i = f.sibling, i !== null) {
            i.return = f.return, f = i;
            break;
          }
          f = f.return;
        }
      i = f;
    }
  }
  function na(e, t, l, n) {
    e = null;
    for (var i = t, u = !1; i !== null; ) {
      if (!u) {
        if ((i.flags & 524288) !== 0) u = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var f = i.alternate;
        if (f === null) throw Error(o(387));
        if (f = f.memoizedProps, f !== null) {
          var d = i.type;
          Ot(i.pendingProps.value, f.value) || (e !== null ? e.push(d) : e = [d]);
        }
      } else if (i === de.current) {
        if (f = i.alternate, f === null) throw Error(o(387));
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(xi) : e = [xi]);
      }
      i = i.return;
    }
    e !== null && dc(
      t,
      e,
      l,
      n
    ), t.flags |= 262144;
  }
  function iu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ot(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function En(e) {
    jn = e, gl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function rt(e) {
    return kf(jn, e);
  }
  function uu(e, t) {
    return jn === null && En(e), kf(e, t);
  }
  function kf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, gl === null) {
      if (e === null) throw Error(o(308));
      gl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else gl = gl.next = t;
    return l;
  }
  var kv = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        e.push(n);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Xv = a.unstable_scheduleCallback, $v = a.unstable_NormalPriority, Pe = {
    $$typeof: te,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function mc() {
    return {
      controller: new kv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ka(e) {
    e.refCount--, e.refCount === 0 && Xv($v, function() {
      e.controller.abort();
    });
  }
  var Fa = null, hc = 0, aa = 0, ia = null;
  function Vv(e, t) {
    if (Fa === null) {
      var l = Fa = [];
      hc = 0, aa = vr(), ia = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return hc++, t.then(Xf, Xf), t;
  }
  function Xf() {
    if (--hc === 0 && Fa !== null) {
      ia !== null && (ia.status = "fulfilled");
      var e = Fa;
      Fa = null, aa = 0, ia = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Qv(e, t) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        l.push(i);
      }
    };
    return e.then(
      function() {
        n.status = "fulfilled", n.value = t;
        for (var i = 0; i < l.length; i++) (0, l[i])(t);
      },
      function(i) {
        for (n.status = "rejected", n.reason = i, i = 0; i < l.length; i++)
          (0, l[i])(void 0);
      }
    ), n;
  }
  var $f = D.S;
  D.S = function(e, t) {
    Rm = Be(), typeof t == "object" && t !== null && typeof t.then == "function" && Vv(e, t), $f !== null && $f(e, t);
  };
  var Tn = S(null);
  function gc() {
    var e = Tn.current;
    return e !== null ? e : ze.pooledCache;
  }
  function su(e, t) {
    t === null ? Y(Tn, Tn.current) : Y(Tn, t.pool);
  }
  function Vf() {
    var e = gc();
    return e === null ? null : { parent: Pe._currentValue, pool: e };
  }
  var ua = Error(o(460)), pc = Error(o(474)), cu = Error(o(542)), ru = { then: function() {
  } };
  function Qf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Zf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(fl, fl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Ff(e), e;
      default:
        if (typeof t.status == "string") t.then(fl, fl);
        else {
          if (e = ze, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(n) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = n;
              }
            },
            function(n) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = n;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Ff(e), e;
        }
        throw Mn = t, ua;
    }
  }
  function Rn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Mn = l, ua) : l;
    }
  }
  var Mn = null;
  function Kf() {
    if (Mn === null) throw Error(o(459));
    var e = Mn;
    return Mn = null, e;
  }
  function Ff(e) {
    if (e === ua || e === cu)
      throw Error(o(483));
  }
  var sa = null, Ja = 0;
  function ou(e) {
    var t = Ja;
    return Ja += 1, sa === null && (sa = []), Zf(sa, e, t);
  }
  function Wa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function fu(e, t) {
    throw t.$$typeof === j ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Jf(e) {
    function t(N, x) {
      if (e) {
        var T = N.deletions;
        T === null ? (N.deletions = [x], N.flags |= 16) : T.push(x);
      }
    }
    function l(N, x) {
      if (!e) return null;
      for (; x !== null; )
        t(N, x), x = x.sibling;
      return null;
    }
    function n(N) {
      for (var x = /* @__PURE__ */ new Map(); N !== null; )
        N.key !== null ? x.set(N.key, N) : x.set(N.index, N), N = N.sibling;
      return x;
    }
    function i(N, x) {
      return N = ml(N, x), N.index = 0, N.sibling = null, N;
    }
    function u(N, x, T) {
      return N.index = T, e ? (T = N.alternate, T !== null ? (T = T.index, T < x ? (N.flags |= 67108866, x) : T) : (N.flags |= 67108866, x)) : (N.flags |= 1048576, x);
    }
    function f(N) {
      return e && N.alternate === null && (N.flags |= 67108866), N;
    }
    function d(N, x, T, U) {
      return x === null || x.tag !== 6 ? (x = ac(T, N.mode, U), x.return = N, x) : (x = i(x, T), x.return = N, x);
    }
    function b(N, x, T, U) {
      var J = T.type;
      return J === G ? z(
        N,
        x,
        T.props.children,
        U,
        T.key
      ) : x !== null && (x.elementType === J || typeof J == "object" && J !== null && J.$$typeof === I && Rn(J) === x.type) ? (x = i(x, T.props), Wa(x, T), x.return = N, x) : (x = nu(
        T.type,
        T.key,
        T.props,
        null,
        N.mode,
        U
      ), Wa(x, T), x.return = N, x);
    }
    function R(N, x, T, U) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== T.containerInfo || x.stateNode.implementation !== T.implementation ? (x = ic(T, N.mode, U), x.return = N, x) : (x = i(x, T.children || []), x.return = N, x);
    }
    function z(N, x, T, U, J) {
      return x === null || x.tag !== 7 ? (x = _n(
        T,
        N.mode,
        U,
        J
      ), x.return = N, x) : (x = i(x, T), x.return = N, x);
    }
    function H(N, x, T) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = ac(
          "" + x,
          N.mode,
          T
        ), x.return = N, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case C:
            return T = nu(
              x.type,
              x.key,
              x.props,
              null,
              N.mode,
              T
            ), Wa(T, x), T.return = N, T;
          case B:
            return x = ic(
              x,
              N.mode,
              T
            ), x.return = N, x;
          case I:
            return x = Rn(x), H(N, x, T);
        }
        if (Ze(x) || ce(x))
          return x = _n(
            x,
            N.mode,
            T,
            null
          ), x.return = N, x;
        if (typeof x.then == "function")
          return H(N, ou(x), T);
        if (x.$$typeof === te)
          return H(
            N,
            uu(N, x),
            T
          );
        fu(N, x);
      }
      return null;
    }
    function M(N, x, T, U) {
      var J = x !== null ? x.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return J !== null ? null : d(N, x, "" + T, U);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case C:
            return T.key === J ? b(N, x, T, U) : null;
          case B:
            return T.key === J ? R(N, x, T, U) : null;
          case I:
            return T = Rn(T), M(N, x, T, U);
        }
        if (Ze(T) || ce(T))
          return J !== null ? null : z(N, x, T, U, null);
        if (typeof T.then == "function")
          return M(
            N,
            x,
            ou(T),
            U
          );
        if (T.$$typeof === te)
          return M(
            N,
            x,
            uu(N, T),
            U
          );
        fu(N, T);
      }
      return null;
    }
    function O(N, x, T, U, J) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return N = N.get(T) || null, d(x, N, "" + U, J);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case C:
            return N = N.get(
              U.key === null ? T : U.key
            ) || null, b(x, N, U, J);
          case B:
            return N = N.get(
              U.key === null ? T : U.key
            ) || null, R(x, N, U, J);
          case I:
            return U = Rn(U), O(
              N,
              x,
              T,
              U,
              J
            );
        }
        if (Ze(U) || ce(U))
          return N = N.get(T) || null, z(x, N, U, J, null);
        if (typeof U.then == "function")
          return O(
            N,
            x,
            T,
            ou(U),
            J
          );
        if (U.$$typeof === te)
          return O(
            N,
            x,
            T,
            uu(x, U),
            J
          );
        fu(x, U);
      }
      return null;
    }
    function Z(N, x, T, U) {
      for (var J = null, _e = null, F = x, fe = x = 0, pe = null; F !== null && fe < T.length; fe++) {
        F.index > fe ? (pe = F, F = null) : pe = F.sibling;
        var Ne = M(
          N,
          F,
          T[fe],
          U
        );
        if (Ne === null) {
          F === null && (F = pe);
          break;
        }
        e && F && Ne.alternate === null && t(N, F), x = u(Ne, x, fe), _e === null ? J = Ne : _e.sibling = Ne, _e = Ne, F = pe;
      }
      if (fe === T.length)
        return l(N, F), ye && hl(N, fe), J;
      if (F === null) {
        for (; fe < T.length; fe++)
          F = H(N, T[fe], U), F !== null && (x = u(
            F,
            x,
            fe
          ), _e === null ? J = F : _e.sibling = F, _e = F);
        return ye && hl(N, fe), J;
      }
      for (F = n(F); fe < T.length; fe++)
        pe = O(
          F,
          N,
          fe,
          T[fe],
          U
        ), pe !== null && (e && pe.alternate !== null && F.delete(
          pe.key === null ? fe : pe.key
        ), x = u(
          pe,
          x,
          fe
        ), _e === null ? J = pe : _e.sibling = pe, _e = pe);
      return e && F.forEach(function(un) {
        return t(N, un);
      }), ye && hl(N, fe), J;
    }
    function ne(N, x, T, U) {
      if (T == null) throw Error(o(151));
      for (var J = null, _e = null, F = x, fe = x = 0, pe = null, Ne = T.next(); F !== null && !Ne.done; fe++, Ne = T.next()) {
        F.index > fe ? (pe = F, F = null) : pe = F.sibling;
        var un = M(N, F, Ne.value, U);
        if (un === null) {
          F === null && (F = pe);
          break;
        }
        e && F && un.alternate === null && t(N, F), x = u(un, x, fe), _e === null ? J = un : _e.sibling = un, _e = un, F = pe;
      }
      if (Ne.done)
        return l(N, F), ye && hl(N, fe), J;
      if (F === null) {
        for (; !Ne.done; fe++, Ne = T.next())
          Ne = H(N, Ne.value, U), Ne !== null && (x = u(Ne, x, fe), _e === null ? J = Ne : _e.sibling = Ne, _e = Ne);
        return ye && hl(N, fe), J;
      }
      for (F = n(F); !Ne.done; fe++, Ne = T.next())
        Ne = O(F, N, fe, Ne.value, U), Ne !== null && (e && Ne.alternate !== null && F.delete(Ne.key === null ? fe : Ne.key), x = u(Ne, x, fe), _e === null ? J = Ne : _e.sibling = Ne, _e = Ne);
      return e && F.forEach(function(ny) {
        return t(N, ny);
      }), ye && hl(N, fe), J;
    }
    function Ce(N, x, T, U) {
      if (typeof T == "object" && T !== null && T.type === G && T.key === null && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case C:
            e: {
              for (var J = T.key; x !== null; ) {
                if (x.key === J) {
                  if (J = T.type, J === G) {
                    if (x.tag === 7) {
                      l(
                        N,
                        x.sibling
                      ), U = i(
                        x,
                        T.props.children
                      ), U.return = N, N = U;
                      break e;
                    }
                  } else if (x.elementType === J || typeof J == "object" && J !== null && J.$$typeof === I && Rn(J) === x.type) {
                    l(
                      N,
                      x.sibling
                    ), U = i(x, T.props), Wa(U, T), U.return = N, N = U;
                    break e;
                  }
                  l(N, x);
                  break;
                } else t(N, x);
                x = x.sibling;
              }
              T.type === G ? (U = _n(
                T.props.children,
                N.mode,
                U,
                T.key
              ), U.return = N, N = U) : (U = nu(
                T.type,
                T.key,
                T.props,
                null,
                N.mode,
                U
              ), Wa(U, T), U.return = N, N = U);
            }
            return f(N);
          case B:
            e: {
              for (J = T.key; x !== null; ) {
                if (x.key === J)
                  if (x.tag === 4 && x.stateNode.containerInfo === T.containerInfo && x.stateNode.implementation === T.implementation) {
                    l(
                      N,
                      x.sibling
                    ), U = i(x, T.children || []), U.return = N, N = U;
                    break e;
                  } else {
                    l(N, x);
                    break;
                  }
                else t(N, x);
                x = x.sibling;
              }
              U = ic(T, N.mode, U), U.return = N, N = U;
            }
            return f(N);
          case I:
            return T = Rn(T), Ce(
              N,
              x,
              T,
              U
            );
        }
        if (Ze(T))
          return Z(
            N,
            x,
            T,
            U
          );
        if (ce(T)) {
          if (J = ce(T), typeof J != "function") throw Error(o(150));
          return T = J.call(T), ne(
            N,
            x,
            T,
            U
          );
        }
        if (typeof T.then == "function")
          return Ce(
            N,
            x,
            ou(T),
            U
          );
        if (T.$$typeof === te)
          return Ce(
            N,
            x,
            uu(N, T),
            U
          );
        fu(N, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, x !== null && x.tag === 6 ? (l(N, x.sibling), U = i(x, T), U.return = N, N = U) : (l(N, x), U = ac(T, N.mode, U), U.return = N, N = U), f(N)) : l(N, x);
    }
    return function(N, x, T, U) {
      try {
        Ja = 0;
        var J = Ce(
          N,
          x,
          T,
          U
        );
        return sa = null, J;
      } catch (F) {
        if (F === ua || F === cu) throw F;
        var _e = Ct(29, F, null, N.mode);
        return _e.lanes = U, _e.return = N, _e;
      } finally {
      }
    };
  }
  var An = Jf(!0), Wf = Jf(!1), kl = !1;
  function vc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function yc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Xl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function $l(e, t, l) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Ee & 2) !== 0) {
      var i = n.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), n.pending = t, t = lu(e), Uf(e, null, l), t;
    }
    return tu(e, n, t, l), lu(e);
  }
  function Ia(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var n = t.lanes;
      n &= e.pendingLanes, l |= n, t.lanes = l, Yo(e, l);
    }
  }
  function bc(e, t) {
    var l = e.updateQueue, n = e.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var i = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var f = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? i = u = f : u = u.next = f, l = l.next;
        } while (l !== null);
        u === null ? i = u = t : u = u.next = t;
      } else i = u = t;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: n.shared,
        callbacks: n.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var xc = !1;
  function Pa() {
    if (xc) {
      var e = ia;
      if (e !== null) throw e;
    }
  }
  function ei(e, t, l, n) {
    xc = !1;
    var i = e.updateQueue;
    kl = !1;
    var u = i.firstBaseUpdate, f = i.lastBaseUpdate, d = i.shared.pending;
    if (d !== null) {
      i.shared.pending = null;
      var b = d, R = b.next;
      b.next = null, f === null ? u = R : f.next = R, f = b;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, d = z.lastBaseUpdate, d !== f && (d === null ? z.firstBaseUpdate = R : d.next = R, z.lastBaseUpdate = b));
    }
    if (u !== null) {
      var H = i.baseState;
      f = 0, z = R = b = null, d = u;
      do {
        var M = d.lane & -536870913, O = M !== d.lane;
        if (O ? (ge & M) === M : (n & M) === M) {
          M !== 0 && M === aa && (xc = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: null,
            next: null
          });
          e: {
            var Z = e, ne = d;
            M = t;
            var Ce = l;
            switch (ne.tag) {
              case 1:
                if (Z = ne.payload, typeof Z == "function") {
                  H = Z.call(Ce, H, M);
                  break e;
                }
                H = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = ne.payload, M = typeof Z == "function" ? Z.call(Ce, H, M) : Z, M == null) break e;
                H = A({}, H, M);
                break e;
              case 2:
                kl = !0;
            }
          }
          M = d.callback, M !== null && (e.flags |= 64, O && (e.flags |= 8192), O = i.callbacks, O === null ? i.callbacks = [M] : O.push(M));
        } else
          O = {
            lane: M,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          }, z === null ? (R = z = O, b = H) : z = z.next = O, f |= M;
        if (d = d.next, d === null) {
          if (d = i.shared.pending, d === null)
            break;
          O = d, d = O.next, O.next = null, i.lastBaseUpdate = O, i.shared.pending = null;
        }
      } while (!0);
      z === null && (b = H), i.baseState = b, i.firstBaseUpdate = R, i.lastBaseUpdate = z, u === null && (i.shared.lanes = 0), Fl |= f, e.lanes = f, e.memoizedState = H;
    }
  }
  function If(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Pf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        If(l[e], t);
  }
  var ca = S(null), du = S(0);
  function ed(e, t) {
    e = El, Y(du, e), Y(ca, t), El = e | t.baseLanes;
  }
  function Sc() {
    Y(du, El), Y(ca, ca.current);
  }
  function _c() {
    El = du.current, w(ca), w(du);
  }
  var Dt = S(null), Qt = null;
  function Vl(e) {
    var t = e.alternate;
    Y(Je, Je.current & 1), Y(Dt, e), Qt === null && (t === null || ca.current !== null || t.memoizedState !== null) && (Qt = e);
  }
  function Nc(e) {
    Y(Je, Je.current), Y(Dt, e), Qt === null && (Qt = e);
  }
  function td(e) {
    e.tag === 22 ? (Y(Je, Je.current), Y(Dt, e), Qt === null && (Qt = e)) : Ql();
  }
  function Ql() {
    Y(Je, Je.current), Y(Dt, Dt.current);
  }
  function zt(e) {
    w(Dt), Qt === e && (Qt = null), w(Je);
  }
  var Je = S(0);
  function mu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ar(l) || Or(l)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var vl = 0, oe = null, Ae = null, et = null, hu = !1, ra = !1, On = !1, gu = 0, ti = 0, oa = null, Zv = 0;
  function Ve() {
    throw Error(o(321));
  }
  function jc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Ot(e[l], t[l])) return !1;
    return !0;
  }
  function Ec(e, t, l, n, i, u) {
    return vl = u, oe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? qd : Gc, On = !1, u = l(n, i), On = !1, ra && (u = nd(
      t,
      l,
      n,
      i
    )), ld(e), u;
  }
  function ld(e) {
    D.H = ai;
    var t = Ae !== null && Ae.next !== null;
    if (vl = 0, et = Ae = oe = null, hu = !1, ti = 0, oa = null, t) throw Error(o(300));
    e === null || tt || (e = e.dependencies, e !== null && iu(e) && (tt = !0));
  }
  function nd(e, t, l, n) {
    oe = e;
    var i = 0;
    do {
      if (ra && (oa = null), ti = 0, ra = !1, 25 <= i) throw Error(o(301));
      if (i += 1, et = Ae = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      D.H = Ld, u = t(l, n);
    } while (ra);
    return u;
  }
  function Kv() {
    var e = D.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? li(t) : t, e = e.useState()[0], (Ae !== null ? Ae.memoizedState : null) !== e && (oe.flags |= 1024), t;
  }
  function Tc() {
    var e = gu !== 0;
    return gu = 0, e;
  }
  function Rc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Mc(e) {
    if (hu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      hu = !1;
    }
    vl = 0, et = Ae = oe = null, ra = !1, ti = gu = 0, oa = null;
  }
  function gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return et === null ? oe.memoizedState = et = e : et = et.next = e, et;
  }
  function We() {
    if (Ae === null) {
      var e = oe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ae.next;
    var t = et === null ? oe.memoizedState : et.next;
    if (t !== null)
      et = t, Ae = e;
    else {
      if (e === null)
        throw oe.alternate === null ? Error(o(467)) : Error(o(310));
      Ae = e, e = {
        memoizedState: Ae.memoizedState,
        baseState: Ae.baseState,
        baseQueue: Ae.baseQueue,
        queue: Ae.queue,
        next: null
      }, et === null ? oe.memoizedState = et = e : et = et.next = e;
    }
    return et;
  }
  function pu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function li(e) {
    var t = ti;
    return ti += 1, oa === null && (oa = []), e = Zf(oa, e, t), t = oe, (et === null ? t.memoizedState : et.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? qd : Gc), e;
  }
  function vu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return li(e);
      if (e.$$typeof === te) return rt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Ac(e) {
    var t = null, l = oe.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var n = oe.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (t = {
        data: n.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = pu(), oe.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), n = 0; n < e; n++)
        l[n] = W;
    return t.index++, l;
  }
  function yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function yu(e) {
    var t = We();
    return Oc(t, Ae, e);
  }
  function Oc(e, t, l) {
    var n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = l;
    var i = e.baseQueue, u = n.pending;
    if (u !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = u.next, u.next = f;
      }
      t.baseQueue = i = u, n.pending = null;
    }
    if (u = e.baseState, i === null) e.memoizedState = u;
    else {
      t = i.next;
      var d = f = null, b = null, R = t, z = !1;
      do {
        var H = R.lane & -536870913;
        if (H !== R.lane ? (ge & H) === H : (vl & H) === H) {
          var M = R.revertLane;
          if (M === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null
            }), H === aa && (z = !0);
          else if ((vl & M) === M) {
            R = R.next, M === aa && (z = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: R.revertLane,
              gesture: null,
              action: R.action,
              hasEagerState: R.hasEagerState,
              eagerState: R.eagerState,
              next: null
            }, b === null ? (d = b = H, f = u) : b = b.next = H, oe.lanes |= M, Fl |= M;
          H = R.action, On && l(u, H), u = R.hasEagerState ? R.eagerState : l(u, H);
        } else
          M = {
            lane: H,
            revertLane: R.revertLane,
            gesture: R.gesture,
            action: R.action,
            hasEagerState: R.hasEagerState,
            eagerState: R.eagerState,
            next: null
          }, b === null ? (d = b = M, f = u) : b = b.next = M, oe.lanes |= H, Fl |= H;
        R = R.next;
      } while (R !== null && R !== t);
      if (b === null ? f = u : b.next = d, !Ot(u, e.memoizedState) && (tt = !0, z && (l = ia, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = f, e.baseQueue = b, n.lastRenderedState = u;
    }
    return i === null && (n.lanes = 0), [e.memoizedState, n.dispatch];
  }
  function Cc(e) {
    var t = We(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var n = l.dispatch, i = l.pending, u = t.memoizedState;
    if (i !== null) {
      l.pending = null;
      var f = i = i.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== i);
      Ot(u, t.memoizedState) || (tt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, n];
  }
  function ad(e, t, l) {
    var n = oe, i = We(), u = ye;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var f = !Ot(
      (Ae || i).memoizedState,
      l
    );
    if (f && (i.memoizedState = l, tt = !0), i = i.queue, Uc(sd.bind(null, n, i, e), [
      e
    ]), i.getSnapshot !== t || f || et !== null && et.memoizedState.tag & 1) {
      if (n.flags |= 2048, fa(
        9,
        { destroy: void 0 },
        ud.bind(
          null,
          n,
          i,
          l,
          t
        ),
        null
      ), ze === null) throw Error(o(349));
      u || (vl & 127) !== 0 || id(n, t, l);
    }
    return l;
  }
  function id(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = oe.updateQueue, t === null ? (t = pu(), oe.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function ud(e, t, l, n) {
    t.value = l, t.getSnapshot = n, cd(t) && rd(e);
  }
  function sd(e, t, l) {
    return l(function() {
      cd(t) && rd(e);
    });
  }
  function cd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Ot(e, l);
    } catch {
      return !0;
    }
  }
  function rd(e) {
    var t = Sn(e, 2);
    t !== null && Et(t, e, 2);
  }
  function Dc(e) {
    var t = gt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), On) {
        wl(!0);
        try {
          l();
        } finally {
          wl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yl,
      lastRenderedState: e
    }, t;
  }
  function od(e, t, l, n) {
    return e.baseState = l, Oc(
      e,
      Ae,
      typeof n == "function" ? n : yl
    );
  }
  function Fv(e, t, l, n, i) {
    if (Su(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          u.listeners.push(f);
        }
      };
      D.T !== null ? l(!0) : u.isTransition = !1, n(u), l = t.pending, l === null ? (u.next = t.pending = u, fd(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function fd(e, t) {
    var l = t.action, n = t.payload, i = e.state;
    if (t.isTransition) {
      var u = D.T, f = {};
      D.T = f;
      try {
        var d = l(i, n), b = D.S;
        b !== null && b(f, d), dd(e, t, d);
      } catch (R) {
        zc(e, t, R);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), D.T = u;
      }
    } else
      try {
        u = l(i, n), dd(e, t, u);
      } catch (R) {
        zc(e, t, R);
      }
  }
  function dd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        md(e, t, n);
      },
      function(n) {
        return zc(e, t, n);
      }
    ) : md(e, t, l);
  }
  function md(e, t, l) {
    t.status = "fulfilled", t.value = l, hd(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, fd(e, l)));
  }
  function zc(e, t, l) {
    var n = e.pending;
    if (e.pending = null, n !== null) {
      n = n.next;
      do
        t.status = "rejected", t.reason = l, hd(t), t = t.next;
      while (t !== n);
    }
    e.action = null;
  }
  function hd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function gd(e, t) {
    return t;
  }
  function pd(e, t) {
    if (ye) {
      var l = ze.formState;
      if (l !== null) {
        e: {
          var n = oe;
          if (ye) {
            if (qe) {
              t: {
                for (var i = qe, u = Vt; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break t;
                  }
                  if (i = Zt(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                qe = Zt(
                  i.nextSibling
                ), n = i.data === "F!";
                break e;
              }
            }
            Gl(n);
          }
          n = !1;
        }
        n && (t = l[0]);
      }
    }
    return l = gt(), l.memoizedState = l.baseState = t, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: gd,
      lastRenderedState: t
    }, l.queue = n, l = wd.bind(
      null,
      oe,
      n
    ), n.dispatch = l, n = Dc(!1), u = Lc.bind(
      null,
      oe,
      !1,
      n.queue
    ), n = gt(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, n.queue = i, l = Fv.bind(
      null,
      oe,
      i,
      u,
      l
    ), i.dispatch = l, n.memoizedState = e, [t, l, !1];
  }
  function vd(e) {
    var t = We();
    return yd(t, Ae, e);
  }
  function yd(e, t, l) {
    if (t = Oc(
      e,
      t,
      gd
    )[0], e = yu(yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var n = li(t);
      } catch (f) {
        throw f === ua ? cu : f;
      }
    else n = t;
    t = We();
    var i = t.queue, u = i.dispatch;
    return l !== t.memoizedState && (oe.flags |= 2048, fa(
      9,
      { destroy: void 0 },
      Jv.bind(null, i, l),
      null
    )), [n, u, e];
  }
  function Jv(e, t) {
    e.action = t;
  }
  function bd(e) {
    var t = We(), l = Ae;
    if (l !== null)
      return yd(t, l, e);
    We(), t = t.memoizedState, l = We();
    var n = l.queue.dispatch;
    return l.memoizedState = e, [t, n, !1];
  }
  function fa(e, t, l, n) {
    return e = { tag: e, create: l, deps: n, inst: t, next: null }, t = oe.updateQueue, t === null && (t = pu(), oe.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (n = l.next, l.next = e, e.next = n, t.lastEffect = e), e;
  }
  function xd() {
    return We().memoizedState;
  }
  function bu(e, t, l, n) {
    var i = gt();
    oe.flags |= e, i.memoizedState = fa(
      1 | t,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function xu(e, t, l, n) {
    var i = We();
    n = n === void 0 ? null : n;
    var u = i.memoizedState.inst;
    Ae !== null && n !== null && jc(n, Ae.memoizedState.deps) ? i.memoizedState = fa(t, u, l, n) : (oe.flags |= e, i.memoizedState = fa(
      1 | t,
      u,
      l,
      n
    ));
  }
  function Sd(e, t) {
    bu(8390656, 8, e, t);
  }
  function Uc(e, t) {
    xu(2048, 8, e, t);
  }
  function Wv(e) {
    oe.flags |= 4;
    var t = oe.updateQueue;
    if (t === null)
      t = pu(), oe.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function _d(e) {
    var t = We().memoizedState;
    return Wv({ ref: t, nextImpl: e }), function() {
      if ((Ee & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Nd(e, t) {
    return xu(4, 2, e, t);
  }
  function jd(e, t) {
    return xu(4, 4, e, t);
  }
  function Ed(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Td(e, t, l) {
    l = l != null ? l.concat([e]) : null, xu(4, 4, Ed.bind(null, t, e), l);
  }
  function wc() {
  }
  function Rd(e, t) {
    var l = We();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    return t !== null && jc(t, n[1]) ? n[0] : (l.memoizedState = [e, t], e);
  }
  function Md(e, t) {
    var l = We();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    if (t !== null && jc(t, n[1]))
      return n[0];
    if (n = e(), On) {
      wl(!0);
      try {
        e();
      } finally {
        wl(!1);
      }
    }
    return l.memoizedState = [n, t], n;
  }
  function Hc(e, t, l) {
    return l === void 0 || (vl & 1073741824) !== 0 && (ge & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Am(), oe.lanes |= e, Fl |= e, l);
  }
  function Ad(e, t, l, n) {
    return Ot(l, t) ? l : ca.current !== null ? (e = Hc(e, l, n), Ot(e, t) || (tt = !0), e) : (vl & 42) === 0 || (vl & 1073741824) !== 0 && (ge & 261930) === 0 ? (tt = !0, e.memoizedState = l) : (e = Am(), oe.lanes |= e, Fl |= e, t);
  }
  function Od(e, t, l, n, i) {
    var u = k.p;
    k.p = u !== 0 && 8 > u ? u : 8;
    var f = D.T, d = {};
    D.T = d, Lc(e, !1, t, l);
    try {
      var b = i(), R = D.S;
      if (R !== null && R(d, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var z = Qv(
          b,
          n
        );
        ni(
          e,
          t,
          z,
          Ht(e)
        );
      } else
        ni(
          e,
          t,
          n,
          Ht(e)
        );
    } catch (H) {
      ni(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: H },
        Ht()
      );
    } finally {
      k.p = u, f !== null && d.types !== null && (f.types = d.types), D.T = f;
    }
  }
  function Iv() {
  }
  function Bc(e, t, l, n) {
    if (e.tag !== 5) throw Error(o(476));
    var i = Cd(e).queue;
    Od(
      e,
      i,
      t,
      ee,
      l === null ? Iv : function() {
        return Dd(e), l(n);
      }
    );
  }
  function Cd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: ee
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Dd(e) {
    var t = Cd(e);
    t.next === null && (t = e.alternate.memoizedState), ni(
      e,
      t.next.queue,
      {},
      Ht()
    );
  }
  function qc() {
    return rt(xi);
  }
  function zd() {
    return We().memoizedState;
  }
  function Ud() {
    return We().memoizedState;
  }
  function Pv(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ht();
          e = Xl(l);
          var n = $l(t, e, l);
          n !== null && (Et(n, t, l), Ia(n, t, l)), t = { cache: mc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function e0(e, t, l) {
    var n = Ht();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Su(e) ? Hd(t, l) : (l = lc(e, t, l, n), l !== null && (Et(l, e, n), Bd(l, t, n)));
  }
  function wd(e, t, l) {
    var n = Ht();
    ni(e, t, l, n);
  }
  function ni(e, t, l, n) {
    var i = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Su(e)) Hd(t, i);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, d = u(f, l);
          if (i.hasEagerState = !0, i.eagerState = d, Ot(d, f))
            return tu(e, t, i, 0), ze === null && eu(), !1;
        } catch {
        } finally {
        }
      if (l = lc(e, t, i, n), l !== null)
        return Et(l, e, n), Bd(l, t, n), !0;
    }
    return !1;
  }
  function Lc(e, t, l, n) {
    if (n = {
      lane: 2,
      revertLane: vr(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Su(e)) {
      if (t) throw Error(o(479));
    } else
      t = lc(
        e,
        l,
        n,
        2
      ), t !== null && Et(t, e, 2);
  }
  function Su(e) {
    var t = e.alternate;
    return e === oe || t !== null && t === oe;
  }
  function Hd(e, t) {
    ra = hu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Bd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var n = t.lanes;
      n &= e.pendingLanes, l |= n, t.lanes = l, Yo(e, l);
    }
  }
  var ai = {
    readContext: rt,
    use: vu,
    useCallback: Ve,
    useContext: Ve,
    useEffect: Ve,
    useImperativeHandle: Ve,
    useLayoutEffect: Ve,
    useInsertionEffect: Ve,
    useMemo: Ve,
    useReducer: Ve,
    useRef: Ve,
    useState: Ve,
    useDebugValue: Ve,
    useDeferredValue: Ve,
    useTransition: Ve,
    useSyncExternalStore: Ve,
    useId: Ve,
    useHostTransitionStatus: Ve,
    useFormState: Ve,
    useActionState: Ve,
    useOptimistic: Ve,
    useMemoCache: Ve,
    useCacheRefresh: Ve
  };
  ai.useEffectEvent = Ve;
  var qd = {
    readContext: rt,
    use: vu,
    useCallback: function(e, t) {
      return gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: rt,
    useEffect: Sd,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, bu(
        4194308,
        4,
        Ed.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return bu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      bu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = gt();
      t = t === void 0 ? null : t;
      var n = e();
      if (On) {
        wl(!0);
        try {
          e();
        } finally {
          wl(!1);
        }
      }
      return l.memoizedState = [n, t], n;
    },
    useReducer: function(e, t, l) {
      var n = gt();
      if (l !== void 0) {
        var i = l(t);
        if (On) {
          wl(!0);
          try {
            l(t);
          } finally {
            wl(!1);
          }
        }
      } else i = t;
      return n.memoizedState = n.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
      }, n.queue = e, e = e.dispatch = e0.bind(
        null,
        oe,
        e
      ), [n.memoizedState, e];
    },
    useRef: function(e) {
      var t = gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Dc(e);
      var t = e.queue, l = wd.bind(null, oe, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: wc,
    useDeferredValue: function(e, t) {
      var l = gt();
      return Hc(l, e, t);
    },
    useTransition: function() {
      var e = Dc(!1);
      return e = Od.bind(
        null,
        oe,
        e.queue,
        !0,
        !1
      ), gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var n = oe, i = gt();
      if (ye) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), ze === null)
          throw Error(o(349));
        (ge & 127) !== 0 || id(n, t, l);
      }
      i.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return i.queue = u, Sd(sd.bind(null, n, u, e), [
        e
      ]), n.flags |= 2048, fa(
        9,
        { destroy: void 0 },
        ud.bind(
          null,
          n,
          u,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = gt(), t = ze.identifierPrefix;
      if (ye) {
        var l = ll, n = tl;
        l = (n & ~(1 << 32 - At(n) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = gu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Zv++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: qc,
    useFormState: pd,
    useActionState: pd,
    useOptimistic: function(e) {
      var t = gt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Lc.bind(
        null,
        oe,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Ac,
    useCacheRefresh: function() {
      return gt().memoizedState = Pv.bind(
        null,
        oe
      );
    },
    useEffectEvent: function(e) {
      var t = gt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ee & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Gc = {
    readContext: rt,
    use: vu,
    useCallback: Rd,
    useContext: rt,
    useEffect: Uc,
    useImperativeHandle: Td,
    useInsertionEffect: Nd,
    useLayoutEffect: jd,
    useMemo: Md,
    useReducer: yu,
    useRef: xd,
    useState: function() {
      return yu(yl);
    },
    useDebugValue: wc,
    useDeferredValue: function(e, t) {
      var l = We();
      return Ad(
        l,
        Ae.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = yu(yl)[0], t = We().memoizedState;
      return [
        typeof e == "boolean" ? e : li(e),
        t
      ];
    },
    useSyncExternalStore: ad,
    useId: zd,
    useHostTransitionStatus: qc,
    useFormState: vd,
    useActionState: vd,
    useOptimistic: function(e, t) {
      var l = We();
      return od(l, Ae, e, t);
    },
    useMemoCache: Ac,
    useCacheRefresh: Ud
  };
  Gc.useEffectEvent = _d;
  var Ld = {
    readContext: rt,
    use: vu,
    useCallback: Rd,
    useContext: rt,
    useEffect: Uc,
    useImperativeHandle: Td,
    useInsertionEffect: Nd,
    useLayoutEffect: jd,
    useMemo: Md,
    useReducer: Cc,
    useRef: xd,
    useState: function() {
      return Cc(yl);
    },
    useDebugValue: wc,
    useDeferredValue: function(e, t) {
      var l = We();
      return Ae === null ? Hc(l, e, t) : Ad(
        l,
        Ae.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Cc(yl)[0], t = We().memoizedState;
      return [
        typeof e == "boolean" ? e : li(e),
        t
      ];
    },
    useSyncExternalStore: ad,
    useId: zd,
    useHostTransitionStatus: qc,
    useFormState: bd,
    useActionState: bd,
    useOptimistic: function(e, t) {
      var l = We();
      return Ae !== null ? od(l, Ae, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Ac,
    useCacheRefresh: Ud
  };
  Ld.useEffectEvent = _d;
  function Yc(e, t, l, n) {
    t = e.memoizedState, l = l(n, t), l = l == null ? t : A({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var kc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var n = Ht(), i = Xl(n);
      i.payload = t, l != null && (i.callback = l), t = $l(e, i, n), t !== null && (Et(t, e, n), Ia(t, e, n));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var n = Ht(), i = Xl(n);
      i.tag = 1, i.payload = t, l != null && (i.callback = l), t = $l(e, i, n), t !== null && (Et(t, e, n), Ia(t, e, n));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ht(), n = Xl(l);
      n.tag = 2, t != null && (n.callback = t), t = $l(e, n, l), t !== null && (Et(t, e, l), Ia(t, e, l));
    }
  };
  function Gd(e, t, l, n, i, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, u, f) : t.prototype && t.prototype.isPureReactComponent ? !$a(l, n) || !$a(i, u) : !0;
  }
  function Yd(e, t, l, n) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, n), t.state !== e && kc.enqueueReplaceState(t, t.state, null);
  }
  function Cn(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var n in t)
        n !== "ref" && (l[n] = t[n]);
    }
    if (e = e.defaultProps) {
      l === t && (l = A({}, l));
      for (var i in e)
        l[i] === void 0 && (l[i] = e[i]);
    }
    return l;
  }
  function kd(e) {
    Pi(e);
  }
  function Xd(e) {
    console.error(e);
  }
  function $d(e) {
    Pi(e);
  }
  function _u(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Vd(e, t, l) {
    try {
      var n = e.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Xc(e, t, l) {
    return l = Xl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      _u(e, t);
    }, l;
  }
  function Qd(e) {
    return e = Xl(e), e.tag = 3, e;
  }
  function Zd(e, t, l, n) {
    var i = l.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = n.value;
      e.payload = function() {
        return i(u);
      }, e.callback = function() {
        Vd(t, l, n);
      };
    }
    var f = l.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      Vd(t, l, n), typeof i != "function" && (Jl === null ? Jl = /* @__PURE__ */ new Set([this]) : Jl.add(this));
      var d = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function t0(e, t, l, n, i) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (t = l.alternate, t !== null && na(
        t,
        l,
        i,
        !0
      ), l = Dt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Qt === null ? Uu() : l.alternate === null && Qe === 0 && (Qe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = i, n === ru ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : t.add(n), hr(e, n, i)), !1;
          case 22:
            return l.flags |= 65536, n === ru ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), hr(e, n, i)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return hr(e, n, i), Uu(), !1;
    }
    if (ye)
      return t = Dt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, n !== cc && (e = Error(o(422), { cause: n }), Za(kt(e, l)))) : (n !== cc && (t = Error(o(423), {
        cause: n
      }), Za(
        kt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, n = kt(n, l), i = Xc(
        e.stateNode,
        n,
        i
      ), bc(e, i), Qe !== 4 && (Qe = 2)), !1;
    var u = Error(o(520), { cause: n });
    if (u = kt(u, l), di === null ? di = [u] : di.push(u), Qe !== 4 && (Qe = 2), t === null) return !0;
    n = kt(n, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = i & -i, l.lanes |= e, e = Xc(l.stateNode, n, e), bc(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Jl === null || !Jl.has(u))))
            return l.flags |= 65536, i &= -i, l.lanes |= i, i = Qd(i), Zd(
              i,
              e,
              l,
              n
            ), bc(l, i), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var $c = Error(o(461)), tt = !1;
  function ot(e, t, l, n) {
    t.child = e === null ? Wf(t, null, l, n) : An(
      t,
      e.child,
      l,
      n
    );
  }
  function Kd(e, t, l, n, i) {
    l = l.render;
    var u = t.ref;
    if ("ref" in n) {
      var f = {};
      for (var d in n)
        d !== "ref" && (f[d] = n[d]);
    } else f = n;
    return En(t), n = Ec(
      e,
      t,
      l,
      f,
      u,
      i
    ), d = Tc(), e !== null && !tt ? (Rc(e, t, i), bl(e, t, i)) : (ye && d && uc(t), t.flags |= 1, ot(e, t, n, i), t.child);
  }
  function Fd(e, t, l, n, i) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !nc(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, Jd(
        e,
        t,
        u,
        n,
        i
      )) : (e = nu(
        l.type,
        null,
        n,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Ic(e, i)) {
      var f = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : $a, l(f, n) && e.ref === t.ref)
        return bl(e, t, i);
    }
    return t.flags |= 1, e = ml(u, n), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Jd(e, t, l, n, i) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($a(u, n) && e.ref === t.ref)
        if (tt = !1, t.pendingProps = n = u, Ic(e, i))
          (e.flags & 131072) !== 0 && (tt = !0);
        else
          return t.lanes = e.lanes, bl(e, t, i);
    }
    return Vc(
      e,
      t,
      l,
      n,
      i
    );
  }
  function Wd(e, t, l, n) {
    var i = n.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, e !== null) {
          for (n = t.child = e.child, i = 0; n !== null; )
            i = i | n.lanes | n.childLanes, n = n.sibling;
          n = i & ~u;
        } else n = 0, t.child = null;
        return Id(
          e,
          t,
          u,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && su(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? ed(t, u) : Sc(), td(t);
      else
        return n = t.lanes = 536870912, Id(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          n
        );
    } else
      u !== null ? (su(t, u.cachePool), ed(t, u), Ql(), t.memoizedState = null) : (e !== null && su(t, null), Sc(), Ql());
    return ot(e, t, i, l), t.child;
  }
  function ii(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Id(e, t, l, n, i) {
    var u = gc();
    return u = u === null ? null : { parent: Pe._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && su(t, null), Sc(), td(t), e !== null && na(e, t, n, !0), t.childLanes = i, null;
  }
  function Nu(e, t) {
    return t = Eu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Pd(e, t, l) {
    return An(t, e.child, null, l), e = Nu(t, t.pendingProps), e.flags |= 2, zt(t), t.memoizedState = null, e;
  }
  function l0(e, t, l) {
    var n = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ye) {
        if (n.mode === "hidden")
          return e = Nu(t, n), t.lanes = 536870912, ii(null, e);
        if (Nc(t), (e = qe) ? (e = fh(
          e,
          Vt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ql !== null ? { id: tl, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Hf(e), l.return = t, t.child = l, ct = t, qe = null)) : e = null, e === null) throw Gl(t);
        return t.lanes = 536870912, null;
      }
      return Nu(t, n);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (Nc(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Pd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (tt || na(e, t, l, !1), i = (l & e.childLanes) !== 0, tt || i) {
        if (n = ze, n !== null && (f = ko(n, l), f !== 0 && f !== u.retryLane))
          throw u.retryLane = f, Sn(e, f), Et(n, e, f), $c;
        Uu(), t = Pd(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, qe = Zt(f.nextSibling), ct = t, ye = !0, Ll = null, Vt = !1, e !== null && Lf(t, e), t = Nu(t, n), t.flags |= 4096;
      return t;
    }
    return e = ml(e.child, {
      mode: n.mode,
      children: n.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ju(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Vc(e, t, l, n, i) {
    return En(t), l = Ec(
      e,
      t,
      l,
      n,
      void 0,
      i
    ), n = Tc(), e !== null && !tt ? (Rc(e, t, i), bl(e, t, i)) : (ye && n && uc(t), t.flags |= 1, ot(e, t, l, i), t.child);
  }
  function em(e, t, l, n, i, u) {
    return En(t), t.updateQueue = null, l = nd(
      t,
      n,
      l,
      i
    ), ld(e), n = Tc(), e !== null && !tt ? (Rc(e, t, u), bl(e, t, u)) : (ye && n && uc(t), t.flags |= 1, ot(e, t, l, u), t.child);
  }
  function tm(e, t, l, n, i) {
    if (En(t), t.stateNode === null) {
      var u = Pn, f = l.contextType;
      typeof f == "object" && f !== null && (u = rt(f)), u = new l(n, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = kc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = n, u.state = t.memoizedState, u.refs = {}, vc(t), f = l.contextType, u.context = typeof f == "object" && f !== null ? rt(f) : Pn, u.state = t.memoizedState, f = l.getDerivedStateFromProps, typeof f == "function" && (Yc(
        t,
        l,
        f,
        n
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && kc.enqueueReplaceState(u, u.state, null), ei(t, n, u, i), Pa(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), n = !0;
    } else if (e === null) {
      u = t.stateNode;
      var d = t.memoizedProps, b = Cn(l, d);
      u.props = b;
      var R = u.context, z = l.contextType;
      f = Pn, typeof z == "object" && z !== null && (f = rt(z));
      var H = l.getDerivedStateFromProps;
      z = typeof H == "function" || typeof u.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d || R !== f) && Yd(
        t,
        u,
        n,
        f
      ), kl = !1;
      var M = t.memoizedState;
      u.state = M, ei(t, n, u, i), Pa(), R = t.memoizedState, d || M !== R || kl ? (typeof H == "function" && (Yc(
        t,
        l,
        H,
        n
      ), R = t.memoizedState), (b = kl || Gd(
        t,
        l,
        b,
        n,
        M,
        R,
        f
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = R), u.props = n, u.state = R, u.context = f, n = b) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), n = !1);
    } else {
      u = t.stateNode, yc(e, t), f = t.memoizedProps, z = Cn(l, f), u.props = z, H = t.pendingProps, M = u.context, R = l.contextType, b = Pn, typeof R == "object" && R !== null && (b = rt(R)), d = l.getDerivedStateFromProps, (R = typeof d == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== H || M !== b) && Yd(
        t,
        u,
        n,
        b
      ), kl = !1, M = t.memoizedState, u.state = M, ei(t, n, u, i), Pa();
      var O = t.memoizedState;
      f !== H || M !== O || kl || e !== null && e.dependencies !== null && iu(e.dependencies) ? (typeof d == "function" && (Yc(
        t,
        l,
        d,
        n
      ), O = t.memoizedState), (z = kl || Gd(
        t,
        l,
        z,
        n,
        M,
        O,
        b
      ) || e !== null && e.dependencies !== null && iu(e.dependencies)) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(n, O, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        n,
        O,
        b
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = O), u.props = n, u.state = O, u.context = b, n = z) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), n = !1);
    }
    return u = n, ju(e, t), n = (t.flags & 128) !== 0, u || n ? (u = t.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && n ? (t.child = An(
      t,
      e.child,
      null,
      i
    ), t.child = An(
      t,
      null,
      l,
      i
    )) : ot(e, t, l, i), t.memoizedState = u.state, e = t.child) : e = bl(
      e,
      t,
      i
    ), e;
  }
  function lm(e, t, l, n) {
    return Nn(), t.flags |= 256, ot(e, t, l, n), t.child;
  }
  var Qc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Zc(e) {
    return { baseLanes: e, cachePool: Vf() };
  }
  function Kc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= wt), e;
  }
  function nm(e, t, l) {
    var n = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (Je.current & 2) !== 0), f && (i = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ye) {
        if (i ? Vl(t) : Ql(), (e = qe) ? (e = fh(
          e,
          Vt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ql !== null ? { id: tl, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Hf(e), l.return = t, t.child = l, ct = t, qe = null)) : e = null, e === null) throw Gl(t);
        return Or(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var d = n.children;
      return n = n.fallback, i ? (Ql(), i = t.mode, d = Eu(
        { mode: "hidden", children: d },
        i
      ), n = _n(
        n,
        i,
        l,
        null
      ), d.return = t, n.return = t, d.sibling = n, t.child = d, n = t.child, n.memoizedState = Zc(l), n.childLanes = Kc(
        e,
        f,
        l
      ), t.memoizedState = Qc, ii(null, n)) : (Vl(t), Fc(t, d));
    }
    var b = e.memoizedState;
    if (b !== null && (d = b.dehydrated, d !== null)) {
      if (u)
        t.flags & 256 ? (Vl(t), t.flags &= -257, t = Jc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (Ql(), t.child = e.child, t.flags |= 128, t = null) : (Ql(), d = n.fallback, i = t.mode, n = Eu(
          { mode: "visible", children: n.children },
          i
        ), d = _n(
          d,
          i,
          l,
          null
        ), d.flags |= 2, n.return = t, d.return = t, n.sibling = d, t.child = n, An(
          t,
          e.child,
          null,
          l
        ), n = t.child, n.memoizedState = Zc(l), n.childLanes = Kc(
          e,
          f,
          l
        ), t.memoizedState = Qc, t = ii(null, n));
      else if (Vl(t), Or(d)) {
        if (f = d.nextSibling && d.nextSibling.dataset, f) var R = f.dgst;
        f = R, n = Error(o(419)), n.stack = "", n.digest = f, Za({ value: n, source: null, stack: null }), t = Jc(
          e,
          t,
          l
        );
      } else if (tt || na(e, t, l, !1), f = (l & e.childLanes) !== 0, tt || f) {
        if (f = ze, f !== null && (n = ko(f, l), n !== 0 && n !== b.retryLane))
          throw b.retryLane = n, Sn(e, n), Et(f, e, n), $c;
        Ar(d) || Uu(), t = Jc(
          e,
          t,
          l
        );
      } else
        Ar(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = b.treeContext, qe = Zt(
          d.nextSibling
        ), ct = t, ye = !0, Ll = null, Vt = !1, e !== null && Lf(t, e), t = Fc(
          t,
          n.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (Ql(), d = n.fallback, i = t.mode, b = e.child, R = b.sibling, n = ml(b, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = b.subtreeFlags & 65011712, R !== null ? d = ml(
      R,
      d
    ) : (d = _n(
      d,
      i,
      l,
      null
    ), d.flags |= 2), d.return = t, n.return = t, n.sibling = d, t.child = n, ii(null, n), n = t.child, d = e.child.memoizedState, d === null ? d = Zc(l) : (i = d.cachePool, i !== null ? (b = Pe._currentValue, i = i.parent !== b ? { parent: b, pool: b } : i) : i = Vf(), d = {
      baseLanes: d.baseLanes | l,
      cachePool: i
    }), n.memoizedState = d, n.childLanes = Kc(
      e,
      f,
      l
    ), t.memoizedState = Qc, ii(e.child, n)) : (Vl(t), l = e.child, e = l.sibling, l = ml(l, {
      mode: "visible",
      children: n.children
    }), l.return = t, l.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Fc(e, t) {
    return t = Eu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Eu(e, t) {
    return e = Ct(22, e, null, t), e.lanes = 0, e;
  }
  function Jc(e, t, l) {
    return An(t, e.child, null, l), e = Fc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function am(e, t, l) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t), fc(e.return, t, l);
  }
  function Wc(e, t, l, n, i, u) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: i,
      treeForkCount: u
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = n, f.tail = l, f.tailMode = i, f.treeForkCount = u);
  }
  function im(e, t, l) {
    var n = t.pendingProps, i = n.revealOrder, u = n.tail;
    n = n.children;
    var f = Je.current, d = (f & 2) !== 0;
    if (d ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Y(Je, f), ot(e, t, n, l), n = ye ? Qa : 0, !d && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && am(e, l, t);
        else if (e.tag === 19)
          am(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (i) {
      case "forwards":
        for (l = t.child, i = null; l !== null; )
          e = l.alternate, e !== null && mu(e) === null && (i = l), l = l.sibling;
        l = i, l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null), Wc(
          t,
          !1,
          i,
          l,
          u,
          n
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && mu(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = l, l = i, i = e;
        }
        Wc(
          t,
          !0,
          l,
          null,
          u,
          n
        );
        break;
      case "together":
        Wc(
          t,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function bl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Fl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (na(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, l = ml(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = ml(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Ic(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && iu(e)));
  }
  function n0(e, t, l) {
    switch (t.tag) {
      case 3:
        Ke(t, t.stateNode.containerInfo), Yl(t, Pe, e.memoizedState.cache), Nn();
        break;
      case 27:
      case 5:
        zl(t);
        break;
      case 4:
        Ke(t, t.stateNode.containerInfo);
        break;
      case 10:
        Yl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Nc(t), null;
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null ? (Vl(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? nm(e, t, l) : (Vl(t), e = bl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        Vl(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (n = (l & t.childLanes) !== 0, n || (na(
          e,
          t,
          l,
          !1
        ), n = (l & t.childLanes) !== 0), i) {
          if (n)
            return im(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Y(Je, Je.current), n) break;
        return null;
      case 22:
        return t.lanes = 0, Wd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Yl(t, Pe, e.memoizedState.cache);
    }
    return bl(e, t, l);
  }
  function um(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        tt = !0;
      else {
        if (!Ic(e, l) && (t.flags & 128) === 0)
          return tt = !1, n0(
            e,
            t,
            l
          );
        tt = (e.flags & 131072) !== 0;
      }
    else
      tt = !1, ye && (t.flags & 1048576) !== 0 && qf(t, Qa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (e = Rn(t.elementType), t.type = e, typeof e == "function")
            nc(e) ? (n = Cn(e, n), t.tag = 1, t = tm(
              null,
              t,
              e,
              n,
              l
            )) : (t.tag = 0, t = Vc(
              null,
              t,
              e,
              n,
              l
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === X) {
                t.tag = 11, t = Kd(
                  null,
                  t,
                  e,
                  n,
                  l
                );
                break e;
              } else if (i === V) {
                t.tag = 14, t = Fd(
                  null,
                  t,
                  e,
                  n,
                  l
                );
                break e;
              }
            }
            throw t = Ge(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Vc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return n = t.type, i = Cn(
          n,
          t.pendingProps
        ), tm(
          e,
          t,
          n,
          i,
          l
        );
      case 3:
        e: {
          if (Ke(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          n = t.pendingProps;
          var u = t.memoizedState;
          i = u.element, yc(e, t), ei(t, n, null, l);
          var f = t.memoizedState;
          if (n = f.cache, Yl(t, Pe, n), n !== u.cache && dc(
            t,
            [Pe],
            l,
            !0
          ), Pa(), n = f.element, u.isDehydrated)
            if (u = {
              element: n,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = lm(
                e,
                t,
                n,
                l
              );
              break e;
            } else if (n !== i) {
              i = kt(
                Error(o(424)),
                t
              ), Za(i), t = lm(
                e,
                t,
                n,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (qe = Zt(e.firstChild), ct = t, ye = !0, Ll = null, Vt = !0, l = Wf(
                t,
                null,
                n,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
            }
          else {
            if (Nn(), n === i) {
              t = bl(
                e,
                t,
                l
              );
              break e;
            }
            ot(e, t, n, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ju(e, t), e === null ? (l = vh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ye || (l = t.type, e = t.pendingProps, n = Yu(
          re.current
        ).createElement(l), n[st] = t, n[bt] = e, ft(n, l, e), it(n), t.stateNode = n) : t.memoizedState = vh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zl(t), e === null && ye && (n = t.stateNode = hh(
          t.type,
          t.pendingProps,
          re.current
        ), ct = t, Vt = !0, i = qe, en(t.type) ? (Cr = i, qe = Zt(n.firstChild)) : qe = i), ot(
          e,
          t,
          t.pendingProps.children,
          l
        ), ju(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ye && ((i = n = qe) && (n = z0(
          n,
          t.type,
          t.pendingProps,
          Vt
        ), n !== null ? (t.stateNode = n, ct = t, qe = Zt(n.firstChild), Vt = !1, i = !0) : i = !1), i || Gl(t)), zl(t), i = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, n = u.children, Tr(i, u) ? n = null : f !== null && Tr(i, f) && (t.flags |= 32), t.memoizedState !== null && (i = Ec(
          e,
          t,
          Kv,
          null,
          null,
          l
        ), xi._currentValue = i), ju(e, t), ot(e, t, n, l), t.child;
      case 6:
        return e === null && ye && ((e = l = qe) && (l = U0(
          l,
          t.pendingProps,
          Vt
        ), l !== null ? (t.stateNode = l, ct = t, qe = null, e = !0) : e = !1), e || Gl(t)), null;
      case 13:
        return nm(e, t, l);
      case 4:
        return Ke(
          t,
          t.stateNode.containerInfo
        ), n = t.pendingProps, e === null ? t.child = An(
          t,
          null,
          n,
          l
        ) : ot(e, t, n, l), t.child;
      case 11:
        return Kd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return ot(
          e,
          t,
          t.pendingProps,
          l
        ), t.child;
      case 8:
        return ot(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return ot(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return n = t.pendingProps, Yl(t, t.type, n.value), ot(e, t, n.children, l), t.child;
      case 9:
        return i = t.type._context, n = t.pendingProps.children, En(t), i = rt(i), n = n(i), t.flags |= 1, ot(e, t, n, l), t.child;
      case 14:
        return Fd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Jd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return im(e, t, l);
      case 31:
        return l0(e, t, l);
      case 22:
        return Wd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return En(t), n = rt(Pe), e === null ? (i = gc(), i === null && (i = ze, u = mc(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= l), i = u), t.memoizedState = { parent: n, cache: i }, vc(t), Yl(t, Pe, i)) : ((e.lanes & l) !== 0 && (yc(e, t), ei(t, null, null, l), Pa()), i = e.memoizedState, u = t.memoizedState, i.parent !== n ? (i = { parent: n, cache: n }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Yl(t, Pe, n)) : (n = u.cache, Yl(t, Pe, n), n !== i.cache && dc(
          t,
          [Pe],
          l,
          !0
        ))), ot(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function xl(e) {
    e.flags |= 4;
  }
  function Pc(e, t, l, n, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (zm()) e.flags |= 8192;
        else
          throw Mn = ru, pc;
    } else e.flags &= -16777217;
  }
  function sm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !_h(t))
      if (zm()) e.flags |= 8192;
      else
        throw Mn = ru, pc;
  }
  function Tu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Lo() : 536870912, e.lanes |= t, ga |= t);
  }
  function ui(e, t) {
    if (!ye)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
          break;
        case "collapsed":
          l = e.tail;
          for (var n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null;
      }
  }
  function Le(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, n = 0;
    if (t)
      for (var i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= n, e.childLanes = l, t;
  }
  function a0(e, t, l) {
    var n = t.pendingProps;
    switch (sc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Le(t), null;
      case 1:
        return Le(t), null;
      case 3:
        return l = t.stateNode, n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), pl(Pe), Xe(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (la(t) ? xl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, rc())), Le(t), null;
      case 26:
        var i = t.type, u = t.memoizedState;
        return e === null ? (xl(t), u !== null ? (Le(t), sm(t, u)) : (Le(t), Pc(
          t,
          i,
          null,
          n,
          l
        ))) : u ? u !== e.memoizedState ? (xl(t), Le(t), sm(t, u)) : (Le(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== n && xl(t), Le(t), Pc(
          t,
          i,
          e,
          n,
          l
        )), null;
      case 27:
        if (mn(t), l = re.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && xl(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Le(t), null;
          }
          e = $.current, la(t) ? Gf(t) : (e = hh(i, n, l), t.stateNode = e, xl(t));
        }
        return Le(t), null;
      case 5:
        if (mn(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && xl(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Le(t), null;
          }
          if (u = $.current, la(t))
            Gf(t);
          else {
            var f = Yu(
              re.current
            );
            switch (u) {
              case 1:
                u = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                u = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    u = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    u = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    u = f.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof n.is == "string" ? f.createElement("select", {
                      is: n.is
                    }) : f.createElement("select"), n.multiple ? u.multiple = !0 : n.size && (u.size = n.size);
                    break;
                  default:
                    u = typeof n.is == "string" ? f.createElement(i, { is: n.is }) : f.createElement(i);
                }
            }
            u[st] = t, u[bt] = n;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                u.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = u;
            e: switch (ft(u, i, n), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && xl(t);
          }
        }
        return Le(t), Pc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== n && xl(t);
        else {
          if (typeof n != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = re.current, la(t)) {
            if (e = t.stateNode, l = t.memoizedProps, n = null, i = ct, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  n = i.memoizedProps;
              }
            e[st] = t, e = !!(e.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || nh(e.nodeValue, l)), e || Gl(t, !0);
          } else
            e = Yu(e).createTextNode(
              n
            ), e[st] = t, t.stateNode = e;
        }
        return Le(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (n = la(t), l !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[st] = t;
            } else
              Nn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Le(t), e = !1;
          } else
            l = rc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Le(t), null;
      case 13:
        if (n = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = la(t), n !== null && n.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(o(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(o(317));
              i[st] = t;
            } else
              Nn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Le(t), i = !1;
          } else
            i = rc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
        }
        return zt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = n !== null, e = e !== null && e.memoizedState !== null, l && (n = t.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), u = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), u !== i && (n.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Tu(t, t.updateQueue), Le(t), null);
      case 4:
        return Xe(), e === null && Sr(t.stateNode.containerInfo), Le(t), null;
      case 10:
        return pl(t.type), Le(t), null;
      case 19:
        if (w(Je), n = t.memoizedState, n === null) return Le(t), null;
        if (i = (t.flags & 128) !== 0, u = n.rendering, u === null)
          if (i) ui(n, !1);
          else {
            if (Qe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = mu(e), u !== null) {
                  for (t.flags |= 128, ui(n, !1), e = u.updateQueue, t.updateQueue = e, Tu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    wf(l, e), l = l.sibling;
                  return Y(
                    Je,
                    Je.current & 1 | 2
                  ), ye && hl(t, n.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            n.tail !== null && Be() > Cu && (t.flags |= 128, i = !0, ui(n, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = mu(u), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Tu(t, e), ui(n, !0), n.tail === null && n.tailMode === "hidden" && !u.alternate && !ye)
                return Le(t), null;
            } else
              2 * Be() - n.renderingStartTime > Cu && l !== 536870912 && (t.flags |= 128, i = !0, ui(n, !1), t.lanes = 4194304);
          n.isBackwards ? (u.sibling = t.child, t.child = u) : (e = n.last, e !== null ? e.sibling = u : t.child = u, n.last = u);
        }
        return n.tail !== null ? (e = n.tail, n.rendering = e, n.tail = e.sibling, n.renderingStartTime = Be(), e.sibling = null, l = Je.current, Y(
          Je,
          i ? l & 1 | 2 : l & 1
        ), ye && hl(t, n.treeForkCount), e) : (Le(t), null);
      case 22:
      case 23:
        return zt(t), _c(), n = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== n && (t.flags |= 8192) : n && (t.flags |= 8192), n ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Le(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Le(t), l = t.updateQueue, l !== null && Tu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), n = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), n !== l && (t.flags |= 2048), e !== null && w(Tn), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), pl(Pe), Le(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function i0(e, t) {
    switch (sc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return pl(Pe), Xe(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return mn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (zt(t), t.alternate === null)
            throw Error(o(340));
          Nn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (zt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Nn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return w(Je), null;
      case 4:
        return Xe(), null;
      case 10:
        return pl(t.type), null;
      case 22:
      case 23:
        return zt(t), _c(), e !== null && w(Tn), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return pl(Pe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cm(e, t) {
    switch (sc(t), t.tag) {
      case 3:
        pl(Pe), Xe();
        break;
      case 26:
      case 27:
      case 5:
        mn(t);
        break;
      case 4:
        Xe();
        break;
      case 31:
        t.memoizedState !== null && zt(t);
        break;
      case 13:
        zt(t);
        break;
      case 19:
        w(Je);
        break;
      case 10:
        pl(t.type);
        break;
      case 22:
      case 23:
        zt(t), _c(), e !== null && w(Tn);
        break;
      case 24:
        pl(Pe);
    }
  }
  function si(e, t) {
    try {
      var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            n = void 0;
            var u = l.create, f = l.inst;
            n = u(), f.destroy = n;
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (d) {
      Re(t, t.return, d);
    }
  }
  function Zl(e, t, l) {
    try {
      var n = t.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        n = u;
        do {
          if ((n.tag & e) === e) {
            var f = n.inst, d = f.destroy;
            if (d !== void 0) {
              f.destroy = void 0, i = t;
              var b = l, R = d;
              try {
                R();
              } catch (z) {
                Re(
                  i,
                  b,
                  z
                );
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (z) {
      Re(t, t.return, z);
    }
  }
  function rm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Pf(t, l);
      } catch (n) {
        Re(e, e.return, n);
      }
    }
  }
  function om(e, t, l) {
    l.props = Cn(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Re(e, t, n);
    }
  }
  function ci(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(n) : l.current = n;
      }
    } catch (i) {
      Re(e, t, i);
    }
  }
  function nl(e, t) {
    var l = e.ref, n = e.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (i) {
          Re(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          Re(e, t, i);
        }
      else l.current = null;
  }
  function fm(e) {
    var t = e.type, l = e.memoizedProps, n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break e;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (i) {
      Re(e, e.return, i);
    }
  }
  function er(e, t, l) {
    try {
      var n = e.stateNode;
      R0(n, e.type, l, t), n[bt] = t;
    } catch (i) {
      Re(e, e.return, i);
    }
  }
  function dm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && en(e.type) || e.tag === 4;
  }
  function tr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || dm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && en(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function lr(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = fl));
    else if (n !== 4 && (n === 27 && en(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (lr(e, t, l), e = e.sibling; e !== null; )
        lr(e, t, l), e = e.sibling;
  }
  function Ru(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (n !== 4 && (n === 27 && en(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (Ru(e, t, l), e = e.sibling; e !== null; )
        Ru(e, t, l), e = e.sibling;
  }
  function mm(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var n = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      ft(t, n, l), t[st] = e, t[bt] = l;
    } catch (u) {
      Re(e, e.return, u);
    }
  }
  var Sl = !1, lt = !1, nr = !1, hm = typeof WeakSet == "function" ? WeakSet : Set, ut = null;
  function u0(e, t) {
    if (e = e.containerInfo, jr = Ku, e = Tf(e), Js(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var i = n.anchorOffset, u = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break e;
            }
            var f = 0, d = -1, b = -1, R = 0, z = 0, H = e, M = null;
            t: for (; ; ) {
              for (var O; H !== l || i !== 0 && H.nodeType !== 3 || (d = f + i), H !== u || n !== 0 && H.nodeType !== 3 || (b = f + n), H.nodeType === 3 && (f += H.nodeValue.length), (O = H.firstChild) !== null; )
                M = H, H = O;
              for (; ; ) {
                if (H === e) break t;
                if (M === l && ++R === i && (d = f), M === u && ++z === n && (b = f), (O = H.nextSibling) !== null) break;
                H = M, M = H.parentNode;
              }
              H = O;
            }
            l = d === -1 || b === -1 ? null : { start: d, end: b };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Er = { focusedElem: e, selectionRange: l }, Ku = !1, ut = t; ut !== null; )
      if (t = ut, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, ut = e;
      else
        for (; ut !== null; ) {
          switch (t = ut, u = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (l = 0; l < e.length; l++)
                  i = e[l], i.ref.impl = i.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                e = void 0, l = t, i = u.memoizedProps, u = u.memoizedState, n = l.stateNode;
                try {
                  var Z = Cn(
                    l.type,
                    i
                  );
                  e = n.getSnapshotBeforeUpdate(
                    Z,
                    u
                  ), n.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ne) {
                  Re(
                    l,
                    l.return,
                    ne
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9)
                  Mr(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Mr(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, ut = e;
            break;
          }
          ut = t.return;
        }
  }
  function gm(e, t, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Nl(e, l), n & 4 && si(5, l);
        break;
      case 1:
        if (Nl(e, l), n & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Re(l, l.return, f);
            }
          else {
            var i = Cn(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Re(
                l,
                l.return,
                f
              );
            }
          }
        n & 64 && rm(l), n & 512 && ci(l, l.return);
        break;
      case 3:
        if (Nl(e, l), n & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Pf(e, t);
          } catch (f) {
            Re(l, l.return, f);
          }
        }
        break;
      case 27:
        t === null && n & 4 && mm(l);
      case 26:
      case 5:
        Nl(e, l), t === null && n & 4 && fm(l), n & 512 && ci(l, l.return);
        break;
      case 12:
        Nl(e, l);
        break;
      case 31:
        Nl(e, l), n & 4 && ym(e, l);
        break;
      case 13:
        Nl(e, l), n & 4 && bm(e, l), n & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = g0.bind(
          null,
          l
        ), w0(e, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || Sl, !n) {
          t = t !== null && t.memoizedState !== null || lt, i = Sl;
          var u = lt;
          Sl = n, (lt = t) && !u ? jl(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : Nl(e, l), Sl = i, lt = u;
        }
        break;
      case 30:
        break;
      default:
        Nl(e, l);
    }
  }
  function pm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, pm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && zs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ke = null, St = !1;
  function _l(e, t, l) {
    for (l = l.child; l !== null; )
      vm(e, t, l), l = l.sibling;
  }
  function vm(e, t, l) {
    if (Mt && typeof Mt.onCommitFiberUnmount == "function")
      try {
        Mt.onCommitFiberUnmount(rl, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        lt || nl(l, t), _l(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        lt || nl(l, t);
        var n = ke, i = St;
        en(l.type) && (ke = l.stateNode, St = !1), _l(
          e,
          t,
          l
        ), vi(l.stateNode), ke = n, St = i;
        break;
      case 5:
        lt || nl(l, t);
      case 6:
        if (n = ke, i = St, ke = null, _l(
          e,
          t,
          l
        ), ke = n, St = i, ke !== null)
          if (St)
            try {
              (ke.nodeType === 9 ? ke.body : ke.nodeName === "HTML" ? ke.ownerDocument.body : ke).removeChild(l.stateNode);
            } catch (u) {
              Re(
                l,
                t,
                u
              );
            }
          else
            try {
              ke.removeChild(l.stateNode);
            } catch (u) {
              Re(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        ke !== null && (St ? (e = ke, rh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Na(e)) : rh(ke, l.stateNode));
        break;
      case 4:
        n = ke, i = St, ke = l.stateNode.containerInfo, St = !0, _l(
          e,
          t,
          l
        ), ke = n, St = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Zl(2, l, t), lt || Zl(4, l, t), _l(
          e,
          t,
          l
        );
        break;
      case 1:
        lt || (nl(l, t), n = l.stateNode, typeof n.componentWillUnmount == "function" && om(
          l,
          t,
          n
        )), _l(
          e,
          t,
          l
        );
        break;
      case 21:
        _l(
          e,
          t,
          l
        );
        break;
      case 22:
        lt = (n = lt) || l.memoizedState !== null, _l(
          e,
          t,
          l
        ), lt = n;
        break;
      default:
        _l(
          e,
          t,
          l
        );
    }
  }
  function ym(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Na(e);
      } catch (l) {
        Re(t, t.return, l);
      }
    }
  }
  function bm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Na(e);
      } catch (l) {
        Re(t, t.return, l);
      }
  }
  function s0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new hm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new hm()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Mu(e, t) {
    var l = s0(e);
    t.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var i = p0.bind(null, e, n);
        n.then(i, i);
      }
    });
  }
  function _t(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var i = l[n], u = e, f = t, d = f;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (en(d.type)) {
                ke = d.stateNode, St = !1;
                break e;
              }
              break;
            case 5:
              ke = d.stateNode, St = !1;
              break e;
            case 3:
            case 4:
              ke = d.stateNode.containerInfo, St = !0;
              break e;
          }
          d = d.return;
        }
        if (ke === null) throw Error(o(160));
        vm(u, f, i), ke = null, St = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        xm(t, e), t = t.sibling;
  }
  var Wt = null;
  function xm(e, t) {
    var l = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        _t(t, e), Nt(e), n & 4 && (Zl(3, e, e.return), si(3, e), Zl(5, e, e.return));
        break;
      case 1:
        _t(t, e), Nt(e), n & 512 && (lt || l === null || nl(l, l.return)), n & 64 && Sl && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? n : l.concat(n))));
        break;
      case 26:
        var i = Wt;
        if (_t(t, e), Nt(e), n & 512 && (lt || l === null || nl(l, l.return)), n & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (n = e.memoizedState, l === null)
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  n = e.type, l = e.memoizedProps, i = i.ownerDocument || i;
                  t: switch (n) {
                    case "title":
                      u = i.getElementsByTagName("title")[0], (!u || u[wa] || u[st] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = i.createElement(n), i.head.insertBefore(
                        u,
                        i.querySelector("head > title")
                      )), ft(u, n, l), u[st] = e, it(u), n = u;
                      break e;
                    case "link":
                      var f = xh(
                        "link",
                        "href",
                        i
                      ).get(n + (l.href || ""));
                      if (f) {
                        for (var d = 0; d < f.length; d++)
                          if (u = f[d], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            f.splice(d, 1);
                            break t;
                          }
                      }
                      u = i.createElement(n), ft(u, n, l), i.head.appendChild(u);
                      break;
                    case "meta":
                      if (f = xh(
                        "meta",
                        "content",
                        i
                      ).get(n + (l.content || ""))) {
                        for (d = 0; d < f.length; d++)
                          if (u = f[d], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            f.splice(d, 1);
                            break t;
                          }
                      }
                      u = i.createElement(n), ft(u, n, l), i.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, n));
                  }
                  u[st] = e, it(u), n = u;
                }
                e.stateNode = n;
              } else
                Sh(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = bh(
                i,
                n,
                e.memoizedProps
              );
          else
            u !== n ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, n === null ? Sh(
              i,
              e.type,
              e.stateNode
            ) : bh(
              i,
              n,
              e.memoizedProps
            )) : n === null && e.stateNode !== null && er(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        _t(t, e), Nt(e), n & 512 && (lt || l === null || nl(l, l.return)), l !== null && n & 4 && er(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (_t(t, e), Nt(e), n & 512 && (lt || l === null || nl(l, l.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            Qn(i, "");
          } catch (Z) {
            Re(e, e.return, Z);
          }
        }
        n & 4 && e.stateNode != null && (i = e.memoizedProps, er(
          e,
          i,
          l !== null ? l.memoizedProps : i
        )), n & 1024 && (nr = !0);
        break;
      case 6:
        if (_t(t, e), Nt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          n = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = n;
          } catch (Z) {
            Re(e, e.return, Z);
          }
        }
        break;
      case 3:
        if ($u = null, i = Wt, Wt = ku(t.containerInfo), _t(t, e), Wt = i, Nt(e), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Na(t.containerInfo);
          } catch (Z) {
            Re(e, e.return, Z);
          }
        nr && (nr = !1, Sm(e));
        break;
      case 4:
        n = Wt, Wt = ku(
          e.stateNode.containerInfo
        ), _t(t, e), Nt(e), Wt = n;
        break;
      case 12:
        _t(t, e), Nt(e);
        break;
      case 31:
        _t(t, e), Nt(e), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Mu(e, n)));
        break;
      case 13:
        _t(t, e), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Ou = Be()), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Mu(e, n)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var b = l !== null && l.memoizedState !== null, R = Sl, z = lt;
        if (Sl = R || i, lt = z || b, _t(t, e), lt = z, Sl = R, Nt(e), n & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (l === null || b || Sl || lt || Dn(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                b = l = t;
                try {
                  if (u = b.stateNode, i)
                    f = u.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    d = b.stateNode;
                    var H = b.memoizedProps.style, M = H != null && H.hasOwnProperty("display") ? H.display : null;
                    d.style.display = M == null || typeof M == "boolean" ? "" : ("" + M).trim();
                  }
                } catch (Z) {
                  Re(b, b.return, Z);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                b = t;
                try {
                  b.stateNode.nodeValue = i ? "" : b.memoizedProps;
                } catch (Z) {
                  Re(b, b.return, Z);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                b = t;
                try {
                  var O = b.stateNode;
                  i ? oh(O, !0) : oh(b.stateNode, !1);
                } catch (Z) {
                  Re(b, b.return, Z);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              l === t && (l = null), t = t.return;
            }
            l === t && (l = null), t.sibling.return = t.return, t = t.sibling;
          }
        n & 4 && (n = e.updateQueue, n !== null && (l = n.retryQueue, l !== null && (n.retryQueue = null, Mu(e, l))));
        break;
      case 19:
        _t(t, e), Nt(e), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Mu(e, n)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        _t(t, e), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, n = e.return; n !== null; ) {
          if (dm(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var i = l.stateNode, u = tr(e);
            Ru(e, u, i);
            break;
          case 5:
            var f = l.stateNode;
            l.flags & 32 && (Qn(f, ""), l.flags &= -33);
            var d = tr(e);
            Ru(e, d, f);
            break;
          case 3:
          case 4:
            var b = l.stateNode.containerInfo, R = tr(e);
            lr(
              e,
              R,
              b
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (z) {
        Re(e, e.return, z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Sm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Sm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Nl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        gm(e, t.alternate, t), t = t.sibling;
  }
  function Dn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Zl(4, t, t.return), Dn(t);
          break;
        case 1:
          nl(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && om(
            t,
            t.return,
            l
          ), Dn(t);
          break;
        case 27:
          vi(t.stateNode);
        case 26:
        case 5:
          nl(t, t.return), Dn(t);
          break;
        case 22:
          t.memoizedState === null && Dn(t);
          break;
        case 30:
          Dn(t);
          break;
        default:
          Dn(t);
      }
      e = e.sibling;
    }
  }
  function jl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var n = t.alternate, i = e, u = t, f = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          jl(
            i,
            u,
            l
          ), si(4, u);
          break;
        case 1:
          if (jl(
            i,
            u,
            l
          ), n = u, i = n.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (R) {
              Re(n, n.return, R);
            }
          if (n = u, i = n.updateQueue, i !== null) {
            var d = n.stateNode;
            try {
              var b = i.shared.hiddenCallbacks;
              if (b !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < b.length; i++)
                  If(b[i], d);
            } catch (R) {
              Re(n, n.return, R);
            }
          }
          l && f & 64 && rm(u), ci(u, u.return);
          break;
        case 27:
          mm(u);
        case 26:
        case 5:
          jl(
            i,
            u,
            l
          ), l && n === null && f & 4 && fm(u), ci(u, u.return);
          break;
        case 12:
          jl(
            i,
            u,
            l
          );
          break;
        case 31:
          jl(
            i,
            u,
            l
          ), l && f & 4 && ym(i, u);
          break;
        case 13:
          jl(
            i,
            u,
            l
          ), l && f & 4 && bm(i, u);
          break;
        case 22:
          u.memoizedState === null && jl(
            i,
            u,
            l
          ), ci(u, u.return);
          break;
        case 30:
          break;
        default:
          jl(
            i,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function ar(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Ka(l));
  }
  function ir(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ka(e));
  }
  function It(e, t, l, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        _m(
          e,
          t,
          l,
          n
        ), t = t.sibling;
  }
  function _m(e, t, l, n) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        It(
          e,
          t,
          l,
          n
        ), i & 2048 && si(9, t);
        break;
      case 1:
        It(
          e,
          t,
          l,
          n
        );
        break;
      case 3:
        It(
          e,
          t,
          l,
          n
        ), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ka(e)));
        break;
      case 12:
        if (i & 2048) {
          It(
            e,
            t,
            l,
            n
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, f = u.id, d = u.onPostCommit;
            typeof d == "function" && d(
              f,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (b) {
            Re(t, t.return, b);
          }
        } else
          It(
            e,
            t,
            l,
            n
          );
        break;
      case 31:
        It(
          e,
          t,
          l,
          n
        );
        break;
      case 13:
        It(
          e,
          t,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, f = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? It(
          e,
          t,
          l,
          n
        ) : ri(e, t) : u._visibility & 2 ? It(
          e,
          t,
          l,
          n
        ) : (u._visibility |= 2, da(
          e,
          t,
          l,
          n,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), i & 2048 && ar(f, t);
        break;
      case 24:
        It(
          e,
          t,
          l,
          n
        ), i & 2048 && ir(t.alternate, t);
        break;
      default:
        It(
          e,
          t,
          l,
          n
        );
    }
  }
  function da(e, t, l, n, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, f = t, d = l, b = n, R = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          da(
            u,
            f,
            d,
            b,
            i
          ), si(8, f);
          break;
        case 23:
          break;
        case 22:
          var z = f.stateNode;
          f.memoizedState !== null ? z._visibility & 2 ? da(
            u,
            f,
            d,
            b,
            i
          ) : ri(
            u,
            f
          ) : (z._visibility |= 2, da(
            u,
            f,
            d,
            b,
            i
          )), i && R & 2048 && ar(
            f.alternate,
            f
          );
          break;
        case 24:
          da(
            u,
            f,
            d,
            b,
            i
          ), i && R & 2048 && ir(f.alternate, f);
          break;
        default:
          da(
            u,
            f,
            d,
            b,
            i
          );
      }
      t = t.sibling;
    }
  }
  function ri(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, n = t, i = n.flags;
        switch (n.tag) {
          case 22:
            ri(l, n), i & 2048 && ar(
              n.alternate,
              n
            );
            break;
          case 24:
            ri(l, n), i & 2048 && ir(n.alternate, n);
            break;
          default:
            ri(l, n);
        }
        t = t.sibling;
      }
  }
  var oi = 8192;
  function ma(e, t, l) {
    if (e.subtreeFlags & oi)
      for (e = e.child; e !== null; )
        Nm(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function Nm(e, t, l) {
    switch (e.tag) {
      case 26:
        ma(
          e,
          t,
          l
        ), e.flags & oi && e.memoizedState !== null && Z0(
          l,
          Wt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        ma(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var n = Wt;
        Wt = ku(e.stateNode.containerInfo), ma(
          e,
          t,
          l
        ), Wt = n;
        break;
      case 22:
        e.memoizedState === null && (n = e.alternate, n !== null && n.memoizedState !== null ? (n = oi, oi = 16777216, ma(
          e,
          t,
          l
        ), oi = n) : ma(
          e,
          t,
          l
        ));
        break;
      default:
        ma(
          e,
          t,
          l
        );
    }
  }
  function jm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function fi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var n = t[l];
          ut = n, Tm(
            n,
            e
          );
        }
      jm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Em(e), e = e.sibling;
  }
  function Em(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        fi(e), e.flags & 2048 && Zl(9, e, e.return);
        break;
      case 3:
        fi(e);
        break;
      case 12:
        fi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Au(e)) : fi(e);
        break;
      default:
        fi(e);
    }
  }
  function Au(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var n = t[l];
          ut = n, Tm(
            n,
            e
          );
        }
      jm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Zl(8, t, t.return), Au(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Au(t));
          break;
        default:
          Au(t);
      }
      e = e.sibling;
    }
  }
  function Tm(e, t) {
    for (; ut !== null; ) {
      var l = ut;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Zl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Ka(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ut = n;
      else
        e: for (l = e; ut !== null; ) {
          n = ut;
          var i = n.sibling, u = n.return;
          if (pm(n), n === l) {
            ut = null;
            break e;
          }
          if (i !== null) {
            i.return = u, ut = i;
            break e;
          }
          ut = u;
        }
    }
  }
  var c0 = {
    getCacheForType: function(e) {
      var t = rt(Pe), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return rt(Pe).controller.signal;
    }
  }, r0 = typeof WeakMap == "function" ? WeakMap : Map, Ee = 0, ze = null, me = null, ge = 0, Te = 0, Ut = null, Kl = !1, ha = !1, ur = !1, El = 0, Qe = 0, Fl = 0, zn = 0, sr = 0, wt = 0, ga = 0, di = null, jt = null, cr = !1, Ou = 0, Rm = 0, Cu = 1 / 0, Du = null, Jl = null, at = 0, Wl = null, pa = null, Tl = 0, rr = 0, or = null, Mm = null, mi = 0, fr = null;
  function Ht() {
    return (Ee & 2) !== 0 && ge !== 0 ? ge & -ge : D.T !== null ? vr() : Xo();
  }
  function Am() {
    if (wt === 0)
      if ((ge & 536870912) === 0 || ye) {
        var e = Gi;
        Gi <<= 1, (Gi & 3932160) === 0 && (Gi = 262144), wt = e;
      } else wt = 536870912;
    return e = Dt.current, e !== null && (e.flags |= 32), wt;
  }
  function Et(e, t, l) {
    (e === ze && (Te === 2 || Te === 9) || e.cancelPendingCommit !== null) && (va(e, 0), Il(
      e,
      ge,
      wt,
      !1
    )), Ua(e, l), ((Ee & 2) === 0 || e !== ze) && (e === ze && ((Ee & 2) === 0 && (zn |= l), Qe === 4 && Il(
      e,
      ge,
      wt,
      !1
    )), al(e));
  }
  function Om(e, t, l) {
    if ((Ee & 6) !== 0) throw Error(o(327));
    var n = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || za(e, t), i = n ? d0(e, t) : mr(e, t, !0), u = n;
    do {
      if (i === 0) {
        ha && !n && Il(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !o0(l)) {
          i = mr(e, t, !1), u = !1;
          continue;
        }
        if (i === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var d = e;
              i = di;
              var b = d.current.memoizedState.isDehydrated;
              if (b && (va(d, f).flags |= 256), f = mr(
                d,
                f,
                !1
              ), f !== 2) {
                if (ur && !b) {
                  d.errorRecoveryDisabledLanes |= u, zn |= u, i = 4;
                  break e;
                }
                u = jt, jt = i, u !== null && (jt === null ? jt = u : jt.push.apply(
                  jt,
                  u
                ));
              }
              i = f;
            }
            if (u = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          va(e, 0), Il(e, t, 0, !0);
          break;
        }
        e: {
          switch (n = e, u = i, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Il(
                n,
                t,
                wt,
                !Kl
              );
              break e;
            case 2:
              jt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (i = Ou + 300 - Be(), 10 < i)) {
            if (Il(
              n,
              t,
              wt,
              !Kl
            ), ki(n, 0, !0) !== 0) break e;
            Tl = t, n.timeoutHandle = sh(
              Cm.bind(
                null,
                n,
                l,
                jt,
                Du,
                cr,
                t,
                wt,
                zn,
                ga,
                Kl,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          Cm(
            n,
            l,
            jt,
            Du,
            cr,
            t,
            wt,
            zn,
            ga,
            Kl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    al(e);
  }
  function Cm(e, t, l, n, i, u, f, d, b, R, z, H, M, O) {
    if (e.timeoutHandle = -1, H = t.subtreeFlags, H & 8192 || (H & 16785408) === 16785408) {
      H = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: fl
      }, Nm(
        t,
        u,
        H
      );
      var Z = (u & 62914560) === u ? Ou - Be() : (u & 4194048) === u ? Rm - Be() : 0;
      if (Z = K0(
        H,
        Z
      ), Z !== null) {
        Tl = u, e.cancelPendingCommit = Z(
          Lm.bind(
            null,
            e,
            t,
            u,
            l,
            n,
            i,
            f,
            d,
            b,
            z,
            H,
            null,
            M,
            O
          )
        ), Il(e, u, f, !R);
        return;
      }
    }
    Lm(
      e,
      t,
      u,
      l,
      n,
      i,
      f,
      d,
      b
    );
  }
  function o0(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var i = l[n], u = i.getSnapshot;
          i = i.value;
          try {
            if (!Ot(u(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Il(e, t, l, n) {
    t &= ~sr, t &= ~zn, e.suspendedLanes |= t, e.pingedLanes &= ~t, n && (e.warmLanes |= t), n = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var u = 31 - At(i), f = 1 << u;
      n[u] = -1, i &= ~f;
    }
    l !== 0 && Go(e, l, t);
  }
  function zu() {
    return (Ee & 6) === 0 ? (hi(0), !1) : !0;
  }
  function dr() {
    if (me !== null) {
      if (Te === 0)
        var e = me.return;
      else
        e = me, gl = jn = null, Mc(e), sa = null, Ja = 0, e = me;
      for (; e !== null; )
        cm(e.alternate, e), e = e.return;
      me = null;
    }
  }
  function va(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, O0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Tl = 0, dr(), ze = e, me = l = ml(e.current, null), ge = t, Te = 0, Ut = null, Kl = !1, ha = za(e, t), ur = !1, ga = wt = sr = zn = Fl = Qe = 0, jt = di = null, cr = !1, (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - At(n), u = 1 << i;
        t |= e[i], n &= ~u;
      }
    return El = t, eu(), l;
  }
  function Dm(e, t) {
    oe = null, D.H = ai, t === ua || t === cu ? (t = Kf(), Te = 3) : t === pc ? (t = Kf(), Te = 4) : Te = t === $c ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ut = t, me === null && (Qe = 1, _u(
      e,
      kt(t, e.current)
    ));
  }
  function zm() {
    var e = Dt.current;
    return e === null ? !0 : (ge & 4194048) === ge ? Qt === null : (ge & 62914560) === ge || (ge & 536870912) !== 0 ? e === Qt : !1;
  }
  function Um() {
    var e = D.H;
    return D.H = ai, e === null ? ai : e;
  }
  function wm() {
    var e = D.A;
    return D.A = c0, e;
  }
  function Uu() {
    Qe = 4, Kl || (ge & 4194048) !== ge && Dt.current !== null || (ha = !0), (Fl & 134217727) === 0 && (zn & 134217727) === 0 || ze === null || Il(
      ze,
      ge,
      wt,
      !1
    );
  }
  function mr(e, t, l) {
    var n = Ee;
    Ee |= 2;
    var i = Um(), u = wm();
    (ze !== e || ge !== t) && (Du = null, va(e, t)), t = !1;
    var f = Qe;
    e: do
      try {
        if (Te !== 0 && me !== null) {
          var d = me, b = Ut;
          switch (Te) {
            case 8:
              dr(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Dt.current === null && (t = !0);
              var R = Te;
              if (Te = 0, Ut = null, ya(e, d, b, R), l && ha) {
                f = 0;
                break e;
              }
              break;
            default:
              R = Te, Te = 0, Ut = null, ya(e, d, b, R);
          }
        }
        f0(), f = Qe;
        break;
      } catch (z) {
        Dm(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, gl = jn = null, Ee = n, D.H = i, D.A = u, me === null && (ze = null, ge = 0, eu()), f;
  }
  function f0() {
    for (; me !== null; ) Hm(me);
  }
  function d0(e, t) {
    var l = Ee;
    Ee |= 2;
    var n = Um(), i = wm();
    ze !== e || ge !== t ? (Du = null, Cu = Be() + 500, va(e, t)) : ha = za(
      e,
      t
    );
    e: do
      try {
        if (Te !== 0 && me !== null) {
          t = me;
          var u = Ut;
          t: switch (Te) {
            case 1:
              Te = 0, Ut = null, ya(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Qf(u)) {
                Te = 0, Ut = null, Bm(t);
                break;
              }
              t = function() {
                Te !== 2 && Te !== 9 || ze !== e || (Te = 7), al(e);
              }, u.then(t, t);
              break e;
            case 3:
              Te = 7;
              break e;
            case 4:
              Te = 5;
              break e;
            case 7:
              Qf(u) ? (Te = 0, Ut = null, Bm(t)) : (Te = 0, Ut = null, ya(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (me.tag) {
                case 26:
                  f = me.memoizedState;
                case 5:
                case 27:
                  var d = me;
                  if (f ? _h(f) : d.stateNode.complete) {
                    Te = 0, Ut = null;
                    var b = d.sibling;
                    if (b !== null) me = b;
                    else {
                      var R = d.return;
                      R !== null ? (me = R, wu(R)) : me = null;
                    }
                    break t;
                  }
              }
              Te = 0, Ut = null, ya(e, t, u, 5);
              break;
            case 6:
              Te = 0, Ut = null, ya(e, t, u, 6);
              break;
            case 8:
              dr(), Qe = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        m0();
        break;
      } catch (z) {
        Dm(e, z);
      }
    while (!0);
    return gl = jn = null, D.H = n, D.A = i, Ee = l, me !== null ? 0 : (ze = null, ge = 0, eu(), Qe);
  }
  function m0() {
    for (; me !== null && !vt(); )
      Hm(me);
  }
  function Hm(e) {
    var t = um(e.alternate, e, El);
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : me = t;
  }
  function Bm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = em(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ge
        );
        break;
      case 11:
        t = em(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ge
        );
        break;
      case 5:
        Mc(t);
      default:
        cm(l, t), t = me = wf(t, El), t = um(l, t, El);
    }
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : me = t;
  }
  function ya(e, t, l, n) {
    gl = jn = null, Mc(t), sa = null, Ja = 0;
    var i = t.return;
    try {
      if (t0(
        e,
        i,
        t,
        l,
        ge
      )) {
        Qe = 1, _u(
          e,
          kt(l, e.current)
        ), me = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw me = i, u;
      Qe = 1, _u(
        e,
        kt(l, e.current)
      ), me = null;
      return;
    }
    t.flags & 32768 ? (ye || n === 1 ? e = !0 : ha || (ge & 536870912) !== 0 ? e = !1 : (Kl = e = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = Dt.current, n !== null && n.tag === 13 && (n.flags |= 16384))), qm(t, e)) : wu(t);
  }
  function wu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        qm(
          t,
          Kl
        );
        return;
      }
      e = t.return;
      var l = a0(
        t.alternate,
        t,
        El
      );
      if (l !== null) {
        me = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        me = t;
        return;
      }
      me = t = e;
    } while (t !== null);
    Qe === 0 && (Qe = 5);
  }
  function qm(e, t) {
    do {
      var l = i0(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, me = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        me = e;
        return;
      }
      me = e = l;
    } while (e !== null);
    Qe = 6, me = null;
  }
  function Lm(e, t, l, n, i, u, f, d, b) {
    e.cancelPendingCommit = null;
    do
      Hu();
    while (at !== 0);
    if ((Ee & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= tc, Qp(
        e,
        l,
        u,
        f,
        d,
        b
      ), e === ze && (me = ze = null, ge = 0), pa = t, Wl = e, Tl = l, rr = u, or = i, Mm = n, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, v0(gn, function() {
        return $m(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), n = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || n) {
        n = D.T, D.T = null, i = k.p, k.p = 2, f = Ee, Ee |= 4;
        try {
          u0(e, t, l);
        } finally {
          Ee = f, k.p = i, D.T = n;
        }
      }
      at = 1, Gm(), Ym(), km();
    }
  }
  function Gm() {
    if (at === 1) {
      at = 0;
      var e = Wl, t = pa, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = D.T, D.T = null;
        var n = k.p;
        k.p = 2;
        var i = Ee;
        Ee |= 4;
        try {
          xm(t, e);
          var u = Er, f = Tf(e.containerInfo), d = u.focusedElem, b = u.selectionRange;
          if (f !== d && d && d.ownerDocument && Ef(
            d.ownerDocument.documentElement,
            d
          )) {
            if (b !== null && Js(d)) {
              var R = b.start, z = b.end;
              if (z === void 0 && (z = R), "selectionStart" in d)
                d.selectionStart = R, d.selectionEnd = Math.min(
                  z,
                  d.value.length
                );
              else {
                var H = d.ownerDocument || document, M = H && H.defaultView || window;
                if (M.getSelection) {
                  var O = M.getSelection(), Z = d.textContent.length, ne = Math.min(b.start, Z), Ce = b.end === void 0 ? ne : Math.min(b.end, Z);
                  !O.extend && ne > Ce && (f = Ce, Ce = ne, ne = f);
                  var N = jf(
                    d,
                    ne
                  ), x = jf(
                    d,
                    Ce
                  );
                  if (N && x && (O.rangeCount !== 1 || O.anchorNode !== N.node || O.anchorOffset !== N.offset || O.focusNode !== x.node || O.focusOffset !== x.offset)) {
                    var T = H.createRange();
                    T.setStart(N.node, N.offset), O.removeAllRanges(), ne > Ce ? (O.addRange(T), O.extend(x.node, x.offset)) : (T.setEnd(x.node, x.offset), O.addRange(T));
                  }
                }
              }
            }
            for (H = [], O = d; O = O.parentNode; )
              O.nodeType === 1 && H.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof d.focus == "function" && d.focus(), d = 0; d < H.length; d++) {
              var U = H[d];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          Ku = !!jr, Er = jr = null;
        } finally {
          Ee = i, k.p = n, D.T = l;
        }
      }
      e.current = t, at = 2;
    }
  }
  function Ym() {
    if (at === 2) {
      at = 0;
      var e = Wl, t = pa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = D.T, D.T = null;
        var n = k.p;
        k.p = 2;
        var i = Ee;
        Ee |= 4;
        try {
          gm(e, t.alternate, t);
        } finally {
          Ee = i, k.p = n, D.T = l;
        }
      }
      at = 3;
    }
  }
  function km() {
    if (at === 4 || at === 3) {
      at = 0, Fe();
      var e = Wl, t = pa, l = Tl, n = Mm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? at = 5 : (at = 0, pa = Wl = null, Xm(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (Jl = null), Cs(l), t = t.stateNode, Mt && typeof Mt.onCommitFiberRoot == "function")
        try {
          Mt.onCommitFiberRoot(
            rl,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        t = D.T, i = k.p, k.p = 2, D.T = null;
        try {
          for (var u = e.onRecoverableError, f = 0; f < n.length; f++) {
            var d = n[f];
            u(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          D.T = t, k.p = i;
        }
      }
      (Tl & 3) !== 0 && Hu(), al(e), i = e.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? e === fr ? mi++ : (mi = 0, fr = e) : mi = 0, hi(0);
    }
  }
  function Xm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ka(t)));
  }
  function Hu() {
    return Gm(), Ym(), km(), $m();
  }
  function $m() {
    if (at !== 5) return !1;
    var e = Wl, t = rr;
    rr = 0;
    var l = Cs(Tl), n = D.T, i = k.p;
    try {
      k.p = 32 > l ? 32 : l, D.T = null, l = or, or = null;
      var u = Wl, f = Tl;
      if (at = 0, pa = Wl = null, Tl = 0, (Ee & 6) !== 0) throw Error(o(331));
      var d = Ee;
      if (Ee |= 4, Em(u.current), _m(
        u,
        u.current,
        f,
        l
      ), Ee = d, hi(0, !1), Mt && typeof Mt.onPostCommitFiberRoot == "function")
        try {
          Mt.onPostCommitFiberRoot(rl, u);
        } catch {
        }
      return !0;
    } finally {
      k.p = i, D.T = n, Xm(e, t);
    }
  }
  function Vm(e, t, l) {
    t = kt(l, t), t = Xc(e.stateNode, t, 2), e = $l(e, t, 2), e !== null && (Ua(e, 2), al(e));
  }
  function Re(e, t, l) {
    if (e.tag === 3)
      Vm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Vm(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Jl === null || !Jl.has(n))) {
            e = kt(l, e), l = Qd(2), n = $l(t, l, 2), n !== null && (Zd(
              l,
              n,
              t,
              e
            ), Ua(n, 2), al(n));
            break;
          }
        }
        t = t.return;
      }
  }
  function hr(e, t, l) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new r0();
      var i = /* @__PURE__ */ new Set();
      n.set(t, i);
    } else
      i = n.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), n.set(t, i));
    i.has(l) || (ur = !0, i.add(l), e = h0.bind(null, e, t, l), t.then(e, e));
  }
  function h0(e, t, l) {
    var n = e.pingCache;
    n !== null && n.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, ze === e && (ge & l) === l && (Qe === 4 || Qe === 3 && (ge & 62914560) === ge && 300 > Be() - Ou ? (Ee & 2) === 0 && va(e, 0) : sr |= l, ga === ge && (ga = 0)), al(e);
  }
  function Qm(e, t) {
    t === 0 && (t = Lo()), e = Sn(e, t), e !== null && (Ua(e, t), al(e));
  }
  function g0(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Qm(e, l);
  }
  function p0(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode, i = e.memoizedState;
        i !== null && (l = i.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    n !== null && n.delete(t), Qm(e, l);
  }
  function v0(e, t) {
    return He(e, t);
  }
  var Bu = null, ba = null, gr = !1, qu = !1, pr = !1, Pl = 0;
  function al(e) {
    e !== ba && e.next === null && (ba === null ? Bu = ba = e : ba = ba.next = e), qu = !0, gr || (gr = !0, b0());
  }
  function hi(e, t) {
    if (!pr && qu) {
      pr = !0;
      do
        for (var l = !1, n = Bu; n !== null; ) {
          if (e !== 0) {
            var i = n.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var f = n.suspendedLanes, d = n.pingedLanes;
              u = (1 << 31 - At(42 | e) + 1) - 1, u &= i & ~(f & ~d), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Jm(n, u));
          } else
            u = ge, u = ki(
              n,
              n === ze ? u : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (u & 3) === 0 || za(n, u) || (l = !0, Jm(n, u));
          n = n.next;
        }
      while (l);
      pr = !1;
    }
  }
  function y0() {
    Zm();
  }
  function Zm() {
    qu = gr = !1;
    var e = 0;
    Pl !== 0 && A0() && (e = Pl);
    for (var t = Be(), l = null, n = Bu; n !== null; ) {
      var i = n.next, u = Km(n, t);
      u === 0 ? (n.next = null, l === null ? Bu = i : l.next = i, i === null && (ba = l)) : (l = n, (e !== 0 || (u & 3) !== 0) && (qu = !0)), n = i;
    }
    at !== 0 && at !== 5 || hi(e), Pl !== 0 && (Pl = 0);
  }
  function Km(e, t) {
    for (var l = e.suspendedLanes, n = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - At(u), d = 1 << f, b = i[f];
      b === -1 ? ((d & l) === 0 || (d & n) !== 0) && (i[f] = Vp(d, t)) : b <= t && (e.expiredLanes |= d), u &= ~d;
    }
    if (t = ze, l = ge, l = ki(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n = e.callbackNode, l === 0 || e === t && (Te === 2 || Te === 9) || e.cancelPendingCommit !== null)
      return n !== null && n !== null && pt(n), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || za(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (n !== null && pt(n), Cs(l)) {
        case 2:
        case 8:
          l = Ca;
          break;
        case 32:
          l = gn;
          break;
        case 268435456:
          l = qt;
          break;
        default:
          l = gn;
      }
      return n = Fm.bind(null, e), l = He(l, n), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return n !== null && n !== null && pt(n), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Fm(e, t) {
    if (at !== 0 && at !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Hu() && e.callbackNode !== l)
      return null;
    var n = ge;
    return n = ki(
      e,
      e === ze ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n === 0 ? null : (Om(e, n, t), Km(e, Be()), e.callbackNode != null && e.callbackNode === l ? Fm.bind(null, e) : null);
  }
  function Jm(e, t) {
    if (Hu()) return null;
    Om(e, t, !0);
  }
  function b0() {
    C0(function() {
      (Ee & 6) !== 0 ? He(
        Ul,
        y0
      ) : Zm();
    });
  }
  function vr() {
    if (Pl === 0) {
      var e = aa;
      e === 0 && (e = Li, Li <<= 1, (Li & 261888) === 0 && (Li = 256)), Pl = e;
    }
    return Pl;
  }
  function Wm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Qi("" + e);
  }
  function Im(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function x0(e, t, l, n, i) {
    if (t === "submit" && l && l.stateNode === i) {
      var u = Wm(
        (i[bt] || null).action
      ), f = n.submitter;
      f && (t = (t = f[bt] || null) ? Wm(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
      var d = new Ji(
        "action",
        "action",
        null,
        n,
        i
      );
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Pl !== 0) {
                  var b = f ? Im(i, f) : new FormData(i);
                  Bc(
                    l,
                    {
                      pending: !0,
                      data: b,
                      method: i.method,
                      action: u
                    },
                    null,
                    b
                  );
                }
              } else
                typeof u == "function" && (d.preventDefault(), b = f ? Im(i, f) : new FormData(i), Bc(
                  l,
                  {
                    pending: !0,
                    data: b,
                    method: i.method,
                    action: u
                  },
                  u,
                  b
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var yr = 0; yr < ec.length; yr++) {
    var br = ec[yr], S0 = br.toLowerCase(), _0 = br[0].toUpperCase() + br.slice(1);
    Jt(
      S0,
      "on" + _0
    );
  }
  Jt(Af, "onAnimationEnd"), Jt(Of, "onAnimationIteration"), Jt(Cf, "onAnimationStart"), Jt("dblclick", "onDoubleClick"), Jt("focusin", "onFocus"), Jt("focusout", "onBlur"), Jt(qv, "onTransitionRun"), Jt(Lv, "onTransitionStart"), Jt(Gv, "onTransitionCancel"), Jt(Df, "onTransitionEnd"), $n("onMouseEnter", ["mouseout", "mouseover"]), $n("onMouseLeave", ["mouseout", "mouseover"]), $n("onPointerEnter", ["pointerout", "pointerover"]), $n("onPointerLeave", ["pointerout", "pointerover"]), vn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), vn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), vn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), vn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), vn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), vn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var gi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), N0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gi)
  );
  function Pm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var n = e[l], i = n.event;
      n = n.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var f = n.length - 1; 0 <= f; f--) {
            var d = n[f], b = d.instance, R = d.currentTarget;
            if (d = d.listener, b !== u && i.isPropagationStopped())
              break e;
            u = d, i.currentTarget = R;
            try {
              u(i);
            } catch (z) {
              Pi(z);
            }
            i.currentTarget = null, u = b;
          }
        else
          for (f = 0; f < n.length; f++) {
            if (d = n[f], b = d.instance, R = d.currentTarget, d = d.listener, b !== u && i.isPropagationStopped())
              break e;
            u = d, i.currentTarget = R;
            try {
              u(i);
            } catch (z) {
              Pi(z);
            }
            i.currentTarget = null, u = b;
          }
      }
    }
  }
  function he(e, t) {
    var l = t[Ds];
    l === void 0 && (l = t[Ds] = /* @__PURE__ */ new Set());
    var n = e + "__bubble";
    l.has(n) || (eh(t, e, 2, !1), l.add(n));
  }
  function xr(e, t, l) {
    var n = 0;
    t && (n |= 4), eh(
      l,
      e,
      n,
      t
    );
  }
  var Lu = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[Lu]) {
      e[Lu] = !0, Qo.forEach(function(l) {
        l !== "selectionchange" && (N0.has(l) || xr(l, !1, e), xr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Lu] || (t[Lu] = !0, xr("selectionchange", !1, t));
    }
  }
  function eh(e, t, l, n) {
    switch (Ah(t)) {
      case 2:
        var i = W0;
        break;
      case 8:
        i = I0;
        break;
      default:
        i = Hr;
    }
    l = i.bind(
      null,
      t,
      l,
      e
    ), i = void 0, !Ys || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), n ? i !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, l, !0) : i !== void 0 ? e.addEventListener(t, l, {
      passive: i
    }) : e.addEventListener(t, l, !1);
  }
  function _r(e, t, l, n, i) {
    var u = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (; ; ) {
        if (n === null) return;
        var f = n.tag;
        if (f === 3 || f === 4) {
          var d = n.stateNode.containerInfo;
          if (d === i) break;
          if (f === 4)
            for (f = n.return; f !== null; ) {
              var b = f.tag;
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; d !== null; ) {
            if (f = Yn(d), f === null) return;
            if (b = f.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              n = u = f;
              continue e;
            }
            d = d.parentNode;
          }
        }
        n = n.return;
      }
    af(function() {
      var R = u, z = Ls(l), H = [];
      e: {
        var M = zf.get(e);
        if (M !== void 0) {
          var O = Ji, Z = e;
          switch (e) {
            case "keypress":
              if (Ki(l) === 0) break e;
            case "keydown":
            case "keyup":
              O = pv;
              break;
            case "focusin":
              Z = "focus", O = Vs;
              break;
            case "focusout":
              Z = "blur", O = Vs;
              break;
            case "beforeblur":
            case "afterblur":
              O = Vs;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = cf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = av;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = bv;
              break;
            case Af:
            case Of:
            case Cf:
              O = sv;
              break;
            case Df:
              O = Sv;
              break;
            case "scroll":
            case "scrollend":
              O = lv;
              break;
            case "wheel":
              O = Nv;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = rv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = of;
              break;
            case "toggle":
            case "beforetoggle":
              O = Ev;
          }
          var ne = (t & 4) !== 0, Ce = !ne && (e === "scroll" || e === "scrollend"), N = ne ? M !== null ? M + "Capture" : null : M;
          ne = [];
          for (var x = R, T; x !== null; ) {
            var U = x;
            if (T = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || T === null || N === null || (U = Ba(x, N), U != null && ne.push(
              pi(x, U, T)
            )), Ce) break;
            x = x.return;
          }
          0 < ne.length && (M = new O(
            M,
            Z,
            null,
            l,
            z
          ), H.push({ event: M, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", M && l !== qs && (Z = l.relatedTarget || l.fromElement) && (Yn(Z) || Z[Gn]))
            break e;
          if ((O || M) && (M = z.window === z ? z : (M = z.ownerDocument) ? M.defaultView || M.parentWindow : window, O ? (Z = l.relatedTarget || l.toElement, O = R, Z = Z ? Yn(Z) : null, Z !== null && (Ce = g(Z), ne = Z.tag, Z !== Ce || ne !== 5 && ne !== 27 && ne !== 6) && (Z = null)) : (O = null, Z = R), O !== Z)) {
            if (ne = cf, U = "onMouseLeave", N = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (ne = of, U = "onPointerLeave", N = "onPointerEnter", x = "pointer"), Ce = O == null ? M : Ha(O), T = Z == null ? M : Ha(Z), M = new ne(
              U,
              x + "leave",
              O,
              l,
              z
            ), M.target = Ce, M.relatedTarget = T, U = null, Yn(z) === R && (ne = new ne(
              N,
              x + "enter",
              Z,
              l,
              z
            ), ne.target = T, ne.relatedTarget = Ce, U = ne), Ce = U, O && Z)
              t: {
                for (ne = j0, N = O, x = Z, T = 0, U = N; U; U = ne(U))
                  T++;
                U = 0;
                for (var J = x; J; J = ne(J))
                  U++;
                for (; 0 < T - U; )
                  N = ne(N), T--;
                for (; 0 < U - T; )
                  x = ne(x), U--;
                for (; T--; ) {
                  if (N === x || x !== null && N === x.alternate) {
                    ne = N;
                    break t;
                  }
                  N = ne(N), x = ne(x);
                }
                ne = null;
              }
            else ne = null;
            O !== null && th(
              H,
              M,
              O,
              ne,
              !1
            ), Z !== null && Ce !== null && th(
              H,
              Ce,
              Z,
              ne,
              !0
            );
          }
        }
        e: {
          if (M = R ? Ha(R) : window, O = M.nodeName && M.nodeName.toLowerCase(), O === "select" || O === "input" && M.type === "file")
            var _e = yf;
          else if (pf(M))
            if (bf)
              _e = wv;
            else {
              _e = zv;
              var F = Dv;
            }
          else
            O = M.nodeName, !O || O.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? R && Bs(R.elementType) && (_e = yf) : _e = Uv;
          if (_e && (_e = _e(e, R))) {
            vf(
              H,
              _e,
              l,
              z
            );
            break e;
          }
          F && F(e, M, R), e === "focusout" && R && M.type === "number" && R.memoizedProps.value != null && Hs(M, "number", M.value);
        }
        switch (F = R ? Ha(R) : window, e) {
          case "focusin":
            (pf(F) || F.contentEditable === "true") && (Jn = F, Ws = R, Va = null);
            break;
          case "focusout":
            Va = Ws = Jn = null;
            break;
          case "mousedown":
            Is = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Is = !1, Rf(H, l, z);
            break;
          case "selectionchange":
            if (Bv) break;
          case "keydown":
          case "keyup":
            Rf(H, l, z);
        }
        var fe;
        if (Zs)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          Fn ? hf(e, l) && (pe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (pe = "onCompositionStart");
        pe && (ff && l.locale !== "ko" && (Fn || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && Fn && (fe = uf()) : (Bl = z, ks = "value" in Bl ? Bl.value : Bl.textContent, Fn = !0)), F = Gu(R, pe), 0 < F.length && (pe = new rf(
          pe,
          e,
          null,
          l,
          z
        ), H.push({ event: pe, listeners: F }), fe ? pe.data = fe : (fe = gf(l), fe !== null && (pe.data = fe)))), (fe = Rv ? Mv(e, l) : Av(e, l)) && (pe = Gu(R, "onBeforeInput"), 0 < pe.length && (F = new rf(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          z
        ), H.push({
          event: F,
          listeners: pe
        }), F.data = fe)), x0(
          H,
          e,
          R,
          l,
          z
        );
      }
      Pm(H, t);
    });
  }
  function pi(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Gu(e, t) {
    for (var l = t + "Capture", n = []; e !== null; ) {
      var i = e, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = Ba(e, l), i != null && n.unshift(
        pi(e, i, u)
      ), i = Ba(e, t), i != null && n.push(
        pi(e, i, u)
      )), e.tag === 3) return n;
      e = e.return;
    }
    return [];
  }
  function j0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function th(e, t, l, n, i) {
    for (var u = t._reactName, f = []; l !== null && l !== n; ) {
      var d = l, b = d.alternate, R = d.stateNode;
      if (d = d.tag, b !== null && b === n) break;
      d !== 5 && d !== 26 && d !== 27 || R === null || (b = R, i ? (R = Ba(l, u), R != null && f.unshift(
        pi(l, R, b)
      )) : i || (R = Ba(l, u), R != null && f.push(
        pi(l, R, b)
      ))), l = l.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var E0 = /\r\n?/g, T0 = /\u0000|\uFFFD/g;
  function lh(e) {
    return (typeof e == "string" ? e : "" + e).replace(E0, `
`).replace(T0, "");
  }
  function nh(e, t) {
    return t = lh(t), lh(e) === t;
  }
  function Oe(e, t, l, n, i, u) {
    switch (l) {
      case "children":
        typeof n == "string" ? t === "body" || t === "textarea" && n === "" || Qn(e, n) : (typeof n == "number" || typeof n == "bigint") && t !== "body" && Qn(e, "" + n);
        break;
      case "className":
        $i(e, "class", n);
        break;
      case "tabIndex":
        $i(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        $i(e, l, n);
        break;
      case "style":
        lf(e, n, u);
        break;
      case "data":
        if (t !== "object") {
          $i(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(l);
          break;
        }
        n = Qi("" + n), e.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (t !== "input" && Oe(e, t, "name", i.name, i, null), Oe(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Oe(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Oe(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Oe(e, t, "encType", i.encType, i, null), Oe(e, t, "method", i.method, i, null), Oe(e, t, "target", i.target, i, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(l);
          break;
        }
        n = Qi("" + n), e.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (e.onclick = fl);
        break;
      case "onScroll":
        n != null && he("scroll", e);
        break;
      case "onScrollEnd":
        n != null && he("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(o(61));
          if (l = n.__html, l != null) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = Qi("" + n), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(l, "" + n) : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? e.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(l, n) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? e.setAttribute(l, n) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? e.removeAttribute(l) : e.setAttribute(l, n);
        break;
      case "popover":
        he("beforetoggle", e), he("toggle", e), Xi(e, "popover", n);
        break;
      case "xlinkActuate":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Xi(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = ev.get(l) || l, Xi(e, l, n));
    }
  }
  function Nr(e, t, l, n, i, u) {
    switch (l) {
      case "style":
        lf(e, n, u);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(o(61));
          if (l = n.__html, l != null) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof n == "string" ? Qn(e, n) : (typeof n == "number" || typeof n == "bigint") && Qn(e, "" + n);
        break;
      case "onScroll":
        n != null && he("scroll", e);
        break;
      case "onScrollEnd":
        n != null && he("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = fl);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Zo.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (i = l.endsWith("Capture"), t = l.slice(2, i ? l.length - 7 : void 0), u = e[bt] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, i), typeof n == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, n, i);
              break e;
            }
            l in e ? e[l] = n : n === !0 ? e.setAttribute(l, "") : Xi(e, l, n);
          }
    }
  }
  function ft(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        he("error", e), he("load", e);
        var n = !1, i = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var f = l[u];
            if (f != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Oe(e, t, u, f, l, null);
              }
          }
        i && Oe(e, t, "srcSet", l.srcSet, l, null), n && Oe(e, t, "src", l.src, l, null);
        return;
      case "input":
        he("invalid", e);
        var d = u = f = i = null, b = null, R = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var z = l[n];
            if (z != null)
              switch (n) {
                case "name":
                  i = z;
                  break;
                case "type":
                  f = z;
                  break;
                case "checked":
                  b = z;
                  break;
                case "defaultChecked":
                  R = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  d = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Oe(e, t, n, z, l, null);
              }
          }
        Io(
          e,
          u,
          d,
          b,
          R,
          f,
          i,
          !1
        );
        return;
      case "select":
        he("invalid", e), n = f = u = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (d = l[i], d != null))
            switch (i) {
              case "value":
                u = d;
                break;
              case "defaultValue":
                f = d;
                break;
              case "multiple":
                n = d;
              default:
                Oe(e, t, i, d, l, null);
            }
        t = u, l = f, e.multiple = !!n, t != null ? Vn(e, !!n, t, !1) : l != null && Vn(e, !!n, l, !0);
        return;
      case "textarea":
        he("invalid", e), u = i = n = null;
        for (f in l)
          if (l.hasOwnProperty(f) && (d = l[f], d != null))
            switch (f) {
              case "value":
                n = d;
                break;
              case "defaultValue":
                i = d;
                break;
              case "children":
                u = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(o(91));
                break;
              default:
                Oe(e, t, f, d, l, null);
            }
        ef(e, n, i, u);
        return;
      case "option":
        for (b in l)
          if (l.hasOwnProperty(b) && (n = l[b], n != null))
            switch (b) {
              case "selected":
                e.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Oe(e, t, b, n, l, null);
            }
        return;
      case "dialog":
        he("beforetoggle", e), he("toggle", e), he("cancel", e), he("close", e);
        break;
      case "iframe":
      case "object":
        he("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < gi.length; n++)
          he(gi[n], e);
        break;
      case "image":
        he("error", e), he("load", e);
        break;
      case "details":
        he("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        he("error", e), he("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (R in l)
          if (l.hasOwnProperty(R) && (n = l[R], n != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Oe(e, t, R, n, l, null);
            }
        return;
      default:
        if (Bs(t)) {
          for (z in l)
            l.hasOwnProperty(z) && (n = l[z], n !== void 0 && Nr(
              e,
              t,
              z,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (d in l)
      l.hasOwnProperty(d) && (n = l[d], n != null && Oe(e, t, d, n, l, null));
  }
  function R0(e, t, l, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, u = null, f = null, d = null, b = null, R = null, z = null;
        for (O in l) {
          var H = l[O];
          if (l.hasOwnProperty(O) && H != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = H;
              default:
                n.hasOwnProperty(O) || Oe(e, t, O, null, n, H);
            }
        }
        for (var M in n) {
          var O = n[M];
          if (H = l[M], n.hasOwnProperty(M) && (O != null || H != null))
            switch (M) {
              case "type":
                u = O;
                break;
              case "name":
                i = O;
                break;
              case "checked":
                R = O;
                break;
              case "defaultChecked":
                z = O;
                break;
              case "value":
                f = O;
                break;
              case "defaultValue":
                d = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(o(137, t));
                break;
              default:
                O !== H && Oe(
                  e,
                  t,
                  M,
                  O,
                  n,
                  H
                );
            }
        }
        ws(
          e,
          f,
          d,
          b,
          R,
          z,
          u,
          i
        );
        return;
      case "select":
        O = f = d = M = null;
        for (u in l)
          if (b = l[u], l.hasOwnProperty(u) && b != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = b;
              default:
                n.hasOwnProperty(u) || Oe(
                  e,
                  t,
                  u,
                  null,
                  n,
                  b
                );
            }
        for (i in n)
          if (u = n[i], b = l[i], n.hasOwnProperty(i) && (u != null || b != null))
            switch (i) {
              case "value":
                M = u;
                break;
              case "defaultValue":
                d = u;
                break;
              case "multiple":
                f = u;
              default:
                u !== b && Oe(
                  e,
                  t,
                  i,
                  u,
                  n,
                  b
                );
            }
        t = d, l = f, n = O, M != null ? Vn(e, !!l, M, !1) : !!n != !!l && (t != null ? Vn(e, !!l, t, !0) : Vn(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        O = M = null;
        for (d in l)
          if (i = l[d], l.hasOwnProperty(d) && i != null && !n.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                Oe(e, t, d, null, n, i);
            }
        for (f in n)
          if (i = n[f], u = l[f], n.hasOwnProperty(f) && (i != null || u != null))
            switch (f) {
              case "value":
                M = i;
                break;
              case "defaultValue":
                O = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(o(91));
                break;
              default:
                i !== u && Oe(e, t, f, i, n, u);
            }
        Po(e, M, O);
        return;
      case "option":
        for (var Z in l)
          if (M = l[Z], l.hasOwnProperty(Z) && M != null && !n.hasOwnProperty(Z))
            switch (Z) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Oe(
                  e,
                  t,
                  Z,
                  null,
                  n,
                  M
                );
            }
        for (b in n)
          if (M = n[b], O = l[b], n.hasOwnProperty(b) && M !== O && (M != null || O != null))
            switch (b) {
              case "selected":
                e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Oe(
                  e,
                  t,
                  b,
                  M,
                  n,
                  O
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var ne in l)
          M = l[ne], l.hasOwnProperty(ne) && M != null && !n.hasOwnProperty(ne) && Oe(e, t, ne, null, n, M);
        for (R in n)
          if (M = n[R], O = l[R], n.hasOwnProperty(R) && M !== O && (M != null || O != null))
            switch (R) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(o(137, t));
                break;
              default:
                Oe(
                  e,
                  t,
                  R,
                  M,
                  n,
                  O
                );
            }
        return;
      default:
        if (Bs(t)) {
          for (var Ce in l)
            M = l[Ce], l.hasOwnProperty(Ce) && M !== void 0 && !n.hasOwnProperty(Ce) && Nr(
              e,
              t,
              Ce,
              void 0,
              n,
              M
            );
          for (z in n)
            M = n[z], O = l[z], !n.hasOwnProperty(z) || M === O || M === void 0 && O === void 0 || Nr(
              e,
              t,
              z,
              M,
              n,
              O
            );
          return;
        }
    }
    for (var N in l)
      M = l[N], l.hasOwnProperty(N) && M != null && !n.hasOwnProperty(N) && Oe(e, t, N, null, n, M);
    for (H in n)
      M = n[H], O = l[H], !n.hasOwnProperty(H) || M === O || M == null && O == null || Oe(e, t, H, M, n, O);
  }
  function ah(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function M0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var i = l[n], u = i.transferSize, f = i.initiatorType, d = i.duration;
        if (u && d && ah(f)) {
          for (f = 0, d = i.responseEnd, n += 1; n < l.length; n++) {
            var b = l[n], R = b.startTime;
            if (R > d) break;
            var z = b.transferSize, H = b.initiatorType;
            z && ah(H) && (b = b.responseEnd, f += z * (b < d ? 1 : (d - R) / (b - R)));
          }
          if (--n, t += 8 * (u + f) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var jr = null, Er = null;
  function Yu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ih(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function uh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Tr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Rr = null;
  function A0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Rr ? !1 : (Rr = e, !0) : (Rr = null, !1);
  }
  var sh = typeof setTimeout == "function" ? setTimeout : void 0, O0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ch = typeof Promise == "function" ? Promise : void 0, C0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ch < "u" ? function(e) {
    return ch.resolve(null).then(e).catch(D0);
  } : sh;
  function D0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function en(e) {
    return e === "head";
  }
  function rh(e, t) {
    var l = t, n = 0;
    do {
      var i = l.nextSibling;
      if (e.removeChild(l), i && i.nodeType === 8)
        if (l = i.data, l === "/$" || l === "/&") {
          if (n === 0) {
            e.removeChild(i), Na(t);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          vi(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, vi(l);
          for (var u = l.firstChild; u; ) {
            var f = u.nextSibling, d = u.nodeName;
            u[wa] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = f;
          }
        } else
          l === "body" && vi(e.ownerDocument.body);
      l = i;
    } while (l);
    Na(t);
  }
  function oh(e, t) {
    var l = e;
    e = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = n;
    } while (l);
  }
  function Mr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Mr(l), zs(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function z0(e, t, l, n) {
    for (; e.nodeType === 1; ) {
      var i = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (n) {
        if (!e[wa])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Zt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function U0(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Zt(e.nextSibling), e === null)) return null;
    return e;
  }
  function fh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Zt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ar(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Or(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function w0(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var n = function() {
        t(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), e._reactRetry = n;
    }
  }
  function Zt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Cr = null;
  function dh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Zt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function mh(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function hh(e, t, l) {
    switch (t = Yu(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function vi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    zs(e);
  }
  var Kt = /* @__PURE__ */ new Map(), gh = /* @__PURE__ */ new Set();
  function ku(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Rl = k.d;
  k.d = {
    f: H0,
    r: B0,
    D: q0,
    C: L0,
    L: G0,
    m: Y0,
    X: X0,
    S: k0,
    M: $0
  };
  function H0() {
    var e = Rl.f(), t = zu();
    return e || t;
  }
  function B0(e) {
    var t = kn(e);
    t !== null && t.tag === 5 && t.type === "form" ? Dd(t) : Rl.r(e);
  }
  var xa = typeof document > "u" ? null : document;
  function ph(e, t, l) {
    var n = xa;
    if (n && typeof t == "string" && t) {
      var i = Gt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof l == "string" && (i += '[crossorigin="' + l + '"]'), gh.has(i) || (gh.add(i), e = { rel: e, crossOrigin: l, href: t }, n.querySelector(i) === null && (t = n.createElement("link"), ft(t, "link", e), it(t), n.head.appendChild(t)));
    }
  }
  function q0(e) {
    Rl.D(e), ph("dns-prefetch", e, null);
  }
  function L0(e, t) {
    Rl.C(e, t), ph("preconnect", e, t);
  }
  function G0(e, t, l) {
    Rl.L(e, t, l);
    var n = xa;
    if (n && e && t) {
      var i = 'link[rel="preload"][as="' + Gt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (i += '[imagesrcset="' + Gt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (i += '[imagesizes="' + Gt(
        l.imageSizes
      ) + '"]')) : i += '[href="' + Gt(e) + '"]';
      var u = i;
      switch (t) {
        case "style":
          u = Sa(e);
          break;
        case "script":
          u = _a(e);
      }
      Kt.has(u) || (e = A(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Kt.set(u, e), n.querySelector(i) !== null || t === "style" && n.querySelector(yi(u)) || t === "script" && n.querySelector(bi(u)) || (t = n.createElement("link"), ft(t, "link", e), it(t), n.head.appendChild(t)));
    }
  }
  function Y0(e, t) {
    Rl.m(e, t);
    var l = xa;
    if (l && e) {
      var n = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + Gt(n) + '"][href="' + Gt(e) + '"]', u = i;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = _a(e);
      }
      if (!Kt.has(u) && (e = A({ rel: "modulepreload", href: e }, t), Kt.set(u, e), l.querySelector(i) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(bi(u)))
              return;
        }
        n = l.createElement("link"), ft(n, "link", e), it(n), l.head.appendChild(n);
      }
    }
  }
  function k0(e, t, l) {
    Rl.S(e, t, l);
    var n = xa;
    if (n && e) {
      var i = Xn(n).hoistableStyles, u = Sa(e);
      t = t || "default";
      var f = i.get(u);
      if (!f) {
        var d = { loading: 0, preload: null };
        if (f = n.querySelector(
          yi(u)
        ))
          d.loading = 5;
        else {
          e = A(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Kt.get(u)) && Dr(e, l);
          var b = f = n.createElement("link");
          it(b), ft(b, "link", e), b._p = new Promise(function(R, z) {
            b.onload = R, b.onerror = z;
          }), b.addEventListener("load", function() {
            d.loading |= 1;
          }), b.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, Xu(f, t, n);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: d
        }, i.set(u, f);
      }
    }
  }
  function X0(e, t) {
    Rl.X(e, t);
    var l = xa;
    if (l && e) {
      var n = Xn(l).hoistableScripts, i = _a(e), u = n.get(i);
      u || (u = l.querySelector(bi(i)), u || (e = A({ src: e, async: !0 }, t), (t = Kt.get(i)) && zr(e, t), u = l.createElement("script"), it(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(i, u));
    }
  }
  function $0(e, t) {
    Rl.M(e, t);
    var l = xa;
    if (l && e) {
      var n = Xn(l).hoistableScripts, i = _a(e), u = n.get(i);
      u || (u = l.querySelector(bi(i)), u || (e = A({ src: e, async: !0, type: "module" }, t), (t = Kt.get(i)) && zr(e, t), u = l.createElement("script"), it(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(i, u));
    }
  }
  function vh(e, t, l, n) {
    var i = (i = re.current) ? ku(i) : null;
    if (!i) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = Sa(l.href), l = Xn(
          i
        ).hoistableStyles, n = l.get(t), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Sa(l.href);
          var u = Xn(
            i
          ).hoistableStyles, f = u.get(e);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, f), (u = i.querySelector(
            yi(e)
          )) && !u._p && (f.instance = u, f.state.loading = 5), Kt.has(e) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Kt.set(e, l), u || V0(
            i,
            e,
            l,
            f.state
          ))), t && n === null)
            throw Error(o(528, ""));
          return f;
        }
        if (t && n !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = _a(l), l = Xn(
          i
        ).hoistableScripts, n = l.get(t), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function Sa(e) {
    return 'href="' + Gt(e) + '"';
  }
  function yi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function yh(e) {
    return A({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function V0(e, t, l, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? n.loading = 1 : (t = e.createElement("link"), n.preload = t, t.addEventListener("load", function() {
      return n.loading |= 1;
    }), t.addEventListener("error", function() {
      return n.loading |= 2;
    }), ft(t, "link", l), it(t), e.head.appendChild(t));
  }
  function _a(e) {
    return '[src="' + Gt(e) + '"]';
  }
  function bi(e) {
    return "script[async]" + e;
  }
  function bh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var n = e.querySelector(
            'style[data-href~="' + Gt(l.href) + '"]'
          );
          if (n)
            return t.instance = n, it(n), n;
          var i = A({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (e.ownerDocument || e).createElement(
            "style"
          ), it(n), ft(n, "style", i), Xu(n, l.precedence, e), t.instance = n;
        case "stylesheet":
          i = Sa(l.href);
          var u = e.querySelector(
            yi(i)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, it(u), u;
          n = yh(l), (i = Kt.get(i)) && Dr(n, i), u = (e.ownerDocument || e).createElement("link"), it(u);
          var f = u;
          return f._p = new Promise(function(d, b) {
            f.onload = d, f.onerror = b;
          }), ft(u, "link", n), t.state.loading |= 4, Xu(u, l.precedence, e), t.instance = u;
        case "script":
          return u = _a(l.src), (i = e.querySelector(
            bi(u)
          )) ? (t.instance = i, it(i), i) : (n = l, (i = Kt.get(u)) && (n = A({}, l), zr(n, i)), e = e.ownerDocument || e, i = e.createElement("script"), it(i), ft(i, "link", n), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (n = t.instance, t.state.loading |= 4, Xu(n, l.precedence, e));
    return t.instance;
  }
  function Xu(e, t, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = n.length ? n[n.length - 1] : null, u = i, f = 0; f < n.length; f++) {
      var d = n[f];
      if (d.dataset.precedence === t) u = d;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Dr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function zr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var $u = null;
  function xh(e, t, l) {
    if ($u === null) {
      var n = /* @__PURE__ */ new Map(), i = $u = /* @__PURE__ */ new Map();
      i.set(l, n);
    } else
      i = $u, n = i.get(l), n || (n = /* @__PURE__ */ new Map(), i.set(l, n));
    if (n.has(e)) return n;
    for (n.set(e, null), l = l.getElementsByTagName(e), i = 0; i < l.length; i++) {
      var u = l[i];
      if (!(u[wa] || u[st] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(t) || "";
        f = e + f;
        var d = n.get(f);
        d ? d.push(u) : n.set(f, [u]);
      }
    }
    return n;
  }
  function Sh(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Q0(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function _h(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Z0(e, t, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var i = Sa(n.href), u = t.querySelector(
          yi(i)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Vu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, it(u);
          return;
        }
        u = t.ownerDocument || t, n = yh(n), (i = Kt.get(i)) && Dr(n, i), u = u.createElement("link"), it(u);
        var f = u;
        f._p = new Promise(function(d, b) {
          f.onload = d, f.onerror = b;
        }), ft(u, "link", n), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Vu.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ur = 0;
  function K0(e, t) {
    return e.stylesheets && e.count === 0 && Zu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (e.stylesheets && Zu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ur === 0 && (Ur = 62500 * M0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Zu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Ur ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(n), clearTimeout(i);
      };
    } : null;
  }
  function Vu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Zu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Qu = null;
  function Zu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Qu = /* @__PURE__ */ new Map(), t.forEach(F0, e), Qu = null, Vu.call(e));
  }
  function F0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Qu.get(e);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Qu.set(e, l);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var f = i[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (l.set(f.dataset.precedence, f), n = f);
        }
        n && l.set(null, n);
      }
      i = t.instance, f = i.getAttribute("data-precedence"), u = l.get(f) || n, u === n && l.set(null, i), l.set(f, i), this.count++, n = Vu.bind(this), i.addEventListener("load", n), i.addEventListener("error", n), u ? u.parentNode.insertBefore(i, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var xi = {
    $$typeof: te,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function J0(e, t, l, n, i, u, f, d, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = As(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = As(0), this.hiddenUpdates = As(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Nh(e, t, l, n, i, u, f, d, b, R, z, H) {
    return e = new J0(
      e,
      t,
      l,
      f,
      b,
      R,
      z,
      H,
      d
    ), t = 1, u === !0 && (t |= 24), u = Ct(3, null, null, t), e.current = u, u.stateNode = e, t = mc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: t
    }, vc(u), e;
  }
  function jh(e) {
    return e ? (e = Pn, e) : Pn;
  }
  function Eh(e, t, l, n, i, u) {
    i = jh(i), n.context === null ? n.context = i : n.pendingContext = i, n = Xl(t), n.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (n.callback = u), l = $l(e, n, t), l !== null && (Et(l, e, t), Ia(l, e, t));
  }
  function Th(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function wr(e, t) {
    Th(e, t), (e = e.alternate) && Th(e, t);
  }
  function Rh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Sn(e, 67108864);
      t !== null && Et(t, e, 67108864), wr(e, 67108864);
    }
  }
  function Mh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ht();
      t = Os(t);
      var l = Sn(e, t);
      l !== null && Et(l, e, t), wr(e, t);
    }
  }
  var Ku = !0;
  function W0(e, t, l, n) {
    var i = D.T;
    D.T = null;
    var u = k.p;
    try {
      k.p = 2, Hr(e, t, l, n);
    } finally {
      k.p = u, D.T = i;
    }
  }
  function I0(e, t, l, n) {
    var i = D.T;
    D.T = null;
    var u = k.p;
    try {
      k.p = 8, Hr(e, t, l, n);
    } finally {
      k.p = u, D.T = i;
    }
  }
  function Hr(e, t, l, n) {
    if (Ku) {
      var i = Br(n);
      if (i === null)
        _r(
          e,
          t,
          n,
          Fu,
          l
        ), Oh(e, n);
      else if (ey(
        i,
        e,
        t,
        l,
        n
      ))
        n.stopPropagation();
      else if (Oh(e, n), t & 4 && -1 < P0.indexOf(e)) {
        for (; i !== null; ) {
          var u = kn(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = pn(u.pendingLanes);
                  if (f !== 0) {
                    var d = u;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; f; ) {
                      var b = 1 << 31 - At(f);
                      d.entanglements[1] |= b, f &= ~b;
                    }
                    al(u), (Ee & 6) === 0 && (Cu = Be() + 500, hi(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = Sn(u, 2), d !== null && Et(d, u, 2), zu(), wr(u, 2);
            }
          if (u = Br(n), u === null && _r(
            e,
            t,
            n,
            Fu,
            l
          ), u === i) break;
          i = u;
        }
        i !== null && n.stopPropagation();
      } else
        _r(
          e,
          t,
          n,
          null,
          l
        );
    }
  }
  function Br(e) {
    return e = Ls(e), qr(e);
  }
  var Fu = null;
  function qr(e) {
    if (Fu = null, e = Yn(e), e !== null) {
      var t = g(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Fu = e, null;
  }
  function Ah(e) {
    switch (e) {
      case "beforetoggle":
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
      case "toggle":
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
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (hn()) {
          case Ul:
            return 2;
          case Ca:
            return 8;
          case gn:
          case yt:
            return 32;
          case qt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Lr = !1, tn = null, ln = null, nn = null, Si = /* @__PURE__ */ new Map(), _i = /* @__PURE__ */ new Map(), an = [], P0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Oh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        tn = null;
        break;
      case "dragenter":
      case "dragleave":
        ln = null;
        break;
      case "mouseover":
      case "mouseout":
        nn = null;
        break;
      case "pointerover":
      case "pointerout":
        Si.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _i.delete(t.pointerId);
    }
  }
  function Ni(e, t, l, n, i, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: u,
      targetContainers: [i]
    }, t !== null && (t = kn(t), t !== null && Rh(t)), e) : (e.eventSystemFlags |= n, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function ey(e, t, l, n, i) {
    switch (t) {
      case "focusin":
        return tn = Ni(
          tn,
          e,
          t,
          l,
          n,
          i
        ), !0;
      case "dragenter":
        return ln = Ni(
          ln,
          e,
          t,
          l,
          n,
          i
        ), !0;
      case "mouseover":
        return nn = Ni(
          nn,
          e,
          t,
          l,
          n,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return Si.set(
          u,
          Ni(
            Si.get(u) || null,
            e,
            t,
            l,
            n,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, _i.set(
          u,
          Ni(
            _i.get(u) || null,
            e,
            t,
            l,
            n,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Ch(e) {
    var t = Yn(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = h(l), t !== null) {
            e.blockedOn = t, $o(e.priority, function() {
              Mh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = y(l), t !== null) {
            e.blockedOn = t, $o(e.priority, function() {
              Mh(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ju(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Br(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        qs = n, l.target.dispatchEvent(n), qs = null;
      } else
        return t = kn(l), t !== null && Rh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Dh(e, t, l) {
    Ju(e) && l.delete(t);
  }
  function ty() {
    Lr = !1, tn !== null && Ju(tn) && (tn = null), ln !== null && Ju(ln) && (ln = null), nn !== null && Ju(nn) && (nn = null), Si.forEach(Dh), _i.forEach(Dh);
  }
  function Wu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Lr || (Lr = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      ty
    )));
  }
  var Iu = null;
  function zh(e) {
    Iu !== e && (Iu = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Iu === e && (Iu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], n = e[t + 1], i = e[t + 2];
          if (typeof n != "function") {
            if (qr(n || l) === null)
              continue;
            break;
          }
          var u = kn(l);
          u !== null && (e.splice(t, 3), t -= 3, Bc(
            u,
            {
              pending: !0,
              data: i,
              method: l.method,
              action: n
            },
            n,
            i
          ));
        }
      }
    ));
  }
  function Na(e) {
    function t(b) {
      return Wu(b, e);
    }
    tn !== null && Wu(tn, e), ln !== null && Wu(ln, e), nn !== null && Wu(nn, e), Si.forEach(t), _i.forEach(t);
    for (var l = 0; l < an.length; l++) {
      var n = an[l];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < an.length && (l = an[0], l.blockedOn === null); )
      Ch(l), l.blockedOn === null && an.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var i = l[n], u = l[n + 1], f = i[bt] || null;
        if (typeof u == "function")
          f || zh(l);
        else if (f) {
          var d = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, f = u[bt] || null)
              d = f.formAction;
            else if (qr(i) !== null) continue;
          } else d = f.action;
          typeof d == "function" ? l[n + 1] = d : (l.splice(n, 3), n -= 3), zh(l);
        }
      }
  }
  function Uh() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(f) {
            return i = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function Gr(e) {
    this._internalRoot = e;
  }
  Pu.prototype.render = Gr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, n = Ht();
    Eh(l, n, e, t, null, null);
  }, Pu.prototype.unmount = Gr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Eh(e.current, 2, null, e, null, null), zu(), t[Gn] = null;
    }
  };
  function Pu(e) {
    this._internalRoot = e;
  }
  Pu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Xo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < an.length && t !== 0 && t < an[l].priority; l++) ;
      an.splice(l, 0, e), l === 0 && Ch(e);
    }
  };
  var wh = s.version;
  if (wh !== "19.2.6")
    throw Error(
      o(
        527,
        wh,
        "19.2.6"
      )
    );
  k.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = v(t), e = e !== null ? _(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var ly = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.2.6"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var es = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!es.isDisabled && es.supportsFiber)
      try {
        rl = es.inject(
          ly
        ), Mt = es;
      } catch {
      }
  }
  return Ei.createRoot = function(e, t) {
    if (!m(e)) throw Error(o(299));
    var l = !1, n = "", i = kd, u = Xd, f = $d;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Nh(
      e,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      i,
      u,
      f,
      Uh
    ), e[Gn] = t.current, Sr(e), new Gr(t);
  }, Ei.hydrateRoot = function(e, t, l) {
    if (!m(e)) throw Error(o(299));
    var n = !1, i = "", u = kd, f = Xd, d = $d, b = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (i = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (f = l.onCaughtError), l.onRecoverableError !== void 0 && (d = l.onRecoverableError), l.formState !== void 0 && (b = l.formState)), t = Nh(
      e,
      1,
      !0,
      t,
      l ?? null,
      n,
      i,
      b,
      u,
      f,
      d,
      Uh
    ), t.context = jh(null), l = t.current, n = Ht(), n = Os(n), i = Xl(n), i.callback = null, $l(l, i, n), l = n, t.current.lanes = l, Ua(t, l), al(t), e[Gn] = t.current, Sr(e), new Pu(t);
  }, Ei.version = "19.2.6", Ei;
}
var Vh;
function my() {
  if (Vh) return Xr.exports;
  Vh = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (s) {
        console.error(s);
      }
  }
  return a(), Xr.exports = dy(), Xr.exports;
}
var hy = my(), Zr = { exports: {} }, Kr = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qh;
function gy() {
  if (Qh) return Kr;
  Qh = 1;
  var a = hs();
  function s(A, j) {
    return A === j && (A !== 0 || 1 / A === 1 / j) || A !== A && j !== j;
  }
  var r = typeof Object.is == "function" ? Object.is : s, o = a.useState, m = a.useEffect, g = a.useLayoutEffect, h = a.useDebugValue;
  function y(A, j) {
    var C = j(), B = o({ inst: { value: C, getSnapshot: j } }), G = B[0].inst, K = B[1];
    return g(
      function() {
        G.value = C, G.getSnapshot = j, p(G) && K({ inst: G });
      },
      [A, C, j]
    ), m(
      function() {
        return p(G) && K({ inst: G }), A(function() {
          p(G) && K({ inst: G });
        });
      },
      [A]
    ), h(C), C;
  }
  function p(A) {
    var j = A.getSnapshot;
    A = A.value;
    try {
      var C = j();
      return !r(A, C);
    } catch {
      return !0;
    }
  }
  function v(A, j) {
    return j();
  }
  var _ = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? v : y;
  return Kr.useSyncExternalStore = a.useSyncExternalStore !== void 0 ? a.useSyncExternalStore : _, Kr;
}
var Zh;
function py() {
  return Zh || (Zh = 1, Zr.exports = gy()), Zr.exports;
}
var Kh = py();
const Dg = 0, zg = 1, Ug = 2, Fh = 3;
var Jh = Object.prototype.hasOwnProperty;
function no(a, s) {
  var r, o;
  if (a === s) return !0;
  if (a && s && (r = a.constructor) === s.constructor) {
    if (r === Date) return a.getTime() === s.getTime();
    if (r === RegExp) return a.toString() === s.toString();
    if (r === Array) {
      if ((o = a.length) === s.length)
        for (; o-- && no(a[o], s[o]); ) ;
      return o === -1;
    }
    if (!r || typeof a == "object") {
      o = 0;
      for (r in a)
        if (Jh.call(a, r) && ++o && !Jh.call(s, r) || !(r in s) || !no(a[r], s[r])) return !1;
      return Object.keys(s).length === o;
    }
  }
  return a !== a && s !== s;
}
const Ol = /* @__PURE__ */ new WeakMap(), Cl = () => {
}, ht = (
  /*#__NOINLINE__*/
  Cl()
), ao = Object, ve = (a) => a === ht, ul = (a) => typeof a == "function", dn = (a, s) => ({
  ...a,
  ...s
}), wg = (a) => ul(a.then), Fr = {}, ts = {}, No = "undefined", Hi = typeof window != No, io = typeof document != No, vy = Hi && "Deno" in window, yy = () => Hi && typeof window.requestAnimationFrame != No, Hg = (a, s) => {
  const r = Ol.get(a);
  return [
    // Getter
    () => !ve(s) && a.get(s) || Fr,
    // Setter
    (o) => {
      if (!ve(s)) {
        const m = a.get(s);
        s in ts || (ts[s] = m), r[5](s, dn(m, o), m || Fr);
      }
    },
    // Subscriber
    r[6],
    // Get server cache snapshot
    () => !ve(s) && s in ts ? ts[s] : !ve(s) && a.get(s) || Fr
  ];
};
let uo = !0;
const by = () => uo, [so, co] = Hi && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  Cl,
  Cl
], xy = () => {
  const a = io && document.visibilityState;
  return ve(a) || a !== "hidden";
}, Sy = (a) => (io && document.addEventListener("visibilitychange", a), so("focus", a), () => {
  io && document.removeEventListener("visibilitychange", a), co("focus", a);
}), _y = (a) => {
  const s = () => {
    uo = !0, a();
  }, r = () => {
    uo = !1;
  };
  return so("online", s), so("offline", r), () => {
    co("online", s), co("offline", r);
  };
}, Ny = {
  isOnline: by,
  isVisible: xy
}, jy = {
  initFocus: Sy,
  initReconnect: _y
}, Wh = !_o.useId, ja = !Hi || vy, Ey = (a) => yy() ? window.requestAnimationFrame(a) : setTimeout(a, 1), Jr = ja ? E.useEffect : E.useLayoutEffect, Wr = typeof navigator < "u" && navigator.connection, Ih = !ja && Wr && ([
  "slow-2g",
  "2g"
].includes(Wr.effectiveType) || Wr.saveData), ls = /* @__PURE__ */ new WeakMap(), Ty = (a) => ao.prototype.toString.call(a), Ir = (a, s) => a === `[object ${s}]`;
let Ry = 0;
const ro = (a) => {
  const s = typeof a, r = Ty(a), o = Ir(r, "Date"), m = Ir(r, "RegExp"), g = Ir(r, "Object");
  let h, y;
  if (ao(a) === a && !o && !m) {
    if (h = ls.get(a), h) return h;
    if (h = ++Ry + "~", ls.set(a, h), Array.isArray(a)) {
      for (h = "@", y = 0; y < a.length; y++)
        h += ro(a[y]) + ",";
      ls.set(a, h);
    }
    if (g) {
      h = "#";
      const p = ao.keys(a).sort();
      for (; !ve(y = p.pop()); )
        ve(a[y]) || (h += y + ":" + ro(a[y]) + ",");
      ls.set(a, h);
    }
  } else
    h = o ? a.toJSON() : s == "symbol" ? a.toString() : s == "string" ? JSON.stringify(a) : "" + a;
  return h;
}, jo = (a) => {
  if (ul(a))
    try {
      a = a();
    } catch {
      a = "";
    }
  const s = a;
  return a = typeof a == "string" ? a : (Array.isArray(a) ? a.length : a) ? ro(a) : "", [
    a,
    s
  ];
};
let My = 0;
const oo = () => ++My;
async function Bg(...a) {
  const [s, r, o, m] = a, g = dn({
    populateCache: !0,
    throwOnError: !0
  }, typeof m == "boolean" ? {
    revalidate: m
  } : m || {});
  let h = g.populateCache;
  const y = g.rollbackOnError;
  let p = g.optimisticData;
  const v = (j) => typeof y == "function" ? y(j) : y !== !1, _ = g.throwOnError;
  if (ul(r)) {
    const j = r, C = [], B = s.keys();
    for (const G of B)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(G) && j(s.get(G)._k) && C.push(G);
    return Promise.all(C.map(A));
  }
  return A(r);
  async function A(j) {
    const [C] = jo(j);
    if (!C) return;
    const [B, G] = Hg(s, C), [K, P, q, te] = Ol.get(s), X = () => {
      const Ge = K[C];
      return (ul(g.revalidate) ? g.revalidate(B().data, j) : g.revalidate !== !1) && (delete q[C], delete te[C], Ge && Ge[0]) ? Ge[0](Ug).then(() => B().data) : B().data;
    };
    if (a.length < 3)
      return X();
    let le = o, ae, V = !1;
    const I = oo();
    P[C] = [
      I,
      0
    ];
    const L = !ve(p), W = B(), Q = W.data, ce = W._c, nt = ve(ce) ? Q : ce;
    if (L && (p = ul(p) ? p(nt, Q) : p, G({
      data: p,
      _c: nt
    })), ul(le))
      try {
        le = le(nt);
      } catch (Ge) {
        ae = Ge, V = !0;
      }
    if (le && wg(le))
      if (le = await le.catch((Ge) => {
        ae = Ge, V = !0;
      }), I !== P[C][0]) {
        if (V) throw ae;
        return le;
      } else V && L && v(ae) && (h = !0, G({
        data: nt,
        _c: ht
      }));
    if (h && !V)
      if (ul(h)) {
        const Ge = h(le, nt);
        G({
          data: Ge,
          error: ht,
          _c: ht
        });
      } else
        G({
          data: le,
          error: ht,
          _c: ht
        });
    if (P[C][1] = oo(), Promise.resolve(X()).then(() => {
      G({
        _c: ht
      });
    }), V) {
      if (_) throw ae;
      return;
    }
    return le;
  }
}
const Ph = (a, s) => {
  for (const r in a)
    a[r][0] && a[r][0](s);
}, Ay = (a, s) => {
  if (!Ol.has(a)) {
    const r = dn(jy, s), o = /* @__PURE__ */ Object.create(null), m = Bg.bind(ht, a);
    let g = Cl;
    const h = /* @__PURE__ */ Object.create(null), y = (_, A) => {
      const j = h[_] || [];
      return h[_] = j, j.push(A), () => j.splice(j.indexOf(A), 1);
    }, p = (_, A, j) => {
      a.set(_, A);
      const C = h[_];
      if (C)
        for (const B of C)
          B(A, j);
    }, v = () => {
      if (!Ol.has(a) && (Ol.set(a, [
        o,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        m,
        p,
        y
      ]), !ja)) {
        const _ = r.initFocus(setTimeout.bind(ht, Ph.bind(ht, o, Dg))), A = r.initReconnect(setTimeout.bind(ht, Ph.bind(ht, o, zg)));
        g = () => {
          _ && _(), A && A(), Ol.delete(a);
        };
      }
    };
    return v(), [
      a,
      m,
      v,
      g
    ];
  }
  return [
    a,
    Ol.get(a)[4]
  ];
}, Oy = (a, s, r, o, m) => {
  const g = r.errorRetryCount, h = m.retryCount, y = ~~((Math.random() + 0.5) * (1 << (h < 8 ? h : 8))) * r.errorRetryInterval;
  !ve(g) && h > g || setTimeout(o, y, m);
}, Cy = no, [qg, Dy] = Ay(/* @__PURE__ */ new Map()), zy = dn(
  {
    // events
    onLoadingSlow: Cl,
    onSuccess: Cl,
    onError: Cl,
    onErrorRetry: Oy,
    onDiscarded: Cl,
    // switches
    revalidateOnFocus: !0,
    revalidateOnReconnect: !0,
    revalidateIfStale: !0,
    shouldRetryOnError: !0,
    // timeouts
    errorRetryInterval: Ih ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: Ih ? 5e3 : 3e3,
    // providers
    compare: Cy,
    isPaused: () => !1,
    cache: qg,
    mutate: Dy,
    fallback: {}
  },
  // use web preset by default
  Ny
), Uy = (a, s) => {
  const r = dn(a, s);
  if (s) {
    const { use: o, fallback: m } = a, { use: g, fallback: h } = s;
    o && g && (r.use = o.concat(g)), m && h && (r.fallback = dn(m, h));
  }
  return r;
}, wy = E.createContext({}), Hy = "$inf$", Lg = Hi && window.__SWR_DEVTOOLS_USE__, By = Lg ? window.__SWR_DEVTOOLS_USE__ : [], qy = () => {
  Lg && (window.__SWR_DEVTOOLS_REACT__ = _o);
}, Ly = (a) => ul(a[1]) ? [
  a[0],
  a[1],
  a[2] || {}
] : [
  a[0],
  null,
  (a[1] === null ? a[2] : a[1]) || {}
], Gy = () => {
  const a = E.useContext(wy);
  return E.useMemo(() => dn(zy, a), [
    a
  ]);
}, Yy = (a) => (s, r, o) => a(s, r && ((...g) => {
  const [h] = jo(s), [, , , y] = Ol.get(qg);
  if (h.startsWith(Hy))
    return r(...g);
  const p = y[h];
  return ve(p) ? r(...g) : (delete y[h], p);
}), o), ky = By.concat(Yy), Xy = (a) => function(...r) {
  const o = Gy(), [m, g, h] = Ly(r), y = Uy(o, h);
  let p = a;
  const { use: v } = y, _ = (v || []).concat(ky);
  for (let A = _.length; A--; )
    p = _[A](p);
  return p(m, g || y.fetcher || null, y);
}, $y = (a, s, r) => {
  const o = s[a] || (s[a] = []);
  return o.push(r), () => {
    const m = o.indexOf(r);
    m >= 0 && (o[m] = o[o.length - 1], o.pop());
  };
};
qy();
const Pr = _o.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
// and emitting an error.
// We assume that this is only for the `use(thenable)` case, not `use(context)`.
// https://github.com/facebook/react/blob/aed00dacfb79d17c53218404c52b1c7aa59c4a89/packages/react-server/src/ReactFizzThenable.js#L45
((a) => {
  switch (a.status) {
    case "pending":
      throw a;
    case "fulfilled":
      return a.value;
    case "rejected":
      throw a.reason;
    default:
      throw a.status = "pending", a.then((s) => {
        a.status = "fulfilled", a.value = s;
      }, (s) => {
        a.status = "rejected", a.reason = s;
      }), a;
  }
}), eo = {
  dedupe: !0
}, eg = Promise.resolve(ht), Vy = () => Cl, Qy = (a, s, r) => {
  const { cache: o, compare: m, suspense: g, fallbackData: h, revalidateOnMount: y, revalidateIfStale: p, refreshInterval: v, refreshWhenHidden: _, refreshWhenOffline: A, keepPreviousData: j, strictServerPrefetchWarning: C } = r, [B, G, K, P] = Ol.get(o), [q, te] = jo(a), X = E.useRef(!1), le = E.useRef(!1), ae = E.useRef(q), V = E.useRef(s), I = E.useRef(r), L = () => I.current, W = () => L().isVisible() && L().isOnline(), [Q, ce, nt, Ge] = Hg(o, q), Ze = E.useRef({}).current, D = ve(h) ? ve(r.fallback) ? ht : r.fallback[q] : h, k = (Me, Ye) => {
    for (const we in Ze) {
      const He = we;
      if (He === "data") {
        if (!m(Me[He], Ye[He]) && (!ve(Me[He]) || !m(re, Ye[He])))
          return !1;
      } else if (Ye[He] !== Me[He])
        return !1;
    }
    return !0;
  }, ee = !X.current, je = E.useMemo(() => {
    const Me = Q(), Ye = Ge(), we = (Fe) => {
      const Be = dn(Fe);
      return delete Be._k, (() => {
        if (!q || !s || L().isPaused()) return !1;
        if (ee && !ve(y)) return y;
        const Ul = ve(D) ? Be.data : D;
        return ve(Ul) || p;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...Be
      } : Be;
    }, He = we(Me), pt = Me === Ye ? He : we(Ye);
    let vt = He;
    return [
      () => {
        const Fe = we(Q());
        return k(Fe, vt) ? (vt.data = Fe.data, vt.isLoading = Fe.isLoading, vt.isValidating = Fe.isValidating, vt.error = Fe.error, vt) : (vt = Fe, Fe);
      },
      () => pt
    ];
  }, [
    o,
    q
  ]), be = Kh.useSyncExternalStore(E.useCallback(
    (Me) => nt(q, (Ye, we) => {
      k(we, Ye) || Me();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      o,
      q
    ]
  ), je[0], je[1]), S = B[q] && B[q].length > 0, w = be.data, Y = ve(w) ? D && wg(D) ? Pr(D) : D : w, $ = be.error, ie = E.useRef(Y), re = j ? ve(w) ? ve(ie.current) ? Y : ie.current : w : Y, de = q && ve(Y), Ke = E.useRef(null);
  !ja && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  Kh.useSyncExternalStore(Vy, () => (Ke.current = !1, Ke), () => (Ke.current = !0, Ke));
  const Xe = Ke.current;
  C && Xe && !g && de && console.warn(`Missing pre-initiated data for serialized key "${q}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const zl = !q || !s || L().isPaused() || S && !ve($) ? !1 : ee && !ve(y) ? y : g ? ve(Y) ? !1 : p : ve(Y) || p, mn = ee && zl, Oa = ve(be.isValidating) ? mn : be.isValidating, Bi = ve(be.isLoading) ? mn : be.isLoading, Rt = E.useCallback(
    async (Me) => {
      const Ye = V.current;
      if (!q || !Ye || le.current || L().isPaused())
        return !1;
      let we, He, pt = !0;
      const vt = Me || {}, Fe = !K[q] || !vt.dedupe, Be = () => Wh ? !le.current && q === ae.current && X.current : q === ae.current, hn = {
        isValidating: !1,
        isLoading: !1
      }, Ul = () => {
        ce(hn);
      }, Ca = () => {
        const yt = K[q];
        yt && yt[1] === He && delete K[q];
      }, gn = {
        isValidating: !0
      };
      ve(Q().data) && (gn.isLoading = !0);
      try {
        if (Fe && (ce(gn), r.loadingTimeout && ve(Q().data) && setTimeout(() => {
          pt && Be() && L().onLoadingSlow(q, r);
        }, r.loadingTimeout), K[q] = [
          Ye(te),
          oo()
        ]), [we, He] = K[q], we = await we, Fe && setTimeout(Ca, r.dedupingInterval), !K[q] || K[q][1] !== He)
          return Fe && Be() && L().onDiscarded(q), !1;
        hn.error = ht;
        const yt = G[q];
        if (!ve(yt) && // case 1
        (He <= yt[0] || // case 2
        He <= yt[1] || // case 3
        yt[1] === 0))
          return Ul(), Fe && Be() && L().onDiscarded(q), !1;
        const qt = Q().data;
        hn.data = m(qt, we) ? qt : we, Fe && Be() && L().onSuccess(we, q, r);
      } catch (yt) {
        Ca();
        const qt = L(), { shouldRetryOnError: Da } = qt;
        qt.isPaused() || (hn.error = yt, Fe && Be() && (qt.onError(yt, q, qt), (Da === !0 || ul(Da) && Da(yt)) && (!L().revalidateOnFocus || !L().revalidateOnReconnect || W()) && qt.onErrorRetry(yt, q, qt, (Ms) => {
          const rl = B[q];
          rl && rl[0] && rl[0](Fh, Ms);
        }, {
          retryCount: (vt.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return pt = !1, Ul(), !0;
    },
    // `setState` is immutable, and `eventsCallback`, `fnArg`, and
    // `keyValidating` are depending on `key`, so we can exclude them from
    // the deps array.
    //
    // FIXME:
    // `fn` and `config` might be changed during the lifecycle,
    // but they might be changed every render like this.
    // `useSWR('key', () => fetch('/api/'), { suspense: true })`
    // So we omit the values from the deps array
    // even though it might cause unexpected behaviors.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      q,
      o
    ]
  ), Ln = E.useCallback(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...Me) => Bg(o, ae.current, ...Me),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (Jr(() => {
    V.current = s, I.current = r, ve(w) || (ie.current = w);
  }), Jr(() => {
    if (!q) return;
    const Me = Rt.bind(ht, eo);
    let Ye = 0;
    L().revalidateOnFocus && (Ye = Date.now() + L().focusThrottleInterval);
    const He = $y(q, B, (pt, vt = {}) => {
      if (pt == Dg) {
        const Fe = Date.now();
        L().revalidateOnFocus && Fe > Ye && W() && (Ye = Fe + L().focusThrottleInterval, Me());
      } else if (pt == zg)
        L().revalidateOnReconnect && W() && Me();
      else {
        if (pt == Ug)
          return Rt();
        if (pt == Fh)
          return Rt(vt);
      }
    });
    return le.current = !1, ae.current = q, X.current = !0, ce({
      _k: te
    }), zl && (K[q] || (ve(Y) || ja ? Me() : Ey(Me))), () => {
      le.current = !0, He();
    };
  }, [
    q
  ]), Jr(() => {
    let Me;
    function Ye() {
      const He = ul(v) ? v(Q().data) : v;
      He && Me !== -1 && (Me = setTimeout(we, He));
    }
    function we() {
      !Q().error && (_ || L().isVisible()) && (A || L().isOnline()) ? Rt(eo).then(Ye) : Ye();
    }
    return Ye(), () => {
      Me && (clearTimeout(Me), Me = -1);
    };
  }, [
    v,
    _,
    A,
    q
  ]), E.useDebugValue(re), g) {
    if (!Wh && ja && de)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    de && (V.current = s, I.current = r, le.current = !1);
    const Me = P[q], Ye = !ve(Me) && de ? Ln(Me) : eg;
    if (Pr(Ye), !ve($) && de)
      throw $;
    const we = de ? Rt(eo) : eg;
    !ve(re) && de && (we.status = "fulfilled", we.value = !0), Pr(we);
  }
  return {
    mutate: Ln,
    get data() {
      return Ze.data = !0, re;
    },
    get error() {
      return Ze.error = !0, $;
    },
    get isValidating() {
      return Ze.isValidating = !0, Oa;
    },
    get isLoading() {
      return Ze.isLoading = !0, Bi;
    }
  };
}, Dl = Xy(Qy), gs = "/api/v1/extensions/nexus.video.ltx23", Ai = 8 * 1024 * 1024, ps = [
  "image/png",
  "image/jpeg",
  "image/webp"
], Zy = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", Ky = "/models", Fy = [
  {
    basename: "ltxv-13b-0.9.7-dev-Q5_K_S.gguf",
    label: "Default · balanced · fits 16 GB",
    fits_16gb: !0
  },
  {
    basename: "ltxv-13b-0.9.7-dev-Q4_K_M.gguf",
    label: "Light fallback · fits 16 GB",
    fits_16gb: !0
  },
  {
    basename: "ltxv-13b-0.9.7-dev-Q6_K.gguf",
    label: "High fidelity · unconditioned-only @16 GB",
    fits_16gb: !1
  },
  {
    basename: "ltxv-13b-0.9.7-dev-Q8_0.gguf",
    label: "Max quality · needs >16 GB",
    fits_16gb: !1
  }
];
async function il(a, s) {
  const r = await fetch(`${gs}${a}`, {
    headers: { "Content-Type": "application/json", ...s?.headers ?? {} },
    ...s
  });
  if (!r.ok) {
    const m = await r.text();
    throw new Error(`${r.status} ${r.statusText}: ${m}`);
  }
  const o = await r.text();
  if (!(r.status === 204 || o.trim() === ""))
    try {
      return JSON.parse(o);
    } catch {
      return;
    }
}
const dt = {
  health: () => il("/health"),
  listProfiles: () => il("/runtime-profiles"),
  listModels: async () => {
    const { installs: a } = await Wy(
      `/host-models?repo=${encodeURIComponent(Zy)}`
    );
    return a.length > 0 ? [...Fy] : [];
  },
  plan: (a) => il("/recipe/plan", {
    method: "POST",
    body: JSON.stringify(a)
  }),
  createRender: (a) => il(
    "/renders",
    { method: "POST", body: JSON.stringify(a) }
  ),
  getRender: (a) => il(`/renders/${a}`),
  listRenders: (a, s) => il(
    `/renders?limit=${a}${s ? `&before=${encodeURIComponent(s)}` : ""}`
  ),
  cancel: (a) => il(`/renders/${a}/cancel`, { method: "POST" }),
  retrySegment: (a, s) => il(`/renders/${a}/retry-segment`, {
    method: "POST",
    body: JSON.stringify({ segment_index: s })
  }),
  uploadInputImage: async (a) => {
    const s = new FormData();
    s.append("image", a, a.name);
    const r = await fetch(`${gs}/input-images`, {
      method: "POST",
      body: s
    });
    if (!r.ok) {
      const o = await r.text();
      throw new Error(`${r.status} ${r.statusText}: ${o}`);
    }
    return await r.json();
  }
};
function Gg(a) {
  return `${gs}/artifacts/${a}`;
}
function Yg(a) {
  return `${gs}/input-images/${encodeURIComponent(a)}`;
}
const Jy = "/api/v1";
async function Wy(a, s) {
  const r = await fetch(`${Jy}${a}`, {
    headers: { "Content-Type": "application/json" },
    ...s
  });
  if (!r.ok) {
    const m = await r.text();
    throw new Error(`${r.status}: ${m}`);
  }
  return (await r.json()).data;
}
const ss = {
  status: (a) => il(`/profiles/${a}/install`),
  start: (a) => il(`/profiles/${a}/install`, {
    method: "POST"
  })
};
var Iy = "_1vmg9ib0", Oi = "_1vmg9ib1", cs = "_1vmg9ib2", Py = "_1vmg9ib3", xe = "_1vmg9ib4", Se = "_1vmg9ib5", Ue = "_1vmg9ib6", kg = "_1vmg9ib7 _1vmg9ib6", tg = "_1vmg9ib8 _1vmg9ib6", Ci = "_1vmg9ib9", Xg = "_1vmg9iba", $g = "_1vmg9ibb _1vmg9iba", e1 = "_1vmg9ibc _1vmg9iba", is = "_1vmg9ibd _1vmg9iba", vs = "_1vmg9ibe", sn = "_1vmg9ibf", cn = "_1vmg9ibg", Un = "_1vmg9ibh", t1 = "_1vmg9ibj _1vmg9ibi", l1 = "_1vmg9ibk _1vmg9ibi", n1 = "_1vmg9ibl _1vmg9ibi", a1 = "_1vmg9ibm _1vmg9ibi", Di = "_1vmg9ibn", zi = "_1vmg9ibo", i1 = "_1vmg9ibp", u1 = "_1vmg9ibq", lg = "_1vmg9ibs _1vmg9ibr", s1 = "_1vmg9ibt _1vmg9ibr", c1 = "_1vmg9ibu _1vmg9ibr", r1 = "_1vmg9ibv _1vmg9ibr", o1 = "_1vmg9ibw", f1 = "_1vmg9ibx", d1 = "_1vmg9iby", m1 = "_1vmg9ibz", h1 = "_1vmg9ib10 _1vmg9iba", ue = "_1vmg9ib11", g1 = "_1vmg9ib12", p1 = "_1vmg9ib13", ys = "_1vmg9ib14", bs = "_1vmg9ib15", ng = "_1vmg9ib16", v1 = "_1vmg9ib17", y1 = "_1vmg9ib18", b1 = "_1vmg9ib19", x1 = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", S1 = "_1vmg9ib1b";
function rs(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${(a / 1024).toFixed(1)} KB` : `${(a / (1024 * 1024)).toFixed(2)} MB`;
}
function _1(a) {
  return ps.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > Ai ? `Image is ${rs(a.size)} — limit is ${rs(
    Ai
  )}.` : null : `Unsupported type ${a.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function N1({
  artifactId: a,
  onChange: s
}) {
  const r = E.useId(), o = E.useRef(null), [m, g] = E.useState(null), [h, y] = E.useState(!1), [p, v] = E.useState(null), [_, A] = E.useState(!1);
  E.useEffect(() => {
    a === void 0 && m !== null && (URL.revokeObjectURL(m.url), g(null), v(null));
  }, [a, m]), E.useEffect(
    () => () => {
      m !== null && URL.revokeObjectURL(m.url);
    },
    [m]
  );
  const j = E.useCallback(
    async (X) => {
      const le = _1(X);
      if (le !== null) {
        v(le);
        return;
      }
      const ae = URL.createObjectURL(X), V = m;
      g({
        url: ae,
        fileName: X.name,
        byteLength: X.size,
        mime: X.type
      }), y(!0), v(null);
      let I;
      try {
        I = await dt.uploadInputImage(X);
      } catch (L) {
        URL.revokeObjectURL(ae), g(V), v(L instanceof Error ? L.message : String(L)), y(!1);
        return;
      }
      V !== null && URL.revokeObjectURL(V.url), s(I.artifact_id), y(!1);
    },
    [s, m]
  ), C = E.useCallback(
    (X) => {
      const le = X.target.files?.[0];
      X.target.value = "", le !== void 0 && j(le);
    },
    [j]
  ), B = E.useCallback(
    (X) => {
      X.preventDefault(), X.stopPropagation(), A(!1);
      const le = X.dataTransfer.files?.[0];
      le !== void 0 && j(le);
    },
    [j]
  ), G = E.useCallback((X) => {
    X.preventDefault(), X.stopPropagation(), A(!0);
  }, []), K = E.useCallback((X) => {
    X.preventDefault(), X.stopPropagation(), A(!1);
  }, []), P = E.useCallback(
    (X) => {
      (X.key === " " || X.key === "Enter") && (X.preventDefault(), o.current?.click());
    },
    []
  );
  E.useEffect(() => {
    const X = (le) => {
      if (h) return;
      const ae = le.clipboardData?.items;
      if (ae) {
        for (const V of ae)
          if (V.kind === "file" && V.type.startsWith("image/")) {
            const I = V.getAsFile();
            if (I !== null) {
              le.preventDefault(), j(I);
              return;
            }
          }
      }
    };
    return window.addEventListener("paste", X), () => window.removeEventListener("paste", X);
  }, [j, h]);
  const q = E.useCallback(() => {
    m !== null && URL.revokeObjectURL(m.url), g(null), v(null), s(void 0);
  }, [s, m]);
  if (m !== null && a !== void 0 && !h)
    return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: r, children: "Reference image" }),
      /* @__PURE__ */ c.jsxs("div", { className: y1, children: [
        /* @__PURE__ */ c.jsx(
          "img",
          {
            className: b1,
            src: m.url,
            alt: "Reference frame to condition the first segment of the render."
          }
        ),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("div", { style: { color: "inherit", fontSize: 13 }, children: m.fileName }),
          /* @__PURE__ */ c.jsxs("div", { className: ue, children: [
            m.mime,
            " · ",
            rs(m.byteLength)
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: ue, style: { marginTop: 2 }, children: [
            "artifact: ",
            a
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: x1,
            onClick: q,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const te = _ ? `${ng} ${v1}` : ng;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: r, children: "Reference image (optional)" }),
    /* @__PURE__ */ c.jsxs(
      "label",
      {
        className: te,
        htmlFor: r,
        onDrop: B,
        onDragOver: G,
        onDragLeave: K,
        onKeyDown: P,
        tabIndex: 0,
        role: "button",
        "aria-label": "Upload reference image (drag, paste, or click)",
        "aria-busy": h,
        children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              ref: o,
              id: r,
              type: "file",
              accept: ps.join(","),
              style: { display: "none" },
              onChange: C,
              disabled: h
            }
          ),
          /* @__PURE__ */ c.jsx("strong", { style: { color: "inherit" }, children: h ? "Uploading…" : _ ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
            "PNG · JPEG · WEBP, up to ",
            rs(Ai),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    p !== null ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", children: p }) : null
  ] });
}
const xs = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], j1 = ["standard", "draft"], E1 = 1536 * 896, ag = "16:9", Ui = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } }
}, T1 = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9
}, R1 = 0.01;
function fo(a) {
  if (!a) return null;
  const { width: s, height: r } = a;
  return Number.isFinite(s) && Number.isFinite(r) && s > 0 && r > 0 ? s / r : null;
}
function Eo(a) {
  const s = fo(a);
  if (s === null) return ag;
  const r = (o) => Math.abs(Math.log(s / T1[o]));
  return xs.reduce((o, m) => r(m) < r(o) ? m : o, ag);
}
function Vg(a, s, r) {
  const o = a === "auto", m = o ? Eo(r) : a;
  return { aspect: m, tier: s, auto: o, ...Ui[m][s] };
}
function M1(a, s) {
  const r = fo(s), o = fo(a);
  if (r === null || o === null) return { axis: null, percent: 0 };
  const m = r > o ? 1 - o / r : 1 - r / o;
  return m < R1 ? { axis: null, percent: 0 } : { axis: r > o ? "sides" : "top-bottom", percent: Math.round(m * 100) };
}
const Ta = 5, mo = 121, fn = 24, ig = [5, 10, 20, 30, 60], os = 5, To = 300, ug = { low: 1.7, high: 2.5 }, ns = { low: 0.15, high: 0.65 }, A1 = { low: 1.17, high: 1.68 }, sg = { low: 0.14, high: 0.2 }, cg = { low: 3.6, high: 4.3 }, O1 = 1.1, rg = { low: 0.25, high: 0.5 }, C1 = "2160p";
function Ss(a) {
  const s = Number.isFinite(a) ? a : os;
  return Math.min(To, Math.max(os, s));
}
function _s(a) {
  const s = Math.ceil(Ss(a) / Ta), r = s * mo;
  return { segmentCount: s, totalFrames: r, actualSeconds: r / fn };
}
function Ro(a) {
  return !a || !(a.width > 0) || !(a.height > 0) ? 1 : a.width * a.height / E1;
}
function Qg(a) {
  return {
    low: ns.low + (ug.low - ns.low) * a,
    high: ns.high + (ug.high - ns.high) * a
  };
}
function ho(a, s) {
  const r = a.outputFps ?? 2 * fn, o = a.rife ? Math.max(0, r / fn - 1) : 0, m = a.rife ? r / fn : 1, g = a.upscaleTarget === C1 ? O1 : 1, h = a.upscale ? m * g : 0;
  return {
    low: (sg.low * o + cg.low * h) * s,
    high: (sg.high * o + cg.high * h) * s
  };
}
function Zg(a, s, r) {
  const o = r === "extend" ? Math.max(0, s - 1) : 0;
  return { low: a.low * rg.low * o, high: a.high * rg.high * o };
}
function og(a, s) {
  return { low: a.low + s.low, high: a.high + s.high };
}
function Ri(a, s, r = { low: 0, high: 0 }) {
  const o = s > 0 ? r : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(a.low * s + o.low + 1e-9)),
    high: Math.max(0, Math.ceil(a.high * s + o.high - 1e-9))
  };
}
function Kg(a, s) {
  const r = Math.max(0, a), o = Ro(s.frame), m = Qg(o), g = ho(s, o), h = og(A1, Zg(m, r, s.joinMode));
  return {
    segments: Ri(m, r, h),
    finishing: Ri(g, r),
    total: Ri(og(m, g), r, h)
  };
}
function D1(a, s) {
  const r = Math.max(0, a);
  return Ri(Zg(Qg(Ro(s)), r, "extend"), 1);
}
function fg(a, s, r = {}) {
  const o = Math.max(0, a), m = Ro(r.frame), g = { ...r, rife: r.rife ?? !1, upscale: r.upscale ?? !1 }, h = ho({ ...g, [s]: !0 }, m), y = ho({ ...g, [s]: !1 }, m);
  return Ri({ low: h.low - y.low, high: h.high - y.high }, o);
}
const z1 = ["extend", "handoff"], U1 = "extend", Fg = "handoff", Jg = 9, Wg = 97, go = 8, Ig = 73;
function Pg(a, s = Ig) {
  if (typeof a != "number" || !Number.isFinite(a)) return s;
  const r = Math.min(Wg, Math.max(Jg, a));
  return Math.round((r - 1) / go) * go + 1;
}
function ep(a, s) {
  if (a === "handoff") return "starting from the previous segment's last frame";
  const r = s / fn;
  return `continuing from the last ~${r >= 1 ? String(Math.round(r)) : r.toFixed(1)} s of the previous segment`;
}
function tp(a) {
  return a.joinMode === "extend" ? "cut" : a.seamMode;
}
const w1 = 24, H1 = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, B1 = 0.1, q1 = Ui["16:9"].standard;
function L1(a) {
  return Math.floor(a / 2 + 0.5) * 2;
}
function Mo(a, s) {
  const r = H1[s], o = a.width >= a.height, [m, g] = o ? [a.height, a.width] : [a.width, a.height];
  if (m >= r) return { width: a.width, height: a.height };
  const h = L1(r * g / m);
  return o ? { width: h, height: r } : { width: r, height: h };
}
function po(a, s) {
  const r = Mo(a, s);
  return r.width !== a.width || r.height !== a.height;
}
function Ao(a, s = q1) {
  const { width: r, height: o } = a.upscale ? Mo(s, a.upscaleTarget) : s, m = a.rife ? a.outputFps : w1;
  return { width: r, height: o, fps: m, label: `${r}x${o} @ ${m} fps` };
}
function G1(a, s) {
  if (s <= 0) return 0;
  const r = a.width * a.height * a.fps * B1 * s;
  return Math.round(r / 8 / 1e6 * 10) / 10;
}
const wi = "ltx25-i2v-official", Pt = {
  keyframeStrength: 1,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1
}, Bt = {
  imageArtifactId: null,
  prompt: "",
  negativePrompt: "",
  durationSeconds: 10,
  aspect: "auto",
  tier: "standard",
  seed: 42,
  seedMode: "keep",
  overrides: [],
  rife: !1,
  outputFps: 48,
  upscale: !1,
  upscaleTarget: "1080p",
  seamMode: "cut",
  joinMode: U1,
  extendContextFrames: Ig,
  colorLock: !1,
  presetId: wi,
  knobs: Pt
}, Ns = 2 ** 31 - 1, Y1 = ["keep", "new"];
function lp(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 && a <= Ns;
}
function np(a = Math.random) {
  const s = a(), r = Number.isFinite(s) ? Math.min(Math.max(s, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(r * (Ns + 1));
}
function k1(a) {
  const s = a.trim();
  if (!/^\d+$/.test(s)) return null;
  const r = Number(s);
  return lp(r) ? r : null;
}
function X1(a, s = Math.random) {
  return a.seedMode === "new" ? np(s) : lp(a.seed) ? a.seed : 0;
}
const dg = ["euler", "euler_ancestral"], $1 = ["1080p", "1440p", "2160p"], V1 = ["cut", "rife_bridge"], Q1 = [48, 60], Z1 = ["auto", ...xs];
function ap(a, s, r, o = !1) {
  return typeof a == "number" && Number.isFinite(a) && a >= s && a <= r && (!o || Number.isInteger(a));
}
function Ml(a, s, r) {
  return s.includes(a) ? a : r;
}
function Al(a, s, r, o, m = !1) {
  return ap(a, s, r, m) ? a : o;
}
function ip(a) {
  return Array.isArray(a) ? a.flatMap((s) => {
    const r = s;
    return typeof r == "object" && r !== null && ap(r.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof r.action == "string" ? [{ index: r.index, action: r.action }] : [];
  }) : [];
}
function up(a) {
  const s = Bt.knobs;
  return {
    keyframeStrength: Al(a.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: Al(a.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: Al(a.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    sampler: Ml(a.sampler, dg, s.sampler),
    stage2Sampler: Ml(a.stage2Sampler, dg, s.stage2Sampler),
    eta: Al(a.eta, 0, 2, s.eta),
    sNoise: Al(a.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: Al(a.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Al(a.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function sp(a) {
  const s = Bt, r = (g, h) => typeof g == "string" ? g : h, o = (g, h) => typeof g == "boolean" ? g : h, m = typeof a.knobs == "object" && a.knobs !== null ? a.knobs : {};
  return {
    imageArtifactId: typeof a.imageArtifactId == "string" ? a.imageArtifactId : null,
    prompt: r(a.prompt, s.prompt),
    negativePrompt: r(a.negativePrompt, s.negativePrompt),
    durationSeconds: Al(a.durationSeconds, os, To, s.durationSeconds),
    aspect: Ml(a.aspect, Z1, s.aspect),
    tier: Ml(a.tier, j1, s.tier),
    seed: Al(a.seed, 0, Ns, s.seed, !0),
    seedMode: Ml(a.seedMode, Y1, s.seedMode),
    overrides: ip(a.overrides),
    rife: o(a.rife, s.rife),
    outputFps: Ml(a.outputFps, Q1, s.outputFps),
    upscale: o(a.upscale, s.upscale),
    upscaleTarget: Ml(a.upscaleTarget, $1, s.upscaleTarget),
    seamMode: Ml(a.seamMode, V1, s.seamMode),
    joinMode: Ml(a.joinMode, z1, s.joinMode),
    extendContextFrames: Pg(a.extendContextFrames, s.extendContextFrames),
    colorLock: o(a.colorLock, s.colorLock),
    presetId: r(a.presetId, s.presetId),
    knobs: up(m)
  };
}
function wn(a, s, r, o, m = !1) {
  if (typeof a != "number" || !Number.isFinite(a)) return o;
  const g = Math.min(r, Math.max(s, a));
  return m ? Math.round(g) : g;
}
function K1(a) {
  const s = up(a);
  return {
    ...s,
    keyframeStrength: wn(a.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: wn(a.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: wn(a.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    eta: wn(a.eta, 0, 2, s.eta),
    sNoise: wn(a.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: wn(a.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: wn(a.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function F1(a, s) {
  const r = /* @__PURE__ */ new Map();
  for (const o of a) {
    const m = o.action.trim();
    o.index >= 0 && o.index < s && m && r.set(o.index, m);
  }
  return r.size === 0 ? [] : Array.from({ length: s }, (o, m) => ({
    prompt: r.get(m) ?? "",
    duration_seconds: Ta
  }));
}
const J1 = "rtx50-ltx25-nvfp4";
function Oo(a) {
  return typeof a == "string" && a.includes("ltx25");
}
function W1(a) {
  const s = K1(a.knobs);
  return {
    keyframe_strength: s.keyframeStrength,
    reference_strength: s.referenceStrength,
    still_span_frames: s.stillSpanFrames,
    sampler: s.sampler,
    stage2_sampler: s.stage2Sampler,
    eta: s.eta,
    s_noise: s.sNoise,
    keep_resident_blocks: s.keepResidentBlocks,
    keep_resident_blocks_stage2: s.keepResidentBlocksStage2,
    output_fps: Ao(a).fps,
    upscale_engine: a.upscale ? "realesrgan" : "off",
    upscale_target: a.upscaleTarget,
    seam_mode: tp(a),
    join_mode: a.joinMode,
    extend_context_frames: Pg(a.extendContextFrames),
    color_lock: a.colorLock
  };
}
function I1(a, s) {
  const { width: r, height: o } = Vg(a.aspect, a.tier, s), { segmentCount: m } = _s(a.durationSeconds), g = F1(ip(a.overrides), m), h = {
    prompt: a.prompt,
    duration_seconds: Ss(a.durationSeconds),
    runtime_profile: J1,
    quality_preset: "high",
    width: r,
    height: o,
    seed: Number.isInteger(a.seed) && a.seed >= 0 ? a.seed : 0,
    advanced: W1(a)
  };
  return g.length > 0 && (h.scenes = g), a.imageArtifactId && (h.input_image_artifact_id = a.imageArtifactId), h;
}
const Co = "ltx25.studio.v1";
function P1(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function eb(a) {
  return sp(a);
}
function cp() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function tb(a = cp()) {
  try {
    const s = a?.getItem(Co);
    if (!s) return Bt;
    const r = JSON.parse(s);
    return P1(r) ? eb(r) : Bt;
  } catch {
    return Bt;
  }
}
function lb(a, s = cp()) {
  try {
    s?.setItem(Co, JSON.stringify(a));
  } catch {
    return;
  }
}
function nb(a) {
  for (const m of xs)
    for (const g of ["standard", "draft"]) {
      const h = Ui[m][g];
      if (h.width === a.width && h.height === a.height) return { aspect: m, tier: g };
    }
  const s = Eo(a), r = a.width * a.height, o = (m) => {
    const g = Ui[s][m];
    return Math.abs(g.width * g.height - r);
  };
  return { aspect: s, tier: o("draft") < o("standard") ? "draft" : "standard" };
}
function ab(a) {
  return (a.scenes ?? []).flatMap((s, r) => {
    const o = typeof s?.prompt == "string" ? s.prompt.trim() : "";
    return o ? [{ index: r, action: o }] : [];
  });
}
function ib(a, s) {
  const { width: r, height: o } = a;
  return typeof r != "number" || typeof o != "number" || !(r > 0) || !(o > 0) ? { aspect: s.aspect, tier: s.tier } : nb({ width: r, height: o });
}
function ub(a, s) {
  const r = a.advanced ?? {}, o = typeof r.output_fps == "number" ? r.output_fps : fn, m = o > fn;
  return sp({
    ...s,
    imageArtifactId: a.input_image_artifact_id ?? null,
    prompt: a.prompt,
    durationSeconds: Ss(a.duration_seconds),
    ...ib(a, s),
    seed: a.seed ?? s.seed,
    seedMode: "keep",
    overrides: ab(a),
    rife: m,
    outputFps: m ? o : s.outputFps,
    upscale: r.upscale_engine === "realesrgan",
    upscaleTarget: r.upscale_target ?? s.upscaleTarget,
    seamMode: r.seam_mode ?? s.seamMode,
    joinMode: r.join_mode ?? Fg,
    extendContextFrames: r.extend_context_frames ?? s.extendContextFrames,
    colorLock: r.color_lock ?? s.colorLock,
    knobs: {
      keyframeStrength: r.keyframe_strength,
      referenceStrength: r.reference_strength,
      stillSpanFrames: r.still_span_frames,
      sampler: r.sampler,
      stage2Sampler: r.stage2_sampler,
      eta: r.eta,
      sNoise: r.s_noise,
      keepResidentBlocks: r.keep_resident_blocks,
      keepResidentBlocksStage2: r.keep_resident_blocks_stage2
    }
  });
}
var rp = "_18tn8m30", sb = "_18tn8m31", cb = "_18tn8m32", rb = "_18tn8m33", ob = "_18tn8m34", fb = "_18tn8m35", db = "_18tn8m36", mb = "_18tn8m37", op = "_18tn8m38", qn = "_18tn8m39", sl = "_18tn8m3a", Ft = "_18tn8m3b", Ie = "_18tn8m3c", on = "_18tn8m3d", hb = "_18tn8m3e", fp = "_18tn8m3f", gb = "_18tn8m3g _18tn8m3f", dp = "_18tn8m3h _18tn8m3f", $e = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, pb = "_18tn8m3p", vb = "_18tn8m3q", fs = "_18tn8m3r", Ma = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, yb = "_18tn8m3y", bb = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, mp = "_18tn8m312", Ra = "_18tn8m313", xb = "mdhfsr0", Sb = "mdhfsr1", _b = "mdhfsr2", Nb = "mdhfsr3", mg = "mdhfsr7", jb = "mdhfsr8", Eb = "mdhfsr9", Tb = "mdhfsra", Rb = "mdhfsrb", Mb = "mdhfsrc", Ab = "mdhfsrd", Ob = "mdhfsre", Cb = "mdhfsrf", Db = "mdhfsrg";
function rn({
  label: a,
  hint: s,
  value: r,
  min: o,
  max: m,
  step: g,
  profileValue: h,
  format: y = (v) => String(v),
  onChange: p
}) {
  const v = E.useId(), _ = E.useId(), A = r !== h, j = `${(r - o) / (m - o) * 100}%`;
  return /* @__PURE__ */ c.jsxs("div", { className: Eb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Tb, children: [
      /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: v, children: a }),
      /* @__PURE__ */ c.jsx("output", { htmlFor: v, className: `${Ie} ${A ? Mb : Rb}`, children: y(r) })
    ] }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: v,
        className: Cb,
        style: { "--fill": j },
        type: "range",
        min: o,
        max: m,
        step: g,
        value: r,
        "aria-valuetext": y(r),
        "aria-describedby": _,
        onChange: (C) => p(Number(C.target.value))
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: Ob, id: _, children: s }),
    /* @__PURE__ */ c.jsxs("span", { className: `${Ie} ${Ab}`, children: [
      "recommended ",
      y(h)
    ] })
  ] });
}
var zb = "_1qvk5k60", Ub = "_1qvk5k61", wb = "_1qvk5k62", Hb = "_1qvk5k63", Bb = "_1qvk5k64", qb = "_1qvk5k65";
function De({ name: a }) {
  return /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${sb}`, "aria-hidden": "true", children: a });
}
function js({ index: a, title: s, aside: r, children: o }) {
  const m = E.useId();
  return /* @__PURE__ */ c.jsxs("section", { className: fb, "aria-labelledby": m, children: [
    /* @__PURE__ */ c.jsxs("header", { className: db, children: [
      /* @__PURE__ */ c.jsxs("h2", { className: mb, id: m, children: [
        /* @__PURE__ */ c.jsx("span", { className: op, "aria-hidden": "true", children: a }),
        s
      ] }),
      r
    ] }),
    o
  ] });
}
function cl({
  label: a,
  options: s,
  value: r,
  onChange: o,
  disabled: m = !1
}) {
  const g = (y, p, v) => {
    const _ = (y + p + s.length) % s.length, A = s[_];
    A !== void 0 && (o(A.value), v?.children[_]?.focus());
  }, h = Math.max(
    0,
    s.findIndex((y) => y.value === r)
  );
  return /* @__PURE__ */ c.jsx("div", { className: pb, role: "radiogroup", "aria-label": a, "aria-disabled": m, children: s.map((y, p) => /* @__PURE__ */ c.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": y.value === r,
      tabIndex: p === h ? 0 : -1,
      className: vb,
      disabled: m,
      onClick: () => o(y.value),
      onKeyDown: (v) => {
        v.key === "ArrowRight" || v.key === "ArrowDown" ? (v.preventDefault(), g(p, 1, v.currentTarget.parentElement)) : (v.key === "ArrowLeft" || v.key === "ArrowUp") && (v.preventDefault(), g(p, -1, v.currentTarget.parentElement));
      },
      children: y.label
    },
    String(y.value)
  )) });
}
function vo({ label: a, description: s, checked: r, onChange: o }) {
  const m = E.useId();
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": r,
      "aria-describedby": s ? m : void 0,
      className: zb,
      onClick: () => o(!r),
      children: [
        /* @__PURE__ */ c.jsx("span", { className: Ub, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: wb }) }),
        /* @__PURE__ */ c.jsxs("span", { className: Hb, children: [
          /* @__PURE__ */ c.jsx("span", { className: Bb, children: a }),
          s ? /* @__PURE__ */ c.jsx("span", { className: qb, id: m, children: s }) : null
        ] })
      ]
    }
  );
}
const Lb = { warn: "warning", error: "error", info: "info" };
function Bn({ tone: a, icon: s, children: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: `${yb} ${bb[a]}`, role: a === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ c.jsx(De, { name: s ?? Lb[a] }),
    /* @__PURE__ */ c.jsx("div", { children: r })
  ] });
}
const hg = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], Gb = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], Yb = {
  presetId: wi,
  negativePrompt: Bt.negativePrompt,
  seamMode: Bt.seamMode,
  colorLock: Bt.colorLock,
  extendContextFrames: Bt.extendContextFrames,
  knobs: Pt
}, as = (a) => a.toFixed(2), gg = (a) => a < 0 ? "all" : String(a);
function kb(a) {
  const s = Object.keys(Pt);
  return a.presetId === wi && a.seamMode === Bt.seamMode && a.colorLock === Bt.colorLock && a.extendContextFrames === Bt.extendContextFrames && s.every((r) => a.knobs[r] === Pt[r]);
}
function Xb({ value: a, onChange: s }) {
  const r = E.useId(), o = E.useId(), m = E.useId(), [g, h] = E.useState(!1), y = kb(a), p = a.joinMode === "extend", v = (_, A) => s({ knobs: { ...a.knobs, [_]: A } });
  return /* @__PURE__ */ c.jsxs("section", { className: xb, "aria-labelledby": `${r}-h`, children: [
    /* @__PURE__ */ c.jsx("h2", { className: mp, id: `${r}-h`, children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: Sb, "aria-expanded": g, "aria-controls": r, onClick: () => h((_) => !_), children: [
      /* @__PURE__ */ c.jsx("span", { className: op, "aria-hidden": "true", children: "05" }),
      /* @__PURE__ */ c.jsx("span", { className: _b, children: "Advanced" }),
      /* @__PURE__ */ c.jsxs("span", { className: fs, title: `Preset ${wi} (profile D)`, children: [
        /* @__PURE__ */ c.jsx("span", { className: Ma[y ? "ok" : "idle"], "aria-hidden": "true" }),
        y ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ c.jsx(De, { name: g ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ c.jsxs("div", { id: r, className: Nb, hidden: !g, children: [
      /* @__PURE__ */ c.jsxs("p", { className: Ft, children: [
        "The recommended recipe (profile D, preset ",
        /* @__PURE__ */ c.jsx("span", { className: Ie, children: wi }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: on, children: [
        /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: o, children: "Negative prompt" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: o,
            className: fp,
            value: "",
            disabled: !0,
            placeholder: "Off for this recipe",
            "aria-describedby": m,
            readOnly: !0
          }
        ),
        /* @__PURE__ */ c.jsx("p", { className: Ft, id: m, children: "Not used: the recipe renders at guidance 1.0, where a negative prompt has no effect." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: mg, children: [
        /* @__PURE__ */ c.jsxs("div", { className: on, children: [
          /* @__PURE__ */ c.jsx("span", { className: sl, children: "Segment seam" }),
          /* @__PURE__ */ c.jsx(
            cl,
            {
              label: "Segment seam",
              options: Gb,
              value: tp(a),
              disabled: p,
              onChange: (_) => s({ seamMode: _ })
            }
          ),
          p ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: "Extend joins always cut: the next segment already continues the motion. RIFE bridge applies to Last frame joins." }) : null
        ] }),
        /* @__PURE__ */ c.jsx(
          vo,
          {
            label: "Color lock",
            description: "Match each segment's color to the first frame.",
            checked: a.colorLock,
            onChange: (_) => s({ colorLock: _ })
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: mg, children: [
        /* @__PURE__ */ c.jsxs("div", { className: on, children: [
          /* @__PURE__ */ c.jsx("span", { className: sl, children: "Stage 1 sampler" }),
          /* @__PURE__ */ c.jsx(cl, { label: "Stage 1 sampler", options: hg, value: a.knobs.sampler, onChange: (_) => v("sampler", _) })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: on, children: [
          /* @__PURE__ */ c.jsx("span", { className: sl, children: "Stage 2 sampler" }),
          /* @__PURE__ */ c.jsx(cl, { label: "Stage 2 sampler", options: hg, value: a.knobs.stage2Sampler, onChange: (_) => v("stage2Sampler", _) })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: jb, children: [
        p ? /* @__PURE__ */ c.jsx(rn, { label: "Extend context frames", hint: "Frames of the previous segment each join continues from. More context = steadier look, slower.", value: a.extendContextFrames, min: Jg, max: Wg, step: go, profileValue: Bt.extendContextFrames, onChange: (_) => s({ extendContextFrames: _ }) }) : null,
        /* @__PURE__ */ c.jsx(rn, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: a.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: Pt.keyframeStrength, format: as, onChange: (_) => v("keyframeStrength", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Reference strength", hint: "Extra pull toward the seed image across the clip. Higher = steadier look, less motion.", value: a.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: Pt.referenceStrength, format: as, onChange: (_) => v("referenceStrength", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: a.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: Pt.stillSpanFrames, onChange: (_) => v("stillSpanFrames", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: a.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: Pt.eta, format: as, onChange: (_) => v("eta", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: a.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: Pt.sNoise, format: as, onChange: (_) => v("sNoise", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: a.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: Pt.keepResidentBlocks, format: gg, onChange: (_) => v("keepResidentBlocks", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: a.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: Pt.keepResidentBlocksStage2, format: gg, onChange: (_) => v("keepResidentBlocksStage2", _) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: Db, children: [
        /* @__PURE__ */ c.jsx("p", { className: Ft, children: "Reset restores every setting in this panel. Seed lives under Length and seed." }),
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.ghost, "aria-disabled": y, onClick: y ? void 0 : () => s(Yb), children: [
          /* @__PURE__ */ c.jsx(De, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const pg = 5, hp = 6e4, $b = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function el(a) {
  const s = Math.max(1, Math.round(a));
  if (s < 60) return `${s} min`;
  const r = Math.round(s / pg) * pg, o = Math.floor(r / 60), m = r % 60;
  return m === 0 ? `${o} h` : `${o} h ${m} min`;
}
function Ea(a) {
  return (a.low + a.high) / 2;
}
function yo(a, s) {
  return a.getFullYear() === s.getFullYear() && a.getMonth() === s.getMonth() && a.getDate() === s.getDate();
}
function Es(a, s) {
  const r = new Date(a), o = new Date(a + Math.max(0, s) * hp), m = `${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}`;
  if (yo(r, o)) return m;
  const g = new Date(r.getFullYear(), r.getMonth(), r.getDate() + 1);
  return yo(g, o) ? `tomorrow ${m}` : `${$b[o.getDay()]} ${m}`;
}
function gp(a, s) {
  const r = s && s.high > 0 ? ` incl. ≈ ${el(Ea(s))} finishing` : "";
  return `≈ ${el(Ea(a))}${r}`;
}
function pp(a, s, r) {
  return `${gp(a, r)} · done ≈ ${Es(s, Ea(a))}`;
}
function vp(a, s) {
  const r = a / hp;
  return `~${el(r)} left · done ≈ ${Es(s, r)}`;
}
function bo(a) {
  return a.high <= 0 ? "+0 min" : a.low <= 0 ? `+≤${el(a.high)}` : a.low === a.high ? `+${el(a.high)}` : a.high < 60 ? `+${a.low}–${a.high} min` : `+${el(a.low)}–${el(a.high)}`;
}
const Vb = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Qb(a, s) {
  const r = Date.parse(a);
  if (!Number.isFinite(r)) return "";
  const o = Es(r, 0), m = new Date(r);
  return yo(m, new Date(s)) ? o : `${Vb[m.getMonth()]} ${m.getDate()} ${o}`;
}
var Zb = "ts352b0", Kb = "ts352b1", Fb = "ts352b2", Jb = "ts352b3", Wb = "ts352b4";
function Ib(a) {
  const s = (r) => {
    const o = Ui[a.aspect][r];
    return `${o.width}×${o.height}`;
  };
  return [
    { value: "standard", label: `Standard · ${s("standard")}` },
    { value: "draft", label: `Draft · ${s("draft")}` }
  ];
}
function Pb(a) {
  return [{ value: "auto", label: a ? `Match source · ${Eo(a)}` : "Match source" }, ...xs.map((r) => ({ value: r, label: r }))];
}
function ex({ frame: a, source: s, onChange: r }) {
  const o = a.auto ? "auto" : a.aspect;
  return /* @__PURE__ */ c.jsxs("div", { className: Zb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Kb, children: [
      /* @__PURE__ */ c.jsx("span", { className: qn, children: "Frame" }),
      /* @__PURE__ */ c.jsxs("span", { className: Fb, children: [
        `${a.width}×${a.height}`,
        /* @__PURE__ */ c.jsx("span", { className: Jb, children: ` · ${a.aspect}${a.auto ? " · auto" : ""}` })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Wb, children: [
      /* @__PURE__ */ c.jsx(
        cl,
        {
          label: "Frame aspect",
          options: Pb(s),
          value: o,
          onChange: (m) => r({ aspect: m })
        }
      ),
      /* @__PURE__ */ c.jsx(cl, { label: "Frame quality", options: Ib(a), value: a.tier, onChange: (m) => r({ tier: m }) })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: Ft, children: nx(a, s) })
  ] });
}
const tx = " Draft renders fewer pixels: faster, softer detail. Use it to test motion before an overnight Standard render (not yet validated on the GPU; the ETA shows the time saved).", lx = " Standard is the largest frame the model renders in this shape (≈1.4 MP).";
function nx(a, s) {
  const r = a.tier === "draft" ? tx : lx;
  return a.auto && !s ? `Match source — uses 16:9 until you add an image.${r}` : a.auto ? `Match source picked the preset closest to your image's shape.${r}` : `Fixed at ${a.aspect} regardless of the image.${r}`;
}
var ax = "_1qj8d100", ix = "_1qj8d101", ux = "_1qj8d102", sx = "_1qj8d103", cx = "_1qj8d104", rx = "_1qj8d105", vg = "_1qj8d106", yg = "_1qj8d107";
const ox = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), fx = /* @__PURE__ */ new Set(["failed", "cancelled"]), dx = 1e3, mx = 2e3, Do = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), xo = "nexus.ltx23.studio.activeRun";
function Tt(a) {
  return ox.has(a);
}
function hx(a) {
  return a ? Tt(a.status) ? 0 : mx : dx;
}
function gx(a, s) {
  return a ? `ltx:studio:renders:${a}#${s}` : null;
}
function Aa(a) {
  if (!fx.has(a.status)) return null;
  const s = [...a.segments].sort((r, o) => r.index - o.index).find((r) => r.status !== "completed");
  return s ? s.index : a.segments.length > 0 ? a.segment_count : null;
}
function Ts(a, s) {
  return a >= s;
}
const yp = "Finish video (re-stitch)";
function px(a, s) {
  return Ts(a, s) ? yp : `Resume from segment ${a + 1}`;
}
const vx = "Segments expired; start a new render.";
function bp(a) {
  return a === "completed" ? "ok" : a === "failed" ? "failed" : Do.has(a) ? "running" : "idle";
}
function zo(a) {
  return a.segments.find((s) => Do.has(s.status)) ?? a.segments.find((s) => s.status !== "completed");
}
function yx(a) {
  const s = a.started_at ? Date.parse(a.started_at) : Number.NaN, r = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(r) && r > s ? r - s : null;
}
function bx(a) {
  const s = a.segments.map((r) => r.completed_at ? Date.parse(r.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...s.filter(Number.isFinite));
}
function xp(a, s, r, o = 0) {
  if (Tt(a.status)) return null;
  const m = a.segment_count - a.completed_segments;
  if (m <= 0) {
    const _ = bx(a), A = Number.isFinite(_) ? Math.max(0, s - _) : 0;
    return o > 0 ? Math.max(0, o - A) : null;
  }
  const g = a.segments.map(yx).filter((_) => _ !== null), h = g.length > 0 ? g.reduce((_, A) => _ + A, 0) / g.length : r, y = zo(a), p = y?.started_at ? Date.parse(y.started_at) : Number.NaN, v = Number.isFinite(p) ? Math.min(h, Math.max(0, s - p)) : 0;
  return m * h - v + o;
}
function xx(a, s) {
  if (!a?.started_at || !Do.has(a.status)) return null;
  const r = Date.parse(a.started_at);
  return Number.isFinite(r) ? Math.max(0, s - r) : null;
}
function Sp(a) {
  const s = a.post_fallbacks;
  return Array.isArray(s) ? s.filter((r) => typeof r == "string") : [];
}
function _p(a) {
  const s = a.current_step, r = a.total_steps;
  return typeof s == "number" && typeof r == "number" && r > 0 ? { step: s, total: r } : null;
}
function Sx(a, s) {
  return a === "rife:unavailable" ? `RIFE unavailable — delivered at ${s.base_fps} fps` : a === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : a === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : a.replace(/[:_]/g, " ");
}
function _x(a) {
  const s = a.tail_frame_url;
  return typeof s != "string" || s === "" ? null : a.completed_at ? `${s}${s.includes("?") ? "&" : "?"}v=${encodeURIComponent(a.completed_at)}` : s;
}
function Nx(a) {
  const s = a ? Aa(a) : null;
  return s === null ? { kind: "generate" } : { kind: "resume", index: s };
}
function Uo(a) {
  return Tt(a.status) ? a.completed_segments : Math.min(a.segment_count, (zo(a)?.index ?? 0) + 1);
}
function jx(a, s) {
  const r = Sp(a), o = r.includes("rife:unavailable") ? a.base_fps : s?.fps ?? a.output_fps;
  return !s || r.includes("lanczos:failed") ? { width: a.width, height: a.height, fps: o } : { width: s.width, height: s.height, fps: o };
}
const Ex = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function Np(a, s) {
  const r = Ex[a.status];
  return r ? `${r} · ${s}` : `[${Uo(a)}/${a.segment_count}] ${s}`;
}
function Tx(a, s) {
  return a !== void 0 && s !== void 0 && !Tt(a) && Tt(s);
}
function Rx(a) {
  const s = Date.parse(a.started_at ?? a.created_at), r = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(r) && r > s ? r - s : null;
}
function Mx() {
  try {
    return globalThis.localStorage?.getItem(xo) ?? null;
  } catch {
    return null;
  }
}
function Ax(a) {
  try {
    a === null ? globalThis.localStorage?.removeItem(xo) : globalThis.localStorage?.setItem(xo, a);
  } catch {
  }
}
function Ox(a) {
  if (a.finalize) return "All segments finished; stitching did not complete. A new render starts over.";
  const s = `${a.finished} finished segment${a.finished === 1 ? "" : "s"} kept`;
  return `Stopped at segment ${a.index + 1} · ${s}. A new render starts over; this one stays in Recent renders.`;
}
function Cx(a, s) {
  return s ? s.blocked ?? Ox(s) : a.length > 0 ? a.join(" · ") : "Ready to render";
}
function Dx(a) {
  const { summary: s, eta: r, blockers: o, warning: m, submitting: g, resume: h, onGenerate: y, onResume: p } = a, v = E.useId(), _ = o.length > 0 || g, A = (h ? h.blocked : o.length > 0) ? vg : cx;
  return /* @__PURE__ */ c.jsxs("div", { className: ax, children: [
    /* @__PURE__ */ c.jsxs("div", { className: ix, children: [
      /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${ux}`, children: s }),
      /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${sx}`, children: r }),
      /* @__PURE__ */ c.jsx("span", { id: v, className: A, "aria-live": "polite", children: Cx(o, h) }),
      m ? /* @__PURE__ */ c.jsx("span", { className: vg, children: m }) : null
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: rx, children: h ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: $e.ghost,
          "aria-disabled": _,
          "aria-describedby": v,
          onClick: _ ? void 0 : y,
          children: "Start new render"
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: yg,
          "aria-disabled": h.pending || h.blocked !== null,
          "aria-busy": h.pending,
          "aria-describedby": v,
          onClick: h.pending || h.blocked !== null ? void 0 : p,
          children: [
            /* @__PURE__ */ c.jsx(De, { name: "play_arrow" }),
            h.pending ? "Resuming…" : h.finalize ? yp : `Resume from segment ${h.index + 1}`
          ]
        }
      )
    ] }) : /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: yg,
        "aria-disabled": _,
        "aria-describedby": v,
        "aria-busy": g,
        onClick: _ ? void 0 : y,
        children: [
          /* @__PURE__ */ c.jsx(De, { name: "movie" }),
          g ? "Starting…" : "Generate"
        ]
      }
    ) })
  ] });
}
var zx = "i0a4ui0", Ux = "i0a4ui1", wx = "i0a4ui2", Hx = "i0a4ui3", Bx = "i0a4ui4", qx = "i0a4ui5", Lx = "i0a4ui6", Gx = "i0a4ui7", Yx = "i0a4ui8", kx = "i0a4ui9", jp = "i0a4uia", Xx = "i0a4uib i0a4uia", $x = "i0a4uic i0a4ui8", Vx = "i0a4uid i0a4uia", Qx = "i0a4uie";
const Zx = [
  { value: "extend", label: "Extend (smooth, default)" },
  { value: "handoff", label: "Last frame (faster)" }
];
function Kx(a, s) {
  return a === "handoff" ? "Each segment restarts from the last frame. Faster, but brightness and colour drift segment to segment." : `Invisible seams, colour held. Each join renders 25–50% slower (${s} here) and carries camera momentum; add "static camera" to the prompt to hold the frame.`;
}
function Fx({ joinMode: a, segmentCount: s, extendCost: r, onChange: o }) {
  const m = s <= 1;
  return /* @__PURE__ */ c.jsxs("div", { className: $x, children: [
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("span", { className: sl, children: "Joins" }),
      /* @__PURE__ */ c.jsx(cl, { label: "Segment joins", options: Zx, value: a, onChange: o })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: m ? Vx : jp, children: m ? `One segment, nothing to join yet. Applies once the length passes ${Ta} s.` : Kx(a, bo(r)) })
  ] });
}
const Jx = 45, Wx = 60, Ix = 5;
function Px({ durationSeconds: a, phases: s, now: r, onDuration: o, children: m }) {
  const g = s.total, h = E.useId(), [y, p] = E.useState(String(a));
  E.useEffect(() => p(String(a)), [a]);
  const v = _s(a), _ = ig.includes(a) ? a : null, A = v.segmentCount > 0 ? Ea(s.segments) / v.segmentCount : 0, j = Math.abs(v.actualSeconds - a) >= 1, C = () => {
    const B = Number(y), G = Number.isFinite(B) && y.trim() !== "" ? Ss(Math.round(B)) : a;
    p(String(G)), G !== a && o(G);
  };
  return /* @__PURE__ */ c.jsxs(js, { index: "03", title: "Length and seed", children: [
    /* @__PURE__ */ c.jsxs("div", { className: zx, children: [
      /* @__PURE__ */ c.jsx(
        cl,
        {
          label: "Length preset",
          options: ig.map((B) => ({ value: B, label: `${B}s` })),
          value: _,
          onChange: o
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: Ux, children: [
        /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: h, children: "Custom" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: h,
            className: `${dp} ${wx}`,
            type: "number",
            inputMode: "numeric",
            min: os,
            max: To,
            step: Ix,
            value: y,
            onChange: (B) => p(B.target.value),
            onBlur: C,
            onKeyDown: (B) => {
              B.key === "Enter" && C();
            }
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: Hx, children: "s" })
      ] })
    ] }),
    j ? /* @__PURE__ */ c.jsx("p", { className: Qx, children: `Rounded up to ${v.actualSeconds.toFixed(1)} s: ${v.segmentCount} whole segment${v.segmentCount === 1 ? "" : "s"} of ${mo} frames.` }) : null,
    /* @__PURE__ */ c.jsxs("dl", { className: Bx, children: [
      /* @__PURE__ */ c.jsx(Ti, { term: "segments", value: String(v.segmentCount) }),
      /* @__PURE__ */ c.jsx(Ti, { term: "frames", value: `${v.segmentCount}×${mo}` }),
      /* @__PURE__ */ c.jsx(Ti, { term: "actual length", value: `${v.actualSeconds.toFixed(2)} s` }),
      /* @__PURE__ */ c.jsx(Ti, { term: "est. render", value: `≈ ${el(Ea(g))}`, strong: !0 }),
      s.finishing.high > 0 ? /* @__PURE__ */ c.jsx(Ti, { term: "of which finishing", value: `≈ ${el(Ea(s.finishing))}` }) : null
    ] }),
    g.high >= Jx ? /* @__PURE__ */ c.jsxs(Bn, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        a > Wx ? "Beyond the validated 60 s: " : "Long render: ",
        pp(g, r, s.finishing),
        "."
      ] }),
      " ",
      "Each segment takes about ",
      el(A),
      " on this frame",
      s.finishing.high > 0 ? "; RIFE and upscale then run once over the stitched video" : "",
      ". The run continues on the host if you leave this page. Cancel any time; finished segments are kept."
    ] }) : null,
    m
  ] });
}
function Ti({ term: a, value: s, strong: r = !1 }) {
  return /* @__PURE__ */ c.jsxs("div", { className: qx, children: [
    /* @__PURE__ */ c.jsx("dt", { className: qn, children: a }),
    /* @__PURE__ */ c.jsx("dd", { className: `${Ie} ${r ? Gx : Lx}`, children: s })
  ] });
}
var eS = "_1l01k6r0", tS = "_1l01k6r1", bg = "_1l01k6r2", lS = "_1l01k6r3", nS = "_1l01k6r4", aS = "_1l01k6r5", xg = "_1l01k6r6", wo = "_1l01k6r7", iS = "_1l01k6r8", to = "_1l01k6r9", Ep = "_1l01k6ra", uS = "_1l01k6rb";
const Tp = "nexus.ltx23.studio.recentRuns", Rp = 8, sS = 140, cS = 40;
function Ho(a, s = sS) {
  const r = a.trim().replace(/\s+/g, " ");
  return r.length <= s ? r : `${r.slice(0, s - 1).trimEnd()}…`;
}
function Sg(a) {
  const s = a;
  return typeof s == "object" && s !== null && Number(s.width) > 0 && Number(s.height) > 0 ? { width: Number(s.width), height: Number(s.height) } : null;
}
function rS(a) {
  const s = a;
  if (typeof s != "object" || s === null || typeof s.id != "string" || s.id === "") return null;
  const r = Sg(s.frame), o = Sg(s.output), m = Number(s.output?.fps);
  return !r || !o || !(m > 0) ? null : {
    id: s.id,
    createdAt: typeof s.createdAt == "string" ? s.createdAt : "",
    prompt: typeof s.prompt == "string" ? Ho(s.prompt) : "",
    seconds: Number(s.seconds) > 0 ? Number(s.seconds) : 0,
    frame: r,
    output: { ...o, fps: m },
    seed: Number.isInteger(s.seed) && Number(s.seed) >= 0 ? Number(s.seed) : null,
    thumb: typeof s.thumb == "string" && s.thumb.startsWith("data:image/") ? s.thumb : null
  };
}
function oS(a) {
  if (!Array.isArray(a)) return [];
  const s = /* @__PURE__ */ new Set();
  return a.flatMap((r) => {
    const o = rS(r);
    return !o || s.has(o.id) ? [] : (s.add(o.id), [o]);
  }).slice(0, Rp);
}
function fS(a, s, r = Rp) {
  return [s, ...a.filter((m) => m.id !== s.id)].sort((m, g) => g.createdAt.localeCompare(m.createdAt)).slice(0, r);
}
function dS(a) {
  return {
    id: a.id,
    createdAt: a.created_at,
    prompt: "",
    seconds: a.planned_duration_seconds ?? a.requested_duration_seconds,
    frame: { width: a.width, height: a.height },
    output: { width: a.width, height: a.height, fps: a.output_fps },
    seed: null,
    thumb: null
  };
}
function mS(a, s, r) {
  return a.map((o) => o.id === s ? { ...o, ...r } : o);
}
function hS(a, s) {
  return a.filter((r) => r.id !== s);
}
function Mp() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function gS(a = Mp()) {
  try {
    const s = a?.getItem(Tp);
    return s ? oS(JSON.parse(s)) : [];
  } catch {
    return [];
  }
}
function pS(a, s = Mp()) {
  try {
    s?.setItem(Tp, JSON.stringify(a));
  } catch {
    return;
  }
}
function Ap(a) {
  return a instanceof Error && /^404\b/.test(a.message);
}
function vS(a, s) {
  const r = (a?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, cS).replace(/^-+|-+$/g, ""), o = a?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", m = a && a.seconds > 0 ? `${Math.round(a.seconds)}s` : "", g = [r || "ltx25", /^\d{8}$/.test(o) ? o : "", m].filter(Boolean);
  return g.length > 1 ? `${g.join("-")}.mp4` : `ltx25-${s}.mp4`;
}
function yS({ notice: a, onUndo: s, onDismiss: r }) {
  const o = a.prompt ? `“${Ho(a.prompt, 60)}”` : a.runId;
  return /* @__PURE__ */ c.jsx(Bn, { tone: a.failure ? "warn" : "info", icon: a.failure ? "info" : "history", children: /* @__PURE__ */ c.jsxs("div", { className: uS, children: [
    /* @__PURE__ */ c.jsx("span", { children: a.failure ?? `Loaded the settings of ${o}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ c.jsxs("span", { className: wo, children: [
      a.previous ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.ghost, onClick: s, children: [
        /* @__PURE__ */ c.jsx(De, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ c.jsx("button", { type: "button", className: $e.icon, "aria-label": "Dismiss", onClick: r, children: /* @__PURE__ */ c.jsx(De, { name: "close" }) })
    ] })
  ] }) });
}
function ds(a) {
  const s = Math.max(0, Math.round(a));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function bS(a) {
  const s = Math.max(0, Math.round(a / 1e3)), r = Math.floor(s / 3600), o = Math.floor(s % 3600 / 60), m = s % 60;
  return r > 0 ? `${r}h ${String(o).padStart(2, "0")}m` : o > 0 ? `${o}m ${String(m).padStart(2, "0")}s` : `${m}s`;
}
function xS(a) {
  return a >= 1024 ? `${(a / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(a))} MB`;
}
function Hn(a) {
  return a instanceof Error ? a.message : String(a);
}
var SS = "kgbiw30", _g = "kgbiw31", Ng = "kgbiw32", _S = "kgbiw33", NS = "kgbiw34", jS = "kgbiw35", ES = "kgbiw36", TS = "kgbiw37";
const RS = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
], MS = [
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "2160p", label: "4K" }
];
function AS(a, s) {
  const r = Mo(a, s);
  return `Real-ESRGAN, then a resize so the short side meets the target: this frame becomes ${r.width}×${r.height}.`;
}
function OS({ value: a, frame: s, segmentCount: r, eta: o, onChange: m }) {
  const g = Ao(a, s), h = a.upscale && !po(s, a.upscaleTarget), y = a.upscale && !h, p = { frame: s, outputFps: a.outputFps, upscaleTarget: a.upscaleTarget }, v = bo(fg(r, "rife", { ...p, upscale: y })), _ = po(s, a.upscaleTarget) ? bo(fg(r, "upscale", { ...p, rife: a.rife })) : "+0 min";
  return /* @__PURE__ */ c.jsxs(js, { index: "04", title: "Output", children: [
    /* @__PURE__ */ c.jsxs("div", { className: SS, children: [
      /* @__PURE__ */ c.jsxs("div", { className: _g, children: [
        /* @__PURE__ */ c.jsx(
          vo,
          {
            label: "Frame interpolation",
            description: "RIFE lifts the native 24 fps to a smoother rate.",
            checked: a.rife,
            onChange: (A) => m({ rife: A })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: Ng, children: [
          v,
          /* @__PURE__ */ c.jsx("span", { className: Ra, children: " of render time" })
        ] }),
        a.rife ? /* @__PURE__ */ c.jsx(
          cl,
          {
            label: "Output frame rate",
            options: RS,
            value: a.outputFps,
            onChange: (A) => m({ outputFps: A })
          }
        ) : null
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: _g, children: [
        /* @__PURE__ */ c.jsx(
          vo,
          {
            label: "Upscale",
            description: AS(s, a.upscaleTarget),
            checked: a.upscale,
            onChange: (A) => m({ upscale: A })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: Ng, children: [
          _,
          /* @__PURE__ */ c.jsx("span", { className: Ra, children: " of render time" })
        ] }),
        a.upscale ? /* @__PURE__ */ c.jsx(
          cl,
          {
            label: "Upscale target",
            options: MS,
            value: a.upscaleTarget,
            onChange: (A) => m({ upscaleTarget: A })
          }
        ) : null,
        h ? /* @__PURE__ */ c.jsxs("p", { className: Ft, children: [
          "The ",
          s.width,
          "×",
          s.height,
          " frame already meets ",
          a.upscaleTarget,
          " on its short side, so the upscale is skipped."
        ] }) : null
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(CS, { value: a, spec: g, eta: o })
  ] });
}
function CS({ value: a, spec: s, eta: r }) {
  const o = _s(a.durationSeconds).actualSeconds, m = G1(s, o), g = [
    ["resolution", `${s.width}×${s.height}`],
    ["frame rate", `${s.fps} fps`],
    ["length", `${o.toFixed(1)} s`],
    ["est. size", `~${xS(m)}`],
    ["est. render time", r]
  ];
  return /* @__PURE__ */ c.jsxs("div", { className: _S, "aria-label": "Output specification", children: [
    /* @__PURE__ */ c.jsx("span", { className: NS, children: "final file" }),
    /* @__PURE__ */ c.jsx("dl", { className: jS, children: g.map(([h, y]) => /* @__PURE__ */ c.jsxs("div", { className: ES, children: [
      /* @__PURE__ */ c.jsx("dt", { className: Ra, children: h }),
      /* @__PURE__ */ c.jsx("dd", { className: TS, children: y })
    ] }, h)) })
  ] });
}
var DS = "rkh4kr0", zS = "rkh4kr1", US = "rkh4kr2", wS = "rkh4kr3", HS = "rkh4kr4", BS = "rkh4kr5", qS = "rkh4kr6", LS = "rkh4kr7", GS = "rkh4kr8", YS = "rkh4kr9", jg = "rkh4kra", Eg = "rkh4krb", kS = "rkh4krc";
const Mi = "rtx50-ltx25-nvfp4", XS = `nexus.video.ltx23.${Mi}`;
function $S(a, s, r, o) {
  return a?.in_flight || r ? "installing" : a === void 0 ? o ? "unknown" : "checking" : a.installed ? s && !s.healthy ? "degraded" : "ready" : "missing";
}
function VS() {
  const [a, s] = E.useState(!1), [r, o] = E.useState(null), { data: m } = Dl(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: g, error: h, mutate: y } = Dl(
    `profile-install:${Mi}`,
    () => ss.status(Mi),
    { refreshInterval: (_) => _?.in_flight ? 2e3 : 0 }
  ), p = E.useCallback(() => {
    s(!0), o(null), ss.start(Mi).then(() => y()).catch((_) => o(_ instanceof Error ? _.message : String(_))).finally(() => s(!1));
  }, [y]), v = m?.find((_) => _.runtime_id === XS);
  return {
    state: $S(g, v, a, h !== void 0),
    summary: v,
    install: g,
    actionError: r,
    startInstall: p
  };
}
const QS = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, ZS = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function KS({ readiness: a }) {
  const { state: s, install: r, summary: o, actionError: m, startInstall: g } = a, h = r?.last_error ?? (s === "degraded" ? o?.status_message : null), y = r?.phase ?? null, p = r?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ c.jsxs("div", { className: qS, "aria-live": "polite", children: [
    /* @__PURE__ */ c.jsxs("div", { className: LS, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ma[ZS[s]], "aria-hidden": "true" }),
      /* @__PURE__ */ c.jsx("span", { className: GS, children: QS[s] }),
      /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${YS}`, children: Mi })
    ] }),
    s === "installing" && y ? /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${jg}`, children: y }) : null,
    s === "installing" && p ? /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${jg}`, children: p }) : null,
    h ? /* @__PURE__ */ c.jsx("span", { className: Eg, children: h }) : null,
    m ? /* @__PURE__ */ c.jsx("span", { className: Eg, children: m }) : null,
    s === "missing" ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.ghost, onClick: g, children: [
      /* @__PURE__ */ c.jsx(De, { name: "download" }),
      "Install runtime and weights"
    ] }) : null
  ] });
}
var FS = "_10ipynx0", JS = "_10ipynx1", WS = "_10ipynx2", IS = "_10ipynx3", PS = "_10ipynx4", e_ = "_10ipynx5", t_ = "_10ipynx6", l_ = "_10ipynx7", n_ = "_10ipynx8", a_ = "_10ipynx9", i_ = "_10ipynxa", u_ = "_10ipynxb", s_ = "_10ipynxc", c_ = "_10ipynxd", r_ = "_10ipynxe", o_ = "_10ipynxf";
function Tg(a, s, r) {
  const o = a.filter((g) => g.index !== s);
  return (r === "" ? o : [...o, { index: s, action: r }]).sort((g, h) => g.index - h.index);
}
function f_({
  overrides: a,
  segmentCount: s,
  fallbackPrompt: r,
  onChange: o
}) {
  const m = E.useId(), [g, h] = E.useState(() => a.length > 0), y = E.useRef([]), p = new Map(a.map((C) => [C.index, C.action])), v = a.filter((C) => C.index < s && C.action.trim() !== "").length, _ = a.filter((C) => C.index >= s).length, A = Array.from({ length: s }, (C, B) => B), j = (C) => {
    h(!0), requestAnimationFrame(() => y.current[C]?.focus());
  };
  return /* @__PURE__ */ c.jsxs("div", { className: WS, children: [
    /* @__PURE__ */ c.jsxs("div", { className: IS, children: [
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: PS,
          "aria-expanded": g,
          "aria-controls": m,
          onClick: () => h((C) => !C),
          children: [
            /* @__PURE__ */ c.jsx(De, { name: g ? "expand_less" : "expand_more" }),
            "Per-segment actions",
            /* @__PURE__ */ c.jsxs("span", { className: `${Ie} ${e_}`, children: [
              v,
              "/",
              s,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("ol", { className: t_, "aria-label": "Segments; select one to edit its action", children: A.map((C) => /* @__PURE__ */ c.jsx("li", { className: l_, children: /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: `${n_} ${p.get(C)?.trim() ? a_ : ""}`,
          "aria-label": `Segment ${C + 1}${p.get(C)?.trim() ? ", custom action" : ""}`,
          onClick: () => j(C)
        }
      ) }, C)) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { id: m, className: i_, hidden: !g, children: [
      A.map((C) => {
        const B = p.get(C) ?? "", G = C * Ta;
        return /* @__PURE__ */ c.jsxs("div", { className: `${u_} ${B.trim() ? s_ : ""}`, children: [
          /* @__PURE__ */ c.jsxs("label", { className: c_, htmlFor: `${m}-${C}`, children: [
            /* @__PURE__ */ c.jsxs("span", { className: Ie, children: [
              "SEG ",
              String(C + 1).padStart(2, "0")
            ] }),
            /* @__PURE__ */ c.jsxs("span", { className: `${Ie} ${r_}`, children: [
              ds(G),
              "–",
              ds(G + Ta)
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              id: `${m}-${C}`,
              ref: (K) => {
                y.current[C] = K;
              },
              className: fp,
              value: B,
              placeholder: r.trim() ? "Follows the prompt" : "Action for this segment",
              onChange: (K) => o(Tg(a, C, K.target.value))
            }
          ),
          B ? /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: $e.icon,
              "aria-label": `Clear segment ${C + 1} action`,
              onClick: () => o(Tg(a, C, "")),
              children: /* @__PURE__ */ c.jsx(De, { name: "backspace" })
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: o_, "aria-hidden": "true" })
        ] }, C);
      }),
      _ > 0 ? /* @__PURE__ */ c.jsxs("p", { className: Ft, children: [
        _,
        " action",
        _ === 1 ? "" : "s",
        " past the current length ",
        _ === 1 ? "is" : "are",
        " kept but not rendered."
      ] }) : null
    ] })
  ] });
}
function d_({
  prompt: a,
  overrides: s,
  segmentCount: r,
  onPrompt: o,
  onOverrides: m,
  onSubmitShortcut: g
}) {
  const h = E.useId(), y = E.useId();
  return /* @__PURE__ */ c.jsxs(js, { index: "02", title: "Direction", children: [
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: h, children: "Prompt" }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          id: h,
          className: gb,
          value: a,
          "aria-describedby": y,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (p) => o(p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && (p.ctrlKey || p.metaKey) && (p.preventDefault(), g());
          }
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: FS, children: [
        /* @__PURE__ */ c.jsx("p", { className: Ft, id: y, children: "Drives every segment unless a segment below sets its own action." }),
        /* @__PURE__ */ c.jsx("kbd", { className: JS, children: "Ctrl ↵ generate" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      f_,
      {
        overrides: s,
        segmentCount: r,
        fallbackPrompt: a,
        onChange: m
      }
    )
  ] });
}
const m_ = 18e4, us = { phase: "idle" };
function h_(a, s) {
  switch (s.type) {
    case "open":
      return a.phase === "idle" ? { phase: "confirming" } : a;
    case "keep":
      return a.phase === "confirming" || s.at !== void 0 && Op(a, s.at) ? us : a;
    case "submit":
      return a.phase === "confirming" ? { phase: "sending", at: s.at } : a;
    case "accepted":
      return a.phase === "sending" ? { phase: "stopping", since: s.at } : a;
    case "rejected":
      return a.phase === "sending" ? { phase: "confirming", error: s.message } : a;
    case "terminal":
      return us;
  }
}
function Op(a, s) {
  return a.phase === "stopping" && s - a.since >= m_;
}
function g_(a, s) {
  return a.phase === "sending" && s.phase === "confirming";
}
async function p_(a, s, r, o) {
  if (r.current) return !1;
  r.current = !0, s({ type: "submit", at: o() });
  try {
    const m = await a();
    return s(m === null ? { type: "accepted", at: o() } : { type: "rejected", message: m }), m === null;
  } finally {
    r.current = !1;
  }
}
function Rs(a, s = 1e3) {
  const [r, o] = E.useState(() => Date.now());
  return E.useEffect(() => {
    if (!a) return;
    o(Date.now());
    const m = window.setInterval(() => o(Date.now()), s);
    return () => window.clearInterval(m);
  }, [a, s]), r;
}
const v_ = "Stopping… the current stage finishes first (up to ~1 min).", y_ = "Still stopping — the worker is finishing a long stage.";
function b_(a) {
  return a === 0 ? "No segment has finished yet, so nothing is kept." : `${`${a} finished segment${a === 1 ? " is" : "s are"} kept`} and you can resume from segment ${a + 1} later.`;
}
function Cp({ completed: a, state: s, onStop: r, onKeep: o }) {
  const m = E.useRef(null), g = E.useRef(null), h = E.useRef(s);
  E.useEffect(() => m.current?.focus(), []), E.useEffect(() => {
    g_(h.current, s) && g.current?.focus(), h.current = s;
  }, [s]);
  const y = Rs(s.phase === "stopping"), p = Op(s, y), v = s.phase === "sending" || s.phase === "stopping", _ = s.phase === "confirming" ? s.error : void 0;
  return /* @__PURE__ */ c.jsxs("fieldset", { className: iS, "aria-busy": v, children: [
    /* @__PURE__ */ c.jsx("legend", { className: Ra, children: "Confirm cancel" }),
    /* @__PURE__ */ c.jsxs("p", { className: to, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Stop this render now?" }),
      " ",
      b_(a)
    ] }),
    /* @__PURE__ */ c.jsx("output", { className: to, "aria-live": "polite", children: s.phase === "stopping" ? v_ : null }),
    p ? /* @__PURE__ */ c.jsx("p", { className: Ep, children: y_ }) : null,
    _ ? /* @__PURE__ */ c.jsxs("p", { className: to, role: "alert", children: [
      "Cancel failed: ",
      _
    ] }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: wo, children: [
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          ref: g,
          type: "button",
          className: $e.danger,
          disabled: v,
          "aria-busy": v,
          onClick: r,
          children: [
            /* @__PURE__ */ c.jsx(De, { name: "stop_circle" }),
            v ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("button", { ref: m, type: "button", className: $e.ghost, disabled: v && !p, onClick: o, children: p ? "Close" : "Keep rendering" })
    ] })
  ] });
}
function Dp(a, s) {
  const [r, o] = E.useReducer(h_, us), m = E.useRef(!1);
  E.useEffect(() => {
    s || o({ type: "terminal" });
  }, [s]);
  const g = E.useCallback(() => p_(a, o, m, Date.now), [a]), h = E.useCallback(() => o({ type: "open" }), []), y = E.useCallback(() => o({ type: "keep", at: Date.now() }), []);
  return { state: r, open: h, keep: y, stop: g };
}
const x_ = 8, S_ = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function __(a, s) {
  const r = !Tt(a.status);
  return {
    id: a.id,
    prompt: a.prompt_excerpt || s?.prompt || "",
    status: a.status,
    completed: a.completed_segments,
    segments: a.segment_count,
    seconds: a.requested_duration_seconds,
    createdAt: a.created_at,
    thumb: s?.thumb ?? (a.input_image_artifact_id ? Yg(a.input_image_artifact_id) : null),
    legacy: !Oo(a.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: r,
    resumable: S_.has(a.status) && a.segment_count > 0
  };
}
function N_(a, s) {
  const r = s?.kind === "ok" ? s.run : null;
  return {
    id: a.id,
    prompt: a.prompt,
    status: r?.status ?? null,
    completed: r?.completed_segments ?? 0,
    segments: r?.segment_count ?? 0,
    seconds: a.seconds,
    createdAt: a.createdAt,
    thumb: a.thumb,
    legacy: !!(r?.runtime_profile && !Oo(r.runtime_profile)),
    missing: s?.kind === "missing",
    unreachable: s?.kind === "error",
    live: r ? !Tt(r.status) : !1,
    resumable: r ? Aa(r) !== null : !1
  };
}
function j_(a, s) {
  return !s || s.id !== a.id ? a : {
    ...a,
    status: s.status,
    completed: s.completed_segments,
    segments: s.segment_count,
    live: !Tt(s.status),
    resumable: Aa(s) !== null
  };
}
function E_(a) {
  if (a.missing) return "expired · no longer on the host";
  if (a.status === null) return a.unreachable ? "status unavailable" : "checking…";
  const s = `${a.completed}/${a.segments}`, r = `${a.status.replace(/_/g, " ")}${a.resumable ? ` at ${s} · resumable` : ` · ${s}`}`;
  return a.legacy ? `${r} · view only` : r;
}
var T_ = "_18llawu0", R_ = "_18llawu1", M_ = "_18llawu2", A_ = "_18llawu3", Rg = "_18llawu4", O_ = "_18llawu5", C_ = "_18llawu6", D_ = "_18llawu7", z_ = "_18llawu8";
const U_ = 15e3, w_ = 3e4;
async function H_(a) {
  const s = await Promise.all(
    a.map(async (r) => {
      try {
        return [r, { kind: "ok", run: await dt.getRender(r) }];
      } catch (o) {
        return [r, Ap(o) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(s);
}
function B_(a, s) {
  const r = s ? `${s.id}:${s.status}` : "", o = { revalidateOnFocus: !1, keepPreviousData: !0, shouldRetryOnError: !1 }, m = Dl(`ltx:studio:history:${r}`, () => dt.listRenders(x_), {
    ...o,
    refreshInterval: U_
  }), g = m.error !== void 0, h = g ? a.map((j) => j.id).filter((j) => j !== s?.id) : [], y = Dl(h.length > 0 ? `ltx:studio:recent:${h.join(",")}:${r}` : null, () => H_(h), {
    ...o,
    refreshInterval: w_
  }), p = new Map(a.map((j) => [j.id, j])), v = (j) => s?.id === j ? { kind: "ok", run: s } : y.data?.[j], _ = g ? a.map((j) => N_(j, v(j.id))) : (m.data?.runs ?? []).map((j) => __(j, p.get(j.id))), A = g && !Ap(m.error) ? `History unavailable (${Hn(m.error)}); showing renders started in this browser.` : null;
  return {
    rows: _.map((j) => j_(j, s)),
    source: g ? "local" : "server",
    note: A,
    refresh: () => {
      m.mutate(), y.mutate();
    }
  };
}
function q_({ studioRun: a, onOpen: s }) {
  const r = E.useId(), o = B_(a.recent, a.run), [m, g] = E.useState([]);
  if (o.rows.length === 0 && !o.note) return null;
  const h = Date.now(), y = (p) => g((v) => v.filter((_) => _ !== p));
  return /* @__PURE__ */ c.jsxs("section", { className: T_, "aria-labelledby": r, children: [
    /* @__PURE__ */ c.jsx("h2", { id: r, className: `${qn} ${mp}`, children: "Recent renders" }),
    o.note ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: o.note }) : null,
    /* @__PURE__ */ c.jsx("ul", { className: R_, children: o.rows.map((p) => /* @__PURE__ */ c.jsxs("li", { className: z_, children: [
      /* @__PURE__ */ c.jsxs("div", { className: M_, children: [
        /* @__PURE__ */ c.jsx(G_, { row: p, current: p.id === a.runId, now: h, onOpen: () => s(p) }),
        p.live && p.id !== a.runId && !p.legacy ? /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: $e.icon,
            "aria-label": `Cancel ${p.prompt || p.id}`,
            onClick: () => g((v) => v.includes(p.id) ? v : [...v, p.id]),
            children: /* @__PURE__ */ c.jsx(De, { name: "stop_circle" })
          }
        ) : null,
        o.source === "local" && p.id !== a.runId ? /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: $e.icon,
            "aria-label": `Forget ${p.prompt || p.id}`,
            onClick: () => a.forget(p.id),
            children: /* @__PURE__ */ c.jsx(De, { name: "close" })
          }
        ) : null
      ] }),
      m.includes(p.id) ? /* @__PURE__ */ c.jsx(L_, { row: p, refresh: o.refresh, onClose: () => y(p.id) }) : null
    ] }, p.id)) })
  ] });
}
function L_({ row: a, refresh: s, onClose: r }) {
  const { id: o } = a, m = E.useCallback(async () => {
    try {
      return await dt.cancel(o), s(), null;
    } catch (p) {
      return Hn(p);
    }
  }, [o, s]), g = Dp(m, a.live), { open: h, state: y } = g;
  return E.useEffect(() => h(), [h]), E.useEffect(() => {
    a.live || r();
  }, [a.live, r]), y.phase === "idle" ? null : /* @__PURE__ */ c.jsx(
    Cp,
    {
      completed: a.completed,
      state: y,
      onStop: () => void g.stop(),
      onKeep: () => {
        g.keep(), r();
      }
    }
  );
}
function G_({ row: a, current: s, now: r, onOpen: o }) {
  const m = s || a.missing, g = [
    s ? "watching" : null,
    E_(a),
    a.seconds > 0 ? `${Math.round(a.seconds)} s` : null,
    Qb(a.createdAt, r)
  ];
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      className: A_,
      "aria-current": s,
      "aria-disabled": m,
      title: a.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: m ? void 0 : o,
      children: [
        a.thumb ? /* @__PURE__ */ c.jsx("img", { className: Rg, src: a.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ c.jsx("span", { className: Rg, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(De, { name: "movie" }) }),
        /* @__PURE__ */ c.jsxs("span", { className: O_, children: [
          /* @__PURE__ */ c.jsx("span", { className: C_, children: a.prompt || "Untitled render" }),
          /* @__PURE__ */ c.jsx("span", { className: D_, children: g.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var Y_ = "_6rufpa0", k_ = "_6rufpa1", X_ = "_6rufpa2", $_ = "_6rufpa3", V_ = "_6rufpa4", Q_ = "_6rufpa5", Z_ = "_6rufpa6", K_ = "_6rufpa7", F_ = "_6rufpa8", J_ = "_6rufpa9", W_ = "_6rufpaa", I_ = "_6rufpab", P_ = "_6rufpac", eN = "_6rufpad", tN = "_6rufpae", lN = "_6rufpaf", nN = "_6rufpag", aN = "_6rufpai _6rufpah", zp = "_6rufpaj _6rufpah", iN = "_6rufpak", uN = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, sN = "_6rufpap", cN = "_6rufpaq", rN = "_6rufpar", oN = "_6rufpas", fN = "_6rufpat", dN = "_6rufpau", mN = "_6rufpav", hN = "_6rufpaw", gN = "_6rufpax", pN = "_6rufpay";
const vN = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function yN(a) {
  const { run: s, studioRun: r, resumeIndex: o, notify: m, onToggleNotify: g, onFocusMonitor: h } = a, y = Tt(s.status), p = E.useRef(null), v = Dp(r.cancel, !y);
  if (v.state.phase !== "idle" && !y)
    return /* @__PURE__ */ c.jsx(
      Cp,
      {
        completed: s.completed_segments,
        state: v.state,
        onStop: async () => {
          await v.stop() && h();
        },
        onKeep: () => {
          v.keep(), requestAnimationFrame(() => p.current?.focus());
        }
      }
    );
  const _ = r.resumingIndex !== null, A = !y && m !== "unsupported";
  return o === null && y ? null : /* @__PURE__ */ c.jsxs("div", { className: wo, children: [
    o !== null ? /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: $e.write,
        "aria-disabled": _,
        "aria-busy": _,
        onClick: _ ? void 0 : () => void r.resume(o).then(h),
        children: [
          /* @__PURE__ */ c.jsx(De, { name: "play_arrow" }),
          _ ? "Resuming…" : px(o, s.segment_count)
        ]
      }
    ) : null,
    y ? null : /* @__PURE__ */ c.jsxs("button", { ref: p, type: "button", className: $e.danger, onClick: v.open, children: [
      /* @__PURE__ */ c.jsx(De, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    A ? /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: $e.quiet,
        "aria-pressed": m === "on",
        "aria-disabled": m === "blocked",
        onClick: m === "blocked" ? void 0 : g,
        children: [
          /* @__PURE__ */ c.jsx(De, { name: m === "on" ? "notifications_active" : "notifications" }),
          vN[m]
        ]
      }
    ) : null
  ] });
}
function bN({ run: a, recent: s, onReuseSeed: r, onLoadSettings: o }) {
  const m = s?.seconds || a.planned_duration_seconds || a.requested_duration_seconds, g = s?.frame ?? { width: a.width, height: a.height }, h = s?.seed ?? a.request?.seed ?? null, y = s?.prompt || a.request?.prompt || "";
  return /* @__PURE__ */ c.jsxs("div", { className: tS, children: [
    s?.thumb ? /* @__PURE__ */ c.jsx("img", { className: bg, src: s.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ c.jsx("span", { className: bg, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(De, { name: "image" }) }),
    /* @__PURE__ */ c.jsxs("div", { className: lS, children: [
      /* @__PURE__ */ c.jsx("p", { className: nS, title: y || void 0, children: y || "Prompt not recorded for this run" }),
      /* @__PURE__ */ c.jsxs("span", { className: aS, children: [
        /* @__PURE__ */ c.jsx("span", { children: `${m.toFixed(1)} s` }),
        /* @__PURE__ */ c.jsx("span", { children: `${g.width}×${g.height}` }),
        h !== null ? /* @__PURE__ */ c.jsx("span", { children: `seed ${h}` }) : null,
        h !== null && r ? /* @__PURE__ */ c.jsx("button", { type: "button", className: xg, onClick: () => r(h), children: "Reuse this seed" }) : null,
        o ? /* @__PURE__ */ c.jsx("button", { type: "button", className: xg, onClick: o, children: "Load settings" }) : null
      ] })
    ] })
  ] });
}
const Mg = 8;
function xN(a, s) {
  E.useEffect(() => {
    const r = a.current;
    if (!r || s === null) return;
    const o = r.querySelector(`[data-seg="${s}"]`);
    if (!o) return;
    const m = r.getBoundingClientRect(), g = o.getBoundingClientRect();
    g.top < m.top ? r.scrollTop -= m.top - g.top + Mg : g.bottom > m.bottom && (r.scrollTop += g.bottom - m.bottom + Mg);
  }, [a, s]);
}
function SN({ url: a, label: s }) {
  const [r, o] = E.useState(!1);
  return r ? /* @__PURE__ */ c.jsx("span", { className: zp, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx(
    "img",
    {
      className: aN,
      src: a,
      alt: s,
      title: s,
      width: 64,
      height: 36,
      loading: "lazy",
      decoding: "async",
      onError: () => o(!0)
    }
  );
}
function _N({ segments: a, resumeIndex: s, resumingIndex: r, focusIndex: o, onResume: m }) {
  const g = E.useRef(null);
  xN(g, o);
  const h = a.map((y, p) => ({
    seg: y,
    start: a.slice(0, p).reduce((v, _) => v + _.duration_seconds, 0)
  }));
  return /* @__PURE__ */ c.jsx("ol", { ref: g, className: lN, "aria-label": "Segments", children: h.map(({ seg: y, start: p }) => {
    const v = bp(y.status), _ = y.index === s, A = _x(y);
    return /* @__PURE__ */ c.jsxs("li", { "data-seg": y.index, className: `${nN} ${uN[v]}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ma[v], "aria-hidden": "true" }),
      A ? /* @__PURE__ */ c.jsx(SN, { url: A, label: `Last frame of segment ${y.index + 1}` }, A) : /* @__PURE__ */ c.jsx("span", { className: zp, "aria-hidden": "true" }),
      /* @__PURE__ */ c.jsxs("span", { className: `${Ie} ${sN}`, children: [
        "SEG ",
        String(y.index + 1).padStart(2, "0")
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: `${Ie} ${cN}`, children: [
        ds(p),
        "–",
        ds(p + y.duration_seconds)
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: rN, children: y.status.replace(/_/g, " ") }),
      _ ? /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: $e.ghost,
          "aria-disabled": r !== null,
          "aria-busy": r === y.index,
          onClick: r !== null ? void 0 : () => m(y.index),
          children: [
            /* @__PURE__ */ c.jsx(De, { name: "play_arrow" }),
            r === y.index ? "Resuming…" : `Resume from ${y.index + 1}`
          ]
        }
      ) : null
    ] }, y.index);
  }) });
}
function NN({ artifactId: a, fileName: s, spec: r, finished: o, notices: m = [] }) {
  const g = Gg(a);
  return /* @__PURE__ */ c.jsxs("figure", { className: oN, children: [
    m.length > 0 ? /* @__PURE__ */ c.jsx("div", { className: iN, children: m.map((h) => /* @__PURE__ */ c.jsx(Bn, { tone: "warn", children: h }, h)) }) : null,
    /* @__PURE__ */ c.jsx(
      "video",
      {
        className: fN,
        style: { aspectRatio: `${r.width} / ${r.height}` },
        src: g,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ c.jsxs("figcaption", { className: dN, children: [
      /* @__PURE__ */ c.jsxs("span", { className: mN, children: [
        /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${gN}`, children: s }),
        /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${hN}`, children: [`${r.width}×${r.height} · ${r.fps} fps`, o].filter(Boolean).join(" · ") })
      ] }),
      /* @__PURE__ */ c.jsxs("a", { className: $e.accent, href: g, download: s, children: [
        /* @__PURE__ */ c.jsx(De, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function jN(a) {
  const s = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  if (!Number.isFinite(s)) return null;
  const r = Rx(a), o = `finished ${Es(s, 0)}`;
  return r === null ? o : `${o} · took ${el(r / 6e4)}`;
}
function EN(a) {
  const { run: s, studioRun: r, estimate: o, signals: m, onFocusMonitor: g, onReuseSeed: h } = a, y = Tt(s.status), p = Rs(!y), v = zo(s), _ = xx(v, p), A = xp(s, p, o.segmentMs, o.finishingMs), j = _p(s), C = Sp(s).map((q) => Sx(q, s)), B = jx(s, r.current?.output), G = s.status === "completed" && s.final_artifact_id ? s.final_artifact_id : null, K = Aa(s), P = Math.max(0, Math.min(100, s.progress_percent));
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      bN,
      {
        run: s,
        recent: r.current,
        onReuseSeed: y ? h : void 0,
        onLoadSettings: a.onLoadSettings
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: K_, "aria-live": "polite", children: [
      /* @__PURE__ */ c.jsxs("span", { className: fs, children: [
        /* @__PURE__ */ c.jsx("span", { className: Ma[TN(s.status)], "aria-hidden": "true" }),
        s.status.replace(/_/g, " ")
      ] }),
      s.restart_count > 0 ? /* @__PURE__ */ c.jsx("span", { className: fs, children: `recovered ×${s.restart_count} (VRAM)` }) : null
    ] }),
    s.restart_count > 0 ? /* @__PURE__ */ c.jsxs("p", { className: Ep, children: [
      `The VRAM supervisor restarted the chain ${s.restart_count} of ${s.max_restart_count || s.restart_count} allowed times`,
      s.last_breach_reason ? `: ${s.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: F_, children: [
      /* @__PURE__ */ c.jsx("span", { className: J_, children: "segment" }),
      /* @__PURE__ */ c.jsxs("span", { className: W_, children: [
        Uo(s),
        /* @__PURE__ */ c.jsxs("span", { className: I_, children: [
          "/",
          s.segment_count
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: `${Ie} ${P_}`, children: [
      j ? `step ${j.step}/${j.total}` : null,
      _ !== null ? `${bS(_)} in segment` : null,
      A !== null ? vp(A, p) : null,
      `${G ? "delivered " : ""}${B.width}×${B.height} · ${B.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ c.jsx("progress", { className: Ra, "aria-label": "Render progress", max: 100, value: Math.round(P) }),
    /* @__PURE__ */ c.jsx("div", { className: eN, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: tN, style: { width: `${Math.max(2, P)}%` } }) }),
    s.error_code ? /* @__PURE__ */ c.jsxs(Bn, { tone: "error", children: [
      /* @__PURE__ */ c.jsx("strong", { className: Ie, children: s.error_code }),
      " ",
      s.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ c.jsx(
      yN,
      {
        run: s,
        studioRun: r,
        resumeIndex: K,
        notify: m.notify,
        onToggleNotify: m.toggleNotify,
        onFocusMonitor: g
      }
    ),
    G ? /* @__PURE__ */ c.jsx(
      NN,
      {
        artifactId: G,
        fileName: vS(r.current, G),
        spec: B,
        finished: jN(s),
        notices: C
      }
    ) : C.map((q) => /* @__PURE__ */ c.jsx(Bn, { tone: "warn", children: q }, q)),
    /* @__PURE__ */ c.jsx(
      _N,
      {
        segments: s.segments,
        resumeIndex: K,
        resumingIndex: r.resumingIndex,
        focusIndex: K ?? v?.index ?? null,
        onResume: (q) => void r.resume(q).then(g)
      }
    ),
    y ? /* @__PURE__ */ c.jsx("div", { className: pN, children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.quiet, onClick: r.dismiss, children: [
      /* @__PURE__ */ c.jsx(De, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function TN(a) {
  if (a === "cancelled") return "idle";
  const s = bp(a);
  return s === "idle" && !Tt(a) ? "running" : s;
}
function RN(a) {
  const { studioRun: s, plannedSegments: r, headingRef: o } = a, { run: m, runId: g, error: h } = s, y = E.useId();
  return /* @__PURE__ */ c.jsxs("aside", { className: Y_, "aria-labelledby": y, children: [
    /* @__PURE__ */ c.jsxs("div", { className: k_, children: [
      /* @__PURE__ */ c.jsx("h2", { id: y, ref: o, tabIndex: -1, className: `${qn} ${eS}`, children: "Render monitor" }),
      g ? /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${X_}`, children: g }) : null
    ] }),
    m ? /* @__PURE__ */ c.jsx(
      EN,
      {
        run: m,
        studioRun: s,
        estimate: a.estimate,
        signals: a.signals,
        onFocusMonitor: a.onFocusMonitor,
        onReuseSeed: a.onReuseSeed,
        onLoadSettings: a.onLoadSettings
      }
    ) : /* @__PURE__ */ c.jsx(
      AN,
      {
        plannedSegments: r,
        carry: ep(a.joinMode, a.contextFrames),
        loading: g !== null && h === null
      }
    ),
    h ? /* @__PURE__ */ c.jsx(Bn, { tone: "error", children: h }) : null,
    g && !m && h ? /* @__PURE__ */ c.jsx("button", { type: "button", className: $e.ghost, onClick: s.dismiss, children: "Clear" }) : null
  ] });
}
function MN(a, s) {
  return a <= 1 ? "The next run renders 1 segment." : `The next run renders ${a} segments, each ${s}.`;
}
function AN({ plannedSegments: a, carry: s, loading: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: $_, children: [
    /* @__PURE__ */ c.jsx("div", { className: V_, "aria-hidden": "true", children: Array.from({ length: a }, (o, m) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ c.jsx("span", { className: Q_ }, m)
    )) }),
    /* @__PURE__ */ c.jsx("p", { className: Z_, children: r ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ c.jsx("p", { className: Ft, children: r ? "Fetching its status from the host." : MN(a, s) })
  ] });
}
var ON = "ozeyh60", CN = "ozeyh61";
function DN(a, s, r) {
  const o = Aa(a);
  if (o !== null && Ts(o, a.segment_count)) return `${a.status} · all segments done · finish available`;
  if (o !== null) return `${a.status} at segment ${o + 1}/${a.segment_count} · resumable`;
  const m = _p(a), g = xp(a, s, r.segmentMs, r.finishingMs);
  return [
    `SEG ${Uo(a)}/${a.segment_count}`,
    m ? `step ${m.step}/${m.total}` : null,
    g !== null ? vp(g, s) : a.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function zN({ run: a, estimate: s, onView: r }) {
  const o = a !== void 0 && !Tt(a.status), m = Rs(o);
  return !a || !(o || Aa(a) !== null) ? null : /* @__PURE__ */ c.jsxs("div", { className: ON, children: [
    /* @__PURE__ */ c.jsx("span", { className: Ma[o ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsx("span", { className: CN, children: DN(a, m, s) }),
    /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.ghost, onClick: r, children: [
      /* @__PURE__ */ c.jsx(De, { name: "south" }),
      "View"
    ] })
  ] });
}
const UN = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function wN(a, s) {
  return a === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${s}).` : "The same seed with the same settings reproduces the same shot.";
}
function HN({ value: a, onChange: s }) {
  const r = E.useId(), o = E.useId(), [m, g] = E.useState(String(a.seed));
  E.useEffect(() => g(String(a.seed)), [a.seed]);
  const h = k1(m), y = h === null, p = a.seedMode === "new", v = () => {
    h === null ? g(String(a.seed)) : h !== a.seed && s({ seed: h });
  };
  return /* @__PURE__ */ c.jsxs("div", { className: Yx, children: [
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: r, children: "Seed" }),
      /* @__PURE__ */ c.jsxs("div", { className: hb, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: r,
            className: `${dp} ${kx}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: m,
            disabled: p,
            "aria-invalid": y,
            "aria-describedby": o,
            onChange: (_) => g(_.target.value),
            onBlur: v,
            onKeyDown: (_) => {
              _.key === "Enter" && v();
            }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: $e.ghost,
            disabled: p,
            onClick: () => s({ seed: np() }),
            children: [
              /* @__PURE__ */ c.jsx(De, { name: "casino" }),
              "Randomize"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("span", { className: sl, children: "Each render" }),
      /* @__PURE__ */ c.jsx(
        cl,
        {
          label: "Seed for each render",
          options: UN,
          value: a.seedMode,
          onChange: (_) => s({ seedMode: _ })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: o, className: y && !p ? Xx : jp, children: y && !p ? `Use a whole number from 0 to ${Ns}.` : wN(a.seedMode, a.seed) })
  ] });
}
var BN = "_1qpxnsx0", qN = "_1qpxnsx1", LN = "_1qpxnsx2", Ag = "_1qpxnsx3", GN = "_1qpxnsx4", YN = "_1qpxnsx5", kN = "_1qpxnsx6", XN = "_1qpxnsx7", $N = "_1qpxnsx8";
const VN = 440, QN = 240;
function ZN(a, s) {
  const o = Math.round((s ? QN : VN) * a.width / a.height);
  return { aspectRatio: `${a.width} / ${a.height}`, width: `min(100%, ${o}px)` };
}
function KN(a) {
  return ps.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > Ai ? `Image exceeds the ${Ai / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function FN(a) {
  const s = a.composedPath()[0];
  return s instanceof HTMLElement ? s.isContentEditable || s.tagName === "INPUT" || s.tagName === "TEXTAREA" : !1;
}
function JN(a, s) {
  const r = a.axis === "sides" ? "the sides" : "the top and bottom";
  return s.auto ? `Trims ${a.percent}% from ${r}. The viewfinder shows exactly what is kept.` : `Crops ${a.percent}% from ${r} to fill ${s.aspect}. Choose Match source to keep more of the image.`;
}
function WN(a, s, r) {
  return a ? "Uploading…" : s ? "Drop to use as the first frame" : r ? "Image attached · click to replace" : "Add the first frame";
}
const Up = "nexus.ltx23.studio.source", IN = 480;
function Bo(a) {
  if (a === null) return null;
  try {
    const s = globalThis.localStorage?.getItem(Up), r = s ? JSON.parse(s) : null;
    return r?.artifactId === a && typeof r.dataUrl == "string" ? r : null;
  } catch {
    return null;
  }
}
function PN(a) {
  try {
    globalThis.localStorage?.setItem(Up, JSON.stringify(a));
  } catch {
  }
}
async function ej(a) {
  const s = await createImageBitmap(a), r = Math.min(1, IN / Math.max(s.width, s.height)), o = document.createElement("canvas");
  o.width = Math.max(1, Math.round(s.width * r)), o.height = Math.max(1, Math.round(s.height * r)), o.getContext("2d")?.drawImage(s, 0, 0, o.width, o.height);
  const m = { dataUrl: o.toDataURL("image/jpeg", 0.82), width: s.width, height: s.height };
  return s.close(), m;
}
function tj(a, s) {
  return new Promise((r) => {
    const o = new Image();
    o.onload = () => {
      const m = Math.min(1, s / Math.max(o.naturalWidth, o.naturalHeight, 1)), g = document.createElement("canvas");
      g.width = Math.max(1, Math.round(o.naturalWidth * m)), g.height = Math.max(1, Math.round(o.naturalHeight * m));
      const h = g.getContext("2d");
      if (!h) return r(null);
      h.drawImage(o, 0, 0, g.width, g.height), r(g.toDataURL("image/jpeg", 0.72));
    }, o.onerror = () => r(null), o.src = a;
  });
}
const lj = 5;
function nj({ artifactId: a, frame: s, onChange: r, onDims: o, children: m }) {
  const g = E.useId(), h = E.useRef(null), [y, p] = E.useState(() => Bo(a)), [v, _] = E.useState(!1), [A, j] = E.useState(null), [C, B] = E.useState(!1), [G, K] = E.useState(null), P = E.useCallback(
    async (I) => {
      const L = KN(I);
      if (L !== null) {
        j(L);
        return;
      }
      _(!0), j(null);
      try {
        const [W, Q] = await Promise.all([ej(I), dt.uploadInputImage(I)]), ce = { ...W, artifactId: Q.artifact_id, fileName: I.name };
        PN(ce), p(ce), r(Q.artifact_id, { width: W.width, height: W.height });
      } catch (W) {
        j(W instanceof Error ? W.message : String(W));
      } finally {
        _(!1);
      }
    },
    [r]
  );
  E.useEffect(() => {
    const I = (L) => {
      if (v || FN(L)) return;
      const Q = [...L.clipboardData?.items ?? []].find(
        (ce) => ce.kind === "file" && ce.type.startsWith("image/")
      )?.getAsFile();
      Q && (L.preventDefault(), P(Q));
    };
    return window.addEventListener("paste", I), () => window.removeEventListener("paste", I);
  }, [P, v]);
  const q = (I) => {
    I.preventDefault(), B(!1);
    const L = I.dataTransfer.files?.[0];
    L && P(L);
  }, te = y !== null && y.artifactId === a ? y : null, X = G?.artifactId === a ? G : null, le = a && !te && !X?.failed ? Yg(a) : null, ae = te ?? X?.dims ?? null, V = ae ? M1(s, ae) : null;
  return /* @__PURE__ */ c.jsxs(
    js,
    {
      index: "01",
      title: "Source frame",
      aside: /* @__PURE__ */ c.jsx("span", { className: `${Ie} ${BN}`, children: `${s.width}×${s.height}` }),
      children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            ref: h,
            id: g,
            className: Ra,
            type: "file",
            tabIndex: -1,
            accept: ps.join(","),
            onChange: (I) => {
              const L = I.target.files?.[0];
              I.target.value = "", L && P(L);
            }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: `${qN} ${C ? LN : ""}`,
            style: ZN(s, te === null && le === null),
            onClick: () => h.current?.click(),
            onDragOver: (I) => {
              I.preventDefault(), B(!0);
            },
            onDragLeave: () => B(!1),
            onDrop: q,
            "aria-busy": v,
            "aria-label": a ? "Replace source image" : "Upload source image",
            children: [
              te ? /* @__PURE__ */ c.jsx("img", { className: Ag, src: te.dataUrl, alt: `Source frame ${te.fileName}` }) : le && a ? /* @__PURE__ */ c.jsx(
                "img",
                {
                  className: Ag,
                  src: le,
                  alt: "Source frame from the loaded render",
                  onLoad: (I) => {
                    const L = { width: I.currentTarget.naturalWidth, height: I.currentTarget.naturalHeight };
                    K({ artifactId: a, dims: L, failed: !1 }), o?.(L);
                  },
                  onError: () => K({ artifactId: a, dims: null, failed: !0 })
                }
              ) : /* @__PURE__ */ c.jsxs("span", { className: YN, children: [
                /* @__PURE__ */ c.jsx(De, { name: a ? "image" : "add_photo_alternate" }),
                /* @__PURE__ */ c.jsx("strong", { children: WN(v, C, a) }),
                /* @__PURE__ */ c.jsx("span", { className: kN, children: "PNG · JPEG · WEBP · drop, paste or click" })
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: GN, "aria-hidden": "true" })
            ]
          }
        ),
        a ? /* @__PURE__ */ c.jsxs("div", { className: XN, children: [
          /* @__PURE__ */ c.jsxs("span", { className: `${Ie} ${$N}`, children: [
            te ? `${te.fileName} · ${te.width}×${te.height}` : a,
            !te && X?.dims ? ` · ${X.dims.width}×${X.dims.height}` : ""
          ] }),
          V ? /* @__PURE__ */ c.jsx(aj, { crop: V }) : null,
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.quiet, onClick: () => r(null, null), children: [
            /* @__PURE__ */ c.jsx(De, { name: "close" }),
            "Remove"
          ] })
        ] }) : null,
        V?.axis ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: JN(V, s) }) : null,
        m,
        A ? /* @__PURE__ */ c.jsx(Bn, { tone: "error", children: A }) : null
      ]
    }
  );
}
function aj({ crop: a }) {
  const s = a.percent > lj;
  return /* @__PURE__ */ c.jsxs("span", { className: fs, children: [
    /* @__PURE__ */ c.jsx("span", { className: Ma[s ? "warn" : "ok"], "aria-hidden": "true" }),
    a.axis ? `crops ${a.percent}%` : "fills frame"
  ] });
}
function ij({ readiness: a, joinMode: s, contextFrames: r, viewSwitch: o }) {
  return /* @__PURE__ */ c.jsxs("header", { className: DS, children: [
    /* @__PURE__ */ c.jsxs("div", { className: zS, children: [
      /* @__PURE__ */ c.jsx("span", { className: qn, children: "nexus.video.ltx23 · long image-to-video" }),
      o
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: US, children: [
      /* @__PURE__ */ c.jsxs("h1", { className: wS, children: [
        "LTX-2.5 Long I2V ",
        /* @__PURE__ */ c.jsx("span", { className: HS, children: "Studio" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: BS, children: [
        "One source frame, one direction, chained into a single shot: ",
        Ta,
        " s segments, each",
        " ",
        ep(s, r),
        ", rendered with the recommended LTX-2.5 recipe tuned for smooth long shots."
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(KS, { readiness: a })
  ] });
}
const wp = "LTX studio", Hp = "nexus.ltx23.studio.notify";
function So() {
  return typeof Notification > "u" ? null : Notification;
}
function uj() {
  try {
    return globalThis.localStorage?.getItem(Hp) === "1";
  } catch {
    return !1;
  }
}
function Og(a) {
  try {
    globalThis.localStorage?.setItem(Hp, a ? "1" : "0");
  } catch {
    return;
  }
}
function Cg(a) {
  const s = So();
  return s ? s.permission === "denied" ? "blocked" : a && s.permission === "granted" ? "on" : "off" : "unsupported";
}
function sj(a) {
  const s = E.useRef(null);
  E.useEffect(() => {
    s.current === null && (s.current = document.title), document.title = a ? Np(a, wp) : s.current;
  }, [a]), E.useEffect(
    () => () => {
      s.current !== null && (document.title = s.current);
    },
    []
  );
}
function cj(a, s) {
  sj(a);
  const [r, o] = E.useState(uj), [, m] = E.useState(0), g = E.useRef(null);
  E.useEffect(() => {
    const y = g.current?.id === a?.id ? g.current?.status : void 0;
    if (g.current = a ? { id: a.id, status: a.status } : null, !a || !Tx(y, a.status) || Cg(r) !== "on") return;
    const p = So();
    p && new p(`${Np(a, wp)}`, { body: s, tag: `ltx25-${a.id}` });
  }, [a, r, s]);
  const h = E.useCallback(() => {
    const y = So();
    if (y) {
      if (r && y.permission === "granted") {
        Og(!1), o(!1);
        return;
      }
      y.requestPermission().then((p) => {
        const v = p === "granted";
        Og(v), o(v), m((_) => _ + 1);
      });
    }
  }, [r]);
  return { notify: Cg(r), toggleNotify: h };
}
const rj = "Rendered by the legacy LTX-2.3 path, so it is view only here.", oj = "This run did not record its settings, so the form was left as it was.";
function Bp(a) {
  return a.runtime_profile && !Oo(a.runtime_profile) ? rj : a.request ? null : oj;
}
function fj(a, s, r, o) {
  const [m, g] = E.useState(null), [h, y] = E.useState(null);
  E.useEffect(() => {
    if (!m || !a || a.id !== m) return;
    g(null);
    const v = Bp(a), _ = a.request?.prompt ?? "";
    if (v || !a.request) {
      y({ runId: a.id, prompt: _, previous: null, failure: v });
      return;
    }
    const A = { ...a.request, width: a.request.width ?? a.width, height: a.request.height ?? a.height };
    y({ runId: a.id, prompt: _, previous: { state: s, dims: r }, failure: null }), o(ub(A, s), null);
  }, [m, a, s, r, o]);
  const p = E.useCallback(() => {
    h?.previous && o(h.previous.state, h.previous.dims), y(null);
  }, [h, o]);
  return { notice: h, request: g, undo: p, dismiss: () => y(null) };
}
function dj() {
  const [a, s] = E.useState(() => gS());
  E.useEffect(() => pS(a), [a]);
  const r = E.useCallback((g) => s((h) => fS(h, g)), []), o = E.useCallback(
    (g, h) => s((y) => mS(y, g, h)),
    []
  ), m = E.useCallback((g) => s((h) => hS(h, g)), []);
  return { list: a, record: r, patch: o, forget: m };
}
const mj = 15e3, hj = 96;
function gj() {
  const [a, s] = E.useState(Mx), [r, o] = E.useState(!1), [m, g] = E.useState(null), h = E.useRef(!1), [y, p] = E.useState(null), [v, _] = E.useState(0), A = dj(), { data: j, error: C, mutate: B } = Dl(
    gx(a, v),
    () => dt.getRender(a ?? ""),
    { refreshInterval: hx, revalidateOnFocus: !1, keepPreviousData: !0 }
  ), G = j && j.id === a ? j : void 0, K = G?.segment_count;
  E.useEffect(() => Ax(a), [a]), E.useEffect(() => {
    if (m === null) return;
    if (G && !Tt(G.status)) {
      h.current = !1, g(null);
      return;
    }
    const W = window.setTimeout(() => {
      h.current = !1, g(null);
    }, mj);
    return () => window.clearTimeout(W);
  }, [G, m]);
  const { record: P, patch: q, list: te } = A;
  E.useEffect(() => {
    G && G.id === a && !te.some((W) => W.id === G.id) && P(dS(G));
  }, [G, a, te, P]);
  const X = E.useCallback(
    async (W, Q) => {
      o(!0), p(null);
      try {
        const ce = await dt.createRender(W), { thumbSource: nt, ...Ge } = Q;
        return P({ ...Ge, prompt: Ho(Ge.prompt), id: ce.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), s(ce.id), nt && tj(nt, hj).then((Ze) => Ze && q(ce.id, { thumb: Ze })), !0;
      } catch (ce) {
        return p(`Could not start the render: ${Hn(ce)}`), !1;
      } finally {
        o(!1);
      }
    },
    [P, q]
  ), le = E.useCallback(async () => {
    if (!a) return "No render is being watched.";
    p(null);
    try {
      return await dt.cancel(a), B(), null;
    } catch (W) {
      return Hn(W);
    }
  }, [a, B]), ae = E.useCallback(
    async (W) => {
      if (!(!a || h.current)) {
        h.current = !0, g(W), p(null);
        try {
          await dt.retrySegment(a, W), _((Q) => Q + 1);
        } catch (Q) {
          const ce = K !== void 0 && Ts(W, K);
          ce && Hn(Q).startsWith("409") ? p(vx) : p(`${ce ? "Finish" : `Resume from segment ${W + 1}`} failed: ${Hn(Q)}`), h.current = !1, g(null);
        }
      }
    },
    [a, K]
  ), V = E.useCallback((W) => {
    h.current = !1, g(null), p(null), s(W), _((Q) => Q + 1);
  }, []), I = E.useCallback(() => {
    s(null), p(null);
  }, []), L = C && !G ? `Could not load render ${a}: ${Hn(C)}` : null;
  return {
    runId: a,
    run: G,
    current: te.find((W) => W.id === a) ?? null,
    recent: te,
    submitting: r,
    resumingIndex: m,
    error: y ?? L,
    busy: r || a !== null && (G === void 0 ? !C : !Tt(G.status)),
    submit: X,
    cancel: le,
    resume: ae,
    attach: V,
    forget: A.forget,
    dismiss: I
  };
}
const pj = 6e4;
function qo(a) {
  return (a.low + a.high) / 2 * pj;
}
function qp(a, s) {
  return a > 0 ? qo(s) / a : 0;
}
function vj(a, s) {
  const r = _s(a.durationSeconds), o = Vg(a.aspect, a.tier, s), m = Ao(a, o), g = a.upscale && po(o, a.upscaleTarget), h = Kg(r.segmentCount, {
    rife: a.rife,
    upscale: g,
    frame: o,
    outputFps: a.outputFps,
    upscaleTarget: a.upscaleTarget,
    joinMode: a.joinMode
  }), y = [
    `${r.segmentCount} seg`,
    `${r.actualSeconds.toFixed(1)} s`,
    `${m.width}×${m.height} @ ${m.fps} fps${o.tier === "draft" ? " draft" : ""}`
  ].join(" · ");
  return {
    plan: r,
    frame: o,
    spec: m,
    phases: h,
    eta: h.total,
    extendCost: D1(r.segmentCount, o),
    upscaleOn: g,
    segmentMs: qp(r.segmentCount, h.segments),
    finishingMs: qo(h.finishing),
    summary: y
  };
}
const yj = 2160;
function bj(a, s) {
  const r = s?.frame ?? { width: a.width, height: a.height }, o = s?.output ?? { width: a.width, height: a.height, fps: a.output_fps }, m = o.width !== r.width || o.height !== r.height, g = Kg(a.segment_count, {
    rife: o.fps > fn,
    upscale: m,
    frame: r,
    outputFps: o.fps,
    upscaleTarget: Math.min(o.width, o.height) >= yj ? "2160p" : "1080p",
    joinMode: a.request?.advanced?.join_mode ?? Fg
  });
  return { segmentMs: qp(a.segment_count, g.segments), finishingMs: qo(g.finishing) };
}
function xj(a, s, r) {
  const o = [];
  return r ? ["Rendering · edits here apply to the next render"] : (a.imageArtifactId || o.push("Add a source frame"), a.prompt.trim() || o.push("Write a prompt"), s === "missing" && o.push("Install the runtime"), s === "installing" && o.push("Runtime is installing"), o);
}
function Sj(a, s) {
  return a === "degraded" ? `Runtime reports: ${s || "unhealthy"}. The render may fail.` : a === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function _j(a, s, r, o) {
  const m = Nx(a);
  if (s || !a || m.kind !== "resume") return null;
  const g = r === "missing" ? "Install the runtime to resume" : r === "installing" ? "Runtime is installing" : null;
  return { index: m.index, finalize: Ts(m.index, a.segment_count), finished: a.completed_segments, pending: o !== null, blocked: g };
}
const Nj = 3e4;
function jj(a) {
  const s = Bo(a);
  return s ? { width: s.width, height: s.height } : null;
}
function Ej({ viewSwitch: a }) {
  const [s, r] = E.useState(() => tb()), [o, m] = E.useState(() => jj(s.imageArtifactId)), g = VS(), h = gj(), y = cj(h.run, h.current?.prompt || "LTX-2.5 render"), p = E.useRef(null), v = Rs(!0, Nj);
  E.useEffect(() => lb(s), [s]);
  const _ = E.useCallback((L) => r((W) => ({ ...W, ...L })), []), A = E.useCallback((L, W) => {
    r(L), m(W);
  }, []), j = fj(h.run, s, o, A), { attach: C } = h, { request: B } = j, G = E.useCallback(
    (L) => {
      C(L.id), L.legacy || B(L.id);
    },
    [C, B]
  ), K = h.run, P = K && !Bp(K) ? () => B(K.id) : void 0, q = vj(s, o), te = xj(s, g.state, h.busy), X = _j(h.run, h.busy, g.state, h.resumingIndex), le = h.run ? bj(h.run, h.current) : { segmentMs: q.segmentMs, finishingMs: q.finishingMs }, ae = E.useCallback((L) => {
    const W = p.current;
    W && (W.focus({ preventScroll: !0 }), L && W.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), V = E.useCallback(async () => {
    if (te.length > 0 || h.submitting) return;
    const L = X1(s);
    L !== s.seed && _({ seed: L });
    const { frame: W, spec: Q, plan: ce } = q;
    await h.submit(I1({ ...s, seed: L }, o), {
      prompt: s.prompt,
      seconds: ce.actualSeconds,
      frame: { width: W.width, height: W.height },
      output: { width: Q.width, height: Q.height, fps: Q.fps },
      seed: L,
      thumbSource: Bo(s.imageArtifactId)?.dataUrl ?? null
    }) && ae(!1);
  }, [te.length, q, ae, _, o, s, h]), I = E.useCallback(() => {
    !X || X.pending || X.blocked || h.resume(X.index).then(() => ae(!1));
  }, [ae, X, h]);
  return /* @__PURE__ */ c.jsxs("div", { className: rp, children: [
    /* @__PURE__ */ c.jsx(
      ij,
      {
        readiness: g,
        joinMode: s.joinMode,
        contextFrames: s.extendContextFrames,
        viewSwitch: a
      }
    ),
    /* @__PURE__ */ c.jsx(zN, { run: h.run, estimate: le, onView: () => ae(!0) }),
    /* @__PURE__ */ c.jsxs("div", { className: cb, children: [
      /* @__PURE__ */ c.jsxs("div", { className: rb, children: [
        j.notice ? /* @__PURE__ */ c.jsx(yS, { notice: j.notice, onUndo: j.undo, onDismiss: j.dismiss }) : null,
        /* @__PURE__ */ c.jsx(
          nj,
          {
            artifactId: s.imageArtifactId,
            frame: q.frame,
            onChange: (L, W) => {
              m(W), _({ imageArtifactId: L });
            },
            onDims: m,
            children: /* @__PURE__ */ c.jsx(ex, { frame: q.frame, source: o, onChange: _ })
          }
        ),
        /* @__PURE__ */ c.jsx(
          d_,
          {
            prompt: s.prompt,
            overrides: s.overrides,
            segmentCount: q.plan.segmentCount,
            onPrompt: (L) => _({ prompt: L }),
            onOverrides: (L) => _({ overrides: L }),
            onSubmitShortcut: X ? I : () => void V()
          }
        ),
        /* @__PURE__ */ c.jsxs(
          Px,
          {
            durationSeconds: s.durationSeconds,
            phases: q.phases,
            now: v,
            onDuration: (L) => _({ durationSeconds: L }),
            children: [
              /* @__PURE__ */ c.jsx(
                Fx,
                {
                  joinMode: s.joinMode,
                  segmentCount: q.plan.segmentCount,
                  extendCost: q.extendCost,
                  onChange: (L) => _({ joinMode: L })
                }
              ),
              /* @__PURE__ */ c.jsx(HN, { value: s, onChange: _ })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx(
          OS,
          {
            value: s,
            frame: q.frame,
            segmentCount: q.plan.segmentCount,
            eta: gp(q.eta, q.phases.finishing),
            onChange: _
          }
        ),
        /* @__PURE__ */ c.jsx(Xb, { value: s, onChange: _ }),
        /* @__PURE__ */ c.jsx(
          Dx,
          {
            summary: q.summary,
            eta: pp(q.eta, v, q.phases.finishing),
            blockers: te,
            warning: Sj(g.state, g.summary?.status_message),
            submitting: h.submitting,
            resume: X,
            onGenerate: () => void V(),
            onResume: I
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: ob, children: [
        /* @__PURE__ */ c.jsx(
          RN,
          {
            studioRun: h,
            plannedSegments: q.plan.segmentCount,
            joinMode: s.joinMode,
            contextFrames: s.extendContextFrames,
            estimate: le,
            signals: y,
            headingRef: p,
            onFocusMonitor: () => ae(!1),
            onReuseSeed: (L) => _({ seed: L, seedMode: "keep" }),
            onLoadSettings: P
          }
        ),
        /* @__PURE__ */ c.jsx(q_, { studioRun: h, onOpen: G })
      ] })
    ] })
  ] });
}
var Tj = "ozy5by0", Rj = "ozy5by1", Mj = "ozy5by2", Aj = "ozy5by3", Oj = "ozy5by4";
function Cj() {
  try {
    return globalThis.localStorage?.removeItem(Co), !0;
  } catch {
    return !1;
  }
}
class Dj extends E.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(s) {
    return { error: s instanceof Error ? s : new Error(String(s)) };
  }
  componentDidCatch(s, r) {
    console.error("LTX-2.5 studio crashed", s, r.componentStack);
  }
  reset = () => {
    Cj() ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: s, resetFailed: r } = this.state;
    return s ? /* @__PURE__ */ c.jsx("div", { className: rp, children: /* @__PURE__ */ c.jsxs("section", { className: Tj, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ c.jsx("span", { className: qn, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ c.jsx("h1", { id: "ltx25-studio-crash-title", className: Rj, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ c.jsx("p", { className: Mj, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ c.jsx("pre", { className: Aj, children: s.message || s.name }),
      r ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ c.jsxs("div", { className: Oj, children: [
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.accent, onClick: this.reset, children: [
          /* @__PURE__ */ c.jsx(De, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: $e.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ c.jsx(De, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
const Lp = "nexus.ltx23.view";
function zj() {
  try {
    return globalThis.localStorage?.getItem(Lp) === "legacy" ? "legacy" : "studio";
  } catch {
    return "studio";
  }
}
function Uj(a) {
  try {
    globalThis.localStorage?.setItem(Lp, a);
  } catch {
  }
}
function wj({ view: a, onChange: s }) {
  const r = a === "legacy", o = /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      className: $e.quiet,
      "aria-pressed": r,
      onClick: () => s(r ? "studio" : "legacy"),
      children: [
        /* @__PURE__ */ c.jsx(De, { name: r ? "movie" : "history" }),
        r ? "Back to LTX-2.5 studio" : "Legacy LTX-2.3"
      ]
    }
  );
  return r ? /* @__PURE__ */ c.jsxs("nav", { className: kS, "aria-label": "Generator view", children: [
    /* @__PURE__ */ c.jsx("span", { className: qn, children: "legacy ltx-2.3 form" }),
    o
  ] }) : o;
}
const Hj = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function Bj() {
  const [a, s] = E.useState(zj), r = E.useCallback((m) => {
    Uj(m), s(m);
  }, []), o = /* @__PURE__ */ c.jsx(wj, { view: a, onChange: r });
  return a === "studio" ? /* @__PURE__ */ c.jsx(Dj, { onOpenLegacy: () => r("legacy"), children: /* @__PURE__ */ c.jsx(Ej, { viewSwitch: o }) }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    o,
    /* @__PURE__ */ c.jsx(qj, {})
  ] });
}
function qj() {
  const [a, s] = E.useState(Hj), [r, o] = E.useState(null), [m, g] = E.useState(null), [h, y] = E.useState(!1), [p, v] = E.useState(null), [_, A] = E.useState(null), [j, C] = E.useState(!1), [B, G] = E.useState(!1), [K, P] = E.useState(
    null
  ), [q, te] = E.useState(null), { data: X } = Dl(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: le, mutate: ae } = Dl(
    p ? `ltx:renders:${p}` : null,
    () => p ? dt.getRender(p) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (Q) => Q ? Q.status === "completed" || Q.status === "failed" || Q.status === "cancelled" ? 0 : 2e3 : 1e3
    }
  ), V = E.useCallback(async () => {
    y(!0), g(null);
    try {
      const Q = await dt.plan(a);
      o(Q);
    } catch (Q) {
      g(Q instanceof Error ? Q.message : String(Q)), o(null);
    } finally {
      y(!1);
    }
  }, [a]), I = E.useCallback(async () => {
    C(!0), A(null);
    try {
      const Q = await dt.createRender(a);
      v(Q.id), ae();
    } catch (Q) {
      A(Q instanceof Error ? Q.message : String(Q));
    } finally {
      C(!1);
    }
  }, [a, ae]), L = E.useCallback(async () => {
    if (!(!p || B)) {
      G(!0), A(null);
      try {
        await dt.cancel(p), ae();
      } catch (Q) {
        A(
          `Cancel failed: ${Q instanceof Error ? Q.message : String(Q)}`
        );
      } finally {
        G(!1);
      }
    }
  }, [p, B, ae]), W = E.useCallback(
    async (Q) => {
      if (!(!p || K !== null)) {
        P(Q), te(null);
        try {
          await dt.retrySegment(p, Q), ae();
        } catch (ce) {
          te(
            `Retry of segment ${Q + 1} failed: ${ce instanceof Error ? ce.message : String(ce)}`
          );
        } finally {
          P(null);
        }
      }
    },
    [p, K, ae]
  );
  return /* @__PURE__ */ c.jsxs("div", { className: Iy, children: [
    /* @__PURE__ */ c.jsx("div", { className: p1, children: /* @__PURE__ */ c.jsx(
      Lj,
      {
        draft: a,
        onChange: s,
        profiles: X ?? [],
        onPlan: V,
        onSubmit: I,
        planning: h,
        submitting: j,
        plan: r,
        planError: m,
        submitError: _
      }
    ) }),
    /* @__PURE__ */ c.jsx(
      Kj,
      {
        run: le ?? null,
        onCancel: L,
        cancelling: B,
        onRetrySegment: W,
        retryingSegmentIndex: K,
        retryError: q
      }
    )
  ] });
}
function Lj({
  draft: a,
  onChange: s,
  profiles: r,
  onPlan: o,
  onSubmit: m,
  planning: g,
  submitting: h,
  plan: y,
  planError: p,
  submitError: v
}) {
  const _ = E.useCallback(
    (j, C) => s({ ...a, [j]: C }),
    [a, s]
  ), A = E.useCallback(
    (j) => {
      j.preventDefault(), !(h || a.prompt.trim().length === 0) && m();
    },
    [h, a.prompt, m]
  );
  return /* @__PURE__ */ c.jsxs("form", { className: Oi, onSubmit: A, noValidate: !0, children: [
    /* @__PURE__ */ c.jsx("h2", { className: cs, children: "LTX 2.3 Video Generator" }),
    /* @__PURE__ */ c.jsx("p", { className: Py, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ c.jsx("div", { className: xe, children: /* @__PURE__ */ c.jsx(
      N1,
      {
        artifactId: a.input_image_artifact_id,
        onChange: (j) => _("input_image_artifact_id", j)
      }
    ) }),
    /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-prompt", children: "Prompt" }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          id: "ltx-prompt",
          className: kg,
          value: a.prompt,
          onChange: (j) => _("prompt", j.target.value),
          placeholder: "describe the scene…"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-neg", children: "Negative prompt (optional)" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: "ltx-neg",
          className: Ue,
          value: a.negative_prompt ?? "",
          onChange: (j) => _(
            "negative_prompt",
            j.target.value.length > 0 ? j.target.value : void 0
          ),
          placeholder: "flicker, watermark, distortion…"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-character", children: "Character anchor (optional)" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: "ltx-character",
          className: Ue,
          value: a.character_prompt ?? "",
          onChange: (j) => _(
            "character_prompt",
            j.target.value.length > 0 ? j.target.value : void 0
          ),
          placeholder: "a woman in a red coat, short black hair, brown eyes"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: ue, children: "Prepended to every scene's prompt; combined with image conditioning to keep characters consistent across cuts." })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-style", children: "Style anchor (optional)" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: "ltx-style",
          className: Ue,
          value: a.style_prompt ?? "",
          onChange: (j) => _(
            "style_prompt",
            j.target.value.length > 0 ? j.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: ue, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ c.jsx($j, { draft: a, update: _ }),
    /* @__PURE__ */ c.jsxs("div", { className: Ci, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-duration",
            className: Ue,
            type: "number",
            min: 1,
            max: 300,
            value: a.duration_seconds,
            onChange: (j) => {
              const C = Number(j.target.value);
              Number.isFinite(C) && _(
                "duration_seconds",
                Math.max(1, Math.min(300, C))
              );
            }
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-seed", children: "Seed (optional)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-seed",
            className: Ue,
            type: "number",
            value: a.seed ?? "",
            onChange: (j) => {
              const C = j.target.value;
              if (C === "") {
                _("seed", void 0);
                return;
              }
              const B = Number(C);
              Number.isFinite(B) && _("seed", B);
            },
            placeholder: "leave blank for random"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ci, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-runtime", children: "Runtime" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-runtime",
            className: tg,
            value: a.runtime_profile,
            onChange: (j) => _(
              "runtime_profile",
              j.target.value
            ),
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "auto", children: "Auto (recommended)" }),
              /* @__PURE__ */ c.jsx("option", { value: "rtx40-fp8", children: "RTX 40 FP8" }),
              /* @__PURE__ */ c.jsx("option", { value: "rtx50-fp8", children: "RTX 50 FP8 (Blackwell)" }),
              /* @__PURE__ */ c.jsx("option", { value: "rtx50-ltx25-nvfp4", children: "RTX 50 LTX-2.5 NVFP4 (Blackwell)" }),
              /* @__PURE__ */ c.jsx("option", { value: "rtx50-nvfp4", children: "RTX 50 NVFP4 (experimental)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-quality", children: "Quality" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-quality",
            className: tg,
            value: a.quality_preset,
            onChange: (j) => _("quality_preset", j.target.value),
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "draft", children: "Draft (fastest)" }),
              /* @__PURE__ */ c.jsx("option", { value: "balanced_16gb", children: "Balanced 16 GB" }),
              /* @__PURE__ */ c.jsx("option", { value: "quality_16gb", children: "Quality 16 GB" }),
              /* @__PURE__ */ c.jsx("option", { value: "high", children: "High (24 GB+)" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(Xj, { profiles: r, selected: a.runtime_profile }),
    /* @__PURE__ */ c.jsx(Gj, { selected: a.runtime_profile }),
    /* @__PURE__ */ c.jsx(Vj, { draft: a, update: _ }),
    /* @__PURE__ */ c.jsxs("div", { className: vs, children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: $g,
          onClick: o,
          disabled: g || h || a.prompt.trim().length === 0,
          children: g ? "Planning…" : "Preview plan"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "submit",
          className: Xg,
          disabled: h || a.prompt.trim().length === 0,
          "aria-busy": h,
          children: h ? "Submitting…" : "Generate video"
        }
      )
    ] }),
    p ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", children: p }) : null,
    v ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", children: v }) : null,
    y ? /* @__PURE__ */ c.jsx(Zj, { plan: y }) : null
  ] });
}
function Gj({
  selected: a
}) {
  const s = kj(a), [r, o] = E.useState(!1), [m, g] = E.useState(null), { data: h, mutate: y } = Dl(
    s ? `profile-install:${s}` : null,
    () => s ? ss.status(s) : Promise.resolve(null),
    {
      refreshInterval: (j) => j && j.in_flight ? 2e3 : 0
    }
  ), p = E.useCallback(async () => {
    if (s) {
      o(!0), g(null);
      try {
        await ss.start(s), y();
      } catch (j) {
        g(j instanceof Error ? j.message : String(j));
      } finally {
        o(!1);
      }
    }
  }, [s, y]);
  if (!s || !h) return null;
  if (h.installed)
    return /* @__PURE__ */ c.jsxs("div", { className: Di, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Runtime installed" }),
      " · ",
      h.repo
    ] });
  const v = h.in_flight || r, _ = Gp(h.phase), A = v ? _ ?? "Installing…" : "Install runtime & download weights";
  return /* @__PURE__ */ c.jsxs("div", { className: Di, children: [
    /* @__PURE__ */ c.jsx("strong", { children: "Runtime not installed" }),
    ": ",
    h.repo ?? "unknown repo",
    /* @__PURE__ */ c.jsxs("div", { className: ue, style: { marginTop: 4 }, children: [
      "Resolves the diffusers extras (torch · diffusers · accelerate) via",
      " ",
      /* @__PURE__ */ c.jsx("code", { children: "uv sync --extra diffusers" }),
      ", then downloads weights from Hugging Face into ",
      h.dest ?? "<host_data_dir>/models/…",
      "."
    ] }),
    h.last_error ? /* @__PURE__ */ c.jsxs("div", { className: ue, style: { marginTop: 4, color: "#e57373" }, children: [
      "Last error: ",
      h.last_error
    ] }) : null,
    m ? /* @__PURE__ */ c.jsx("div", { className: ue, style: { marginTop: 4, color: "#e57373" }, children: m }) : null,
    /* @__PURE__ */ c.jsx("div", { className: vs, style: { marginTop: 8 }, children: /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: Xg,
        disabled: v,
        onClick: () => void p(),
        children: A
      }
    ) }),
    /* @__PURE__ */ c.jsx(
      Yj,
      {
        phase: h.phase,
        recentProgress: h.recent_progress
      }
    )
  ] });
}
function Gp(a) {
  if (!a) return null;
  if (a.startsWith("error:")) return "Failed";
  switch (a) {
    case "starting":
      return "Starting…";
    case "resolving_deps":
      return "Resolving deps…";
    case "downloading_weights":
      return "Downloading weights…";
    case "done":
      return "Finishing…";
    default:
      return a;
  }
}
function Yj({
  phase: a,
  recentProgress: s
}) {
  if (!a && s.length === 0) return null;
  const r = Gp(a);
  return /* @__PURE__ */ c.jsxs("details", { className: ys, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: bs, children: [
      "Install progress",
      r ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
        " · ",
        r
      ] }) : null,
      s.length > 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
        " · ",
        s.length,
        " lines"
      ] }) : null
    ] }),
    s.length === 0 ? /* @__PURE__ */ c.jsx("p", { className: ue, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ c.jsx("pre", { className: S1, children: s.join(`
`) })
  ] });
}
function kj(a) {
  return a === "auto" ? null : a;
}
function Xj({
  profiles: a,
  selected: s
}) {
  if (a.length === 0) return null;
  const r = s === "auto" ? "nexus.video.ltx23.fake" : `nexus.video.ltx23.${s}`, o = a.find((g) => g.runtime_id === r);
  if (!o) return null;
  const m = o.healthy ? "ok" : "warn";
  return /* @__PURE__ */ c.jsxs("div", { className: Di, children: [
    /* @__PURE__ */ c.jsx("strong", { children: o.display_name }),
    ": ",
    o.status_message,
    o.experimental ? " (experimental)" : null
  ] });
}
function $j({
  draft: a,
  update: s
}) {
  const r = a.scenes ?? [], o = E.useRef(0), [m, g] = E.useState(
    () => r.map(() => `scene-${o.current++}`)
  );
  if (m.length !== r.length) {
    const j = m.slice(0, r.length);
    for (; j.length < r.length; )
      j.push(`scene-${o.current++}`);
    g(j);
  }
  const h = E.useCallback(
    (j, C) => {
      s("scenes", j.length > 0 ? j : void 0), g(C);
    },
    [s]
  ), y = E.useCallback(() => {
    const j = r.length > 0 ? a.duration_seconds / (r.length + 1) : a.duration_seconds;
    h(
      [
        ...r,
        { prompt: "", duration_seconds: Math.max(1, Math.round(j)) }
      ],
      [...m, `scene-${o.current++}`]
    );
  }, [r, m, h, a.duration_seconds]), p = E.useCallback(
    (j, C) => {
      const B = r.map((G, K) => {
        if (K !== j) return G;
        const P = { ...G };
        return C.prompt !== void 0 && (P.prompt = C.prompt ?? ""), C.duration_seconds !== void 0 && (C.duration_seconds === null ? delete P.duration_seconds : P.duration_seconds = C.duration_seconds), C.seed !== void 0 && (C.seed === null ? delete P.seed : P.seed = C.seed), P;
      });
      h(B, m);
    },
    [r, m, h]
  ), v = E.useCallback(
    (j) => {
      h(
        r.filter((C, B) => B !== j),
        m.filter((C, B) => B !== j)
      );
    },
    [r, m, h]
  ), _ = E.useCallback(
    (j, C) => {
      const B = j + C;
      if (B < 0 || B >= r.length) return;
      const G = r[j], K = r[B], P = m[j], q = m[B];
      if (G === void 0 || K === void 0 || P === void 0 || q === void 0)
        return;
      const te = [...r], X = [...m];
      te[j] = K, te[B] = G, X[j] = q, X[B] = P, h(te, X);
    },
    [r, m, h]
  ), A = r.reduce(
    (j, C) => j + (C.duration_seconds ?? 0),
    0
  );
  return /* @__PURE__ */ c.jsxs("details", { className: ys, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: bs, children: [
      "Scenes — ",
      r.length === 0 ? "none (single prompt)" : `${r.length} scenes`,
      A > 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
        " · ",
        A.toFixed(1),
        "s / ",
        a.duration_seconds,
        "s"
      ] }) : null
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: ue, style: { marginTop: 8 }, children: "Split the video into named scenes. Each scene's midpoint determines which prompt the corresponding segments use; scenes run consecutively in order. Leave empty to use the global prompt for the whole video." }),
    r.map((j, C) => {
      const B = m[C] ?? `scene-fallback-${C}`, G = (K) => {
        if (K === "") return null;
        const P = Number(K);
        return Number.isFinite(P) ? P : null;
      };
      return /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: Oi,
          style: { background: "rgba(0,0,0,0.18)", marginTop: 10, padding: 12 },
          children: [
            /* @__PURE__ */ c.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6
                },
                children: [
                  /* @__PURE__ */ c.jsxs("strong", { className: ue, children: [
                    "Scene ",
                    C + 1
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        className: is,
                        onClick: () => _(C, -1),
                        disabled: C === 0,
                        "aria-label": `Move scene ${C + 1} up`,
                        title: "Move up",
                        children: "↑"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        className: is,
                        onClick: () => _(C, 1),
                        disabled: C === r.length - 1,
                        "aria-label": `Move scene ${C + 1} down`,
                        title: "Move down",
                        children: "↓"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        className: is,
                        onClick: () => v(C),
                        "aria-label": `Remove scene ${C + 1}`,
                        title: "Remove scene",
                        children: "✕"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
              /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: `ltx-${B}-prompt`, children: "Scene prompt" }),
              /* @__PURE__ */ c.jsx(
                "textarea",
                {
                  id: `ltx-${B}-prompt`,
                  className: kg,
                  value: j.prompt,
                  onChange: (K) => p(C, { prompt: K.target.value }),
                  placeholder: "what happens in this scene…",
                  rows: 2
                }
              )
            ] }),
            /* @__PURE__ */ c.jsxs("div", { className: Ci, children: [
              /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
                /* @__PURE__ */ c.jsx(
                  "label",
                  {
                    className: Se,
                    htmlFor: `ltx-${B}-duration`,
                    children: "Duration (s)"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    id: `ltx-${B}-duration`,
                    className: Ue,
                    type: "number",
                    min: 1,
                    step: 0.5,
                    value: j.duration_seconds ?? "",
                    onChange: (K) => {
                      p(C, {
                        duration_seconds: G(K.target.value)
                      });
                    },
                    placeholder: "auto"
                  }
                )
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
                /* @__PURE__ */ c.jsx(
                  "label",
                  {
                    className: Se,
                    htmlFor: `ltx-${B}-seed`,
                    children: "Scene seed (optional)"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    id: `ltx-${B}-seed`,
                    className: Ue,
                    type: "number",
                    value: j.seed ?? "",
                    onChange: (K) => {
                      p(C, {
                        seed: G(K.target.value)
                      });
                    },
                    placeholder: "derived"
                  }
                )
              ] })
            ] })
          ]
        },
        B
      );
    }),
    /* @__PURE__ */ c.jsx("div", { className: vs, style: { marginTop: 10 }, children: /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: $g,
        onClick: y,
        children: "+ Add scene"
      }
    ) })
  ] });
}
function Vj({
  draft: a,
  update: s
}) {
  const r = a.advanced ?? {}, o = E.useCallback(
    (m, g) => {
      const h = { ...r };
      g == null ? delete h[m] : h[m] = g, s("advanced", Object.keys(h).length > 0 ? h : void 0);
    },
    [r, s]
  );
  return /* @__PURE__ */ c.jsxs("details", { className: ys, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: bs, children: [
      "Advanced — guidance, steps & offload",
      r.guidance_scale !== void 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
        " · cfg ",
        r.guidance_scale
      ] }) : null,
      r.num_inference_steps !== void 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
        " · ",
        r.num_inference_steps,
        " steps"
      ] }) : null,
      r.offload_mode && r.offload_mode !== "auto" ? /* @__PURE__ */ c.jsx("span", { className: ue, children: ` · offload ${r.offload_mode}` }) : null
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ci, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-cfg", children: "Guidance scale (temperature)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-cfg",
            className: Ue,
            type: "number",
            min: 1,
            max: 15,
            step: 0.5,
            value: r.guidance_scale ?? "",
            onChange: (m) => {
              const g = m.target.value;
              o(
                "guidance_scale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "4.0 (default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "1–7. Higher = stricter prompt adherence; lower = more creative drift. Distilled LTX 2.3 default is 4.0." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-steps", children: "Inference steps" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-steps",
            className: Ue,
            type: "number",
            min: 2,
            max: 50,
            step: 1,
            value: r.num_inference_steps ?? "",
            onChange: (m) => {
              const g = m.target.value;
              o(
                "num_inference_steps",
                g === "" ? void 0 : Math.round(Number(g))
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Distilled model is tuned for 8. Higher steps improve detail with ~linear wall-clock cost." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-offload-mode", children: "Offload strategy" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-offload-mode",
            className: Ue,
            value: r.offload_mode ?? "auto",
            onChange: (m) => {
              const g = m.target.value;
              o("offload_mode", g === "auto" ? void 0 : g);
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "auto", children: "Auto (profile default)" }),
              /* @__PURE__ */ c.jsx("option", { value: "none", children: "None — full GPU resident (needs 16 GB+)" }),
              /* @__PURE__ */ c.jsx("option", { value: "model", children: "Model — mid-grained offload (balanced)" }),
              /* @__PURE__ */ c.jsx("option", { value: "sequential", children: "Sequential — per-layer offload (lowest VRAM)" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "NVFP4 defaults to None; FP8 profiles default to Sequential. Pick None on a 16 GB+ card for the fastest inference." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-max-vram", children: "Max GPU VRAM (GiB)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-max-vram",
            className: Ue,
            type: "number",
            min: 4,
            max: 128,
            step: 1,
            value: r.max_gpu_vram_gib ?? "",
            onChange: (m) => {
              const g = m.target.value, h = Math.round(Number(g));
              o(
                "max_gpu_vram_gib",
                g === "" || !Number.isFinite(h) ? void 0 : h
              );
            },
            placeholder: "No cap"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Hard ceiling for model/sequential offload. Set ~1 GiB below your card (e.g. 15 on a 16 GB GPU) to stop NVFP4 spilling into shared VRAM. Ignored under None." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-scheduler", children: "Scheduler" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-scheduler",
            className: Ue,
            value: r.scheduler ?? "flow_match_euler",
            onChange: (m) => {
              const g = m.target.value;
              o(
                "scheduler",
                g === "flow_match_euler" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "flow_match_euler", children: "Flow-match Euler — distilled-LTX default" }),
              /* @__PURE__ */ c.jsx("option", { value: "flow_match_heun", children: "Flow-match Heun — ~30% slower, marginally higher quality" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Non-flow-matching schedulers (DDIM, DPM++, UniPC) are intentionally absent — they break on LTX-2.3." })
      ] }),
      /* @__PURE__ */ c.jsx(Qj, { advanced: r, setAdvanced: o })
    ] })
  ] });
}
function Qj({
  advanced: a,
  setAdvanced: s
}) {
  const { data: r } = Dl(
    "ltx:models",
    () => dt.listModels(),
    { revalidateOnFocus: !1 }
  ), o = a.component_placement ?? {}, m = o.transformer && o.transformer !== "auto" || o.vae && o.vae !== "auto" || o.text_encoder && o.text_encoder !== "auto", g = (y, p) => {
    const v = { ...o };
    p === "auto" ? delete v[y] : v[y] = p;
    const _ = Object.keys(v).length === 0 || Object.values(v).every((A) => A === "auto" || A === void 0);
    s("component_placement", _ ? void 0 : v);
  }, h = [
    o.transformer && o.transformer !== "auto" ? `T:${o.transformer}` : null,
    o.vae && o.vae !== "auto" ? `V:${o.vae}` : null,
    o.text_encoder && o.text_encoder !== "auto" ? `E:${o.text_encoder}` : null,
    a.quantization && a.quantization !== "none" ? `quant:${a.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ c.jsxs("details", { className: ys, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: bs, children: [
      "Pipeline tuning ",
      m ? "·" : "",
      " ",
      h ? /* @__PURE__ */ c.jsx("span", { className: ue, children: h }) : null
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ci, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("span", { className: Se, children: "Per-component placement" }),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Override where each pipeline component lives. Auto follows the offload preset; explicit values switch the worker away from offload hooks onto direct .to(device) placement." }),
        /* @__PURE__ */ c.jsx(
          lo,
          {
            label: "Transformer",
            value: o.transformer ?? "auto",
            onChange: (y) => g("transformer", y)
          }
        ),
        /* @__PURE__ */ c.jsx(
          lo,
          {
            label: "VAE",
            value: o.vae ?? "auto",
            onChange: (y) => g("vae", y)
          }
        ),
        /* @__PURE__ */ c.jsx(
          lo,
          {
            label: "Text encoder",
            value: o.text_encoder ?? "auto",
            onChange: (y) => g("text_encoder", y)
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-quantization", children: "Weight quantisation" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-quantization",
            className: Ue,
            value: a.quantization ?? "none",
            onChange: (y) => {
              const p = y.target.value;
              s("quantization", p === "none" ? void 0 : p);
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "none", children: "None — raw bf16 (~83 GB, 80 GB+ card)" }),
              /* @__PURE__ */ c.jsx("option", { value: "nf4", children: "NF4 (bnb 4-bit) — ~22 GB, 16 GB-card default" }),
              /* @__PURE__ */ c.jsx("option", { value: "int8", children: "INT8 (bnb 8-bit) — ~42 GB, higher fidelity" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
          "Quantises BOTH the LTX-2.3 transformer and the Gemma-3 text encoder at load. The shipped checkpoint is raw bf16 (~83 GB); nvfp4 defaults to NF4 so it runs on a 16 GB card. Requires",
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "bitsandbytes" }),
          " in the worker venv."
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-decode-timestep", children: "Decode timestep" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-decode-timestep",
            className: Ue,
            type: "number",
            min: 0,
            max: 1,
            step: 0.01,
            value: a.decode_timestep ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "decode_timestep",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.05 (pipeline default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Flow-matching trajectory decode point. 0.0–1.0. Lower → smoother motion at the cost of extra decoder work." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-image-cond-noise", children: "Image-conditioning noise" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-image-cond-noise",
            className: Ue,
            type: "number",
            min: 0,
            max: 0.3,
            step: 5e-3,
            value: a.image_cond_noise_scale ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "image_cond_noise_scale",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.025 (pipeline default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Noise injected into the segment-chaining image latent. 0.0–0.3. Lower → sharper continuity across cuts (risk of stutter); higher → more creative drift." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-guidance-rescale", children: "Guidance rescale" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-guidance-rescale",
            className: Ue,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.guidance_rescale ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "guidance_rescale",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0 (off)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Rescales CFG to avoid over-saturation when guidance scale is pushed above ~7. 0.0–1.0. Leave at 0 unless you see burnt highlights." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-decode-noise-scale", children: "Decode noise scale" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-decode-noise-scale",
            className: Ue,
            type: "number",
            min: 0,
            max: 0.5,
            step: 5e-3,
            value: a.decode_noise_scale ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "decode_noise_scale",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.025 (default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "VAE-decode noise. 0.0–0.5. Higher → grainier decode." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-condition-strength", children: "Condition strength" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-condition-strength",
            className: Ue,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.condition_strength ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "condition_strength",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.7 (default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Scene-continuation anchor. 0.0–1.0. 1.0 fully anchors to the prior tail (static); lower lets the next scene animate while keeping identity." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-condition-tail-frames", children: "Condition tail frames" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-condition-tail-frames",
            className: Ue,
            type: "number",
            min: 1,
            max: 120,
            step: 1,
            value: a.condition_tail_frames ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "condition_tail_frames",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "24 (default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Trailing frames of the previous scene fed as the next scene's video condition. 1–120. Larger = more motion context but heavier conditioned VRAM (Q6 spills >16 GB)." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-interpolation", children: "Seam interpolation" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-interpolation",
            className: Ue,
            value: a.interpolation ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "interpolation",
                p === "" ? void 0 : p
              );
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (overlap_blend)" }),
              /* @__PURE__ */ c.jsx("option", { value: "overlap_blend", children: "overlap_blend — trim + colour match (no model)" }),
              /* @__PURE__ */ c.jsx("option", { value: "film", children: "film — FILM motion bridge (Apache-2.0)" }),
              /* @__PURE__ */ c.jsx("option", { value: "rife2x", children: "rife2x — Practical-RIFE bridge" }),
              /* @__PURE__ */ c.jsx("option", { value: "none", children: "none — hard concat (legacy)" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Scene-boundary treatment. overlap_blend is the proven no-model default; film/rife add a motion-aware bridge (operator-supplied weights, graceful linear fallback)." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-seam-overlap-frames", children: "Seam overlap frames" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-seam-overlap-frames",
            className: Ue,
            type: "number",
            min: 0,
            max: 48,
            step: 1,
            value: a.seam_overlap_frames ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "seam_overlap_frames",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Frames trimmed from the re-rendered conditioned overlap. 0–48." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-seam-blend-frames", children: "Seam blend frames" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-seam-blend-frames",
            className: Ue,
            type: "number",
            min: 0,
            max: 24,
            step: 1,
            value: a.seam_blend_frames ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "seam_blend_frames",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0 / 6 for model bridges"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Transition-bridge length. 0–24. A linear bridge ghosts on motion (kept 0 for overlap_blend); model bridges default 6." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-seam-color-match", children: "Seam colour match" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-seam-color-match",
            className: Ue,
            value: a.seam_color_match === void 0 ? "" : a.seam_color_match ? "on" : "off",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "seam_color_match",
                p === "" ? void 0 : p === "on"
              );
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (on)" }),
              /* @__PURE__ */ c.jsx("option", { value: "on", children: "On — Reinhard match across boundary" }),
              /* @__PURE__ */ c.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Reinhard per-channel colour match removes the exposure/tone step at the cut." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-upscale", children: "720p two-pass upscale" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-upscale",
            className: Ue,
            value: a.upscale === void 0 ? "" : a.upscale ? "on" : "off",
            onChange: (y) => {
              const p = y.target.value;
              s("upscale", p === "" ? void 0 : p === "on");
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (off — native 768×512)" }),
              /* @__PURE__ */ c.jsx("option", { value: "on", children: "On — render then upscale to 1280×720" }),
              /* @__PURE__ */ c.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Opt-in official two-pass: render native → spatial latent upsample → tiled decode → 720p. Verified peak ≈13.5 GiB." })
      ] }),
      a.upscale === !0 && /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-upscale-mode", children: "Upscale mode" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-upscale-mode",
            className: Ue,
            value: a.upscale_mode ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "upscale_mode",
                p === "" ? void 0 : p
              );
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (two-pass — refined)" }),
              /* @__PURE__ */ c.jsx("option", { value: "two_pass", children: "Two-pass — refined (crispest; needs Q4_K_M to fit 16 GB)" }),
              /* @__PURE__ */ c.jsx("option", { value: "decoupled", children: "Decoupled — no refine (fits Q5_K_S, faster, softer)" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "Decoupled skips the transformer refine and decodes the upsampled latents directly — the only mode that fits full-frame 720p on a 16 GB card at the Q5_K_S default." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-model-id", children: "GGUF model" }),
        r && r.length === 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
          "No LTX-Video GGUF model installed. Install one from the",
          " ",
          /* @__PURE__ */ c.jsx("a", { href: Ky, children: "Model Foundry" }),
          " (search",
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF" }),
          "), then reload."
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsxs(
            "select",
            {
              id: "ltx-model-id",
              className: Ue,
              value: a.model_id ?? "",
              onChange: (y) => {
                const p = y.target.value;
                s("model_id", p === "" ? void 0 : p);
              },
              children: [
                /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (profile quant)" }),
                (r ?? []).map((y) => /* @__PURE__ */ c.jsxs("option", { value: y.basename, children: [
                  y.basename,
                  " — ",
                  y.label
                ] }, y.basename))
              ]
            }
          ),
          /* @__PURE__ */ c.jsx("span", { className: ue, children: "Per-render GGUF quant. Q5_K_S = balanced default; Q4_K_M = lighter (use for two-pass 720p); Q6_K/Q8_0 do not fit conditioned renders on a 16 GB card." })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-vae-tiling", children: "VAE tiling" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-vae-tiling",
            className: Ue,
            value: a.vae_tiling ?? "",
            onChange: (y) => {
              const p = y.target.value;
              s(
                "vae_tiling",
                p === "" ? void 0 : p
              );
            },
            children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (mandatory 16 GB tiling)" }),
              /* @__PURE__ */ c.jsx("option", { value: "aggressive", children: "Aggressive — smaller tiles, lower VAE peak" }),
              /* @__PURE__ */ c.jsx("option", { value: "off", children: "Off — only safe on >16 GB cards" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: ue, children: "VRAM↔seam tradeoff for the VAE encode/decode. Not the 720p spill lever (that is the transformer — use Decoupled or Q4_K_M). Off disables the mandatory 16 GB tiling." })
      ] })
    ] })
  ] });
}
function lo({
  label: a,
  value: s,
  onChange: r
}) {
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
        marginTop: 6
      },
      children: [
        /* @__PURE__ */ c.jsx("span", { style: { minWidth: 110, fontSize: 13 }, children: a }),
        ["auto", "cuda", "cpu"].map((o) => /* @__PURE__ */ c.jsxs(
          "label",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 13,
              cursor: "pointer"
            },
            children: [
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "radio",
                  name: `placement-${a}`,
                  value: o,
                  checked: s === o,
                  onChange: () => r(o)
                }
              ),
              o === "auto" ? "Auto" : o === "cuda" ? "GPU" : "CPU"
            ]
          },
          o
        ))
      ]
    }
  );
}
function Zj({ plan: a }) {
  const s = a.vram_risk === "safe" ? t1 : a.vram_risk === "moderate" ? l1 : a.vram_risk === "risky" ? n1 : a1;
  return /* @__PURE__ */ c.jsxs("div", { className: Oi, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ c.jsx("h3", { className: cs, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Mode" }),
      /* @__PURE__ */ c.jsx("span", { className: Un, children: a.mode })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Segments" }),
      /* @__PURE__ */ c.jsx("span", { className: Un, children: a.segment_count })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Resolution" }),
      /* @__PURE__ */ c.jsxs("span", { className: Un, children: [
        a.width,
        "×",
        a.height
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "FPS" }),
      /* @__PURE__ */ c.jsxs("span", { className: Un, children: [
        a.base_fps,
        " → ",
        a.output_fps,
        " (",
        a.interpolation,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Duration" }),
      /* @__PURE__ */ c.jsxs("span", { className: Un, children: [
        a.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "VRAM budget" }),
      /* @__PURE__ */ c.jsxs("span", { className: Un, children: [
        a.gpu_memory_budget_mb,
        " MB"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "VRAM risk" }),
      /* @__PURE__ */ c.jsx("span", { className: s, children: a.vram_risk })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Runtime" }),
      /* @__PURE__ */ c.jsx("span", { className: Un, children: a.runtime_profile })
    ] }),
    a.warnings.length > 0 ? /* @__PURE__ */ c.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: a.warnings.map((r) => /* @__PURE__ */ c.jsxs("div", { className: Di, children: [
      /* @__PURE__ */ c.jsx("strong", { children: r.code }),
      ": ",
      r.message
    ] }, r.code)) }) : null
  ] });
}
function Kj({
  run: a,
  onCancel: s,
  cancelling: r,
  onRetrySegment: o,
  retryingSegmentIndex: m,
  retryError: g
}) {
  if (!a)
    return /* @__PURE__ */ c.jsxs("section", { className: Oi, children: [
      /* @__PURE__ */ c.jsx("h2", { className: cs, children: "Output" }),
      /* @__PURE__ */ c.jsx("p", { className: g1, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const h = a.status === "completed" || a.status === "failed" || a.status === "cancelled", y = a.status !== "completed" && a.status !== "cancelled";
  return /* @__PURE__ */ c.jsxs("section", { className: Oi, children: [
    /* @__PURE__ */ c.jsxs("h2", { className: cs, children: [
      "Render ",
      l2(a.id)
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: ue, children: [
      "runtime: ",
      a.runtime_profile ?? "?",
      " · ",
      a.width,
      "×",
      a.height,
      " ·",
      " ",
      a.requested_duration_seconds.toFixed(1),
      "s"
    ] }),
    /* @__PURE__ */ c.jsx(Fj, { run: a }),
    a.error_code ? /* @__PURE__ */ c.jsxs("div", { className: zi, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ c.jsx("strong", { children: a.error_code }),
      ":",
      " ",
      a.error_message ?? "unknown error"
    ] }) : null,
    g ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", "aria-live": "polite", children: g }) : null,
    /* @__PURE__ */ c.jsx(
      Jj,
      {
        segments: a.segments,
        onRetry: y ? o : null,
        retryingSegmentIndex: m
      }
    ),
    a.status === "completed" && a.final_artifact_id ? /* @__PURE__ */ c.jsx(t2, { artifactId: a.final_artifact_id }) : null,
    h ? null : /* @__PURE__ */ c.jsx("div", { className: vs, children: /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: e1,
        onClick: s,
        disabled: r,
        "aria-busy": r,
        children: r ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function Fj({ run: a }) {
  const s = Wj(a), r = Pj(a);
  return /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13
        },
        children: [
          /* @__PURE__ */ c.jsxs("span", { children: [
            /* @__PURE__ */ c.jsx("strong", { children: a.status }),
            r,
            s ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
              " · ",
              s
            ] }) : null
          ] }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            a.completed_segments,
            "/",
            a.segment_count,
            " segments ·",
            " ",
            a.progress_percent.toFixed(0),
            "%"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ c.jsx("div", { className: o1, children: /* @__PURE__ */ c.jsx(
      "div",
      {
        className: f1,
        style: { width: `${Math.max(2, a.progress_percent)}%` }
      }
    ) })
  ] });
}
function Jj({
  segments: a,
  onRetry: s,
  retryingSegmentIndex: r
}) {
  return /* @__PURE__ */ c.jsx("div", { className: i1, children: a.map((o) => {
    const m = r === o.index, g = s !== null && o.status === "failed";
    return /* @__PURE__ */ c.jsxs("div", { className: u1, children: [
      /* @__PURE__ */ c.jsx("span", { className: e2(o.status) }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        "Segment ",
        o.index + 1,
        " · ",
        o.duration_seconds.toFixed(1),
        "s"
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: ue, children: o.status }),
      g ? /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: is,
          onClick: () => s?.(o.index),
          disabled: r !== null,
          "aria-busy": m,
          "aria-label": `Retry segment ${o.index + 1}`,
          children: m ? "Retrying…" : "Retry"
        }
      ) : null
    ] }, o.index);
  }) });
}
function Wj(a) {
  if (a.status === "completed" || a.status === "failed" || a.status === "cancelled" || a.segment_count <= 0)
    return null;
  const s = a.segments.filter(
    (h) => h.status === "completed" && h.started_at && h.completed_at
  );
  if (s.length === 0)
    return null;
  const r = s.reduce((h, y) => {
    const p = Date.parse(y.started_at), v = Date.parse(y.completed_at);
    return !Number.isFinite(p) || !Number.isFinite(v) || v <= p ? h : h + (v - p);
  }, 0);
  if (r === 0)
    return null;
  const o = r / s.length, m = a.segment_count - a.completed_segments;
  if (m <= 0)
    return null;
  const g = m * o;
  return `~${Ij(g)} remaining`;
}
function Ij(a) {
  const s = Math.round(a / 1e3);
  if (s < 60)
    return `${s}s`;
  const r = Math.floor(s / 60), o = s % 60;
  if (r < 60)
    return o === 0 ? `${r}m` : `${r}m ${o}s`;
  const m = Math.floor(r / 60), g = r % 60;
  return `${m}h ${g}m`;
}
function Pj(a) {
  if (!a.restart_count || a.restart_count <= 0)
    return null;
  const s = a.max_restart_count > 0 ? a.max_restart_count : a.restart_count, r = a.last_breach_reason?.trim(), o = r ? `VRAM supervisor breach: ${r}` : "VRAM supervisor halted this chain at least once";
  return /* @__PURE__ */ c.jsxs("span", { className: ue, "aria-live": "polite", title: o, children: [
    " · ",
    "restart ",
    a.restart_count,
    "/",
    s
  ] });
}
function e2(a) {
  switch (a) {
    case "queued":
      return lg;
    case "rendering":
      return s1;
    case "completed":
      return c1;
    case "failed":
      return r1;
    default:
      return lg;
  }
}
function t2({ artifactId: a }) {
  const s = Gg(a);
  return /* @__PURE__ */ c.jsxs("div", { className: d1, children: [
    /* @__PURE__ */ c.jsx("video", { className: m1, src: s, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: h1,
        href: s,
        download: `${a}.mp4`,
        children: "Download MP4"
      }
    ),
    /* @__PURE__ */ c.jsxs("p", { className: ue, children: [
      "artifact: ",
      a
    ] })
  ] });
}
function l2(a) {
  return a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}
const ms = "ltx23-video-app", n2 = new URL("./ltx23-video.css", import.meta.url).href;
class Yp extends HTMLElement {
  root = null;
  shadow = null;
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = hy.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(s) {
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = n2, s.appendChild(r);
  }
  paint() {
    this.root && this.root.render(
      /* @__PURE__ */ c.jsx(E.StrictMode, { children: /* @__PURE__ */ c.jsx(Bj, {}) })
    );
  }
}
customElements.get(ms) || customElements.define(ms, Yp);
function a2() {
  customElements.get(ms) || customElements.define(ms, Yp);
}
export {
  a2 as register
};
//# sourceMappingURL=ltx23-video.js.map
