function P0(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Lr = { exports: {} }, ji = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Uh;
function ey() {
  if (Uh) return ji;
  Uh = 1;
  var a = Symbol.for("react.transitional.element"), s = Symbol.for("react.fragment");
  function r(o, m, g) {
    var h = null;
    if (g !== void 0 && (h = "" + g), m.key !== void 0 && (h = "" + m.key), "key" in m) {
      g = {};
      for (var p in m)
        p !== "key" && (g[p] = m[p]);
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
var wh;
function ty() {
  return wh || (wh = 1, Lr.exports = ey()), Lr.exports;
}
var c = ty(), Gr = { exports: {} }, se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hh;
function ly() {
  if (Hh) return se;
  Hh = 1;
  var a = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), m = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), h = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), M = Symbol.for("react.activity"), N = Symbol.iterator;
  function C(S) {
    return S === null || typeof S != "object" ? null : (S = N && S[N] || S["@@iterator"], typeof S == "function" ? S : null);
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
  }, X = Object.assign, Z = {};
  function K(S, w, G) {
    this.props = S, this.context = w, this.refs = Z, this.updater = G || B;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(S, w) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, w, "setState");
  }, K.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function q() {
  }
  q.prototype = K.prototype;
  function te(S, w, G) {
    this.props = S, this.context = w, this.refs = Z, this.updater = G || B;
  }
  var k = te.prototype = new q();
  k.constructor = te, X(k, K.prototype), k.isPureReactComponent = !0;
  var I = Array.isArray;
  function ne() {
  }
  var V = { H: null, A: null, T: null, S: null }, P = Object.prototype.hasOwnProperty;
  function L(S, w, G) {
    var $ = G.ref;
    return {
      $$typeof: a,
      type: S,
      key: w,
      ref: $ !== void 0 ? $ : null,
      props: G
    };
  }
  function fe(S, w) {
    return L(S.type, w, S.props);
  }
  function J(S) {
    return typeof S == "object" && S !== null && S.$$typeof === a;
  }
  function ae(S) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(G) {
      return w[G];
    });
  }
  var He = /\/+/g;
  function Te(S, w) {
    return typeof S == "object" && S !== null && S.key != null ? ae("" + S.key) : w.toString(36);
  }
  function Ke(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(ne, ne) : (S.status = "pending", S.then(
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
  function D(S, w, G, $, ie) {
    var ce = typeof S;
    (ce === "undefined" || ce === "boolean") && (S = null);
    var de = !1;
    if (S === null) de = !0;
    else
      switch (ce) {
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
                G,
                $,
                ie
              );
          }
      }
    if (de)
      return ie = ie(S), de = $ === "" ? "." + Te(S, 0) : $, I(ie) ? (G = "", de != null && (G = de.replace(He, "$&/") + "/"), D(ie, w, G, "", function(zl) {
        return zl;
      })) : ie != null && (J(ie) && (ie = fe(
        ie,
        G + (ie.key == null || S && S.key === ie.key ? "" : ("" + ie.key).replace(
          He,
          "$&/"
        ) + "/") + de
      )), w.push(ie)), 1;
    de = 0;
    var Fe = $ === "" ? "." : $ + ":";
    if (I(S))
      for (var $e = 0; $e < S.length; $e++)
        $ = S[$e], ce = Fe + Te($, $e), de += D(
          $,
          w,
          G,
          ce,
          ie
        );
    else if ($e = C(S), typeof $e == "function")
      for (S = $e.call(S), $e = 0; !($ = S.next()).done; )
        $ = $.value, ce = Fe + Te($, $e++), de += D(
          $,
          w,
          G,
          ce,
          ie
        );
    else if (ce === "object") {
      if (typeof S.then == "function")
        return D(
          Ke(S),
          w,
          G,
          $,
          ie
        );
      throw w = String(S), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function Y(S, w, G) {
    if (S == null) return S;
    var $ = [], ie = 0;
    return D(S, $, "", "", function(ce) {
      return w.call(G, ce, ie++);
    }), $;
  }
  function ee(S) {
    if (S._status === -1) {
      var w = S._result;
      w = w(), w.then(
        function(G) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = G);
        },
        function(G) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = G);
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
    map: Y,
    forEach: function(S, w, G) {
      Y(
        S,
        function() {
          w.apply(this, arguments);
        },
        G
      );
    },
    count: function(S) {
      var w = 0;
      return Y(S, function() {
        w++;
      }), w;
    },
    toArray: function(S) {
      return Y(S, function(w) {
        return w;
      }) || [];
    },
    only: function(S) {
      if (!J(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return se.Activity = M, se.Children = be, se.Component = K, se.Fragment = r, se.Profiler = m, se.PureComponent = te, se.StrictMode = o, se.Suspense = v, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, se.__COMPILER_RUNTIME = {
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
  }, se.cloneElement = function(S, w, G) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var $ = X({}, S.props), ie = S.key;
    if (w != null)
      for (ce in w.key !== void 0 && (ie = "" + w.key), w)
        !P.call(w, ce) || ce === "key" || ce === "__self" || ce === "__source" || ce === "ref" && w.ref === void 0 || ($[ce] = w[ce]);
    var ce = arguments.length - 2;
    if (ce === 1) $.children = G;
    else if (1 < ce) {
      for (var de = Array(ce), Fe = 0; Fe < ce; Fe++)
        de[Fe] = arguments[Fe + 2];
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
  }, se.createElement = function(S, w, G) {
    var $, ie = {}, ce = null;
    if (w != null)
      for ($ in w.key !== void 0 && (ce = "" + w.key), w)
        P.call(w, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ie[$] = w[$]);
    var de = arguments.length - 2;
    if (de === 1) ie.children = G;
    else if (1 < de) {
      for (var Fe = Array(de), $e = 0; $e < de; $e++)
        Fe[$e] = arguments[$e + 2];
      ie.children = Fe;
    }
    if (S && S.defaultProps)
      for ($ in de = S.defaultProps, de)
        ie[$] === void 0 && (ie[$] = de[$]);
    return L(S, ce, ie);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(S) {
    return { $$typeof: p, render: S };
  }, se.isValidElement = J, se.lazy = function(S) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: S },
      _init: ee
    };
  }, se.memo = function(S, w) {
    return {
      $$typeof: y,
      type: S,
      compare: w === void 0 ? null : w
    };
  }, se.startTransition = function(S) {
    var w = V.T, G = {};
    V.T = G;
    try {
      var $ = S(), ie = V.S;
      ie !== null && ie(G, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(ne, je);
    } catch (ce) {
      je(ce);
    } finally {
      w !== null && G.types !== null && (w.types = G.types), V.T = w;
    }
  }, se.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, se.use = function(S) {
    return V.H.use(S);
  }, se.useActionState = function(S, w, G) {
    return V.H.useActionState(S, w, G);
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
  }, se.useImperativeHandle = function(S, w, G) {
    return V.H.useImperativeHandle(S, w, G);
  }, se.useInsertionEffect = function(S, w) {
    return V.H.useInsertionEffect(S, w);
  }, se.useLayoutEffect = function(S, w) {
    return V.H.useLayoutEffect(S, w);
  }, se.useMemo = function(S, w) {
    return V.H.useMemo(S, w);
  }, se.useOptimistic = function(S, w) {
    return V.H.useOptimistic(S, w);
  }, se.useReducer = function(S, w, G) {
    return V.H.useReducer(S, w, G);
  }, se.useRef = function(S) {
    return V.H.useRef(S);
  }, se.useState = function(S) {
    return V.H.useState(S);
  }, se.useSyncExternalStore = function(S, w, G) {
    return V.H.useSyncExternalStore(
      S,
      w,
      G
    );
  }, se.useTransition = function() {
    return V.H.useTransition();
  }, se.version = "19.2.6", se;
}
var Bh;
function ms() {
  return Bh || (Bh = 1, Gr.exports = ly()), Gr.exports;
}
var R = ms();
const bo = /* @__PURE__ */ P0(R);
var Yr = { exports: {} }, Ei = {}, Xr = { exports: {} }, kr = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qh;
function ny() {
  return qh || (qh = 1, (function(a) {
    function s(D, Y) {
      var ee = D.length;
      D.push(Y);
      e: for (; 0 < ee; ) {
        var je = ee - 1 >>> 1, be = D[je];
        if (0 < m(be, Y))
          D[je] = Y, D[ee] = be, ee = je;
        else break e;
      }
    }
    function r(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var Y = D[0], ee = D.pop();
      if (ee !== Y) {
        D[0] = ee;
        e: for (var je = 0, be = D.length, S = be >>> 1; je < S; ) {
          var w = 2 * (je + 1) - 1, G = D[w], $ = w + 1, ie = D[$];
          if (0 > m(G, ee))
            $ < be && 0 > m(ie, G) ? (D[je] = ie, D[$] = ee, je = $) : (D[je] = G, D[w] = ee, je = w);
          else if ($ < be && 0 > m(ie, ee))
            D[je] = ie, D[$] = ee, je = $;
          else break e;
        }
      }
      return Y;
    }
    function m(D, Y) {
      var ee = D.sortIndex - Y.sortIndex;
      return ee !== 0 ? ee : D.id - Y.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      a.unstable_now = function() {
        return g.now();
      };
    } else {
      var h = Date, p = h.now();
      a.unstable_now = function() {
        return h.now() - p;
      };
    }
    var v = [], y = [], _ = 1, M = null, N = 3, C = !1, B = !1, X = !1, Z = !1, K = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function k(D) {
      for (var Y = r(y); Y !== null; ) {
        if (Y.callback === null) o(y);
        else if (Y.startTime <= D)
          o(y), Y.sortIndex = Y.expirationTime, s(v, Y);
        else break;
        Y = r(y);
      }
    }
    function I(D) {
      if (X = !1, k(D), !B)
        if (r(v) !== null)
          B = !0, ne || (ne = !0, ae());
        else {
          var Y = r(y);
          Y !== null && Ke(I, Y.startTime - D);
        }
    }
    var ne = !1, V = -1, P = 5, L = -1;
    function fe() {
      return Z ? !0 : !(a.unstable_now() - L < P);
    }
    function J() {
      if (Z = !1, ne) {
        var D = a.unstable_now();
        L = D;
        var Y = !0;
        try {
          e: {
            B = !1, X && (X = !1, q(V), V = -1), C = !0;
            var ee = N;
            try {
              t: {
                for (k(D), M = r(v); M !== null && !(M.expirationTime > D && fe()); ) {
                  var je = M.callback;
                  if (typeof je == "function") {
                    M.callback = null, N = M.priorityLevel;
                    var be = je(
                      M.expirationTime <= D
                    );
                    if (D = a.unstable_now(), typeof be == "function") {
                      M.callback = be, k(D), Y = !0;
                      break t;
                    }
                    M === r(v) && o(v), k(D);
                  } else o(v);
                  M = r(v);
                }
                if (M !== null) Y = !0;
                else {
                  var S = r(y);
                  S !== null && Ke(
                    I,
                    S.startTime - D
                  ), Y = !1;
                }
              }
              break e;
            } finally {
              M = null, N = ee, C = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? ae() : ne = !1;
        }
      }
    }
    var ae;
    if (typeof te == "function")
      ae = function() {
        te(J);
      };
    else if (typeof MessageChannel < "u") {
      var He = new MessageChannel(), Te = He.port2;
      He.port1.onmessage = J, ae = function() {
        Te.postMessage(null);
      };
    } else
      ae = function() {
        K(J, 0);
      };
    function Ke(D, Y) {
      V = K(function() {
        D(a.unstable_now());
      }, Y);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, a.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : P = 0 < D ? Math.floor(1e3 / D) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return N;
    }, a.unstable_next = function(D) {
      switch (N) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = N;
      }
      var ee = N;
      N = Y;
      try {
        return D();
      } finally {
        N = ee;
      }
    }, a.unstable_requestPaint = function() {
      Z = !0;
    }, a.unstable_runWithPriority = function(D, Y) {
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
      var ee = N;
      N = D;
      try {
        return Y();
      } finally {
        N = ee;
      }
    }, a.unstable_scheduleCallback = function(D, Y, ee) {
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
        callback: Y,
        priorityLevel: D,
        startTime: ee,
        expirationTime: be,
        sortIndex: -1
      }, ee > je ? (D.sortIndex = ee, s(y, D), r(v) === null && D === r(y) && (X ? (q(V), V = -1) : X = !0, Ke(I, ee - je))) : (D.sortIndex = be, s(v, D), B || C || (B = !0, ne || (ne = !0, ae()))), D;
    }, a.unstable_shouldYield = fe, a.unstable_wrapCallback = function(D) {
      var Y = N;
      return function() {
        var ee = N;
        N = Y;
        try {
          return D.apply(this, arguments);
        } finally {
          N = ee;
        }
      };
    };
  })(kr)), kr;
}
var Lh;
function ay() {
  return Lh || (Lh = 1, Xr.exports = ny()), Xr.exports;
}
var $r = { exports: {} }, mt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gh;
function iy() {
  if (Gh) return mt;
  Gh = 1;
  var a = ms();
  function s(v) {
    var y = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        y += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + v + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function g(v, y, _) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: M == null ? null : "" + M,
      children: v,
      containerInfo: y,
      implementation: _
    };
  }
  var h = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(v, y) {
    if (v === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return mt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, mt.createPortal = function(v, y) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(s(299));
    return g(v, y, null, _);
  }, mt.flushSync = function(v) {
    var y = h.T, _ = o.p;
    try {
      if (h.T = null, o.p = 2, v) return v();
    } finally {
      h.T = y, o.p = _, o.d.f();
    }
  }, mt.preconnect = function(v, y) {
    typeof v == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, o.d.C(v, y));
  }, mt.prefetchDNS = function(v) {
    typeof v == "string" && o.d.D(v);
  }, mt.preinit = function(v, y) {
    if (typeof v == "string" && y && typeof y.as == "string") {
      var _ = y.as, M = p(_, y.crossOrigin), N = typeof y.integrity == "string" ? y.integrity : void 0, C = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      _ === "style" ? o.d.S(
        v,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: M,
          integrity: N,
          fetchPriority: C
        }
      ) : _ === "script" && o.d.X(v, {
        crossOrigin: M,
        integrity: N,
        fetchPriority: C,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, mt.preinitModule = function(v, y) {
    if (typeof v == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var _ = p(
            y.as,
            y.crossOrigin
          );
          o.d.M(v, {
            crossOrigin: _,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0
          });
        }
      } else y == null && o.d.M(v);
  }, mt.preload = function(v, y) {
    if (typeof v == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var _ = y.as, M = p(_, y.crossOrigin);
      o.d.L(v, _, {
        crossOrigin: M,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, mt.preloadModule = function(v, y) {
    if (typeof v == "string")
      if (y) {
        var _ = p(y.as, y.crossOrigin);
        o.d.m(v, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: _,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else o.d.m(v);
  }, mt.requestFormReset = function(v) {
    o.d.r(v);
  }, mt.unstable_batchedUpdates = function(v, y) {
    return v(y);
  }, mt.useFormState = function(v, y, _) {
    return h.H.useFormState(v, y, _);
  }, mt.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, mt.version = "19.2.6", mt;
}
var Yh;
function uy() {
  if (Yh) return $r.exports;
  Yh = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (s) {
        console.error(s);
      }
  }
  return a(), $r.exports = iy(), $r.exports;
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
var Xh;
function sy() {
  if (Xh) return Ei;
  Xh = 1;
  var a = ay(), s = ms(), r = uy();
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
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (g(e) !== e)
      throw Error(o(188));
  }
  function y(e) {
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
          if (u === l) return v(i), e;
          if (u === n) return v(i), t;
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
  var M = Object.assign, N = Symbol.for("react.element"), C = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), X = Symbol.for("react.fragment"), Z = Symbol.for("react.strict_mode"), K = Symbol.for("react.profiler"), q = Symbol.for("react.consumer"), te = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), P = Symbol.for("react.lazy"), L = Symbol.for("react.activity"), fe = Symbol.for("react.memo_cache_sentinel"), J = Symbol.iterator;
  function ae(e) {
    return e === null || typeof e != "object" ? null : (e = J && e[J] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var He = Symbol.for("react.client.reference");
  function Te(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === He ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case X:
        return "Fragment";
      case K:
        return "Profiler";
      case Z:
        return "StrictMode";
      case I:
        return "Suspense";
      case ne:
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
        case k:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case V:
          return t = e.displayName || null, t !== null ? t : Te(e.type) || "Memo";
        case P:
          t = e._payload, e = e._init;
          try {
            return Te(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ke = Array.isArray, D = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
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
  function G(e, t) {
    be++, je[be] = e.current, e.current = t;
  }
  var $ = S(null), ie = S(null), ce = S(null), de = S(null);
  function Fe(e, t) {
    switch (G(ce, t), G(ie, e), G($, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? nh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = nh(t), e = ah(t, e);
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
    w($), G($, e);
  }
  function $e() {
    w($), w(ie), w(ce);
  }
  function zl(e) {
    e.memoizedState !== null && G(de, e);
    var t = $.current, l = ah(t, e.type);
    t !== l && (G(ie, e), G($, l));
  }
  function hn(e) {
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
                  var A = O;
                }
                Reflect.construct(e, [], H);
              } else {
                try {
                  H.call();
                } catch (O) {
                  A = O;
                }
                e.call(H.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                A = O;
              }
              (H = e()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (O) {
            if (O && A && typeof O.stack == "string")
              return [O.stack, A.stack];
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
`), T = d.split(`
`);
        for (i = n = 0; n < b.length && !b[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; i < T.length && !T[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (n === b.length || i === T.length)
          for (n = b.length - 1, i = T.length - 1; 1 <= n && 0 <= i && b[n] !== T[i]; )
            i--;
        for (; 1 <= n && 0 <= i; n--, i--)
          if (b[n] !== T[i]) {
            if (n !== 1 || i !== 1)
              do
                if (n--, i--, 0 > i || b[n] !== T[i]) {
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
  function Ae(e, t) {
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
  function Xe(e) {
    try {
      var t = "", l = null;
      do
        t += Ae(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Be = Object.prototype.hasOwnProperty, qe = a.unstable_scheduleCallback, vt = a.unstable_cancelCallback, pt = a.unstable_shouldYield, Je = a.unstable_requestPaint, Le = a.unstable_now, gn = a.unstable_getCurrentPriorityLevel, Ul = a.unstable_ImmediatePriority, Ca = a.unstable_UserBlockingPriority, vn = a.unstable_NormalPriority, yt = a.unstable_LowPriority, qt = a.unstable_IdlePriority, Da = a.log, Ts = a.unstable_setDisableYieldValue, rl = null, Mt = null;
  function wl(e) {
    if (typeof Da == "function" && Ts(e), Mt && typeof Mt.setStrictMode == "function")
      try {
        Mt.setStrictMode(rl, e);
      } catch {
      }
  }
  var At = Math.clz32 ? Math.clz32 : Lv, Bv = Math.log, qv = Math.LN2;
  function Lv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Bv(e) / qv | 0) | 0;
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
  function Xi(e, t, l) {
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
  function Gv(e, t) {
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
  function Bo() {
    var e = Yi;
    return Yi <<= 1, (Yi & 62914560) === 0 && (Yi = 4194304), e;
  }
  function Rs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Ua(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Yv(e, t, l, n, i, u) {
    var f = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var d = e.entanglements, b = e.expirationTimes, T = e.hiddenUpdates;
    for (l = f & ~l; 0 < l; ) {
      var z = 31 - At(l), H = 1 << z;
      d[z] = 0, b[z] = -1;
      var A = T[z];
      if (A !== null)
        for (T[z] = null, z = 0; z < A.length; z++) {
          var O = A[z];
          O !== null && (O.lane &= -536870913);
        }
      l &= ~H;
    }
    n !== 0 && qo(e, n, 0), u !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function qo(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var n = 31 - At(t);
    e.entangledLanes |= t, e.entanglements[n] = e.entanglements[n] | 1073741824 | l & 261930;
  }
  function Lo(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var n = 31 - At(l), i = 1 << n;
      i & t | e[n] & t && (e[n] |= t), l &= ~i;
    }
  }
  function Go(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Ms(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Ms(e) {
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
  function As(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Yo() {
    var e = Y.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Rh(e.type));
  }
  function Xo(e, t) {
    var l = Y.p;
    try {
      return Y.p = e, t();
    } finally {
      Y.p = l;
    }
  }
  var Hl = Math.random().toString(36).slice(2), st = "__reactFiber$" + Hl, bt = "__reactProps$" + Hl, Gn = "__reactContainer$" + Hl, Os = "__reactEvents$" + Hl, Xv = "__reactListeners$" + Hl, kv = "__reactHandles$" + Hl, ko = "__reactResources$" + Hl, wa = "__reactMarker$" + Hl;
  function Cs(e) {
    delete e[st], delete e[bt], delete e[Os], delete e[Xv], delete e[kv];
  }
  function Yn(e) {
    var t = e[st];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Gn] || l[st]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = fh(e); e !== null; ) {
            if (l = e[st]) return l;
            e = fh(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Xn(e) {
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
  function kn(e) {
    var t = e[ko];
    return t || (t = e[ko] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function it(e) {
    e[wa] = !0;
  }
  var $o = /* @__PURE__ */ new Set(), Vo = {};
  function yn(e, t) {
    $n(e, t), $n(e + "Capture", t);
  }
  function $n(e, t) {
    for (Vo[e] = t, e = 0; e < t.length; e++)
      $o.add(t[e]);
  }
  var $v = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Qo = {}, Zo = {};
  function Vv(e) {
    return Be.call(Zo, e) ? !0 : Be.call(Qo, e) ? !1 : $v.test(e) ? Zo[e] = !0 : (Qo[e] = !0, !1);
  }
  function ki(e, t, l) {
    if (Vv(t))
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
  function Ko(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Qv(e, t, l) {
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
  function Ds(e) {
    if (!e._valueTracker) {
      var t = Ko(e) ? "checked" : "value";
      e._valueTracker = Qv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Fo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), n = "";
    return e && (n = Ko(e) ? e.checked ? "true" : "false" : e.value), e = n, e !== l ? (t.setValue(e), !0) : !1;
  }
  function Vi(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Zv = /[\n"\\]/g;
  function Gt(e) {
    return e.replace(
      Zv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function zs(e, t, l, n, i, u, f, d) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Lt(t)) : e.value !== "" + Lt(t) && (e.value = "" + Lt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? Us(e, f, Lt(t)) : l != null ? Us(e, f, Lt(l)) : n != null && e.removeAttribute("value"), i == null && u != null && (e.defaultChecked = !!u), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.name = "" + Lt(d) : e.removeAttribute("name");
  }
  function Jo(e, t, l, n, i, u, f, d) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Ds(e);
        return;
      }
      l = l != null ? "" + Lt(l) : "", t = t != null ? "" + Lt(t) : l, d || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = n ?? i, n = typeof n != "function" && typeof n != "symbol" && !!n, e.checked = d ? e.checked : !!n, e.defaultChecked = !!n, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Ds(e);
  }
  function Us(e, t, l) {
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
  function Wo(e, t, l) {
    if (t != null && (t = "" + Lt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Lt(l) : "";
  }
  function Io(e, t, l, n) {
    if (t == null) {
      if (n != null) {
        if (l != null) throw Error(o(92));
        if (Ke(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), t = l;
    }
    l = Lt(t), e.defaultValue = l, n = e.textContent, n === l && n !== "" && n !== null && (e.value = n), Ds(e);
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
  var Kv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Po(e, t, l) {
    var n = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : n ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Kv.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function ef(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || t != null && t.hasOwnProperty(n) || (n.indexOf("--") === 0 ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "");
      for (var i in t)
        n = t[i], t.hasOwnProperty(i) && l[i] !== n && Po(e, i, n);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Po(e, u, t[u]);
  }
  function ws(e) {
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
  var Fv = /* @__PURE__ */ new Map([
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
  ]), Jv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Qi(e) {
    return Jv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function fl() {
  }
  var Hs = null;
  function Bs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Zn = null, Kn = null;
  function tf(e) {
    var t = Xn(e);
    if (t && (e = t.stateNode)) {
      var l = e[bt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (zs(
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
                zs(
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
              n = l[t], n.form === e.form && Fo(n);
          }
          break e;
        case "textarea":
          Wo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Vn(e, !!l.multiple, t, !1);
      }
    }
  }
  var qs = !1;
  function lf(e, t, l) {
    if (qs) return e(t, l);
    qs = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (qs = !1, (Zn !== null || Kn !== null) && (zu(), Zn && (t = Zn, e = Kn, Kn = Zn = null, tf(t), e)))
        for (t = 0; t < e.length; t++) tf(e[t]);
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
  var dl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ls = !1;
  if (dl)
    try {
      var qa = {};
      Object.defineProperty(qa, "passive", {
        get: function() {
          Ls = !0;
        }
      }), window.addEventListener("test", qa, qa), window.removeEventListener("test", qa, qa);
    } catch {
      Ls = !1;
    }
  var Bl = null, Gs = null, Zi = null;
  function nf() {
    if (Zi) return Zi;
    var e, t = Gs, l = t.length, n, i = "value" in Bl ? Bl.value : Bl.textContent, u = i.length;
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
  function af() {
    return !1;
  }
  function xt(e) {
    function t(l, n, i, u, f) {
      this._reactName = l, this._targetInst = i, this.type = n, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var d in e)
        e.hasOwnProperty(d) && (l = e[d], this[d] = l ? l(u) : u[d]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Fi : af, this.isPropagationStopped = af, this;
    }
    return M(t.prototype, {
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
  var bn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ji = xt(bn), La = M({}, bn, { view: 0, detail: 0 }), Wv = xt(La), Ys, Xs, Ga, Wi = M({}, La, {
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
    getModifierState: $s,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ga && (Ga && e.type === "mousemove" ? (Ys = e.screenX - Ga.screenX, Xs = e.screenY - Ga.screenY) : Xs = Ys = 0, Ga = e), Ys);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Xs;
    }
  }), uf = xt(Wi), Iv = M({}, Wi, { dataTransfer: 0 }), Pv = xt(Iv), ep = M({}, La, { relatedTarget: 0 }), ks = xt(ep), tp = M({}, bn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), lp = xt(tp), np = M({}, bn, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ap = xt(np), ip = M({}, bn, { data: 0 }), sf = xt(ip), up = {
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
  }, sp = {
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
  }, cp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function rp(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = cp[e]) ? !!t[e] : !1;
  }
  function $s() {
    return rp;
  }
  var op = M({}, La, {
    key: function(e) {
      if (e.key) {
        var t = up[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ki(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? sp[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: $s,
    charCode: function(e) {
      return e.type === "keypress" ? Ki(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ki(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), fp = xt(op), dp = M({}, Wi, {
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
  }), cf = xt(dp), mp = M({}, La, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $s
  }), hp = xt(mp), gp = M({}, bn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), vp = xt(gp), pp = M({}, Wi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), yp = xt(pp), bp = M({}, bn, {
    newState: 0,
    oldState: 0
  }), xp = xt(bp), Sp = [9, 13, 27, 32], Vs = dl && "CompositionEvent" in window, Ya = null;
  dl && "documentMode" in document && (Ya = document.documentMode);
  var _p = dl && "TextEvent" in window && !Ya, rf = dl && (!Vs || Ya && 8 < Ya && 11 >= Ya), of = " ", ff = !1;
  function df(e, t) {
    switch (e) {
      case "keyup":
        return Sp.indexOf(t.keyCode) !== -1;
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
  function mf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Fn = !1;
  function Np(e, t) {
    switch (e) {
      case "compositionend":
        return mf(t);
      case "keypress":
        return t.which !== 32 ? null : (ff = !0, of);
      case "textInput":
        return e = t.data, e === of && ff ? null : e;
      default:
        return null;
    }
  }
  function jp(e, t) {
    if (Fn)
      return e === "compositionend" || !Vs && df(e, t) ? (e = nf(), Zi = Gs = Bl = null, Fn = !1, e) : null;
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
        return rf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ep = {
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
  function hf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ep[e.type] : t === "textarea";
  }
  function gf(e, t, l, n) {
    Zn ? Kn ? Kn.push(n) : Kn = [n] : Zn = n, t = Gu(t, "onChange"), 0 < t.length && (l = new Ji(
      "onChange",
      "change",
      null,
      l,
      n
    ), e.push({ event: l, listeners: t }));
  }
  var Xa = null, ka = null;
  function Tp(e) {
    Wm(e, 0);
  }
  function Ii(e) {
    var t = Ha(e);
    if (Fo(t)) return e;
  }
  function vf(e, t) {
    if (e === "change") return t;
  }
  var pf = !1;
  if (dl) {
    var Qs;
    if (dl) {
      var Zs = "oninput" in document;
      if (!Zs) {
        var yf = document.createElement("div");
        yf.setAttribute("oninput", "return;"), Zs = typeof yf.oninput == "function";
      }
      Qs = Zs;
    } else Qs = !1;
    pf = Qs && (!document.documentMode || 9 < document.documentMode);
  }
  function bf() {
    Xa && (Xa.detachEvent("onpropertychange", xf), ka = Xa = null);
  }
  function xf(e) {
    if (e.propertyName === "value" && Ii(ka)) {
      var t = [];
      gf(
        t,
        ka,
        e,
        Bs(e)
      ), lf(Tp, t);
    }
  }
  function Rp(e, t, l) {
    e === "focusin" ? (bf(), Xa = t, ka = l, Xa.attachEvent("onpropertychange", xf)) : e === "focusout" && bf();
  }
  function Mp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ii(ka);
  }
  function Ap(e, t) {
    if (e === "click") return Ii(t);
  }
  function Op(e, t) {
    if (e === "input" || e === "change")
      return Ii(t);
  }
  function Cp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ot = typeof Object.is == "function" ? Object.is : Cp;
  function $a(e, t) {
    if (Ot(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), n = Object.keys(t);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var i = l[n];
      if (!Be.call(t, i) || !Ot(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  function Sf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function _f(e, t) {
    var l = Sf(e);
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
      l = Sf(l);
    }
  }
  function Nf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Nf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function jf(e) {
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
  function Ks(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Dp = dl && "documentMode" in document && 11 >= document.documentMode, Jn = null, Fs = null, Va = null, Js = !1;
  function Ef(e, t, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Js || Jn == null || Jn !== Vi(n) || (n = Jn, "selectionStart" in n && Ks(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Va && $a(Va, n) || (Va = n, n = Gu(Fs, "onSelect"), 0 < n.length && (t = new Ji(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: n }), t.target = Jn)));
  }
  function xn(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Wn = {
    animationend: xn("Animation", "AnimationEnd"),
    animationiteration: xn("Animation", "AnimationIteration"),
    animationstart: xn("Animation", "AnimationStart"),
    transitionrun: xn("Transition", "TransitionRun"),
    transitionstart: xn("Transition", "TransitionStart"),
    transitioncancel: xn("Transition", "TransitionCancel"),
    transitionend: xn("Transition", "TransitionEnd")
  }, Ws = {}, Tf = {};
  dl && (Tf = document.createElement("div").style, "AnimationEvent" in window || (delete Wn.animationend.animation, delete Wn.animationiteration.animation, delete Wn.animationstart.animation), "TransitionEvent" in window || delete Wn.transitionend.transition);
  function Sn(e) {
    if (Ws[e]) return Ws[e];
    if (!Wn[e]) return e;
    var t = Wn[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Tf)
        return Ws[e] = t[l];
    return e;
  }
  var Rf = Sn("animationend"), Mf = Sn("animationiteration"), Af = Sn("animationstart"), zp = Sn("transitionrun"), Up = Sn("transitionstart"), wp = Sn("transitioncancel"), Of = Sn("transitionend"), Cf = /* @__PURE__ */ new Map(), Is = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Is.push("scrollEnd");
  function Jt(e, t) {
    Cf.set(e, t), yn(t, [e]);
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
  }, Yt = [], In = 0, Ps = 0;
  function eu() {
    for (var e = In, t = Ps = In = 0; t < e; ) {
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
      u !== 0 && Df(l, i, u);
    }
  }
  function tu(e, t, l, n) {
    Yt[In++] = e, Yt[In++] = t, Yt[In++] = l, Yt[In++] = n, Ps |= n, e.lanes |= n, e = e.alternate, e !== null && (e.lanes |= n);
  }
  function ec(e, t, l, n) {
    return tu(e, t, l, n), lu(e);
  }
  function _n(e, t) {
    return tu(e, null, null, t), lu(e);
  }
  function Df(e, t, l) {
    e.lanes |= l;
    var n = e.alternate;
    n !== null && (n.lanes |= l);
    for (var i = !1, u = e.return; u !== null; )
      u.childLanes |= l, n = u.alternate, n !== null && (n.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (i = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, i && t !== null && (i = 31 - At(l), e = u.hiddenUpdates, n = e[i], n === null ? e[i] = [t] : n.push(t), t.lane = l | 536870912), u) : null;
  }
  function lu(e) {
    if (50 < mi)
      throw mi = 0, rr = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Pn = {};
  function Hp(e, t, l, n) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ct(e, t, l, n) {
    return new Hp(e, t, l, n);
  }
  function tc(e) {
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
  function zf(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function nu(e, t, l, n, i, u) {
    var f = 0;
    if (n = e, typeof e == "function") tc(e) && (f = 1);
    else if (typeof e == "string")
      f = Y0(
        e,
        l,
        $.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case L:
          return e = Ct(31, l, t, i), e.elementType = L, e.lanes = u, e;
        case X:
          return Nn(l.children, i, u, t);
        case Z:
          f = 8, i |= 24;
          break;
        case K:
          return e = Ct(12, l, t, i | 2), e.elementType = K, e.lanes = u, e;
        case I:
          return e = Ct(13, l, t, i), e.elementType = I, e.lanes = u, e;
        case ne:
          return e = Ct(19, l, t, i), e.elementType = ne, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case te:
                f = 10;
                break e;
              case q:
                f = 9;
                break e;
              case k:
                f = 11;
                break e;
              case V:
                f = 14;
                break e;
              case P:
                f = 16, n = null;
                break e;
            }
          f = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), n = null;
      }
    return t = Ct(f, l, t, i), t.elementType = e, t.type = n, t.lanes = u, t;
  }
  function Nn(e, t, l, n) {
    return e = Ct(7, e, n, t), e.lanes = l, e;
  }
  function lc(e, t, l) {
    return e = Ct(6, e, null, t), e.lanes = l, e;
  }
  function Uf(e) {
    var t = Ct(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function nc(e, t, l) {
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
  var wf = /* @__PURE__ */ new WeakMap();
  function Xt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = wf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Xe(t)
      }, wf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Xe(t)
    };
  }
  var ea = [], ta = 0, au = null, Qa = 0, kt = [], $t = 0, ql = null, tl = 1, ll = "";
  function hl(e, t) {
    ea[ta++] = Qa, ea[ta++] = au, au = e, Qa = t;
  }
  function Hf(e, t, l) {
    kt[$t++] = tl, kt[$t++] = ll, kt[$t++] = ql, ql = e;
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
  function ac(e) {
    e.return !== null && (hl(e, 1), Hf(e, 1, 0));
  }
  function ic(e) {
    for (; e === au; )
      au = ea[--ta], ea[ta] = null, Qa = ea[--ta], ea[ta] = null;
    for (; e === ql; )
      ql = kt[--$t], kt[$t] = null, ll = kt[--$t], kt[$t] = null, tl = kt[--$t], kt[$t] = null;
  }
  function Bf(e, t) {
    kt[$t++] = tl, kt[$t++] = ll, kt[$t++] = ql, tl = t.id, ll = t.overflow, ql = e;
  }
  var ct = null, Ge = null, ye = !1, Ll = null, Vt = !1, uc = Error(o(519));
  function Gl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Za(Xt(t, e)), uc;
  }
  function qf(e) {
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
        he("invalid", t), Jo(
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
        he("invalid", t), Io(t, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || n.suppressHydrationWarning === !0 || th(t.textContent, l) ? (n.popover != null && (he("beforetoggle", t), he("toggle", t)), n.onScroll != null && he("scroll", t), n.onScrollEnd != null && he("scrollend", t), n.onClick != null && (t.onclick = fl), t = !0) : t = !1, t || Gl(e, !0);
  }
  function Lf(e) {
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
    if (!ye) return Lf(e), ye = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || jr(e.type, e.memoizedProps)), l = !l), l && Ge && Gl(e), Lf(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = oh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = oh(e);
    } else
      t === 27 ? (t = Ge, en(e.type) ? (e = Ar, Ar = null, Ge = e) : Ge = t) : Ge = ct ? Zt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function jn() {
    Ge = ct = null, ye = !1;
  }
  function sc() {
    var e = Ll;
    return e !== null && (jt === null ? jt = e : jt.push.apply(
      jt,
      e
    ), Ll = null), e;
  }
  function Za(e) {
    Ll === null ? Ll = [e] : Ll.push(e);
  }
  var cc = S(null), En = null, gl = null;
  function Yl(e, t, l) {
    G(cc, t._currentValue), t._currentValue = l;
  }
  function vl(e) {
    e._currentValue = cc.current, w(cc);
  }
  function rc(e, t, l) {
    for (; e !== null; ) {
      var n = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function oc(e, t, l, n) {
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
              u.lanes |= l, d = u.alternate, d !== null && (d.lanes |= l), rc(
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
        f.lanes |= l, u = f.alternate, u !== null && (u.lanes |= l), rc(f, l, e), f = null;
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
    e !== null && oc(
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
  function Tn(e) {
    En = e, gl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function rt(e) {
    return Gf(En, e);
  }
  function uu(e, t) {
    return En === null && Tn(e), Gf(e, t);
  }
  function Gf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, gl === null) {
      if (e === null) throw Error(o(308));
      gl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else gl = gl.next = t;
    return l;
  }
  var Bp = typeof AbortController < "u" ? AbortController : function() {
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
  }, qp = a.unstable_scheduleCallback, Lp = a.unstable_NormalPriority, et = {
    $$typeof: te,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function fc() {
    return {
      controller: new Bp(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ka(e) {
    e.refCount--, e.refCount === 0 && qp(Lp, function() {
      e.controller.abort();
    });
  }
  var Fa = null, dc = 0, aa = 0, ia = null;
  function Gp(e, t) {
    if (Fa === null) {
      var l = Fa = [];
      dc = 0, aa = gr(), ia = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return dc++, t.then(Yf, Yf), t;
  }
  function Yf() {
    if (--dc === 0 && Fa !== null) {
      ia !== null && (ia.status = "fulfilled");
      var e = Fa;
      Fa = null, aa = 0, ia = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Yp(e, t) {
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
  var Xf = D.S;
  D.S = function(e, t) {
    Em = Le(), typeof t == "object" && t !== null && typeof t.then == "function" && Gp(e, t), Xf !== null && Xf(e, t);
  };
  var Rn = S(null);
  function mc() {
    var e = Rn.current;
    return e !== null ? e : Ue.pooledCache;
  }
  function su(e, t) {
    t === null ? G(Rn, Rn.current) : G(Rn, t.pool);
  }
  function kf() {
    var e = mc();
    return e === null ? null : { parent: et._currentValue, pool: e };
  }
  var ua = Error(o(460)), hc = Error(o(474)), cu = Error(o(542)), ru = { then: function() {
  } };
  function $f(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Vf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(fl, fl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Zf(e), e;
      default:
        if (typeof t.status == "string") t.then(fl, fl);
        else {
          if (e = Ue, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Zf(e), e;
        }
        throw An = t, ua;
    }
  }
  function Mn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (An = l, ua) : l;
    }
  }
  var An = null;
  function Qf() {
    if (An === null) throw Error(o(459));
    var e = An;
    return An = null, e;
  }
  function Zf(e) {
    if (e === ua || e === cu)
      throw Error(o(483));
  }
  var sa = null, Ja = 0;
  function ou(e) {
    var t = Ja;
    return Ja += 1, sa === null && (sa = []), Vf(sa, e, t);
  }
  function Wa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function fu(e, t) {
    throw t.$$typeof === N ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Kf(e) {
    function t(j, x) {
      if (e) {
        var E = j.deletions;
        E === null ? (j.deletions = [x], j.flags |= 16) : E.push(x);
      }
    }
    function l(j, x) {
      if (!e) return null;
      for (; x !== null; )
        t(j, x), x = x.sibling;
      return null;
    }
    function n(j) {
      for (var x = /* @__PURE__ */ new Map(); j !== null; )
        j.key !== null ? x.set(j.key, j) : x.set(j.index, j), j = j.sibling;
      return x;
    }
    function i(j, x) {
      return j = ml(j, x), j.index = 0, j.sibling = null, j;
    }
    function u(j, x, E) {
      return j.index = E, e ? (E = j.alternate, E !== null ? (E = E.index, E < x ? (j.flags |= 67108866, x) : E) : (j.flags |= 67108866, x)) : (j.flags |= 1048576, x);
    }
    function f(j) {
      return e && j.alternate === null && (j.flags |= 67108866), j;
    }
    function d(j, x, E, U) {
      return x === null || x.tag !== 6 ? (x = lc(E, j.mode, U), x.return = j, x) : (x = i(x, E), x.return = j, x);
    }
    function b(j, x, E, U) {
      var W = E.type;
      return W === X ? z(
        j,
        x,
        E.props.children,
        U,
        E.key
      ) : x !== null && (x.elementType === W || typeof W == "object" && W !== null && W.$$typeof === P && Mn(W) === x.type) ? (x = i(x, E.props), Wa(x, E), x.return = j, x) : (x = nu(
        E.type,
        E.key,
        E.props,
        null,
        j.mode,
        U
      ), Wa(x, E), x.return = j, x);
    }
    function T(j, x, E, U) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== E.containerInfo || x.stateNode.implementation !== E.implementation ? (x = nc(E, j.mode, U), x.return = j, x) : (x = i(x, E.children || []), x.return = j, x);
    }
    function z(j, x, E, U, W) {
      return x === null || x.tag !== 7 ? (x = Nn(
        E,
        j.mode,
        U,
        W
      ), x.return = j, x) : (x = i(x, E), x.return = j, x);
    }
    function H(j, x, E) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = lc(
          "" + x,
          j.mode,
          E
        ), x.return = j, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case C:
            return E = nu(
              x.type,
              x.key,
              x.props,
              null,
              j.mode,
              E
            ), Wa(E, x), E.return = j, E;
          case B:
            return x = nc(
              x,
              j.mode,
              E
            ), x.return = j, x;
          case P:
            return x = Mn(x), H(j, x, E);
        }
        if (Ke(x) || ae(x))
          return x = Nn(
            x,
            j.mode,
            E,
            null
          ), x.return = j, x;
        if (typeof x.then == "function")
          return H(j, ou(x), E);
        if (x.$$typeof === te)
          return H(
            j,
            uu(j, x),
            E
          );
        fu(j, x);
      }
      return null;
    }
    function A(j, x, E, U) {
      var W = x !== null ? x.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return W !== null ? null : d(j, x, "" + E, U);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case C:
            return E.key === W ? b(j, x, E, U) : null;
          case B:
            return E.key === W ? T(j, x, E, U) : null;
          case P:
            return E = Mn(E), A(j, x, E, U);
        }
        if (Ke(E) || ae(E))
          return W !== null ? null : z(j, x, E, U, null);
        if (typeof E.then == "function")
          return A(
            j,
            x,
            ou(E),
            U
          );
        if (E.$$typeof === te)
          return A(
            j,
            x,
            uu(j, E),
            U
          );
        fu(j, E);
      }
      return null;
    }
    function O(j, x, E, U, W) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return j = j.get(E) || null, d(x, j, "" + U, W);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case C:
            return j = j.get(
              U.key === null ? E : U.key
            ) || null, b(x, j, U, W);
          case B:
            return j = j.get(
              U.key === null ? E : U.key
            ) || null, T(x, j, U, W);
          case P:
            return U = Mn(U), O(
              j,
              x,
              E,
              U,
              W
            );
        }
        if (Ke(U) || ae(U))
          return j = j.get(E) || null, z(x, j, U, W, null);
        if (typeof U.then == "function")
          return O(
            j,
            x,
            E,
            ou(U),
            W
          );
        if (U.$$typeof === te)
          return O(
            j,
            x,
            E,
            uu(x, U),
            W
          );
        fu(x, U);
      }
      return null;
    }
    function Q(j, x, E, U) {
      for (var W = null, _e = null, F = x, oe = x = 0, ve = null; F !== null && oe < E.length; oe++) {
        F.index > oe ? (ve = F, F = null) : ve = F.sibling;
        var Ne = A(
          j,
          F,
          E[oe],
          U
        );
        if (Ne === null) {
          F === null && (F = ve);
          break;
        }
        e && F && Ne.alternate === null && t(j, F), x = u(Ne, x, oe), _e === null ? W = Ne : _e.sibling = Ne, _e = Ne, F = ve;
      }
      if (oe === E.length)
        return l(j, F), ye && hl(j, oe), W;
      if (F === null) {
        for (; oe < E.length; oe++)
          F = H(j, E[oe], U), F !== null && (x = u(
            F,
            x,
            oe
          ), _e === null ? W = F : _e.sibling = F, _e = F);
        return ye && hl(j, oe), W;
      }
      for (F = n(F); oe < E.length; oe++)
        ve = O(
          F,
          j,
          oe,
          E[oe],
          U
        ), ve !== null && (e && ve.alternate !== null && F.delete(
          ve.key === null ? oe : ve.key
        ), x = u(
          ve,
          x,
          oe
        ), _e === null ? W = ve : _e.sibling = ve, _e = ve);
      return e && F.forEach(function(un) {
        return t(j, un);
      }), ye && hl(j, oe), W;
    }
    function le(j, x, E, U) {
      if (E == null) throw Error(o(151));
      for (var W = null, _e = null, F = x, oe = x = 0, ve = null, Ne = E.next(); F !== null && !Ne.done; oe++, Ne = E.next()) {
        F.index > oe ? (ve = F, F = null) : ve = F.sibling;
        var un = A(j, F, Ne.value, U);
        if (un === null) {
          F === null && (F = ve);
          break;
        }
        e && F && un.alternate === null && t(j, F), x = u(un, x, oe), _e === null ? W = un : _e.sibling = un, _e = un, F = ve;
      }
      if (Ne.done)
        return l(j, F), ye && hl(j, oe), W;
      if (F === null) {
        for (; !Ne.done; oe++, Ne = E.next())
          Ne = H(j, Ne.value, U), Ne !== null && (x = u(Ne, x, oe), _e === null ? W = Ne : _e.sibling = Ne, _e = Ne);
        return ye && hl(j, oe), W;
      }
      for (F = n(F); !Ne.done; oe++, Ne = E.next())
        Ne = O(F, j, oe, Ne.value, U), Ne !== null && (e && Ne.alternate !== null && F.delete(Ne.key === null ? oe : Ne.key), x = u(Ne, x, oe), _e === null ? W = Ne : _e.sibling = Ne, _e = Ne);
      return e && F.forEach(function(I0) {
        return t(j, I0);
      }), ye && hl(j, oe), W;
    }
    function De(j, x, E, U) {
      if (typeof E == "object" && E !== null && E.type === X && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case C:
            e: {
              for (var W = E.key; x !== null; ) {
                if (x.key === W) {
                  if (W = E.type, W === X) {
                    if (x.tag === 7) {
                      l(
                        j,
                        x.sibling
                      ), U = i(
                        x,
                        E.props.children
                      ), U.return = j, j = U;
                      break e;
                    }
                  } else if (x.elementType === W || typeof W == "object" && W !== null && W.$$typeof === P && Mn(W) === x.type) {
                    l(
                      j,
                      x.sibling
                    ), U = i(x, E.props), Wa(U, E), U.return = j, j = U;
                    break e;
                  }
                  l(j, x);
                  break;
                } else t(j, x);
                x = x.sibling;
              }
              E.type === X ? (U = Nn(
                E.props.children,
                j.mode,
                U,
                E.key
              ), U.return = j, j = U) : (U = nu(
                E.type,
                E.key,
                E.props,
                null,
                j.mode,
                U
              ), Wa(U, E), U.return = j, j = U);
            }
            return f(j);
          case B:
            e: {
              for (W = E.key; x !== null; ) {
                if (x.key === W)
                  if (x.tag === 4 && x.stateNode.containerInfo === E.containerInfo && x.stateNode.implementation === E.implementation) {
                    l(
                      j,
                      x.sibling
                    ), U = i(x, E.children || []), U.return = j, j = U;
                    break e;
                  } else {
                    l(j, x);
                    break;
                  }
                else t(j, x);
                x = x.sibling;
              }
              U = nc(E, j.mode, U), U.return = j, j = U;
            }
            return f(j);
          case P:
            return E = Mn(E), De(
              j,
              x,
              E,
              U
            );
        }
        if (Ke(E))
          return Q(
            j,
            x,
            E,
            U
          );
        if (ae(E)) {
          if (W = ae(E), typeof W != "function") throw Error(o(150));
          return E = W.call(E), le(
            j,
            x,
            E,
            U
          );
        }
        if (typeof E.then == "function")
          return De(
            j,
            x,
            ou(E),
            U
          );
        if (E.$$typeof === te)
          return De(
            j,
            x,
            uu(j, E),
            U
          );
        fu(j, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, x !== null && x.tag === 6 ? (l(j, x.sibling), U = i(x, E), U.return = j, j = U) : (l(j, x), U = lc(E, j.mode, U), U.return = j, j = U), f(j)) : l(j, x);
    }
    return function(j, x, E, U) {
      try {
        Ja = 0;
        var W = De(
          j,
          x,
          E,
          U
        );
        return sa = null, W;
      } catch (F) {
        if (F === ua || F === cu) throw F;
        var _e = Ct(29, F, null, j.mode);
        return _e.lanes = U, _e.return = j, _e;
      } finally {
      }
    };
  }
  var On = Kf(!0), Ff = Kf(!1), Xl = !1;
  function gc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function vc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function kl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function $l(e, t, l) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Ee & 2) !== 0) {
      var i = n.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), n.pending = t, t = lu(e), Df(e, null, l), t;
    }
    return tu(e, n, t, l), lu(e);
  }
  function Ia(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var n = t.lanes;
      n &= e.pendingLanes, l |= n, t.lanes = l, Lo(e, l);
    }
  }
  function pc(e, t) {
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
  var yc = !1;
  function Pa() {
    if (yc) {
      var e = ia;
      if (e !== null) throw e;
    }
  }
  function ei(e, t, l, n) {
    yc = !1;
    var i = e.updateQueue;
    Xl = !1;
    var u = i.firstBaseUpdate, f = i.lastBaseUpdate, d = i.shared.pending;
    if (d !== null) {
      i.shared.pending = null;
      var b = d, T = b.next;
      b.next = null, f === null ? u = T : f.next = T, f = b;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, d = z.lastBaseUpdate, d !== f && (d === null ? z.firstBaseUpdate = T : d.next = T, z.lastBaseUpdate = b));
    }
    if (u !== null) {
      var H = i.baseState;
      f = 0, z = T = b = null, d = u;
      do {
        var A = d.lane & -536870913, O = A !== d.lane;
        if (O ? (ge & A) === A : (n & A) === A) {
          A !== 0 && A === aa && (yc = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, le = d;
            A = t;
            var De = l;
            switch (le.tag) {
              case 1:
                if (Q = le.payload, typeof Q == "function") {
                  H = Q.call(De, H, A);
                  break e;
                }
                H = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = le.payload, A = typeof Q == "function" ? Q.call(De, H, A) : Q, A == null) break e;
                H = M({}, H, A);
                break e;
              case 2:
                Xl = !0;
            }
          }
          A = d.callback, A !== null && (e.flags |= 64, O && (e.flags |= 8192), O = i.callbacks, O === null ? i.callbacks = [A] : O.push(A));
        } else
          O = {
            lane: A,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          }, z === null ? (T = z = O, b = H) : z = z.next = O, f |= A;
        if (d = d.next, d === null) {
          if (d = i.shared.pending, d === null)
            break;
          O = d, d = O.next, O.next = null, i.lastBaseUpdate = O, i.shared.pending = null;
        }
      } while (!0);
      z === null && (b = H), i.baseState = b, i.firstBaseUpdate = T, i.lastBaseUpdate = z, u === null && (i.shared.lanes = 0), Fl |= f, e.lanes = f, e.memoizedState = H;
    }
  }
  function Jf(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Wf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Jf(l[e], t);
  }
  var ca = S(null), du = S(0);
  function If(e, t) {
    e = El, G(du, e), G(ca, t), El = e | t.baseLanes;
  }
  function bc() {
    G(du, El), G(ca, ca.current);
  }
  function xc() {
    El = du.current, w(ca), w(du);
  }
  var Dt = S(null), Qt = null;
  function Vl(e) {
    var t = e.alternate;
    G(We, We.current & 1), G(Dt, e), Qt === null && (t === null || ca.current !== null || t.memoizedState !== null) && (Qt = e);
  }
  function Sc(e) {
    G(We, We.current), G(Dt, e), Qt === null && (Qt = e);
  }
  function Pf(e) {
    e.tag === 22 ? (G(We, We.current), G(Dt, e), Qt === null && (Qt = e)) : Ql();
  }
  function Ql() {
    G(We, We.current), G(Dt, Dt.current);
  }
  function zt(e) {
    w(Dt), Qt === e && (Qt = null), w(We);
  }
  var We = S(0);
  function mu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Rr(l) || Mr(l)))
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
  var pl = 0, re = null, Oe = null, tt = null, hu = !1, ra = !1, Cn = !1, gu = 0, ti = 0, oa = null, Xp = 0;
  function Qe() {
    throw Error(o(321));
  }
  function _c(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Ot(e[l], t[l])) return !1;
    return !0;
  }
  function Nc(e, t, l, n, i, u) {
    return pl = u, re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? Hd : qc, Cn = !1, u = l(n, i), Cn = !1, ra && (u = td(
      t,
      l,
      n,
      i
    )), ed(e), u;
  }
  function ed(e) {
    D.H = ai;
    var t = Oe !== null && Oe.next !== null;
    if (pl = 0, tt = Oe = re = null, hu = !1, ti = 0, oa = null, t) throw Error(o(300));
    e === null || lt || (e = e.dependencies, e !== null && iu(e) && (lt = !0));
  }
  function td(e, t, l, n) {
    re = e;
    var i = 0;
    do {
      if (ra && (oa = null), ti = 0, ra = !1, 25 <= i) throw Error(o(301));
      if (i += 1, tt = Oe = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      D.H = Bd, u = t(l, n);
    } while (ra);
    return u;
  }
  function kp() {
    var e = D.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? li(t) : t, e = e.useState()[0], (Oe !== null ? Oe.memoizedState : null) !== e && (re.flags |= 1024), t;
  }
  function jc() {
    var e = gu !== 0;
    return gu = 0, e;
  }
  function Ec(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Tc(e) {
    if (hu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      hu = !1;
    }
    pl = 0, tt = Oe = re = null, ra = !1, ti = gu = 0, oa = null;
  }
  function gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return tt === null ? re.memoizedState = tt = e : tt = tt.next = e, tt;
  }
  function Ie() {
    if (Oe === null) {
      var e = re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Oe.next;
    var t = tt === null ? re.memoizedState : tt.next;
    if (t !== null)
      tt = t, Oe = e;
    else {
      if (e === null)
        throw re.alternate === null ? Error(o(467)) : Error(o(310));
      Oe = e, e = {
        memoizedState: Oe.memoizedState,
        baseState: Oe.baseState,
        baseQueue: Oe.baseQueue,
        queue: Oe.queue,
        next: null
      }, tt === null ? re.memoizedState = tt = e : tt = tt.next = e;
    }
    return tt;
  }
  function vu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function li(e) {
    var t = ti;
    return ti += 1, oa === null && (oa = []), e = Vf(oa, e, t), t = re, (tt === null ? t.memoizedState : tt.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? Hd : qc), e;
  }
  function pu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return li(e);
      if (e.$$typeof === te) return rt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Rc(e) {
    var t = null, l = re.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var n = re.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (t = {
        data: n.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = vu(), re.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), n = 0; n < e; n++)
        l[n] = fe;
    return t.index++, l;
  }
  function yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function yu(e) {
    var t = Ie();
    return Mc(t, Oe, e);
  }
  function Mc(e, t, l) {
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
      var d = f = null, b = null, T = t, z = !1;
      do {
        var H = T.lane & -536870913;
        if (H !== T.lane ? (ge & H) === H : (pl & H) === H) {
          var A = T.revertLane;
          if (A === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), H === aa && (z = !0);
          else if ((pl & A) === A) {
            T = T.next, A === aa && (z = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, b === null ? (d = b = H, f = u) : b = b.next = H, re.lanes |= A, Fl |= A;
          H = T.action, Cn && l(u, H), u = T.hasEagerState ? T.eagerState : l(u, H);
        } else
          A = {
            lane: H,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, b === null ? (d = b = A, f = u) : b = b.next = A, re.lanes |= H, Fl |= H;
        T = T.next;
      } while (T !== null && T !== t);
      if (b === null ? f = u : b.next = d, !Ot(u, e.memoizedState) && (lt = !0, z && (l = ia, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = f, e.baseQueue = b, n.lastRenderedState = u;
    }
    return i === null && (n.lanes = 0), [e.memoizedState, n.dispatch];
  }
  function Ac(e) {
    var t = Ie(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var n = l.dispatch, i = l.pending, u = t.memoizedState;
    if (i !== null) {
      l.pending = null;
      var f = i = i.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== i);
      Ot(u, t.memoizedState) || (lt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, n];
  }
  function ld(e, t, l) {
    var n = re, i = Ie(), u = ye;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var f = !Ot(
      (Oe || i).memoizedState,
      l
    );
    if (f && (i.memoizedState = l, lt = !0), i = i.queue, Dc(id.bind(null, n, i, e), [
      e
    ]), i.getSnapshot !== t || f || tt !== null && tt.memoizedState.tag & 1) {
      if (n.flags |= 2048, fa(
        9,
        { destroy: void 0 },
        ad.bind(
          null,
          n,
          i,
          l,
          t
        ),
        null
      ), Ue === null) throw Error(o(349));
      u || (pl & 127) !== 0 || nd(n, t, l);
    }
    return l;
  }
  function nd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = re.updateQueue, t === null ? (t = vu(), re.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function ad(e, t, l, n) {
    t.value = l, t.getSnapshot = n, ud(t) && sd(e);
  }
  function id(e, t, l) {
    return l(function() {
      ud(t) && sd(e);
    });
  }
  function ud(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Ot(e, l);
    } catch {
      return !0;
    }
  }
  function sd(e) {
    var t = _n(e, 2);
    t !== null && Et(t, e, 2);
  }
  function Oc(e) {
    var t = gt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Cn) {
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
  function cd(e, t, l, n) {
    return e.baseState = l, Mc(
      e,
      Oe,
      typeof n == "function" ? n : yl
    );
  }
  function $p(e, t, l, n, i) {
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
      D.T !== null ? l(!0) : u.isTransition = !1, n(u), l = t.pending, l === null ? (u.next = t.pending = u, rd(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function rd(e, t) {
    var l = t.action, n = t.payload, i = e.state;
    if (t.isTransition) {
      var u = D.T, f = {};
      D.T = f;
      try {
        var d = l(i, n), b = D.S;
        b !== null && b(f, d), od(e, t, d);
      } catch (T) {
        Cc(e, t, T);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), D.T = u;
      }
    } else
      try {
        u = l(i, n), od(e, t, u);
      } catch (T) {
        Cc(e, t, T);
      }
  }
  function od(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        fd(e, t, n);
      },
      function(n) {
        return Cc(e, t, n);
      }
    ) : fd(e, t, l);
  }
  function fd(e, t, l) {
    t.status = "fulfilled", t.value = l, dd(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, rd(e, l)));
  }
  function Cc(e, t, l) {
    var n = e.pending;
    if (e.pending = null, n !== null) {
      n = n.next;
      do
        t.status = "rejected", t.reason = l, dd(t), t = t.next;
      while (t !== n);
    }
    e.action = null;
  }
  function dd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function md(e, t) {
    return t;
  }
  function hd(e, t) {
    if (ye) {
      var l = Ue.formState;
      if (l !== null) {
        e: {
          var n = re;
          if (ye) {
            if (Ge) {
              t: {
                for (var i = Ge, u = Vt; i.nodeType !== 8; ) {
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
                Ge = Zt(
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
      lastRenderedReducer: md,
      lastRenderedState: t
    }, l.queue = n, l = zd.bind(
      null,
      re,
      n
    ), n.dispatch = l, n = Oc(!1), u = Bc.bind(
      null,
      re,
      !1,
      n.queue
    ), n = gt(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, n.queue = i, l = $p.bind(
      null,
      re,
      i,
      u,
      l
    ), i.dispatch = l, n.memoizedState = e, [t, l, !1];
  }
  function gd(e) {
    var t = Ie();
    return vd(t, Oe, e);
  }
  function vd(e, t, l) {
    if (t = Mc(
      e,
      t,
      md
    )[0], e = yu(yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var n = li(t);
      } catch (f) {
        throw f === ua ? cu : f;
      }
    else n = t;
    t = Ie();
    var i = t.queue, u = i.dispatch;
    return l !== t.memoizedState && (re.flags |= 2048, fa(
      9,
      { destroy: void 0 },
      Vp.bind(null, i, l),
      null
    )), [n, u, e];
  }
  function Vp(e, t) {
    e.action = t;
  }
  function pd(e) {
    var t = Ie(), l = Oe;
    if (l !== null)
      return vd(t, l, e);
    Ie(), t = t.memoizedState, l = Ie();
    var n = l.queue.dispatch;
    return l.memoizedState = e, [t, n, !1];
  }
  function fa(e, t, l, n) {
    return e = { tag: e, create: l, deps: n, inst: t, next: null }, t = re.updateQueue, t === null && (t = vu(), re.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (n = l.next, l.next = e, e.next = n, t.lastEffect = e), e;
  }
  function yd() {
    return Ie().memoizedState;
  }
  function bu(e, t, l, n) {
    var i = gt();
    re.flags |= e, i.memoizedState = fa(
      1 | t,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function xu(e, t, l, n) {
    var i = Ie();
    n = n === void 0 ? null : n;
    var u = i.memoizedState.inst;
    Oe !== null && n !== null && _c(n, Oe.memoizedState.deps) ? i.memoizedState = fa(t, u, l, n) : (re.flags |= e, i.memoizedState = fa(
      1 | t,
      u,
      l,
      n
    ));
  }
  function bd(e, t) {
    bu(8390656, 8, e, t);
  }
  function Dc(e, t) {
    xu(2048, 8, e, t);
  }
  function Qp(e) {
    re.flags |= 4;
    var t = re.updateQueue;
    if (t === null)
      t = vu(), re.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function xd(e) {
    var t = Ie().memoizedState;
    return Qp({ ref: t, nextImpl: e }), function() {
      if ((Ee & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Sd(e, t) {
    return xu(4, 2, e, t);
  }
  function _d(e, t) {
    return xu(4, 4, e, t);
  }
  function Nd(e, t) {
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
  function jd(e, t, l) {
    l = l != null ? l.concat([e]) : null, xu(4, 4, Nd.bind(null, t, e), l);
  }
  function zc() {
  }
  function Ed(e, t) {
    var l = Ie();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    return t !== null && _c(t, n[1]) ? n[0] : (l.memoizedState = [e, t], e);
  }
  function Td(e, t) {
    var l = Ie();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    if (t !== null && _c(t, n[1]))
      return n[0];
    if (n = e(), Cn) {
      wl(!0);
      try {
        e();
      } finally {
        wl(!1);
      }
    }
    return l.memoizedState = [n, t], n;
  }
  function Uc(e, t, l) {
    return l === void 0 || (pl & 1073741824) !== 0 && (ge & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Rm(), re.lanes |= e, Fl |= e, l);
  }
  function Rd(e, t, l, n) {
    return Ot(l, t) ? l : ca.current !== null ? (e = Uc(e, l, n), Ot(e, t) || (lt = !0), e) : (pl & 42) === 0 || (pl & 1073741824) !== 0 && (ge & 261930) === 0 ? (lt = !0, e.memoizedState = l) : (e = Rm(), re.lanes |= e, Fl |= e, t);
  }
  function Md(e, t, l, n, i) {
    var u = Y.p;
    Y.p = u !== 0 && 8 > u ? u : 8;
    var f = D.T, d = {};
    D.T = d, Bc(e, !1, t, l);
    try {
      var b = i(), T = D.S;
      if (T !== null && T(d, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var z = Yp(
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
      Y.p = u, f !== null && d.types !== null && (f.types = d.types), D.T = f;
    }
  }
  function Zp() {
  }
  function wc(e, t, l, n) {
    if (e.tag !== 5) throw Error(o(476));
    var i = Ad(e).queue;
    Md(
      e,
      i,
      t,
      ee,
      l === null ? Zp : function() {
        return Od(e), l(n);
      }
    );
  }
  function Ad(e) {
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
  function Od(e) {
    var t = Ad(e);
    t.next === null && (t = e.alternate.memoizedState), ni(
      e,
      t.next.queue,
      {},
      Ht()
    );
  }
  function Hc() {
    return rt(xi);
  }
  function Cd() {
    return Ie().memoizedState;
  }
  function Dd() {
    return Ie().memoizedState;
  }
  function Kp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ht();
          e = kl(l);
          var n = $l(t, e, l);
          n !== null && (Et(n, t, l), Ia(n, t, l)), t = { cache: fc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Fp(e, t, l) {
    var n = Ht();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Su(e) ? Ud(t, l) : (l = ec(e, t, l, n), l !== null && (Et(l, e, n), wd(l, t, n)));
  }
  function zd(e, t, l) {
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
    if (Su(e)) Ud(t, i);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, d = u(f, l);
          if (i.hasEagerState = !0, i.eagerState = d, Ot(d, f))
            return tu(e, t, i, 0), Ue === null && eu(), !1;
        } catch {
        } finally {
        }
      if (l = ec(e, t, i, n), l !== null)
        return Et(l, e, n), wd(l, t, n), !0;
    }
    return !1;
  }
  function Bc(e, t, l, n) {
    if (n = {
      lane: 2,
      revertLane: gr(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Su(e)) {
      if (t) throw Error(o(479));
    } else
      t = ec(
        e,
        l,
        n,
        2
      ), t !== null && Et(t, e, 2);
  }
  function Su(e) {
    var t = e.alternate;
    return e === re || t !== null && t === re;
  }
  function Ud(e, t) {
    ra = hu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function wd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var n = t.lanes;
      n &= e.pendingLanes, l |= n, t.lanes = l, Lo(e, l);
    }
  }
  var ai = {
    readContext: rt,
    use: pu,
    useCallback: Qe,
    useContext: Qe,
    useEffect: Qe,
    useImperativeHandle: Qe,
    useLayoutEffect: Qe,
    useInsertionEffect: Qe,
    useMemo: Qe,
    useReducer: Qe,
    useRef: Qe,
    useState: Qe,
    useDebugValue: Qe,
    useDeferredValue: Qe,
    useTransition: Qe,
    useSyncExternalStore: Qe,
    useId: Qe,
    useHostTransitionStatus: Qe,
    useFormState: Qe,
    useActionState: Qe,
    useOptimistic: Qe,
    useMemoCache: Qe,
    useCacheRefresh: Qe
  };
  ai.useEffectEvent = Qe;
  var Hd = {
    readContext: rt,
    use: pu,
    useCallback: function(e, t) {
      return gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: rt,
    useEffect: bd,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, bu(
        4194308,
        4,
        Nd.bind(null, t, e),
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
      if (Cn) {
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
        if (Cn) {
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
      }, n.queue = e, e = e.dispatch = Fp.bind(
        null,
        re,
        e
      ), [n.memoizedState, e];
    },
    useRef: function(e) {
      var t = gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Oc(e);
      var t = e.queue, l = zd.bind(null, re, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = gt();
      return Uc(l, e, t);
    },
    useTransition: function() {
      var e = Oc(!1);
      return e = Md.bind(
        null,
        re,
        e.queue,
        !0,
        !1
      ), gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var n = re, i = gt();
      if (ye) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), Ue === null)
          throw Error(o(349));
        (ge & 127) !== 0 || nd(n, t, l);
      }
      i.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return i.queue = u, bd(id.bind(null, n, u, e), [
        e
      ]), n.flags |= 2048, fa(
        9,
        { destroy: void 0 },
        ad.bind(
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
      var e = gt(), t = Ue.identifierPrefix;
      if (ye) {
        var l = ll, n = tl;
        l = (n & ~(1 << 32 - At(n) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = gu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Xp++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Hc,
    useFormState: hd,
    useActionState: hd,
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
      return t.queue = l, t = Bc.bind(
        null,
        re,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Rc,
    useCacheRefresh: function() {
      return gt().memoizedState = Kp.bind(
        null,
        re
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
  }, qc = {
    readContext: rt,
    use: pu,
    useCallback: Ed,
    useContext: rt,
    useEffect: Dc,
    useImperativeHandle: jd,
    useInsertionEffect: Sd,
    useLayoutEffect: _d,
    useMemo: Td,
    useReducer: yu,
    useRef: yd,
    useState: function() {
      return yu(yl);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = Ie();
      return Rd(
        l,
        Oe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = yu(yl)[0], t = Ie().memoizedState;
      return [
        typeof e == "boolean" ? e : li(e),
        t
      ];
    },
    useSyncExternalStore: ld,
    useId: Cd,
    useHostTransitionStatus: Hc,
    useFormState: gd,
    useActionState: gd,
    useOptimistic: function(e, t) {
      var l = Ie();
      return cd(l, Oe, e, t);
    },
    useMemoCache: Rc,
    useCacheRefresh: Dd
  };
  qc.useEffectEvent = xd;
  var Bd = {
    readContext: rt,
    use: pu,
    useCallback: Ed,
    useContext: rt,
    useEffect: Dc,
    useImperativeHandle: jd,
    useInsertionEffect: Sd,
    useLayoutEffect: _d,
    useMemo: Td,
    useReducer: Ac,
    useRef: yd,
    useState: function() {
      return Ac(yl);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var l = Ie();
      return Oe === null ? Uc(l, e, t) : Rd(
        l,
        Oe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ac(yl)[0], t = Ie().memoizedState;
      return [
        typeof e == "boolean" ? e : li(e),
        t
      ];
    },
    useSyncExternalStore: ld,
    useId: Cd,
    useHostTransitionStatus: Hc,
    useFormState: pd,
    useActionState: pd,
    useOptimistic: function(e, t) {
      var l = Ie();
      return Oe !== null ? cd(l, Oe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Rc,
    useCacheRefresh: Dd
  };
  Bd.useEffectEvent = xd;
  function Lc(e, t, l, n) {
    t = e.memoizedState, l = l(n, t), l = l == null ? t : M({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Gc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var n = Ht(), i = kl(n);
      i.payload = t, l != null && (i.callback = l), t = $l(e, i, n), t !== null && (Et(t, e, n), Ia(t, e, n));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var n = Ht(), i = kl(n);
      i.tag = 1, i.payload = t, l != null && (i.callback = l), t = $l(e, i, n), t !== null && (Et(t, e, n), Ia(t, e, n));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ht(), n = kl(l);
      n.tag = 2, t != null && (n.callback = t), t = $l(e, n, l), t !== null && (Et(t, e, l), Ia(t, e, l));
    }
  };
  function qd(e, t, l, n, i, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, u, f) : t.prototype && t.prototype.isPureReactComponent ? !$a(l, n) || !$a(i, u) : !0;
  }
  function Ld(e, t, l, n) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, n), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, n), t.state !== e && Gc.enqueueReplaceState(t, t.state, null);
  }
  function Dn(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var n in t)
        n !== "ref" && (l[n] = t[n]);
    }
    if (e = e.defaultProps) {
      l === t && (l = M({}, l));
      for (var i in e)
        l[i] === void 0 && (l[i] = e[i]);
    }
    return l;
  }
  function Gd(e) {
    Pi(e);
  }
  function Yd(e) {
    console.error(e);
  }
  function Xd(e) {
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
  function kd(e, t, l) {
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
  function Yc(e, t, l) {
    return l = kl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      _u(e, t);
    }, l;
  }
  function $d(e) {
    return e = kl(e), e.tag = 3, e;
  }
  function Vd(e, t, l, n) {
    var i = l.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = n.value;
      e.payload = function() {
        return i(u);
      }, e.callback = function() {
        kd(t, l, n);
      };
    }
    var f = l.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      kd(t, l, n), typeof i != "function" && (Jl === null ? Jl = /* @__PURE__ */ new Set([this]) : Jl.add(this));
      var d = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function Jp(e, t, l, n, i) {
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
            return Qt === null ? Uu() : l.alternate === null && Ze === 0 && (Ze = 3), l.flags &= -257, l.flags |= 65536, l.lanes = i, n === ru ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : t.add(n), dr(e, n, i)), !1;
          case 22:
            return l.flags |= 65536, n === ru ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), dr(e, n, i)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return dr(e, n, i), Uu(), !1;
    }
    if (ye)
      return t = Dt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, n !== uc && (e = Error(o(422), { cause: n }), Za(Xt(e, l)))) : (n !== uc && (t = Error(o(423), {
        cause: n
      }), Za(
        Xt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, n = Xt(n, l), i = Yc(
        e.stateNode,
        n,
        i
      ), pc(e, i), Ze !== 4 && (Ze = 2)), !1;
    var u = Error(o(520), { cause: n });
    if (u = Xt(u, l), di === null ? di = [u] : di.push(u), Ze !== 4 && (Ze = 2), t === null) return !0;
    n = Xt(n, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = i & -i, l.lanes |= e, e = Yc(l.stateNode, n, e), pc(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Jl === null || !Jl.has(u))))
            return l.flags |= 65536, i &= -i, l.lanes |= i, i = $d(i), Vd(
              i,
              e,
              l,
              n
            ), pc(l, i), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Xc = Error(o(461)), lt = !1;
  function ot(e, t, l, n) {
    t.child = e === null ? Ff(t, null, l, n) : On(
      t,
      e.child,
      l,
      n
    );
  }
  function Qd(e, t, l, n, i) {
    l = l.render;
    var u = t.ref;
    if ("ref" in n) {
      var f = {};
      for (var d in n)
        d !== "ref" && (f[d] = n[d]);
    } else f = n;
    return Tn(t), n = Nc(
      e,
      t,
      l,
      f,
      u,
      i
    ), d = jc(), e !== null && !lt ? (Ec(e, t, i), bl(e, t, i)) : (ye && d && ac(t), t.flags |= 1, ot(e, t, n, i), t.child);
  }
  function Zd(e, t, l, n, i) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !tc(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, Kd(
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
    if (u = e.child, !Jc(e, i)) {
      var f = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : $a, l(f, n) && e.ref === t.ref)
        return bl(e, t, i);
    }
    return t.flags |= 1, e = ml(u, n), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Kd(e, t, l, n, i) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($a(u, n) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = n = u, Jc(e, i))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, bl(e, t, i);
    }
    return kc(
      e,
      t,
      l,
      n,
      i
    );
  }
  function Fd(e, t, l, n) {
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
        return Jd(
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
        ), u !== null ? If(t, u) : bc(), Pf(t);
      else
        return n = t.lanes = 536870912, Jd(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          n
        );
    } else
      u !== null ? (su(t, u.cachePool), If(t, u), Ql(), t.memoizedState = null) : (e !== null && su(t, null), bc(), Ql());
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
  function Jd(e, t, l, n, i) {
    var u = mc();
    return u = u === null ? null : { parent: et._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && su(t, null), bc(), Pf(t), e !== null && na(e, t, n, !0), t.childLanes = i, null;
  }
  function Nu(e, t) {
    return t = Eu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wd(e, t, l) {
    return On(t, e.child, null, l), e = Nu(t, t.pendingProps), e.flags |= 2, zt(t), t.memoizedState = null, e;
  }
  function Wp(e, t, l) {
    var n = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ye) {
        if (n.mode === "hidden")
          return e = Nu(t, n), t.lanes = 536870912, ii(null, e);
        if (Sc(t), (e = Ge) ? (e = rh(
          e,
          Vt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ql !== null ? { id: tl, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Uf(e), l.return = t, t.child = l, ct = t, Ge = null)) : e = null, e === null) throw Gl(t);
        return t.lanes = 536870912, null;
      }
      return Nu(t, n);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (Sc(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Wd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (lt || na(e, t, l, !1), i = (l & e.childLanes) !== 0, lt || i) {
        if (n = Ue, n !== null && (f = Go(n, l), f !== 0 && f !== u.retryLane))
          throw u.retryLane = f, _n(e, f), Et(n, e, f), Xc;
        Uu(), t = Wd(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, Ge = Zt(f.nextSibling), ct = t, ye = !0, Ll = null, Vt = !1, e !== null && Bf(t, e), t = Nu(t, n), t.flags |= 4096;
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
  function kc(e, t, l, n, i) {
    return Tn(t), l = Nc(
      e,
      t,
      l,
      n,
      void 0,
      i
    ), n = jc(), e !== null && !lt ? (Ec(e, t, i), bl(e, t, i)) : (ye && n && ac(t), t.flags |= 1, ot(e, t, l, i), t.child);
  }
  function Id(e, t, l, n, i, u) {
    return Tn(t), t.updateQueue = null, l = td(
      t,
      n,
      l,
      i
    ), ed(e), n = jc(), e !== null && !lt ? (Ec(e, t, u), bl(e, t, u)) : (ye && n && ac(t), t.flags |= 1, ot(e, t, l, u), t.child);
  }
  function Pd(e, t, l, n, i) {
    if (Tn(t), t.stateNode === null) {
      var u = Pn, f = l.contextType;
      typeof f == "object" && f !== null && (u = rt(f)), u = new l(n, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Gc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = n, u.state = t.memoizedState, u.refs = {}, gc(t), f = l.contextType, u.context = typeof f == "object" && f !== null ? rt(f) : Pn, u.state = t.memoizedState, f = l.getDerivedStateFromProps, typeof f == "function" && (Lc(
        t,
        l,
        f,
        n
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && Gc.enqueueReplaceState(u, u.state, null), ei(t, n, u, i), Pa(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), n = !0;
    } else if (e === null) {
      u = t.stateNode;
      var d = t.memoizedProps, b = Dn(l, d);
      u.props = b;
      var T = u.context, z = l.contextType;
      f = Pn, typeof z == "object" && z !== null && (f = rt(z));
      var H = l.getDerivedStateFromProps;
      z = typeof H == "function" || typeof u.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d || T !== f) && Ld(
        t,
        u,
        n,
        f
      ), Xl = !1;
      var A = t.memoizedState;
      u.state = A, ei(t, n, u, i), Pa(), T = t.memoizedState, d || A !== T || Xl ? (typeof H == "function" && (Lc(
        t,
        l,
        H,
        n
      ), T = t.memoizedState), (b = Xl || qd(
        t,
        l,
        b,
        n,
        A,
        T,
        f
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = n, t.memoizedState = T), u.props = n, u.state = T, u.context = f, n = b) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), n = !1);
    } else {
      u = t.stateNode, vc(e, t), f = t.memoizedProps, z = Dn(l, f), u.props = z, H = t.pendingProps, A = u.context, T = l.contextType, b = Pn, typeof T == "object" && T !== null && (b = rt(T)), d = l.getDerivedStateFromProps, (T = typeof d == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== H || A !== b) && Ld(
        t,
        u,
        n,
        b
      ), Xl = !1, A = t.memoizedState, u.state = A, ei(t, n, u, i), Pa();
      var O = t.memoizedState;
      f !== H || A !== O || Xl || e !== null && e.dependencies !== null && iu(e.dependencies) ? (typeof d == "function" && (Lc(
        t,
        l,
        d,
        n
      ), O = t.memoizedState), (z = Xl || qd(
        t,
        l,
        z,
        n,
        A,
        O,
        b
      ) || e !== null && e.dependencies !== null && iu(e.dependencies)) ? (T || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(n, O, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        n,
        O,
        b
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = n, t.memoizedState = O), u.props = n, u.state = O, u.context = b, n = z) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), n = !1);
    }
    return u = n, ju(e, t), n = (t.flags & 128) !== 0, u || n ? (u = t.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && n ? (t.child = On(
      t,
      e.child,
      null,
      i
    ), t.child = On(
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
  function em(e, t, l, n) {
    return jn(), t.flags |= 256, ot(e, t, l, n), t.child;
  }
  var $c = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Vc(e) {
    return { baseLanes: e, cachePool: kf() };
  }
  function Qc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= wt), e;
  }
  function tm(e, t, l) {
    var n = t.pendingProps, i = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (We.current & 2) !== 0), f && (i = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ye) {
        if (i ? Vl(t) : Ql(), (e = Ge) ? (e = rh(
          e,
          Vt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ql !== null ? { id: tl, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Uf(e), l.return = t, t.child = l, ct = t, Ge = null)) : e = null, e === null) throw Gl(t);
        return Mr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var d = n.children;
      return n = n.fallback, i ? (Ql(), i = t.mode, d = Eu(
        { mode: "hidden", children: d },
        i
      ), n = Nn(
        n,
        i,
        l,
        null
      ), d.return = t, n.return = t, d.sibling = n, t.child = d, n = t.child, n.memoizedState = Vc(l), n.childLanes = Qc(
        e,
        f,
        l
      ), t.memoizedState = $c, ii(null, n)) : (Vl(t), Zc(t, d));
    }
    var b = e.memoizedState;
    if (b !== null && (d = b.dehydrated, d !== null)) {
      if (u)
        t.flags & 256 ? (Vl(t), t.flags &= -257, t = Kc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (Ql(), t.child = e.child, t.flags |= 128, t = null) : (Ql(), d = n.fallback, i = t.mode, n = Eu(
          { mode: "visible", children: n.children },
          i
        ), d = Nn(
          d,
          i,
          l,
          null
        ), d.flags |= 2, n.return = t, d.return = t, n.sibling = d, t.child = n, On(
          t,
          e.child,
          null,
          l
        ), n = t.child, n.memoizedState = Vc(l), n.childLanes = Qc(
          e,
          f,
          l
        ), t.memoizedState = $c, t = ii(null, n));
      else if (Vl(t), Mr(d)) {
        if (f = d.nextSibling && d.nextSibling.dataset, f) var T = f.dgst;
        f = T, n = Error(o(419)), n.stack = "", n.digest = f, Za({ value: n, source: null, stack: null }), t = Kc(
          e,
          t,
          l
        );
      } else if (lt || na(e, t, l, !1), f = (l & e.childLanes) !== 0, lt || f) {
        if (f = Ue, f !== null && (n = Go(f, l), n !== 0 && n !== b.retryLane))
          throw b.retryLane = n, _n(e, n), Et(f, e, n), Xc;
        Rr(d) || Uu(), t = Kc(
          e,
          t,
          l
        );
      } else
        Rr(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = b.treeContext, Ge = Zt(
          d.nextSibling
        ), ct = t, ye = !0, Ll = null, Vt = !1, e !== null && Bf(t, e), t = Zc(
          t,
          n.children
        ), t.flags |= 4096);
      return t;
    }
    return i ? (Ql(), d = n.fallback, i = t.mode, b = e.child, T = b.sibling, n = ml(b, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = b.subtreeFlags & 65011712, T !== null ? d = ml(
      T,
      d
    ) : (d = Nn(
      d,
      i,
      l,
      null
    ), d.flags |= 2), d.return = t, n.return = t, n.sibling = d, t.child = n, ii(null, n), n = t.child, d = e.child.memoizedState, d === null ? d = Vc(l) : (i = d.cachePool, i !== null ? (b = et._currentValue, i = i.parent !== b ? { parent: b, pool: b } : i) : i = kf(), d = {
      baseLanes: d.baseLanes | l,
      cachePool: i
    }), n.memoizedState = d, n.childLanes = Qc(
      e,
      f,
      l
    ), t.memoizedState = $c, ii(e.child, n)) : (Vl(t), l = e.child, e = l.sibling, l = ml(l, {
      mode: "visible",
      children: n.children
    }), l.return = t, l.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Zc(e, t) {
    return t = Eu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Eu(e, t) {
    return e = Ct(22, e, null, t), e.lanes = 0, e;
  }
  function Kc(e, t, l) {
    return On(t, e.child, null, l), e = Zc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function lm(e, t, l) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t), rc(e.return, t, l);
  }
  function Fc(e, t, l, n, i, u) {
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
  function nm(e, t, l) {
    var n = t.pendingProps, i = n.revealOrder, u = n.tail;
    n = n.children;
    var f = We.current, d = (f & 2) !== 0;
    if (d ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, G(We, f), ot(e, t, n, l), n = ye ? Qa : 0, !d && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && lm(e, l, t);
        else if (e.tag === 19)
          lm(e, l, t);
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
        l = i, l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null), Fc(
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
        Fc(
          t,
          !0,
          l,
          null,
          u,
          n
        );
        break;
      case "together":
        Fc(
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
  function Jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && iu(e)));
  }
  function Ip(e, t, l) {
    switch (t.tag) {
      case 3:
        Fe(t, t.stateNode.containerInfo), Yl(t, et, e.memoizedState.cache), jn();
        break;
      case 27:
      case 5:
        zl(t);
        break;
      case 4:
        Fe(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Sc(t), null;
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null ? (Vl(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? tm(e, t, l) : (Vl(t), e = bl(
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
            return nm(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), G(We, We.current), n) break;
        return null;
      case 22:
        return t.lanes = 0, Fd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Yl(t, et, e.memoizedState.cache);
    }
    return bl(e, t, l);
  }
  function am(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!Jc(e, l) && (t.flags & 128) === 0)
          return lt = !1, Ip(
            e,
            t,
            l
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, ye && (t.flags & 1048576) !== 0 && Hf(t, Qa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (e = Mn(t.elementType), t.type = e, typeof e == "function")
            tc(e) ? (n = Dn(e, n), t.tag = 1, t = Pd(
              null,
              t,
              e,
              n,
              l
            )) : (t.tag = 0, t = kc(
              null,
              t,
              e,
              n,
              l
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === k) {
                t.tag = 11, t = Qd(
                  null,
                  t,
                  e,
                  n,
                  l
                );
                break e;
              } else if (i === V) {
                t.tag = 14, t = Zd(
                  null,
                  t,
                  e,
                  n,
                  l
                );
                break e;
              }
            }
            throw t = Te(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return kc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return n = t.type, i = Dn(
          n,
          t.pendingProps
        ), Pd(
          e,
          t,
          n,
          i,
          l
        );
      case 3:
        e: {
          if (Fe(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          n = t.pendingProps;
          var u = t.memoizedState;
          i = u.element, vc(e, t), ei(t, n, null, l);
          var f = t.memoizedState;
          if (n = f.cache, Yl(t, et, n), n !== u.cache && oc(
            t,
            [et],
            l,
            !0
          ), Pa(), n = f.element, u.isDehydrated)
            if (u = {
              element: n,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = em(
                e,
                t,
                n,
                l
              );
              break e;
            } else if (n !== i) {
              i = Xt(
                Error(o(424)),
                t
              ), Za(i), t = em(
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
              for (Ge = Zt(e.firstChild), ct = t, ye = !0, Ll = null, Vt = !0, l = Ff(
                t,
                null,
                n,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
            }
          else {
            if (jn(), n === i) {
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
        return ju(e, t), e === null ? (l = gh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ye || (l = t.type, e = t.pendingProps, n = Yu(
          ce.current
        ).createElement(l), n[st] = t, n[bt] = e, ft(n, l, e), it(n), t.stateNode = n) : t.memoizedState = gh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zl(t), e === null && ye && (n = t.stateNode = dh(
          t.type,
          t.pendingProps,
          ce.current
        ), ct = t, Vt = !0, i = Ge, en(t.type) ? (Ar = i, Ge = Zt(n.firstChild)) : Ge = i), ot(
          e,
          t,
          t.pendingProps.children,
          l
        ), ju(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ye && ((i = n = Ge) && (n = M0(
          n,
          t.type,
          t.pendingProps,
          Vt
        ), n !== null ? (t.stateNode = n, ct = t, Ge = Zt(n.firstChild), Vt = !1, i = !0) : i = !1), i || Gl(t)), zl(t), i = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, n = u.children, jr(i, u) ? n = null : f !== null && jr(i, f) && (t.flags |= 32), t.memoizedState !== null && (i = Nc(
          e,
          t,
          kp,
          null,
          null,
          l
        ), xi._currentValue = i), ju(e, t), ot(e, t, n, l), t.child;
      case 6:
        return e === null && ye && ((e = l = Ge) && (l = A0(
          l,
          t.pendingProps,
          Vt
        ), l !== null ? (t.stateNode = l, ct = t, Ge = null, e = !0) : e = !1), e || Gl(t)), null;
      case 13:
        return tm(e, t, l);
      case 4:
        return Fe(
          t,
          t.stateNode.containerInfo
        ), n = t.pendingProps, e === null ? t.child = On(
          t,
          null,
          n,
          l
        ) : ot(e, t, n, l), t.child;
      case 11:
        return Qd(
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
        return i = t.type._context, n = t.pendingProps.children, Tn(t), i = rt(i), n = n(i), t.flags |= 1, ot(e, t, n, l), t.child;
      case 14:
        return Zd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Kd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return nm(e, t, l);
      case 31:
        return Wp(e, t, l);
      case 22:
        return Fd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Tn(t), n = rt(et), e === null ? (i = mc(), i === null && (i = Ue, u = fc(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= l), i = u), t.memoizedState = { parent: n, cache: i }, gc(t), Yl(t, et, i)) : ((e.lanes & l) !== 0 && (vc(e, t), ei(t, null, null, l), Pa()), i = e.memoizedState, u = t.memoizedState, i.parent !== n ? (i = { parent: n, cache: n }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Yl(t, et, n)) : (n = u.cache, Yl(t, et, n), n !== i.cache && oc(
          t,
          [et],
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
  function Wc(e, t, l, n, i) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Cm()) e.flags |= 8192;
        else
          throw An = ru, hc;
    } else e.flags &= -16777217;
  }
  function im(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !xh(t))
      if (Cm()) e.flags |= 8192;
      else
        throw An = ru, hc;
  }
  function Tu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Bo() : 536870912, e.lanes |= t, ga |= t);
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
  function Ye(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, n = 0;
    if (t)
      for (var i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, n |= i.subtreeFlags & 65011712, n |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, n |= i.subtreeFlags, n |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= n, e.childLanes = l, t;
  }
  function Pp(e, t, l) {
    var n = t.pendingProps;
    switch (ic(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ye(t), null;
      case 1:
        return Ye(t), null;
      case 3:
        return l = t.stateNode, n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), vl(et), $e(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (la(t) ? xl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, sc())), Ye(t), null;
      case 26:
        var i = t.type, u = t.memoizedState;
        return e === null ? (xl(t), u !== null ? (Ye(t), im(t, u)) : (Ye(t), Wc(
          t,
          i,
          null,
          n,
          l
        ))) : u ? u !== e.memoizedState ? (xl(t), Ye(t), im(t, u)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== n && xl(t), Ye(t), Wc(
          t,
          i,
          e,
          n,
          l
        )), null;
      case 27:
        if (hn(t), l = ce.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && xl(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          e = $.current, la(t) ? qf(t) : (e = dh(i, n, l), t.stateNode = e, xl(t));
        }
        return Ye(t), null;
      case 5:
        if (hn(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== n && xl(t);
        else {
          if (!n) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          if (u = $.current, la(t))
            qf(t);
          else {
            var f = Yu(
              ce.current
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
        return Ye(t), Wc(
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
          if (e = ce.current, la(t)) {
            if (e = t.stateNode, l = t.memoizedProps, n = null, i = ct, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  n = i.memoizedProps;
              }
            e[st] = t, e = !!(e.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || th(e.nodeValue, l)), e || Gl(t, !0);
          } else
            e = Yu(e).createTextNode(
              n
            ), e[st] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (n = la(t), l !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[st] = t;
            } else
              jn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            l = sc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ye(t), null;
      case 13:
        if (n = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = la(t), n !== null && n.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(o(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(o(317));
              i[st] = t;
            } else
              jn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), i = !1;
          } else
            i = sc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (zt(t), t) : (zt(t), null);
        }
        return zt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = n !== null, e = e !== null && e.memoizedState !== null, l && (n = t.child, i = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (i = n.alternate.memoizedState.cachePool.pool), u = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), u !== i && (n.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Tu(t, t.updateQueue), Ye(t), null);
      case 4:
        return $e(), e === null && br(t.stateNode.containerInfo), Ye(t), null;
      case 10:
        return vl(t.type), Ye(t), null;
      case 19:
        if (w(We), n = t.memoizedState, n === null) return Ye(t), null;
        if (i = (t.flags & 128) !== 0, u = n.rendering, u === null)
          if (i) ui(n, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = mu(e), u !== null) {
                  for (t.flags |= 128, ui(n, !1), e = u.updateQueue, t.updateQueue = e, Tu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    zf(l, e), l = l.sibling;
                  return G(
                    We,
                    We.current & 1 | 2
                  ), ye && hl(t, n.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            n.tail !== null && Le() > Cu && (t.flags |= 128, i = !0, ui(n, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = mu(u), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Tu(t, e), ui(n, !0), n.tail === null && n.tailMode === "hidden" && !u.alternate && !ye)
                return Ye(t), null;
            } else
              2 * Le() - n.renderingStartTime > Cu && l !== 536870912 && (t.flags |= 128, i = !0, ui(n, !1), t.lanes = 4194304);
          n.isBackwards ? (u.sibling = t.child, t.child = u) : (e = n.last, e !== null ? e.sibling = u : t.child = u, n.last = u);
        }
        return n.tail !== null ? (e = n.tail, n.rendering = e, n.tail = e.sibling, n.renderingStartTime = Le(), e.sibling = null, l = We.current, G(
          We,
          i ? l & 1 | 2 : l & 1
        ), ye && hl(t, n.treeForkCount), e) : (Ye(t), null);
      case 22:
      case 23:
        return zt(t), xc(), n = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== n && (t.flags |= 8192) : n && (t.flags |= 8192), n ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), l = t.updateQueue, l !== null && Tu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), n = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), n !== l && (t.flags |= 2048), e !== null && w(Rn), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), vl(et), Ye(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function e0(e, t) {
    switch (ic(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return vl(et), $e(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return hn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (zt(t), t.alternate === null)
            throw Error(o(340));
          jn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (zt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          jn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return w(We), null;
      case 4:
        return $e(), null;
      case 10:
        return vl(t.type), null;
      case 22:
      case 23:
        return zt(t), xc(), e !== null && w(Rn), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return vl(et), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function um(e, t) {
    switch (ic(t), t.tag) {
      case 3:
        vl(et), $e();
        break;
      case 26:
      case 27:
      case 5:
        hn(t);
        break;
      case 4:
        $e();
        break;
      case 31:
        t.memoizedState !== null && zt(t);
        break;
      case 13:
        zt(t);
        break;
      case 19:
        w(We);
        break;
      case 10:
        vl(t.type);
        break;
      case 22:
      case 23:
        zt(t), xc(), e !== null && w(Rn);
        break;
      case 24:
        vl(et);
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
      Me(t, t.return, d);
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
              var b = l, T = d;
              try {
                T();
              } catch (z) {
                Me(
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
      Me(t, t.return, z);
    }
  }
  function sm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Wf(t, l);
      } catch (n) {
        Me(e, e.return, n);
      }
    }
  }
  function cm(e, t, l) {
    l.props = Dn(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Me(e, t, n);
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
      Me(e, t, i);
    }
  }
  function nl(e, t) {
    var l = e.ref, n = e.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (i) {
          Me(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          Me(e, t, i);
        }
      else l.current = null;
  }
  function rm(e) {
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
      Me(e, e.return, i);
    }
  }
  function Ic(e, t, l) {
    try {
      var n = e.stateNode;
      _0(n, e.type, l, t), n[bt] = t;
    } catch (i) {
      Me(e, e.return, i);
    }
  }
  function om(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && en(e.type) || e.tag === 4;
  }
  function Pc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || om(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && en(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function er(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = fl));
    else if (n !== 4 && (n === 27 && en(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (er(e, t, l), e = e.sibling; e !== null; )
        er(e, t, l), e = e.sibling;
  }
  function Ru(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (n !== 4 && (n === 27 && en(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (Ru(e, t, l), e = e.sibling; e !== null; )
        Ru(e, t, l), e = e.sibling;
  }
  function fm(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var n = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      ft(t, n, l), t[st] = e, t[bt] = l;
    } catch (u) {
      Me(e, e.return, u);
    }
  }
  var Sl = !1, nt = !1, tr = !1, dm = typeof WeakSet == "function" ? WeakSet : Set, ut = null;
  function t0(e, t) {
    if (e = e.containerInfo, _r = Ku, e = jf(e), Ks(e)) {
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
            var f = 0, d = -1, b = -1, T = 0, z = 0, H = e, A = null;
            t: for (; ; ) {
              for (var O; H !== l || i !== 0 && H.nodeType !== 3 || (d = f + i), H !== u || n !== 0 && H.nodeType !== 3 || (b = f + n), H.nodeType === 3 && (f += H.nodeValue.length), (O = H.firstChild) !== null; )
                A = H, H = O;
              for (; ; ) {
                if (H === e) break t;
                if (A === l && ++T === i && (d = f), A === u && ++z === n && (b = f), (O = H.nextSibling) !== null) break;
                H = A, A = H.parentNode;
              }
              H = O;
            }
            l = d === -1 || b === -1 ? null : { start: d, end: b };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Nr = { focusedElem: e, selectionRange: l }, Ku = !1, ut = t; ut !== null; )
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
                  var Q = Dn(
                    l.type,
                    i
                  );
                  e = n.getSnapshotBeforeUpdate(
                    Q,
                    u
                  ), n.__reactInternalSnapshotBeforeUpdate = e;
                } catch (le) {
                  Me(
                    l,
                    l.return,
                    le
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9)
                  Tr(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Tr(e);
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
  function mm(e, t, l) {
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
              Me(l, l.return, f);
            }
          else {
            var i = Dn(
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
              Me(
                l,
                l.return,
                f
              );
            }
          }
        n & 64 && sm(l), n & 512 && ci(l, l.return);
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
            Wf(e, t);
          } catch (f) {
            Me(l, l.return, f);
          }
        }
        break;
      case 27:
        t === null && n & 4 && fm(l);
      case 26:
      case 5:
        Nl(e, l), t === null && n & 4 && rm(l), n & 512 && ci(l, l.return);
        break;
      case 12:
        Nl(e, l);
        break;
      case 31:
        Nl(e, l), n & 4 && vm(e, l);
        break;
      case 13:
        Nl(e, l), n & 4 && pm(e, l), n & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = o0.bind(
          null,
          l
        ), O0(e, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || Sl, !n) {
          t = t !== null && t.memoizedState !== null || nt, i = Sl;
          var u = nt;
          Sl = n, (nt = t) && !u ? jl(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : Nl(e, l), Sl = i, nt = u;
        }
        break;
      case 30:
        break;
      default:
        Nl(e, l);
    }
  }
  function hm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, hm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Cs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ke = null, St = !1;
  function _l(e, t, l) {
    for (l = l.child; l !== null; )
      gm(e, t, l), l = l.sibling;
  }
  function gm(e, t, l) {
    if (Mt && typeof Mt.onCommitFiberUnmount == "function")
      try {
        Mt.onCommitFiberUnmount(rl, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        nt || nl(l, t), _l(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        nt || nl(l, t);
        var n = ke, i = St;
        en(l.type) && (ke = l.stateNode, St = !1), _l(
          e,
          t,
          l
        ), pi(l.stateNode), ke = n, St = i;
        break;
      case 5:
        nt || nl(l, t);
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
              Me(
                l,
                t,
                u
              );
            }
          else
            try {
              ke.removeChild(l.stateNode);
            } catch (u) {
              Me(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        ke !== null && (St ? (e = ke, sh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Na(e)) : sh(ke, l.stateNode));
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
        Zl(2, l, t), nt || Zl(4, l, t), _l(
          e,
          t,
          l
        );
        break;
      case 1:
        nt || (nl(l, t), n = l.stateNode, typeof n.componentWillUnmount == "function" && cm(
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
        nt = (n = nt) || l.memoizedState !== null, _l(
          e,
          t,
          l
        ), nt = n;
        break;
      default:
        _l(
          e,
          t,
          l
        );
    }
  }
  function vm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Na(e);
      } catch (l) {
        Me(t, t.return, l);
      }
    }
  }
  function pm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Na(e);
      } catch (l) {
        Me(t, t.return, l);
      }
  }
  function l0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new dm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new dm()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Mu(e, t) {
    var l = l0(e);
    t.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var i = f0.bind(null, e, n);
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
        gm(u, f, i), ke = null, St = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ym(t, e), t = t.sibling;
  }
  var Wt = null;
  function ym(e, t) {
    var l = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        _t(t, e), Nt(e), n & 4 && (Zl(3, e, e.return), si(3, e), Zl(5, e, e.return));
        break;
      case 1:
        _t(t, e), Nt(e), n & 512 && (nt || l === null || nl(l, l.return)), n & 64 && Sl && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? n : l.concat(n))));
        break;
      case 26:
        var i = Wt;
        if (_t(t, e), Nt(e), n & 512 && (nt || l === null || nl(l, l.return)), n & 4) {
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
                      var f = yh(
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
                      if (f = yh(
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
                bh(
                  i,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = ph(
                i,
                n,
                e.memoizedProps
              );
          else
            u !== n ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, n === null ? bh(
              i,
              e.type,
              e.stateNode
            ) : ph(
              i,
              n,
              e.memoizedProps
            )) : n === null && e.stateNode !== null && Ic(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        _t(t, e), Nt(e), n & 512 && (nt || l === null || nl(l, l.return)), l !== null && n & 4 && Ic(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (_t(t, e), Nt(e), n & 512 && (nt || l === null || nl(l, l.return)), e.flags & 32) {
          i = e.stateNode;
          try {
            Qn(i, "");
          } catch (Q) {
            Me(e, e.return, Q);
          }
        }
        n & 4 && e.stateNode != null && (i = e.memoizedProps, Ic(
          e,
          i,
          l !== null ? l.memoizedProps : i
        )), n & 1024 && (tr = !0);
        break;
      case 6:
        if (_t(t, e), Nt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          n = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = n;
          } catch (Q) {
            Me(e, e.return, Q);
          }
        }
        break;
      case 3:
        if ($u = null, i = Wt, Wt = Xu(t.containerInfo), _t(t, e), Wt = i, Nt(e), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Na(t.containerInfo);
          } catch (Q) {
            Me(e, e.return, Q);
          }
        tr && (tr = !1, bm(e));
        break;
      case 4:
        n = Wt, Wt = Xu(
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
        _t(t, e), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Ou = Le()), n & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Mu(e, n)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var b = l !== null && l.memoizedState !== null, T = Sl, z = nt;
        if (Sl = T || i, nt = z || b, _t(t, e), nt = z, Sl = T, Nt(e), n & 8192)
          e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (l === null || b || Sl || nt || zn(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                b = l = t;
                try {
                  if (u = b.stateNode, i)
                    f = u.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    d = b.stateNode;
                    var H = b.memoizedProps.style, A = H != null && H.hasOwnProperty("display") ? H.display : null;
                    d.style.display = A == null || typeof A == "boolean" ? "" : ("" + A).trim();
                  }
                } catch (Q) {
                  Me(b, b.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                b = t;
                try {
                  b.stateNode.nodeValue = i ? "" : b.memoizedProps;
                } catch (Q) {
                  Me(b, b.return, Q);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                b = t;
                try {
                  var O = b.stateNode;
                  i ? ch(O, !0) : ch(b.stateNode, !1);
                } catch (Q) {
                  Me(b, b.return, Q);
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
          if (om(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var i = l.stateNode, u = Pc(e);
            Ru(e, u, i);
            break;
          case 5:
            var f = l.stateNode;
            l.flags & 32 && (Qn(f, ""), l.flags &= -33);
            var d = Pc(e);
            Ru(e, d, f);
            break;
          case 3:
          case 4:
            var b = l.stateNode.containerInfo, T = Pc(e);
            er(
              e,
              T,
              b
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (z) {
        Me(e, e.return, z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function bm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        bm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Nl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        mm(e, t.alternate, t), t = t.sibling;
  }
  function zn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Zl(4, t, t.return), zn(t);
          break;
        case 1:
          nl(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && cm(
            t,
            t.return,
            l
          ), zn(t);
          break;
        case 27:
          pi(t.stateNode);
        case 26:
        case 5:
          nl(t, t.return), zn(t);
          break;
        case 22:
          t.memoizedState === null && zn(t);
          break;
        case 30:
          zn(t);
          break;
        default:
          zn(t);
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
            } catch (T) {
              Me(n, n.return, T);
            }
          if (n = u, i = n.updateQueue, i !== null) {
            var d = n.stateNode;
            try {
              var b = i.shared.hiddenCallbacks;
              if (b !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < b.length; i++)
                  Jf(b[i], d);
            } catch (T) {
              Me(n, n.return, T);
            }
          }
          l && f & 64 && sm(u), ci(u, u.return);
          break;
        case 27:
          fm(u);
        case 26:
        case 5:
          jl(
            i,
            u,
            l
          ), l && n === null && f & 4 && rm(u), ci(u, u.return);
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
          ), l && f & 4 && vm(i, u);
          break;
        case 13:
          jl(
            i,
            u,
            l
          ), l && f & 4 && pm(i, u);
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
  function lr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Ka(l));
  }
  function nr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ka(e));
  }
  function It(e, t, l, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        xm(
          e,
          t,
          l,
          n
        ), t = t.sibling;
  }
  function xm(e, t, l, n) {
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
            Me(t, t.return, b);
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
        )), i & 2048 && lr(f, t);
        break;
      case 24:
        It(
          e,
          t,
          l,
          n
        ), i & 2048 && nr(t.alternate, t);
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
      var u = e, f = t, d = l, b = n, T = f.flags;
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
          )), i && T & 2048 && lr(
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
          ), i && T & 2048 && nr(f.alternate, f);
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
            ri(l, n), i & 2048 && lr(
              n.alternate,
              n
            );
            break;
          case 24:
            ri(l, n), i & 2048 && nr(n.alternate, n);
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
        Sm(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function Sm(e, t, l) {
    switch (e.tag) {
      case 26:
        ma(
          e,
          t,
          l
        ), e.flags & oi && e.memoizedState !== null && X0(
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
        Wt = Xu(e.stateNode.containerInfo), ma(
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
  function _m(e) {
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
          ut = n, jm(
            n,
            e
          );
        }
      _m(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Nm(e), e = e.sibling;
  }
  function Nm(e) {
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
          ut = n, jm(
            n,
            e
          );
        }
      _m(e);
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
  function jm(e, t) {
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
          if (hm(n), n === l) {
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
  var n0 = {
    getCacheForType: function(e) {
      var t = rt(et), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return rt(et).controller.signal;
    }
  }, a0 = typeof WeakMap == "function" ? WeakMap : Map, Ee = 0, Ue = null, me = null, ge = 0, Re = 0, Ut = null, Kl = !1, ha = !1, ar = !1, El = 0, Ze = 0, Fl = 0, Un = 0, ir = 0, wt = 0, ga = 0, di = null, jt = null, ur = !1, Ou = 0, Em = 0, Cu = 1 / 0, Du = null, Jl = null, at = 0, Wl = null, va = null, Tl = 0, sr = 0, cr = null, Tm = null, mi = 0, rr = null;
  function Ht() {
    return (Ee & 2) !== 0 && ge !== 0 ? ge & -ge : D.T !== null ? gr() : Yo();
  }
  function Rm() {
    if (wt === 0)
      if ((ge & 536870912) === 0 || ye) {
        var e = Gi;
        Gi <<= 1, (Gi & 3932160) === 0 && (Gi = 262144), wt = e;
      } else wt = 536870912;
    return e = Dt.current, e !== null && (e.flags |= 32), wt;
  }
  function Et(e, t, l) {
    (e === Ue && (Re === 2 || Re === 9) || e.cancelPendingCommit !== null) && (pa(e, 0), Il(
      e,
      ge,
      wt,
      !1
    )), Ua(e, l), ((Ee & 2) === 0 || e !== Ue) && (e === Ue && ((Ee & 2) === 0 && (Un |= l), Ze === 4 && Il(
      e,
      ge,
      wt,
      !1
    )), al(e));
  }
  function Mm(e, t, l) {
    if ((Ee & 6) !== 0) throw Error(o(327));
    var n = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || za(e, t), i = n ? s0(e, t) : fr(e, t, !0), u = n;
    do {
      if (i === 0) {
        ha && !n && Il(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !i0(l)) {
          i = fr(e, t, !1), u = !1;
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
              if (b && (pa(d, f).flags |= 256), f = fr(
                d,
                f,
                !1
              ), f !== 2) {
                if (ar && !b) {
                  d.errorRecoveryDisabledLanes |= u, Un |= u, i = 4;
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
          pa(e, 0), Il(e, t, 0, !0);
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
          if ((t & 62914560) === t && (i = Ou + 300 - Le(), 10 < i)) {
            if (Il(
              n,
              t,
              wt,
              !Kl
            ), Xi(n, 0, !0) !== 0) break e;
            Tl = t, n.timeoutHandle = ih(
              Am.bind(
                null,
                n,
                l,
                jt,
                Du,
                ur,
                t,
                wt,
                Un,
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
          Am(
            n,
            l,
            jt,
            Du,
            ur,
            t,
            wt,
            Un,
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
  function Am(e, t, l, n, i, u, f, d, b, T, z, H, A, O) {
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
      }, Sm(
        t,
        u,
        H
      );
      var Q = (u & 62914560) === u ? Ou - Le() : (u & 4194048) === u ? Em - Le() : 0;
      if (Q = k0(
        H,
        Q
      ), Q !== null) {
        Tl = u, e.cancelPendingCommit = Q(
          Bm.bind(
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
            A,
            O
          )
        ), Il(e, u, f, !T);
        return;
      }
    }
    Bm(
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
  function i0(e) {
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
    t &= ~ir, t &= ~Un, e.suspendedLanes |= t, e.pingedLanes &= ~t, n && (e.warmLanes |= t), n = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var u = 31 - At(i), f = 1 << u;
      n[u] = -1, i &= ~f;
    }
    l !== 0 && qo(e, l, t);
  }
  function zu() {
    return (Ee & 6) === 0 ? (hi(0), !1) : !0;
  }
  function or() {
    if (me !== null) {
      if (Re === 0)
        var e = me.return;
      else
        e = me, gl = En = null, Tc(e), sa = null, Ja = 0, e = me;
      for (; e !== null; )
        um(e.alternate, e), e = e.return;
      me = null;
    }
  }
  function pa(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, E0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Tl = 0, or(), Ue = e, me = l = ml(e.current, null), ge = t, Re = 0, Ut = null, Kl = !1, ha = za(e, t), ar = !1, ga = wt = ir = Un = Fl = Ze = 0, jt = di = null, ur = !1, (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - At(n), u = 1 << i;
        t |= e[i], n &= ~u;
      }
    return El = t, eu(), l;
  }
  function Om(e, t) {
    re = null, D.H = ai, t === ua || t === cu ? (t = Qf(), Re = 3) : t === hc ? (t = Qf(), Re = 4) : Re = t === Xc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ut = t, me === null && (Ze = 1, _u(
      e,
      Xt(t, e.current)
    ));
  }
  function Cm() {
    var e = Dt.current;
    return e === null ? !0 : (ge & 4194048) === ge ? Qt === null : (ge & 62914560) === ge || (ge & 536870912) !== 0 ? e === Qt : !1;
  }
  function Dm() {
    var e = D.H;
    return D.H = ai, e === null ? ai : e;
  }
  function zm() {
    var e = D.A;
    return D.A = n0, e;
  }
  function Uu() {
    Ze = 4, Kl || (ge & 4194048) !== ge && Dt.current !== null || (ha = !0), (Fl & 134217727) === 0 && (Un & 134217727) === 0 || Ue === null || Il(
      Ue,
      ge,
      wt,
      !1
    );
  }
  function fr(e, t, l) {
    var n = Ee;
    Ee |= 2;
    var i = Dm(), u = zm();
    (Ue !== e || ge !== t) && (Du = null, pa(e, t)), t = !1;
    var f = Ze;
    e: do
      try {
        if (Re !== 0 && me !== null) {
          var d = me, b = Ut;
          switch (Re) {
            case 8:
              or(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Dt.current === null && (t = !0);
              var T = Re;
              if (Re = 0, Ut = null, ya(e, d, b, T), l && ha) {
                f = 0;
                break e;
              }
              break;
            default:
              T = Re, Re = 0, Ut = null, ya(e, d, b, T);
          }
        }
        u0(), f = Ze;
        break;
      } catch (z) {
        Om(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, gl = En = null, Ee = n, D.H = i, D.A = u, me === null && (Ue = null, ge = 0, eu()), f;
  }
  function u0() {
    for (; me !== null; ) Um(me);
  }
  function s0(e, t) {
    var l = Ee;
    Ee |= 2;
    var n = Dm(), i = zm();
    Ue !== e || ge !== t ? (Du = null, Cu = Le() + 500, pa(e, t)) : ha = za(
      e,
      t
    );
    e: do
      try {
        if (Re !== 0 && me !== null) {
          t = me;
          var u = Ut;
          t: switch (Re) {
            case 1:
              Re = 0, Ut = null, ya(e, t, u, 1);
              break;
            case 2:
            case 9:
              if ($f(u)) {
                Re = 0, Ut = null, wm(t);
                break;
              }
              t = function() {
                Re !== 2 && Re !== 9 || Ue !== e || (Re = 7), al(e);
              }, u.then(t, t);
              break e;
            case 3:
              Re = 7;
              break e;
            case 4:
              Re = 5;
              break e;
            case 7:
              $f(u) ? (Re = 0, Ut = null, wm(t)) : (Re = 0, Ut = null, ya(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (me.tag) {
                case 26:
                  f = me.memoizedState;
                case 5:
                case 27:
                  var d = me;
                  if (f ? xh(f) : d.stateNode.complete) {
                    Re = 0, Ut = null;
                    var b = d.sibling;
                    if (b !== null) me = b;
                    else {
                      var T = d.return;
                      T !== null ? (me = T, wu(T)) : me = null;
                    }
                    break t;
                  }
              }
              Re = 0, Ut = null, ya(e, t, u, 5);
              break;
            case 6:
              Re = 0, Ut = null, ya(e, t, u, 6);
              break;
            case 8:
              or(), Ze = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        c0();
        break;
      } catch (z) {
        Om(e, z);
      }
    while (!0);
    return gl = En = null, D.H = n, D.A = i, Ee = l, me !== null ? 0 : (Ue = null, ge = 0, eu(), Ze);
  }
  function c0() {
    for (; me !== null && !pt(); )
      Um(me);
  }
  function Um(e) {
    var t = am(e.alternate, e, El);
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : me = t;
  }
  function wm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Id(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ge
        );
        break;
      case 11:
        t = Id(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ge
        );
        break;
      case 5:
        Tc(t);
      default:
        um(l, t), t = me = zf(t, El), t = am(l, t, El);
    }
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : me = t;
  }
  function ya(e, t, l, n) {
    gl = En = null, Tc(t), sa = null, Ja = 0;
    var i = t.return;
    try {
      if (Jp(
        e,
        i,
        t,
        l,
        ge
      )) {
        Ze = 1, _u(
          e,
          Xt(l, e.current)
        ), me = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw me = i, u;
      Ze = 1, _u(
        e,
        Xt(l, e.current)
      ), me = null;
      return;
    }
    t.flags & 32768 ? (ye || n === 1 ? e = !0 : ha || (ge & 536870912) !== 0 ? e = !1 : (Kl = e = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = Dt.current, n !== null && n.tag === 13 && (n.flags |= 16384))), Hm(t, e)) : wu(t);
  }
  function wu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Hm(
          t,
          Kl
        );
        return;
      }
      e = t.return;
      var l = Pp(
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
    Ze === 0 && (Ze = 5);
  }
  function Hm(e, t) {
    do {
      var l = e0(e.alternate, e);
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
    Ze = 6, me = null;
  }
  function Bm(e, t, l, n, i, u, f, d, b) {
    e.cancelPendingCommit = null;
    do
      Hu();
    while (at !== 0);
    if ((Ee & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= Ps, Yv(
        e,
        l,
        u,
        f,
        d,
        b
      ), e === Ue && (me = Ue = null, ge = 0), va = t, Wl = e, Tl = l, sr = u, cr = i, Tm = n, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, d0(vn, function() {
        return Xm(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), n = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || n) {
        n = D.T, D.T = null, i = Y.p, Y.p = 2, f = Ee, Ee |= 4;
        try {
          t0(e, t, l);
        } finally {
          Ee = f, Y.p = i, D.T = n;
        }
      }
      at = 1, qm(), Lm(), Gm();
    }
  }
  function qm() {
    if (at === 1) {
      at = 0;
      var e = Wl, t = va, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = D.T, D.T = null;
        var n = Y.p;
        Y.p = 2;
        var i = Ee;
        Ee |= 4;
        try {
          ym(t, e);
          var u = Nr, f = jf(e.containerInfo), d = u.focusedElem, b = u.selectionRange;
          if (f !== d && d && d.ownerDocument && Nf(
            d.ownerDocument.documentElement,
            d
          )) {
            if (b !== null && Ks(d)) {
              var T = b.start, z = b.end;
              if (z === void 0 && (z = T), "selectionStart" in d)
                d.selectionStart = T, d.selectionEnd = Math.min(
                  z,
                  d.value.length
                );
              else {
                var H = d.ownerDocument || document, A = H && H.defaultView || window;
                if (A.getSelection) {
                  var O = A.getSelection(), Q = d.textContent.length, le = Math.min(b.start, Q), De = b.end === void 0 ? le : Math.min(b.end, Q);
                  !O.extend && le > De && (f = De, De = le, le = f);
                  var j = _f(
                    d,
                    le
                  ), x = _f(
                    d,
                    De
                  );
                  if (j && x && (O.rangeCount !== 1 || O.anchorNode !== j.node || O.anchorOffset !== j.offset || O.focusNode !== x.node || O.focusOffset !== x.offset)) {
                    var E = H.createRange();
                    E.setStart(j.node, j.offset), O.removeAllRanges(), le > De ? (O.addRange(E), O.extend(x.node, x.offset)) : (E.setEnd(x.node, x.offset), O.addRange(E));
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
          Ku = !!_r, Nr = _r = null;
        } finally {
          Ee = i, Y.p = n, D.T = l;
        }
      }
      e.current = t, at = 2;
    }
  }
  function Lm() {
    if (at === 2) {
      at = 0;
      var e = Wl, t = va, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = D.T, D.T = null;
        var n = Y.p;
        Y.p = 2;
        var i = Ee;
        Ee |= 4;
        try {
          mm(e, t.alternate, t);
        } finally {
          Ee = i, Y.p = n, D.T = l;
        }
      }
      at = 3;
    }
  }
  function Gm() {
    if (at === 4 || at === 3) {
      at = 0, Je();
      var e = Wl, t = va, l = Tl, n = Tm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? at = 5 : (at = 0, va = Wl = null, Ym(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (i === 0 && (Jl = null), As(l), t = t.stateNode, Mt && typeof Mt.onCommitFiberRoot == "function")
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
        t = D.T, i = Y.p, Y.p = 2, D.T = null;
        try {
          for (var u = e.onRecoverableError, f = 0; f < n.length; f++) {
            var d = n[f];
            u(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          D.T = t, Y.p = i;
        }
      }
      (Tl & 3) !== 0 && Hu(), al(e), i = e.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? e === rr ? mi++ : (mi = 0, rr = e) : mi = 0, hi(0);
    }
  }
  function Ym(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ka(t)));
  }
  function Hu() {
    return qm(), Lm(), Gm(), Xm();
  }
  function Xm() {
    if (at !== 5) return !1;
    var e = Wl, t = sr;
    sr = 0;
    var l = As(Tl), n = D.T, i = Y.p;
    try {
      Y.p = 32 > l ? 32 : l, D.T = null, l = cr, cr = null;
      var u = Wl, f = Tl;
      if (at = 0, va = Wl = null, Tl = 0, (Ee & 6) !== 0) throw Error(o(331));
      var d = Ee;
      if (Ee |= 4, Nm(u.current), xm(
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
      Y.p = i, D.T = n, Ym(e, t);
    }
  }
  function km(e, t, l) {
    t = Xt(l, t), t = Yc(e.stateNode, t, 2), e = $l(e, t, 2), e !== null && (Ua(e, 2), al(e));
  }
  function Me(e, t, l) {
    if (e.tag === 3)
      km(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          km(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Jl === null || !Jl.has(n))) {
            e = Xt(l, e), l = $d(2), n = $l(t, l, 2), n !== null && (Vd(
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
  function dr(e, t, l) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new a0();
      var i = /* @__PURE__ */ new Set();
      n.set(t, i);
    } else
      i = n.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), n.set(t, i));
    i.has(l) || (ar = !0, i.add(l), e = r0.bind(null, e, t, l), t.then(e, e));
  }
  function r0(e, t, l) {
    var n = e.pingCache;
    n !== null && n.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ue === e && (ge & l) === l && (Ze === 4 || Ze === 3 && (ge & 62914560) === ge && 300 > Le() - Ou ? (Ee & 2) === 0 && pa(e, 0) : ir |= l, ga === ge && (ga = 0)), al(e);
  }
  function $m(e, t) {
    t === 0 && (t = Bo()), e = _n(e, t), e !== null && (Ua(e, t), al(e));
  }
  function o0(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), $m(e, l);
  }
  function f0(e, t) {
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
    n !== null && n.delete(t), $m(e, l);
  }
  function d0(e, t) {
    return qe(e, t);
  }
  var Bu = null, ba = null, mr = !1, qu = !1, hr = !1, Pl = 0;
  function al(e) {
    e !== ba && e.next === null && (ba === null ? Bu = ba = e : ba = ba.next = e), qu = !0, mr || (mr = !0, h0());
  }
  function hi(e, t) {
    if (!hr && qu) {
      hr = !0;
      do
        for (var l = !1, n = Bu; n !== null; ) {
          if (e !== 0) {
            var i = n.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var f = n.suspendedLanes, d = n.pingedLanes;
              u = (1 << 31 - At(42 | e) + 1) - 1, u &= i & ~(f & ~d), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Km(n, u));
          } else
            u = ge, u = Xi(
              n,
              n === Ue ? u : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (u & 3) === 0 || za(n, u) || (l = !0, Km(n, u));
          n = n.next;
        }
      while (l);
      hr = !1;
    }
  }
  function m0() {
    Vm();
  }
  function Vm() {
    qu = mr = !1;
    var e = 0;
    Pl !== 0 && j0() && (e = Pl);
    for (var t = Le(), l = null, n = Bu; n !== null; ) {
      var i = n.next, u = Qm(n, t);
      u === 0 ? (n.next = null, l === null ? Bu = i : l.next = i, i === null && (ba = l)) : (l = n, (e !== 0 || (u & 3) !== 0) && (qu = !0)), n = i;
    }
    at !== 0 && at !== 5 || hi(e), Pl !== 0 && (Pl = 0);
  }
  function Qm(e, t) {
    for (var l = e.suspendedLanes, n = e.pingedLanes, i = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - At(u), d = 1 << f, b = i[f];
      b === -1 ? ((d & l) === 0 || (d & n) !== 0) && (i[f] = Gv(d, t)) : b <= t && (e.expiredLanes |= d), u &= ~d;
    }
    if (t = Ue, l = ge, l = Xi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n = e.callbackNode, l === 0 || e === t && (Re === 2 || Re === 9) || e.cancelPendingCommit !== null)
      return n !== null && n !== null && vt(n), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || za(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (n !== null && vt(n), As(l)) {
        case 2:
        case 8:
          l = Ca;
          break;
        case 32:
          l = vn;
          break;
        case 268435456:
          l = qt;
          break;
        default:
          l = vn;
      }
      return n = Zm.bind(null, e), l = qe(l, n), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return n !== null && n !== null && vt(n), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Zm(e, t) {
    if (at !== 0 && at !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Hu() && e.callbackNode !== l)
      return null;
    var n = ge;
    return n = Xi(
      e,
      e === Ue ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), n === 0 ? null : (Mm(e, n, t), Qm(e, Le()), e.callbackNode != null && e.callbackNode === l ? Zm.bind(null, e) : null);
  }
  function Km(e, t) {
    if (Hu()) return null;
    Mm(e, t, !0);
  }
  function h0() {
    T0(function() {
      (Ee & 6) !== 0 ? qe(
        Ul,
        m0
      ) : Vm();
    });
  }
  function gr() {
    if (Pl === 0) {
      var e = aa;
      e === 0 && (e = Li, Li <<= 1, (Li & 261888) === 0 && (Li = 256)), Pl = e;
    }
    return Pl;
  }
  function Fm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Qi("" + e);
  }
  function Jm(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function g0(e, t, l, n, i) {
    if (t === "submit" && l && l.stateNode === i) {
      var u = Fm(
        (i[bt] || null).action
      ), f = n.submitter;
      f && (t = (t = f[bt] || null) ? Fm(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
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
                  var b = f ? Jm(i, f) : new FormData(i);
                  wc(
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
                typeof u == "function" && (d.preventDefault(), b = f ? Jm(i, f) : new FormData(i), wc(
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
  for (var vr = 0; vr < Is.length; vr++) {
    var pr = Is[vr], v0 = pr.toLowerCase(), p0 = pr[0].toUpperCase() + pr.slice(1);
    Jt(
      v0,
      "on" + p0
    );
  }
  Jt(Rf, "onAnimationEnd"), Jt(Mf, "onAnimationIteration"), Jt(Af, "onAnimationStart"), Jt("dblclick", "onDoubleClick"), Jt("focusin", "onFocus"), Jt("focusout", "onBlur"), Jt(zp, "onTransitionRun"), Jt(Up, "onTransitionStart"), Jt(wp, "onTransitionCancel"), Jt(Of, "onTransitionEnd"), $n("onMouseEnter", ["mouseout", "mouseover"]), $n("onMouseLeave", ["mouseout", "mouseover"]), $n("onPointerEnter", ["pointerout", "pointerover"]), $n("onPointerLeave", ["pointerout", "pointerover"]), yn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), yn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), yn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), yn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), yn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), yn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var gi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), y0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gi)
  );
  function Wm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var n = e[l], i = n.event;
      n = n.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var f = n.length - 1; 0 <= f; f--) {
            var d = n[f], b = d.instance, T = d.currentTarget;
            if (d = d.listener, b !== u && i.isPropagationStopped())
              break e;
            u = d, i.currentTarget = T;
            try {
              u(i);
            } catch (z) {
              Pi(z);
            }
            i.currentTarget = null, u = b;
          }
        else
          for (f = 0; f < n.length; f++) {
            if (d = n[f], b = d.instance, T = d.currentTarget, d = d.listener, b !== u && i.isPropagationStopped())
              break e;
            u = d, i.currentTarget = T;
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
    var l = t[Os];
    l === void 0 && (l = t[Os] = /* @__PURE__ */ new Set());
    var n = e + "__bubble";
    l.has(n) || (Im(t, e, 2, !1), l.add(n));
  }
  function yr(e, t, l) {
    var n = 0;
    t && (n |= 4), Im(
      l,
      e,
      n,
      t
    );
  }
  var Lu = "_reactListening" + Math.random().toString(36).slice(2);
  function br(e) {
    if (!e[Lu]) {
      e[Lu] = !0, $o.forEach(function(l) {
        l !== "selectionchange" && (y0.has(l) || yr(l, !1, e), yr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Lu] || (t[Lu] = !0, yr("selectionchange", !1, t));
    }
  }
  function Im(e, t, l, n) {
    switch (Rh(t)) {
      case 2:
        var i = Q0;
        break;
      case 8:
        i = Z0;
        break;
      default:
        i = Ur;
    }
    l = i.bind(
      null,
      t,
      l,
      e
    ), i = void 0, !Ls || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), n ? i !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, l, !0) : i !== void 0 ? e.addEventListener(t, l, {
      passive: i
    }) : e.addEventListener(t, l, !1);
  }
  function xr(e, t, l, n, i) {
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
    lf(function() {
      var T = u, z = Bs(l), H = [];
      e: {
        var A = Cf.get(e);
        if (A !== void 0) {
          var O = Ji, Q = e;
          switch (e) {
            case "keypress":
              if (Ki(l) === 0) break e;
            case "keydown":
            case "keyup":
              O = fp;
              break;
            case "focusin":
              Q = "focus", O = ks;
              break;
            case "focusout":
              Q = "blur", O = ks;
              break;
            case "beforeblur":
            case "afterblur":
              O = ks;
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
              O = uf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Pv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = hp;
              break;
            case Rf:
            case Mf:
            case Af:
              O = lp;
              break;
            case Of:
              O = vp;
              break;
            case "scroll":
            case "scrollend":
              O = Wv;
              break;
            case "wheel":
              O = yp;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = ap;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = cf;
              break;
            case "toggle":
            case "beforetoggle":
              O = xp;
          }
          var le = (t & 4) !== 0, De = !le && (e === "scroll" || e === "scrollend"), j = le ? A !== null ? A + "Capture" : null : A;
          le = [];
          for (var x = T, E; x !== null; ) {
            var U = x;
            if (E = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || E === null || j === null || (U = Ba(x, j), U != null && le.push(
              vi(x, U, E)
            )), De) break;
            x = x.return;
          }
          0 < le.length && (A = new O(
            A,
            Q,
            null,
            l,
            z
          ), H.push({ event: A, listeners: le }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (A = e === "mouseover" || e === "pointerover", O = e === "mouseout" || e === "pointerout", A && l !== Hs && (Q = l.relatedTarget || l.fromElement) && (Yn(Q) || Q[Gn]))
            break e;
          if ((O || A) && (A = z.window === z ? z : (A = z.ownerDocument) ? A.defaultView || A.parentWindow : window, O ? (Q = l.relatedTarget || l.toElement, O = T, Q = Q ? Yn(Q) : null, Q !== null && (De = g(Q), le = Q.tag, Q !== De || le !== 5 && le !== 27 && le !== 6) && (Q = null)) : (O = null, Q = T), O !== Q)) {
            if (le = uf, U = "onMouseLeave", j = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (le = cf, U = "onPointerLeave", j = "onPointerEnter", x = "pointer"), De = O == null ? A : Ha(O), E = Q == null ? A : Ha(Q), A = new le(
              U,
              x + "leave",
              O,
              l,
              z
            ), A.target = De, A.relatedTarget = E, U = null, Yn(z) === T && (le = new le(
              j,
              x + "enter",
              Q,
              l,
              z
            ), le.target = E, le.relatedTarget = De, U = le), De = U, O && Q)
              t: {
                for (le = b0, j = O, x = Q, E = 0, U = j; U; U = le(U))
                  E++;
                U = 0;
                for (var W = x; W; W = le(W))
                  U++;
                for (; 0 < E - U; )
                  j = le(j), E--;
                for (; 0 < U - E; )
                  x = le(x), U--;
                for (; E--; ) {
                  if (j === x || x !== null && j === x.alternate) {
                    le = j;
                    break t;
                  }
                  j = le(j), x = le(x);
                }
                le = null;
              }
            else le = null;
            O !== null && Pm(
              H,
              A,
              O,
              le,
              !1
            ), Q !== null && De !== null && Pm(
              H,
              De,
              Q,
              le,
              !0
            );
          }
        }
        e: {
          if (A = T ? Ha(T) : window, O = A.nodeName && A.nodeName.toLowerCase(), O === "select" || O === "input" && A.type === "file")
            var _e = vf;
          else if (hf(A))
            if (pf)
              _e = Op;
            else {
              _e = Mp;
              var F = Rp;
            }
          else
            O = A.nodeName, !O || O.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? T && ws(T.elementType) && (_e = vf) : _e = Ap;
          if (_e && (_e = _e(e, T))) {
            gf(
              H,
              _e,
              l,
              z
            );
            break e;
          }
          F && F(e, A, T), e === "focusout" && T && A.type === "number" && T.memoizedProps.value != null && Us(A, "number", A.value);
        }
        switch (F = T ? Ha(T) : window, e) {
          case "focusin":
            (hf(F) || F.contentEditable === "true") && (Jn = F, Fs = T, Va = null);
            break;
          case "focusout":
            Va = Fs = Jn = null;
            break;
          case "mousedown":
            Js = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Js = !1, Ef(H, l, z);
            break;
          case "selectionchange":
            if (Dp) break;
          case "keydown":
          case "keyup":
            Ef(H, l, z);
        }
        var oe;
        if (Vs)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          Fn ? df(e, l) && (ve = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ve = "onCompositionStart");
        ve && (rf && l.locale !== "ko" && (Fn || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Fn && (oe = nf()) : (Bl = z, Gs = "value" in Bl ? Bl.value : Bl.textContent, Fn = !0)), F = Gu(T, ve), 0 < F.length && (ve = new sf(
          ve,
          e,
          null,
          l,
          z
        ), H.push({ event: ve, listeners: F }), oe ? ve.data = oe : (oe = mf(l), oe !== null && (ve.data = oe)))), (oe = _p ? Np(e, l) : jp(e, l)) && (ve = Gu(T, "onBeforeInput"), 0 < ve.length && (F = new sf(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          z
        ), H.push({
          event: F,
          listeners: ve
        }), F.data = oe)), g0(
          H,
          e,
          T,
          l,
          z
        );
      }
      Wm(H, t);
    });
  }
  function vi(e, t, l) {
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
        vi(e, i, u)
      ), i = Ba(e, t), i != null && n.push(
        vi(e, i, u)
      )), e.tag === 3) return n;
      e = e.return;
    }
    return [];
  }
  function b0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Pm(e, t, l, n, i) {
    for (var u = t._reactName, f = []; l !== null && l !== n; ) {
      var d = l, b = d.alternate, T = d.stateNode;
      if (d = d.tag, b !== null && b === n) break;
      d !== 5 && d !== 26 && d !== 27 || T === null || (b = T, i ? (T = Ba(l, u), T != null && f.unshift(
        vi(l, T, b)
      )) : i || (T = Ba(l, u), T != null && f.push(
        vi(l, T, b)
      ))), l = l.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var x0 = /\r\n?/g, S0 = /\u0000|\uFFFD/g;
  function eh(e) {
    return (typeof e == "string" ? e : "" + e).replace(x0, `
`).replace(S0, "");
  }
  function th(e, t) {
    return t = eh(t), eh(e) === t;
  }
  function Ce(e, t, l, n, i, u) {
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
        ef(e, n, u);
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
          typeof u == "function" && (l === "formAction" ? (t !== "input" && Ce(e, t, "name", i.name, i, null), Ce(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Ce(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Ce(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Ce(e, t, "encType", i.encType, i, null), Ce(e, t, "method", i.method, i, null), Ce(e, t, "target", i.target, i, null)));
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
        he("beforetoggle", e), he("toggle", e), ki(e, "popover", n);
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
        ki(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Fv.get(l) || l, ki(e, l, n));
    }
  }
  function Sr(e, t, l, n, i, u) {
    switch (l) {
      case "style":
        ef(e, n, u);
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
        if (!Vo.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (i = l.endsWith("Capture"), t = l.slice(2, i ? l.length - 7 : void 0), u = e[bt] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, i), typeof n == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, n, i);
              break e;
            }
            l in e ? e[l] = n : n === !0 ? e.setAttribute(l, "") : ki(e, l, n);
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
                  Ce(e, t, u, f, l, null);
              }
          }
        i && Ce(e, t, "srcSet", l.srcSet, l, null), n && Ce(e, t, "src", l.src, l, null);
        return;
      case "input":
        he("invalid", e);
        var d = u = f = i = null, b = null, T = null;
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
                  T = z;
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
                  Ce(e, t, n, z, l, null);
              }
          }
        Jo(
          e,
          u,
          d,
          b,
          T,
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
                Ce(e, t, i, d, l, null);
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
                Ce(e, t, f, d, l, null);
            }
        Io(e, n, i, u);
        return;
      case "option":
        for (b in l)
          if (l.hasOwnProperty(b) && (n = l[b], n != null))
            switch (b) {
              case "selected":
                e.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Ce(e, t, b, n, l, null);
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
        for (T in l)
          if (l.hasOwnProperty(T) && (n = l[T], n != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ce(e, t, T, n, l, null);
            }
        return;
      default:
        if (ws(t)) {
          for (z in l)
            l.hasOwnProperty(z) && (n = l[z], n !== void 0 && Sr(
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
      l.hasOwnProperty(d) && (n = l[d], n != null && Ce(e, t, d, n, l, null));
  }
  function _0(e, t, l, n) {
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
        var i = null, u = null, f = null, d = null, b = null, T = null, z = null;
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
                n.hasOwnProperty(O) || Ce(e, t, O, null, n, H);
            }
        }
        for (var A in n) {
          var O = n[A];
          if (H = l[A], n.hasOwnProperty(A) && (O != null || H != null))
            switch (A) {
              case "type":
                u = O;
                break;
              case "name":
                i = O;
                break;
              case "checked":
                T = O;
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
                O !== H && Ce(
                  e,
                  t,
                  A,
                  O,
                  n,
                  H
                );
            }
        }
        zs(
          e,
          f,
          d,
          b,
          T,
          z,
          u,
          i
        );
        return;
      case "select":
        O = f = d = A = null;
        for (u in l)
          if (b = l[u], l.hasOwnProperty(u) && b != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = b;
              default:
                n.hasOwnProperty(u) || Ce(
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
                A = u;
                break;
              case "defaultValue":
                d = u;
                break;
              case "multiple":
                f = u;
              default:
                u !== b && Ce(
                  e,
                  t,
                  i,
                  u,
                  n,
                  b
                );
            }
        t = d, l = f, n = O, A != null ? Vn(e, !!l, A, !1) : !!n != !!l && (t != null ? Vn(e, !!l, t, !0) : Vn(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        O = A = null;
        for (d in l)
          if (i = l[d], l.hasOwnProperty(d) && i != null && !n.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ce(e, t, d, null, n, i);
            }
        for (f in n)
          if (i = n[f], u = l[f], n.hasOwnProperty(f) && (i != null || u != null))
            switch (f) {
              case "value":
                A = i;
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
                i !== u && Ce(e, t, f, i, n, u);
            }
        Wo(e, A, O);
        return;
      case "option":
        for (var Q in l)
          if (A = l[Q], l.hasOwnProperty(Q) && A != null && !n.hasOwnProperty(Q))
            switch (Q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ce(
                  e,
                  t,
                  Q,
                  null,
                  n,
                  A
                );
            }
        for (b in n)
          if (A = n[b], O = l[b], n.hasOwnProperty(b) && A !== O && (A != null || O != null))
            switch (b) {
              case "selected":
                e.selected = A && typeof A != "function" && typeof A != "symbol";
                break;
              default:
                Ce(
                  e,
                  t,
                  b,
                  A,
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
        for (var le in l)
          A = l[le], l.hasOwnProperty(le) && A != null && !n.hasOwnProperty(le) && Ce(e, t, le, null, n, A);
        for (T in n)
          if (A = n[T], O = l[T], n.hasOwnProperty(T) && A !== O && (A != null || O != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(o(137, t));
                break;
              default:
                Ce(
                  e,
                  t,
                  T,
                  A,
                  n,
                  O
                );
            }
        return;
      default:
        if (ws(t)) {
          for (var De in l)
            A = l[De], l.hasOwnProperty(De) && A !== void 0 && !n.hasOwnProperty(De) && Sr(
              e,
              t,
              De,
              void 0,
              n,
              A
            );
          for (z in n)
            A = n[z], O = l[z], !n.hasOwnProperty(z) || A === O || A === void 0 && O === void 0 || Sr(
              e,
              t,
              z,
              A,
              n,
              O
            );
          return;
        }
    }
    for (var j in l)
      A = l[j], l.hasOwnProperty(j) && A != null && !n.hasOwnProperty(j) && Ce(e, t, j, null, n, A);
    for (H in n)
      A = n[H], O = l[H], !n.hasOwnProperty(H) || A === O || A == null && O == null || Ce(e, t, H, A, n, O);
  }
  function lh(e) {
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
  function N0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var i = l[n], u = i.transferSize, f = i.initiatorType, d = i.duration;
        if (u && d && lh(f)) {
          for (f = 0, d = i.responseEnd, n += 1; n < l.length; n++) {
            var b = l[n], T = b.startTime;
            if (T > d) break;
            var z = b.transferSize, H = b.initiatorType;
            z && lh(H) && (b = b.responseEnd, f += z * (b < d ? 1 : (d - T) / (b - T)));
          }
          if (--n, t += 8 * (u + f) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var _r = null, Nr = null;
  function Yu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function nh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ah(e, t) {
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
  function jr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Er = null;
  function j0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Er ? !1 : (Er = e, !0) : (Er = null, !1);
  }
  var ih = typeof setTimeout == "function" ? setTimeout : void 0, E0 = typeof clearTimeout == "function" ? clearTimeout : void 0, uh = typeof Promise == "function" ? Promise : void 0, T0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof uh < "u" ? function(e) {
    return uh.resolve(null).then(e).catch(R0);
  } : ih;
  function R0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function en(e) {
    return e === "head";
  }
  function sh(e, t) {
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
          pi(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, pi(l);
          for (var u = l.firstChild; u; ) {
            var f = u.nextSibling, d = u.nodeName;
            u[wa] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = f;
          }
        } else
          l === "body" && pi(e.ownerDocument.body);
      l = i;
    } while (l);
    Na(t);
  }
  function ch(e, t) {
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
  function Tr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Tr(l), Cs(l);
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
  function M0(e, t, l, n) {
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
  function A0(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Zt(e.nextSibling), e === null)) return null;
    return e;
  }
  function rh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Zt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Rr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Mr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function O0(e, t) {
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
  var Ar = null;
  function oh(e) {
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
  function fh(e) {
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
  function dh(e, t, l) {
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
  function pi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Cs(e);
  }
  var Kt = /* @__PURE__ */ new Map(), mh = /* @__PURE__ */ new Set();
  function Xu(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Rl = Y.d;
  Y.d = {
    f: C0,
    r: D0,
    D: z0,
    C: U0,
    L: w0,
    m: H0,
    X: q0,
    S: B0,
    M: L0
  };
  function C0() {
    var e = Rl.f(), t = zu();
    return e || t;
  }
  function D0(e) {
    var t = Xn(e);
    t !== null && t.tag === 5 && t.type === "form" ? Od(t) : Rl.r(e);
  }
  var xa = typeof document > "u" ? null : document;
  function hh(e, t, l) {
    var n = xa;
    if (n && typeof t == "string" && t) {
      var i = Gt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof l == "string" && (i += '[crossorigin="' + l + '"]'), mh.has(i) || (mh.add(i), e = { rel: e, crossOrigin: l, href: t }, n.querySelector(i) === null && (t = n.createElement("link"), ft(t, "link", e), it(t), n.head.appendChild(t)));
    }
  }
  function z0(e) {
    Rl.D(e), hh("dns-prefetch", e, null);
  }
  function U0(e, t) {
    Rl.C(e, t), hh("preconnect", e, t);
  }
  function w0(e, t, l) {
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
      Kt.has(u) || (e = M(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Kt.set(u, e), n.querySelector(i) !== null || t === "style" && n.querySelector(yi(u)) || t === "script" && n.querySelector(bi(u)) || (t = n.createElement("link"), ft(t, "link", e), it(t), n.head.appendChild(t)));
    }
  }
  function H0(e, t) {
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
      if (!Kt.has(u) && (e = M({ rel: "modulepreload", href: e }, t), Kt.set(u, e), l.querySelector(i) === null)) {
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
  function B0(e, t, l) {
    Rl.S(e, t, l);
    var n = xa;
    if (n && e) {
      var i = kn(n).hoistableStyles, u = Sa(e);
      t = t || "default";
      var f = i.get(u);
      if (!f) {
        var d = { loading: 0, preload: null };
        if (f = n.querySelector(
          yi(u)
        ))
          d.loading = 5;
        else {
          e = M(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Kt.get(u)) && Or(e, l);
          var b = f = n.createElement("link");
          it(b), ft(b, "link", e), b._p = new Promise(function(T, z) {
            b.onload = T, b.onerror = z;
          }), b.addEventListener("load", function() {
            d.loading |= 1;
          }), b.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, ku(f, t, n);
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
  function q0(e, t) {
    Rl.X(e, t);
    var l = xa;
    if (l && e) {
      var n = kn(l).hoistableScripts, i = _a(e), u = n.get(i);
      u || (u = l.querySelector(bi(i)), u || (e = M({ src: e, async: !0 }, t), (t = Kt.get(i)) && Cr(e, t), u = l.createElement("script"), it(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(i, u));
    }
  }
  function L0(e, t) {
    Rl.M(e, t);
    var l = xa;
    if (l && e) {
      var n = kn(l).hoistableScripts, i = _a(e), u = n.get(i);
      u || (u = l.querySelector(bi(i)), u || (e = M({ src: e, async: !0, type: "module" }, t), (t = Kt.get(i)) && Cr(e, t), u = l.createElement("script"), it(u), ft(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(i, u));
    }
  }
  function gh(e, t, l, n) {
    var i = (i = ce.current) ? Xu(i) : null;
    if (!i) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = Sa(l.href), l = kn(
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
          var u = kn(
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
          }, Kt.set(e, l), u || G0(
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = _a(l), l = kn(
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
  function vh(e) {
    return M({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function G0(e, t, l, n) {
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
  function ph(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var n = e.querySelector(
            'style[data-href~="' + Gt(l.href) + '"]'
          );
          if (n)
            return t.instance = n, it(n), n;
          var i = M({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (e.ownerDocument || e).createElement(
            "style"
          ), it(n), ft(n, "style", i), ku(n, l.precedence, e), t.instance = n;
        case "stylesheet":
          i = Sa(l.href);
          var u = e.querySelector(
            yi(i)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, it(u), u;
          n = vh(l), (i = Kt.get(i)) && Or(n, i), u = (e.ownerDocument || e).createElement("link"), it(u);
          var f = u;
          return f._p = new Promise(function(d, b) {
            f.onload = d, f.onerror = b;
          }), ft(u, "link", n), t.state.loading |= 4, ku(u, l.precedence, e), t.instance = u;
        case "script":
          return u = _a(l.src), (i = e.querySelector(
            bi(u)
          )) ? (t.instance = i, it(i), i) : (n = l, (i = Kt.get(u)) && (n = M({}, l), Cr(n, i)), e = e.ownerDocument || e, i = e.createElement("script"), it(i), ft(i, "link", n), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (n = t.instance, t.state.loading |= 4, ku(n, l.precedence, e));
    return t.instance;
  }
  function ku(e, t, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = n.length ? n[n.length - 1] : null, u = i, f = 0; f < n.length; f++) {
      var d = n[f];
      if (d.dataset.precedence === t) u = d;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Or(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Cr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var $u = null;
  function yh(e, t, l) {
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
  function bh(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Y0(e, t, l) {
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
  function xh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function X0(e, t, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var i = Sa(n.href), u = t.querySelector(
          yi(i)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Vu.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, it(u);
          return;
        }
        u = t.ownerDocument || t, n = vh(n), (i = Kt.get(i)) && Or(n, i), u = u.createElement("link"), it(u);
        var f = u;
        f._p = new Promise(function(d, b) {
          f.onload = d, f.onerror = b;
        }), ft(u, "link", n), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Vu.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Dr = 0;
  function k0(e, t) {
    return e.stylesheets && e.count === 0 && Zu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (e.stylesheets && Zu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Dr === 0 && (Dr = 62500 * N0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Zu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Dr ? 50 : 800) + t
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
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Qu = /* @__PURE__ */ new Map(), t.forEach($0, e), Qu = null, Vu.call(e));
  }
  function $0(e, t) {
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
  function V0(e, t, l, n, i, u, f, d, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rs(0), this.hiddenUpdates = Rs(null), this.identifierPrefix = n, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sh(e, t, l, n, i, u, f, d, b, T, z, H) {
    return e = new V0(
      e,
      t,
      l,
      f,
      b,
      T,
      z,
      H,
      d
    ), t = 1, u === !0 && (t |= 24), u = Ct(3, null, null, t), e.current = u, u.stateNode = e, t = fc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: t
    }, gc(u), e;
  }
  function _h(e) {
    return e ? (e = Pn, e) : Pn;
  }
  function Nh(e, t, l, n, i, u) {
    i = _h(i), n.context === null ? n.context = i : n.pendingContext = i, n = kl(t), n.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (n.callback = u), l = $l(e, n, t), l !== null && (Et(l, e, t), Ia(l, e, t));
  }
  function jh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function zr(e, t) {
    jh(e, t), (e = e.alternate) && jh(e, t);
  }
  function Eh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = _n(e, 67108864);
      t !== null && Et(t, e, 67108864), zr(e, 67108864);
    }
  }
  function Th(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ht();
      t = Ms(t);
      var l = _n(e, t);
      l !== null && Et(l, e, t), zr(e, t);
    }
  }
  var Ku = !0;
  function Q0(e, t, l, n) {
    var i = D.T;
    D.T = null;
    var u = Y.p;
    try {
      Y.p = 2, Ur(e, t, l, n);
    } finally {
      Y.p = u, D.T = i;
    }
  }
  function Z0(e, t, l, n) {
    var i = D.T;
    D.T = null;
    var u = Y.p;
    try {
      Y.p = 8, Ur(e, t, l, n);
    } finally {
      Y.p = u, D.T = i;
    }
  }
  function Ur(e, t, l, n) {
    if (Ku) {
      var i = wr(n);
      if (i === null)
        xr(
          e,
          t,
          n,
          Fu,
          l
        ), Mh(e, n);
      else if (F0(
        i,
        e,
        t,
        l,
        n
      ))
        n.stopPropagation();
      else if (Mh(e, n), t & 4 && -1 < K0.indexOf(e)) {
        for (; i !== null; ) {
          var u = Xn(i);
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
                    al(u), (Ee & 6) === 0 && (Cu = Le() + 500, hi(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = _n(u, 2), d !== null && Et(d, u, 2), zu(), zr(u, 2);
            }
          if (u = wr(n), u === null && xr(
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
        xr(
          e,
          t,
          n,
          null,
          l
        );
    }
  }
  function wr(e) {
    return e = Bs(e), Hr(e);
  }
  var Fu = null;
  function Hr(e) {
    if (Fu = null, e = Yn(e), e !== null) {
      var t = g(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = p(t), e !== null) return e;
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
  function Rh(e) {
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
        switch (gn()) {
          case Ul:
            return 2;
          case Ca:
            return 8;
          case vn:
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
  var Br = !1, tn = null, ln = null, nn = null, Si = /* @__PURE__ */ new Map(), _i = /* @__PURE__ */ new Map(), an = [], K0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Mh(e, t) {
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
    }, t !== null && (t = Xn(t), t !== null && Eh(t)), e) : (e.eventSystemFlags |= n, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function F0(e, t, l, n, i) {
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
  function Ah(e) {
    var t = Yn(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = h(l), t !== null) {
            e.blockedOn = t, Xo(e.priority, function() {
              Th(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, Xo(e.priority, function() {
              Th(l);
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
      var l = wr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Hs = n, l.target.dispatchEvent(n), Hs = null;
      } else
        return t = Xn(l), t !== null && Eh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Oh(e, t, l) {
    Ju(e) && l.delete(t);
  }
  function J0() {
    Br = !1, tn !== null && Ju(tn) && (tn = null), ln !== null && Ju(ln) && (ln = null), nn !== null && Ju(nn) && (nn = null), Si.forEach(Oh), _i.forEach(Oh);
  }
  function Wu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Br || (Br = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      J0
    )));
  }
  var Iu = null;
  function Ch(e) {
    Iu !== e && (Iu = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Iu === e && (Iu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], n = e[t + 1], i = e[t + 2];
          if (typeof n != "function") {
            if (Hr(n || l) === null)
              continue;
            break;
          }
          var u = Xn(l);
          u !== null && (e.splice(t, 3), t -= 3, wc(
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
      Ah(l), l.blockedOn === null && an.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var i = l[n], u = l[n + 1], f = i[bt] || null;
        if (typeof u == "function")
          f || Ch(l);
        else if (f) {
          var d = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, f = u[bt] || null)
              d = f.formAction;
            else if (Hr(i) !== null) continue;
          } else d = f.action;
          typeof d == "function" ? l[n + 1] = d : (l.splice(n, 3), n -= 3), Ch(l);
        }
      }
  }
  function Dh() {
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
  function qr(e) {
    this._internalRoot = e;
  }
  Pu.prototype.render = qr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, n = Ht();
    Nh(l, n, e, t, null, null);
  }, Pu.prototype.unmount = qr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nh(e.current, 2, null, e, null, null), zu(), t[Gn] = null;
    }
  };
  function Pu(e) {
    this._internalRoot = e;
  }
  Pu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Yo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < an.length && t !== 0 && t < an[l].priority; l++) ;
      an.splice(l, 0, e), l === 0 && Ah(e);
    }
  };
  var zh = s.version;
  if (zh !== "19.2.6")
    throw Error(
      o(
        527,
        zh,
        "19.2.6"
      )
    );
  Y.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = y(t), e = e !== null ? _(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var W0 = {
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
          W0
        ), Mt = es;
      } catch {
      }
  }
  return Ei.createRoot = function(e, t) {
    if (!m(e)) throw Error(o(299));
    var l = !1, n = "", i = Gd, u = Yd, f = Xd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (n = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Sh(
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
      Dh
    ), e[Gn] = t.current, br(e), new qr(t);
  }, Ei.hydrateRoot = function(e, t, l) {
    if (!m(e)) throw Error(o(299));
    var n = !1, i = "", u = Gd, f = Yd, d = Xd, b = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (i = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (f = l.onCaughtError), l.onRecoverableError !== void 0 && (d = l.onRecoverableError), l.formState !== void 0 && (b = l.formState)), t = Sh(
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
      Dh
    ), t.context = _h(null), l = t.current, n = Ht(), n = Ms(n), i = kl(n), i.callback = null, $l(l, i, n), l = n, t.current.lanes = l, Ua(t, l), al(t), e[Gn] = t.current, br(e), new Pu(t);
  }, Ei.version = "19.2.6", Ei;
}
var kh;
function cy() {
  if (kh) return Yr.exports;
  kh = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (s) {
        console.error(s);
      }
  }
  return a(), Yr.exports = sy(), Yr.exports;
}
var ry = cy(), Vr = { exports: {} }, Qr = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $h;
function oy() {
  if ($h) return Qr;
  $h = 1;
  var a = ms();
  function s(M, N) {
    return M === N && (M !== 0 || 1 / M === 1 / N) || M !== M && N !== N;
  }
  var r = typeof Object.is == "function" ? Object.is : s, o = a.useState, m = a.useEffect, g = a.useLayoutEffect, h = a.useDebugValue;
  function p(M, N) {
    var C = N(), B = o({ inst: { value: C, getSnapshot: N } }), X = B[0].inst, Z = B[1];
    return g(
      function() {
        X.value = C, X.getSnapshot = N, v(X) && Z({ inst: X });
      },
      [M, C, N]
    ), m(
      function() {
        return v(X) && Z({ inst: X }), M(function() {
          v(X) && Z({ inst: X });
        });
      },
      [M]
    ), h(C), C;
  }
  function v(M) {
    var N = M.getSnapshot;
    M = M.value;
    try {
      var C = N();
      return !r(M, C);
    } catch {
      return !0;
    }
  }
  function y(M, N) {
    return N();
  }
  var _ = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? y : p;
  return Qr.useSyncExternalStore = a.useSyncExternalStore !== void 0 ? a.useSyncExternalStore : _, Qr;
}
var Vh;
function fy() {
  return Vh || (Vh = 1, Vr.exports = oy()), Vr.exports;
}
var Qh = fy();
const Og = 0, Cg = 1, Dg = 2, Zh = 3;
var Kh = Object.prototype.hasOwnProperty;
function eo(a, s) {
  var r, o;
  if (a === s) return !0;
  if (a && s && (r = a.constructor) === s.constructor) {
    if (r === Date) return a.getTime() === s.getTime();
    if (r === RegExp) return a.toString() === s.toString();
    if (r === Array) {
      if ((o = a.length) === s.length)
        for (; o-- && eo(a[o], s[o]); ) ;
      return o === -1;
    }
    if (!r || typeof a == "object") {
      o = 0;
      for (r in a)
        if (Kh.call(a, r) && ++o && !Kh.call(s, r) || !(r in s) || !eo(a[r], s[r])) return !1;
      return Object.keys(s).length === o;
    }
  }
  return a !== a && s !== s;
}
const Ol = /* @__PURE__ */ new WeakMap(), Cl = () => {
}, ht = (
  /*#__NOINLINE__*/
  Cl()
), to = Object, pe = (a) => a === ht, ul = (a) => typeof a == "function", dn = (a, s) => ({
  ...a,
  ...s
}), zg = (a) => ul(a.then), Zr = {}, ts = {}, xo = "undefined", Hi = typeof window != xo, lo = typeof document != xo, dy = Hi && "Deno" in window, my = () => Hi && typeof window.requestAnimationFrame != xo, Ug = (a, s) => {
  const r = Ol.get(a);
  return [
    // Getter
    () => !pe(s) && a.get(s) || Zr,
    // Setter
    (o) => {
      if (!pe(s)) {
        const m = a.get(s);
        s in ts || (ts[s] = m), r[5](s, dn(m, o), m || Zr);
      }
    },
    // Subscriber
    r[6],
    // Get server cache snapshot
    () => !pe(s) && s in ts ? ts[s] : !pe(s) && a.get(s) || Zr
  ];
};
let no = !0;
const hy = () => no, [ao, io] = Hi && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  Cl,
  Cl
], gy = () => {
  const a = lo && document.visibilityState;
  return pe(a) || a !== "hidden";
}, vy = (a) => (lo && document.addEventListener("visibilitychange", a), ao("focus", a), () => {
  lo && document.removeEventListener("visibilitychange", a), io("focus", a);
}), py = (a) => {
  const s = () => {
    no = !0, a();
  }, r = () => {
    no = !1;
  };
  return ao("online", s), ao("offline", r), () => {
    io("online", s), io("offline", r);
  };
}, yy = {
  isOnline: hy,
  isVisible: gy
}, by = {
  initFocus: vy,
  initReconnect: py
}, Fh = !bo.useId, ja = !Hi || dy, xy = (a) => my() ? window.requestAnimationFrame(a) : setTimeout(a, 1), Kr = ja ? R.useEffect : R.useLayoutEffect, Fr = typeof navigator < "u" && navigator.connection, Jh = !ja && Fr && ([
  "slow-2g",
  "2g"
].includes(Fr.effectiveType) || Fr.saveData), ls = /* @__PURE__ */ new WeakMap(), Sy = (a) => to.prototype.toString.call(a), Jr = (a, s) => a === `[object ${s}]`;
let _y = 0;
const uo = (a) => {
  const s = typeof a, r = Sy(a), o = Jr(r, "Date"), m = Jr(r, "RegExp"), g = Jr(r, "Object");
  let h, p;
  if (to(a) === a && !o && !m) {
    if (h = ls.get(a), h) return h;
    if (h = ++_y + "~", ls.set(a, h), Array.isArray(a)) {
      for (h = "@", p = 0; p < a.length; p++)
        h += uo(a[p]) + ",";
      ls.set(a, h);
    }
    if (g) {
      h = "#";
      const v = to.keys(a).sort();
      for (; !pe(p = v.pop()); )
        pe(a[p]) || (h += p + ":" + uo(a[p]) + ",");
      ls.set(a, h);
    }
  } else
    h = o ? a.toJSON() : s == "symbol" ? a.toString() : s == "string" ? JSON.stringify(a) : "" + a;
  return h;
}, So = (a) => {
  if (ul(a))
    try {
      a = a();
    } catch {
      a = "";
    }
  const s = a;
  return a = typeof a == "string" ? a : (Array.isArray(a) ? a.length : a) ? uo(a) : "", [
    a,
    s
  ];
};
let Ny = 0;
const so = () => ++Ny;
async function wg(...a) {
  const [s, r, o, m] = a, g = dn({
    populateCache: !0,
    throwOnError: !0
  }, typeof m == "boolean" ? {
    revalidate: m
  } : m || {});
  let h = g.populateCache;
  const p = g.rollbackOnError;
  let v = g.optimisticData;
  const y = (N) => typeof p == "function" ? p(N) : p !== !1, _ = g.throwOnError;
  if (ul(r)) {
    const N = r, C = [], B = s.keys();
    for (const X of B)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(X) && N(s.get(X)._k) && C.push(X);
    return Promise.all(C.map(M));
  }
  return M(r);
  async function M(N) {
    const [C] = So(N);
    if (!C) return;
    const [B, X] = Ug(s, C), [Z, K, q, te] = Ol.get(s), k = () => {
      const Te = Z[C];
      return (ul(g.revalidate) ? g.revalidate(B().data, N) : g.revalidate !== !1) && (delete q[C], delete te[C], Te && Te[0]) ? Te[0](Dg).then(() => B().data) : B().data;
    };
    if (a.length < 3)
      return k();
    let I = o, ne, V = !1;
    const P = so();
    K[C] = [
      P,
      0
    ];
    const L = !pe(v), fe = B(), J = fe.data, ae = fe._c, He = pe(ae) ? J : ae;
    if (L && (v = ul(v) ? v(He, J) : v, X({
      data: v,
      _c: He
    })), ul(I))
      try {
        I = I(He);
      } catch (Te) {
        ne = Te, V = !0;
      }
    if (I && zg(I))
      if (I = await I.catch((Te) => {
        ne = Te, V = !0;
      }), P !== K[C][0]) {
        if (V) throw ne;
        return I;
      } else V && L && y(ne) && (h = !0, X({
        data: He,
        _c: ht
      }));
    if (h && !V)
      if (ul(h)) {
        const Te = h(I, He);
        X({
          data: Te,
          error: ht,
          _c: ht
        });
      } else
        X({
          data: I,
          error: ht,
          _c: ht
        });
    if (K[C][1] = so(), Promise.resolve(k()).then(() => {
      X({
        _c: ht
      });
    }), V) {
      if (_) throw ne;
      return;
    }
    return I;
  }
}
const Wh = (a, s) => {
  for (const r in a)
    a[r][0] && a[r][0](s);
}, jy = (a, s) => {
  if (!Ol.has(a)) {
    const r = dn(by, s), o = /* @__PURE__ */ Object.create(null), m = wg.bind(ht, a);
    let g = Cl;
    const h = /* @__PURE__ */ Object.create(null), p = (_, M) => {
      const N = h[_] || [];
      return h[_] = N, N.push(M), () => N.splice(N.indexOf(M), 1);
    }, v = (_, M, N) => {
      a.set(_, M);
      const C = h[_];
      if (C)
        for (const B of C)
          B(M, N);
    }, y = () => {
      if (!Ol.has(a) && (Ol.set(a, [
        o,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        m,
        v,
        p
      ]), !ja)) {
        const _ = r.initFocus(setTimeout.bind(ht, Wh.bind(ht, o, Og))), M = r.initReconnect(setTimeout.bind(ht, Wh.bind(ht, o, Cg)));
        g = () => {
          _ && _(), M && M(), Ol.delete(a);
        };
      }
    };
    return y(), [
      a,
      m,
      y,
      g
    ];
  }
  return [
    a,
    Ol.get(a)[4]
  ];
}, Ey = (a, s, r, o, m) => {
  const g = r.errorRetryCount, h = m.retryCount, p = ~~((Math.random() + 0.5) * (1 << (h < 8 ? h : 8))) * r.errorRetryInterval;
  !pe(g) && h > g || setTimeout(o, p, m);
}, Ty = eo, [Hg, Ry] = jy(/* @__PURE__ */ new Map()), My = dn(
  {
    // events
    onLoadingSlow: Cl,
    onSuccess: Cl,
    onError: Cl,
    onErrorRetry: Ey,
    onDiscarded: Cl,
    // switches
    revalidateOnFocus: !0,
    revalidateOnReconnect: !0,
    revalidateIfStale: !0,
    shouldRetryOnError: !0,
    // timeouts
    errorRetryInterval: Jh ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: Jh ? 5e3 : 3e3,
    // providers
    compare: Ty,
    isPaused: () => !1,
    cache: Hg,
    mutate: Ry,
    fallback: {}
  },
  // use web preset by default
  yy
), Ay = (a, s) => {
  const r = dn(a, s);
  if (s) {
    const { use: o, fallback: m } = a, { use: g, fallback: h } = s;
    o && g && (r.use = o.concat(g)), m && h && (r.fallback = dn(m, h));
  }
  return r;
}, Oy = R.createContext({}), Cy = "$inf$", Bg = Hi && window.__SWR_DEVTOOLS_USE__, Dy = Bg ? window.__SWR_DEVTOOLS_USE__ : [], zy = () => {
  Bg && (window.__SWR_DEVTOOLS_REACT__ = bo);
}, Uy = (a) => ul(a[1]) ? [
  a[0],
  a[1],
  a[2] || {}
] : [
  a[0],
  null,
  (a[1] === null ? a[2] : a[1]) || {}
], wy = () => {
  const a = R.useContext(Oy);
  return R.useMemo(() => dn(My, a), [
    a
  ]);
}, Hy = (a) => (s, r, o) => a(s, r && ((...g) => {
  const [h] = So(s), [, , , p] = Ol.get(Hg);
  if (h.startsWith(Cy))
    return r(...g);
  const v = p[h];
  return pe(v) ? r(...g) : (delete p[h], v);
}), o), By = Dy.concat(Hy), qy = (a) => function(...r) {
  const o = wy(), [m, g, h] = Uy(r), p = Ay(o, h);
  let v = a;
  const { use: y } = p, _ = (y || []).concat(By);
  for (let M = _.length; M--; )
    v = _[M](v);
  return v(m, g || p.fetcher || null, p);
}, Ly = (a, s, r) => {
  const o = s[a] || (s[a] = []);
  return o.push(r), () => {
    const m = o.indexOf(r);
    m >= 0 && (o[m] = o[o.length - 1], o.pop());
  };
};
zy();
const Wr = bo.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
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
}), Ir = {
  dedupe: !0
}, Ih = Promise.resolve(ht), Gy = () => Cl, Yy = (a, s, r) => {
  const { cache: o, compare: m, suspense: g, fallbackData: h, revalidateOnMount: p, revalidateIfStale: v, refreshInterval: y, refreshWhenHidden: _, refreshWhenOffline: M, keepPreviousData: N, strictServerPrefetchWarning: C } = r, [B, X, Z, K] = Ol.get(o), [q, te] = So(a), k = R.useRef(!1), I = R.useRef(!1), ne = R.useRef(q), V = R.useRef(s), P = R.useRef(r), L = () => P.current, fe = () => L().isVisible() && L().isOnline(), [J, ae, He, Te] = Ug(o, q), Ke = R.useRef({}).current, D = pe(h) ? pe(r.fallback) ? ht : r.fallback[q] : h, Y = (Ae, Xe) => {
    for (const Be in Ke) {
      const qe = Be;
      if (qe === "data") {
        if (!m(Ae[qe], Xe[qe]) && (!pe(Ae[qe]) || !m(ce, Xe[qe])))
          return !1;
      } else if (Xe[qe] !== Ae[qe])
        return !1;
    }
    return !0;
  }, ee = !k.current, je = R.useMemo(() => {
    const Ae = J(), Xe = Te(), Be = (Je) => {
      const Le = dn(Je);
      return delete Le._k, (() => {
        if (!q || !s || L().isPaused()) return !1;
        if (ee && !pe(p)) return p;
        const Ul = pe(D) ? Le.data : D;
        return pe(Ul) || v;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...Le
      } : Le;
    }, qe = Be(Ae), vt = Ae === Xe ? qe : Be(Xe);
    let pt = qe;
    return [
      () => {
        const Je = Be(J());
        return Y(Je, pt) ? (pt.data = Je.data, pt.isLoading = Je.isLoading, pt.isValidating = Je.isValidating, pt.error = Je.error, pt) : (pt = Je, Je);
      },
      () => vt
    ];
  }, [
    o,
    q
  ]), be = Qh.useSyncExternalStore(R.useCallback(
    (Ae) => He(q, (Xe, Be) => {
      Y(Be, Xe) || Ae();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      o,
      q
    ]
  ), je[0], je[1]), S = B[q] && B[q].length > 0, w = be.data, G = pe(w) ? D && zg(D) ? Wr(D) : D : w, $ = be.error, ie = R.useRef(G), ce = N ? pe(w) ? pe(ie.current) ? G : ie.current : w : G, de = q && pe(G), Fe = R.useRef(null);
  !ja && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  Qh.useSyncExternalStore(Gy, () => (Fe.current = !1, Fe), () => (Fe.current = !0, Fe));
  const $e = Fe.current;
  C && $e && !g && de && console.warn(`Missing pre-initiated data for serialized key "${q}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const zl = !q || !s || L().isPaused() || S && !pe($) ? !1 : ee && !pe(p) ? p : g ? pe(G) ? !1 : v : pe(G) || v, hn = ee && zl, Oa = pe(be.isValidating) ? hn : be.isValidating, Bi = pe(be.isLoading) ? hn : be.isLoading, Rt = R.useCallback(
    async (Ae) => {
      const Xe = V.current;
      if (!q || !Xe || I.current || L().isPaused())
        return !1;
      let Be, qe, vt = !0;
      const pt = Ae || {}, Je = !Z[q] || !pt.dedupe, Le = () => Fh ? !I.current && q === ne.current && k.current : q === ne.current, gn = {
        isValidating: !1,
        isLoading: !1
      }, Ul = () => {
        ae(gn);
      }, Ca = () => {
        const yt = Z[q];
        yt && yt[1] === qe && delete Z[q];
      }, vn = {
        isValidating: !0
      };
      pe(J().data) && (vn.isLoading = !0);
      try {
        if (Je && (ae(vn), r.loadingTimeout && pe(J().data) && setTimeout(() => {
          vt && Le() && L().onLoadingSlow(q, r);
        }, r.loadingTimeout), Z[q] = [
          Xe(te),
          so()
        ]), [Be, qe] = Z[q], Be = await Be, Je && setTimeout(Ca, r.dedupingInterval), !Z[q] || Z[q][1] !== qe)
          return Je && Le() && L().onDiscarded(q), !1;
        gn.error = ht;
        const yt = X[q];
        if (!pe(yt) && // case 1
        (qe <= yt[0] || // case 2
        qe <= yt[1] || // case 3
        yt[1] === 0))
          return Ul(), Je && Le() && L().onDiscarded(q), !1;
        const qt = J().data;
        gn.data = m(qt, Be) ? qt : Be, Je && Le() && L().onSuccess(Be, q, r);
      } catch (yt) {
        Ca();
        const qt = L(), { shouldRetryOnError: Da } = qt;
        qt.isPaused() || (gn.error = yt, Je && Le() && (qt.onError(yt, q, qt), (Da === !0 || ul(Da) && Da(yt)) && (!L().revalidateOnFocus || !L().revalidateOnReconnect || fe()) && qt.onErrorRetry(yt, q, qt, (Ts) => {
          const rl = B[q];
          rl && rl[0] && rl[0](Zh, Ts);
        }, {
          retryCount: (pt.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return vt = !1, Ul(), !0;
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
  ), Ln = R.useCallback(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...Ae) => wg(o, ne.current, ...Ae),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (Kr(() => {
    V.current = s, P.current = r, pe(w) || (ie.current = w);
  }), Kr(() => {
    if (!q) return;
    const Ae = Rt.bind(ht, Ir);
    let Xe = 0;
    L().revalidateOnFocus && (Xe = Date.now() + L().focusThrottleInterval);
    const qe = Ly(q, B, (vt, pt = {}) => {
      if (vt == Og) {
        const Je = Date.now();
        L().revalidateOnFocus && Je > Xe && fe() && (Xe = Je + L().focusThrottleInterval, Ae());
      } else if (vt == Cg)
        L().revalidateOnReconnect && fe() && Ae();
      else {
        if (vt == Dg)
          return Rt();
        if (vt == Zh)
          return Rt(pt);
      }
    });
    return I.current = !1, ne.current = q, k.current = !0, ae({
      _k: te
    }), zl && (Z[q] || (pe(G) || ja ? Ae() : xy(Ae))), () => {
      I.current = !0, qe();
    };
  }, [
    q
  ]), Kr(() => {
    let Ae;
    function Xe() {
      const qe = ul(y) ? y(J().data) : y;
      qe && Ae !== -1 && (Ae = setTimeout(Be, qe));
    }
    function Be() {
      !J().error && (_ || L().isVisible()) && (M || L().isOnline()) ? Rt(Ir).then(Xe) : Xe();
    }
    return Xe(), () => {
      Ae && (clearTimeout(Ae), Ae = -1);
    };
  }, [
    y,
    _,
    M,
    q
  ]), R.useDebugValue(ce), g) {
    if (!Fh && ja && de)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    de && (V.current = s, P.current = r, I.current = !1);
    const Ae = K[q], Xe = !pe(Ae) && de ? Ln(Ae) : Ih;
    if (Wr(Xe), !pe($) && de)
      throw $;
    const Be = de ? Rt(Ir) : Ih;
    !pe(ce) && de && (Be.status = "fulfilled", Be.value = !0), Wr(Be);
  }
  return {
    mutate: Ln,
    get data() {
      return Ke.data = !0, ce;
    },
    get error() {
      return Ke.error = !0, $;
    },
    get isValidating() {
      return Ke.isValidating = !0, Oa;
    },
    get isLoading() {
      return Ke.isLoading = !0, Bi;
    }
  };
}, Dl = qy(Yy), hs = "/api/v1/extensions/nexus.video.ltx23", Ai = 8 * 1024 * 1024, gs = [
  "image/png",
  "image/jpeg",
  "image/webp"
], Xy = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", ky = "/models", $y = [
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
  const r = await fetch(`${hs}${a}`, {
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
    const { installs: a } = await Qy(
      `/host-models?repo=${encodeURIComponent(Xy)}`
    );
    return a.length > 0 ? [...$y] : [];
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
    const r = await fetch(`${hs}/input-images`, {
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
function qg(a) {
  return `${hs}/artifacts/${a}`;
}
function Lg(a) {
  return `${hs}/input-images/${encodeURIComponent(a)}`;
}
const Vy = "/api/v1";
async function Qy(a, s) {
  const r = await fetch(`${Vy}${a}`, {
    headers: { "Content-Type": "application/json" },
    ...s
  });
  if (!r.ok) {
    const m = await r.text();
    throw new Error(`${r.status}: ${m}`);
  }
  return (await r.json()).data;
}
const us = {
  status: (a) => il(`/profiles/${a}/install`),
  start: (a) => il(`/profiles/${a}/install`, {
    method: "POST"
  })
};
var Zy = "_1vmg9ib0", Oi = "_1vmg9ib1", ss = "_1vmg9ib2", Ky = "_1vmg9ib3", xe = "_1vmg9ib4", Se = "_1vmg9ib5", we = "_1vmg9ib6", Gg = "_1vmg9ib7 _1vmg9ib6", Ph = "_1vmg9ib8 _1vmg9ib6", Ci = "_1vmg9ib9", Yg = "_1vmg9iba", Xg = "_1vmg9ibb _1vmg9iba", Fy = "_1vmg9ibc _1vmg9iba", is = "_1vmg9ibd _1vmg9iba", vs = "_1vmg9ibe", sn = "_1vmg9ibf", cn = "_1vmg9ibg", wn = "_1vmg9ibh", Jy = "_1vmg9ibj _1vmg9ibi", Wy = "_1vmg9ibk _1vmg9ibi", Iy = "_1vmg9ibl _1vmg9ibi", Py = "_1vmg9ibm _1vmg9ibi", Di = "_1vmg9ibn", zi = "_1vmg9ibo", e1 = "_1vmg9ibp", t1 = "_1vmg9ibq", eg = "_1vmg9ibs _1vmg9ibr", l1 = "_1vmg9ibt _1vmg9ibr", n1 = "_1vmg9ibu _1vmg9ibr", a1 = "_1vmg9ibv _1vmg9ibr", i1 = "_1vmg9ibw", u1 = "_1vmg9ibx", s1 = "_1vmg9iby", c1 = "_1vmg9ibz", r1 = "_1vmg9ib10 _1vmg9iba", ue = "_1vmg9ib11", o1 = "_1vmg9ib12", f1 = "_1vmg9ib13", ps = "_1vmg9ib14", ys = "_1vmg9ib15", tg = "_1vmg9ib16", d1 = "_1vmg9ib17", m1 = "_1vmg9ib18", h1 = "_1vmg9ib19", g1 = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", v1 = "_1vmg9ib1b";
function cs(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${(a / 1024).toFixed(1)} KB` : `${(a / (1024 * 1024)).toFixed(2)} MB`;
}
function p1(a) {
  return gs.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > Ai ? `Image is ${cs(a.size)} — limit is ${cs(
    Ai
  )}.` : null : `Unsupported type ${a.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function y1({
  artifactId: a,
  onChange: s
}) {
  const r = R.useId(), o = R.useRef(null), [m, g] = R.useState(null), [h, p] = R.useState(!1), [v, y] = R.useState(null), [_, M] = R.useState(!1);
  R.useEffect(() => {
    a === void 0 && m !== null && (URL.revokeObjectURL(m.url), g(null), y(null));
  }, [a, m]), R.useEffect(
    () => () => {
      m !== null && URL.revokeObjectURL(m.url);
    },
    [m]
  );
  const N = R.useCallback(
    async (k) => {
      const I = p1(k);
      if (I !== null) {
        y(I);
        return;
      }
      const ne = URL.createObjectURL(k), V = m;
      g({
        url: ne,
        fileName: k.name,
        byteLength: k.size,
        mime: k.type
      }), p(!0), y(null);
      let P;
      try {
        P = await dt.uploadInputImage(k);
      } catch (L) {
        URL.revokeObjectURL(ne), g(V), y(L instanceof Error ? L.message : String(L)), p(!1);
        return;
      }
      V !== null && URL.revokeObjectURL(V.url), s(P.artifact_id), p(!1);
    },
    [s, m]
  ), C = R.useCallback(
    (k) => {
      const I = k.target.files?.[0];
      k.target.value = "", I !== void 0 && N(I);
    },
    [N]
  ), B = R.useCallback(
    (k) => {
      k.preventDefault(), k.stopPropagation(), M(!1);
      const I = k.dataTransfer.files?.[0];
      I !== void 0 && N(I);
    },
    [N]
  ), X = R.useCallback((k) => {
    k.preventDefault(), k.stopPropagation(), M(!0);
  }, []), Z = R.useCallback((k) => {
    k.preventDefault(), k.stopPropagation(), M(!1);
  }, []), K = R.useCallback(
    (k) => {
      (k.key === " " || k.key === "Enter") && (k.preventDefault(), o.current?.click());
    },
    []
  );
  R.useEffect(() => {
    const k = (I) => {
      if (h) return;
      const ne = I.clipboardData?.items;
      if (ne) {
        for (const V of ne)
          if (V.kind === "file" && V.type.startsWith("image/")) {
            const P = V.getAsFile();
            if (P !== null) {
              I.preventDefault(), N(P);
              return;
            }
          }
      }
    };
    return window.addEventListener("paste", k), () => window.removeEventListener("paste", k);
  }, [N, h]);
  const q = R.useCallback(() => {
    m !== null && URL.revokeObjectURL(m.url), g(null), y(null), s(void 0);
  }, [s, m]);
  if (m !== null && a !== void 0 && !h)
    return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: r, children: "Reference image" }),
      /* @__PURE__ */ c.jsxs("div", { className: m1, children: [
        /* @__PURE__ */ c.jsx(
          "img",
          {
            className: h1,
            src: m.url,
            alt: "Reference frame to condition the first segment of the render."
          }
        ),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("div", { style: { color: "inherit", fontSize: 13 }, children: m.fileName }),
          /* @__PURE__ */ c.jsxs("div", { className: ue, children: [
            m.mime,
            " · ",
            cs(m.byteLength)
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
            className: g1,
            onClick: q,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const te = _ ? `${tg} ${d1}` : tg;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: r, children: "Reference image (optional)" }),
    /* @__PURE__ */ c.jsxs(
      "label",
      {
        className: te,
        htmlFor: r,
        onDrop: B,
        onDragOver: X,
        onDragLeave: Z,
        onKeyDown: K,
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
              accept: gs.join(","),
              style: { display: "none" },
              onChange: C,
              disabled: h
            }
          ),
          /* @__PURE__ */ c.jsx("strong", { style: { color: "inherit" }, children: h ? "Uploading…" : _ ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
            "PNG · JPEG · WEBP, up to ",
            cs(Ai),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    v !== null ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", children: v }) : null
  ] });
}
const bs = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], b1 = ["standard", "draft"], x1 = 1536 * 896, lg = "16:9", Ui = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } }
}, S1 = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9
}, _1 = 0.01;
function co(a) {
  if (!a) return null;
  const { width: s, height: r } = a;
  return Number.isFinite(s) && Number.isFinite(r) && s > 0 && r > 0 ? s / r : null;
}
function _o(a) {
  const s = co(a);
  if (s === null) return lg;
  const r = (o) => Math.abs(Math.log(s / S1[o]));
  return bs.reduce((o, m) => r(m) < r(o) ? m : o, lg);
}
function kg(a, s, r) {
  const o = a === "auto", m = o ? _o(r) : a;
  return { aspect: m, tier: s, auto: o, ...Ui[m][s] };
}
function N1(a, s) {
  const r = co(s), o = co(a);
  if (r === null || o === null) return { axis: null, percent: 0 };
  const m = r > o ? 1 - o / r : 1 - r / o;
  return m < _1 ? { axis: null, percent: 0 } : { axis: r > o ? "sides" : "top-bottom", percent: Math.round(m * 100) };
}
const Ta = 5, ro = 121, fn = 24, ng = [5, 10, 20, 30, 60], rs = 5, No = 300, ag = { low: 1.7, high: 2.5 }, ns = { low: 0.15, high: 0.65 }, j1 = { low: 1.17, high: 1.68 }, ig = { low: 0.14, high: 0.2 }, ug = { low: 3.6, high: 4.3 }, E1 = 1.1, sg = { low: 0.25, high: 0.5 }, T1 = "2160p";
function xs(a) {
  const s = Number.isFinite(a) ? a : rs;
  return Math.min(No, Math.max(rs, s));
}
function Ss(a) {
  const s = Math.ceil(xs(a) / Ta), r = s * ro;
  return { segmentCount: s, totalFrames: r, actualSeconds: r / fn };
}
function jo(a) {
  return !a || !(a.width > 0) || !(a.height > 0) ? 1 : a.width * a.height / x1;
}
function $g(a) {
  return {
    low: ns.low + (ag.low - ns.low) * a,
    high: ns.high + (ag.high - ns.high) * a
  };
}
function oo(a, s) {
  const r = a.outputFps ?? 2 * fn, o = a.rife ? Math.max(0, r / fn - 1) : 0, m = a.rife ? r / fn : 1, g = a.upscaleTarget === T1 ? E1 : 1, h = a.upscale ? m * g : 0;
  return {
    low: (ig.low * o + ug.low * h) * s,
    high: (ig.high * o + ug.high * h) * s
  };
}
function Vg(a, s, r) {
  const o = r === "extend" ? Math.max(0, s - 1) : 0;
  return { low: a.low * sg.low * o, high: a.high * sg.high * o };
}
function cg(a, s) {
  return { low: a.low + s.low, high: a.high + s.high };
}
function Ri(a, s, r = { low: 0, high: 0 }) {
  const o = s > 0 ? r : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(a.low * s + o.low + 1e-9)),
    high: Math.max(0, Math.ceil(a.high * s + o.high - 1e-9))
  };
}
function Qg(a, s) {
  const r = Math.max(0, a), o = jo(s.frame), m = $g(o), g = oo(s, o), h = cg(j1, Vg(m, r, s.joinMode));
  return {
    segments: Ri(m, r, h),
    finishing: Ri(g, r),
    total: Ri(cg(m, g), r, h)
  };
}
function R1(a, s) {
  const r = Math.max(0, a);
  return Ri(Vg($g(jo(s)), r, "extend"), 1);
}
function rg(a, s, r = {}) {
  const o = Math.max(0, a), m = jo(r.frame), g = { ...r, rife: r.rife ?? !1, upscale: r.upscale ?? !1 }, h = oo({ ...g, [s]: !0 }, m), p = oo({ ...g, [s]: !1 }, m);
  return Ri({ low: h.low - p.low, high: h.high - p.high }, o);
}
const M1 = ["extend", "handoff"], A1 = "extend", Zg = "handoff", Kg = 9, Fg = 97, fo = 8, Jg = 73;
function Wg(a, s = Jg) {
  if (typeof a != "number" || !Number.isFinite(a)) return s;
  const r = Math.min(Fg, Math.max(Kg, a));
  return Math.round((r - 1) / fo) * fo + 1;
}
function Ig(a, s) {
  if (a === "handoff") return "starting from the previous segment's last frame";
  const r = s / fn;
  return `continuing from the last ~${r >= 1 ? String(Math.round(r)) : r.toFixed(1)} s of the previous segment`;
}
function Pg(a) {
  return a.joinMode === "extend" ? "cut" : a.seamMode;
}
const O1 = 24, C1 = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, D1 = 0.1, z1 = Ui["16:9"].standard;
function U1(a) {
  return Math.floor(a / 2 + 0.5) * 2;
}
function Eo(a, s) {
  const r = C1[s], o = a.width >= a.height, [m, g] = o ? [a.height, a.width] : [a.width, a.height];
  if (m >= r) return { width: a.width, height: a.height };
  const h = U1(r * g / m);
  return o ? { width: h, height: r } : { width: r, height: h };
}
function mo(a, s) {
  const r = Eo(a, s);
  return r.width !== a.width || r.height !== a.height;
}
function To(a, s = z1) {
  const { width: r, height: o } = a.upscale ? Eo(s, a.upscaleTarget) : s, m = a.rife ? a.outputFps : O1;
  return { width: r, height: o, fps: m, label: `${r}x${o} @ ${m} fps` };
}
function w1(a, s) {
  if (s <= 0) return 0;
  const r = a.width * a.height * a.fps * D1 * s;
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
  joinMode: A1,
  extendContextFrames: Jg,
  colorLock: !1,
  presetId: wi,
  knobs: Pt
}, _s = 2 ** 31 - 1, H1 = ["keep", "new"];
function ev(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 && a <= _s;
}
function tv(a = Math.random) {
  const s = a(), r = Number.isFinite(s) ? Math.min(Math.max(s, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(r * (_s + 1));
}
function B1(a) {
  const s = a.trim();
  if (!/^\d+$/.test(s)) return null;
  const r = Number(s);
  return ev(r) ? r : null;
}
function q1(a, s = Math.random) {
  return a.seedMode === "new" ? tv(s) : ev(a.seed) ? a.seed : 0;
}
const og = ["euler", "euler_ancestral"], L1 = ["1080p", "1440p", "2160p"], G1 = ["cut", "rife_bridge"], Y1 = [48, 60], X1 = ["auto", ...bs];
function lv(a, s, r, o = !1) {
  return typeof a == "number" && Number.isFinite(a) && a >= s && a <= r && (!o || Number.isInteger(a));
}
function Ml(a, s, r) {
  return s.includes(a) ? a : r;
}
function Al(a, s, r, o, m = !1) {
  return lv(a, s, r, m) ? a : o;
}
function nv(a) {
  return Array.isArray(a) ? a.flatMap((s) => {
    const r = s;
    return typeof r == "object" && r !== null && lv(r.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof r.action == "string" ? [{ index: r.index, action: r.action }] : [];
  }) : [];
}
function av(a) {
  const s = Bt.knobs;
  return {
    keyframeStrength: Al(a.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: Al(a.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: Al(a.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    sampler: Ml(a.sampler, og, s.sampler),
    stage2Sampler: Ml(a.stage2Sampler, og, s.stage2Sampler),
    eta: Al(a.eta, 0, 2, s.eta),
    sNoise: Al(a.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: Al(a.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Al(a.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function iv(a) {
  const s = Bt, r = (g, h) => typeof g == "string" ? g : h, o = (g, h) => typeof g == "boolean" ? g : h, m = typeof a.knobs == "object" && a.knobs !== null ? a.knobs : {};
  return {
    imageArtifactId: typeof a.imageArtifactId == "string" ? a.imageArtifactId : null,
    prompt: r(a.prompt, s.prompt),
    negativePrompt: r(a.negativePrompt, s.negativePrompt),
    durationSeconds: Al(a.durationSeconds, rs, No, s.durationSeconds),
    aspect: Ml(a.aspect, X1, s.aspect),
    tier: Ml(a.tier, b1, s.tier),
    seed: Al(a.seed, 0, _s, s.seed, !0),
    seedMode: Ml(a.seedMode, H1, s.seedMode),
    overrides: nv(a.overrides),
    rife: o(a.rife, s.rife),
    outputFps: Ml(a.outputFps, Y1, s.outputFps),
    upscale: o(a.upscale, s.upscale),
    upscaleTarget: Ml(a.upscaleTarget, L1, s.upscaleTarget),
    seamMode: Ml(a.seamMode, G1, s.seamMode),
    joinMode: Ml(a.joinMode, M1, s.joinMode),
    extendContextFrames: Wg(a.extendContextFrames, s.extendContextFrames),
    colorLock: o(a.colorLock, s.colorLock),
    presetId: r(a.presetId, s.presetId),
    knobs: av(m)
  };
}
function Hn(a, s, r, o, m = !1) {
  if (typeof a != "number" || !Number.isFinite(a)) return o;
  const g = Math.min(r, Math.max(s, a));
  return m ? Math.round(g) : g;
}
function k1(a) {
  const s = av(a);
  return {
    ...s,
    keyframeStrength: Hn(a.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: Hn(a.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: Hn(a.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    eta: Hn(a.eta, 0, 2, s.eta),
    sNoise: Hn(a.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: Hn(a.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Hn(a.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function $1(a, s) {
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
const V1 = "rtx50-ltx25-nvfp4";
function Ro(a) {
  return typeof a == "string" && a.includes("ltx25");
}
function Q1(a) {
  const s = k1(a.knobs);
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
    output_fps: To(a).fps,
    upscale_engine: a.upscale ? "realesrgan" : "off",
    upscale_target: a.upscaleTarget,
    seam_mode: Pg(a),
    join_mode: a.joinMode,
    extend_context_frames: Wg(a.extendContextFrames),
    color_lock: a.colorLock
  };
}
function Z1(a, s) {
  const { width: r, height: o } = kg(a.aspect, a.tier, s), { segmentCount: m } = Ss(a.durationSeconds), g = $1(nv(a.overrides), m), h = {
    prompt: a.prompt,
    duration_seconds: xs(a.durationSeconds),
    runtime_profile: V1,
    quality_preset: "high",
    width: r,
    height: o,
    seed: Number.isInteger(a.seed) && a.seed >= 0 ? a.seed : 0,
    advanced: Q1(a)
  };
  return g.length > 0 && (h.scenes = g), a.imageArtifactId && (h.input_image_artifact_id = a.imageArtifactId), h;
}
const Mo = "ltx25.studio.v1";
function K1(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function F1(a) {
  return iv(a);
}
function uv() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function J1(a = uv()) {
  try {
    const s = a?.getItem(Mo);
    if (!s) return Bt;
    const r = JSON.parse(s);
    return K1(r) ? F1(r) : Bt;
  } catch {
    return Bt;
  }
}
function W1(a, s = uv()) {
  try {
    s?.setItem(Mo, JSON.stringify(a));
  } catch {
    return;
  }
}
function I1(a) {
  for (const m of bs)
    for (const g of ["standard", "draft"]) {
      const h = Ui[m][g];
      if (h.width === a.width && h.height === a.height) return { aspect: m, tier: g };
    }
  const s = _o(a), r = a.width * a.height, o = (m) => {
    const g = Ui[s][m];
    return Math.abs(g.width * g.height - r);
  };
  return { aspect: s, tier: o("draft") < o("standard") ? "draft" : "standard" };
}
function P1(a) {
  return (a.scenes ?? []).flatMap((s, r) => {
    const o = typeof s?.prompt == "string" ? s.prompt.trim() : "";
    return o ? [{ index: r, action: o }] : [];
  });
}
function eb(a, s) {
  const { width: r, height: o } = a;
  return typeof r != "number" || typeof o != "number" || !(r > 0) || !(o > 0) ? { aspect: s.aspect, tier: s.tier } : I1({ width: r, height: o });
}
function tb(a, s) {
  const r = a.advanced ?? {}, o = typeof r.output_fps == "number" ? r.output_fps : fn, m = o > fn;
  return iv({
    ...s,
    imageArtifactId: a.input_image_artifact_id ?? null,
    prompt: a.prompt,
    durationSeconds: xs(a.duration_seconds),
    ...eb(a, s),
    seed: a.seed ?? s.seed,
    seedMode: "keep",
    overrides: P1(a),
    rife: m,
    outputFps: m ? o : s.outputFps,
    upscale: r.upscale_engine === "realesrgan",
    upscaleTarget: r.upscale_target ?? s.upscaleTarget,
    seamMode: r.seam_mode ?? s.seamMode,
    joinMode: r.join_mode ?? Zg,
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
var sv = "_18tn8m30", lb = "_18tn8m31", nb = "_18tn8m32", ab = "_18tn8m33", ib = "_18tn8m34", ub = "_18tn8m35", sb = "_18tn8m36", cb = "_18tn8m37", cv = "_18tn8m38", qn = "_18tn8m39", sl = "_18tn8m3a", Ft = "_18tn8m3b", Pe = "_18tn8m3c", on = "_18tn8m3d", rb = "_18tn8m3e", rv = "_18tn8m3f", ob = "_18tn8m3g _18tn8m3f", ov = "_18tn8m3h _18tn8m3f", Ve = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, fb = "_18tn8m3p", db = "_18tn8m3q", os = "_18tn8m3r", Ma = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, mb = "_18tn8m3y", hb = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, fv = "_18tn8m312", Ra = "_18tn8m313", gb = "mdhfsr0", vb = "mdhfsr1", pb = "mdhfsr2", yb = "mdhfsr3", fg = "mdhfsr7", bb = "mdhfsr8", xb = "mdhfsr9", Sb = "mdhfsra", _b = "mdhfsrb", Nb = "mdhfsrc", jb = "mdhfsrd", Eb = "mdhfsre", Tb = "mdhfsrf", Rb = "mdhfsrg";
function rn({
  label: a,
  hint: s,
  value: r,
  min: o,
  max: m,
  step: g,
  profileValue: h,
  format: p = (y) => String(y),
  onChange: v
}) {
  const y = R.useId(), _ = R.useId(), M = r !== h, N = `${(r - o) / (m - o) * 100}%`;
  return /* @__PURE__ */ c.jsxs("div", { className: xb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Sb, children: [
      /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: y, children: a }),
      /* @__PURE__ */ c.jsx("output", { htmlFor: y, className: `${Pe} ${M ? Nb : _b}`, children: p(r) })
    ] }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: y,
        className: Tb,
        style: { "--fill": N },
        type: "range",
        min: o,
        max: m,
        step: g,
        value: r,
        "aria-valuetext": p(r),
        "aria-describedby": _,
        onChange: (C) => v(Number(C.target.value))
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: Eb, id: _, children: s }),
    /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${jb}`, children: [
      "recommended ",
      p(h)
    ] })
  ] });
}
var Mb = "_1qvk5k60", Ab = "_1qvk5k61", Ob = "_1qvk5k62", Cb = "_1qvk5k63", Db = "_1qvk5k64", zb = "_1qvk5k65";
function ze({ name: a }) {
  return /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${lb}`, "aria-hidden": "true", children: a });
}
function Ns({ index: a, title: s, aside: r, children: o }) {
  const m = R.useId();
  return /* @__PURE__ */ c.jsxs("section", { className: ub, "aria-labelledby": m, children: [
    /* @__PURE__ */ c.jsxs("header", { className: sb, children: [
      /* @__PURE__ */ c.jsxs("h2", { className: cb, id: m, children: [
        /* @__PURE__ */ c.jsx("span", { className: cv, "aria-hidden": "true", children: a }),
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
  const g = (p, v, y) => {
    const _ = (p + v + s.length) % s.length, M = s[_];
    M !== void 0 && (o(M.value), y?.children[_]?.focus());
  }, h = Math.max(
    0,
    s.findIndex((p) => p.value === r)
  );
  return /* @__PURE__ */ c.jsx("div", { className: fb, role: "radiogroup", "aria-label": a, "aria-disabled": m, children: s.map((p, v) => /* @__PURE__ */ c.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": p.value === r,
      tabIndex: v === h ? 0 : -1,
      className: db,
      disabled: m,
      onClick: () => o(p.value),
      onKeyDown: (y) => {
        y.key === "ArrowRight" || y.key === "ArrowDown" ? (y.preventDefault(), g(v, 1, y.currentTarget.parentElement)) : (y.key === "ArrowLeft" || y.key === "ArrowUp") && (y.preventDefault(), g(v, -1, y.currentTarget.parentElement));
      },
      children: p.label
    },
    String(p.value)
  )) });
}
function ho({ label: a, description: s, checked: r, onChange: o }) {
  const m = R.useId();
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": r,
      "aria-describedby": s ? m : void 0,
      className: Mb,
      onClick: () => o(!r),
      children: [
        /* @__PURE__ */ c.jsx("span", { className: Ab, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: Ob }) }),
        /* @__PURE__ */ c.jsxs("span", { className: Cb, children: [
          /* @__PURE__ */ c.jsx("span", { className: Db, children: a }),
          s ? /* @__PURE__ */ c.jsx("span", { className: zb, id: m, children: s }) : null
        ] })
      ]
    }
  );
}
const Ub = { warn: "warning", error: "error", info: "info" };
function mn({ tone: a, icon: s, children: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: `${mb} ${hb[a]}`, role: a === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ c.jsx(ze, { name: s ?? Ub[a] }),
    /* @__PURE__ */ c.jsx("div", { children: r })
  ] });
}
const dg = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], wb = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], Hb = {
  presetId: wi,
  negativePrompt: Bt.negativePrompt,
  seamMode: Bt.seamMode,
  colorLock: Bt.colorLock,
  extendContextFrames: Bt.extendContextFrames,
  knobs: Pt
}, as = (a) => a.toFixed(2), mg = (a) => a < 0 ? "all" : String(a);
function Bb(a) {
  const s = Object.keys(Pt);
  return a.presetId === wi && a.seamMode === Bt.seamMode && a.colorLock === Bt.colorLock && a.extendContextFrames === Bt.extendContextFrames && s.every((r) => a.knobs[r] === Pt[r]);
}
function qb({ value: a, onChange: s }) {
  const r = R.useId(), o = R.useId(), m = R.useId(), [g, h] = R.useState(!1), p = Bb(a), v = a.joinMode === "extend", y = (_, M) => s({ knobs: { ...a.knobs, [_]: M } });
  return /* @__PURE__ */ c.jsxs("section", { className: gb, "aria-labelledby": `${r}-h`, children: [
    /* @__PURE__ */ c.jsx("h2", { className: fv, id: `${r}-h`, children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: vb, "aria-expanded": g, "aria-controls": r, onClick: () => h((_) => !_), children: [
      /* @__PURE__ */ c.jsx("span", { className: cv, "aria-hidden": "true", children: "05" }),
      /* @__PURE__ */ c.jsx("span", { className: pb, children: "Advanced" }),
      /* @__PURE__ */ c.jsxs("span", { className: os, title: `Preset ${wi} (profile D)`, children: [
        /* @__PURE__ */ c.jsx("span", { className: Ma[p ? "ok" : "idle"], "aria-hidden": "true" }),
        p ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ c.jsx(ze, { name: g ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ c.jsxs("div", { id: r, className: yb, hidden: !g, children: [
      /* @__PURE__ */ c.jsxs("p", { className: Ft, children: [
        "The recommended recipe (profile D, preset ",
        /* @__PURE__ */ c.jsx("span", { className: Pe, children: wi }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: on, children: [
        /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: o, children: "Negative prompt" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: o,
            className: rv,
            value: "",
            disabled: !0,
            placeholder: "Off for this recipe",
            "aria-describedby": m,
            readOnly: !0
          }
        ),
        /* @__PURE__ */ c.jsx("p", { className: Ft, id: m, children: "Not used: the recipe renders at guidance 1.0, where a negative prompt has no effect." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: fg, children: [
        /* @__PURE__ */ c.jsxs("div", { className: on, children: [
          /* @__PURE__ */ c.jsx("span", { className: sl, children: "Segment seam" }),
          /* @__PURE__ */ c.jsx(
            cl,
            {
              label: "Segment seam",
              options: wb,
              value: Pg(a),
              disabled: v,
              onChange: (_) => s({ seamMode: _ })
            }
          ),
          v ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: "Extend joins always cut: the next segment already continues the motion. RIFE bridge applies to Last frame joins." }) : null
        ] }),
        /* @__PURE__ */ c.jsx(
          ho,
          {
            label: "Color lock",
            description: "Match each segment's color to the first frame.",
            checked: a.colorLock,
            onChange: (_) => s({ colorLock: _ })
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: fg, children: [
        /* @__PURE__ */ c.jsxs("div", { className: on, children: [
          /* @__PURE__ */ c.jsx("span", { className: sl, children: "Stage 1 sampler" }),
          /* @__PURE__ */ c.jsx(cl, { label: "Stage 1 sampler", options: dg, value: a.knobs.sampler, onChange: (_) => y("sampler", _) })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: on, children: [
          /* @__PURE__ */ c.jsx("span", { className: sl, children: "Stage 2 sampler" }),
          /* @__PURE__ */ c.jsx(cl, { label: "Stage 2 sampler", options: dg, value: a.knobs.stage2Sampler, onChange: (_) => y("stage2Sampler", _) })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: bb, children: [
        v ? /* @__PURE__ */ c.jsx(rn, { label: "Extend context frames", hint: "Frames of the previous segment each join continues from. More context = steadier look, slower.", value: a.extendContextFrames, min: Kg, max: Fg, step: fo, profileValue: Bt.extendContextFrames, onChange: (_) => s({ extendContextFrames: _ }) }) : null,
        /* @__PURE__ */ c.jsx(rn, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: a.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: Pt.keyframeStrength, format: as, onChange: (_) => y("keyframeStrength", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Reference strength", hint: "Extra pull toward the seed image across the clip. Higher = steadier look, less motion.", value: a.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: Pt.referenceStrength, format: as, onChange: (_) => y("referenceStrength", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: a.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: Pt.stillSpanFrames, onChange: (_) => y("stillSpanFrames", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: a.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: Pt.eta, format: as, onChange: (_) => y("eta", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: a.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: Pt.sNoise, format: as, onChange: (_) => y("sNoise", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: a.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: Pt.keepResidentBlocks, format: mg, onChange: (_) => y("keepResidentBlocks", _) }),
        /* @__PURE__ */ c.jsx(rn, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: a.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: Pt.keepResidentBlocksStage2, format: mg, onChange: (_) => y("keepResidentBlocksStage2", _) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: Rb, children: [
        /* @__PURE__ */ c.jsx("p", { className: Ft, children: "Reset restores every setting in this panel. Seed lives under Length and seed." }),
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, "aria-disabled": p, onClick: p ? void 0 : () => s(Hb), children: [
          /* @__PURE__ */ c.jsx(ze, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const hg = 5, dv = 6e4, Lb = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function el(a) {
  const s = Math.max(1, Math.round(a));
  if (s < 60) return `${s} min`;
  const r = Math.round(s / hg) * hg, o = Math.floor(r / 60), m = r % 60;
  return m === 0 ? `${o} h` : `${o} h ${m} min`;
}
function Ea(a) {
  return (a.low + a.high) / 2;
}
function go(a, s) {
  return a.getFullYear() === s.getFullYear() && a.getMonth() === s.getMonth() && a.getDate() === s.getDate();
}
function js(a, s) {
  const r = new Date(a), o = new Date(a + Math.max(0, s) * dv), m = `${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}`;
  if (go(r, o)) return m;
  const g = new Date(r.getFullYear(), r.getMonth(), r.getDate() + 1);
  return go(g, o) ? `tomorrow ${m}` : `${Lb[o.getDay()]} ${m}`;
}
function mv(a, s) {
  const r = s && s.high > 0 ? ` incl. ≈ ${el(Ea(s))} finishing` : "";
  return `≈ ${el(Ea(a))}${r}`;
}
function hv(a, s, r) {
  return `${mv(a, r)} · done ≈ ${js(s, Ea(a))}`;
}
function gv(a, s) {
  const r = a / dv;
  return `~${el(r)} left · done ≈ ${js(s, r)}`;
}
function vo(a) {
  return a.high <= 0 ? "+0 min" : a.low <= 0 ? `+≤${el(a.high)}` : a.low === a.high ? `+${el(a.high)}` : a.high < 60 ? `+${a.low}–${a.high} min` : `+${el(a.low)}–${el(a.high)}`;
}
const Gb = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Yb(a, s) {
  const r = Date.parse(a);
  if (!Number.isFinite(r)) return "";
  const o = js(r, 0), m = new Date(r);
  return go(m, new Date(s)) ? o : `${Gb[m.getMonth()]} ${m.getDate()} ${o}`;
}
var Xb = "ts352b0", kb = "ts352b1", $b = "ts352b2", Vb = "ts352b3", Qb = "ts352b4";
function Zb(a) {
  const s = (r) => {
    const o = Ui[a.aspect][r];
    return `${o.width}×${o.height}`;
  };
  return [
    { value: "standard", label: `Standard · ${s("standard")}` },
    { value: "draft", label: `Draft · ${s("draft")}` }
  ];
}
function Kb(a) {
  return [{ value: "auto", label: a ? `Match source · ${_o(a)}` : "Match source" }, ...bs.map((r) => ({ value: r, label: r }))];
}
function Fb({ frame: a, source: s, onChange: r }) {
  const o = a.auto ? "auto" : a.aspect;
  return /* @__PURE__ */ c.jsxs("div", { className: Xb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: kb, children: [
      /* @__PURE__ */ c.jsx("span", { className: qn, children: "Frame" }),
      /* @__PURE__ */ c.jsxs("span", { className: $b, children: [
        `${a.width}×${a.height}`,
        /* @__PURE__ */ c.jsx("span", { className: Vb, children: ` · ${a.aspect}${a.auto ? " · auto" : ""}` })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Qb, children: [
      /* @__PURE__ */ c.jsx(
        cl,
        {
          label: "Frame aspect",
          options: Kb(s),
          value: o,
          onChange: (m) => r({ aspect: m })
        }
      ),
      /* @__PURE__ */ c.jsx(cl, { label: "Frame quality", options: Zb(a), value: a.tier, onChange: (m) => r({ tier: m }) })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: Ft, children: Ib(a, s) })
  ] });
}
const Jb = " Draft renders fewer pixels: faster, softer detail. Use it to test motion before an overnight Standard render (not yet validated on the GPU; the ETA shows the time saved).", Wb = " Standard is the largest frame the model renders in this shape (≈1.4 MP).";
function Ib(a, s) {
  const r = a.tier === "draft" ? Jb : Wb;
  return a.auto && !s ? `Match source — uses 16:9 until you add an image.${r}` : a.auto ? `Match source picked the preset closest to your image's shape.${r}` : `Fixed at ${a.aspect} regardless of the image.${r}`;
}
var Pb = "_1qj8d100", ex = "_1qj8d101", tx = "_1qj8d102", lx = "_1qj8d103", nx = "_1qj8d104", ax = "_1qj8d105", gg = "_1qj8d106", vg = "_1qj8d107";
const ix = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), ux = /* @__PURE__ */ new Set(["failed", "cancelled"]), sx = 1e3, cx = 2e3, Ao = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), po = "nexus.ltx23.studio.activeRun";
function Tt(a) {
  return ix.has(a);
}
function rx(a) {
  return a ? Tt(a.status) ? 0 : cx : sx;
}
function ox(a, s) {
  return a ? `ltx:studio:renders:${a}#${s}` : null;
}
function Aa(a) {
  if (!ux.has(a.status)) return null;
  const s = [...a.segments].sort((r, o) => r.index - o.index).find((r) => r.status !== "completed");
  return s ? s.index : a.segments.length > 0 ? a.segment_count : null;
}
function Es(a, s) {
  return a >= s;
}
const vv = "Finish video (re-stitch)";
function fx(a, s) {
  return Es(a, s) ? vv : `Resume from segment ${a + 1}`;
}
const dx = "Segments expired; start a new render.";
function pv(a) {
  return a === "completed" ? "ok" : a === "failed" ? "failed" : Ao.has(a) ? "running" : "idle";
}
function Oo(a) {
  return a.segments.find((s) => Ao.has(s.status)) ?? a.segments.find((s) => s.status !== "completed");
}
function mx(a) {
  const s = a.started_at ? Date.parse(a.started_at) : Number.NaN, r = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(r) && r > s ? r - s : null;
}
function hx(a) {
  const s = a.segments.map((r) => r.completed_at ? Date.parse(r.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...s.filter(Number.isFinite));
}
function yv(a, s, r, o = 0) {
  if (Tt(a.status)) return null;
  const m = a.segment_count - a.completed_segments;
  if (m <= 0) {
    const _ = hx(a), M = Number.isFinite(_) ? Math.max(0, s - _) : 0;
    return o > 0 ? Math.max(0, o - M) : null;
  }
  const g = a.segments.map(mx).filter((_) => _ !== null), h = g.length > 0 ? g.reduce((_, M) => _ + M, 0) / g.length : r, p = Oo(a), v = p?.started_at ? Date.parse(p.started_at) : Number.NaN, y = Number.isFinite(v) ? Math.min(h, Math.max(0, s - v)) : 0;
  return m * h - y + o;
}
function gx(a, s) {
  if (!a?.started_at || !Ao.has(a.status)) return null;
  const r = Date.parse(a.started_at);
  return Number.isFinite(r) ? Math.max(0, s - r) : null;
}
function bv(a) {
  const s = a.post_fallbacks;
  return Array.isArray(s) ? s.filter((r) => typeof r == "string") : [];
}
function xv(a) {
  const s = a.current_step, r = a.total_steps;
  return typeof s == "number" && typeof r == "number" && r > 0 ? { step: s, total: r } : null;
}
function vx(a, s) {
  return a === "rife:unavailable" ? `RIFE unavailable — delivered at ${s.base_fps} fps` : a === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : a === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : a.replace(/[:_]/g, " ");
}
function px(a) {
  const s = a.tail_frame_url;
  return typeof s != "string" || s === "" ? null : a.completed_at ? `${s}${s.includes("?") ? "&" : "?"}v=${encodeURIComponent(a.completed_at)}` : s;
}
function yx(a) {
  const s = a ? Aa(a) : null;
  return s === null ? { kind: "generate" } : { kind: "resume", index: s };
}
function Co(a) {
  return Tt(a.status) ? a.completed_segments : Math.min(a.segment_count, (Oo(a)?.index ?? 0) + 1);
}
function bx(a, s) {
  const r = bv(a), o = r.includes("rife:unavailable") ? a.base_fps : s?.fps ?? a.output_fps;
  return !s || r.includes("lanczos:failed") ? { width: a.width, height: a.height, fps: o } : { width: s.width, height: s.height, fps: o };
}
const xx = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function Sv(a, s) {
  const r = xx[a.status];
  return r ? `${r} · ${s}` : `[${Co(a)}/${a.segment_count}] ${s}`;
}
function Sx(a, s) {
  return a !== void 0 && s !== void 0 && !Tt(a) && Tt(s);
}
function _x(a) {
  const s = Date.parse(a.started_at ?? a.created_at), r = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(r) && r > s ? r - s : null;
}
function Nx() {
  try {
    return globalThis.localStorage?.getItem(po) ?? null;
  } catch {
    return null;
  }
}
function jx(a) {
  try {
    a === null ? globalThis.localStorage?.removeItem(po) : globalThis.localStorage?.setItem(po, a);
  } catch {
  }
}
function Ex(a) {
  if (a.finalize) return "All segments finished; stitching did not complete. A new render starts over.";
  const s = `${a.finished} finished segment${a.finished === 1 ? "" : "s"} kept`;
  return `Stopped at segment ${a.index + 1} · ${s}. A new render starts over; this one stays in Recent renders.`;
}
function Tx(a, s) {
  return s ? s.blocked ?? Ex(s) : a.length > 0 ? a.join(" · ") : "Ready to render";
}
function Rx(a) {
  const { summary: s, eta: r, blockers: o, warning: m, submitting: g, resume: h, onGenerate: p, onResume: v } = a, y = R.useId(), _ = o.length > 0 || g, M = (h ? h.blocked : o.length > 0) ? gg : nx;
  return /* @__PURE__ */ c.jsxs("div", { className: Pb, children: [
    /* @__PURE__ */ c.jsxs("div", { className: ex, children: [
      /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${tx}`, children: s }),
      /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${lx}`, children: r }),
      /* @__PURE__ */ c.jsx("span", { id: y, className: M, "aria-live": "polite", children: Tx(o, h) }),
      m ? /* @__PURE__ */ c.jsx("span", { className: gg, children: m }) : null
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: ax, children: h ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: Ve.ghost,
          "aria-disabled": _,
          "aria-describedby": y,
          onClick: _ ? void 0 : p,
          children: "Start new render"
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: vg,
          "aria-disabled": h.pending || h.blocked !== null,
          "aria-busy": h.pending,
          "aria-describedby": y,
          onClick: h.pending || h.blocked !== null ? void 0 : v,
          children: [
            /* @__PURE__ */ c.jsx(ze, { name: "play_arrow" }),
            h.pending ? "Resuming…" : h.finalize ? vv : `Resume from segment ${h.index + 1}`
          ]
        }
      )
    ] }) : /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: vg,
        "aria-disabled": _,
        "aria-describedby": y,
        "aria-busy": g,
        onClick: _ ? void 0 : p,
        children: [
          /* @__PURE__ */ c.jsx(ze, { name: "movie" }),
          g ? "Starting…" : "Generate"
        ]
      }
    ) })
  ] });
}
var Mx = "i0a4ui0", Ax = "i0a4ui1", Ox = "i0a4ui2", Cx = "i0a4ui3", Dx = "i0a4ui4", zx = "i0a4ui5", Ux = "i0a4ui6", wx = "i0a4ui7", Hx = "i0a4ui8", Bx = "i0a4ui9", _v = "i0a4uia", qx = "i0a4uib i0a4uia", Lx = "i0a4uic i0a4ui8", Gx = "i0a4uid i0a4uia", Yx = "i0a4uie";
const Xx = [
  { value: "extend", label: "Extend (smooth, default)" },
  { value: "handoff", label: "Last frame (faster)" }
];
function kx(a, s) {
  return a === "handoff" ? "Each segment restarts from the last frame. Faster, but brightness and colour drift segment to segment." : `Invisible seams, colour held. Each join renders 25–50% slower (${s} here) and carries camera momentum; add "static camera" to the prompt to hold the frame.`;
}
function $x({ joinMode: a, segmentCount: s, extendCost: r, onChange: o }) {
  const m = s <= 1;
  return /* @__PURE__ */ c.jsxs("div", { className: Lx, children: [
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("span", { className: sl, children: "Joins" }),
      /* @__PURE__ */ c.jsx(cl, { label: "Segment joins", options: Xx, value: a, onChange: o })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: m ? Gx : _v, children: m ? `One segment, nothing to join yet. Applies once the length passes ${Ta} s.` : kx(a, vo(r)) })
  ] });
}
const Vx = 45, Qx = 60, Zx = 5;
function Kx({ durationSeconds: a, phases: s, now: r, onDuration: o, children: m }) {
  const g = s.total, h = R.useId(), [p, v] = R.useState(String(a));
  R.useEffect(() => v(String(a)), [a]);
  const y = Ss(a), _ = ng.includes(a) ? a : null, M = y.segmentCount > 0 ? Ea(s.segments) / y.segmentCount : 0, N = Math.abs(y.actualSeconds - a) >= 1, C = () => {
    const B = Number(p), X = Number.isFinite(B) && p.trim() !== "" ? xs(Math.round(B)) : a;
    v(String(X)), X !== a && o(X);
  };
  return /* @__PURE__ */ c.jsxs(Ns, { index: "03", title: "Length and seed", children: [
    /* @__PURE__ */ c.jsxs("div", { className: Mx, children: [
      /* @__PURE__ */ c.jsx(
        cl,
        {
          label: "Length preset",
          options: ng.map((B) => ({ value: B, label: `${B}s` })),
          value: _,
          onChange: o
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: Ax, children: [
        /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: h, children: "Custom" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: h,
            className: `${ov} ${Ox}`,
            type: "number",
            inputMode: "numeric",
            min: rs,
            max: No,
            step: Zx,
            value: p,
            onChange: (B) => v(B.target.value),
            onBlur: C,
            onKeyDown: (B) => {
              B.key === "Enter" && C();
            }
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: Cx, children: "s" })
      ] })
    ] }),
    N ? /* @__PURE__ */ c.jsx("p", { className: Yx, children: `Rounded up to ${y.actualSeconds.toFixed(1)} s: ${y.segmentCount} whole segment${y.segmentCount === 1 ? "" : "s"} of ${ro} frames.` }) : null,
    /* @__PURE__ */ c.jsxs("dl", { className: Dx, children: [
      /* @__PURE__ */ c.jsx(Ti, { term: "segments", value: String(y.segmentCount) }),
      /* @__PURE__ */ c.jsx(Ti, { term: "frames", value: `${y.segmentCount}×${ro}` }),
      /* @__PURE__ */ c.jsx(Ti, { term: "actual length", value: `${y.actualSeconds.toFixed(2)} s` }),
      /* @__PURE__ */ c.jsx(Ti, { term: "est. render", value: `≈ ${el(Ea(g))}`, strong: !0 }),
      s.finishing.high > 0 ? /* @__PURE__ */ c.jsx(Ti, { term: "of which finishing", value: `≈ ${el(Ea(s.finishing))}` }) : null
    ] }),
    g.high >= Vx ? /* @__PURE__ */ c.jsxs(mn, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        a > Qx ? "Beyond the validated 60 s: " : "Long render: ",
        hv(g, r, s.finishing),
        "."
      ] }),
      " ",
      "Each segment takes about ",
      el(M),
      " on this frame",
      s.finishing.high > 0 ? "; RIFE and upscale then run once over the stitched video" : "",
      ". The run continues on the host if you leave this page. Cancel any time; finished segments are kept."
    ] }) : null,
    m
  ] });
}
function Ti({ term: a, value: s, strong: r = !1 }) {
  return /* @__PURE__ */ c.jsxs("div", { className: zx, children: [
    /* @__PURE__ */ c.jsx("dt", { className: qn, children: a }),
    /* @__PURE__ */ c.jsx("dd", { className: `${Pe} ${r ? wx : Ux}`, children: s })
  ] });
}
var Fx = "_1l01k6r0", Jx = "_1l01k6r1", pg = "_1l01k6r2", Wx = "_1l01k6r3", Ix = "_1l01k6r4", Px = "_1l01k6r5", yg = "_1l01k6r6", Do = "_1l01k6r7", eS = "_1l01k6r8", tS = "_1l01k6r9", lS = "_1l01k6ra", nS = "_1l01k6rb";
const Nv = "nexus.ltx23.studio.recentRuns", jv = 8, aS = 140, iS = 40;
function zo(a, s = aS) {
  const r = a.trim().replace(/\s+/g, " ");
  return r.length <= s ? r : `${r.slice(0, s - 1).trimEnd()}…`;
}
function bg(a) {
  const s = a;
  return typeof s == "object" && s !== null && Number(s.width) > 0 && Number(s.height) > 0 ? { width: Number(s.width), height: Number(s.height) } : null;
}
function uS(a) {
  const s = a;
  if (typeof s != "object" || s === null || typeof s.id != "string" || s.id === "") return null;
  const r = bg(s.frame), o = bg(s.output), m = Number(s.output?.fps);
  return !r || !o || !(m > 0) ? null : {
    id: s.id,
    createdAt: typeof s.createdAt == "string" ? s.createdAt : "",
    prompt: typeof s.prompt == "string" ? zo(s.prompt) : "",
    seconds: Number(s.seconds) > 0 ? Number(s.seconds) : 0,
    frame: r,
    output: { ...o, fps: m },
    seed: Number.isInteger(s.seed) && Number(s.seed) >= 0 ? Number(s.seed) : null,
    thumb: typeof s.thumb == "string" && s.thumb.startsWith("data:image/") ? s.thumb : null
  };
}
function sS(a) {
  if (!Array.isArray(a)) return [];
  const s = /* @__PURE__ */ new Set();
  return a.flatMap((r) => {
    const o = uS(r);
    return !o || s.has(o.id) ? [] : (s.add(o.id), [o]);
  }).slice(0, jv);
}
function cS(a, s, r = jv) {
  return [s, ...a.filter((m) => m.id !== s.id)].sort((m, g) => g.createdAt.localeCompare(m.createdAt)).slice(0, r);
}
function rS(a) {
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
function oS(a, s, r) {
  return a.map((o) => o.id === s ? { ...o, ...r } : o);
}
function fS(a, s) {
  return a.filter((r) => r.id !== s);
}
function Ev() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function dS(a = Ev()) {
  try {
    const s = a?.getItem(Nv);
    return s ? sS(JSON.parse(s)) : [];
  } catch {
    return [];
  }
}
function mS(a, s = Ev()) {
  try {
    s?.setItem(Nv, JSON.stringify(a));
  } catch {
    return;
  }
}
function Tv(a) {
  return a instanceof Error && /^404\b/.test(a.message);
}
function hS(a, s) {
  const r = (a?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, iS).replace(/^-+|-+$/g, ""), o = a?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", m = a && a.seconds > 0 ? `${Math.round(a.seconds)}s` : "", g = [r || "ltx25", /^\d{8}$/.test(o) ? o : "", m].filter(Boolean);
  return g.length > 1 ? `${g.join("-")}.mp4` : `ltx25-${s}.mp4`;
}
function gS({ notice: a, onUndo: s, onDismiss: r }) {
  const o = a.prompt ? `“${zo(a.prompt, 60)}”` : a.runId;
  return /* @__PURE__ */ c.jsx(mn, { tone: a.failure ? "warn" : "info", icon: a.failure ? "info" : "history", children: /* @__PURE__ */ c.jsxs("div", { className: nS, children: [
    /* @__PURE__ */ c.jsx("span", { children: a.failure ?? `Loaded the settings of ${o}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ c.jsxs("span", { className: Do, children: [
      a.previous ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: s, children: [
        /* @__PURE__ */ c.jsx(ze, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ c.jsx("button", { type: "button", className: Ve.icon, "aria-label": "Dismiss", onClick: r, children: /* @__PURE__ */ c.jsx(ze, { name: "close" }) })
    ] })
  ] }) });
}
function fs(a) {
  const s = Math.max(0, Math.round(a));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function vS(a) {
  const s = Math.max(0, Math.round(a / 1e3)), r = Math.floor(s / 3600), o = Math.floor(s % 3600 / 60), m = s % 60;
  return r > 0 ? `${r}h ${String(o).padStart(2, "0")}m` : o > 0 ? `${o}m ${String(m).padStart(2, "0")}s` : `${m}s`;
}
function pS(a) {
  return a >= 1024 ? `${(a / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(a))} MB`;
}
function Bn(a) {
  return a instanceof Error ? a.message : String(a);
}
var yS = "kgbiw30", xg = "kgbiw31", Sg = "kgbiw32", bS = "kgbiw33", xS = "kgbiw34", SS = "kgbiw35", _S = "kgbiw36", NS = "kgbiw37";
const jS = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
], ES = [
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "2160p", label: "4K" }
];
function TS(a, s) {
  const r = Eo(a, s);
  return `Real-ESRGAN, then a resize so the short side meets the target: this frame becomes ${r.width}×${r.height}.`;
}
function RS({ value: a, frame: s, segmentCount: r, eta: o, onChange: m }) {
  const g = To(a, s), h = a.upscale && !mo(s, a.upscaleTarget), p = a.upscale && !h, v = { frame: s, outputFps: a.outputFps, upscaleTarget: a.upscaleTarget }, y = vo(rg(r, "rife", { ...v, upscale: p })), _ = mo(s, a.upscaleTarget) ? vo(rg(r, "upscale", { ...v, rife: a.rife })) : "+0 min";
  return /* @__PURE__ */ c.jsxs(Ns, { index: "04", title: "Output", children: [
    /* @__PURE__ */ c.jsxs("div", { className: yS, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xg, children: [
        /* @__PURE__ */ c.jsx(
          ho,
          {
            label: "Frame interpolation",
            description: "RIFE lifts the native 24 fps to a smoother rate.",
            checked: a.rife,
            onChange: (M) => m({ rife: M })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: Sg, children: [
          y,
          /* @__PURE__ */ c.jsx("span", { className: Ra, children: " of render time" })
        ] }),
        a.rife ? /* @__PURE__ */ c.jsx(
          cl,
          {
            label: "Output frame rate",
            options: jS,
            value: a.outputFps,
            onChange: (M) => m({ outputFps: M })
          }
        ) : null
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xg, children: [
        /* @__PURE__ */ c.jsx(
          ho,
          {
            label: "Upscale",
            description: TS(s, a.upscaleTarget),
            checked: a.upscale,
            onChange: (M) => m({ upscale: M })
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: Sg, children: [
          _,
          /* @__PURE__ */ c.jsx("span", { className: Ra, children: " of render time" })
        ] }),
        a.upscale ? /* @__PURE__ */ c.jsx(
          cl,
          {
            label: "Upscale target",
            options: ES,
            value: a.upscaleTarget,
            onChange: (M) => m({ upscaleTarget: M })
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
    /* @__PURE__ */ c.jsx(MS, { value: a, spec: g, eta: o })
  ] });
}
function MS({ value: a, spec: s, eta: r }) {
  const o = Ss(a.durationSeconds).actualSeconds, m = w1(s, o), g = [
    ["resolution", `${s.width}×${s.height}`],
    ["frame rate", `${s.fps} fps`],
    ["length", `${o.toFixed(1)} s`],
    ["est. size", `~${pS(m)}`],
    ["est. render time", r]
  ];
  return /* @__PURE__ */ c.jsxs("div", { className: bS, "aria-label": "Output specification", children: [
    /* @__PURE__ */ c.jsx("span", { className: xS, children: "final file" }),
    /* @__PURE__ */ c.jsx("dl", { className: SS, children: g.map(([h, p]) => /* @__PURE__ */ c.jsxs("div", { className: _S, children: [
      /* @__PURE__ */ c.jsx("dt", { className: Ra, children: h }),
      /* @__PURE__ */ c.jsx("dd", { className: NS, children: p })
    ] }, h)) })
  ] });
}
var AS = "rkh4kr0", OS = "rkh4kr1", CS = "rkh4kr2", DS = "rkh4kr3", zS = "rkh4kr4", US = "rkh4kr5", wS = "rkh4kr6", HS = "rkh4kr7", BS = "rkh4kr8", qS = "rkh4kr9", _g = "rkh4kra", Ng = "rkh4krb", LS = "rkh4krc";
const Mi = "rtx50-ltx25-nvfp4", GS = `nexus.video.ltx23.${Mi}`;
function YS(a, s, r, o) {
  return a?.in_flight || r ? "installing" : a === void 0 ? o ? "unknown" : "checking" : a.installed ? s && !s.healthy ? "degraded" : "ready" : "missing";
}
function XS() {
  const [a, s] = R.useState(!1), [r, o] = R.useState(null), { data: m } = Dl(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: g, error: h, mutate: p } = Dl(
    `profile-install:${Mi}`,
    () => us.status(Mi),
    { refreshInterval: (_) => _?.in_flight ? 2e3 : 0 }
  ), v = R.useCallback(() => {
    s(!0), o(null), us.start(Mi).then(() => p()).catch((_) => o(_ instanceof Error ? _.message : String(_))).finally(() => s(!1));
  }, [p]), y = m?.find((_) => _.runtime_id === GS);
  return {
    state: YS(g, y, a, h !== void 0),
    summary: y,
    install: g,
    actionError: r,
    startInstall: v
  };
}
const kS = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, $S = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function VS({ readiness: a }) {
  const { state: s, install: r, summary: o, actionError: m, startInstall: g } = a, h = r?.last_error ?? (s === "degraded" ? o?.status_message : null), p = r?.phase ?? null, v = r?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ c.jsxs("div", { className: wS, "aria-live": "polite", children: [
    /* @__PURE__ */ c.jsxs("div", { className: HS, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ma[$S[s]], "aria-hidden": "true" }),
      /* @__PURE__ */ c.jsx("span", { className: BS, children: kS[s] }),
      /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${qS}`, children: Mi })
    ] }),
    s === "installing" && p ? /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${_g}`, children: p }) : null,
    s === "installing" && v ? /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${_g}`, children: v }) : null,
    h ? /* @__PURE__ */ c.jsx("span", { className: Ng, children: h }) : null,
    m ? /* @__PURE__ */ c.jsx("span", { className: Ng, children: m }) : null,
    s === "missing" ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: g, children: [
      /* @__PURE__ */ c.jsx(ze, { name: "download" }),
      "Install runtime and weights"
    ] }) : null
  ] });
}
var QS = "_10ipynx0", ZS = "_10ipynx1", KS = "_10ipynx2", FS = "_10ipynx3", JS = "_10ipynx4", WS = "_10ipynx5", IS = "_10ipynx6", PS = "_10ipynx7", e_ = "_10ipynx8", t_ = "_10ipynx9", l_ = "_10ipynxa", n_ = "_10ipynxb", a_ = "_10ipynxc", i_ = "_10ipynxd", u_ = "_10ipynxe", s_ = "_10ipynxf";
function jg(a, s, r) {
  const o = a.filter((g) => g.index !== s);
  return (r === "" ? o : [...o, { index: s, action: r }]).sort((g, h) => g.index - h.index);
}
function c_({
  overrides: a,
  segmentCount: s,
  fallbackPrompt: r,
  onChange: o
}) {
  const m = R.useId(), [g, h] = R.useState(() => a.length > 0), p = R.useRef([]), v = new Map(a.map((C) => [C.index, C.action])), y = a.filter((C) => C.index < s && C.action.trim() !== "").length, _ = a.filter((C) => C.index >= s).length, M = Array.from({ length: s }, (C, B) => B), N = (C) => {
    h(!0), requestAnimationFrame(() => p.current[C]?.focus());
  };
  return /* @__PURE__ */ c.jsxs("div", { className: KS, children: [
    /* @__PURE__ */ c.jsxs("div", { className: FS, children: [
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: JS,
          "aria-expanded": g,
          "aria-controls": m,
          onClick: () => h((C) => !C),
          children: [
            /* @__PURE__ */ c.jsx(ze, { name: g ? "expand_less" : "expand_more" }),
            "Per-segment actions",
            /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${WS}`, children: [
              y,
              "/",
              s,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("ol", { className: IS, "aria-label": "Segments; select one to edit its action", children: M.map((C) => /* @__PURE__ */ c.jsx("li", { className: PS, children: /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: `${e_} ${v.get(C)?.trim() ? t_ : ""}`,
          "aria-label": `Segment ${C + 1}${v.get(C)?.trim() ? ", custom action" : ""}`,
          onClick: () => N(C)
        }
      ) }, C)) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { id: m, className: l_, hidden: !g, children: [
      M.map((C) => {
        const B = v.get(C) ?? "", X = C * Ta;
        return /* @__PURE__ */ c.jsxs("div", { className: `${n_} ${B.trim() ? a_ : ""}`, children: [
          /* @__PURE__ */ c.jsxs("label", { className: i_, htmlFor: `${m}-${C}`, children: [
            /* @__PURE__ */ c.jsxs("span", { className: Pe, children: [
              "SEG ",
              String(C + 1).padStart(2, "0")
            ] }),
            /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${u_}`, children: [
              fs(X),
              "–",
              fs(X + Ta)
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              id: `${m}-${C}`,
              ref: (Z) => {
                p.current[C] = Z;
              },
              className: rv,
              value: B,
              placeholder: r.trim() ? "Follows the prompt" : "Action for this segment",
              onChange: (Z) => o(jg(a, C, Z.target.value))
            }
          ),
          B ? /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: Ve.icon,
              "aria-label": `Clear segment ${C + 1} action`,
              onClick: () => o(jg(a, C, "")),
              children: /* @__PURE__ */ c.jsx(ze, { name: "backspace" })
            }
          ) : /* @__PURE__ */ c.jsx("span", { className: s_, "aria-hidden": "true" })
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
function r_({
  prompt: a,
  overrides: s,
  segmentCount: r,
  onPrompt: o,
  onOverrides: m,
  onSubmitShortcut: g
}) {
  const h = R.useId(), p = R.useId();
  return /* @__PURE__ */ c.jsxs(Ns, { index: "02", title: "Direction", children: [
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: h, children: "Prompt" }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          id: h,
          className: ob,
          value: a,
          "aria-describedby": p,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (v) => o(v.target.value),
          onKeyDown: (v) => {
            v.key === "Enter" && (v.ctrlKey || v.metaKey) && (v.preventDefault(), g());
          }
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: QS, children: [
        /* @__PURE__ */ c.jsx("p", { className: Ft, id: p, children: "Drives every segment unless a segment below sets its own action." }),
        /* @__PURE__ */ c.jsx("kbd", { className: ZS, children: "Ctrl ↵ generate" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      c_,
      {
        overrides: s,
        segmentCount: r,
        fallbackPrompt: a,
        onChange: m
      }
    )
  ] });
}
function o_(a) {
  return a === 0 ? "No segment has finished yet, so nothing is kept." : `${`${a} finished segment${a === 1 ? " is" : "s are"} kept`} and you can resume from segment ${a + 1} later.`;
}
function Rv({ completed: a, stopping: s, onStop: r, onKeep: o }) {
  const m = R.useRef(null);
  return R.useEffect(() => m.current?.focus(), []), /* @__PURE__ */ c.jsxs("fieldset", { className: eS, children: [
    /* @__PURE__ */ c.jsx("legend", { className: Ra, children: "Confirm cancel" }),
    /* @__PURE__ */ c.jsxs("p", { className: tS, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Stop this render now?" }),
      " ",
      o_(a)
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Do, children: [
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: Ve.danger,
          "aria-disabled": s,
          "aria-busy": s,
          onClick: s ? void 0 : r,
          children: [
            /* @__PURE__ */ c.jsx(ze, { name: "stop_circle" }),
            s ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("button", { ref: m, type: "button", className: Ve.ghost, onClick: o, children: "Keep rendering" })
    ] })
  ] });
}
const f_ = 8, d_ = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function m_(a, s) {
  const r = !Tt(a.status);
  return {
    id: a.id,
    prompt: a.prompt_excerpt || s?.prompt || "",
    status: a.status,
    completed: a.completed_segments,
    segments: a.segment_count,
    seconds: a.requested_duration_seconds,
    createdAt: a.created_at,
    thumb: s?.thumb ?? (a.input_image_artifact_id ? Lg(a.input_image_artifact_id) : null),
    legacy: !Ro(a.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: r,
    resumable: d_.has(a.status) && a.segment_count > 0
  };
}
function h_(a, s) {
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
    legacy: !!(r?.runtime_profile && !Ro(r.runtime_profile)),
    missing: s?.kind === "missing",
    unreachable: s?.kind === "error",
    live: r ? !Tt(r.status) : !1,
    resumable: r ? Aa(r) !== null : !1
  };
}
function g_(a, s) {
  return !s || s.id !== a.id ? a : {
    ...a,
    status: s.status,
    completed: s.completed_segments,
    segments: s.segment_count,
    live: !Tt(s.status),
    resumable: Aa(s) !== null
  };
}
function v_(a) {
  if (a.missing) return "expired · no longer on the host";
  if (a.status === null) return a.unreachable ? "status unavailable" : "checking…";
  const s = `${a.completed}/${a.segments}`, r = `${a.status.replace(/_/g, " ")}${a.resumable ? ` at ${s} · resumable` : ` · ${s}`}`;
  return a.legacy ? `${r} · view only` : r;
}
var p_ = "_18llawu0", y_ = "_18llawu1", b_ = "_18llawu2", x_ = "_18llawu3", Eg = "_18llawu4", S_ = "_18llawu5", __ = "_18llawu6", N_ = "_18llawu7", j_ = "_18llawu8";
const E_ = 15e3, T_ = 3e4;
async function R_(a) {
  const s = await Promise.all(
    a.map(async (r) => {
      try {
        return [r, { kind: "ok", run: await dt.getRender(r) }];
      } catch (o) {
        return [r, Tv(o) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(s);
}
function M_(a, s) {
  const r = s ? `${s.id}:${s.status}` : "", o = { revalidateOnFocus: !1, keepPreviousData: !0, shouldRetryOnError: !1 }, m = Dl(`ltx:studio:history:${r}`, () => dt.listRenders(f_), {
    ...o,
    refreshInterval: E_
  }), g = m.error !== void 0, h = g ? a.map((N) => N.id).filter((N) => N !== s?.id) : [], p = Dl(h.length > 0 ? `ltx:studio:recent:${h.join(",")}:${r}` : null, () => R_(h), {
    ...o,
    refreshInterval: T_
  }), v = new Map(a.map((N) => [N.id, N])), y = (N) => s?.id === N ? { kind: "ok", run: s } : p.data?.[N], _ = g ? a.map((N) => h_(N, y(N.id))) : (m.data?.runs ?? []).map((N) => m_(N, v.get(N.id))), M = g && !Tv(m.error) ? `History unavailable (${Bn(m.error)}); showing renders started in this browser.` : null;
  return {
    rows: _.map((N) => g_(N, s)),
    source: g ? "local" : "server",
    note: M,
    refresh: () => {
      m.mutate(), p.mutate();
    }
  };
}
function A_({ studioRun: a, onOpen: s }) {
  const r = R.useId(), o = M_(a.recent, a.run), [m, g] = R.useState(null), [h, p] = R.useState(null), [v, y] = R.useState(null);
  if (o.rows.length === 0 && !o.note) return null;
  const _ = Date.now(), M = async (N) => {
    p(N), y(null);
    try {
      await dt.cancel(N), o.refresh();
    } catch (C) {
      y(`Cancel failed: ${Bn(C)}`);
    } finally {
      p(null), g(null);
    }
  };
  return /* @__PURE__ */ c.jsxs("section", { className: p_, "aria-labelledby": r, children: [
    /* @__PURE__ */ c.jsx("h2", { id: r, className: `${qn} ${fv}`, children: "Recent renders" }),
    o.note ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: o.note }) : null,
    /* @__PURE__ */ c.jsx("ul", { className: y_, children: o.rows.map((N) => /* @__PURE__ */ c.jsxs("li", { className: j_, children: [
      /* @__PURE__ */ c.jsxs("div", { className: b_, children: [
        /* @__PURE__ */ c.jsx(O_, { row: N, current: N.id === a.runId, now: _, onOpen: () => s(N) }),
        N.live && N.id !== a.runId && !N.legacy ? /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Cancel ${N.prompt || N.id}`,
            onClick: () => g(N.id),
            children: /* @__PURE__ */ c.jsx(ze, { name: "stop_circle" })
          }
        ) : null,
        o.source === "local" && N.id !== a.runId ? /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Forget ${N.prompt || N.id}`,
            onClick: () => a.forget(N.id),
            children: /* @__PURE__ */ c.jsx(ze, { name: "close" })
          }
        ) : null
      ] }),
      m === N.id ? /* @__PURE__ */ c.jsx(
        Rv,
        {
          completed: N.completed,
          stopping: h === N.id,
          onStop: () => void M(N.id),
          onKeep: () => g(null)
        }
      ) : null
    ] }, N.id)) }),
    v ? /* @__PURE__ */ c.jsx(mn, { tone: "error", children: v }) : null
  ] });
}
function O_({ row: a, current: s, now: r, onOpen: o }) {
  const m = s || a.missing, g = [
    s ? "watching" : null,
    v_(a),
    a.seconds > 0 ? `${Math.round(a.seconds)} s` : null,
    Yb(a.createdAt, r)
  ];
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      className: x_,
      "aria-current": s,
      "aria-disabled": m,
      title: a.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: m ? void 0 : o,
      children: [
        a.thumb ? /* @__PURE__ */ c.jsx("img", { className: Eg, src: a.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ c.jsx("span", { className: Eg, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(ze, { name: "movie" }) }),
        /* @__PURE__ */ c.jsxs("span", { className: S_, children: [
          /* @__PURE__ */ c.jsx("span", { className: __, children: a.prompt || "Untitled render" }),
          /* @__PURE__ */ c.jsx("span", { className: N_, children: g.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var C_ = "_6rufpa0", D_ = "_6rufpa1", z_ = "_6rufpa2", U_ = "_6rufpa3", w_ = "_6rufpa4", H_ = "_6rufpa5", B_ = "_6rufpa6", q_ = "_6rufpa7", L_ = "_6rufpa8", G_ = "_6rufpa9", Y_ = "_6rufpaa", X_ = "_6rufpab", k_ = "_6rufpac", $_ = "_6rufpad", V_ = "_6rufpae", Q_ = "_6rufpaf", Z_ = "_6rufpag", K_ = "_6rufpai _6rufpah", Mv = "_6rufpaj _6rufpah", F_ = "_6rufpak", J_ = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, W_ = "_6rufpap", I_ = "_6rufpaq", P_ = "_6rufpar", eN = "_6rufpas", tN = "_6rufpat", lN = "_6rufpau", nN = "_6rufpav", aN = "_6rufpaw", iN = "_6rufpax", uN = "_6rufpay";
const sN = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function cN(a) {
  const { run: s, studioRun: r, resumeIndex: o, notify: m, onToggleNotify: g, onFocusMonitor: h } = a, p = Tt(s.status), [v, y] = R.useState(!1), _ = R.useRef(null);
  if (R.useEffect(() => {
    p && y(!1);
  }, [p]), v && !p)
    return /* @__PURE__ */ c.jsx(
      Rv,
      {
        completed: s.completed_segments,
        stopping: r.cancelling,
        onStop: async () => {
          await r.cancel(), h();
        },
        onKeep: () => {
          y(!1), requestAnimationFrame(() => _.current?.focus());
        }
      }
    );
  const M = r.resumingIndex !== null, N = !p && m !== "unsupported";
  return o === null && p ? null : /* @__PURE__ */ c.jsxs("div", { className: Do, children: [
    o !== null ? /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: Ve.write,
        "aria-disabled": M,
        "aria-busy": M,
        onClick: M ? void 0 : () => void r.resume(o).then(h),
        children: [
          /* @__PURE__ */ c.jsx(ze, { name: "play_arrow" }),
          M ? "Resuming…" : fx(o, s.segment_count)
        ]
      }
    ) : null,
    p ? null : /* @__PURE__ */ c.jsxs("button", { ref: _, type: "button", className: Ve.danger, onClick: () => y(!0), children: [
      /* @__PURE__ */ c.jsx(ze, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    N ? /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: Ve.quiet,
        "aria-pressed": m === "on",
        "aria-disabled": m === "blocked",
        onClick: m === "blocked" ? void 0 : g,
        children: [
          /* @__PURE__ */ c.jsx(ze, { name: m === "on" ? "notifications_active" : "notifications" }),
          sN[m]
        ]
      }
    ) : null
  ] });
}
function rN({ run: a, recent: s, onReuseSeed: r, onLoadSettings: o }) {
  const m = s?.seconds || a.planned_duration_seconds || a.requested_duration_seconds, g = s?.frame ?? { width: a.width, height: a.height }, h = s?.seed ?? a.request?.seed ?? null, p = s?.prompt || a.request?.prompt || "";
  return /* @__PURE__ */ c.jsxs("div", { className: Jx, children: [
    s?.thumb ? /* @__PURE__ */ c.jsx("img", { className: pg, src: s.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ c.jsx("span", { className: pg, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx(ze, { name: "image" }) }),
    /* @__PURE__ */ c.jsxs("div", { className: Wx, children: [
      /* @__PURE__ */ c.jsx("p", { className: Ix, title: p || void 0, children: p || "Prompt not recorded for this run" }),
      /* @__PURE__ */ c.jsxs("span", { className: Px, children: [
        /* @__PURE__ */ c.jsx("span", { children: `${m.toFixed(1)} s` }),
        /* @__PURE__ */ c.jsx("span", { children: `${g.width}×${g.height}` }),
        h !== null ? /* @__PURE__ */ c.jsx("span", { children: `seed ${h}` }) : null,
        h !== null && r ? /* @__PURE__ */ c.jsx("button", { type: "button", className: yg, onClick: () => r(h), children: "Reuse this seed" }) : null,
        o ? /* @__PURE__ */ c.jsx("button", { type: "button", className: yg, onClick: o, children: "Load settings" }) : null
      ] })
    ] })
  ] });
}
const Tg = 8;
function oN(a, s) {
  R.useEffect(() => {
    const r = a.current;
    if (!r || s === null) return;
    const o = r.querySelector(`[data-seg="${s}"]`);
    if (!o) return;
    const m = r.getBoundingClientRect(), g = o.getBoundingClientRect();
    g.top < m.top ? r.scrollTop -= m.top - g.top + Tg : g.bottom > m.bottom && (r.scrollTop += g.bottom - m.bottom + Tg);
  }, [a, s]);
}
function fN({ url: a, label: s }) {
  const [r, o] = R.useState(!1);
  return r ? /* @__PURE__ */ c.jsx("span", { className: Mv, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx(
    "img",
    {
      className: K_,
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
function dN({ segments: a, resumeIndex: s, resumingIndex: r, focusIndex: o, onResume: m }) {
  const g = R.useRef(null);
  oN(g, o);
  const h = a.map((p, v) => ({
    seg: p,
    start: a.slice(0, v).reduce((y, _) => y + _.duration_seconds, 0)
  }));
  return /* @__PURE__ */ c.jsx("ol", { ref: g, className: Q_, "aria-label": "Segments", children: h.map(({ seg: p, start: v }) => {
    const y = pv(p.status), _ = p.index === s, M = px(p);
    return /* @__PURE__ */ c.jsxs("li", { "data-seg": p.index, className: `${Z_} ${J_[y]}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ma[y], "aria-hidden": "true" }),
      M ? /* @__PURE__ */ c.jsx(fN, { url: M, label: `Last frame of segment ${p.index + 1}` }, M) : /* @__PURE__ */ c.jsx("span", { className: Mv, "aria-hidden": "true" }),
      /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${W_}`, children: [
        "SEG ",
        String(p.index + 1).padStart(2, "0")
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${I_}`, children: [
        fs(v),
        "–",
        fs(v + p.duration_seconds)
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: P_, children: p.status.replace(/_/g, " ") }),
      _ ? /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: Ve.ghost,
          "aria-disabled": r !== null,
          "aria-busy": r === p.index,
          onClick: r !== null ? void 0 : () => m(p.index),
          children: [
            /* @__PURE__ */ c.jsx(ze, { name: "play_arrow" }),
            r === p.index ? "Resuming…" : `Resume from ${p.index + 1}`
          ]
        }
      ) : null
    ] }, p.index);
  }) });
}
function mN({ artifactId: a, fileName: s, spec: r, finished: o, notices: m = [] }) {
  const g = qg(a);
  return /* @__PURE__ */ c.jsxs("figure", { className: eN, children: [
    m.length > 0 ? /* @__PURE__ */ c.jsx("div", { className: F_, children: m.map((h) => /* @__PURE__ */ c.jsx(mn, { tone: "warn", children: h }, h)) }) : null,
    /* @__PURE__ */ c.jsx(
      "video",
      {
        className: tN,
        style: { aspectRatio: `${r.width} / ${r.height}` },
        src: g,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ c.jsxs("figcaption", { className: lN, children: [
      /* @__PURE__ */ c.jsxs("span", { className: nN, children: [
        /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${iN}`, children: s }),
        /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${aN}`, children: [`${r.width}×${r.height} · ${r.fps} fps`, o].filter(Boolean).join(" · ") })
      ] }),
      /* @__PURE__ */ c.jsxs("a", { className: Ve.accent, href: g, download: s, children: [
        /* @__PURE__ */ c.jsx(ze, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function Uo(a, s = 1e3) {
  const [r, o] = R.useState(() => Date.now());
  return R.useEffect(() => {
    if (!a) return;
    o(Date.now());
    const m = window.setInterval(() => o(Date.now()), s);
    return () => window.clearInterval(m);
  }, [a, s]), r;
}
function hN(a) {
  const s = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  if (!Number.isFinite(s)) return null;
  const r = _x(a), o = `finished ${js(s, 0)}`;
  return r === null ? o : `${o} · took ${el(r / 6e4)}`;
}
function gN(a) {
  const { run: s, studioRun: r, estimate: o, signals: m, onFocusMonitor: g, onReuseSeed: h } = a, p = Tt(s.status), v = Uo(!p), y = Oo(s), _ = gx(y, v), M = yv(s, v, o.segmentMs, o.finishingMs), N = xv(s), C = bv(s).map((q) => vx(q, s)), B = bx(s, r.current?.output), X = s.status === "completed" && s.final_artifact_id ? s.final_artifact_id : null, Z = Aa(s), K = Math.max(0, Math.min(100, s.progress_percent));
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      rN,
      {
        run: s,
        recent: r.current,
        onReuseSeed: p ? h : void 0,
        onLoadSettings: a.onLoadSettings
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: q_, "aria-live": "polite", children: [
      /* @__PURE__ */ c.jsxs("span", { className: os, children: [
        /* @__PURE__ */ c.jsx("span", { className: Ma[vN(s.status)], "aria-hidden": "true" }),
        s.status.replace(/_/g, " ")
      ] }),
      s.restart_count > 0 ? /* @__PURE__ */ c.jsx("span", { className: os, children: `recovered ×${s.restart_count} (VRAM)` }) : null
    ] }),
    s.restart_count > 0 ? /* @__PURE__ */ c.jsxs("p", { className: lS, children: [
      `The VRAM supervisor restarted the chain ${s.restart_count} of ${s.max_restart_count || s.restart_count} allowed times`,
      s.last_breach_reason ? `: ${s.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: L_, children: [
      /* @__PURE__ */ c.jsx("span", { className: G_, children: "segment" }),
      /* @__PURE__ */ c.jsxs("span", { className: Y_, children: [
        Co(s),
        /* @__PURE__ */ c.jsxs("span", { className: X_, children: [
          "/",
          s.segment_count
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: `${Pe} ${k_}`, children: [
      N ? `step ${N.step}/${N.total}` : null,
      _ !== null ? `${vS(_)} in segment` : null,
      M !== null ? gv(M, v) : null,
      `${X ? "delivered " : ""}${B.width}×${B.height} · ${B.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ c.jsx("progress", { className: Ra, "aria-label": "Render progress", max: 100, value: Math.round(K) }),
    /* @__PURE__ */ c.jsx("div", { className: $_, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: V_, style: { width: `${Math.max(2, K)}%` } }) }),
    s.error_code ? /* @__PURE__ */ c.jsxs(mn, { tone: "error", children: [
      /* @__PURE__ */ c.jsx("strong", { className: Pe, children: s.error_code }),
      " ",
      s.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ c.jsx(
      cN,
      {
        run: s,
        studioRun: r,
        resumeIndex: Z,
        notify: m.notify,
        onToggleNotify: m.toggleNotify,
        onFocusMonitor: g
      }
    ),
    X ? /* @__PURE__ */ c.jsx(
      mN,
      {
        artifactId: X,
        fileName: hS(r.current, X),
        spec: B,
        finished: hN(s),
        notices: C
      }
    ) : C.map((q) => /* @__PURE__ */ c.jsx(mn, { tone: "warn", children: q }, q)),
    /* @__PURE__ */ c.jsx(
      dN,
      {
        segments: s.segments,
        resumeIndex: Z,
        resumingIndex: r.resumingIndex,
        focusIndex: Z ?? y?.index ?? null,
        onResume: (q) => void r.resume(q).then(g)
      }
    ),
    p ? /* @__PURE__ */ c.jsx("div", { className: uN, children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.quiet, onClick: r.dismiss, children: [
      /* @__PURE__ */ c.jsx(ze, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function vN(a) {
  if (a === "cancelled") return "idle";
  const s = pv(a);
  return s === "idle" && !Tt(a) ? "running" : s;
}
function pN(a) {
  const { studioRun: s, plannedSegments: r, headingRef: o } = a, { run: m, runId: g, error: h } = s, p = R.useId();
  return /* @__PURE__ */ c.jsxs("aside", { className: C_, "aria-labelledby": p, children: [
    /* @__PURE__ */ c.jsxs("div", { className: D_, children: [
      /* @__PURE__ */ c.jsx("h2", { id: p, ref: o, tabIndex: -1, className: `${qn} ${Fx}`, children: "Render monitor" }),
      g ? /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${z_}`, children: g }) : null
    ] }),
    m ? /* @__PURE__ */ c.jsx(
      gN,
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
      bN,
      {
        plannedSegments: r,
        carry: Ig(a.joinMode, a.contextFrames),
        loading: g !== null && h === null
      }
    ),
    h ? /* @__PURE__ */ c.jsx(mn, { tone: "error", children: h }) : null,
    g && !m && h ? /* @__PURE__ */ c.jsx("button", { type: "button", className: Ve.ghost, onClick: s.dismiss, children: "Clear" }) : null
  ] });
}
function yN(a, s) {
  return a <= 1 ? "The next run renders 1 segment." : `The next run renders ${a} segments, each ${s}.`;
}
function bN({ plannedSegments: a, carry: s, loading: r }) {
  return /* @__PURE__ */ c.jsxs("div", { className: U_, children: [
    /* @__PURE__ */ c.jsx("div", { className: w_, "aria-hidden": "true", children: Array.from({ length: a }, (o, m) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ c.jsx("span", { className: H_ }, m)
    )) }),
    /* @__PURE__ */ c.jsx("p", { className: B_, children: r ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ c.jsx("p", { className: Ft, children: r ? "Fetching its status from the host." : yN(a, s) })
  ] });
}
var xN = "ozeyh60", SN = "ozeyh61";
function _N(a, s, r) {
  const o = Aa(a);
  if (o !== null && Es(o, a.segment_count)) return `${a.status} · all segments done · finish available`;
  if (o !== null) return `${a.status} at segment ${o + 1}/${a.segment_count} · resumable`;
  const m = xv(a), g = yv(a, s, r.segmentMs, r.finishingMs);
  return [
    `SEG ${Co(a)}/${a.segment_count}`,
    m ? `step ${m.step}/${m.total}` : null,
    g !== null ? gv(g, s) : a.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function NN({ run: a, estimate: s, onView: r }) {
  const o = a !== void 0 && !Tt(a.status), m = Uo(o);
  return !a || !(o || Aa(a) !== null) ? null : /* @__PURE__ */ c.jsxs("div", { className: xN, children: [
    /* @__PURE__ */ c.jsx("span", { className: Ma[o ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsx("span", { className: SN, children: _N(a, m, s) }),
    /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: r, children: [
      /* @__PURE__ */ c.jsx(ze, { name: "south" }),
      "View"
    ] })
  ] });
}
const jN = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function EN(a, s) {
  return a === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${s}).` : "The same seed with the same settings reproduces the same shot.";
}
function TN({ value: a, onChange: s }) {
  const r = R.useId(), o = R.useId(), [m, g] = R.useState(String(a.seed));
  R.useEffect(() => g(String(a.seed)), [a.seed]);
  const h = B1(m), p = h === null, v = a.seedMode === "new", y = () => {
    h === null ? g(String(a.seed)) : h !== a.seed && s({ seed: h });
  };
  return /* @__PURE__ */ c.jsxs("div", { className: Hx, children: [
    /* @__PURE__ */ c.jsxs("div", { className: on, children: [
      /* @__PURE__ */ c.jsx("label", { className: sl, htmlFor: r, children: "Seed" }),
      /* @__PURE__ */ c.jsxs("div", { className: rb, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: r,
            className: `${ov} ${Bx}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: m,
            disabled: v,
            "aria-invalid": p,
            "aria-describedby": o,
            onChange: (_) => g(_.target.value),
            onBlur: y,
            onKeyDown: (_) => {
              _.key === "Enter" && y();
            }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: Ve.ghost,
            disabled: v,
            onClick: () => s({ seed: tv() }),
            children: [
              /* @__PURE__ */ c.jsx(ze, { name: "casino" }),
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
          options: jN,
          value: a.seedMode,
          onChange: (_) => s({ seedMode: _ })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx("p", { id: o, className: p && !v ? qx : _v, children: p && !v ? `Use a whole number from 0 to ${_s}.` : EN(a.seedMode, a.seed) })
  ] });
}
var RN = "_1qpxnsx0", MN = "_1qpxnsx1", AN = "_1qpxnsx2", Rg = "_1qpxnsx3", ON = "_1qpxnsx4", CN = "_1qpxnsx5", DN = "_1qpxnsx6", zN = "_1qpxnsx7", UN = "_1qpxnsx8";
const wN = 440, HN = 240;
function BN(a, s) {
  const o = Math.round((s ? HN : wN) * a.width / a.height);
  return { aspectRatio: `${a.width} / ${a.height}`, width: `min(100%, ${o}px)` };
}
function qN(a) {
  return gs.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > Ai ? `Image exceeds the ${Ai / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function LN(a) {
  const s = a.composedPath()[0];
  return s instanceof HTMLElement ? s.isContentEditable || s.tagName === "INPUT" || s.tagName === "TEXTAREA" : !1;
}
function GN(a, s) {
  const r = a.axis === "sides" ? "the sides" : "the top and bottom";
  return s.auto ? `Trims ${a.percent}% from ${r}. The viewfinder shows exactly what is kept.` : `Crops ${a.percent}% from ${r} to fill ${s.aspect}. Choose Match source to keep more of the image.`;
}
function YN(a, s, r) {
  return a ? "Uploading…" : s ? "Drop to use as the first frame" : r ? "Image attached · click to replace" : "Add the first frame";
}
const Av = "nexus.ltx23.studio.source", XN = 480;
function wo(a) {
  if (a === null) return null;
  try {
    const s = globalThis.localStorage?.getItem(Av), r = s ? JSON.parse(s) : null;
    return r?.artifactId === a && typeof r.dataUrl == "string" ? r : null;
  } catch {
    return null;
  }
}
function kN(a) {
  try {
    globalThis.localStorage?.setItem(Av, JSON.stringify(a));
  } catch {
  }
}
async function $N(a) {
  const s = await createImageBitmap(a), r = Math.min(1, XN / Math.max(s.width, s.height)), o = document.createElement("canvas");
  o.width = Math.max(1, Math.round(s.width * r)), o.height = Math.max(1, Math.round(s.height * r)), o.getContext("2d")?.drawImage(s, 0, 0, o.width, o.height);
  const m = { dataUrl: o.toDataURL("image/jpeg", 0.82), width: s.width, height: s.height };
  return s.close(), m;
}
function VN(a, s) {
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
const QN = 5;
function ZN({ artifactId: a, frame: s, onChange: r, onDims: o, children: m }) {
  const g = R.useId(), h = R.useRef(null), [p, v] = R.useState(() => wo(a)), [y, _] = R.useState(!1), [M, N] = R.useState(null), [C, B] = R.useState(!1), [X, Z] = R.useState(null), K = R.useCallback(
    async (P) => {
      const L = qN(P);
      if (L !== null) {
        N(L);
        return;
      }
      _(!0), N(null);
      try {
        const [fe, J] = await Promise.all([$N(P), dt.uploadInputImage(P)]), ae = { ...fe, artifactId: J.artifact_id, fileName: P.name };
        kN(ae), v(ae), r(J.artifact_id, { width: fe.width, height: fe.height });
      } catch (fe) {
        N(fe instanceof Error ? fe.message : String(fe));
      } finally {
        _(!1);
      }
    },
    [r]
  );
  R.useEffect(() => {
    const P = (L) => {
      if (y || LN(L)) return;
      const J = [...L.clipboardData?.items ?? []].find(
        (ae) => ae.kind === "file" && ae.type.startsWith("image/")
      )?.getAsFile();
      J && (L.preventDefault(), K(J));
    };
    return window.addEventListener("paste", P), () => window.removeEventListener("paste", P);
  }, [K, y]);
  const q = (P) => {
    P.preventDefault(), B(!1);
    const L = P.dataTransfer.files?.[0];
    L && K(L);
  }, te = p !== null && p.artifactId === a ? p : null, k = X?.artifactId === a ? X : null, I = a && !te && !k?.failed ? Lg(a) : null, ne = te ?? k?.dims ?? null, V = ne ? N1(s, ne) : null;
  return /* @__PURE__ */ c.jsxs(
    Ns,
    {
      index: "01",
      title: "Source frame",
      aside: /* @__PURE__ */ c.jsx("span", { className: `${Pe} ${RN}`, children: `${s.width}×${s.height}` }),
      children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            ref: h,
            id: g,
            className: Ra,
            type: "file",
            tabIndex: -1,
            accept: gs.join(","),
            onChange: (P) => {
              const L = P.target.files?.[0];
              P.target.value = "", L && K(L);
            }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: `${MN} ${C ? AN : ""}`,
            style: BN(s, te === null && I === null),
            onClick: () => h.current?.click(),
            onDragOver: (P) => {
              P.preventDefault(), B(!0);
            },
            onDragLeave: () => B(!1),
            onDrop: q,
            "aria-busy": y,
            "aria-label": a ? "Replace source image" : "Upload source image",
            children: [
              te ? /* @__PURE__ */ c.jsx("img", { className: Rg, src: te.dataUrl, alt: `Source frame ${te.fileName}` }) : I && a ? /* @__PURE__ */ c.jsx(
                "img",
                {
                  className: Rg,
                  src: I,
                  alt: "Source frame from the loaded render",
                  onLoad: (P) => {
                    const L = { width: P.currentTarget.naturalWidth, height: P.currentTarget.naturalHeight };
                    Z({ artifactId: a, dims: L, failed: !1 }), o?.(L);
                  },
                  onError: () => Z({ artifactId: a, dims: null, failed: !0 })
                }
              ) : /* @__PURE__ */ c.jsxs("span", { className: CN, children: [
                /* @__PURE__ */ c.jsx(ze, { name: a ? "image" : "add_photo_alternate" }),
                /* @__PURE__ */ c.jsx("strong", { children: YN(y, C, a) }),
                /* @__PURE__ */ c.jsx("span", { className: DN, children: "PNG · JPEG · WEBP · drop, paste or click" })
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: ON, "aria-hidden": "true" })
            ]
          }
        ),
        a ? /* @__PURE__ */ c.jsxs("div", { className: zN, children: [
          /* @__PURE__ */ c.jsxs("span", { className: `${Pe} ${UN}`, children: [
            te ? `${te.fileName} · ${te.width}×${te.height}` : a,
            !te && k?.dims ? ` · ${k.dims.width}×${k.dims.height}` : ""
          ] }),
          V ? /* @__PURE__ */ c.jsx(KN, { crop: V }) : null,
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.quiet, onClick: () => r(null, null), children: [
            /* @__PURE__ */ c.jsx(ze, { name: "close" }),
            "Remove"
          ] })
        ] }) : null,
        V?.axis ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: GN(V, s) }) : null,
        m,
        M ? /* @__PURE__ */ c.jsx(mn, { tone: "error", children: M }) : null
      ]
    }
  );
}
function KN({ crop: a }) {
  const s = a.percent > QN;
  return /* @__PURE__ */ c.jsxs("span", { className: os, children: [
    /* @__PURE__ */ c.jsx("span", { className: Ma[s ? "warn" : "ok"], "aria-hidden": "true" }),
    a.axis ? `crops ${a.percent}%` : "fills frame"
  ] });
}
function FN({ readiness: a, joinMode: s, contextFrames: r, viewSwitch: o }) {
  return /* @__PURE__ */ c.jsxs("header", { className: AS, children: [
    /* @__PURE__ */ c.jsxs("div", { className: OS, children: [
      /* @__PURE__ */ c.jsx("span", { className: qn, children: "nexus.video.ltx23 · long image-to-video" }),
      o
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: CS, children: [
      /* @__PURE__ */ c.jsxs("h1", { className: DS, children: [
        "LTX-2.5 Long I2V ",
        /* @__PURE__ */ c.jsx("span", { className: zS, children: "Studio" })
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: US, children: [
        "One source frame, one direction, chained into a single shot: ",
        Ta,
        " s segments, each",
        " ",
        Ig(s, r),
        ", rendered with the recommended LTX-2.5 recipe tuned for smooth long shots."
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(VS, { readiness: a })
  ] });
}
const Ov = "LTX studio", Cv = "nexus.ltx23.studio.notify";
function yo() {
  return typeof Notification > "u" ? null : Notification;
}
function JN() {
  try {
    return globalThis.localStorage?.getItem(Cv) === "1";
  } catch {
    return !1;
  }
}
function Mg(a) {
  try {
    globalThis.localStorage?.setItem(Cv, a ? "1" : "0");
  } catch {
    return;
  }
}
function Ag(a) {
  const s = yo();
  return s ? s.permission === "denied" ? "blocked" : a && s.permission === "granted" ? "on" : "off" : "unsupported";
}
function WN(a) {
  const s = R.useRef(null);
  R.useEffect(() => {
    s.current === null && (s.current = document.title), document.title = a ? Sv(a, Ov) : s.current;
  }, [a]), R.useEffect(
    () => () => {
      s.current !== null && (document.title = s.current);
    },
    []
  );
}
function IN(a, s) {
  WN(a);
  const [r, o] = R.useState(JN), [, m] = R.useState(0), g = R.useRef(null);
  R.useEffect(() => {
    const p = g.current?.id === a?.id ? g.current?.status : void 0;
    if (g.current = a ? { id: a.id, status: a.status } : null, !a || !Sx(p, a.status) || Ag(r) !== "on") return;
    const v = yo();
    v && new v(`${Sv(a, Ov)}`, { body: s, tag: `ltx25-${a.id}` });
  }, [a, r, s]);
  const h = R.useCallback(() => {
    const p = yo();
    if (p) {
      if (r && p.permission === "granted") {
        Mg(!1), o(!1);
        return;
      }
      p.requestPermission().then((v) => {
        const y = v === "granted";
        Mg(y), o(y), m((_) => _ + 1);
      });
    }
  }, [r]);
  return { notify: Ag(r), toggleNotify: h };
}
const PN = "Rendered by the legacy LTX-2.3 path, so it is view only here.", ej = "This run did not record its settings, so the form was left as it was.";
function Dv(a) {
  return a.runtime_profile && !Ro(a.runtime_profile) ? PN : a.request ? null : ej;
}
function tj(a, s, r, o) {
  const [m, g] = R.useState(null), [h, p] = R.useState(null);
  R.useEffect(() => {
    if (!m || !a || a.id !== m) return;
    g(null);
    const y = Dv(a), _ = a.request?.prompt ?? "";
    if (y || !a.request) {
      p({ runId: a.id, prompt: _, previous: null, failure: y });
      return;
    }
    const M = { ...a.request, width: a.request.width ?? a.width, height: a.request.height ?? a.height };
    p({ runId: a.id, prompt: _, previous: { state: s, dims: r }, failure: null }), o(tb(M, s), null);
  }, [m, a, s, r, o]);
  const v = R.useCallback(() => {
    h?.previous && o(h.previous.state, h.previous.dims), p(null);
  }, [h, o]);
  return { notice: h, request: g, undo: v, dismiss: () => p(null) };
}
function lj() {
  const [a, s] = R.useState(() => dS());
  R.useEffect(() => mS(a), [a]);
  const r = R.useCallback((g) => s((h) => cS(h, g)), []), o = R.useCallback(
    (g, h) => s((p) => oS(p, g, h)),
    []
  ), m = R.useCallback((g) => s((h) => fS(h, g)), []);
  return { list: a, record: r, patch: o, forget: m };
}
const nj = 15e3, aj = 96;
function ij() {
  const [a, s] = R.useState(Nx), [r, o] = R.useState(!1), [m, g] = R.useState(!1), [h, p] = R.useState(null), v = R.useRef(!1), [y, _] = R.useState(null), [M, N] = R.useState(0), C = lj(), { data: B, error: X, mutate: Z } = Dl(
    ox(a, M),
    () => dt.getRender(a ?? ""),
    { refreshInterval: rx, revalidateOnFocus: !1, keepPreviousData: !0 }
  ), K = B && B.id === a ? B : void 0, q = K?.segment_count;
  R.useEffect(() => jx(a), [a]), R.useEffect(() => {
    if (h === null) return;
    if (K && !Tt(K.status)) {
      v.current = !1, p(null);
      return;
    }
    const ae = window.setTimeout(() => {
      v.current = !1, p(null);
    }, nj);
    return () => window.clearTimeout(ae);
  }, [K, h]);
  const { record: te, patch: k, list: I } = C;
  R.useEffect(() => {
    K && K.id === a && !I.some((ae) => ae.id === K.id) && te(rS(K));
  }, [K, a, I, te]);
  const ne = R.useCallback(
    async (ae, He) => {
      o(!0), _(null);
      try {
        const Te = await dt.createRender(ae), { thumbSource: Ke, ...D } = He;
        return te({ ...D, prompt: zo(D.prompt), id: Te.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), s(Te.id), Ke && VN(Ke, aj).then((Y) => Y && k(Te.id, { thumb: Y })), !0;
      } catch (Te) {
        return _(`Could not start the render: ${Bn(Te)}`), !1;
      } finally {
        o(!1);
      }
    },
    [te, k]
  ), V = R.useCallback(async () => {
    if (a) {
      g(!0), _(null);
      try {
        await dt.cancel(a), await Z();
      } catch (ae) {
        _(`Cancel failed: ${Bn(ae)}`);
      } finally {
        g(!1);
      }
    }
  }, [a, Z]), P = R.useCallback(
    async (ae) => {
      if (!(!a || v.current)) {
        v.current = !0, p(ae), _(null);
        try {
          await dt.retrySegment(a, ae), N((He) => He + 1);
        } catch (He) {
          const Te = q !== void 0 && Es(ae, q);
          Te && Bn(He).startsWith("409") ? _(dx) : _(`${Te ? "Finish" : `Resume from segment ${ae + 1}`} failed: ${Bn(He)}`), v.current = !1, p(null);
        }
      }
    },
    [a, q]
  ), L = R.useCallback((ae) => {
    v.current = !1, p(null), _(null), s(ae), N((He) => He + 1);
  }, []), fe = R.useCallback(() => {
    s(null), _(null);
  }, []), J = X && !K ? `Could not load render ${a}: ${Bn(X)}` : null;
  return {
    runId: a,
    run: K,
    current: I.find((ae) => ae.id === a) ?? null,
    recent: I,
    submitting: r,
    cancelling: m,
    resumingIndex: h,
    error: y ?? J,
    busy: r || a !== null && (K === void 0 ? !X : !Tt(K.status)),
    submit: ne,
    cancel: V,
    resume: P,
    attach: L,
    forget: C.forget,
    dismiss: fe
  };
}
const uj = 6e4;
function Ho(a) {
  return (a.low + a.high) / 2 * uj;
}
function zv(a, s) {
  return a > 0 ? Ho(s) / a : 0;
}
function sj(a, s) {
  const r = Ss(a.durationSeconds), o = kg(a.aspect, a.tier, s), m = To(a, o), g = a.upscale && mo(o, a.upscaleTarget), h = Qg(r.segmentCount, {
    rife: a.rife,
    upscale: g,
    frame: o,
    outputFps: a.outputFps,
    upscaleTarget: a.upscaleTarget,
    joinMode: a.joinMode
  }), p = [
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
    extendCost: R1(r.segmentCount, o),
    upscaleOn: g,
    segmentMs: zv(r.segmentCount, h.segments),
    finishingMs: Ho(h.finishing),
    summary: p
  };
}
const cj = 2160;
function rj(a, s) {
  const r = s?.frame ?? { width: a.width, height: a.height }, o = s?.output ?? { width: a.width, height: a.height, fps: a.output_fps }, m = o.width !== r.width || o.height !== r.height, g = Qg(a.segment_count, {
    rife: o.fps > fn,
    upscale: m,
    frame: r,
    outputFps: o.fps,
    upscaleTarget: Math.min(o.width, o.height) >= cj ? "2160p" : "1080p",
    joinMode: a.request?.advanced?.join_mode ?? Zg
  });
  return { segmentMs: zv(a.segment_count, g.segments), finishingMs: Ho(g.finishing) };
}
function oj(a, s, r) {
  const o = [];
  return r ? ["Rendering · edits here apply to the next render"] : (a.imageArtifactId || o.push("Add a source frame"), a.prompt.trim() || o.push("Write a prompt"), s === "missing" && o.push("Install the runtime"), s === "installing" && o.push("Runtime is installing"), o);
}
function fj(a, s) {
  return a === "degraded" ? `Runtime reports: ${s || "unhealthy"}. The render may fail.` : a === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function dj(a, s, r, o) {
  const m = yx(a);
  if (s || !a || m.kind !== "resume") return null;
  const g = r === "missing" ? "Install the runtime to resume" : r === "installing" ? "Runtime is installing" : null;
  return { index: m.index, finalize: Es(m.index, a.segment_count), finished: a.completed_segments, pending: o !== null, blocked: g };
}
const mj = 3e4;
function hj(a) {
  const s = wo(a);
  return s ? { width: s.width, height: s.height } : null;
}
function gj({ viewSwitch: a }) {
  const [s, r] = R.useState(() => J1()), [o, m] = R.useState(() => hj(s.imageArtifactId)), g = XS(), h = ij(), p = IN(h.run, h.current?.prompt || "LTX-2.5 render"), v = R.useRef(null), y = Uo(!0, mj);
  R.useEffect(() => W1(s), [s]);
  const _ = R.useCallback((L) => r((fe) => ({ ...fe, ...L })), []), M = R.useCallback((L, fe) => {
    r(L), m(fe);
  }, []), N = tj(h.run, s, o, M), { attach: C } = h, { request: B } = N, X = R.useCallback(
    (L) => {
      C(L.id), L.legacy || B(L.id);
    },
    [C, B]
  ), Z = h.run, K = Z && !Dv(Z) ? () => B(Z.id) : void 0, q = sj(s, o), te = oj(s, g.state, h.busy), k = dj(h.run, h.busy, g.state, h.resumingIndex), I = h.run ? rj(h.run, h.current) : { segmentMs: q.segmentMs, finishingMs: q.finishingMs }, ne = R.useCallback((L) => {
    const fe = v.current;
    fe && (fe.focus({ preventScroll: !0 }), L && fe.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), V = R.useCallback(async () => {
    if (te.length > 0 || h.submitting) return;
    const L = q1(s);
    L !== s.seed && _({ seed: L });
    const { frame: fe, spec: J, plan: ae } = q;
    await h.submit(Z1({ ...s, seed: L }, o), {
      prompt: s.prompt,
      seconds: ae.actualSeconds,
      frame: { width: fe.width, height: fe.height },
      output: { width: J.width, height: J.height, fps: J.fps },
      seed: L,
      thumbSource: wo(s.imageArtifactId)?.dataUrl ?? null
    }) && ne(!1);
  }, [te.length, q, ne, _, o, s, h]), P = R.useCallback(() => {
    !k || k.pending || k.blocked || h.resume(k.index).then(() => ne(!1));
  }, [ne, k, h]);
  return /* @__PURE__ */ c.jsxs("div", { className: sv, children: [
    /* @__PURE__ */ c.jsx(
      FN,
      {
        readiness: g,
        joinMode: s.joinMode,
        contextFrames: s.extendContextFrames,
        viewSwitch: a
      }
    ),
    /* @__PURE__ */ c.jsx(NN, { run: h.run, estimate: I, onView: () => ne(!0) }),
    /* @__PURE__ */ c.jsxs("div", { className: nb, children: [
      /* @__PURE__ */ c.jsxs("div", { className: ab, children: [
        N.notice ? /* @__PURE__ */ c.jsx(gS, { notice: N.notice, onUndo: N.undo, onDismiss: N.dismiss }) : null,
        /* @__PURE__ */ c.jsx(
          ZN,
          {
            artifactId: s.imageArtifactId,
            frame: q.frame,
            onChange: (L, fe) => {
              m(fe), _({ imageArtifactId: L });
            },
            onDims: m,
            children: /* @__PURE__ */ c.jsx(Fb, { frame: q.frame, source: o, onChange: _ })
          }
        ),
        /* @__PURE__ */ c.jsx(
          r_,
          {
            prompt: s.prompt,
            overrides: s.overrides,
            segmentCount: q.plan.segmentCount,
            onPrompt: (L) => _({ prompt: L }),
            onOverrides: (L) => _({ overrides: L }),
            onSubmitShortcut: k ? P : () => void V()
          }
        ),
        /* @__PURE__ */ c.jsxs(
          Kx,
          {
            durationSeconds: s.durationSeconds,
            phases: q.phases,
            now: y,
            onDuration: (L) => _({ durationSeconds: L }),
            children: [
              /* @__PURE__ */ c.jsx(
                $x,
                {
                  joinMode: s.joinMode,
                  segmentCount: q.plan.segmentCount,
                  extendCost: q.extendCost,
                  onChange: (L) => _({ joinMode: L })
                }
              ),
              /* @__PURE__ */ c.jsx(TN, { value: s, onChange: _ })
            ]
          }
        ),
        /* @__PURE__ */ c.jsx(
          RS,
          {
            value: s,
            frame: q.frame,
            segmentCount: q.plan.segmentCount,
            eta: mv(q.eta, q.phases.finishing),
            onChange: _
          }
        ),
        /* @__PURE__ */ c.jsx(qb, { value: s, onChange: _ }),
        /* @__PURE__ */ c.jsx(
          Rx,
          {
            summary: q.summary,
            eta: hv(q.eta, y, q.phases.finishing),
            blockers: te,
            warning: fj(g.state, g.summary?.status_message),
            submitting: h.submitting,
            resume: k,
            onGenerate: () => void V(),
            onResume: P
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: ib, children: [
        /* @__PURE__ */ c.jsx(
          pN,
          {
            studioRun: h,
            plannedSegments: q.plan.segmentCount,
            joinMode: s.joinMode,
            contextFrames: s.extendContextFrames,
            estimate: I,
            signals: p,
            headingRef: v,
            onFocusMonitor: () => ne(!1),
            onReuseSeed: (L) => _({ seed: L, seedMode: "keep" }),
            onLoadSettings: K
          }
        ),
        /* @__PURE__ */ c.jsx(A_, { studioRun: h, onOpen: X })
      ] })
    ] })
  ] });
}
var vj = "ozy5by0", pj = "ozy5by1", yj = "ozy5by2", bj = "ozy5by3", xj = "ozy5by4";
function Sj() {
  try {
    return globalThis.localStorage?.removeItem(Mo), !0;
  } catch {
    return !1;
  }
}
class _j extends R.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(s) {
    return { error: s instanceof Error ? s : new Error(String(s)) };
  }
  componentDidCatch(s, r) {
    console.error("LTX-2.5 studio crashed", s, r.componentStack);
  }
  reset = () => {
    Sj() ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: s, resetFailed: r } = this.state;
    return s ? /* @__PURE__ */ c.jsx("div", { className: sv, children: /* @__PURE__ */ c.jsxs("section", { className: vj, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ c.jsx("span", { className: qn, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ c.jsx("h1", { id: "ltx25-studio-crash-title", className: pj, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ c.jsx("p", { className: yj, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ c.jsx("pre", { className: bj, children: s.message || s.name }),
      r ? /* @__PURE__ */ c.jsx("p", { className: Ft, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ c.jsxs("div", { className: xj, children: [
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.accent, onClick: this.reset, children: [
          /* @__PURE__ */ c.jsx(ze, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ c.jsxs("button", { type: "button", className: Ve.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ c.jsx(ze, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
const Uv = "nexus.ltx23.view";
function Nj() {
  try {
    return globalThis.localStorage?.getItem(Uv) === "legacy" ? "legacy" : "studio";
  } catch {
    return "studio";
  }
}
function jj(a) {
  try {
    globalThis.localStorage?.setItem(Uv, a);
  } catch {
  }
}
function Ej({ view: a, onChange: s }) {
  const r = a === "legacy", o = /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      className: Ve.quiet,
      "aria-pressed": r,
      onClick: () => s(r ? "studio" : "legacy"),
      children: [
        /* @__PURE__ */ c.jsx(ze, { name: r ? "movie" : "history" }),
        r ? "Back to LTX-2.5 studio" : "Legacy LTX-2.3"
      ]
    }
  );
  return r ? /* @__PURE__ */ c.jsxs("nav", { className: LS, "aria-label": "Generator view", children: [
    /* @__PURE__ */ c.jsx("span", { className: qn, children: "legacy ltx-2.3 form" }),
    o
  ] }) : o;
}
const Tj = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function Rj() {
  const [a, s] = R.useState(Nj), r = R.useCallback((m) => {
    jj(m), s(m);
  }, []), o = /* @__PURE__ */ c.jsx(Ej, { view: a, onChange: r });
  return a === "studio" ? /* @__PURE__ */ c.jsx(_j, { onOpenLegacy: () => r("legacy"), children: /* @__PURE__ */ c.jsx(gj, { viewSwitch: o }) }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    o,
    /* @__PURE__ */ c.jsx(Mj, {})
  ] });
}
function Mj() {
  const [a, s] = R.useState(Tj), [r, o] = R.useState(null), [m, g] = R.useState(null), [h, p] = R.useState(!1), [v, y] = R.useState(null), [_, M] = R.useState(null), [N, C] = R.useState(!1), [B, X] = R.useState(!1), [Z, K] = R.useState(
    null
  ), [q, te] = R.useState(null), { data: k } = Dl(
    "ltx:runtime-profiles",
    () => dt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: I, mutate: ne } = Dl(
    v ? `ltx:renders:${v}` : null,
    () => v ? dt.getRender(v) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (J) => J ? J.status === "completed" || J.status === "failed" || J.status === "cancelled" ? 0 : 2e3 : 1e3
    }
  ), V = R.useCallback(async () => {
    p(!0), g(null);
    try {
      const J = await dt.plan(a);
      o(J);
    } catch (J) {
      g(J instanceof Error ? J.message : String(J)), o(null);
    } finally {
      p(!1);
    }
  }, [a]), P = R.useCallback(async () => {
    C(!0), M(null);
    try {
      const J = await dt.createRender(a);
      y(J.id), ne();
    } catch (J) {
      M(J instanceof Error ? J.message : String(J));
    } finally {
      C(!1);
    }
  }, [a, ne]), L = R.useCallback(async () => {
    if (!(!v || B)) {
      X(!0), M(null);
      try {
        await dt.cancel(v), ne();
      } catch (J) {
        M(
          `Cancel failed: ${J instanceof Error ? J.message : String(J)}`
        );
      } finally {
        X(!1);
      }
    }
  }, [v, B, ne]), fe = R.useCallback(
    async (J) => {
      if (!(!v || Z !== null)) {
        K(J), te(null);
        try {
          await dt.retrySegment(v, J), ne();
        } catch (ae) {
          te(
            `Retry of segment ${J + 1} failed: ${ae instanceof Error ? ae.message : String(ae)}`
          );
        } finally {
          K(null);
        }
      }
    },
    [v, Z, ne]
  );
  return /* @__PURE__ */ c.jsxs("div", { className: Zy, children: [
    /* @__PURE__ */ c.jsx("div", { className: f1, children: /* @__PURE__ */ c.jsx(
      Aj,
      {
        draft: a,
        onChange: s,
        profiles: k ?? [],
        onPlan: V,
        onSubmit: P,
        planning: h,
        submitting: N,
        plan: r,
        planError: m,
        submitError: _
      }
    ) }),
    /* @__PURE__ */ c.jsx(
      qj,
      {
        run: I ?? null,
        onCancel: L,
        cancelling: B,
        onRetrySegment: fe,
        retryingSegmentIndex: Z,
        retryError: q
      }
    )
  ] });
}
function Aj({
  draft: a,
  onChange: s,
  profiles: r,
  onPlan: o,
  onSubmit: m,
  planning: g,
  submitting: h,
  plan: p,
  planError: v,
  submitError: y
}) {
  const _ = R.useCallback(
    (N, C) => s({ ...a, [N]: C }),
    [a, s]
  ), M = R.useCallback(
    (N) => {
      N.preventDefault(), !(h || a.prompt.trim().length === 0) && m();
    },
    [h, a.prompt, m]
  );
  return /* @__PURE__ */ c.jsxs("form", { className: Oi, onSubmit: M, noValidate: !0, children: [
    /* @__PURE__ */ c.jsx("h2", { className: ss, children: "LTX 2.3 Video Generator" }),
    /* @__PURE__ */ c.jsx("p", { className: Ky, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ c.jsx("div", { className: xe, children: /* @__PURE__ */ c.jsx(
      y1,
      {
        artifactId: a.input_image_artifact_id,
        onChange: (N) => _("input_image_artifact_id", N)
      }
    ) }),
    /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
      /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-prompt", children: "Prompt" }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          id: "ltx-prompt",
          className: Gg,
          value: a.prompt,
          onChange: (N) => _("prompt", N.target.value),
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
          className: we,
          value: a.negative_prompt ?? "",
          onChange: (N) => _(
            "negative_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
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
          className: we,
          value: a.character_prompt ?? "",
          onChange: (N) => _(
            "character_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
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
          className: we,
          value: a.style_prompt ?? "",
          onChange: (N) => _(
            "style_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: ue, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ c.jsx(Uj, { draft: a, update: _ }),
    /* @__PURE__ */ c.jsxs("div", { className: Ci, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: "ltx-duration",
            className: we,
            type: "number",
            min: 1,
            max: 300,
            value: a.duration_seconds,
            onChange: (N) => {
              const C = Number(N.target.value);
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
            className: we,
            type: "number",
            value: a.seed ?? "",
            onChange: (N) => {
              const C = N.target.value;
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
            className: Ph,
            value: a.runtime_profile,
            onChange: (N) => _(
              "runtime_profile",
              N.target.value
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
            className: Ph,
            value: a.quality_preset,
            onChange: (N) => _("quality_preset", N.target.value),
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
    /* @__PURE__ */ c.jsx(zj, { profiles: r, selected: a.runtime_profile }),
    /* @__PURE__ */ c.jsx(Oj, { selected: a.runtime_profile }),
    /* @__PURE__ */ c.jsx(wj, { draft: a, update: _ }),
    /* @__PURE__ */ c.jsxs("div", { className: vs, children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: Xg,
          onClick: o,
          disabled: g || h || a.prompt.trim().length === 0,
          children: g ? "Planning…" : "Preview plan"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "submit",
          className: Yg,
          disabled: h || a.prompt.trim().length === 0,
          "aria-busy": h,
          children: h ? "Submitting…" : "Generate video"
        }
      )
    ] }),
    v ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", children: v }) : null,
    y ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", children: y }) : null,
    p ? /* @__PURE__ */ c.jsx(Bj, { plan: p }) : null
  ] });
}
function Oj({
  selected: a
}) {
  const s = Dj(a), [r, o] = R.useState(!1), [m, g] = R.useState(null), { data: h, mutate: p } = Dl(
    s ? `profile-install:${s}` : null,
    () => s ? us.status(s) : Promise.resolve(null),
    {
      refreshInterval: (N) => N && N.in_flight ? 2e3 : 0
    }
  ), v = R.useCallback(async () => {
    if (s) {
      o(!0), g(null);
      try {
        await us.start(s), p();
      } catch (N) {
        g(N instanceof Error ? N.message : String(N));
      } finally {
        o(!1);
      }
    }
  }, [s, p]);
  if (!s || !h) return null;
  if (h.installed)
    return /* @__PURE__ */ c.jsxs("div", { className: Di, children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Runtime installed" }),
      " · ",
      h.repo
    ] });
  const y = h.in_flight || r, _ = wv(h.phase), M = y ? _ ?? "Installing…" : "Install runtime & download weights";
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
        className: Yg,
        disabled: y,
        onClick: () => void v(),
        children: M
      }
    ) }),
    /* @__PURE__ */ c.jsx(
      Cj,
      {
        phase: h.phase,
        recentProgress: h.recent_progress
      }
    )
  ] });
}
function wv(a) {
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
function Cj({
  phase: a,
  recentProgress: s
}) {
  if (!a && s.length === 0) return null;
  const r = wv(a);
  return /* @__PURE__ */ c.jsxs("details", { className: ps, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: ys, children: [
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
    s.length === 0 ? /* @__PURE__ */ c.jsx("p", { className: ue, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ c.jsx("pre", { className: v1, children: s.join(`
`) })
  ] });
}
function Dj(a) {
  return a === "auto" ? null : a;
}
function zj({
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
function Uj({
  draft: a,
  update: s
}) {
  const r = a.scenes ?? [], o = R.useRef(0), [m, g] = R.useState(
    () => r.map(() => `scene-${o.current++}`)
  );
  if (m.length !== r.length) {
    const N = m.slice(0, r.length);
    for (; N.length < r.length; )
      N.push(`scene-${o.current++}`);
    g(N);
  }
  const h = R.useCallback(
    (N, C) => {
      s("scenes", N.length > 0 ? N : void 0), g(C);
    },
    [s]
  ), p = R.useCallback(() => {
    const N = r.length > 0 ? a.duration_seconds / (r.length + 1) : a.duration_seconds;
    h(
      [
        ...r,
        { prompt: "", duration_seconds: Math.max(1, Math.round(N)) }
      ],
      [...m, `scene-${o.current++}`]
    );
  }, [r, m, h, a.duration_seconds]), v = R.useCallback(
    (N, C) => {
      const B = r.map((X, Z) => {
        if (Z !== N) return X;
        const K = { ...X };
        return C.prompt !== void 0 && (K.prompt = C.prompt ?? ""), C.duration_seconds !== void 0 && (C.duration_seconds === null ? delete K.duration_seconds : K.duration_seconds = C.duration_seconds), C.seed !== void 0 && (C.seed === null ? delete K.seed : K.seed = C.seed), K;
      });
      h(B, m);
    },
    [r, m, h]
  ), y = R.useCallback(
    (N) => {
      h(
        r.filter((C, B) => B !== N),
        m.filter((C, B) => B !== N)
      );
    },
    [r, m, h]
  ), _ = R.useCallback(
    (N, C) => {
      const B = N + C;
      if (B < 0 || B >= r.length) return;
      const X = r[N], Z = r[B], K = m[N], q = m[B];
      if (X === void 0 || Z === void 0 || K === void 0 || q === void 0)
        return;
      const te = [...r], k = [...m];
      te[N] = Z, te[B] = X, k[N] = q, k[B] = K, h(te, k);
    },
    [r, m, h]
  ), M = r.reduce(
    (N, C) => N + (C.duration_seconds ?? 0),
    0
  );
  return /* @__PURE__ */ c.jsxs("details", { className: ps, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: ys, children: [
      "Scenes — ",
      r.length === 0 ? "none (single prompt)" : `${r.length} scenes`,
      M > 0 ? /* @__PURE__ */ c.jsxs("span", { className: ue, children: [
        " · ",
        M.toFixed(1),
        "s / ",
        a.duration_seconds,
        "s"
      ] }) : null
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: ue, style: { marginTop: 8 }, children: "Split the video into named scenes. Each scene's midpoint determines which prompt the corresponding segments use; scenes run consecutively in order. Leave empty to use the global prompt for the whole video." }),
    r.map((N, C) => {
      const B = m[C] ?? `scene-fallback-${C}`, X = (Z) => {
        if (Z === "") return null;
        const K = Number(Z);
        return Number.isFinite(K) ? K : null;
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
                        onClick: () => y(C),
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
                  className: Gg,
                  value: N.prompt,
                  onChange: (Z) => v(C, { prompt: Z.target.value }),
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
                    className: we,
                    type: "number",
                    min: 1,
                    step: 0.5,
                    value: N.duration_seconds ?? "",
                    onChange: (Z) => {
                      v(C, {
                        duration_seconds: X(Z.target.value)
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
                    className: we,
                    type: "number",
                    value: N.seed ?? "",
                    onChange: (Z) => {
                      v(C, {
                        seed: X(Z.target.value)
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
        className: Xg,
        onClick: p,
        children: "+ Add scene"
      }
    ) })
  ] });
}
function wj({
  draft: a,
  update: s
}) {
  const r = a.advanced ?? {}, o = R.useCallback(
    (m, g) => {
      const h = { ...r };
      g == null ? delete h[m] : h[m] = g, s("advanced", Object.keys(h).length > 0 ? h : void 0);
    },
    [r, s]
  );
  return /* @__PURE__ */ c.jsxs("details", { className: ps, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: ys, children: [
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
            className: we,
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
            className: we,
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
            className: we,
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
            className: we,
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
            className: we,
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
      /* @__PURE__ */ c.jsx(Hj, { advanced: r, setAdvanced: o })
    ] })
  ] });
}
function Hj({
  advanced: a,
  setAdvanced: s
}) {
  const { data: r } = Dl(
    "ltx:models",
    () => dt.listModels(),
    { revalidateOnFocus: !1 }
  ), o = a.component_placement ?? {}, m = o.transformer && o.transformer !== "auto" || o.vae && o.vae !== "auto" || o.text_encoder && o.text_encoder !== "auto", g = (p, v) => {
    const y = { ...o };
    v === "auto" ? delete y[p] : y[p] = v;
    const _ = Object.keys(y).length === 0 || Object.values(y).every((M) => M === "auto" || M === void 0);
    s("component_placement", _ ? void 0 : y);
  }, h = [
    o.transformer && o.transformer !== "auto" ? `T:${o.transformer}` : null,
    o.vae && o.vae !== "auto" ? `V:${o.vae}` : null,
    o.text_encoder && o.text_encoder !== "auto" ? `E:${o.text_encoder}` : null,
    a.quantization && a.quantization !== "none" ? `quant:${a.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ c.jsxs("details", { className: ps, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ c.jsxs("summary", { className: ys, children: [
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
          Pr,
          {
            label: "Transformer",
            value: o.transformer ?? "auto",
            onChange: (p) => g("transformer", p)
          }
        ),
        /* @__PURE__ */ c.jsx(
          Pr,
          {
            label: "VAE",
            value: o.vae ?? "auto",
            onChange: (p) => g("vae", p)
          }
        ),
        /* @__PURE__ */ c.jsx(
          Pr,
          {
            label: "Text encoder",
            value: o.text_encoder ?? "auto",
            onChange: (p) => g("text_encoder", p)
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: xe, children: [
        /* @__PURE__ */ c.jsx("label", { className: Se, htmlFor: "ltx-quantization", children: "Weight quantisation" }),
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: "ltx-quantization",
            className: we,
            value: a.quantization ?? "none",
            onChange: (p) => {
              const v = p.target.value;
              s("quantization", v === "none" ? void 0 : v);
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
            className: we,
            type: "number",
            min: 0,
            max: 1,
            step: 0.01,
            value: a.decode_timestep ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "decode_timestep",
                v === "" ? void 0 : Number(v)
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
            className: we,
            type: "number",
            min: 0,
            max: 0.3,
            step: 5e-3,
            value: a.image_cond_noise_scale ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "image_cond_noise_scale",
                v === "" ? void 0 : Number(v)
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
            className: we,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.guidance_rescale ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "guidance_rescale",
                v === "" ? void 0 : Number(v)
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
            className: we,
            type: "number",
            min: 0,
            max: 0.5,
            step: 5e-3,
            value: a.decode_noise_scale ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "decode_noise_scale",
                v === "" ? void 0 : Number(v)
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
            className: we,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.condition_strength ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "condition_strength",
                v === "" ? void 0 : Number(v)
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
            className: we,
            type: "number",
            min: 1,
            max: 120,
            step: 1,
            value: a.condition_tail_frames ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "condition_tail_frames",
                v === "" ? void 0 : Number(v)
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
            className: we,
            value: a.interpolation ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "interpolation",
                v === "" ? void 0 : v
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
            className: we,
            type: "number",
            min: 0,
            max: 48,
            step: 1,
            value: a.seam_overlap_frames ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "seam_overlap_frames",
                v === "" ? void 0 : Number(v)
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
            className: we,
            type: "number",
            min: 0,
            max: 24,
            step: 1,
            value: a.seam_blend_frames ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "seam_blend_frames",
                v === "" ? void 0 : Number(v)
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
            className: we,
            value: a.seam_color_match === void 0 ? "" : a.seam_color_match ? "on" : "off",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "seam_color_match",
                v === "" ? void 0 : v === "on"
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
            className: we,
            value: a.upscale === void 0 ? "" : a.upscale ? "on" : "off",
            onChange: (p) => {
              const v = p.target.value;
              s("upscale", v === "" ? void 0 : v === "on");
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
            className: we,
            value: a.upscale_mode ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "upscale_mode",
                v === "" ? void 0 : v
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
          /* @__PURE__ */ c.jsx("a", { href: ky, children: "Model Foundry" }),
          " (search",
          " ",
          /* @__PURE__ */ c.jsx("code", { children: "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF" }),
          "), then reload."
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsxs(
            "select",
            {
              id: "ltx-model-id",
              className: we,
              value: a.model_id ?? "",
              onChange: (p) => {
                const v = p.target.value;
                s("model_id", v === "" ? void 0 : v);
              },
              children: [
                /* @__PURE__ */ c.jsx("option", { value: "", children: "Default (profile quant)" }),
                (r ?? []).map((p) => /* @__PURE__ */ c.jsxs("option", { value: p.basename, children: [
                  p.basename,
                  " — ",
                  p.label
                ] }, p.basename))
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
            className: we,
            value: a.vae_tiling ?? "",
            onChange: (p) => {
              const v = p.target.value;
              s(
                "vae_tiling",
                v === "" ? void 0 : v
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
function Pr({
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
function Bj({ plan: a }) {
  const s = a.vram_risk === "safe" ? Jy : a.vram_risk === "moderate" ? Wy : a.vram_risk === "risky" ? Iy : Py;
  return /* @__PURE__ */ c.jsxs("div", { className: Oi, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ c.jsx("h3", { className: ss, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Mode" }),
      /* @__PURE__ */ c.jsx("span", { className: wn, children: a.mode })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Segments" }),
      /* @__PURE__ */ c.jsx("span", { className: wn, children: a.segment_count })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "Resolution" }),
      /* @__PURE__ */ c.jsxs("span", { className: wn, children: [
        a.width,
        "×",
        a.height
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "FPS" }),
      /* @__PURE__ */ c.jsxs("span", { className: wn, children: [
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
      /* @__PURE__ */ c.jsxs("span", { className: wn, children: [
        a.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: sn, children: [
      /* @__PURE__ */ c.jsx("span", { className: cn, children: "VRAM budget" }),
      /* @__PURE__ */ c.jsxs("span", { className: wn, children: [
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
      /* @__PURE__ */ c.jsx("span", { className: wn, children: a.runtime_profile })
    ] }),
    a.warnings.length > 0 ? /* @__PURE__ */ c.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: a.warnings.map((r) => /* @__PURE__ */ c.jsxs("div", { className: Di, children: [
      /* @__PURE__ */ c.jsx("strong", { children: r.code }),
      ": ",
      r.message
    ] }, r.code)) }) : null
  ] });
}
function qj({
  run: a,
  onCancel: s,
  cancelling: r,
  onRetrySegment: o,
  retryingSegmentIndex: m,
  retryError: g
}) {
  if (!a)
    return /* @__PURE__ */ c.jsxs("section", { className: Oi, children: [
      /* @__PURE__ */ c.jsx("h2", { className: ss, children: "Output" }),
      /* @__PURE__ */ c.jsx("p", { className: o1, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const h = a.status === "completed" || a.status === "failed" || a.status === "cancelled", p = a.status !== "completed" && a.status !== "cancelled";
  return /* @__PURE__ */ c.jsxs("section", { className: Oi, children: [
    /* @__PURE__ */ c.jsxs("h2", { className: ss, children: [
      "Render ",
      Qj(a.id)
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
    /* @__PURE__ */ c.jsx(Lj, { run: a }),
    a.error_code ? /* @__PURE__ */ c.jsxs("div", { className: zi, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ c.jsx("strong", { children: a.error_code }),
      ":",
      " ",
      a.error_message ?? "unknown error"
    ] }) : null,
    g ? /* @__PURE__ */ c.jsx("div", { className: zi, role: "alert", "aria-live": "polite", children: g }) : null,
    /* @__PURE__ */ c.jsx(
      Gj,
      {
        segments: a.segments,
        onRetry: p ? o : null,
        retryingSegmentIndex: m
      }
    ),
    a.status === "completed" && a.final_artifact_id ? /* @__PURE__ */ c.jsx(Vj, { artifactId: a.final_artifact_id }) : null,
    h ? null : /* @__PURE__ */ c.jsx("div", { className: vs, children: /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: Fy,
        onClick: s,
        disabled: r,
        "aria-busy": r,
        children: r ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function Lj({ run: a }) {
  const s = Yj(a), r = kj(a);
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
    /* @__PURE__ */ c.jsx("div", { className: i1, children: /* @__PURE__ */ c.jsx(
      "div",
      {
        className: u1,
        style: { width: `${Math.max(2, a.progress_percent)}%` }
      }
    ) })
  ] });
}
function Gj({
  segments: a,
  onRetry: s,
  retryingSegmentIndex: r
}) {
  return /* @__PURE__ */ c.jsx("div", { className: e1, children: a.map((o) => {
    const m = r === o.index, g = s !== null && o.status === "failed";
    return /* @__PURE__ */ c.jsxs("div", { className: t1, children: [
      /* @__PURE__ */ c.jsx("span", { className: $j(o.status) }),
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
function Yj(a) {
  if (a.status === "completed" || a.status === "failed" || a.status === "cancelled" || a.segment_count <= 0)
    return null;
  const s = a.segments.filter(
    (h) => h.status === "completed" && h.started_at && h.completed_at
  );
  if (s.length === 0)
    return null;
  const r = s.reduce((h, p) => {
    const v = Date.parse(p.started_at), y = Date.parse(p.completed_at);
    return !Number.isFinite(v) || !Number.isFinite(y) || y <= v ? h : h + (y - v);
  }, 0);
  if (r === 0)
    return null;
  const o = r / s.length, m = a.segment_count - a.completed_segments;
  if (m <= 0)
    return null;
  const g = m * o;
  return `~${Xj(g)} remaining`;
}
function Xj(a) {
  const s = Math.round(a / 1e3);
  if (s < 60)
    return `${s}s`;
  const r = Math.floor(s / 60), o = s % 60;
  if (r < 60)
    return o === 0 ? `${r}m` : `${r}m ${o}s`;
  const m = Math.floor(r / 60), g = r % 60;
  return `${m}h ${g}m`;
}
function kj(a) {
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
function $j(a) {
  switch (a) {
    case "queued":
      return eg;
    case "rendering":
      return l1;
    case "completed":
      return n1;
    case "failed":
      return a1;
    default:
      return eg;
  }
}
function Vj({ artifactId: a }) {
  const s = qg(a);
  return /* @__PURE__ */ c.jsxs("div", { className: s1, children: [
    /* @__PURE__ */ c.jsx("video", { className: c1, src: s, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ c.jsx(
      "a",
      {
        className: r1,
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
function Qj(a) {
  return a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}
const ds = "ltx23-video-app", Zj = new URL("./ltx23-video.css", import.meta.url).href;
class Hv extends HTMLElement {
  root = null;
  shadow = null;
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = ry.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(s) {
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = Zj, s.appendChild(r);
  }
  paint() {
    this.root && this.root.render(
      /* @__PURE__ */ c.jsx(R.StrictMode, { children: /* @__PURE__ */ c.jsx(Rj, {}) })
    );
  }
}
customElements.get(ds) || customElements.define(ds, Hv);
function Kj() {
  customElements.get(ds) || customElements.define(ds, Hv);
}
export {
  Kj as register
};
//# sourceMappingURL=ltx23-video.js.map
