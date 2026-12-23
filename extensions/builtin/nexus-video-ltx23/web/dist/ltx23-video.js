function O1(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var ad = { exports: {} }, mi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cg;
function D1() {
  if (Cg) return mi;
  Cg = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function i(u, d, f) {
    var m = null;
    if (f !== void 0 && (m = "" + f), d.key !== void 0 && (m = "" + d.key), "key" in d) {
      f = {};
      for (var p in d)
        p !== "key" && (f[p] = d[p]);
    } else f = d;
    return d = f.ref, {
      $$typeof: n,
      type: u,
      key: m,
      ref: d !== void 0 ? d : null,
      props: f
    };
  }
  return mi.Fragment = l, mi.jsx = i, mi.jsxs = i, mi;
}
var Mg;
function k1() {
  return Mg || (Mg = 1, ad.exports = D1()), ad.exports;
}
var r = k1(), ld = { exports: {} }, Se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ag;
function z1() {
  if (Ag) return Se;
  Ag = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), m = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), S = Symbol.iterator;
  function j(N) {
    return N === null || typeof N != "object" ? null : (N = S && N[S] || N["@@iterator"], typeof N == "function" ? N : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, $ = {};
  function G(N, L, ae) {
    this.props = N, this.context = L, this.refs = $, this.updater = ae || T;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(N, L) {
    if (typeof N != "object" && typeof N != "function" && N != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, N, L, "setState");
  }, G.prototype.forceUpdate = function(N) {
    this.updater.enqueueForceUpdate(this, N, "forceUpdate");
  };
  function V() {
  }
  V.prototype = G.prototype;
  function K(N, L, ae) {
    this.props = N, this.context = L, this.refs = $, this.updater = ae || T;
  }
  var M = K.prototype = new V();
  M.constructor = K, C(M, G.prototype), M.isPureReactComponent = !0;
  var A = Array.isArray;
  function P() {
  }
  var ee = { H: null, A: null, T: null, S: null }, q = Object.prototype.hasOwnProperty;
  function te(N, L, ae) {
    var W = ae.ref;
    return {
      $$typeof: n,
      type: N,
      key: L,
      ref: W !== void 0 ? W : null,
      props: ae
    };
  }
  function se(N, L) {
    return te(N.type, L, N.props);
  }
  function I(N) {
    return typeof N == "object" && N !== null && N.$$typeof === n;
  }
  function O(N) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + N.replace(/[=:]/g, function(ae) {
      return L[ae];
    });
  }
  var Q = /\/+/g;
  function J(N, L) {
    return typeof N == "object" && N !== null && N.key != null ? O("" + N.key) : L.toString(36);
  }
  function ue(N) {
    switch (N.status) {
      case "fulfilled":
        return N.value;
      case "rejected":
        throw N.reason;
      default:
        switch (typeof N.status == "string" ? N.then(P, P) : (N.status = "pending", N.then(
          function(L) {
            N.status === "pending" && (N.status = "fulfilled", N.value = L);
          },
          function(L) {
            N.status === "pending" && (N.status = "rejected", N.reason = L);
          }
        )), N.status) {
          case "fulfilled":
            return N.value;
          case "rejected":
            throw N.reason;
        }
    }
    throw N;
  }
  function R(N, L, ae, W, ce) {
    var le = typeof N;
    (le === "undefined" || le === "boolean") && (N = null);
    var de = !1;
    if (N === null) de = !0;
    else
      switch (le) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (N.$$typeof) {
            case n:
            case l:
              de = !0;
              break;
            case _:
              return de = N._init, R(
                de(N._payload),
                L,
                ae,
                W,
                ce
              );
          }
      }
    if (de)
      return ce = ce(N), de = W === "" ? "." + J(N, 0) : W, A(ce) ? (ae = "", de != null && (ae = de.replace(Q, "$&/") + "/"), R(ce, L, ae, "", function(Ae) {
        return Ae;
      })) : ce != null && (I(ce) && (ce = se(
        ce,
        ae + (ce.key == null || N && N.key === ce.key ? "" : ("" + ce.key).replace(
          Q,
          "$&/"
        ) + "/") + de
      )), L.push(ce)), 1;
    de = 0;
    var re = W === "" ? "." : W + ":";
    if (A(N))
      for (var be = 0; be < N.length; be++)
        W = N[be], le = re + J(W, be), de += R(
          W,
          L,
          ae,
          le,
          ce
        );
    else if (be = j(N), typeof be == "function")
      for (N = be.call(N), be = 0; !(W = N.next()).done; )
        W = W.value, le = re + J(W, be++), de += R(
          W,
          L,
          ae,
          le,
          ce
        );
    else if (le === "object") {
      if (typeof N.then == "function")
        return R(
          ue(N),
          L,
          ae,
          W,
          ce
        );
      throw L = String(N), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function Y(N, L, ae) {
    if (N == null) return N;
    var W = [], ce = 0;
    return R(N, W, "", "", function(le) {
      return L.call(ae, le, ce++);
    }), W;
  }
  function ie(N) {
    if (N._status === -1) {
      var L = N._result;
      L = L(), L.then(
        function(ae) {
          (N._status === 0 || N._status === -1) && (N._status = 1, N._result = ae);
        },
        function(ae) {
          (N._status === 0 || N._status === -1) && (N._status = 2, N._result = ae);
        }
      ), N._status === -1 && (N._status = 0, N._result = L);
    }
    if (N._status === 1) return N._result.default;
    throw N._result;
  }
  var ye = typeof reportError == "function" ? reportError : function(N) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N),
        error: N
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", N);
      return;
    }
    console.error(N);
  }, ne = {
    map: Y,
    forEach: function(N, L, ae) {
      Y(
        N,
        function() {
          L.apply(this, arguments);
        },
        ae
      );
    },
    count: function(N) {
      var L = 0;
      return Y(N, function() {
        L++;
      }), L;
    },
    toArray: function(N) {
      return Y(N, function(L) {
        return L;
      }) || [];
    },
    only: function(N) {
      if (!I(N))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return N;
    }
  };
  return Se.Activity = b, Se.Children = ne, Se.Component = G, Se.Fragment = i, Se.Profiler = d, Se.PureComponent = K, Se.StrictMode = u, Se.Suspense = g, Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee, Se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(N) {
      return ee.H.useMemoCache(N);
    }
  }, Se.cache = function(N) {
    return function() {
      return N.apply(null, arguments);
    };
  }, Se.cacheSignal = function() {
    return null;
  }, Se.cloneElement = function(N, L, ae) {
    if (N == null)
      throw Error(
        "The argument must be a React element, but you passed " + N + "."
      );
    var W = C({}, N.props), ce = N.key;
    if (L != null)
      for (le in L.key !== void 0 && (ce = "" + L.key), L)
        !q.call(L, le) || le === "key" || le === "__self" || le === "__source" || le === "ref" && L.ref === void 0 || (W[le] = L[le]);
    var le = arguments.length - 2;
    if (le === 1) W.children = ae;
    else if (1 < le) {
      for (var de = Array(le), re = 0; re < le; re++)
        de[re] = arguments[re + 2];
      W.children = de;
    }
    return te(N.type, ce, W);
  }, Se.createContext = function(N) {
    return N = {
      $$typeof: m,
      _currentValue: N,
      _currentValue2: N,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, N.Provider = N, N.Consumer = {
      $$typeof: f,
      _context: N
    }, N;
  }, Se.createElement = function(N, L, ae) {
    var W, ce = {}, le = null;
    if (L != null)
      for (W in L.key !== void 0 && (le = "" + L.key), L)
        q.call(L, W) && W !== "key" && W !== "__self" && W !== "__source" && (ce[W] = L[W]);
    var de = arguments.length - 2;
    if (de === 1) ce.children = ae;
    else if (1 < de) {
      for (var re = Array(de), be = 0; be < de; be++)
        re[be] = arguments[be + 2];
      ce.children = re;
    }
    if (N && N.defaultProps)
      for (W in de = N.defaultProps, de)
        ce[W] === void 0 && (ce[W] = de[W]);
    return te(N, le, ce);
  }, Se.createRef = function() {
    return { current: null };
  }, Se.forwardRef = function(N) {
    return { $$typeof: p, render: N };
  }, Se.isValidElement = I, Se.lazy = function(N) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: N },
      _init: ie
    };
  }, Se.memo = function(N, L) {
    return {
      $$typeof: v,
      type: N,
      compare: L === void 0 ? null : L
    };
  }, Se.startTransition = function(N) {
    var L = ee.T, ae = {};
    ee.T = ae;
    try {
      var W = N(), ce = ee.S;
      ce !== null && ce(ae, W), typeof W == "object" && W !== null && typeof W.then == "function" && W.then(P, ye);
    } catch (le) {
      ye(le);
    } finally {
      L !== null && ae.types !== null && (L.types = ae.types), ee.T = L;
    }
  }, Se.unstable_useCacheRefresh = function() {
    return ee.H.useCacheRefresh();
  }, Se.use = function(N) {
    return ee.H.use(N);
  }, Se.useActionState = function(N, L, ae) {
    return ee.H.useActionState(N, L, ae);
  }, Se.useCallback = function(N, L) {
    return ee.H.useCallback(N, L);
  }, Se.useContext = function(N) {
    return ee.H.useContext(N);
  }, Se.useDebugValue = function() {
  }, Se.useDeferredValue = function(N, L) {
    return ee.H.useDeferredValue(N, L);
  }, Se.useEffect = function(N, L) {
    return ee.H.useEffect(N, L);
  }, Se.useEffectEvent = function(N) {
    return ee.H.useEffectEvent(N);
  }, Se.useId = function() {
    return ee.H.useId();
  }, Se.useImperativeHandle = function(N, L, ae) {
    return ee.H.useImperativeHandle(N, L, ae);
  }, Se.useInsertionEffect = function(N, L) {
    return ee.H.useInsertionEffect(N, L);
  }, Se.useLayoutEffect = function(N, L) {
    return ee.H.useLayoutEffect(N, L);
  }, Se.useMemo = function(N, L) {
    return ee.H.useMemo(N, L);
  }, Se.useOptimistic = function(N, L) {
    return ee.H.useOptimistic(N, L);
  }, Se.useReducer = function(N, L, ae) {
    return ee.H.useReducer(N, L, ae);
  }, Se.useRef = function(N) {
    return ee.H.useRef(N);
  }, Se.useState = function(N) {
    return ee.H.useState(N);
  }, Se.useSyncExternalStore = function(N, L, ae) {
    return ee.H.useSyncExternalStore(
      N,
      L,
      ae
    );
  }, Se.useTransition = function() {
    return ee.H.useTransition();
  }, Se.version = "19.2.6", Se;
}
var Og;
function Nu() {
  return Og || (Og = 1, ld.exports = z1()), ld.exports;
}
var x = Nu();
const rf = /* @__PURE__ */ O1(x);
var sd = { exports: {} }, hi = {}, id = { exports: {} }, rd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dg;
function U1() {
  return Dg || (Dg = 1, (function(n) {
    function l(R, Y) {
      var ie = R.length;
      R.push(Y);
      e: for (; 0 < ie; ) {
        var ye = ie - 1 >>> 1, ne = R[ye];
        if (0 < d(ne, Y))
          R[ye] = Y, R[ie] = ne, ie = ye;
        else break e;
      }
    }
    function i(R) {
      return R.length === 0 ? null : R[0];
    }
    function u(R) {
      if (R.length === 0) return null;
      var Y = R[0], ie = R.pop();
      if (ie !== Y) {
        R[0] = ie;
        e: for (var ye = 0, ne = R.length, N = ne >>> 1; ye < N; ) {
          var L = 2 * (ye + 1) - 1, ae = R[L], W = L + 1, ce = R[W];
          if (0 > d(ae, ie))
            W < ne && 0 > d(ce, ae) ? (R[ye] = ce, R[W] = ie, ye = W) : (R[ye] = ae, R[L] = ie, ye = L);
          else if (W < ne && 0 > d(ce, ie))
            R[ye] = ce, R[W] = ie, ye = W;
          else break e;
        }
      }
      return Y;
    }
    function d(R, Y) {
      var ie = R.sortIndex - Y.sortIndex;
      return ie !== 0 ? ie : R.id - Y.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var m = Date, p = m.now();
      n.unstable_now = function() {
        return m.now() - p;
      };
    }
    var g = [], v = [], _ = 1, b = null, S = 3, j = !1, T = !1, C = !1, $ = !1, G = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, K = typeof setImmediate < "u" ? setImmediate : null;
    function M(R) {
      for (var Y = i(v); Y !== null; ) {
        if (Y.callback === null) u(v);
        else if (Y.startTime <= R)
          u(v), Y.sortIndex = Y.expirationTime, l(g, Y);
        else break;
        Y = i(v);
      }
    }
    function A(R) {
      if (C = !1, M(R), !T)
        if (i(g) !== null)
          T = !0, P || (P = !0, O());
        else {
          var Y = i(v);
          Y !== null && ue(A, Y.startTime - R);
        }
    }
    var P = !1, ee = -1, q = 5, te = -1;
    function se() {
      return $ ? !0 : !(n.unstable_now() - te < q);
    }
    function I() {
      if ($ = !1, P) {
        var R = n.unstable_now();
        te = R;
        var Y = !0;
        try {
          e: {
            T = !1, C && (C = !1, V(ee), ee = -1), j = !0;
            var ie = S;
            try {
              t: {
                for (M(R), b = i(g); b !== null && !(b.expirationTime > R && se()); ) {
                  var ye = b.callback;
                  if (typeof ye == "function") {
                    b.callback = null, S = b.priorityLevel;
                    var ne = ye(
                      b.expirationTime <= R
                    );
                    if (R = n.unstable_now(), typeof ne == "function") {
                      b.callback = ne, M(R), Y = !0;
                      break t;
                    }
                    b === i(g) && u(g), M(R);
                  } else u(g);
                  b = i(g);
                }
                if (b !== null) Y = !0;
                else {
                  var N = i(v);
                  N !== null && ue(
                    A,
                    N.startTime - R
                  ), Y = !1;
                }
              }
              break e;
            } finally {
              b = null, S = ie, j = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? O() : P = !1;
        }
      }
    }
    var O;
    if (typeof K == "function")
      O = function() {
        K(I);
      };
    else if (typeof MessageChannel < "u") {
      var Q = new MessageChannel(), J = Q.port2;
      Q.port1.onmessage = I, O = function() {
        J.postMessage(null);
      };
    } else
      O = function() {
        G(I, 0);
      };
    function ue(R, Y) {
      ee = G(function() {
        R(n.unstable_now());
      }, Y);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, n.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < R ? Math.floor(1e3 / R) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(R) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = S;
      }
      var ie = S;
      S = Y;
      try {
        return R();
      } finally {
        S = ie;
      }
    }, n.unstable_requestPaint = function() {
      $ = !0;
    }, n.unstable_runWithPriority = function(R, Y) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var ie = S;
      S = R;
      try {
        return Y();
      } finally {
        S = ie;
      }
    }, n.unstable_scheduleCallback = function(R, Y, ie) {
      var ye = n.unstable_now();
      switch (typeof ie == "object" && ie !== null ? (ie = ie.delay, ie = typeof ie == "number" && 0 < ie ? ye + ie : ye) : ie = ye, R) {
        case 1:
          var ne = -1;
          break;
        case 2:
          ne = 250;
          break;
        case 5:
          ne = 1073741823;
          break;
        case 4:
          ne = 1e4;
          break;
        default:
          ne = 5e3;
      }
      return ne = ie + ne, R = {
        id: _++,
        callback: Y,
        priorityLevel: R,
        startTime: ie,
        expirationTime: ne,
        sortIndex: -1
      }, ie > ye ? (R.sortIndex = ie, l(v, R), i(g) === null && R === i(v) && (C ? (V(ee), ee = -1) : C = !0, ue(A, ie - ye))) : (R.sortIndex = ne, l(g, R), T || j || (T = !0, P || (P = !0, O()))), R;
    }, n.unstable_shouldYield = se, n.unstable_wrapCallback = function(R) {
      var Y = S;
      return function() {
        var ie = S;
        S = Y;
        try {
          return R.apply(this, arguments);
        } finally {
          S = ie;
        }
      };
    };
  })(rd)), rd;
}
var kg;
function L1() {
  return kg || (kg = 1, id.exports = U1()), id.exports;
}
var ud = { exports: {} }, qt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zg;
function B1() {
  if (zg) return qt;
  zg = 1;
  var n = Nu();
  function l(g) {
    var v = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        v += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + g + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var u = {
    d: {
      f: i,
      r: function() {
        throw Error(l(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function f(g, v, _) {
    var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: b == null ? null : "" + b,
      children: g,
      containerInfo: v,
      implementation: _
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(g, v) {
    if (g === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, qt.createPortal = function(g, v) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(l(299));
    return f(g, v, null, _);
  }, qt.flushSync = function(g) {
    var v = m.T, _ = u.p;
    try {
      if (m.T = null, u.p = 2, g) return g();
    } finally {
      m.T = v, u.p = _, u.d.f();
    }
  }, qt.preconnect = function(g, v) {
    typeof g == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(g, v));
  }, qt.prefetchDNS = function(g) {
    typeof g == "string" && u.d.D(g);
  }, qt.preinit = function(g, v) {
    if (typeof g == "string" && v && typeof v.as == "string") {
      var _ = v.as, b = p(_, v.crossOrigin), S = typeof v.integrity == "string" ? v.integrity : void 0, j = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      _ === "style" ? u.d.S(
        g,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: b,
          integrity: S,
          fetchPriority: j
        }
      ) : _ === "script" && u.d.X(g, {
        crossOrigin: b,
        integrity: S,
        fetchPriority: j,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, qt.preinitModule = function(g, v) {
    if (typeof g == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var _ = p(
            v.as,
            v.crossOrigin
          );
          u.d.M(g, {
            crossOrigin: _,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && u.d.M(g);
  }, qt.preload = function(g, v) {
    if (typeof g == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var _ = v.as, b = p(_, v.crossOrigin);
      u.d.L(g, _, {
        crossOrigin: b,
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
  }, qt.preloadModule = function(g, v) {
    if (typeof g == "string")
      if (v) {
        var _ = p(v.as, v.crossOrigin);
        u.d.m(g, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: _,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else u.d.m(g);
  }, qt.requestFormReset = function(g) {
    u.d.r(g);
  }, qt.unstable_batchedUpdates = function(g, v) {
    return g(v);
  }, qt.useFormState = function(g, v, _) {
    return m.H.useFormState(g, v, _);
  }, qt.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, qt.version = "19.2.6", qt;
}
var Ug;
function q1() {
  if (Ug) return ud.exports;
  Ug = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), ud.exports = B1(), ud.exports;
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
var Lg;
function H1() {
  if (Lg) return hi;
  Lg = 1;
  var n = L1(), l = Nu(), i = q1();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function m(e) {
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
  function g(e) {
    if (f(e) !== e)
      throw Error(u(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var a = e, s = t; ; ) {
      var c = a.return;
      if (c === null) break;
      var o = c.alternate;
      if (o === null) {
        if (s = c.return, s !== null) {
          a = s;
          continue;
        }
        break;
      }
      if (c.child === o.child) {
        for (o = c.child; o; ) {
          if (o === a) return g(c), e;
          if (o === s) return g(c), t;
          o = o.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== s.return) a = c, s = o;
      else {
        for (var h = !1, y = c.child; y; ) {
          if (y === a) {
            h = !0, a = c, s = o;
            break;
          }
          if (y === s) {
            h = !0, s = c, a = o;
            break;
          }
          y = y.sibling;
        }
        if (!h) {
          for (y = o.child; y; ) {
            if (y === a) {
              h = !0, a = o, s = c;
              break;
            }
            if (y === s) {
              h = !0, s = o, a = c;
              break;
            }
            y = y.sibling;
          }
          if (!h) throw Error(u(189));
        }
      }
      if (a.alternate !== s) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : t;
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
  var b = Object.assign, S = Symbol.for("react.element"), j = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), G = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), K = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), ee = Symbol.for("react.memo"), q = Symbol.for("react.lazy"), te = Symbol.for("react.activity"), se = Symbol.for("react.memo_cache_sentinel"), I = Symbol.iterator;
  function O(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Q = Symbol.for("react.client.reference");
  function J(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Q ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case G:
        return "Profiler";
      case $:
        return "StrictMode";
      case A:
        return "Suspense";
      case P:
        return "SuspenseList";
      case te:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case T:
          return "Portal";
        case K:
          return e.displayName || "Context";
        case V:
          return (e._context.displayName || "Context") + ".Consumer";
        case M:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ee:
          return t = e.displayName || null, t !== null ? t : J(e.type) || "Memo";
        case q:
          t = e._payload, e = e._init;
          try {
            return J(e(t));
          } catch {
          }
      }
    return null;
  }
  var ue = Array.isArray, R = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ye = [], ne = -1;
  function N(e) {
    return { current: e };
  }
  function L(e) {
    0 > ne || (e.current = ye[ne], ye[ne] = null, ne--);
  }
  function ae(e, t) {
    ne++, ye[ne] = e.current, e.current = t;
  }
  var W = N(null), ce = N(null), le = N(null), de = N(null);
  function re(e, t) {
    switch (ae(le, t), ae(ce, e), ae(W, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Wp(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Wp(t), e = Pp(t, e);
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
    L(W), ae(W, e);
  }
  function be() {
    L(W), L(ce), L(le);
  }
  function Ae(e) {
    e.memoizedState !== null && ae(de, e);
    var t = W.current, a = Pp(t, e.type);
    t !== a && (ae(ce, e), ae(W, a));
  }
  function At(e) {
    ce.current === e && (L(W), L(ce)), de.current === e && (L(de), ci._currentValue = ie);
  }
  var kn, wl;
  function Ot(e) {
    if (kn === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        kn = t && t[1] || "", wl = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + kn + e + wl;
  }
  var Xn = !1;
  function ya(e, t) {
    if (!e || Xn) return "";
    Xn = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var s = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Z = function() {
                throw Error();
              };
              if (Object.defineProperty(Z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Z, []);
                } catch (H) {
                  var U = H;
                }
                Reflect.construct(e, [], Z);
              } else {
                try {
                  Z.call();
                } catch (H) {
                  U = H;
                }
                e.call(Z.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (H) {
                U = H;
              }
              (Z = e()) && typeof Z.catch == "function" && Z.catch(function() {
              });
            }
          } catch (H) {
            if (H && U && typeof H.stack == "string")
              return [H.stack, U.stack];
          }
          return [null, null];
        }
      };
      s.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var c = Object.getOwnPropertyDescriptor(
        s.DetermineComponentFrameRoot,
        "name"
      );
      c && c.configurable && Object.defineProperty(
        s.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = s.DetermineComponentFrameRoot(), h = o[0], y = o[1];
      if (h && y) {
        var E = h.split(`
`), z = y.split(`
`);
        for (c = s = 0; s < E.length && !E[s].includes("DetermineComponentFrameRoot"); )
          s++;
        for (; c < z.length && !z[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (s === E.length || c === z.length)
          for (s = E.length - 1, c = z.length - 1; 1 <= s && 0 <= c && E[s] !== z[c]; )
            c--;
        for (; 1 <= s && 0 <= c; s--, c--)
          if (E[s] !== z[c]) {
            if (s !== 1 || c !== 1)
              do
                if (s--, c--, 0 > c || E[s] !== z[c]) {
                  var X = `
` + E[s].replace(" at new ", " at ");
                  return e.displayName && X.includes("<anonymous>") && (X = X.replace("<anonymous>", e.displayName)), X;
                }
              while (1 <= s && 0 <= c);
            break;
          }
      }
    } finally {
      Xn = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Ot(a) : "";
  }
  function Be(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ot(e.type);
      case 16:
        return Ot("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ot("Suspense Fallback") : Ot("Suspense");
      case 19:
        return Ot("SuspenseList");
      case 0:
      case 15:
        return ya(e.type, !1);
      case 11:
        return ya(e.type.render, !1);
      case 1:
        return ya(e.type, !0);
      case 31:
        return Ot("Activity");
      default:
        return "";
    }
  }
  function Ie(e) {
    try {
      var t = "", a = null;
      do
        t += Be(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (s) {
      return `
Error generating stack: ` + s.message + `
` + s.stack;
    }
  }
  var Ve = Object.prototype.hasOwnProperty, Xe = n.unstable_scheduleCallback, Dt = n.unstable_cancelCallback, bt = n.unstable_shouldYield, tt = n.unstable_requestPaint, He = n.unstable_now, zn = n.unstable_getCurrentPriorityLevel, Tn = n.unstable_ImmediatePriority, Kn = n.unstable_UserBlockingPriority, Fn = n.unstable_NormalPriority, Nt = n.unstable_LowPriority, B = n.unstable_IdlePriority, fe = n.log, Je = n.unstable_setDisableYieldValue, et = null, jt = null;
  function xa(e) {
    if (typeof fe == "function" && Je(e), jt && typeof jt.setStrictMode == "function")
      try {
        jt.setStrictMode(et, e);
      } catch {
      }
  }
  var tn = Math.clz32 ? Math.clz32 : yx, gx = Math.log, vx = Math.LN2;
  function yx(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gx(e) / vx | 0) | 0;
  }
  var Vi = 256, Xi = 262144, Ki = 4194304;
  function nl(e) {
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
  function Fi(e, t, a) {
    var s = e.pendingLanes;
    if (s === 0) return 0;
    var c = 0, o = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var y = s & 134217727;
    return y !== 0 ? (s = y & ~o, s !== 0 ? c = nl(s) : (h &= y, h !== 0 ? c = nl(h) : a || (a = y & ~e, a !== 0 && (c = nl(a))))) : (y = s & ~o, y !== 0 ? c = nl(y) : h !== 0 ? c = nl(h) : a || (a = s & ~e, a !== 0 && (c = nl(a)))), c === 0 ? 0 : t !== 0 && t !== c && (t & o) === 0 && (o = c & -c, a = t & -t, o >= a || o === 32 && (a & 4194048) !== 0) ? t : c;
  }
  function Ss(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function xx(e, t) {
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
  function Df() {
    var e = Ki;
    return Ki <<= 1, (Ki & 62914560) === 0 && (Ki = 4194304), e;
  }
  function Vu(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ns(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function bx(e, t, a, s, c, o) {
    var h = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var y = e.entanglements, E = e.expirationTimes, z = e.hiddenUpdates;
    for (a = h & ~a; 0 < a; ) {
      var X = 31 - tn(a), Z = 1 << X;
      y[X] = 0, E[X] = -1;
      var U = z[X];
      if (U !== null)
        for (z[X] = null, X = 0; X < U.length; X++) {
          var H = U[X];
          H !== null && (H.lane &= -536870913);
        }
      a &= ~Z;
    }
    s !== 0 && kf(e, s, 0), o !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(h & ~t));
  }
  function kf(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var s = 31 - tn(t);
    e.entangledLanes |= t, e.entanglements[s] = e.entanglements[s] | 1073741824 | a & 261930;
  }
  function zf(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var s = 31 - tn(a), c = 1 << s;
      c & t | e[s] & t && (e[s] |= t), a &= ~c;
    }
  }
  function Uf(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Xu(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Xu(e) {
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
  function Ku(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Lf() {
    var e = Y.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Sg(e.type));
  }
  function Bf(e, t) {
    var a = Y.p;
    try {
      return Y.p = e, t();
    } finally {
      Y.p = a;
    }
  }
  var ba = Math.random().toString(36).slice(2), kt = "__reactFiber$" + ba, Ft = "__reactProps$" + ba, Rl = "__reactContainer$" + ba, Fu = "__reactEvents$" + ba, _x = "__reactListeners$" + ba, Sx = "__reactHandles$" + ba, qf = "__reactResources$" + ba, js = "__reactMarker$" + ba;
  function Qu(e) {
    delete e[kt], delete e[Ft], delete e[Fu], delete e[_x], delete e[Sx];
  }
  function Cl(e) {
    var t = e[kt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Rl] || a[kt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = ig(e); e !== null; ) {
            if (a = e[kt]) return a;
            e = ig(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Ml(e) {
    if (e = e[kt] || e[Rl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Es(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Al(e) {
    var t = e[qf];
    return t || (t = e[qf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Et(e) {
    e[js] = !0;
  }
  var Hf = /* @__PURE__ */ new Set(), $f = {};
  function al(e, t) {
    Ol(e, t), Ol(e + "Capture", t);
  }
  function Ol(e, t) {
    for ($f[e] = t, e = 0; e < t.length; e++)
      Hf.add(t[e]);
  }
  var Nx = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Gf = {}, Yf = {};
  function jx(e) {
    return Ve.call(Yf, e) ? !0 : Ve.call(Gf, e) ? !1 : Nx.test(e) ? Yf[e] = !0 : (Gf[e] = !0, !1);
  }
  function Qi(e, t, a) {
    if (jx(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var s = t.toLowerCase().slice(0, 5);
            if (s !== "data-" && s !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function Zi(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function Qn(e, t, a, s) {
    if (s === null) e.removeAttribute(a);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + s);
    }
  }
  function fn(e) {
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
  function Vf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ex(e, t, a) {
    var s = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
      var c = s.get, o = s.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(h) {
          a = "" + h, o.call(this, h);
        }
      }), Object.defineProperty(e, t, {
        enumerable: s.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(h) {
          a = "" + h;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Zu(e) {
    if (!e._valueTracker) {
      var t = Vf(e) ? "checked" : "value";
      e._valueTracker = Ex(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Xf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), s = "";
    return e && (s = Vf(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Ii(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Tx = /[\n"\\]/g;
  function mn(e) {
    return e.replace(
      Tx,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Iu(e, t, a, s, c, o, h, y) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + fn(t)) : e.value !== "" + fn(t) && (e.value = "" + fn(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? Ju(e, h, fn(t)) : a != null ? Ju(e, h, fn(a)) : s != null && e.removeAttribute("value"), c == null && o != null && (e.defaultChecked = !!o), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + fn(y) : e.removeAttribute("name");
  }
  function Kf(e, t, a, s, c, o, h, y) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || a != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Zu(e);
        return;
      }
      a = a != null ? "" + fn(a) : "", t = t != null ? "" + fn(t) : a, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    s = s ?? c, s = typeof s != "function" && typeof s != "symbol" && !!s, e.checked = y ? e.checked : !!s, e.defaultChecked = !!s, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), Zu(e);
  }
  function Ju(e, t, a) {
    t === "number" && Ii(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function Dl(e, t, a, s) {
    if (e = e.options, t) {
      t = {};
      for (var c = 0; c < a.length; c++)
        t["$" + a[c]] = !0;
      for (a = 0; a < e.length; a++)
        c = t.hasOwnProperty("$" + e[a].value), e[a].selected !== c && (e[a].selected = c), c && s && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + fn(a), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === a) {
          e[c].selected = !0, s && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ff(e, t, a) {
    if (t != null && (t = "" + fn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + fn(a) : "";
  }
  function Qf(e, t, a, s) {
    if (t == null) {
      if (s != null) {
        if (a != null) throw Error(u(92));
        if (ue(s)) {
          if (1 < s.length) throw Error(u(93));
          s = s[0];
        }
        a = s;
      }
      a == null && (a = ""), t = a;
    }
    a = fn(t), e.defaultValue = a, s = e.textContent, s === a && s !== "" && s !== null && (e.value = s), Zu(e);
  }
  function kl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var wx = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zf(e, t, a) {
    var s = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? s ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : s ? e.setProperty(t, a) : typeof a != "number" || a === 0 || wx.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function If(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, a != null) {
      for (var s in a)
        !a.hasOwnProperty(s) || t != null && t.hasOwnProperty(s) || (s.indexOf("--") === 0 ? e.setProperty(s, "") : s === "float" ? e.cssFloat = "" : e[s] = "");
      for (var c in t)
        s = t[c], t.hasOwnProperty(c) && a[c] !== s && Zf(e, c, s);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Zf(e, o, t[o]);
  }
  function Wu(e) {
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
  var Rx = /* @__PURE__ */ new Map([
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
  ]), Cx = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ji(e) {
    return Cx.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Zn() {
  }
  var Pu = null;
  function ec(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var zl = null, Ul = null;
  function Jf(e) {
    var t = Ml(e);
    if (t && (e = t.stateNode)) {
      var a = e[Ft] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Iu(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + mn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var s = a[t];
              if (s !== e && s.form === e.form) {
                var c = s[Ft] || null;
                if (!c) throw Error(u(90));
                Iu(
                  s,
                  c.value,
                  c.defaultValue,
                  c.defaultValue,
                  c.checked,
                  c.defaultChecked,
                  c.type,
                  c.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              s = a[t], s.form === e.form && Xf(s);
          }
          break e;
        case "textarea":
          Ff(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Dl(e, !!a.multiple, t, !1);
      }
    }
  }
  var tc = !1;
  function Wf(e, t, a) {
    if (tc) return e(t, a);
    tc = !0;
    try {
      var s = e(t);
      return s;
    } finally {
      if (tc = !1, (zl !== null || Ul !== null) && (Br(), zl && (t = zl, e = Ul, Ul = zl = null, Jf(t), e)))
        for (t = 0; t < e.length; t++) Jf(e[t]);
    }
  }
  function Ts(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var s = a[Ft] || null;
    if (s === null) return null;
    a = s[t];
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
        (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        u(231, t, typeof a)
      );
    return a;
  }
  var In = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nc = !1;
  if (In)
    try {
      var ws = {};
      Object.defineProperty(ws, "passive", {
        get: function() {
          nc = !0;
        }
      }), window.addEventListener("test", ws, ws), window.removeEventListener("test", ws, ws);
    } catch {
      nc = !1;
    }
  var _a = null, ac = null, Wi = null;
  function Pf() {
    if (Wi) return Wi;
    var e, t = ac, a = t.length, s, c = "value" in _a ? _a.value : _a.textContent, o = c.length;
    for (e = 0; e < a && t[e] === c[e]; e++) ;
    var h = a - e;
    for (s = 1; s <= h && t[a - s] === c[o - s]; s++) ;
    return Wi = c.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Pi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function er() {
    return !0;
  }
  function em() {
    return !1;
  }
  function Qt(e) {
    function t(a, s, c, o, h) {
      this._reactName = a, this._targetInst = c, this.type = s, this.nativeEvent = o, this.target = h, this.currentTarget = null;
      for (var y in e)
        e.hasOwnProperty(y) && (a = e[y], this[y] = a ? a(o) : o[y]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? er : em, this.isPropagationStopped = em, this;
    }
    return b(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = er);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = er);
      },
      persist: function() {
      },
      isPersistent: er
    }), t;
  }
  var ll = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, tr = Qt(ll), Rs = b({}, ll, { view: 0, detail: 0 }), Mx = Qt(Rs), lc, sc, Cs, nr = b({}, Rs, {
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
    getModifierState: rc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Cs && (Cs && e.type === "mousemove" ? (lc = e.screenX - Cs.screenX, sc = e.screenY - Cs.screenY) : sc = lc = 0, Cs = e), lc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : sc;
    }
  }), tm = Qt(nr), Ax = b({}, nr, { dataTransfer: 0 }), Ox = Qt(Ax), Dx = b({}, Rs, { relatedTarget: 0 }), ic = Qt(Dx), kx = b({}, ll, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), zx = Qt(kx), Ux = b({}, ll, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Lx = Qt(Ux), Bx = b({}, ll, { data: 0 }), nm = Qt(Bx), qx = {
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
  }, Hx = {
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
  }, $x = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Gx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = $x[e]) ? !!t[e] : !1;
  }
  function rc() {
    return Gx;
  }
  var Yx = b({}, Rs, {
    key: function(e) {
      if (e.key) {
        var t = qx[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Pi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hx[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rc,
    charCode: function(e) {
      return e.type === "keypress" ? Pi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Pi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Vx = Qt(Yx), Xx = b({}, nr, {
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
  }), am = Qt(Xx), Kx = b({}, Rs, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rc
  }), Fx = Qt(Kx), Qx = b({}, ll, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zx = Qt(Qx), Ix = b({}, nr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Jx = Qt(Ix), Wx = b({}, ll, {
    newState: 0,
    oldState: 0
  }), Px = Qt(Wx), eb = [9, 13, 27, 32], uc = In && "CompositionEvent" in window, Ms = null;
  In && "documentMode" in document && (Ms = document.documentMode);
  var tb = In && "TextEvent" in window && !Ms, lm = In && (!uc || Ms && 8 < Ms && 11 >= Ms), sm = " ", im = !1;
  function rm(e, t) {
    switch (e) {
      case "keyup":
        return eb.indexOf(t.keyCode) !== -1;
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
  function um(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ll = !1;
  function nb(e, t) {
    switch (e) {
      case "compositionend":
        return um(t);
      case "keypress":
        return t.which !== 32 ? null : (im = !0, sm);
      case "textInput":
        return e = t.data, e === sm && im ? null : e;
      default:
        return null;
    }
  }
  function ab(e, t) {
    if (Ll)
      return e === "compositionend" || !uc && rm(e, t) ? (e = Pf(), Wi = ac = _a = null, Ll = !1, e) : null;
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
        return lm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var lb = {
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
  function cm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lb[e.type] : t === "textarea";
  }
  function om(e, t, a, s) {
    zl ? Ul ? Ul.push(s) : Ul = [s] : zl = s, t = Xr(t, "onChange"), 0 < t.length && (a = new tr(
      "onChange",
      "change",
      null,
      a,
      s
    ), e.push({ event: a, listeners: t }));
  }
  var As = null, Os = null;
  function sb(e) {
    Kp(e, 0);
  }
  function ar(e) {
    var t = Es(e);
    if (Xf(t)) return e;
  }
  function dm(e, t) {
    if (e === "change") return t;
  }
  var fm = !1;
  if (In) {
    var cc;
    if (In) {
      var oc = "oninput" in document;
      if (!oc) {
        var mm = document.createElement("div");
        mm.setAttribute("oninput", "return;"), oc = typeof mm.oninput == "function";
      }
      cc = oc;
    } else cc = !1;
    fm = cc && (!document.documentMode || 9 < document.documentMode);
  }
  function hm() {
    As && (As.detachEvent("onpropertychange", pm), Os = As = null);
  }
  function pm(e) {
    if (e.propertyName === "value" && ar(Os)) {
      var t = [];
      om(
        t,
        Os,
        e,
        ec(e)
      ), Wf(sb, t);
    }
  }
  function ib(e, t, a) {
    e === "focusin" ? (hm(), As = t, Os = a, As.attachEvent("onpropertychange", pm)) : e === "focusout" && hm();
  }
  function rb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ar(Os);
  }
  function ub(e, t) {
    if (e === "click") return ar(t);
  }
  function cb(e, t) {
    if (e === "input" || e === "change")
      return ar(t);
  }
  function ob(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var nn = typeof Object.is == "function" ? Object.is : ob;
  function Ds(e, t) {
    if (nn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), s = Object.keys(t);
    if (a.length !== s.length) return !1;
    for (s = 0; s < a.length; s++) {
      var c = a[s];
      if (!Ve.call(t, c) || !nn(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function gm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function vm(e, t) {
    var a = gm(e);
    e = 0;
    for (var s; a; ) {
      if (a.nodeType === 3) {
        if (s = e + a.textContent.length, e <= t && s >= t)
          return { node: a, offset: t - e };
        e = s;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = gm(a);
    }
  }
  function ym(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ym(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function xm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ii(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ii(e.document);
    }
    return t;
  }
  function dc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var db = In && "documentMode" in document && 11 >= document.documentMode, Bl = null, fc = null, ks = null, mc = !1;
  function bm(e, t, a) {
    var s = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    mc || Bl == null || Bl !== Ii(s) || (s = Bl, "selectionStart" in s && dc(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = {
      anchorNode: s.anchorNode,
      anchorOffset: s.anchorOffset,
      focusNode: s.focusNode,
      focusOffset: s.focusOffset
    }), ks && Ds(ks, s) || (ks = s, s = Xr(fc, "onSelect"), 0 < s.length && (t = new tr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: s }), t.target = Bl)));
  }
  function sl(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var ql = {
    animationend: sl("Animation", "AnimationEnd"),
    animationiteration: sl("Animation", "AnimationIteration"),
    animationstart: sl("Animation", "AnimationStart"),
    transitionrun: sl("Transition", "TransitionRun"),
    transitionstart: sl("Transition", "TransitionStart"),
    transitioncancel: sl("Transition", "TransitionCancel"),
    transitionend: sl("Transition", "TransitionEnd")
  }, hc = {}, _m = {};
  In && (_m = document.createElement("div").style, "AnimationEvent" in window || (delete ql.animationend.animation, delete ql.animationiteration.animation, delete ql.animationstart.animation), "TransitionEvent" in window || delete ql.transitionend.transition);
  function il(e) {
    if (hc[e]) return hc[e];
    if (!ql[e]) return e;
    var t = ql[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in _m)
        return hc[e] = t[a];
    return e;
  }
  var Sm = il("animationend"), Nm = il("animationiteration"), jm = il("animationstart"), fb = il("transitionrun"), mb = il("transitionstart"), hb = il("transitioncancel"), Em = il("transitionend"), Tm = /* @__PURE__ */ new Map(), pc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  pc.push("scrollEnd");
  function wn(e, t) {
    Tm.set(e, t), al(t, [e]);
  }
  var lr = typeof reportError == "function" ? reportError : function(e) {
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
  }, hn = [], Hl = 0, gc = 0;
  function sr() {
    for (var e = Hl, t = gc = Hl = 0; t < e; ) {
      var a = hn[t];
      hn[t++] = null;
      var s = hn[t];
      hn[t++] = null;
      var c = hn[t];
      hn[t++] = null;
      var o = hn[t];
      if (hn[t++] = null, s !== null && c !== null) {
        var h = s.pending;
        h === null ? c.next = c : (c.next = h.next, h.next = c), s.pending = c;
      }
      o !== 0 && wm(a, c, o);
    }
  }
  function ir(e, t, a, s) {
    hn[Hl++] = e, hn[Hl++] = t, hn[Hl++] = a, hn[Hl++] = s, gc |= s, e.lanes |= s, e = e.alternate, e !== null && (e.lanes |= s);
  }
  function vc(e, t, a, s) {
    return ir(e, t, a, s), rr(e);
  }
  function rl(e, t) {
    return ir(e, null, null, t), rr(e);
  }
  function wm(e, t, a) {
    e.lanes |= a;
    var s = e.alternate;
    s !== null && (s.lanes |= a);
    for (var c = !1, o = e.return; o !== null; )
      o.childLanes |= a, s = o.alternate, s !== null && (s.childLanes |= a), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (c = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, c && t !== null && (c = 31 - tn(a), e = o.hiddenUpdates, s = e[c], s === null ? e[c] = [t] : s.push(t), t.lane = a | 536870912), o) : null;
  }
  function rr(e) {
    if (50 < ni)
      throw ni = 0, wo = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var $l = {};
  function pb(e, t, a, s) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, a, s) {
    return new pb(e, t, a, s);
  }
  function yc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Jn(e, t) {
    var a = e.alternate;
    return a === null ? (a = an(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Rm(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ur(e, t, a, s, c, o) {
    var h = 0;
    if (s = e, typeof e == "function") yc(e) && (h = 1);
    else if (typeof e == "string")
      h = b1(
        e,
        a,
        W.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case te:
          return e = an(31, a, t, c), e.elementType = te, e.lanes = o, e;
        case C:
          return ul(a.children, c, o, t);
        case $:
          h = 8, c |= 24;
          break;
        case G:
          return e = an(12, a, t, c | 2), e.elementType = G, e.lanes = o, e;
        case A:
          return e = an(13, a, t, c), e.elementType = A, e.lanes = o, e;
        case P:
          return e = an(19, a, t, c), e.elementType = P, e.lanes = o, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case K:
                h = 10;
                break e;
              case V:
                h = 9;
                break e;
              case M:
                h = 11;
                break e;
              case ee:
                h = 14;
                break e;
              case q:
                h = 16, s = null;
                break e;
            }
          h = 29, a = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), s = null;
      }
    return t = an(h, a, t, c), t.elementType = e, t.type = s, t.lanes = o, t;
  }
  function ul(e, t, a, s) {
    return e = an(7, e, s, t), e.lanes = a, e;
  }
  function xc(e, t, a) {
    return e = an(6, e, null, t), e.lanes = a, e;
  }
  function Cm(e) {
    var t = an(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function bc(e, t, a) {
    return t = an(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Mm = /* @__PURE__ */ new WeakMap();
  function pn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Mm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Ie(t)
      }, Mm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ie(t)
    };
  }
  var Gl = [], Yl = 0, cr = null, zs = 0, gn = [], vn = 0, Sa = null, Un = 1, Ln = "";
  function Wn(e, t) {
    Gl[Yl++] = zs, Gl[Yl++] = cr, cr = e, zs = t;
  }
  function Am(e, t, a) {
    gn[vn++] = Un, gn[vn++] = Ln, gn[vn++] = Sa, Sa = e;
    var s = Un;
    e = Ln;
    var c = 32 - tn(s) - 1;
    s &= ~(1 << c), a += 1;
    var o = 32 - tn(t) + c;
    if (30 < o) {
      var h = c - c % 5;
      o = (s & (1 << h) - 1).toString(32), s >>= h, c -= h, Un = 1 << 32 - tn(t) + c | a << c | s, Ln = o + e;
    } else
      Un = 1 << o | a << c | s, Ln = e;
  }
  function _c(e) {
    e.return !== null && (Wn(e, 1), Am(e, 1, 0));
  }
  function Sc(e) {
    for (; e === cr; )
      cr = Gl[--Yl], Gl[Yl] = null, zs = Gl[--Yl], Gl[Yl] = null;
    for (; e === Sa; )
      Sa = gn[--vn], gn[vn] = null, Ln = gn[--vn], gn[vn] = null, Un = gn[--vn], gn[vn] = null;
  }
  function Om(e, t) {
    gn[vn++] = Un, gn[vn++] = Ln, gn[vn++] = Sa, Un = t.id, Ln = t.overflow, Sa = e;
  }
  var zt = null, nt = null, Oe = !1, Na = null, yn = !1, Nc = Error(u(519));
  function ja(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Us(pn(t, e)), Nc;
  }
  function Dm(e) {
    var t = e.stateNode, a = e.type, s = e.memoizedProps;
    switch (t[kt] = e, t[Ft] = s, a) {
      case "dialog":
        we("cancel", t), we("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        we("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < li.length; a++)
          we(li[a], t);
        break;
      case "source":
        we("error", t);
        break;
      case "img":
      case "image":
      case "link":
        we("error", t), we("load", t);
        break;
      case "details":
        we("toggle", t);
        break;
      case "input":
        we("invalid", t), Kf(
          t,
          s.value,
          s.defaultValue,
          s.checked,
          s.defaultChecked,
          s.type,
          s.name,
          !0
        );
        break;
      case "select":
        we("invalid", t);
        break;
      case "textarea":
        we("invalid", t), Qf(t, s.value, s.defaultValue, s.children);
    }
    a = s.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || s.suppressHydrationWarning === !0 || Ip(t.textContent, a) ? (s.popover != null && (we("beforetoggle", t), we("toggle", t)), s.onScroll != null && we("scroll", t), s.onScrollEnd != null && we("scrollend", t), s.onClick != null && (t.onclick = Zn), t = !0) : t = !1, t || ja(e, !0);
  }
  function km(e) {
    for (zt = e.return; zt; )
      switch (zt.tag) {
        case 5:
        case 31:
        case 13:
          yn = !1;
          return;
        case 27:
        case 3:
          yn = !0;
          return;
        default:
          zt = zt.return;
      }
  }
  function Vl(e) {
    if (e !== zt) return !1;
    if (!Oe) return km(e), Oe = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Go(e.type, e.memoizedProps)), a = !a), a && nt && ja(e), km(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      nt = sg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      nt = sg(e);
    } else
      t === 27 ? (t = nt, Ba(e.type) ? (e = Fo, Fo = null, nt = e) : nt = t) : nt = zt ? bn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cl() {
    nt = zt = null, Oe = !1;
  }
  function jc() {
    var e = Na;
    return e !== null && (Wt === null ? Wt = e : Wt.push.apply(
      Wt,
      e
    ), Na = null), e;
  }
  function Us(e) {
    Na === null ? Na = [e] : Na.push(e);
  }
  var Ec = N(null), ol = null, Pn = null;
  function Ea(e, t, a) {
    ae(Ec, t._currentValue), t._currentValue = a;
  }
  function ea(e) {
    e._currentValue = Ec.current, L(Ec);
  }
  function Tc(e, t, a) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function wc(e, t, a, s) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var o = c.dependencies;
      if (o !== null) {
        var h = c.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var y = o;
          o = c;
          for (var E = 0; E < t.length; E++)
            if (y.context === t[E]) {
              o.lanes |= a, y = o.alternate, y !== null && (y.lanes |= a), Tc(
                o.return,
                a,
                e
              ), s || (h = null);
              break e;
            }
          o = y.next;
        }
      } else if (c.tag === 18) {
        if (h = c.return, h === null) throw Error(u(341));
        h.lanes |= a, o = h.alternate, o !== null && (o.lanes |= a), Tc(h, a, e), h = null;
      } else h = c.child;
      if (h !== null) h.return = c;
      else
        for (h = c; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (c = h.sibling, c !== null) {
            c.return = h.return, h = c;
            break;
          }
          h = h.return;
        }
      c = h;
    }
  }
  function Xl(e, t, a, s) {
    e = null;
    for (var c = t, o = !1; c !== null; ) {
      if (!o) {
        if ((c.flags & 524288) !== 0) o = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var h = c.alternate;
        if (h === null) throw Error(u(387));
        if (h = h.memoizedProps, h !== null) {
          var y = c.type;
          nn(c.pendingProps.value, h.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (c === de.current) {
        if (h = c.alternate, h === null) throw Error(u(387));
        h.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(ci) : e = [ci]);
      }
      c = c.return;
    }
    e !== null && wc(
      t,
      e,
      a,
      s
    ), t.flags |= 262144;
  }
  function or(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!nn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function dl(e) {
    ol = e, Pn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ut(e) {
    return zm(ol, e);
  }
  function dr(e, t) {
    return ol === null && dl(e), zm(e, t);
  }
  function zm(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Pn === null) {
      if (e === null) throw Error(u(308));
      Pn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Pn = Pn.next = t;
    return a;
  }
  var gb = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, s) {
        e.push(s);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, vb = n.unstable_scheduleCallback, yb = n.unstable_NormalPriority, pt = {
    $$typeof: K,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Rc() {
    return {
      controller: new gb(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ls(e) {
    e.refCount--, e.refCount === 0 && vb(yb, function() {
      e.controller.abort();
    });
  }
  var Bs = null, Cc = 0, Kl = 0, Fl = null;
  function xb(e, t) {
    if (Bs === null) {
      var a = Bs = [];
      Cc = 0, Kl = Do(), Fl = {
        status: "pending",
        value: void 0,
        then: function(s) {
          a.push(s);
        }
      };
    }
    return Cc++, t.then(Um, Um), t;
  }
  function Um() {
    if (--Cc === 0 && Bs !== null) {
      Fl !== null && (Fl.status = "fulfilled");
      var e = Bs;
      Bs = null, Kl = 0, Fl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function bb(e, t) {
    var a = [], s = {
      status: "pending",
      value: null,
      reason: null,
      then: function(c) {
        a.push(c);
      }
    };
    return e.then(
      function() {
        s.status = "fulfilled", s.value = t;
        for (var c = 0; c < a.length; c++) (0, a[c])(t);
      },
      function(c) {
        for (s.status = "rejected", s.reason = c, c = 0; c < a.length; c++)
          (0, a[c])(void 0);
      }
    ), s;
  }
  var Lm = R.S;
  R.S = function(e, t) {
    bp = He(), typeof t == "object" && t !== null && typeof t.then == "function" && xb(e, t), Lm !== null && Lm(e, t);
  };
  var fl = N(null);
  function Mc() {
    var e = fl.current;
    return e !== null ? e : We.pooledCache;
  }
  function fr(e, t) {
    t === null ? ae(fl, fl.current) : ae(fl, t.pool);
  }
  function Bm() {
    var e = Mc();
    return e === null ? null : { parent: pt._currentValue, pool: e };
  }
  var Ql = Error(u(460)), Ac = Error(u(474)), mr = Error(u(542)), hr = { then: function() {
  } };
  function qm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Hm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Zn, Zn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Gm(e), e;
      default:
        if (typeof t.status == "string") t.then(Zn, Zn);
        else {
          if (e = We, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(s) {
              if (t.status === "pending") {
                var c = t;
                c.status = "fulfilled", c.value = s;
              }
            },
            function(s) {
              if (t.status === "pending") {
                var c = t;
                c.status = "rejected", c.reason = s;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Gm(e), e;
        }
        throw hl = t, Ql;
    }
  }
  function ml(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (hl = a, Ql) : a;
    }
  }
  var hl = null;
  function $m() {
    if (hl === null) throw Error(u(459));
    var e = hl;
    return hl = null, e;
  }
  function Gm(e) {
    if (e === Ql || e === mr)
      throw Error(u(483));
  }
  var Zl = null, qs = 0;
  function pr(e) {
    var t = qs;
    return qs += 1, Zl === null && (Zl = []), Hm(Zl, e, t);
  }
  function Hs(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function gr(e, t) {
    throw t.$$typeof === S ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ym(e) {
    function t(D, w) {
      if (e) {
        var k = D.deletions;
        k === null ? (D.deletions = [w], D.flags |= 16) : k.push(w);
      }
    }
    function a(D, w) {
      if (!e) return null;
      for (; w !== null; )
        t(D, w), w = w.sibling;
      return null;
    }
    function s(D) {
      for (var w = /* @__PURE__ */ new Map(); D !== null; )
        D.key !== null ? w.set(D.key, D) : w.set(D.index, D), D = D.sibling;
      return w;
    }
    function c(D, w) {
      return D = Jn(D, w), D.index = 0, D.sibling = null, D;
    }
    function o(D, w, k) {
      return D.index = k, e ? (k = D.alternate, k !== null ? (k = k.index, k < w ? (D.flags |= 67108866, w) : k) : (D.flags |= 67108866, w)) : (D.flags |= 1048576, w);
    }
    function h(D) {
      return e && D.alternate === null && (D.flags |= 67108866), D;
    }
    function y(D, w, k, F) {
      return w === null || w.tag !== 6 ? (w = xc(k, D.mode, F), w.return = D, w) : (w = c(w, k), w.return = D, w);
    }
    function E(D, w, k, F) {
      var ve = k.type;
      return ve === C ? X(
        D,
        w,
        k.props.children,
        F,
        k.key
      ) : w !== null && (w.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === q && ml(ve) === w.type) ? (w = c(w, k.props), Hs(w, k), w.return = D, w) : (w = ur(
        k.type,
        k.key,
        k.props,
        null,
        D.mode,
        F
      ), Hs(w, k), w.return = D, w);
    }
    function z(D, w, k, F) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== k.containerInfo || w.stateNode.implementation !== k.implementation ? (w = bc(k, D.mode, F), w.return = D, w) : (w = c(w, k.children || []), w.return = D, w);
    }
    function X(D, w, k, F, ve) {
      return w === null || w.tag !== 7 ? (w = ul(
        k,
        D.mode,
        F,
        ve
      ), w.return = D, w) : (w = c(w, k), w.return = D, w);
    }
    function Z(D, w, k) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = xc(
          "" + w,
          D.mode,
          k
        ), w.return = D, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case j:
            return k = ur(
              w.type,
              w.key,
              w.props,
              null,
              D.mode,
              k
            ), Hs(k, w), k.return = D, k;
          case T:
            return w = bc(
              w,
              D.mode,
              k
            ), w.return = D, w;
          case q:
            return w = ml(w), Z(D, w, k);
        }
        if (ue(w) || O(w))
          return w = ul(
            w,
            D.mode,
            k,
            null
          ), w.return = D, w;
        if (typeof w.then == "function")
          return Z(D, pr(w), k);
        if (w.$$typeof === K)
          return Z(
            D,
            dr(D, w),
            k
          );
        gr(D, w);
      }
      return null;
    }
    function U(D, w, k, F) {
      var ve = w !== null ? w.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return ve !== null ? null : y(D, w, "" + k, F);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case j:
            return k.key === ve ? E(D, w, k, F) : null;
          case T:
            return k.key === ve ? z(D, w, k, F) : null;
          case q:
            return k = ml(k), U(D, w, k, F);
        }
        if (ue(k) || O(k))
          return ve !== null ? null : X(D, w, k, F, null);
        if (typeof k.then == "function")
          return U(
            D,
            w,
            pr(k),
            F
          );
        if (k.$$typeof === K)
          return U(
            D,
            w,
            dr(D, k),
            F
          );
        gr(D, k);
      }
      return null;
    }
    function H(D, w, k, F, ve) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return D = D.get(k) || null, y(w, D, "" + F, ve);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case j:
            return D = D.get(
              F.key === null ? k : F.key
            ) || null, E(w, D, F, ve);
          case T:
            return D = D.get(
              F.key === null ? k : F.key
            ) || null, z(w, D, F, ve);
          case q:
            return F = ml(F), H(
              D,
              w,
              k,
              F,
              ve
            );
        }
        if (ue(F) || O(F))
          return D = D.get(k) || null, X(w, D, F, ve, null);
        if (typeof F.then == "function")
          return H(
            D,
            w,
            k,
            pr(F),
            ve
          );
        if (F.$$typeof === K)
          return H(
            D,
            w,
            k,
            dr(w, F),
            ve
          );
        gr(w, F);
      }
      return null;
    }
    function oe(D, w, k, F) {
      for (var ve = null, ze = null, he = w, Ee = w = 0, Ce = null; he !== null && Ee < k.length; Ee++) {
        he.index > Ee ? (Ce = he, he = null) : Ce = he.sibling;
        var Ue = U(
          D,
          he,
          k[Ee],
          F
        );
        if (Ue === null) {
          he === null && (he = Ce);
          break;
        }
        e && he && Ue.alternate === null && t(D, he), w = o(Ue, w, Ee), ze === null ? ve = Ue : ze.sibling = Ue, ze = Ue, he = Ce;
      }
      if (Ee === k.length)
        return a(D, he), Oe && Wn(D, Ee), ve;
      if (he === null) {
        for (; Ee < k.length; Ee++)
          he = Z(D, k[Ee], F), he !== null && (w = o(
            he,
            w,
            Ee
          ), ze === null ? ve = he : ze.sibling = he, ze = he);
        return Oe && Wn(D, Ee), ve;
      }
      for (he = s(he); Ee < k.length; Ee++)
        Ce = H(
          he,
          D,
          Ee,
          k[Ee],
          F
        ), Ce !== null && (e && Ce.alternate !== null && he.delete(
          Ce.key === null ? Ee : Ce.key
        ), w = o(
          Ce,
          w,
          Ee
        ), ze === null ? ve = Ce : ze.sibling = Ce, ze = Ce);
      return e && he.forEach(function(Ya) {
        return t(D, Ya);
      }), Oe && Wn(D, Ee), ve;
    }
    function xe(D, w, k, F) {
      if (k == null) throw Error(u(151));
      for (var ve = null, ze = null, he = w, Ee = w = 0, Ce = null, Ue = k.next(); he !== null && !Ue.done; Ee++, Ue = k.next()) {
        he.index > Ee ? (Ce = he, he = null) : Ce = he.sibling;
        var Ya = U(D, he, Ue.value, F);
        if (Ya === null) {
          he === null && (he = Ce);
          break;
        }
        e && he && Ya.alternate === null && t(D, he), w = o(Ya, w, Ee), ze === null ? ve = Ya : ze.sibling = Ya, ze = Ya, he = Ce;
      }
      if (Ue.done)
        return a(D, he), Oe && Wn(D, Ee), ve;
      if (he === null) {
        for (; !Ue.done; Ee++, Ue = k.next())
          Ue = Z(D, Ue.value, F), Ue !== null && (w = o(Ue, w, Ee), ze === null ? ve = Ue : ze.sibling = Ue, ze = Ue);
        return Oe && Wn(D, Ee), ve;
      }
      for (he = s(he); !Ue.done; Ee++, Ue = k.next())
        Ue = H(he, D, Ee, Ue.value, F), Ue !== null && (e && Ue.alternate !== null && he.delete(Ue.key === null ? Ee : Ue.key), w = o(Ue, w, Ee), ze === null ? ve = Ue : ze.sibling = Ue, ze = Ue);
      return e && he.forEach(function(A1) {
        return t(D, A1);
      }), Oe && Wn(D, Ee), ve;
    }
    function Qe(D, w, k, F) {
      if (typeof k == "object" && k !== null && k.type === C && k.key === null && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case j:
            e: {
              for (var ve = k.key; w !== null; ) {
                if (w.key === ve) {
                  if (ve = k.type, ve === C) {
                    if (w.tag === 7) {
                      a(
                        D,
                        w.sibling
                      ), F = c(
                        w,
                        k.props.children
                      ), F.return = D, D = F;
                      break e;
                    }
                  } else if (w.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === q && ml(ve) === w.type) {
                    a(
                      D,
                      w.sibling
                    ), F = c(w, k.props), Hs(F, k), F.return = D, D = F;
                    break e;
                  }
                  a(D, w);
                  break;
                } else t(D, w);
                w = w.sibling;
              }
              k.type === C ? (F = ul(
                k.props.children,
                D.mode,
                F,
                k.key
              ), F.return = D, D = F) : (F = ur(
                k.type,
                k.key,
                k.props,
                null,
                D.mode,
                F
              ), Hs(F, k), F.return = D, D = F);
            }
            return h(D);
          case T:
            e: {
              for (ve = k.key; w !== null; ) {
                if (w.key === ve)
                  if (w.tag === 4 && w.stateNode.containerInfo === k.containerInfo && w.stateNode.implementation === k.implementation) {
                    a(
                      D,
                      w.sibling
                    ), F = c(w, k.children || []), F.return = D, D = F;
                    break e;
                  } else {
                    a(D, w);
                    break;
                  }
                else t(D, w);
                w = w.sibling;
              }
              F = bc(k, D.mode, F), F.return = D, D = F;
            }
            return h(D);
          case q:
            return k = ml(k), Qe(
              D,
              w,
              k,
              F
            );
        }
        if (ue(k))
          return oe(
            D,
            w,
            k,
            F
          );
        if (O(k)) {
          if (ve = O(k), typeof ve != "function") throw Error(u(150));
          return k = ve.call(k), xe(
            D,
            w,
            k,
            F
          );
        }
        if (typeof k.then == "function")
          return Qe(
            D,
            w,
            pr(k),
            F
          );
        if (k.$$typeof === K)
          return Qe(
            D,
            w,
            dr(D, k),
            F
          );
        gr(D, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, w !== null && w.tag === 6 ? (a(D, w.sibling), F = c(w, k), F.return = D, D = F) : (a(D, w), F = xc(k, D.mode, F), F.return = D, D = F), h(D)) : a(D, w);
    }
    return function(D, w, k, F) {
      try {
        qs = 0;
        var ve = Qe(
          D,
          w,
          k,
          F
        );
        return Zl = null, ve;
      } catch (he) {
        if (he === Ql || he === mr) throw he;
        var ze = an(29, he, null, D.mode);
        return ze.lanes = F, ze.return = D, ze;
      } finally {
      }
    };
  }
  var pl = Ym(!0), Vm = Ym(!1), Ta = !1;
  function Oc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Dc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function wa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ra(e, t, a) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (qe & 2) !== 0) {
      var c = s.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), s.pending = t, t = rr(e), wm(e, null, a), t;
    }
    return ir(e, s, t, a), rr(e);
  }
  function $s(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, a |= s, t.lanes = a, zf(e, a);
    }
  }
  function kc(e, t) {
    var a = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, a === s)) {
      var c = null, o = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var h = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          o === null ? c = o = h : o = o.next = h, a = a.next;
        } while (a !== null);
        o === null ? c = o = t : o = o.next = t;
      } else c = o = t;
      a = {
        baseState: s.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: o,
        shared: s.shared,
        callbacks: s.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var zc = !1;
  function Gs() {
    if (zc) {
      var e = Fl;
      if (e !== null) throw e;
    }
  }
  function Ys(e, t, a, s) {
    zc = !1;
    var c = e.updateQueue;
    Ta = !1;
    var o = c.firstBaseUpdate, h = c.lastBaseUpdate, y = c.shared.pending;
    if (y !== null) {
      c.shared.pending = null;
      var E = y, z = E.next;
      E.next = null, h === null ? o = z : h.next = z, h = E;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, y = X.lastBaseUpdate, y !== h && (y === null ? X.firstBaseUpdate = z : y.next = z, X.lastBaseUpdate = E));
    }
    if (o !== null) {
      var Z = c.baseState;
      h = 0, X = z = E = null, y = o;
      do {
        var U = y.lane & -536870913, H = U !== y.lane;
        if (H ? (Re & U) === U : (s & U) === U) {
          U !== 0 && U === Kl && (zc = !0), X !== null && (X = X.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var oe = e, xe = y;
            U = t;
            var Qe = a;
            switch (xe.tag) {
              case 1:
                if (oe = xe.payload, typeof oe == "function") {
                  Z = oe.call(Qe, Z, U);
                  break e;
                }
                Z = oe;
                break e;
              case 3:
                oe.flags = oe.flags & -65537 | 128;
              case 0:
                if (oe = xe.payload, U = typeof oe == "function" ? oe.call(Qe, Z, U) : oe, U == null) break e;
                Z = b({}, Z, U);
                break e;
              case 2:
                Ta = !0;
            }
          }
          U = y.callback, U !== null && (e.flags |= 64, H && (e.flags |= 8192), H = c.callbacks, H === null ? c.callbacks = [U] : H.push(U));
        } else
          H = {
            lane: U,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, X === null ? (z = X = H, E = Z) : X = X.next = H, h |= U;
        if (y = y.next, y === null) {
          if (y = c.shared.pending, y === null)
            break;
          H = y, y = H.next, H.next = null, c.lastBaseUpdate = H, c.shared.pending = null;
        }
      } while (!0);
      X === null && (E = Z), c.baseState = E, c.firstBaseUpdate = z, c.lastBaseUpdate = X, o === null && (c.shared.lanes = 0), Da |= h, e.lanes = h, e.memoizedState = Z;
    }
  }
  function Xm(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Km(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Xm(a[e], t);
  }
  var Il = N(null), vr = N(0);
  function Fm(e, t) {
    e = ca, ae(vr, e), ae(Il, t), ca = e | t.baseLanes;
  }
  function Uc() {
    ae(vr, ca), ae(Il, Il.current);
  }
  function Lc() {
    ca = vr.current, L(Il), L(vr);
  }
  var ln = N(null), xn = null;
  function Ca(e) {
    var t = e.alternate;
    ae(mt, mt.current & 1), ae(ln, e), xn === null && (t === null || Il.current !== null || t.memoizedState !== null) && (xn = e);
  }
  function Bc(e) {
    ae(mt, mt.current), ae(ln, e), xn === null && (xn = e);
  }
  function Qm(e) {
    e.tag === 22 ? (ae(mt, mt.current), ae(ln, e), xn === null && (xn = e)) : Ma();
  }
  function Ma() {
    ae(mt, mt.current), ae(ln, ln.current);
  }
  function sn(e) {
    L(ln), xn === e && (xn = null), L(mt);
  }
  var mt = N(0);
  function yr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Xo(a) || Ko(a)))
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
  var ta = 0, Ne = null, Ke = null, gt = null, xr = !1, Jl = !1, gl = !1, br = 0, Vs = 0, Wl = null, _b = 0;
  function ot() {
    throw Error(u(321));
  }
  function qc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!nn(e[a], t[a])) return !1;
    return !0;
  }
  function Hc(e, t, a, s, c, o) {
    return ta = o, Ne = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = e === null || e.memoizedState === null ? Ah : to, gl = !1, o = a(s, c), gl = !1, Jl && (o = Im(
      t,
      a,
      s,
      c
    )), Zm(e), o;
  }
  function Zm(e) {
    R.H = Fs;
    var t = Ke !== null && Ke.next !== null;
    if (ta = 0, gt = Ke = Ne = null, xr = !1, Vs = 0, Wl = null, t) throw Error(u(300));
    e === null || vt || (e = e.dependencies, e !== null && or(e) && (vt = !0));
  }
  function Im(e, t, a, s) {
    Ne = e;
    var c = 0;
    do {
      if (Jl && (Wl = null), Vs = 0, Jl = !1, 25 <= c) throw Error(u(301));
      if (c += 1, gt = Ke = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      R.H = Oh, o = t(a, s);
    } while (Jl);
    return o;
  }
  function Sb() {
    var e = R.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Xs(t) : t, e = e.useState()[0], (Ke !== null ? Ke.memoizedState : null) !== e && (Ne.flags |= 1024), t;
  }
  function $c() {
    var e = br !== 0;
    return br = 0, e;
  }
  function Gc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Yc(e) {
    if (xr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      xr = !1;
    }
    ta = 0, gt = Ke = Ne = null, Jl = !1, Vs = br = 0, Wl = null;
  }
  function Xt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return gt === null ? Ne.memoizedState = gt = e : gt = gt.next = e, gt;
  }
  function ht() {
    if (Ke === null) {
      var e = Ne.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ke.next;
    var t = gt === null ? Ne.memoizedState : gt.next;
    if (t !== null)
      gt = t, Ke = e;
    else {
      if (e === null)
        throw Ne.alternate === null ? Error(u(467)) : Error(u(310));
      Ke = e, e = {
        memoizedState: Ke.memoizedState,
        baseState: Ke.baseState,
        baseQueue: Ke.baseQueue,
        queue: Ke.queue,
        next: null
      }, gt === null ? Ne.memoizedState = gt = e : gt = gt.next = e;
    }
    return gt;
  }
  function _r() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xs(e) {
    var t = Vs;
    return Vs += 1, Wl === null && (Wl = []), e = Hm(Wl, e, t), t = Ne, (gt === null ? t.memoizedState : gt.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? Ah : to), e;
  }
  function Sr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Xs(e);
      if (e.$$typeof === K) return Ut(e);
    }
    throw Error(u(438, String(e)));
  }
  function Vc(e) {
    var t = null, a = Ne.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var s = Ne.alternate;
      s !== null && (s = s.updateQueue, s !== null && (s = s.memoCache, s != null && (t = {
        data: s.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = _r(), Ne.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), s = 0; s < e; s++)
        a[s] = se;
    return t.index++, a;
  }
  function na(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Nr(e) {
    var t = ht();
    return Xc(t, Ke, e);
  }
  function Xc(e, t, a) {
    var s = e.queue;
    if (s === null) throw Error(u(311));
    s.lastRenderedReducer = a;
    var c = e.baseQueue, o = s.pending;
    if (o !== null) {
      if (c !== null) {
        var h = c.next;
        c.next = o.next, o.next = h;
      }
      t.baseQueue = c = o, s.pending = null;
    }
    if (o = e.baseState, c === null) e.memoizedState = o;
    else {
      t = c.next;
      var y = h = null, E = null, z = t, X = !1;
      do {
        var Z = z.lane & -536870913;
        if (Z !== z.lane ? (Re & Z) === Z : (ta & Z) === Z) {
          var U = z.revertLane;
          if (U === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }), Z === Kl && (X = !0);
          else if ((ta & U) === U) {
            z = z.next, U === Kl && (X = !0);
            continue;
          } else
            Z = {
              lane: 0,
              revertLane: z.revertLane,
              gesture: null,
              action: z.action,
              hasEagerState: z.hasEagerState,
              eagerState: z.eagerState,
              next: null
            }, E === null ? (y = E = Z, h = o) : E = E.next = Z, Ne.lanes |= U, Da |= U;
          Z = z.action, gl && a(o, Z), o = z.hasEagerState ? z.eagerState : a(o, Z);
        } else
          U = {
            lane: Z,
            revertLane: z.revertLane,
            gesture: z.gesture,
            action: z.action,
            hasEagerState: z.hasEagerState,
            eagerState: z.eagerState,
            next: null
          }, E === null ? (y = E = U, h = o) : E = E.next = U, Ne.lanes |= Z, Da |= Z;
        z = z.next;
      } while (z !== null && z !== t);
      if (E === null ? h = o : E.next = y, !nn(o, e.memoizedState) && (vt = !0, X && (a = Fl, a !== null)))
        throw a;
      e.memoizedState = o, e.baseState = h, e.baseQueue = E, s.lastRenderedState = o;
    }
    return c === null && (s.lanes = 0), [e.memoizedState, s.dispatch];
  }
  function Kc(e) {
    var t = ht(), a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var s = a.dispatch, c = a.pending, o = t.memoizedState;
    if (c !== null) {
      a.pending = null;
      var h = c = c.next;
      do
        o = e(o, h.action), h = h.next;
      while (h !== c);
      nn(o, t.memoizedState) || (vt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), a.lastRenderedState = o;
    }
    return [o, s];
  }
  function Jm(e, t, a) {
    var s = Ne, c = ht(), o = Oe;
    if (o) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var h = !nn(
      (Ke || c).memoizedState,
      a
    );
    if (h && (c.memoizedState = a, vt = !0), c = c.queue, Zc(eh.bind(null, s, c, e), [
      e
    ]), c.getSnapshot !== t || h || gt !== null && gt.memoizedState.tag & 1) {
      if (s.flags |= 2048, Pl(
        9,
        { destroy: void 0 },
        Pm.bind(
          null,
          s,
          c,
          a,
          t
        ),
        null
      ), We === null) throw Error(u(349));
      o || (ta & 127) !== 0 || Wm(s, t, a);
    }
    return a;
  }
  function Wm(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = Ne.updateQueue, t === null ? (t = _r(), Ne.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Pm(e, t, a, s) {
    t.value = a, t.getSnapshot = s, th(t) && nh(e);
  }
  function eh(e, t, a) {
    return a(function() {
      th(t) && nh(e);
    });
  }
  function th(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !nn(e, a);
    } catch {
      return !0;
    }
  }
  function nh(e) {
    var t = rl(e, 2);
    t !== null && Pt(t, e, 2);
  }
  function Fc(e) {
    var t = Xt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), gl) {
        xa(!0);
        try {
          a();
        } finally {
          xa(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: na,
      lastRenderedState: e
    }, t;
  }
  function ah(e, t, a, s) {
    return e.baseState = a, Xc(
      e,
      Ke,
      typeof s == "function" ? s : na
    );
  }
  function Nb(e, t, a, s, c) {
    if (Tr(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var o = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(h) {
          o.listeners.push(h);
        }
      };
      R.T !== null ? a(!0) : o.isTransition = !1, s(o), a = t.pending, a === null ? (o.next = t.pending = o, lh(t, o)) : (o.next = a.next, t.pending = a.next = o);
    }
  }
  function lh(e, t) {
    var a = t.action, s = t.payload, c = e.state;
    if (t.isTransition) {
      var o = R.T, h = {};
      R.T = h;
      try {
        var y = a(c, s), E = R.S;
        E !== null && E(h, y), sh(e, t, y);
      } catch (z) {
        Qc(e, t, z);
      } finally {
        o !== null && h.types !== null && (o.types = h.types), R.T = o;
      }
    } else
      try {
        o = a(c, s), sh(e, t, o);
      } catch (z) {
        Qc(e, t, z);
      }
  }
  function sh(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(s) {
        ih(e, t, s);
      },
      function(s) {
        return Qc(e, t, s);
      }
    ) : ih(e, t, a);
  }
  function ih(e, t, a) {
    t.status = "fulfilled", t.value = a, rh(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, lh(e, a)));
  }
  function Qc(e, t, a) {
    var s = e.pending;
    if (e.pending = null, s !== null) {
      s = s.next;
      do
        t.status = "rejected", t.reason = a, rh(t), t = t.next;
      while (t !== s);
    }
    e.action = null;
  }
  function rh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function uh(e, t) {
    return t;
  }
  function ch(e, t) {
    if (Oe) {
      var a = We.formState;
      if (a !== null) {
        e: {
          var s = Ne;
          if (Oe) {
            if (nt) {
              t: {
                for (var c = nt, o = yn; c.nodeType !== 8; ) {
                  if (!o) {
                    c = null;
                    break t;
                  }
                  if (c = bn(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                o = c.data, c = o === "F!" || o === "F" ? c : null;
              }
              if (c) {
                nt = bn(
                  c.nextSibling
                ), s = c.data === "F!";
                break e;
              }
            }
            ja(s);
          }
          s = !1;
        }
        s && (t = a[0]);
      }
    }
    return a = Xt(), a.memoizedState = a.baseState = t, s = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: uh,
      lastRenderedState: t
    }, a.queue = s, a = Rh.bind(
      null,
      Ne,
      s
    ), s.dispatch = a, s = Fc(!1), o = eo.bind(
      null,
      Ne,
      !1,
      s.queue
    ), s = Xt(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, s.queue = c, a = Nb.bind(
      null,
      Ne,
      c,
      o,
      a
    ), c.dispatch = a, s.memoizedState = e, [t, a, !1];
  }
  function oh(e) {
    var t = ht();
    return dh(t, Ke, e);
  }
  function dh(e, t, a) {
    if (t = Xc(
      e,
      t,
      uh
    )[0], e = Nr(na)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var s = Xs(t);
      } catch (h) {
        throw h === Ql ? mr : h;
      }
    else s = t;
    t = ht();
    var c = t.queue, o = c.dispatch;
    return a !== t.memoizedState && (Ne.flags |= 2048, Pl(
      9,
      { destroy: void 0 },
      jb.bind(null, c, a),
      null
    )), [s, o, e];
  }
  function jb(e, t) {
    e.action = t;
  }
  function fh(e) {
    var t = ht(), a = Ke;
    if (a !== null)
      return dh(t, a, e);
    ht(), t = t.memoizedState, a = ht();
    var s = a.queue.dispatch;
    return a.memoizedState = e, [t, s, !1];
  }
  function Pl(e, t, a, s) {
    return e = { tag: e, create: a, deps: s, inst: t, next: null }, t = Ne.updateQueue, t === null && (t = _r(), Ne.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (s = a.next, a.next = e, e.next = s, t.lastEffect = e), e;
  }
  function mh() {
    return ht().memoizedState;
  }
  function jr(e, t, a, s) {
    var c = Xt();
    Ne.flags |= e, c.memoizedState = Pl(
      1 | t,
      { destroy: void 0 },
      a,
      s === void 0 ? null : s
    );
  }
  function Er(e, t, a, s) {
    var c = ht();
    s = s === void 0 ? null : s;
    var o = c.memoizedState.inst;
    Ke !== null && s !== null && qc(s, Ke.memoizedState.deps) ? c.memoizedState = Pl(t, o, a, s) : (Ne.flags |= e, c.memoizedState = Pl(
      1 | t,
      o,
      a,
      s
    ));
  }
  function hh(e, t) {
    jr(8390656, 8, e, t);
  }
  function Zc(e, t) {
    Er(2048, 8, e, t);
  }
  function Eb(e) {
    Ne.flags |= 4;
    var t = Ne.updateQueue;
    if (t === null)
      t = _r(), Ne.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function ph(e) {
    var t = ht().memoizedState;
    return Eb({ ref: t, nextImpl: e }), function() {
      if ((qe & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function gh(e, t) {
    return Er(4, 2, e, t);
  }
  function vh(e, t) {
    return Er(4, 4, e, t);
  }
  function yh(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function xh(e, t, a) {
    a = a != null ? a.concat([e]) : null, Er(4, 4, yh.bind(null, t, e), a);
  }
  function Ic() {
  }
  function bh(e, t) {
    var a = ht();
    t = t === void 0 ? null : t;
    var s = a.memoizedState;
    return t !== null && qc(t, s[1]) ? s[0] : (a.memoizedState = [e, t], e);
  }
  function _h(e, t) {
    var a = ht();
    t = t === void 0 ? null : t;
    var s = a.memoizedState;
    if (t !== null && qc(t, s[1]))
      return s[0];
    if (s = e(), gl) {
      xa(!0);
      try {
        e();
      } finally {
        xa(!1);
      }
    }
    return a.memoizedState = [s, t], s;
  }
  function Jc(e, t, a) {
    return a === void 0 || (ta & 1073741824) !== 0 && (Re & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Sp(), Ne.lanes |= e, Da |= e, a);
  }
  function Sh(e, t, a, s) {
    return nn(a, t) ? a : Il.current !== null ? (e = Jc(e, a, s), nn(e, t) || (vt = !0), e) : (ta & 42) === 0 || (ta & 1073741824) !== 0 && (Re & 261930) === 0 ? (vt = !0, e.memoizedState = a) : (e = Sp(), Ne.lanes |= e, Da |= e, t);
  }
  function Nh(e, t, a, s, c) {
    var o = Y.p;
    Y.p = o !== 0 && 8 > o ? o : 8;
    var h = R.T, y = {};
    R.T = y, eo(e, !1, t, a);
    try {
      var E = c(), z = R.S;
      if (z !== null && z(y, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var X = bb(
          E,
          s
        );
        Ks(
          e,
          t,
          X,
          cn(e)
        );
      } else
        Ks(
          e,
          t,
          s,
          cn(e)
        );
    } catch (Z) {
      Ks(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Z },
        cn()
      );
    } finally {
      Y.p = o, h !== null && y.types !== null && (h.types = y.types), R.T = h;
    }
  }
  function Tb() {
  }
  function Wc(e, t, a, s) {
    if (e.tag !== 5) throw Error(u(476));
    var c = jh(e).queue;
    Nh(
      e,
      c,
      t,
      ie,
      a === null ? Tb : function() {
        return Eh(e), a(s);
      }
    );
  }
  function jh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ie,
      baseState: ie,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: na,
        lastRenderedState: ie
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: na,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Eh(e) {
    var t = jh(e);
    t.next === null && (t = e.alternate.memoizedState), Ks(
      e,
      t.next.queue,
      {},
      cn()
    );
  }
  function Pc() {
    return Ut(ci);
  }
  function Th() {
    return ht().memoizedState;
  }
  function wh() {
    return ht().memoizedState;
  }
  function wb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = cn();
          e = wa(a);
          var s = Ra(t, e, a);
          s !== null && (Pt(s, t, a), $s(s, t, a)), t = { cache: Rc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rb(e, t, a) {
    var s = cn();
    a = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Tr(e) ? Ch(t, a) : (a = vc(e, t, a, s), a !== null && (Pt(a, e, s), Mh(a, t, s)));
  }
  function Rh(e, t, a) {
    var s = cn();
    Ks(e, t, a, s);
  }
  function Ks(e, t, a, s) {
    var c = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Tr(e)) Ch(t, c);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var h = t.lastRenderedState, y = o(h, a);
          if (c.hasEagerState = !0, c.eagerState = y, nn(y, h))
            return ir(e, t, c, 0), We === null && sr(), !1;
        } catch {
        } finally {
        }
      if (a = vc(e, t, c, s), a !== null)
        return Pt(a, e, s), Mh(a, t, s), !0;
    }
    return !1;
  }
  function eo(e, t, a, s) {
    if (s = {
      lane: 2,
      revertLane: Do(),
      gesture: null,
      action: s,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Tr(e)) {
      if (t) throw Error(u(479));
    } else
      t = vc(
        e,
        a,
        s,
        2
      ), t !== null && Pt(t, e, 2);
  }
  function Tr(e) {
    var t = e.alternate;
    return e === Ne || t !== null && t === Ne;
  }
  function Ch(e, t) {
    Jl = xr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Mh(e, t, a) {
    if ((a & 4194048) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, a |= s, t.lanes = a, zf(e, a);
    }
  }
  var Fs = {
    readContext: Ut,
    use: Sr,
    useCallback: ot,
    useContext: ot,
    useEffect: ot,
    useImperativeHandle: ot,
    useLayoutEffect: ot,
    useInsertionEffect: ot,
    useMemo: ot,
    useReducer: ot,
    useRef: ot,
    useState: ot,
    useDebugValue: ot,
    useDeferredValue: ot,
    useTransition: ot,
    useSyncExternalStore: ot,
    useId: ot,
    useHostTransitionStatus: ot,
    useFormState: ot,
    useActionState: ot,
    useOptimistic: ot,
    useMemoCache: ot,
    useCacheRefresh: ot
  };
  Fs.useEffectEvent = ot;
  var Ah = {
    readContext: Ut,
    use: Sr,
    useCallback: function(e, t) {
      return Xt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ut,
    useEffect: hh,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, jr(
        4194308,
        4,
        yh.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return jr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      jr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Xt();
      t = t === void 0 ? null : t;
      var s = e();
      if (gl) {
        xa(!0);
        try {
          e();
        } finally {
          xa(!1);
        }
      }
      return a.memoizedState = [s, t], s;
    },
    useReducer: function(e, t, a) {
      var s = Xt();
      if (a !== void 0) {
        var c = a(t);
        if (gl) {
          xa(!0);
          try {
            a(t);
          } finally {
            xa(!1);
          }
        }
      } else c = t;
      return s.memoizedState = s.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, s.queue = e, e = e.dispatch = Rb.bind(
        null,
        Ne,
        e
      ), [s.memoizedState, e];
    },
    useRef: function(e) {
      var t = Xt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Fc(e);
      var t = e.queue, a = Rh.bind(null, Ne, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Ic,
    useDeferredValue: function(e, t) {
      var a = Xt();
      return Jc(a, e, t);
    },
    useTransition: function() {
      var e = Fc(!1);
      return e = Nh.bind(
        null,
        Ne,
        e.queue,
        !0,
        !1
      ), Xt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var s = Ne, c = Xt();
      if (Oe) {
        if (a === void 0)
          throw Error(u(407));
        a = a();
      } else {
        if (a = t(), We === null)
          throw Error(u(349));
        (Re & 127) !== 0 || Wm(s, t, a);
      }
      c.memoizedState = a;
      var o = { value: a, getSnapshot: t };
      return c.queue = o, hh(eh.bind(null, s, o, e), [
        e
      ]), s.flags |= 2048, Pl(
        9,
        { destroy: void 0 },
        Pm.bind(
          null,
          s,
          o,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Xt(), t = We.identifierPrefix;
      if (Oe) {
        var a = Ln, s = Un;
        a = (s & ~(1 << 32 - tn(s) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = br++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = _b++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Pc,
    useFormState: ch,
    useActionState: ch,
    useOptimistic: function(e) {
      var t = Xt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = eo.bind(
        null,
        Ne,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Vc,
    useCacheRefresh: function() {
      return Xt().memoizedState = wb.bind(
        null,
        Ne
      );
    },
    useEffectEvent: function(e) {
      var t = Xt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((qe & 2) !== 0)
          throw Error(u(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, to = {
    readContext: Ut,
    use: Sr,
    useCallback: bh,
    useContext: Ut,
    useEffect: Zc,
    useImperativeHandle: xh,
    useInsertionEffect: gh,
    useLayoutEffect: vh,
    useMemo: _h,
    useReducer: Nr,
    useRef: mh,
    useState: function() {
      return Nr(na);
    },
    useDebugValue: Ic,
    useDeferredValue: function(e, t) {
      var a = ht();
      return Sh(
        a,
        Ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Nr(na)[0], t = ht().memoizedState;
      return [
        typeof e == "boolean" ? e : Xs(e),
        t
      ];
    },
    useSyncExternalStore: Jm,
    useId: Th,
    useHostTransitionStatus: Pc,
    useFormState: oh,
    useActionState: oh,
    useOptimistic: function(e, t) {
      var a = ht();
      return ah(a, Ke, e, t);
    },
    useMemoCache: Vc,
    useCacheRefresh: wh
  };
  to.useEffectEvent = ph;
  var Oh = {
    readContext: Ut,
    use: Sr,
    useCallback: bh,
    useContext: Ut,
    useEffect: Zc,
    useImperativeHandle: xh,
    useInsertionEffect: gh,
    useLayoutEffect: vh,
    useMemo: _h,
    useReducer: Kc,
    useRef: mh,
    useState: function() {
      return Kc(na);
    },
    useDebugValue: Ic,
    useDeferredValue: function(e, t) {
      var a = ht();
      return Ke === null ? Jc(a, e, t) : Sh(
        a,
        Ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Kc(na)[0], t = ht().memoizedState;
      return [
        typeof e == "boolean" ? e : Xs(e),
        t
      ];
    },
    useSyncExternalStore: Jm,
    useId: Th,
    useHostTransitionStatus: Pc,
    useFormState: fh,
    useActionState: fh,
    useOptimistic: function(e, t) {
      var a = ht();
      return Ke !== null ? ah(a, Ke, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Vc,
    useCacheRefresh: wh
  };
  Oh.useEffectEvent = ph;
  function no(e, t, a, s) {
    t = e.memoizedState, a = a(s, t), a = a == null ? t : b({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var ao = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var s = cn(), c = wa(s);
      c.payload = t, a != null && (c.callback = a), t = Ra(e, c, s), t !== null && (Pt(t, e, s), $s(t, e, s));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var s = cn(), c = wa(s);
      c.tag = 1, c.payload = t, a != null && (c.callback = a), t = Ra(e, c, s), t !== null && (Pt(t, e, s), $s(t, e, s));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = cn(), s = wa(a);
      s.tag = 2, t != null && (s.callback = t), t = Ra(e, s, a), t !== null && (Pt(t, e, a), $s(t, e, a));
    }
  };
  function Dh(e, t, a, s, c, o, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, o, h) : t.prototype && t.prototype.isPureReactComponent ? !Ds(a, s) || !Ds(c, o) : !0;
  }
  function kh(e, t, a, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, s), t.state !== e && ao.enqueueReplaceState(t, t.state, null);
  }
  function vl(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var s in t)
        s !== "ref" && (a[s] = t[s]);
    }
    if (e = e.defaultProps) {
      a === t && (a = b({}, a));
      for (var c in e)
        a[c] === void 0 && (a[c] = e[c]);
    }
    return a;
  }
  function zh(e) {
    lr(e);
  }
  function Uh(e) {
    console.error(e);
  }
  function Lh(e) {
    lr(e);
  }
  function wr(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function Bh(e, t, a) {
    try {
      var s = e.onCaughtError;
      s(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function lo(e, t, a) {
    return a = wa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      wr(e, t);
    }, a;
  }
  function qh(e) {
    return e = wa(e), e.tag = 3, e;
  }
  function Hh(e, t, a, s) {
    var c = a.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var o = s.value;
      e.payload = function() {
        return c(o);
      }, e.callback = function() {
        Bh(t, a, s);
      };
    }
    var h = a.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      Bh(t, a, s), typeof c != "function" && (ka === null ? ka = /* @__PURE__ */ new Set([this]) : ka.add(this));
      var y = s.stack;
      this.componentDidCatch(s.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function Cb(e, t, a, s, c) {
    if (a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
      if (t = a.alternate, t !== null && Xl(
        t,
        a,
        c,
        !0
      ), a = ln.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return xn === null ? qr() : a.alternate === null && dt === 0 && (dt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = c, s === hr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([s]) : t.add(s), Mo(e, s, c)), !1;
          case 22:
            return a.flags |= 65536, s === hr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([s])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([s]) : a.add(s)), Mo(e, s, c)), !1;
        }
        throw Error(u(435, a.tag));
      }
      return Mo(e, s, c), qr(), !1;
    }
    if (Oe)
      return t = ln.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, s !== Nc && (e = Error(u(422), { cause: s }), Us(pn(e, a)))) : (s !== Nc && (t = Error(u(423), {
        cause: s
      }), Us(
        pn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, s = pn(s, a), c = lo(
        e.stateNode,
        s,
        c
      ), kc(e, c), dt !== 4 && (dt = 2)), !1;
    var o = Error(u(520), { cause: s });
    if (o = pn(o, a), ti === null ? ti = [o] : ti.push(o), dt !== 4 && (dt = 2), t === null) return !0;
    s = pn(s, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = c & -c, a.lanes |= e, e = lo(a.stateNode, s, e), kc(a, e), !1;
        case 1:
          if (t = a.type, o = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (ka === null || !ka.has(o))))
            return a.flags |= 65536, c &= -c, a.lanes |= c, c = qh(c), Hh(
              c,
              e,
              a,
              s
            ), kc(a, c), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var so = Error(u(461)), vt = !1;
  function Lt(e, t, a, s) {
    t.child = e === null ? Vm(t, null, a, s) : pl(
      t,
      e.child,
      a,
      s
    );
  }
  function $h(e, t, a, s, c) {
    a = a.render;
    var o = t.ref;
    if ("ref" in s) {
      var h = {};
      for (var y in s)
        y !== "ref" && (h[y] = s[y]);
    } else h = s;
    return dl(t), s = Hc(
      e,
      t,
      a,
      h,
      o,
      c
    ), y = $c(), e !== null && !vt ? (Gc(e, t, c), aa(e, t, c)) : (Oe && y && _c(t), t.flags |= 1, Lt(e, t, s, c), t.child);
  }
  function Gh(e, t, a, s, c) {
    if (e === null) {
      var o = a.type;
      return typeof o == "function" && !yc(o) && o.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = o, Yh(
        e,
        t,
        o,
        s,
        c
      )) : (e = ur(
        a.type,
        null,
        s,
        t,
        t.mode,
        c
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !ho(e, c)) {
      var h = o.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ds, a(h, s) && e.ref === t.ref)
        return aa(e, t, c);
    }
    return t.flags |= 1, e = Jn(o, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yh(e, t, a, s, c) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Ds(o, s) && e.ref === t.ref)
        if (vt = !1, t.pendingProps = s = o, ho(e, c))
          (e.flags & 131072) !== 0 && (vt = !0);
        else
          return t.lanes = e.lanes, aa(e, t, c);
    }
    return io(
      e,
      t,
      a,
      s,
      c
    );
  }
  function Vh(e, t, a, s) {
    var c = s.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), s.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | a : a, e !== null) {
          for (s = t.child = e.child, c = 0; s !== null; )
            c = c | s.lanes | s.childLanes, s = s.sibling;
          s = c & ~o;
        } else s = 0, t.child = null;
        return Xh(
          e,
          t,
          o,
          a,
          s
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && fr(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? Fm(t, o) : Uc(), Qm(t);
      else
        return s = t.lanes = 536870912, Xh(
          e,
          t,
          o !== null ? o.baseLanes | a : a,
          a,
          s
        );
    } else
      o !== null ? (fr(t, o.cachePool), Fm(t, o), Ma(), t.memoizedState = null) : (e !== null && fr(t, null), Uc(), Ma());
    return Lt(e, t, c, a), t.child;
  }
  function Qs(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Xh(e, t, a, s, c) {
    var o = Mc();
    return o = o === null ? null : { parent: pt._currentValue, pool: o }, t.memoizedState = {
      baseLanes: a,
      cachePool: o
    }, e !== null && fr(t, null), Uc(), Qm(t), e !== null && Xl(e, t, s, !0), t.childLanes = c, null;
  }
  function Rr(e, t) {
    return t = Mr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Kh(e, t, a) {
    return pl(t, e.child, null, a), e = Rr(t, t.pendingProps), e.flags |= 2, sn(t), t.memoizedState = null, e;
  }
  function Mb(e, t, a) {
    var s = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Oe) {
        if (s.mode === "hidden")
          return e = Rr(t, s), t.lanes = 536870912, Qs(null, e);
        if (Bc(t), (e = nt) ? (e = lg(
          e,
          yn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Sa !== null ? { id: Un, overflow: Ln } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Cm(e), a.return = t, t.child = a, zt = t, nt = null)) : e = null, e === null) throw ja(t);
        return t.lanes = 536870912, null;
      }
      return Rr(t, s);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var h = o.dehydrated;
      if (Bc(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = Kh(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (vt || Xl(e, t, a, !1), c = (a & e.childLanes) !== 0, vt || c) {
        if (s = We, s !== null && (h = Uf(s, a), h !== 0 && h !== o.retryLane))
          throw o.retryLane = h, rl(e, h), Pt(s, e, h), so;
        qr(), t = Kh(
          e,
          t,
          a
        );
      } else
        e = o.treeContext, nt = bn(h.nextSibling), zt = t, Oe = !0, Na = null, yn = !1, e !== null && Om(t, e), t = Rr(t, s), t.flags |= 4096;
      return t;
    }
    return e = Jn(e.child, {
      mode: s.mode,
      children: s.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Cr(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function io(e, t, a, s, c) {
    return dl(t), a = Hc(
      e,
      t,
      a,
      s,
      void 0,
      c
    ), s = $c(), e !== null && !vt ? (Gc(e, t, c), aa(e, t, c)) : (Oe && s && _c(t), t.flags |= 1, Lt(e, t, a, c), t.child);
  }
  function Fh(e, t, a, s, c, o) {
    return dl(t), t.updateQueue = null, a = Im(
      t,
      s,
      a,
      c
    ), Zm(e), s = $c(), e !== null && !vt ? (Gc(e, t, o), aa(e, t, o)) : (Oe && s && _c(t), t.flags |= 1, Lt(e, t, a, o), t.child);
  }
  function Qh(e, t, a, s, c) {
    if (dl(t), t.stateNode === null) {
      var o = $l, h = a.contextType;
      typeof h == "object" && h !== null && (o = Ut(h)), o = new a(s, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = ao, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = s, o.state = t.memoizedState, o.refs = {}, Oc(t), h = a.contextType, o.context = typeof h == "object" && h !== null ? Ut(h) : $l, o.state = t.memoizedState, h = a.getDerivedStateFromProps, typeof h == "function" && (no(
        t,
        a,
        h,
        s
      ), o.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (h = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), h !== o.state && ao.enqueueReplaceState(o, o.state, null), Ys(t, s, o, c), Gs(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), s = !0;
    } else if (e === null) {
      o = t.stateNode;
      var y = t.memoizedProps, E = vl(a, y);
      o.props = E;
      var z = o.context, X = a.contextType;
      h = $l, typeof X == "object" && X !== null && (h = Ut(X));
      var Z = a.getDerivedStateFromProps;
      X = typeof Z == "function" || typeof o.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, X || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (y || z !== h) && kh(
        t,
        o,
        s,
        h
      ), Ta = !1;
      var U = t.memoizedState;
      o.state = U, Ys(t, s, o, c), Gs(), z = t.memoizedState, y || U !== z || Ta ? (typeof Z == "function" && (no(
        t,
        a,
        Z,
        s
      ), z = t.memoizedState), (E = Ta || Dh(
        t,
        a,
        E,
        s,
        U,
        z,
        h
      )) ? (X || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = z), o.props = s, o.state = z, o.context = h, s = E) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      o = t.stateNode, Dc(e, t), h = t.memoizedProps, X = vl(a, h), o.props = X, Z = t.pendingProps, U = o.context, z = a.contextType, E = $l, typeof z == "object" && z !== null && (E = Ut(z)), y = a.getDerivedStateFromProps, (z = typeof y == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (h !== Z || U !== E) && kh(
        t,
        o,
        s,
        E
      ), Ta = !1, U = t.memoizedState, o.state = U, Ys(t, s, o, c), Gs();
      var H = t.memoizedState;
      h !== Z || U !== H || Ta || e !== null && e.dependencies !== null && or(e.dependencies) ? (typeof y == "function" && (no(
        t,
        a,
        y,
        s
      ), H = t.memoizedState), (X = Ta || Dh(
        t,
        a,
        X,
        s,
        U,
        H,
        E
      ) || e !== null && e.dependencies !== null && or(e.dependencies)) ? (z || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(s, H, E), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        s,
        H,
        E
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = H), o.props = s, o.state = H, o.context = E, s = X) : (typeof o.componentDidUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return o = s, Cr(e, t), s = (t.flags & 128) !== 0, o || s ? (o = t.stateNode, a = s && typeof a.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && s ? (t.child = pl(
      t,
      e.child,
      null,
      c
    ), t.child = pl(
      t,
      null,
      a,
      c
    )) : Lt(e, t, a, c), t.memoizedState = o.state, e = t.child) : e = aa(
      e,
      t,
      c
    ), e;
  }
  function Zh(e, t, a, s) {
    return cl(), t.flags |= 256, Lt(e, t, a, s), t.child;
  }
  var ro = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function uo(e) {
    return { baseLanes: e, cachePool: Bm() };
  }
  function co(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= un), e;
  }
  function Ih(e, t, a) {
    var s = t.pendingProps, c = !1, o = (t.flags & 128) !== 0, h;
    if ((h = o) || (h = e !== null && e.memoizedState === null ? !1 : (mt.current & 2) !== 0), h && (c = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Oe) {
        if (c ? Ca(t) : Ma(), (e = nt) ? (e = lg(
          e,
          yn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Sa !== null ? { id: Un, overflow: Ln } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Cm(e), a.return = t, t.child = a, zt = t, nt = null)) : e = null, e === null) throw ja(t);
        return Ko(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var y = s.children;
      return s = s.fallback, c ? (Ma(), c = t.mode, y = Mr(
        { mode: "hidden", children: y },
        c
      ), s = ul(
        s,
        c,
        a,
        null
      ), y.return = t, s.return = t, y.sibling = s, t.child = y, s = t.child, s.memoizedState = uo(a), s.childLanes = co(
        e,
        h,
        a
      ), t.memoizedState = ro, Qs(null, s)) : (Ca(t), oo(t, y));
    }
    var E = e.memoizedState;
    if (E !== null && (y = E.dehydrated, y !== null)) {
      if (o)
        t.flags & 256 ? (Ca(t), t.flags &= -257, t = fo(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (Ma(), t.child = e.child, t.flags |= 128, t = null) : (Ma(), y = s.fallback, c = t.mode, s = Mr(
          { mode: "visible", children: s.children },
          c
        ), y = ul(
          y,
          c,
          a,
          null
        ), y.flags |= 2, s.return = t, y.return = t, s.sibling = y, t.child = s, pl(
          t,
          e.child,
          null,
          a
        ), s = t.child, s.memoizedState = uo(a), s.childLanes = co(
          e,
          h,
          a
        ), t.memoizedState = ro, t = Qs(null, s));
      else if (Ca(t), Ko(y)) {
        if (h = y.nextSibling && y.nextSibling.dataset, h) var z = h.dgst;
        h = z, s = Error(u(419)), s.stack = "", s.digest = h, Us({ value: s, source: null, stack: null }), t = fo(
          e,
          t,
          a
        );
      } else if (vt || Xl(e, t, a, !1), h = (a & e.childLanes) !== 0, vt || h) {
        if (h = We, h !== null && (s = Uf(h, a), s !== 0 && s !== E.retryLane))
          throw E.retryLane = s, rl(e, s), Pt(h, e, s), so;
        Xo(y) || qr(), t = fo(
          e,
          t,
          a
        );
      } else
        Xo(y) ? (t.flags |= 192, t.child = e.child, t = null) : (e = E.treeContext, nt = bn(
          y.nextSibling
        ), zt = t, Oe = !0, Na = null, yn = !1, e !== null && Om(t, e), t = oo(
          t,
          s.children
        ), t.flags |= 4096);
      return t;
    }
    return c ? (Ma(), y = s.fallback, c = t.mode, E = e.child, z = E.sibling, s = Jn(E, {
      mode: "hidden",
      children: s.children
    }), s.subtreeFlags = E.subtreeFlags & 65011712, z !== null ? y = Jn(
      z,
      y
    ) : (y = ul(
      y,
      c,
      a,
      null
    ), y.flags |= 2), y.return = t, s.return = t, s.sibling = y, t.child = s, Qs(null, s), s = t.child, y = e.child.memoizedState, y === null ? y = uo(a) : (c = y.cachePool, c !== null ? (E = pt._currentValue, c = c.parent !== E ? { parent: E, pool: E } : c) : c = Bm(), y = {
      baseLanes: y.baseLanes | a,
      cachePool: c
    }), s.memoizedState = y, s.childLanes = co(
      e,
      h,
      a
    ), t.memoizedState = ro, Qs(e.child, s)) : (Ca(t), a = e.child, e = a.sibling, a = Jn(a, {
      mode: "visible",
      children: s.children
    }), a.return = t, a.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function oo(e, t) {
    return t = Mr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Mr(e, t) {
    return e = an(22, e, null, t), e.lanes = 0, e;
  }
  function fo(e, t, a) {
    return pl(t, e.child, null, a), e = oo(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Jh(e, t, a) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Tc(e.return, t, a);
  }
  function mo(e, t, a, s, c, o) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: s,
      tail: a,
      tailMode: c,
      treeForkCount: o
    } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = s, h.tail = a, h.tailMode = c, h.treeForkCount = o);
  }
  function Wh(e, t, a) {
    var s = t.pendingProps, c = s.revealOrder, o = s.tail;
    s = s.children;
    var h = mt.current, y = (h & 2) !== 0;
    if (y ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, ae(mt, h), Lt(e, t, s, a), s = Oe ? zs : 0, !y && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Jh(e, a, t);
        else if (e.tag === 19)
          Jh(e, a, t);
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
    switch (c) {
      case "forwards":
        for (a = t.child, c = null; a !== null; )
          e = a.alternate, e !== null && yr(e) === null && (c = a), a = a.sibling;
        a = c, a === null ? (c = t.child, t.child = null) : (c = a.sibling, a.sibling = null), mo(
          t,
          !1,
          c,
          a,
          o,
          s
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, c = t.child, t.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && yr(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = a, a = c, c = e;
        }
        mo(
          t,
          !0,
          a,
          null,
          o,
          s
        );
        break;
      case "together":
        mo(
          t,
          !1,
          null,
          null,
          void 0,
          s
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function aa(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Da |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Xl(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, a = Jn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Jn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function ho(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && or(e)));
  }
  function Ab(e, t, a) {
    switch (t.tag) {
      case 3:
        re(t, t.stateNode.containerInfo), Ea(t, pt, e.memoizedState.cache), cl();
        break;
      case 27:
      case 5:
        Ae(t);
        break;
      case 4:
        re(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ea(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Bc(t), null;
        break;
      case 13:
        var s = t.memoizedState;
        if (s !== null)
          return s.dehydrated !== null ? (Ca(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Ih(e, t, a) : (Ca(t), e = aa(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        Ca(t);
        break;
      case 19:
        var c = (e.flags & 128) !== 0;
        if (s = (a & t.childLanes) !== 0, s || (Xl(
          e,
          t,
          a,
          !1
        ), s = (a & t.childLanes) !== 0), c) {
          if (s)
            return Wh(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), ae(mt, mt.current), s) break;
        return null;
      case 22:
        return t.lanes = 0, Vh(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Ea(t, pt, e.memoizedState.cache);
    }
    return aa(e, t, a);
  }
  function Ph(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        vt = !0;
      else {
        if (!ho(e, a) && (t.flags & 128) === 0)
          return vt = !1, Ab(
            e,
            t,
            a
          );
        vt = (e.flags & 131072) !== 0;
      }
    else
      vt = !1, Oe && (t.flags & 1048576) !== 0 && Am(t, zs, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var s = t.pendingProps;
          if (e = ml(t.elementType), t.type = e, typeof e == "function")
            yc(e) ? (s = vl(e, s), t.tag = 1, t = Qh(
              null,
              t,
              e,
              s,
              a
            )) : (t.tag = 0, t = io(
              null,
              t,
              e,
              s,
              a
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === M) {
                t.tag = 11, t = $h(
                  null,
                  t,
                  e,
                  s,
                  a
                );
                break e;
              } else if (c === ee) {
                t.tag = 14, t = Gh(
                  null,
                  t,
                  e,
                  s,
                  a
                );
                break e;
              }
            }
            throw t = J(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return io(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return s = t.type, c = vl(
          s,
          t.pendingProps
        ), Qh(
          e,
          t,
          s,
          c,
          a
        );
      case 3:
        e: {
          if (re(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          s = t.pendingProps;
          var o = t.memoizedState;
          c = o.element, Dc(e, t), Ys(t, s, null, a);
          var h = t.memoizedState;
          if (s = h.cache, Ea(t, pt, s), s !== o.cache && wc(
            t,
            [pt],
            a,
            !0
          ), Gs(), s = h.element, o.isDehydrated)
            if (o = {
              element: s,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = Zh(
                e,
                t,
                s,
                a
              );
              break e;
            } else if (s !== c) {
              c = pn(
                Error(u(424)),
                t
              ), Us(c), t = Zh(
                e,
                t,
                s,
                a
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
              for (nt = bn(e.firstChild), zt = t, Oe = !0, Na = null, yn = !0, a = Vm(
                t,
                null,
                s,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (cl(), s === c) {
              t = aa(
                e,
                t,
                a
              );
              break e;
            }
            Lt(e, t, s, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Cr(e, t), e === null ? (a = og(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Oe || (a = t.type, e = t.pendingProps, s = Kr(
          le.current
        ).createElement(a), s[kt] = t, s[Ft] = e, Bt(s, a, e), Et(s), t.stateNode = s) : t.memoizedState = og(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ae(t), e === null && Oe && (s = t.stateNode = rg(
          t.type,
          t.pendingProps,
          le.current
        ), zt = t, yn = !0, c = nt, Ba(t.type) ? (Fo = c, nt = bn(s.firstChild)) : nt = c), Lt(
          e,
          t,
          t.pendingProps.children,
          a
        ), Cr(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Oe && ((c = s = nt) && (s = r1(
          s,
          t.type,
          t.pendingProps,
          yn
        ), s !== null ? (t.stateNode = s, zt = t, nt = bn(s.firstChild), yn = !1, c = !0) : c = !1), c || ja(t)), Ae(t), c = t.type, o = t.pendingProps, h = e !== null ? e.memoizedProps : null, s = o.children, Go(c, o) ? s = null : h !== null && Go(c, h) && (t.flags |= 32), t.memoizedState !== null && (c = Hc(
          e,
          t,
          Sb,
          null,
          null,
          a
        ), ci._currentValue = c), Cr(e, t), Lt(e, t, s, a), t.child;
      case 6:
        return e === null && Oe && ((e = a = nt) && (a = u1(
          a,
          t.pendingProps,
          yn
        ), a !== null ? (t.stateNode = a, zt = t, nt = null, e = !0) : e = !1), e || ja(t)), null;
      case 13:
        return Ih(e, t, a);
      case 4:
        return re(
          t,
          t.stateNode.containerInfo
        ), s = t.pendingProps, e === null ? t.child = pl(
          t,
          null,
          s,
          a
        ) : Lt(e, t, s, a), t.child;
      case 11:
        return $h(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return Lt(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return Lt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Lt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return s = t.pendingProps, Ea(t, t.type, s.value), Lt(e, t, s.children, a), t.child;
      case 9:
        return c = t.type._context, s = t.pendingProps.children, dl(t), c = Ut(c), s = s(c), t.flags |= 1, Lt(e, t, s, a), t.child;
      case 14:
        return Gh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Yh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Wh(e, t, a);
      case 31:
        return Mb(e, t, a);
      case 22:
        return Vh(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return dl(t), s = Ut(pt), e === null ? (c = Mc(), c === null && (c = We, o = Rc(), c.pooledCache = o, o.refCount++, o !== null && (c.pooledCacheLanes |= a), c = o), t.memoizedState = { parent: s, cache: c }, Oc(t), Ea(t, pt, c)) : ((e.lanes & a) !== 0 && (Dc(e, t), Ys(t, null, null, a), Gs()), c = e.memoizedState, o = t.memoizedState, c.parent !== s ? (c = { parent: s, cache: s }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), Ea(t, pt, s)) : (s = o.cache, Ea(t, pt, s), s !== c.cache && wc(
          t,
          [pt],
          a,
          !0
        ))), Lt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function la(e) {
    e.flags |= 4;
  }
  function po(e, t, a, s, c) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Tp()) e.flags |= 8192;
        else
          throw hl = hr, Ac;
    } else e.flags &= -16777217;
  }
  function ep(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !pg(t))
      if (Tp()) e.flags |= 8192;
      else
        throw hl = hr, Ac;
  }
  function Ar(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Df() : 536870912, e.lanes |= t, as |= t);
  }
  function Zs(e, t) {
    if (!Oe)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var s = null; a !== null; )
            a.alternate !== null && (s = a), a = a.sibling;
          s === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
      }
  }
  function at(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, s = 0;
    if (t)
      for (var c = e.child; c !== null; )
        a |= c.lanes | c.childLanes, s |= c.subtreeFlags & 65011712, s |= c.flags & 65011712, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        a |= c.lanes | c.childLanes, s |= c.subtreeFlags, s |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= s, e.childLanes = a, t;
  }
  function Ob(e, t, a) {
    var s = t.pendingProps;
    switch (Sc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return at(t), null;
      case 1:
        return at(t), null;
      case 3:
        return a = t.stateNode, s = null, e !== null && (s = e.memoizedState.cache), t.memoizedState.cache !== s && (t.flags |= 2048), ea(pt), be(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Vl(t) ? la(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, jc())), at(t), null;
      case 26:
        var c = t.type, o = t.memoizedState;
        return e === null ? (la(t), o !== null ? (at(t), ep(t, o)) : (at(t), po(
          t,
          c,
          null,
          s,
          a
        ))) : o ? o !== e.memoizedState ? (la(t), at(t), ep(t, o)) : (at(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== s && la(t), at(t), po(
          t,
          c,
          e,
          s,
          a
        )), null;
      case 27:
        if (At(t), a = le.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== s && la(t);
        else {
          if (!s) {
            if (t.stateNode === null)
              throw Error(u(166));
            return at(t), null;
          }
          e = W.current, Vl(t) ? Dm(t) : (e = rg(c, s, a), t.stateNode = e, la(t));
        }
        return at(t), null;
      case 5:
        if (At(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== s && la(t);
        else {
          if (!s) {
            if (t.stateNode === null)
              throw Error(u(166));
            return at(t), null;
          }
          if (o = W.current, Vl(t))
            Dm(t);
          else {
            var h = Kr(
              le.current
            );
            switch (o) {
              case 1:
                o = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                o = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    o = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    o = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    o = h.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof s.is == "string" ? h.createElement("select", {
                      is: s.is
                    }) : h.createElement("select"), s.multiple ? o.multiple = !0 : s.size && (o.size = s.size);
                    break;
                  default:
                    o = typeof s.is == "string" ? h.createElement(c, { is: s.is }) : h.createElement(c);
                }
            }
            o[kt] = t, o[Ft] = s;
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                o.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                h.child.return = h, h = h.child;
                continue;
              }
              if (h === t) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === t)
                  break e;
                h = h.return;
              }
              h.sibling.return = h.return, h = h.sibling;
            }
            t.stateNode = o;
            e: switch (Bt(o, c, s), c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                s = !!s.autoFocus;
                break e;
              case "img":
                s = !0;
                break e;
              default:
                s = !1;
            }
            s && la(t);
          }
        }
        return at(t), po(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== s && la(t);
        else {
          if (typeof s != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = le.current, Vl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, s = null, c = zt, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  s = c.memoizedProps;
              }
            e[kt] = t, e = !!(e.nodeValue === a || s !== null && s.suppressHydrationWarning === !0 || Ip(e.nodeValue, a)), e || ja(t, !0);
          } else
            e = Kr(e).createTextNode(
              s
            ), e[kt] = t, t.stateNode = e;
        }
        return at(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (s = Vl(t), a !== null) {
            if (e === null) {
              if (!s) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[kt] = t;
            } else
              cl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), e = !1;
          } else
            a = jc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (sn(t), t) : (sn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return at(t), null;
      case 13:
        if (s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = Vl(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(u(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(u(317));
              c[kt] = t;
            } else
              cl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), c = !1;
          } else
            c = jc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (sn(t), t) : (sn(t), null);
        }
        return sn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = s !== null, e = e !== null && e.memoizedState !== null, a && (s = t.child, c = null, s.alternate !== null && s.alternate.memoizedState !== null && s.alternate.memoizedState.cachePool !== null && (c = s.alternate.memoizedState.cachePool.pool), o = null, s.memoizedState !== null && s.memoizedState.cachePool !== null && (o = s.memoizedState.cachePool.pool), o !== c && (s.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), Ar(t, t.updateQueue), at(t), null);
      case 4:
        return be(), e === null && Lo(t.stateNode.containerInfo), at(t), null;
      case 10:
        return ea(t.type), at(t), null;
      case 19:
        if (L(mt), s = t.memoizedState, s === null) return at(t), null;
        if (c = (t.flags & 128) !== 0, o = s.rendering, o === null)
          if (c) Zs(s, !1);
          else {
            if (dt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = yr(e), o !== null) {
                  for (t.flags |= 128, Zs(s, !1), e = o.updateQueue, t.updateQueue = e, Ar(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Rm(a, e), a = a.sibling;
                  return ae(
                    mt,
                    mt.current & 1 | 2
                  ), Oe && Wn(t, s.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            s.tail !== null && He() > Ur && (t.flags |= 128, c = !0, Zs(s, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = yr(o), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, Ar(t, e), Zs(s, !0), s.tail === null && s.tailMode === "hidden" && !o.alternate && !Oe)
                return at(t), null;
            } else
              2 * He() - s.renderingStartTime > Ur && a !== 536870912 && (t.flags |= 128, c = !0, Zs(s, !1), t.lanes = 4194304);
          s.isBackwards ? (o.sibling = t.child, t.child = o) : (e = s.last, e !== null ? e.sibling = o : t.child = o, s.last = o);
        }
        return s.tail !== null ? (e = s.tail, s.rendering = e, s.tail = e.sibling, s.renderingStartTime = He(), e.sibling = null, a = mt.current, ae(
          mt,
          c ? a & 1 | 2 : a & 1
        ), Oe && Wn(t, s.treeForkCount), e) : (at(t), null);
      case 22:
      case 23:
        return sn(t), Lc(), s = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== s && (t.flags |= 8192) : s && (t.flags |= 8192), s ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (at(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : at(t), a = t.updateQueue, a !== null && Ar(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), s = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), s !== a && (t.flags |= 2048), e !== null && L(fl), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ea(pt), at(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function Db(e, t) {
    switch (Sc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ea(pt), be(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return At(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (sn(t), t.alternate === null)
            throw Error(u(340));
          cl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (sn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          cl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return L(mt), null;
      case 4:
        return be(), null;
      case 10:
        return ea(t.type), null;
      case 22:
      case 23:
        return sn(t), Lc(), e !== null && L(fl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ea(pt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function tp(e, t) {
    switch (Sc(t), t.tag) {
      case 3:
        ea(pt), be();
        break;
      case 26:
      case 27:
      case 5:
        At(t);
        break;
      case 4:
        be();
        break;
      case 31:
        t.memoizedState !== null && sn(t);
        break;
      case 13:
        sn(t);
        break;
      case 19:
        L(mt);
        break;
      case 10:
        ea(t.type);
        break;
      case 22:
      case 23:
        sn(t), Lc(), e !== null && L(fl);
        break;
      case 24:
        ea(pt);
    }
  }
  function Is(e, t) {
    try {
      var a = t.updateQueue, s = a !== null ? a.lastEffect : null;
      if (s !== null) {
        var c = s.next;
        a = c;
        do {
          if ((a.tag & e) === e) {
            s = void 0;
            var o = a.create, h = a.inst;
            s = o(), h.destroy = s;
          }
          a = a.next;
        } while (a !== c);
      }
    } catch (y) {
      Ge(t, t.return, y);
    }
  }
  function Aa(e, t, a) {
    try {
      var s = t.updateQueue, c = s !== null ? s.lastEffect : null;
      if (c !== null) {
        var o = c.next;
        s = o;
        do {
          if ((s.tag & e) === e) {
            var h = s.inst, y = h.destroy;
            if (y !== void 0) {
              h.destroy = void 0, c = t;
              var E = a, z = y;
              try {
                z();
              } catch (X) {
                Ge(
                  c,
                  E,
                  X
                );
              }
            }
          }
          s = s.next;
        } while (s !== o);
      }
    } catch (X) {
      Ge(t, t.return, X);
    }
  }
  function np(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Km(t, a);
      } catch (s) {
        Ge(e, e.return, s);
      }
    }
  }
  function ap(e, t, a) {
    a.props = vl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (s) {
      Ge(e, t, s);
    }
  }
  function Js(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var s = e.stateNode;
            break;
          case 30:
            s = e.stateNode;
            break;
          default:
            s = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(s) : a.current = s;
      }
    } catch (c) {
      Ge(e, t, c);
    }
  }
  function Bn(e, t) {
    var a = e.ref, s = e.refCleanup;
    if (a !== null)
      if (typeof s == "function")
        try {
          s();
        } catch (c) {
          Ge(e, t, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (c) {
          Ge(e, t, c);
        }
      else a.current = null;
  }
  function lp(e) {
    var t = e.type, a = e.memoizedProps, s = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && s.focus();
          break e;
        case "img":
          a.src ? s.src = a.src : a.srcSet && (s.srcset = a.srcSet);
      }
    } catch (c) {
      Ge(e, e.return, c);
    }
  }
  function go(e, t, a) {
    try {
      var s = e.stateNode;
      t1(s, e.type, a, t), s[Ft] = t;
    } catch (c) {
      Ge(e, e.return, c);
    }
  }
  function sp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ba(e.type) || e.tag === 4;
  }
  function vo(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || sp(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ba(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function yo(e, t, a) {
    var s = e.tag;
    if (s === 5 || s === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Zn));
    else if (s !== 4 && (s === 27 && Ba(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (yo(e, t, a), e = e.sibling; e !== null; )
        yo(e, t, a), e = e.sibling;
  }
  function Or(e, t, a) {
    var s = e.tag;
    if (s === 5 || s === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (s !== 4 && (s === 27 && Ba(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (Or(e, t, a), e = e.sibling; e !== null; )
        Or(e, t, a), e = e.sibling;
  }
  function ip(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var s = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      Bt(t, s, a), t[kt] = e, t[Ft] = a;
    } catch (o) {
      Ge(e, e.return, o);
    }
  }
  var sa = !1, yt = !1, xo = !1, rp = typeof WeakSet == "function" ? WeakSet : Set, Tt = null;
  function kb(e, t) {
    if (e = e.containerInfo, Ho = Pr, e = xm(e), dc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var s = a.getSelection && a.getSelection();
          if (s && s.rangeCount !== 0) {
            a = s.anchorNode;
            var c = s.anchorOffset, o = s.focusNode;
            s = s.focusOffset;
            try {
              a.nodeType, o.nodeType;
            } catch {
              a = null;
              break e;
            }
            var h = 0, y = -1, E = -1, z = 0, X = 0, Z = e, U = null;
            t: for (; ; ) {
              for (var H; Z !== a || c !== 0 && Z.nodeType !== 3 || (y = h + c), Z !== o || s !== 0 && Z.nodeType !== 3 || (E = h + s), Z.nodeType === 3 && (h += Z.nodeValue.length), (H = Z.firstChild) !== null; )
                U = Z, Z = H;
              for (; ; ) {
                if (Z === e) break t;
                if (U === a && ++z === c && (y = h), U === o && ++X === s && (E = h), (H = Z.nextSibling) !== null) break;
                Z = U, U = Z.parentNode;
              }
              Z = H;
            }
            a = y === -1 || E === -1 ? null : { start: y, end: E };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for ($o = { focusedElem: e, selectionRange: a }, Pr = !1, Tt = t; Tt !== null; )
      if (t = Tt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, Tt = e;
      else
        for (; Tt !== null; ) {
          switch (t = Tt, o = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  c = e[a], c.ref.impl = c.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && o !== null) {
                e = void 0, a = t, c = o.memoizedProps, o = o.memoizedState, s = a.stateNode;
                try {
                  var oe = vl(
                    a.type,
                    c
                  );
                  e = s.getSnapshotBeforeUpdate(
                    oe,
                    o
                  ), s.__reactInternalSnapshotBeforeUpdate = e;
                } catch (xe) {
                  Ge(
                    a,
                    a.return,
                    xe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  Vo(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Vo(e);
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
              if ((e & 1024) !== 0) throw Error(u(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, Tt = e;
            break;
          }
          Tt = t.return;
        }
  }
  function up(e, t, a) {
    var s = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ra(e, a), s & 4 && Is(5, a);
        break;
      case 1:
        if (ra(e, a), s & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ge(a, a.return, h);
            }
          else {
            var c = vl(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                c,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (h) {
              Ge(
                a,
                a.return,
                h
              );
            }
          }
        s & 64 && np(a), s & 512 && Js(a, a.return);
        break;
      case 3:
        if (ra(e, a), s & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Km(e, t);
          } catch (h) {
            Ge(a, a.return, h);
          }
        }
        break;
      case 27:
        t === null && s & 4 && ip(a);
      case 26:
      case 5:
        ra(e, a), t === null && s & 4 && lp(a), s & 512 && Js(a, a.return);
        break;
      case 12:
        ra(e, a);
        break;
      case 31:
        ra(e, a), s & 4 && dp(e, a);
        break;
      case 13:
        ra(e, a), s & 4 && fp(e, a), s & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Yb.bind(
          null,
          a
        ), c1(e, a))));
        break;
      case 22:
        if (s = a.memoizedState !== null || sa, !s) {
          t = t !== null && t.memoizedState !== null || yt, c = sa;
          var o = yt;
          sa = s, (yt = t) && !o ? ua(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : ra(e, a), sa = c, yt = o;
        }
        break;
      case 30:
        break;
      default:
        ra(e, a);
    }
  }
  function cp(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, cp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Qu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var lt = null, Zt = !1;
  function ia(e, t, a) {
    for (a = a.child; a !== null; )
      op(e, t, a), a = a.sibling;
  }
  function op(e, t, a) {
    if (jt && typeof jt.onCommitFiberUnmount == "function")
      try {
        jt.onCommitFiberUnmount(et, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        yt || Bn(a, t), ia(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        yt || Bn(a, t);
        var s = lt, c = Zt;
        Ba(a.type) && (lt = a.stateNode, Zt = !1), ia(
          e,
          t,
          a
        ), ii(a.stateNode), lt = s, Zt = c;
        break;
      case 5:
        yt || Bn(a, t);
      case 6:
        if (s = lt, c = Zt, lt = null, ia(
          e,
          t,
          a
        ), lt = s, Zt = c, lt !== null)
          if (Zt)
            try {
              (lt.nodeType === 9 ? lt.body : lt.nodeName === "HTML" ? lt.ownerDocument.body : lt).removeChild(a.stateNode);
            } catch (o) {
              Ge(
                a,
                t,
                o
              );
            }
          else
            try {
              lt.removeChild(a.stateNode);
            } catch (o) {
              Ge(
                a,
                t,
                o
              );
            }
        break;
      case 18:
        lt !== null && (Zt ? (e = lt, ng(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), ds(e)) : ng(lt, a.stateNode));
        break;
      case 4:
        s = lt, c = Zt, lt = a.stateNode.containerInfo, Zt = !0, ia(
          e,
          t,
          a
        ), lt = s, Zt = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Aa(2, a, t), yt || Aa(4, a, t), ia(
          e,
          t,
          a
        );
        break;
      case 1:
        yt || (Bn(a, t), s = a.stateNode, typeof s.componentWillUnmount == "function" && ap(
          a,
          t,
          s
        )), ia(
          e,
          t,
          a
        );
        break;
      case 21:
        ia(
          e,
          t,
          a
        );
        break;
      case 22:
        yt = (s = yt) || a.memoizedState !== null, ia(
          e,
          t,
          a
        ), yt = s;
        break;
      default:
        ia(
          e,
          t,
          a
        );
    }
  }
  function dp(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ds(e);
      } catch (a) {
        Ge(t, t.return, a);
      }
    }
  }
  function fp(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ds(e);
      } catch (a) {
        Ge(t, t.return, a);
      }
  }
  function zb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new rp()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new rp()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function Dr(e, t) {
    var a = zb(e);
    t.forEach(function(s) {
      if (!a.has(s)) {
        a.add(s);
        var c = Vb.bind(null, e, s);
        s.then(c, c);
      }
    });
  }
  function It(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var s = 0; s < a.length; s++) {
        var c = a[s], o = e, h = t, y = h;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (Ba(y.type)) {
                lt = y.stateNode, Zt = !1;
                break e;
              }
              break;
            case 5:
              lt = y.stateNode, Zt = !1;
              break e;
            case 3:
            case 4:
              lt = y.stateNode.containerInfo, Zt = !0;
              break e;
          }
          y = y.return;
        }
        if (lt === null) throw Error(u(160));
        op(o, h, c), lt = null, Zt = !1, o = c.alternate, o !== null && (o.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        mp(t, e), t = t.sibling;
  }
  var Rn = null;
  function mp(e, t) {
    var a = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        It(t, e), Jt(e), s & 4 && (Aa(3, e, e.return), Is(3, e), Aa(5, e, e.return));
        break;
      case 1:
        It(t, e), Jt(e), s & 512 && (yt || a === null || Bn(a, a.return)), s & 64 && sa && (e = e.updateQueue, e !== null && (s = e.callbacks, s !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? s : a.concat(s))));
        break;
      case 26:
        var c = Rn;
        if (It(t, e), Jt(e), s & 512 && (yt || a === null || Bn(a, a.return)), s & 4) {
          var o = a !== null ? a.memoizedState : null;
          if (s = e.memoizedState, a === null)
            if (s === null)
              if (e.stateNode === null) {
                e: {
                  s = e.type, a = e.memoizedProps, c = c.ownerDocument || c;
                  t: switch (s) {
                    case "title":
                      o = c.getElementsByTagName("title")[0], (!o || o[js] || o[kt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = c.createElement(s), c.head.insertBefore(
                        o,
                        c.querySelector("head > title")
                      )), Bt(o, s, a), o[kt] = e, Et(o), s = o;
                      break e;
                    case "link":
                      var h = mg(
                        "link",
                        "href",
                        c
                      ).get(s + (a.href || ""));
                      if (h) {
                        for (var y = 0; y < h.length; y++)
                          if (o = h[y], o.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && o.getAttribute("rel") === (a.rel == null ? null : a.rel) && o.getAttribute("title") === (a.title == null ? null : a.title) && o.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            h.splice(y, 1);
                            break t;
                          }
                      }
                      o = c.createElement(s), Bt(o, s, a), c.head.appendChild(o);
                      break;
                    case "meta":
                      if (h = mg(
                        "meta",
                        "content",
                        c
                      ).get(s + (a.content || ""))) {
                        for (y = 0; y < h.length; y++)
                          if (o = h[y], o.getAttribute("content") === (a.content == null ? null : "" + a.content) && o.getAttribute("name") === (a.name == null ? null : a.name) && o.getAttribute("property") === (a.property == null ? null : a.property) && o.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && o.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            h.splice(y, 1);
                            break t;
                          }
                      }
                      o = c.createElement(s), Bt(o, s, a), c.head.appendChild(o);
                      break;
                    default:
                      throw Error(u(468, s));
                  }
                  o[kt] = e, Et(o), s = o;
                }
                e.stateNode = s;
              } else
                hg(
                  c,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = fg(
                c,
                s,
                e.memoizedProps
              );
          else
            o !== s ? (o === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : o.count--, s === null ? hg(
              c,
              e.type,
              e.stateNode
            ) : fg(
              c,
              s,
              e.memoizedProps
            )) : s === null && e.stateNode !== null && go(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        It(t, e), Jt(e), s & 512 && (yt || a === null || Bn(a, a.return)), a !== null && s & 4 && go(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (It(t, e), Jt(e), s & 512 && (yt || a === null || Bn(a, a.return)), e.flags & 32) {
          c = e.stateNode;
          try {
            kl(c, "");
          } catch (oe) {
            Ge(e, e.return, oe);
          }
        }
        s & 4 && e.stateNode != null && (c = e.memoizedProps, go(
          e,
          c,
          a !== null ? a.memoizedProps : c
        )), s & 1024 && (xo = !0);
        break;
      case 6:
        if (It(t, e), Jt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          s = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = s;
          } catch (oe) {
            Ge(e, e.return, oe);
          }
        }
        break;
      case 3:
        if (Zr = null, c = Rn, Rn = Fr(t.containerInfo), It(t, e), Rn = c, Jt(e), s & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ds(t.containerInfo);
          } catch (oe) {
            Ge(e, e.return, oe);
          }
        xo && (xo = !1, hp(e));
        break;
      case 4:
        s = Rn, Rn = Fr(
          e.stateNode.containerInfo
        ), It(t, e), Jt(e), Rn = s;
        break;
      case 12:
        It(t, e), Jt(e);
        break;
      case 31:
        It(t, e), Jt(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Dr(e, s)));
        break;
      case 13:
        It(t, e), Jt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (zr = He()), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Dr(e, s)));
        break;
      case 22:
        c = e.memoizedState !== null;
        var E = a !== null && a.memoizedState !== null, z = sa, X = yt;
        if (sa = z || c, yt = X || E, It(t, e), yt = X, sa = z, Jt(e), s & 8192)
          e: for (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, c && (a === null || E || sa || yt || yl(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                E = a = t;
                try {
                  if (o = E.stateNode, c)
                    h = o.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none";
                  else {
                    y = E.stateNode;
                    var Z = E.memoizedProps.style, U = Z != null && Z.hasOwnProperty("display") ? Z.display : null;
                    y.style.display = U == null || typeof U == "boolean" ? "" : ("" + U).trim();
                  }
                } catch (oe) {
                  Ge(E, E.return, oe);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                E = t;
                try {
                  E.stateNode.nodeValue = c ? "" : E.memoizedProps;
                } catch (oe) {
                  Ge(E, E.return, oe);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                E = t;
                try {
                  var H = E.stateNode;
                  c ? ag(H, !0) : ag(E.stateNode, !1);
                } catch (oe) {
                  Ge(E, E.return, oe);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        s & 4 && (s = e.updateQueue, s !== null && (a = s.retryQueue, a !== null && (s.retryQueue = null, Dr(e, a))));
        break;
      case 19:
        It(t, e), Jt(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Dr(e, s)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        It(t, e), Jt(e);
    }
  }
  function Jt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, s = e.return; s !== null; ) {
          if (sp(s)) {
            a = s;
            break;
          }
          s = s.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, o = vo(e);
            Or(e, o, c);
            break;
          case 5:
            var h = a.stateNode;
            a.flags & 32 && (kl(h, ""), a.flags &= -33);
            var y = vo(e);
            Or(e, y, h);
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, z = vo(e);
            yo(
              e,
              z,
              E
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (X) {
        Ge(e, e.return, X);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hp(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        hp(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function ra(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        up(e, t.alternate, t), t = t.sibling;
  }
  function yl(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Aa(4, t, t.return), yl(t);
          break;
        case 1:
          Bn(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && ap(
            t,
            t.return,
            a
          ), yl(t);
          break;
        case 27:
          ii(t.stateNode);
        case 26:
        case 5:
          Bn(t, t.return), yl(t);
          break;
        case 22:
          t.memoizedState === null && yl(t);
          break;
        case 30:
          yl(t);
          break;
        default:
          yl(t);
      }
      e = e.sibling;
    }
  }
  function ua(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var s = t.alternate, c = e, o = t, h = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ua(
            c,
            o,
            a
          ), Is(4, o);
          break;
        case 1:
          if (ua(
            c,
            o,
            a
          ), s = o, c = s.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (z) {
              Ge(s, s.return, z);
            }
          if (s = o, c = s.updateQueue, c !== null) {
            var y = s.stateNode;
            try {
              var E = c.shared.hiddenCallbacks;
              if (E !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < E.length; c++)
                  Xm(E[c], y);
            } catch (z) {
              Ge(s, s.return, z);
            }
          }
          a && h & 64 && np(o), Js(o, o.return);
          break;
        case 27:
          ip(o);
        case 26:
        case 5:
          ua(
            c,
            o,
            a
          ), a && s === null && h & 4 && lp(o), Js(o, o.return);
          break;
        case 12:
          ua(
            c,
            o,
            a
          );
          break;
        case 31:
          ua(
            c,
            o,
            a
          ), a && h & 4 && dp(c, o);
          break;
        case 13:
          ua(
            c,
            o,
            a
          ), a && h & 4 && fp(c, o);
          break;
        case 22:
          o.memoizedState === null && ua(
            c,
            o,
            a
          ), Js(o, o.return);
          break;
        case 30:
          break;
        default:
          ua(
            c,
            o,
            a
          );
      }
      t = t.sibling;
    }
  }
  function bo(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Ls(a));
  }
  function _o(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ls(e));
  }
  function Cn(e, t, a, s) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        pp(
          e,
          t,
          a,
          s
        ), t = t.sibling;
  }
  function pp(e, t, a, s) {
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Cn(
          e,
          t,
          a,
          s
        ), c & 2048 && Is(9, t);
        break;
      case 1:
        Cn(
          e,
          t,
          a,
          s
        );
        break;
      case 3:
        Cn(
          e,
          t,
          a,
          s
        ), c & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ls(e)));
        break;
      case 12:
        if (c & 2048) {
          Cn(
            e,
            t,
            a,
            s
          ), e = t.stateNode;
          try {
            var o = t.memoizedProps, h = o.id, y = o.onPostCommit;
            typeof y == "function" && y(
              h,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (E) {
            Ge(t, t.return, E);
          }
        } else
          Cn(
            e,
            t,
            a,
            s
          );
        break;
      case 31:
        Cn(
          e,
          t,
          a,
          s
        );
        break;
      case 13:
        Cn(
          e,
          t,
          a,
          s
        );
        break;
      case 23:
        break;
      case 22:
        o = t.stateNode, h = t.alternate, t.memoizedState !== null ? o._visibility & 2 ? Cn(
          e,
          t,
          a,
          s
        ) : Ws(e, t) : o._visibility & 2 ? Cn(
          e,
          t,
          a,
          s
        ) : (o._visibility |= 2, es(
          e,
          t,
          a,
          s,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), c & 2048 && bo(h, t);
        break;
      case 24:
        Cn(
          e,
          t,
          a,
          s
        ), c & 2048 && _o(t.alternate, t);
        break;
      default:
        Cn(
          e,
          t,
          a,
          s
        );
    }
  }
  function es(e, t, a, s, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, h = t, y = a, E = s, z = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          es(
            o,
            h,
            y,
            E,
            c
          ), Is(8, h);
          break;
        case 23:
          break;
        case 22:
          var X = h.stateNode;
          h.memoizedState !== null ? X._visibility & 2 ? es(
            o,
            h,
            y,
            E,
            c
          ) : Ws(
            o,
            h
          ) : (X._visibility |= 2, es(
            o,
            h,
            y,
            E,
            c
          )), c && z & 2048 && bo(
            h.alternate,
            h
          );
          break;
        case 24:
          es(
            o,
            h,
            y,
            E,
            c
          ), c && z & 2048 && _o(h.alternate, h);
          break;
        default:
          es(
            o,
            h,
            y,
            E,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Ws(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, s = t, c = s.flags;
        switch (s.tag) {
          case 22:
            Ws(a, s), c & 2048 && bo(
              s.alternate,
              s
            );
            break;
          case 24:
            Ws(a, s), c & 2048 && _o(s.alternate, s);
            break;
          default:
            Ws(a, s);
        }
        t = t.sibling;
      }
  }
  var Ps = 8192;
  function ts(e, t, a) {
    if (e.subtreeFlags & Ps)
      for (e = e.child; e !== null; )
        gp(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function gp(e, t, a) {
    switch (e.tag) {
      case 26:
        ts(
          e,
          t,
          a
        ), e.flags & Ps && e.memoizedState !== null && _1(
          a,
          Rn,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        ts(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var s = Rn;
        Rn = Fr(e.stateNode.containerInfo), ts(
          e,
          t,
          a
        ), Rn = s;
        break;
      case 22:
        e.memoizedState === null && (s = e.alternate, s !== null && s.memoizedState !== null ? (s = Ps, Ps = 16777216, ts(
          e,
          t,
          a
        ), Ps = s) : ts(
          e,
          t,
          a
        ));
        break;
      default:
        ts(
          e,
          t,
          a
        );
    }
  }
  function vp(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ei(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var s = t[a];
          Tt = s, xp(
            s,
            e
          );
        }
      vp(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        yp(e), e = e.sibling;
  }
  function yp(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ei(e), e.flags & 2048 && Aa(9, e, e.return);
        break;
      case 3:
        ei(e);
        break;
      case 12:
        ei(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, kr(e)) : ei(e);
        break;
      default:
        ei(e);
    }
  }
  function kr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var s = t[a];
          Tt = s, xp(
            s,
            e
          );
        }
      vp(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Aa(8, t, t.return), kr(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, kr(t));
          break;
        default:
          kr(t);
      }
      e = e.sibling;
    }
  }
  function xp(e, t) {
    for (; Tt !== null; ) {
      var a = Tt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Aa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var s = a.memoizedState.cachePool.pool;
            s != null && s.refCount++;
          }
          break;
        case 24:
          Ls(a.memoizedState.cache);
      }
      if (s = a.child, s !== null) s.return = a, Tt = s;
      else
        e: for (a = e; Tt !== null; ) {
          s = Tt;
          var c = s.sibling, o = s.return;
          if (cp(s), s === a) {
            Tt = null;
            break e;
          }
          if (c !== null) {
            c.return = o, Tt = c;
            break e;
          }
          Tt = o;
        }
    }
  }
  var Ub = {
    getCacheForType: function(e) {
      var t = Ut(pt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Ut(pt).controller.signal;
    }
  }, Lb = typeof WeakMap == "function" ? WeakMap : Map, qe = 0, We = null, Te = null, Re = 0, $e = 0, rn = null, Oa = !1, ns = !1, So = !1, ca = 0, dt = 0, Da = 0, xl = 0, No = 0, un = 0, as = 0, ti = null, Wt = null, jo = !1, zr = 0, bp = 0, Ur = 1 / 0, Lr = null, ka = null, _t = 0, za = null, ls = null, oa = 0, Eo = 0, To = null, _p = null, ni = 0, wo = null;
  function cn() {
    return (qe & 2) !== 0 && Re !== 0 ? Re & -Re : R.T !== null ? Do() : Lf();
  }
  function Sp() {
    if (un === 0)
      if ((Re & 536870912) === 0 || Oe) {
        var e = Xi;
        Xi <<= 1, (Xi & 3932160) === 0 && (Xi = 262144), un = e;
      } else un = 536870912;
    return e = ln.current, e !== null && (e.flags |= 32), un;
  }
  function Pt(e, t, a) {
    (e === We && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null) && (ss(e, 0), Ua(
      e,
      Re,
      un,
      !1
    )), Ns(e, a), ((qe & 2) === 0 || e !== We) && (e === We && ((qe & 2) === 0 && (xl |= a), dt === 4 && Ua(
      e,
      Re,
      un,
      !1
    )), qn(e));
  }
  function Np(e, t, a) {
    if ((qe & 6) !== 0) throw Error(u(327));
    var s = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ss(e, t), c = s ? Hb(e, t) : Co(e, t, !0), o = s;
    do {
      if (c === 0) {
        ns && !s && Ua(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, o && !Bb(a)) {
          c = Co(e, t, !1), o = !1;
          continue;
        }
        if (c === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var h = 0;
          else
            h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
          if (h !== 0) {
            t = h;
            e: {
              var y = e;
              c = ti;
              var E = y.current.memoizedState.isDehydrated;
              if (E && (ss(y, h).flags |= 256), h = Co(
                y,
                h,
                !1
              ), h !== 2) {
                if (So && !E) {
                  y.errorRecoveryDisabledLanes |= o, xl |= o, c = 4;
                  break e;
                }
                o = Wt, Wt = c, o !== null && (Wt === null ? Wt = o : Wt.push.apply(
                  Wt,
                  o
                ));
              }
              c = h;
            }
            if (o = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          ss(e, 0), Ua(e, t, 0, !0);
          break;
        }
        e: {
          switch (s = e, o = c, o) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ua(
                s,
                t,
                un,
                !Oa
              );
              break e;
            case 2:
              Wt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (c = zr + 300 - He(), 10 < c)) {
            if (Ua(
              s,
              t,
              un,
              !Oa
            ), Fi(s, 0, !0) !== 0) break e;
            oa = t, s.timeoutHandle = eg(
              jp.bind(
                null,
                s,
                a,
                Wt,
                Lr,
                jo,
                t,
                un,
                xl,
                as,
                Oa,
                o,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          jp(
            s,
            a,
            Wt,
            Lr,
            jo,
            t,
            un,
            xl,
            as,
            Oa,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    qn(e);
  }
  function jp(e, t, a, s, c, o, h, y, E, z, X, Z, U, H) {
    if (e.timeoutHandle = -1, Z = t.subtreeFlags, Z & 8192 || (Z & 16785408) === 16785408) {
      Z = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Zn
      }, gp(
        t,
        o,
        Z
      );
      var oe = (o & 62914560) === o ? zr - He() : (o & 4194048) === o ? bp - He() : 0;
      if (oe = S1(
        Z,
        oe
      ), oe !== null) {
        oa = o, e.cancelPendingCommit = oe(
          Op.bind(
            null,
            e,
            t,
            o,
            a,
            s,
            c,
            h,
            y,
            E,
            X,
            Z,
            null,
            U,
            H
          )
        ), Ua(e, o, h, !z);
        return;
      }
    }
    Op(
      e,
      t,
      o,
      a,
      s,
      c,
      h,
      y,
      E
    );
  }
  function Bb(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var s = 0; s < a.length; s++) {
          var c = a[s], o = c.getSnapshot;
          c = c.value;
          try {
            if (!nn(o(), c)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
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
  function Ua(e, t, a, s) {
    t &= ~No, t &= ~xl, e.suspendedLanes |= t, e.pingedLanes &= ~t, s && (e.warmLanes |= t), s = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var o = 31 - tn(c), h = 1 << o;
      s[o] = -1, c &= ~h;
    }
    a !== 0 && kf(e, a, t);
  }
  function Br() {
    return (qe & 6) === 0 ? (ai(0), !1) : !0;
  }
  function Ro() {
    if (Te !== null) {
      if ($e === 0)
        var e = Te.return;
      else
        e = Te, Pn = ol = null, Yc(e), Zl = null, qs = 0, e = Te;
      for (; e !== null; )
        tp(e.alternate, e), e = e.return;
      Te = null;
    }
  }
  function ss(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, l1(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), oa = 0, Ro(), We = e, Te = a = Jn(e.current, null), Re = t, $e = 0, rn = null, Oa = !1, ns = Ss(e, t), So = !1, as = un = No = xl = Da = dt = 0, Wt = ti = null, jo = !1, (t & 8) !== 0 && (t |= t & 32);
    var s = e.entangledLanes;
    if (s !== 0)
      for (e = e.entanglements, s &= t; 0 < s; ) {
        var c = 31 - tn(s), o = 1 << c;
        t |= e[c], s &= ~o;
      }
    return ca = t, sr(), a;
  }
  function Ep(e, t) {
    Ne = null, R.H = Fs, t === Ql || t === mr ? (t = $m(), $e = 3) : t === Ac ? (t = $m(), $e = 4) : $e = t === so ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, rn = t, Te === null && (dt = 1, wr(
      e,
      pn(t, e.current)
    ));
  }
  function Tp() {
    var e = ln.current;
    return e === null ? !0 : (Re & 4194048) === Re ? xn === null : (Re & 62914560) === Re || (Re & 536870912) !== 0 ? e === xn : !1;
  }
  function wp() {
    var e = R.H;
    return R.H = Fs, e === null ? Fs : e;
  }
  function Rp() {
    var e = R.A;
    return R.A = Ub, e;
  }
  function qr() {
    dt = 4, Oa || (Re & 4194048) !== Re && ln.current !== null || (ns = !0), (Da & 134217727) === 0 && (xl & 134217727) === 0 || We === null || Ua(
      We,
      Re,
      un,
      !1
    );
  }
  function Co(e, t, a) {
    var s = qe;
    qe |= 2;
    var c = wp(), o = Rp();
    (We !== e || Re !== t) && (Lr = null, ss(e, t)), t = !1;
    var h = dt;
    e: do
      try {
        if ($e !== 0 && Te !== null) {
          var y = Te, E = rn;
          switch ($e) {
            case 8:
              Ro(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ln.current === null && (t = !0);
              var z = $e;
              if ($e = 0, rn = null, is(e, y, E, z), a && ns) {
                h = 0;
                break e;
              }
              break;
            default:
              z = $e, $e = 0, rn = null, is(e, y, E, z);
          }
        }
        qb(), h = dt;
        break;
      } catch (X) {
        Ep(e, X);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Pn = ol = null, qe = s, R.H = c, R.A = o, Te === null && (We = null, Re = 0, sr()), h;
  }
  function qb() {
    for (; Te !== null; ) Cp(Te);
  }
  function Hb(e, t) {
    var a = qe;
    qe |= 2;
    var s = wp(), c = Rp();
    We !== e || Re !== t ? (Lr = null, Ur = He() + 500, ss(e, t)) : ns = Ss(
      e,
      t
    );
    e: do
      try {
        if ($e !== 0 && Te !== null) {
          t = Te;
          var o = rn;
          t: switch ($e) {
            case 1:
              $e = 0, rn = null, is(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (qm(o)) {
                $e = 0, rn = null, Mp(t);
                break;
              }
              t = function() {
                $e !== 2 && $e !== 9 || We !== e || ($e = 7), qn(e);
              }, o.then(t, t);
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              qm(o) ? ($e = 0, rn = null, Mp(t)) : ($e = 0, rn = null, is(e, t, o, 7));
              break;
            case 5:
              var h = null;
              switch (Te.tag) {
                case 26:
                  h = Te.memoizedState;
                case 5:
                case 27:
                  var y = Te;
                  if (h ? pg(h) : y.stateNode.complete) {
                    $e = 0, rn = null;
                    var E = y.sibling;
                    if (E !== null) Te = E;
                    else {
                      var z = y.return;
                      z !== null ? (Te = z, Hr(z)) : Te = null;
                    }
                    break t;
                  }
              }
              $e = 0, rn = null, is(e, t, o, 5);
              break;
            case 6:
              $e = 0, rn = null, is(e, t, o, 6);
              break;
            case 8:
              Ro(), dt = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        $b();
        break;
      } catch (X) {
        Ep(e, X);
      }
    while (!0);
    return Pn = ol = null, R.H = s, R.A = c, qe = a, Te !== null ? 0 : (We = null, Re = 0, sr(), dt);
  }
  function $b() {
    for (; Te !== null && !bt(); )
      Cp(Te);
  }
  function Cp(e) {
    var t = Ph(e.alternate, e, ca);
    e.memoizedProps = e.pendingProps, t === null ? Hr(e) : Te = t;
  }
  function Mp(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Fh(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Re
        );
        break;
      case 11:
        t = Fh(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Re
        );
        break;
      case 5:
        Yc(t);
      default:
        tp(a, t), t = Te = Rm(t, ca), t = Ph(a, t, ca);
    }
    e.memoizedProps = e.pendingProps, t === null ? Hr(e) : Te = t;
  }
  function is(e, t, a, s) {
    Pn = ol = null, Yc(t), Zl = null, qs = 0;
    var c = t.return;
    try {
      if (Cb(
        e,
        c,
        t,
        a,
        Re
      )) {
        dt = 1, wr(
          e,
          pn(a, e.current)
        ), Te = null;
        return;
      }
    } catch (o) {
      if (c !== null) throw Te = c, o;
      dt = 1, wr(
        e,
        pn(a, e.current)
      ), Te = null;
      return;
    }
    t.flags & 32768 ? (Oe || s === 1 ? e = !0 : ns || (Re & 536870912) !== 0 ? e = !1 : (Oa = e = !0, (s === 2 || s === 9 || s === 3 || s === 6) && (s = ln.current, s !== null && s.tag === 13 && (s.flags |= 16384))), Ap(t, e)) : Hr(t);
  }
  function Hr(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ap(
          t,
          Oa
        );
        return;
      }
      e = t.return;
      var a = Ob(
        t.alternate,
        t,
        ca
      );
      if (a !== null) {
        Te = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    dt === 0 && (dt = 5);
  }
  function Ap(e, t) {
    do {
      var a = Db(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Te = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Te = e;
        return;
      }
      Te = e = a;
    } while (e !== null);
    dt = 6, Te = null;
  }
  function Op(e, t, a, s, c, o, h, y, E) {
    e.cancelPendingCommit = null;
    do
      $r();
    while (_t !== 0);
    if ((qe & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (o = t.lanes | t.childLanes, o |= gc, bx(
        e,
        a,
        o,
        h,
        y,
        E
      ), e === We && (Te = We = null, Re = 0), ls = t, za = e, oa = a, Eo = o, To = c, _p = s, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Xb(Fn, function() {
        return Lp(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), s = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || s) {
        s = R.T, R.T = null, c = Y.p, Y.p = 2, h = qe, qe |= 4;
        try {
          kb(e, t, a);
        } finally {
          qe = h, Y.p = c, R.T = s;
        }
      }
      _t = 1, Dp(), kp(), zp();
    }
  }
  function Dp() {
    if (_t === 1) {
      _t = 0;
      var e = za, t = ls, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = R.T, R.T = null;
        var s = Y.p;
        Y.p = 2;
        var c = qe;
        qe |= 4;
        try {
          mp(t, e);
          var o = $o, h = xm(e.containerInfo), y = o.focusedElem, E = o.selectionRange;
          if (h !== y && y && y.ownerDocument && ym(
            y.ownerDocument.documentElement,
            y
          )) {
            if (E !== null && dc(y)) {
              var z = E.start, X = E.end;
              if (X === void 0 && (X = z), "selectionStart" in y)
                y.selectionStart = z, y.selectionEnd = Math.min(
                  X,
                  y.value.length
                );
              else {
                var Z = y.ownerDocument || document, U = Z && Z.defaultView || window;
                if (U.getSelection) {
                  var H = U.getSelection(), oe = y.textContent.length, xe = Math.min(E.start, oe), Qe = E.end === void 0 ? xe : Math.min(E.end, oe);
                  !H.extend && xe > Qe && (h = Qe, Qe = xe, xe = h);
                  var D = vm(
                    y,
                    xe
                  ), w = vm(
                    y,
                    Qe
                  );
                  if (D && w && (H.rangeCount !== 1 || H.anchorNode !== D.node || H.anchorOffset !== D.offset || H.focusNode !== w.node || H.focusOffset !== w.offset)) {
                    var k = Z.createRange();
                    k.setStart(D.node, D.offset), H.removeAllRanges(), xe > Qe ? (H.addRange(k), H.extend(w.node, w.offset)) : (k.setEnd(w.node, w.offset), H.addRange(k));
                  }
                }
              }
            }
            for (Z = [], H = y; H = H.parentNode; )
              H.nodeType === 1 && Z.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < Z.length; y++) {
              var F = Z[y];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Pr = !!Ho, $o = Ho = null;
        } finally {
          qe = c, Y.p = s, R.T = a;
        }
      }
      e.current = t, _t = 2;
    }
  }
  function kp() {
    if (_t === 2) {
      _t = 0;
      var e = za, t = ls, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = R.T, R.T = null;
        var s = Y.p;
        Y.p = 2;
        var c = qe;
        qe |= 4;
        try {
          up(e, t.alternate, t);
        } finally {
          qe = c, Y.p = s, R.T = a;
        }
      }
      _t = 3;
    }
  }
  function zp() {
    if (_t === 4 || _t === 3) {
      _t = 0, tt();
      var e = za, t = ls, a = oa, s = _p;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? _t = 5 : (_t = 0, ls = za = null, Up(e, e.pendingLanes));
      var c = e.pendingLanes;
      if (c === 0 && (ka = null), Ku(a), t = t.stateNode, jt && typeof jt.onCommitFiberRoot == "function")
        try {
          jt.onCommitFiberRoot(
            et,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        t = R.T, c = Y.p, Y.p = 2, R.T = null;
        try {
          for (var o = e.onRecoverableError, h = 0; h < s.length; h++) {
            var y = s[h];
            o(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          R.T = t, Y.p = c;
        }
      }
      (oa & 3) !== 0 && $r(), qn(e), c = e.pendingLanes, (a & 261930) !== 0 && (c & 42) !== 0 ? e === wo ? ni++ : (ni = 0, wo = e) : ni = 0, ai(0);
    }
  }
  function Up(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ls(t)));
  }
  function $r() {
    return Dp(), kp(), zp(), Lp();
  }
  function Lp() {
    if (_t !== 5) return !1;
    var e = za, t = Eo;
    Eo = 0;
    var a = Ku(oa), s = R.T, c = Y.p;
    try {
      Y.p = 32 > a ? 32 : a, R.T = null, a = To, To = null;
      var o = za, h = oa;
      if (_t = 0, ls = za = null, oa = 0, (qe & 6) !== 0) throw Error(u(331));
      var y = qe;
      if (qe |= 4, yp(o.current), pp(
        o,
        o.current,
        h,
        a
      ), qe = y, ai(0, !1), jt && typeof jt.onPostCommitFiberRoot == "function")
        try {
          jt.onPostCommitFiberRoot(et, o);
        } catch {
        }
      return !0;
    } finally {
      Y.p = c, R.T = s, Up(e, t);
    }
  }
  function Bp(e, t, a) {
    t = pn(a, t), t = lo(e.stateNode, t, 2), e = Ra(e, t, 2), e !== null && (Ns(e, 2), qn(e));
  }
  function Ge(e, t, a) {
    if (e.tag === 3)
      Bp(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Bp(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var s = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ka === null || !ka.has(s))) {
            e = pn(a, e), a = qh(2), s = Ra(t, a, 2), s !== null && (Hh(
              a,
              s,
              t,
              e
            ), Ns(s, 2), qn(s));
            break;
          }
        }
        t = t.return;
      }
  }
  function Mo(e, t, a) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Lb();
      var c = /* @__PURE__ */ new Set();
      s.set(t, c);
    } else
      c = s.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), s.set(t, c));
    c.has(a) || (So = !0, c.add(a), e = Gb.bind(null, e, t, a), t.then(e, e));
  }
  function Gb(e, t, a) {
    var s = e.pingCache;
    s !== null && s.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, We === e && (Re & a) === a && (dt === 4 || dt === 3 && (Re & 62914560) === Re && 300 > He() - zr ? (qe & 2) === 0 && ss(e, 0) : No |= a, as === Re && (as = 0)), qn(e);
  }
  function qp(e, t) {
    t === 0 && (t = Df()), e = rl(e, t), e !== null && (Ns(e, t), qn(e));
  }
  function Yb(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), qp(e, a);
  }
  function Vb(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var s = e.stateNode, c = e.memoizedState;
        c !== null && (a = c.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      case 22:
        s = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    s !== null && s.delete(t), qp(e, a);
  }
  function Xb(e, t) {
    return Xe(e, t);
  }
  var Gr = null, rs = null, Ao = !1, Yr = !1, Oo = !1, La = 0;
  function qn(e) {
    e !== rs && e.next === null && (rs === null ? Gr = rs = e : rs = rs.next = e), Yr = !0, Ao || (Ao = !0, Fb());
  }
  function ai(e, t) {
    if (!Oo && Yr) {
      Oo = !0;
      do
        for (var a = !1, s = Gr; s !== null; ) {
          if (e !== 0) {
            var c = s.pendingLanes;
            if (c === 0) var o = 0;
            else {
              var h = s.suspendedLanes, y = s.pingedLanes;
              o = (1 << 31 - tn(42 | e) + 1) - 1, o &= c & ~(h & ~y), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (a = !0, Yp(s, o));
          } else
            o = Re, o = Fi(
              s,
              s === We ? o : 0,
              s.cancelPendingCommit !== null || s.timeoutHandle !== -1
            ), (o & 3) === 0 || Ss(s, o) || (a = !0, Yp(s, o));
          s = s.next;
        }
      while (a);
      Oo = !1;
    }
  }
  function Kb() {
    Hp();
  }
  function Hp() {
    Yr = Ao = !1;
    var e = 0;
    La !== 0 && a1() && (e = La);
    for (var t = He(), a = null, s = Gr; s !== null; ) {
      var c = s.next, o = $p(s, t);
      o === 0 ? (s.next = null, a === null ? Gr = c : a.next = c, c === null && (rs = a)) : (a = s, (e !== 0 || (o & 3) !== 0) && (Yr = !0)), s = c;
    }
    _t !== 0 && _t !== 5 || ai(e), La !== 0 && (La = 0);
  }
  function $p(e, t) {
    for (var a = e.suspendedLanes, s = e.pingedLanes, c = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var h = 31 - tn(o), y = 1 << h, E = c[h];
      E === -1 ? ((y & a) === 0 || (y & s) !== 0) && (c[h] = xx(y, t)) : E <= t && (e.expiredLanes |= y), o &= ~y;
    }
    if (t = We, a = Re, a = Fi(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), s = e.callbackNode, a === 0 || e === t && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null)
      return s !== null && s !== null && Dt(s), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Ss(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (s !== null && Dt(s), Ku(a)) {
        case 2:
        case 8:
          a = Kn;
          break;
        case 32:
          a = Fn;
          break;
        case 268435456:
          a = B;
          break;
        default:
          a = Fn;
      }
      return s = Gp.bind(null, e), a = Xe(a, s), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return s !== null && s !== null && Dt(s), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Gp(e, t) {
    if (_t !== 0 && _t !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if ($r() && e.callbackNode !== a)
      return null;
    var s = Re;
    return s = Fi(
      e,
      e === We ? s : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), s === 0 ? null : (Np(e, s, t), $p(e, He()), e.callbackNode != null && e.callbackNode === a ? Gp.bind(null, e) : null);
  }
  function Yp(e, t) {
    if ($r()) return null;
    Np(e, t, !0);
  }
  function Fb() {
    s1(function() {
      (qe & 6) !== 0 ? Xe(
        Tn,
        Kb
      ) : Hp();
    });
  }
  function Do() {
    if (La === 0) {
      var e = Kl;
      e === 0 && (e = Vi, Vi <<= 1, (Vi & 261888) === 0 && (Vi = 256)), La = e;
    }
    return La;
  }
  function Vp(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ji("" + e);
  }
  function Xp(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Qb(e, t, a, s, c) {
    if (t === "submit" && a && a.stateNode === c) {
      var o = Vp(
        (c[Ft] || null).action
      ), h = s.submitter;
      h && (t = (t = h[Ft] || null) ? Vp(t.formAction) : h.getAttribute("formAction"), t !== null && (o = t, h = null));
      var y = new tr(
        "action",
        "action",
        null,
        s,
        c
      );
      e.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (s.defaultPrevented) {
                if (La !== 0) {
                  var E = h ? Xp(c, h) : new FormData(c);
                  Wc(
                    a,
                    {
                      pending: !0,
                      data: E,
                      method: c.method,
                      action: o
                    },
                    null,
                    E
                  );
                }
              } else
                typeof o == "function" && (y.preventDefault(), E = h ? Xp(c, h) : new FormData(c), Wc(
                  a,
                  {
                    pending: !0,
                    data: E,
                    method: c.method,
                    action: o
                  },
                  o,
                  E
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var ko = 0; ko < pc.length; ko++) {
    var zo = pc[ko], Zb = zo.toLowerCase(), Ib = zo[0].toUpperCase() + zo.slice(1);
    wn(
      Zb,
      "on" + Ib
    );
  }
  wn(Sm, "onAnimationEnd"), wn(Nm, "onAnimationIteration"), wn(jm, "onAnimationStart"), wn("dblclick", "onDoubleClick"), wn("focusin", "onFocus"), wn("focusout", "onBlur"), wn(fb, "onTransitionRun"), wn(mb, "onTransitionStart"), wn(hb, "onTransitionCancel"), wn(Em, "onTransitionEnd"), Ol("onMouseEnter", ["mouseout", "mouseover"]), Ol("onMouseLeave", ["mouseout", "mouseover"]), Ol("onPointerEnter", ["pointerout", "pointerover"]), Ol("onPointerLeave", ["pointerout", "pointerover"]), al(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), al(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), al("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), al(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), al(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), al(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var li = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Jb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(li)
  );
  function Kp(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var s = e[a], c = s.event;
      s = s.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var h = s.length - 1; 0 <= h; h--) {
            var y = s[h], E = y.instance, z = y.currentTarget;
            if (y = y.listener, E !== o && c.isPropagationStopped())
              break e;
            o = y, c.currentTarget = z;
            try {
              o(c);
            } catch (X) {
              lr(X);
            }
            c.currentTarget = null, o = E;
          }
        else
          for (h = 0; h < s.length; h++) {
            if (y = s[h], E = y.instance, z = y.currentTarget, y = y.listener, E !== o && c.isPropagationStopped())
              break e;
            o = y, c.currentTarget = z;
            try {
              o(c);
            } catch (X) {
              lr(X);
            }
            c.currentTarget = null, o = E;
          }
      }
    }
  }
  function we(e, t) {
    var a = t[Fu];
    a === void 0 && (a = t[Fu] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    a.has(s) || (Fp(t, e, 2, !1), a.add(s));
  }
  function Uo(e, t, a) {
    var s = 0;
    t && (s |= 4), Fp(
      a,
      e,
      s,
      t
    );
  }
  var Vr = "_reactListening" + Math.random().toString(36).slice(2);
  function Lo(e) {
    if (!e[Vr]) {
      e[Vr] = !0, Hf.forEach(function(a) {
        a !== "selectionchange" && (Jb.has(a) || Uo(a, !1, e), Uo(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vr] || (t[Vr] = !0, Uo("selectionchange", !1, t));
    }
  }
  function Fp(e, t, a, s) {
    switch (Sg(t)) {
      case 2:
        var c = E1;
        break;
      case 8:
        c = T1;
        break;
      default:
        c = Wo;
    }
    a = c.bind(
      null,
      t,
      a,
      e
    ), c = void 0, !nc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), s ? c !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, a, !0) : c !== void 0 ? e.addEventListener(t, a, {
      passive: c
    }) : e.addEventListener(t, a, !1);
  }
  function Bo(e, t, a, s, c) {
    var o = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null)
      e: for (; ; ) {
        if (s === null) return;
        var h = s.tag;
        if (h === 3 || h === 4) {
          var y = s.stateNode.containerInfo;
          if (y === c) break;
          if (h === 4)
            for (h = s.return; h !== null; ) {
              var E = h.tag;
              if ((E === 3 || E === 4) && h.stateNode.containerInfo === c)
                return;
              h = h.return;
            }
          for (; y !== null; ) {
            if (h = Cl(y), h === null) return;
            if (E = h.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              s = o = h;
              continue e;
            }
            y = y.parentNode;
          }
        }
        s = s.return;
      }
    Wf(function() {
      var z = o, X = ec(a), Z = [];
      e: {
        var U = Tm.get(e);
        if (U !== void 0) {
          var H = tr, oe = e;
          switch (e) {
            case "keypress":
              if (Pi(a) === 0) break e;
            case "keydown":
            case "keyup":
              H = Vx;
              break;
            case "focusin":
              oe = "focus", H = ic;
              break;
            case "focusout":
              oe = "blur", H = ic;
              break;
            case "beforeblur":
            case "afterblur":
              H = ic;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = tm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = Ox;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Fx;
              break;
            case Sm:
            case Nm:
            case jm:
              H = zx;
              break;
            case Em:
              H = Zx;
              break;
            case "scroll":
            case "scrollend":
              H = Mx;
              break;
            case "wheel":
              H = Jx;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = Lx;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = am;
              break;
            case "toggle":
            case "beforetoggle":
              H = Px;
          }
          var xe = (t & 4) !== 0, Qe = !xe && (e === "scroll" || e === "scrollend"), D = xe ? U !== null ? U + "Capture" : null : U;
          xe = [];
          for (var w = z, k; w !== null; ) {
            var F = w;
            if (k = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || k === null || D === null || (F = Ts(w, D), F != null && xe.push(
              si(w, F, k)
            )), Qe) break;
            w = w.return;
          }
          0 < xe.length && (U = new H(
            U,
            oe,
            null,
            a,
            X
          ), Z.push({ event: U, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (U = e === "mouseover" || e === "pointerover", H = e === "mouseout" || e === "pointerout", U && a !== Pu && (oe = a.relatedTarget || a.fromElement) && (Cl(oe) || oe[Rl]))
            break e;
          if ((H || U) && (U = X.window === X ? X : (U = X.ownerDocument) ? U.defaultView || U.parentWindow : window, H ? (oe = a.relatedTarget || a.toElement, H = z, oe = oe ? Cl(oe) : null, oe !== null && (Qe = f(oe), xe = oe.tag, oe !== Qe || xe !== 5 && xe !== 27 && xe !== 6) && (oe = null)) : (H = null, oe = z), H !== oe)) {
            if (xe = tm, F = "onMouseLeave", D = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (xe = am, F = "onPointerLeave", D = "onPointerEnter", w = "pointer"), Qe = H == null ? U : Es(H), k = oe == null ? U : Es(oe), U = new xe(
              F,
              w + "leave",
              H,
              a,
              X
            ), U.target = Qe, U.relatedTarget = k, F = null, Cl(X) === z && (xe = new xe(
              D,
              w + "enter",
              oe,
              a,
              X
            ), xe.target = k, xe.relatedTarget = Qe, F = xe), Qe = F, H && oe)
              t: {
                for (xe = Wb, D = H, w = oe, k = 0, F = D; F; F = xe(F))
                  k++;
                F = 0;
                for (var ve = w; ve; ve = xe(ve))
                  F++;
                for (; 0 < k - F; )
                  D = xe(D), k--;
                for (; 0 < F - k; )
                  w = xe(w), F--;
                for (; k--; ) {
                  if (D === w || w !== null && D === w.alternate) {
                    xe = D;
                    break t;
                  }
                  D = xe(D), w = xe(w);
                }
                xe = null;
              }
            else xe = null;
            H !== null && Qp(
              Z,
              U,
              H,
              xe,
              !1
            ), oe !== null && Qe !== null && Qp(
              Z,
              Qe,
              oe,
              xe,
              !0
            );
          }
        }
        e: {
          if (U = z ? Es(z) : window, H = U.nodeName && U.nodeName.toLowerCase(), H === "select" || H === "input" && U.type === "file")
            var ze = dm;
          else if (cm(U))
            if (fm)
              ze = cb;
            else {
              ze = rb;
              var he = ib;
            }
          else
            H = U.nodeName, !H || H.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? z && Wu(z.elementType) && (ze = dm) : ze = ub;
          if (ze && (ze = ze(e, z))) {
            om(
              Z,
              ze,
              a,
              X
            );
            break e;
          }
          he && he(e, U, z), e === "focusout" && z && U.type === "number" && z.memoizedProps.value != null && Ju(U, "number", U.value);
        }
        switch (he = z ? Es(z) : window, e) {
          case "focusin":
            (cm(he) || he.contentEditable === "true") && (Bl = he, fc = z, ks = null);
            break;
          case "focusout":
            ks = fc = Bl = null;
            break;
          case "mousedown":
            mc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            mc = !1, bm(Z, a, X);
            break;
          case "selectionchange":
            if (db) break;
          case "keydown":
          case "keyup":
            bm(Z, a, X);
        }
        var Ee;
        if (uc)
          e: {
            switch (e) {
              case "compositionstart":
                var Ce = "onCompositionStart";
                break e;
              case "compositionend":
                Ce = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ce = "onCompositionUpdate";
                break e;
            }
            Ce = void 0;
          }
        else
          Ll ? rm(e, a) && (Ce = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (lm && a.locale !== "ko" && (Ll || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && Ll && (Ee = Pf()) : (_a = X, ac = "value" in _a ? _a.value : _a.textContent, Ll = !0)), he = Xr(z, Ce), 0 < he.length && (Ce = new nm(
          Ce,
          e,
          null,
          a,
          X
        ), Z.push({ event: Ce, listeners: he }), Ee ? Ce.data = Ee : (Ee = um(a), Ee !== null && (Ce.data = Ee)))), (Ee = tb ? nb(e, a) : ab(e, a)) && (Ce = Xr(z, "onBeforeInput"), 0 < Ce.length && (he = new nm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          X
        ), Z.push({
          event: he,
          listeners: Ce
        }), he.data = Ee)), Qb(
          Z,
          e,
          z,
          a,
          X
        );
      }
      Kp(Z, t);
    });
  }
  function si(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Xr(e, t) {
    for (var a = t + "Capture", s = []; e !== null; ) {
      var c = e, o = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || o === null || (c = Ts(e, a), c != null && s.unshift(
        si(e, c, o)
      ), c = Ts(e, t), c != null && s.push(
        si(e, c, o)
      )), e.tag === 3) return s;
      e = e.return;
    }
    return [];
  }
  function Wb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qp(e, t, a, s, c) {
    for (var o = t._reactName, h = []; a !== null && a !== s; ) {
      var y = a, E = y.alternate, z = y.stateNode;
      if (y = y.tag, E !== null && E === s) break;
      y !== 5 && y !== 26 && y !== 27 || z === null || (E = z, c ? (z = Ts(a, o), z != null && h.unshift(
        si(a, z, E)
      )) : c || (z = Ts(a, o), z != null && h.push(
        si(a, z, E)
      ))), a = a.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var Pb = /\r\n?/g, e1 = /\u0000|\uFFFD/g;
  function Zp(e) {
    return (typeof e == "string" ? e : "" + e).replace(Pb, `
`).replace(e1, "");
  }
  function Ip(e, t) {
    return t = Zp(t), Zp(e) === t;
  }
  function Fe(e, t, a, s, c, o) {
    switch (a) {
      case "children":
        typeof s == "string" ? t === "body" || t === "textarea" && s === "" || kl(e, s) : (typeof s == "number" || typeof s == "bigint") && t !== "body" && kl(e, "" + s);
        break;
      case "className":
        Zi(e, "class", s);
        break;
      case "tabIndex":
        Zi(e, "tabindex", s);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Zi(e, a, s);
        break;
      case "style":
        If(e, s, o);
        break;
      case "data":
        if (t !== "object") {
          Zi(e, "data", s);
          break;
        }
      case "src":
      case "href":
        if (s === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (s == null || typeof s == "function" || typeof s == "symbol" || typeof s == "boolean") {
          e.removeAttribute(a);
          break;
        }
        s = Ji("" + s), e.setAttribute(a, s);
        break;
      case "action":
      case "formAction":
        if (typeof s == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (a === "formAction" ? (t !== "input" && Fe(e, t, "name", c.name, c, null), Fe(
            e,
            t,
            "formEncType",
            c.formEncType,
            c,
            null
          ), Fe(
            e,
            t,
            "formMethod",
            c.formMethod,
            c,
            null
          ), Fe(
            e,
            t,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : (Fe(e, t, "encType", c.encType, c, null), Fe(e, t, "method", c.method, c, null), Fe(e, t, "target", c.target, c, null)));
        if (s == null || typeof s == "symbol" || typeof s == "boolean") {
          e.removeAttribute(a);
          break;
        }
        s = Ji("" + s), e.setAttribute(a, s);
        break;
      case "onClick":
        s != null && (e.onclick = Zn);
        break;
      case "onScroll":
        s != null && we("scroll", e);
        break;
      case "onScrollEnd":
        s != null && we("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s))
            throw Error(u(61));
          if (a = s.__html, a != null) {
            if (c.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = s && typeof s != "function" && typeof s != "symbol";
        break;
      case "muted":
        e.muted = s && typeof s != "function" && typeof s != "symbol";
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
        if (s == null || typeof s == "function" || typeof s == "boolean" || typeof s == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Ji("" + s), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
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
        s != null && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(a, "" + s) : e.removeAttribute(a);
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
        s && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        s === !0 ? e.setAttribute(a, "") : s !== !1 && s != null && typeof s != "function" && typeof s != "symbol" ? e.setAttribute(a, s) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        s != null && typeof s != "function" && typeof s != "symbol" && !isNaN(s) && 1 <= s ? e.setAttribute(a, s) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s) ? e.removeAttribute(a) : e.setAttribute(a, s);
        break;
      case "popover":
        we("beforetoggle", e), we("toggle", e), Qi(e, "popover", s);
        break;
      case "xlinkActuate":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          s
        );
        break;
      case "xlinkArcrole":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          s
        );
        break;
      case "xlinkRole":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          s
        );
        break;
      case "xlinkShow":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          s
        );
        break;
      case "xlinkTitle":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          s
        );
        break;
      case "xlinkType":
        Qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          s
        );
        break;
      case "xmlBase":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          s
        );
        break;
      case "xmlLang":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          s
        );
        break;
      case "xmlSpace":
        Qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          s
        );
        break;
      case "is":
        Qi(e, "is", s);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Rx.get(a) || a, Qi(e, a, s));
    }
  }
  function qo(e, t, a, s, c, o) {
    switch (a) {
      case "style":
        If(e, s, o);
        break;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s))
            throw Error(u(61));
          if (a = s.__html, a != null) {
            if (c.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof s == "string" ? kl(e, s) : (typeof s == "number" || typeof s == "bigint") && kl(e, "" + s);
        break;
      case "onScroll":
        s != null && we("scroll", e);
        break;
      case "onScrollEnd":
        s != null && we("scrollend", e);
        break;
      case "onClick":
        s != null && (e.onclick = Zn);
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
        if (!$f.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (c = a.endsWith("Capture"), t = a.slice(2, c ? a.length - 7 : void 0), o = e[Ft] || null, o = o != null ? o[a] : null, typeof o == "function" && e.removeEventListener(t, o, c), typeof s == "function")) {
              typeof o != "function" && o !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, s, c);
              break e;
            }
            a in e ? e[a] = s : s === !0 ? e.setAttribute(a, "") : Qi(e, a, s);
          }
    }
  }
  function Bt(e, t, a) {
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
        we("error", e), we("load", e);
        var s = !1, c = !1, o;
        for (o in a)
          if (a.hasOwnProperty(o)) {
            var h = a[o];
            if (h != null)
              switch (o) {
                case "src":
                  s = !0;
                  break;
                case "srcSet":
                  c = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Fe(e, t, o, h, a, null);
              }
          }
        c && Fe(e, t, "srcSet", a.srcSet, a, null), s && Fe(e, t, "src", a.src, a, null);
        return;
      case "input":
        we("invalid", e);
        var y = o = h = c = null, E = null, z = null;
        for (s in a)
          if (a.hasOwnProperty(s)) {
            var X = a[s];
            if (X != null)
              switch (s) {
                case "name":
                  c = X;
                  break;
                case "type":
                  h = X;
                  break;
                case "checked":
                  E = X;
                  break;
                case "defaultChecked":
                  z = X;
                  break;
                case "value":
                  o = X;
                  break;
                case "defaultValue":
                  y = X;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (X != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Fe(e, t, s, X, a, null);
              }
          }
        Kf(
          e,
          o,
          y,
          E,
          z,
          h,
          c,
          !1
        );
        return;
      case "select":
        we("invalid", e), s = h = o = null;
        for (c in a)
          if (a.hasOwnProperty(c) && (y = a[c], y != null))
            switch (c) {
              case "value":
                o = y;
                break;
              case "defaultValue":
                h = y;
                break;
              case "multiple":
                s = y;
              default:
                Fe(e, t, c, y, a, null);
            }
        t = o, a = h, e.multiple = !!s, t != null ? Dl(e, !!s, t, !1) : a != null && Dl(e, !!s, a, !0);
        return;
      case "textarea":
        we("invalid", e), o = c = s = null;
        for (h in a)
          if (a.hasOwnProperty(h) && (y = a[h], y != null))
            switch (h) {
              case "value":
                s = y;
                break;
              case "defaultValue":
                c = y;
                break;
              case "children":
                o = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(u(91));
                break;
              default:
                Fe(e, t, h, y, a, null);
            }
        Qf(e, s, c, o);
        return;
      case "option":
        for (E in a)
          if (a.hasOwnProperty(E) && (s = a[E], s != null))
            switch (E) {
              case "selected":
                e.selected = s && typeof s != "function" && typeof s != "symbol";
                break;
              default:
                Fe(e, t, E, s, a, null);
            }
        return;
      case "dialog":
        we("beforetoggle", e), we("toggle", e), we("cancel", e), we("close", e);
        break;
      case "iframe":
      case "object":
        we("load", e);
        break;
      case "video":
      case "audio":
        for (s = 0; s < li.length; s++)
          we(li[s], e);
        break;
      case "image":
        we("error", e), we("load", e);
        break;
      case "details":
        we("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        we("error", e), we("load", e);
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
        for (z in a)
          if (a.hasOwnProperty(z) && (s = a[z], s != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Fe(e, t, z, s, a, null);
            }
        return;
      default:
        if (Wu(t)) {
          for (X in a)
            a.hasOwnProperty(X) && (s = a[X], s !== void 0 && qo(
              e,
              t,
              X,
              s,
              a,
              void 0
            ));
          return;
        }
    }
    for (y in a)
      a.hasOwnProperty(y) && (s = a[y], s != null && Fe(e, t, y, s, a, null));
  }
  function t1(e, t, a, s) {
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
        var c = null, o = null, h = null, y = null, E = null, z = null, X = null;
        for (H in a) {
          var Z = a[H];
          if (a.hasOwnProperty(H) && Z != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = Z;
              default:
                s.hasOwnProperty(H) || Fe(e, t, H, null, s, Z);
            }
        }
        for (var U in s) {
          var H = s[U];
          if (Z = a[U], s.hasOwnProperty(U) && (H != null || Z != null))
            switch (U) {
              case "type":
                o = H;
                break;
              case "name":
                c = H;
                break;
              case "checked":
                z = H;
                break;
              case "defaultChecked":
                X = H;
                break;
              case "value":
                h = H;
                break;
              case "defaultValue":
                y = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(u(137, t));
                break;
              default:
                H !== Z && Fe(
                  e,
                  t,
                  U,
                  H,
                  s,
                  Z
                );
            }
        }
        Iu(
          e,
          h,
          y,
          E,
          z,
          X,
          o,
          c
        );
        return;
      case "select":
        H = h = y = U = null;
        for (o in a)
          if (E = a[o], a.hasOwnProperty(o) && E != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                H = E;
              default:
                s.hasOwnProperty(o) || Fe(
                  e,
                  t,
                  o,
                  null,
                  s,
                  E
                );
            }
        for (c in s)
          if (o = s[c], E = a[c], s.hasOwnProperty(c) && (o != null || E != null))
            switch (c) {
              case "value":
                U = o;
                break;
              case "defaultValue":
                y = o;
                break;
              case "multiple":
                h = o;
              default:
                o !== E && Fe(
                  e,
                  t,
                  c,
                  o,
                  s,
                  E
                );
            }
        t = y, a = h, s = H, U != null ? Dl(e, !!a, U, !1) : !!s != !!a && (t != null ? Dl(e, !!a, t, !0) : Dl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        H = U = null;
        for (y in a)
          if (c = a[y], a.hasOwnProperty(y) && c != null && !s.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Fe(e, t, y, null, s, c);
            }
        for (h in s)
          if (c = s[h], o = a[h], s.hasOwnProperty(h) && (c != null || o != null))
            switch (h) {
              case "value":
                U = c;
                break;
              case "defaultValue":
                H = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(u(91));
                break;
              default:
                c !== o && Fe(e, t, h, c, s, o);
            }
        Ff(e, U, H);
        return;
      case "option":
        for (var oe in a)
          if (U = a[oe], a.hasOwnProperty(oe) && U != null && !s.hasOwnProperty(oe))
            switch (oe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Fe(
                  e,
                  t,
                  oe,
                  null,
                  s,
                  U
                );
            }
        for (E in s)
          if (U = s[E], H = a[E], s.hasOwnProperty(E) && U !== H && (U != null || H != null))
            switch (E) {
              case "selected":
                e.selected = U && typeof U != "function" && typeof U != "symbol";
                break;
              default:
                Fe(
                  e,
                  t,
                  E,
                  U,
                  s,
                  H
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
        for (var xe in a)
          U = a[xe], a.hasOwnProperty(xe) && U != null && !s.hasOwnProperty(xe) && Fe(e, t, xe, null, s, U);
        for (z in s)
          if (U = s[z], H = a[z], s.hasOwnProperty(z) && U !== H && (U != null || H != null))
            switch (z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(u(137, t));
                break;
              default:
                Fe(
                  e,
                  t,
                  z,
                  U,
                  s,
                  H
                );
            }
        return;
      default:
        if (Wu(t)) {
          for (var Qe in a)
            U = a[Qe], a.hasOwnProperty(Qe) && U !== void 0 && !s.hasOwnProperty(Qe) && qo(
              e,
              t,
              Qe,
              void 0,
              s,
              U
            );
          for (X in s)
            U = s[X], H = a[X], !s.hasOwnProperty(X) || U === H || U === void 0 && H === void 0 || qo(
              e,
              t,
              X,
              U,
              s,
              H
            );
          return;
        }
    }
    for (var D in a)
      U = a[D], a.hasOwnProperty(D) && U != null && !s.hasOwnProperty(D) && Fe(e, t, D, null, s, U);
    for (Z in s)
      U = s[Z], H = a[Z], !s.hasOwnProperty(Z) || U === H || U == null && H == null || Fe(e, t, Z, U, s, H);
  }
  function Jp(e) {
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
  function n1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), s = 0; s < a.length; s++) {
        var c = a[s], o = c.transferSize, h = c.initiatorType, y = c.duration;
        if (o && y && Jp(h)) {
          for (h = 0, y = c.responseEnd, s += 1; s < a.length; s++) {
            var E = a[s], z = E.startTime;
            if (z > y) break;
            var X = E.transferSize, Z = E.initiatorType;
            X && Jp(Z) && (E = E.responseEnd, h += X * (E < y ? 1 : (y - z) / (E - z)));
          }
          if (--s, t += 8 * (o + h) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ho = null, $o = null;
  function Kr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Wp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Pp(e, t) {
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
  function Go(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Yo = null;
  function a1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Yo ? !1 : (Yo = e, !0) : (Yo = null, !1);
  }
  var eg = typeof setTimeout == "function" ? setTimeout : void 0, l1 = typeof clearTimeout == "function" ? clearTimeout : void 0, tg = typeof Promise == "function" ? Promise : void 0, s1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof tg < "u" ? function(e) {
    return tg.resolve(null).then(e).catch(i1);
  } : eg;
  function i1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ba(e) {
    return e === "head";
  }
  function ng(e, t) {
    var a = t, s = 0;
    do {
      var c = a.nextSibling;
      if (e.removeChild(a), c && c.nodeType === 8)
        if (a = c.data, a === "/$" || a === "/&") {
          if (s === 0) {
            e.removeChild(c), ds(t);
            return;
          }
          s--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          s++;
        else if (a === "html")
          ii(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, ii(a);
          for (var o = a.firstChild; o; ) {
            var h = o.nextSibling, y = o.nodeName;
            o[js] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && o.rel.toLowerCase() === "stylesheet" || a.removeChild(o), o = h;
          }
        } else
          a === "body" && ii(e.ownerDocument.body);
      a = c;
    } while (a);
    ds(t);
  }
  function ag(e, t) {
    var a = e;
    e = 0;
    do {
      var s = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), s && s.nodeType === 8)
        if (a = s.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = s;
    } while (a);
  }
  function Vo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vo(a), Qu(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function r1(e, t, a, s) {
    for (; e.nodeType === 1; ) {
      var c = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!s && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (s) {
        if (!e[js])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = bn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function u1(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = bn(e.nextSibling), e === null)) return null;
    return e;
  }
  function lg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = bn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Xo(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ko(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function c1(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var s = function() {
        t(), a.removeEventListener("DOMContentLoaded", s);
      };
      a.addEventListener("DOMContentLoaded", s), e._reactRetry = s;
    }
  }
  function bn(e) {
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
  var Fo = null;
  function sg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return bn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ig(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function rg(e, t, a) {
    switch (t = Kr(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function ii(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Qu(e);
  }
  var _n = /* @__PURE__ */ new Map(), ug = /* @__PURE__ */ new Set();
  function Fr(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var da = Y.d;
  Y.d = {
    f: o1,
    r: d1,
    D: f1,
    C: m1,
    L: h1,
    m: p1,
    X: v1,
    S: g1,
    M: y1
  };
  function o1() {
    var e = da.f(), t = Br();
    return e || t;
  }
  function d1(e) {
    var t = Ml(e);
    t !== null && t.tag === 5 && t.type === "form" ? Eh(t) : da.r(e);
  }
  var us = typeof document > "u" ? null : document;
  function cg(e, t, a) {
    var s = us;
    if (s && typeof t == "string" && t) {
      var c = mn(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof a == "string" && (c += '[crossorigin="' + a + '"]'), ug.has(c) || (ug.add(c), e = { rel: e, crossOrigin: a, href: t }, s.querySelector(c) === null && (t = s.createElement("link"), Bt(t, "link", e), Et(t), s.head.appendChild(t)));
    }
  }
  function f1(e) {
    da.D(e), cg("dns-prefetch", e, null);
  }
  function m1(e, t) {
    da.C(e, t), cg("preconnect", e, t);
  }
  function h1(e, t, a) {
    da.L(e, t, a);
    var s = us;
    if (s && e && t) {
      var c = 'link[rel="preload"][as="' + mn(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (c += '[imagesrcset="' + mn(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (c += '[imagesizes="' + mn(
        a.imageSizes
      ) + '"]')) : c += '[href="' + mn(e) + '"]';
      var o = c;
      switch (t) {
        case "style":
          o = cs(e);
          break;
        case "script":
          o = os(e);
      }
      _n.has(o) || (e = b(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), _n.set(o, e), s.querySelector(c) !== null || t === "style" && s.querySelector(ri(o)) || t === "script" && s.querySelector(ui(o)) || (t = s.createElement("link"), Bt(t, "link", e), Et(t), s.head.appendChild(t)));
    }
  }
  function p1(e, t) {
    da.m(e, t);
    var a = us;
    if (a && e) {
      var s = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + mn(s) + '"][href="' + mn(e) + '"]', o = c;
      switch (s) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = os(e);
      }
      if (!_n.has(o) && (e = b({ rel: "modulepreload", href: e }, t), _n.set(o, e), a.querySelector(c) === null)) {
        switch (s) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ui(o)))
              return;
        }
        s = a.createElement("link"), Bt(s, "link", e), Et(s), a.head.appendChild(s);
      }
    }
  }
  function g1(e, t, a) {
    da.S(e, t, a);
    var s = us;
    if (s && e) {
      var c = Al(s).hoistableStyles, o = cs(e);
      t = t || "default";
      var h = c.get(o);
      if (!h) {
        var y = { loading: 0, preload: null };
        if (h = s.querySelector(
          ri(o)
        ))
          y.loading = 5;
        else {
          e = b(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = _n.get(o)) && Qo(e, a);
          var E = h = s.createElement("link");
          Et(E), Bt(E, "link", e), E._p = new Promise(function(z, X) {
            E.onload = z, E.onerror = X;
          }), E.addEventListener("load", function() {
            y.loading |= 1;
          }), E.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, Qr(h, t, s);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: y
        }, c.set(o, h);
      }
    }
  }
  function v1(e, t) {
    da.X(e, t);
    var a = us;
    if (a && e) {
      var s = Al(a).hoistableScripts, c = os(e), o = s.get(c);
      o || (o = a.querySelector(ui(c)), o || (e = b({ src: e, async: !0 }, t), (t = _n.get(c)) && Zo(e, t), o = a.createElement("script"), Et(o), Bt(o, "link", e), a.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, s.set(c, o));
    }
  }
  function y1(e, t) {
    da.M(e, t);
    var a = us;
    if (a && e) {
      var s = Al(a).hoistableScripts, c = os(e), o = s.get(c);
      o || (o = a.querySelector(ui(c)), o || (e = b({ src: e, async: !0, type: "module" }, t), (t = _n.get(c)) && Zo(e, t), o = a.createElement("script"), Et(o), Bt(o, "link", e), a.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, s.set(c, o));
    }
  }
  function og(e, t, a, s) {
    var c = (c = le.current) ? Fr(c) : null;
    if (!c) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = cs(a.href), a = Al(
          c
        ).hoistableStyles, s = a.get(t), s || (s = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, s)), s) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = cs(a.href);
          var o = Al(
            c
          ).hoistableStyles, h = o.get(e);
          if (h || (c = c.ownerDocument || c, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, h), (o = c.querySelector(
            ri(e)
          )) && !o._p && (h.instance = o, h.state.loading = 5), _n.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, _n.set(e, a), o || x1(
            c,
            e,
            a,
            h.state
          ))), t && s === null)
            throw Error(u(528, ""));
          return h;
        }
        if (t && s !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = os(a), a = Al(
          c
        ).hoistableScripts, s = a.get(t), s || (s = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, s)), s) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function cs(e) {
    return 'href="' + mn(e) + '"';
  }
  function ri(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function dg(e) {
    return b({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function x1(e, t, a, s) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? s.loading = 1 : (t = e.createElement("link"), s.preload = t, t.addEventListener("load", function() {
      return s.loading |= 1;
    }), t.addEventListener("error", function() {
      return s.loading |= 2;
    }), Bt(t, "link", a), Et(t), e.head.appendChild(t));
  }
  function os(e) {
    return '[src="' + mn(e) + '"]';
  }
  function ui(e) {
    return "script[async]" + e;
  }
  function fg(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var s = e.querySelector(
            'style[data-href~="' + mn(a.href) + '"]'
          );
          if (s)
            return t.instance = s, Et(s), s;
          var c = b({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return s = (e.ownerDocument || e).createElement(
            "style"
          ), Et(s), Bt(s, "style", c), Qr(s, a.precedence, e), t.instance = s;
        case "stylesheet":
          c = cs(a.href);
          var o = e.querySelector(
            ri(c)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, Et(o), o;
          s = dg(a), (c = _n.get(c)) && Qo(s, c), o = (e.ownerDocument || e).createElement("link"), Et(o);
          var h = o;
          return h._p = new Promise(function(y, E) {
            h.onload = y, h.onerror = E;
          }), Bt(o, "link", s), t.state.loading |= 4, Qr(o, a.precedence, e), t.instance = o;
        case "script":
          return o = os(a.src), (c = e.querySelector(
            ui(o)
          )) ? (t.instance = c, Et(c), c) : (s = a, (c = _n.get(o)) && (s = b({}, a), Zo(s, c)), e = e.ownerDocument || e, c = e.createElement("script"), Et(c), Bt(c, "link", s), e.head.appendChild(c), t.instance = c);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (s = t.instance, t.state.loading |= 4, Qr(s, a.precedence, e));
    return t.instance;
  }
  function Qr(e, t, a) {
    for (var s = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = s.length ? s[s.length - 1] : null, o = c, h = 0; h < s.length; h++) {
      var y = s[h];
      if (y.dataset.precedence === t) o = y;
      else if (o !== c) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Qo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Zo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Zr = null;
  function mg(e, t, a) {
    if (Zr === null) {
      var s = /* @__PURE__ */ new Map(), c = Zr = /* @__PURE__ */ new Map();
      c.set(a, s);
    } else
      c = Zr, s = c.get(a), s || (s = /* @__PURE__ */ new Map(), c.set(a, s));
    if (s.has(e)) return s;
    for (s.set(e, null), a = a.getElementsByTagName(e), c = 0; c < a.length; c++) {
      var o = a[c];
      if (!(o[js] || o[kt] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = o.getAttribute(t) || "";
        h = e + h;
        var y = s.get(h);
        y ? y.push(o) : s.set(h, [o]);
      }
    }
    return s;
  }
  function hg(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function b1(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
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
  function pg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function _1(e, t, a, s) {
    if (a.type === "stylesheet" && (typeof s.media != "string" || matchMedia(s.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var c = cs(s.href), o = t.querySelector(
          ri(c)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ir.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = o, Et(o);
          return;
        }
        o = t.ownerDocument || t, s = dg(s), (c = _n.get(c)) && Qo(s, c), o = o.createElement("link"), Et(o);
        var h = o;
        h._p = new Promise(function(y, E) {
          h.onload = y, h.onerror = E;
        }), Bt(o, "link", s), a.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Ir.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Io = 0;
  function S1(e, t) {
    return e.stylesheets && e.count === 0 && Wr(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var s = setTimeout(function() {
        if (e.stylesheets && Wr(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Io === 0 && (Io = 62500 * n1());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Wr(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > Io ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(s), clearTimeout(c);
      };
    } : null;
  }
  function Ir() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Wr(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Jr = null;
  function Wr(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Jr = /* @__PURE__ */ new Map(), t.forEach(N1, e), Jr = null, Ir.call(e));
  }
  function N1(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Jr.get(e);
      if (a) var s = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Jr.set(e, a);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < c.length; o++) {
          var h = c[o];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (a.set(h.dataset.precedence, h), s = h);
        }
        s && a.set(null, s);
      }
      c = t.instance, h = c.getAttribute("data-precedence"), o = a.get(h) || s, o === s && a.set(null, c), a.set(h, c), this.count++, s = Ir.bind(this), c.addEventListener("load", s), c.addEventListener("error", s), o ? o.parentNode.insertBefore(c, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ci = {
    $$typeof: K,
    Provider: null,
    Consumer: null,
    _currentValue: ie,
    _currentValue2: ie,
    _threadCount: 0
  };
  function j1(e, t, a, s, c, o, h, y, E) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Vu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Vu(0), this.hiddenUpdates = Vu(null), this.identifierPrefix = s, this.onUncaughtError = c, this.onCaughtError = o, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function gg(e, t, a, s, c, o, h, y, E, z, X, Z) {
    return e = new j1(
      e,
      t,
      a,
      h,
      E,
      z,
      X,
      Z,
      y
    ), t = 1, o === !0 && (t |= 24), o = an(3, null, null, t), e.current = o, o.stateNode = e, t = Rc(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: s,
      isDehydrated: a,
      cache: t
    }, Oc(o), e;
  }
  function vg(e) {
    return e ? (e = $l, e) : $l;
  }
  function yg(e, t, a, s, c, o) {
    c = vg(c), s.context === null ? s.context = c : s.pendingContext = c, s = wa(t), s.payload = { element: a }, o = o === void 0 ? null : o, o !== null && (s.callback = o), a = Ra(e, s, t), a !== null && (Pt(a, e, t), $s(a, e, t));
  }
  function xg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Jo(e, t) {
    xg(e, t), (e = e.alternate) && xg(e, t);
  }
  function bg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = rl(e, 67108864);
      t !== null && Pt(t, e, 67108864), Jo(e, 67108864);
    }
  }
  function _g(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = cn();
      t = Xu(t);
      var a = rl(e, t);
      a !== null && Pt(a, e, t), Jo(e, t);
    }
  }
  var Pr = !0;
  function E1(e, t, a, s) {
    var c = R.T;
    R.T = null;
    var o = Y.p;
    try {
      Y.p = 2, Wo(e, t, a, s);
    } finally {
      Y.p = o, R.T = c;
    }
  }
  function T1(e, t, a, s) {
    var c = R.T;
    R.T = null;
    var o = Y.p;
    try {
      Y.p = 8, Wo(e, t, a, s);
    } finally {
      Y.p = o, R.T = c;
    }
  }
  function Wo(e, t, a, s) {
    if (Pr) {
      var c = Po(s);
      if (c === null)
        Bo(
          e,
          t,
          s,
          eu,
          a
        ), Ng(e, s);
      else if (R1(
        c,
        e,
        t,
        a,
        s
      ))
        s.stopPropagation();
      else if (Ng(e, s), t & 4 && -1 < w1.indexOf(e)) {
        for (; c !== null; ) {
          var o = Ml(c);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var h = nl(o.pendingLanes);
                  if (h !== 0) {
                    var y = o;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; h; ) {
                      var E = 1 << 31 - tn(h);
                      y.entanglements[1] |= E, h &= ~E;
                    }
                    qn(o), (qe & 6) === 0 && (Ur = He() + 500, ai(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = rl(o, 2), y !== null && Pt(y, o, 2), Br(), Jo(o, 2);
            }
          if (o = Po(s), o === null && Bo(
            e,
            t,
            s,
            eu,
            a
          ), o === c) break;
          c = o;
        }
        c !== null && s.stopPropagation();
      } else
        Bo(
          e,
          t,
          s,
          null,
          a
        );
    }
  }
  function Po(e) {
    return e = ec(e), ed(e);
  }
  var eu = null;
  function ed(e) {
    if (eu = null, e = Cl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return eu = e, null;
  }
  function Sg(e) {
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
        switch (zn()) {
          case Tn:
            return 2;
          case Kn:
            return 8;
          case Fn:
          case Nt:
            return 32;
          case B:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var td = !1, qa = null, Ha = null, $a = null, oi = /* @__PURE__ */ new Map(), di = /* @__PURE__ */ new Map(), Ga = [], w1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ng(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        qa = null;
        break;
      case "dragenter":
      case "dragleave":
        Ha = null;
        break;
      case "mouseover":
      case "mouseout":
        $a = null;
        break;
      case "pointerover":
      case "pointerout":
        oi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        di.delete(t.pointerId);
    }
  }
  function fi(e, t, a, s, c, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: s,
      nativeEvent: o,
      targetContainers: [c]
    }, t !== null && (t = Ml(t), t !== null && bg(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function R1(e, t, a, s, c) {
    switch (t) {
      case "focusin":
        return qa = fi(
          qa,
          e,
          t,
          a,
          s,
          c
        ), !0;
      case "dragenter":
        return Ha = fi(
          Ha,
          e,
          t,
          a,
          s,
          c
        ), !0;
      case "mouseover":
        return $a = fi(
          $a,
          e,
          t,
          a,
          s,
          c
        ), !0;
      case "pointerover":
        var o = c.pointerId;
        return oi.set(
          o,
          fi(
            oi.get(o) || null,
            e,
            t,
            a,
            s,
            c
          )
        ), !0;
      case "gotpointercapture":
        return o = c.pointerId, di.set(
          o,
          fi(
            di.get(o) || null,
            e,
            t,
            a,
            s,
            c
          )
        ), !0;
    }
    return !1;
  }
  function jg(e) {
    var t = Cl(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Bf(e.priority, function() {
              _g(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(a), t !== null) {
            e.blockedOn = t, Bf(e.priority, function() {
              _g(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function tu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Po(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var s = new a.constructor(
          a.type,
          a
        );
        Pu = s, a.target.dispatchEvent(s), Pu = null;
      } else
        return t = Ml(a), t !== null && bg(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Eg(e, t, a) {
    tu(e) && a.delete(t);
  }
  function C1() {
    td = !1, qa !== null && tu(qa) && (qa = null), Ha !== null && tu(Ha) && (Ha = null), $a !== null && tu($a) && ($a = null), oi.forEach(Eg), di.forEach(Eg);
  }
  function nu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, td || (td = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      C1
    )));
  }
  var au = null;
  function Tg(e) {
    au !== e && (au = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        au === e && (au = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], s = e[t + 1], c = e[t + 2];
          if (typeof s != "function") {
            if (ed(s || a) === null)
              continue;
            break;
          }
          var o = Ml(a);
          o !== null && (e.splice(t, 3), t -= 3, Wc(
            o,
            {
              pending: !0,
              data: c,
              method: a.method,
              action: s
            },
            s,
            c
          ));
        }
      }
    ));
  }
  function ds(e) {
    function t(E) {
      return nu(E, e);
    }
    qa !== null && nu(qa, e), Ha !== null && nu(Ha, e), $a !== null && nu($a, e), oi.forEach(t), di.forEach(t);
    for (var a = 0; a < Ga.length; a++) {
      var s = Ga[a];
      s.blockedOn === e && (s.blockedOn = null);
    }
    for (; 0 < Ga.length && (a = Ga[0], a.blockedOn === null); )
      jg(a), a.blockedOn === null && Ga.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (s = 0; s < a.length; s += 3) {
        var c = a[s], o = a[s + 1], h = c[Ft] || null;
        if (typeof o == "function")
          h || Tg(a);
        else if (h) {
          var y = null;
          if (o && o.hasAttribute("formAction")) {
            if (c = o, h = o[Ft] || null)
              y = h.formAction;
            else if (ed(c) !== null) continue;
          } else y = h.action;
          typeof y == "function" ? a[s + 1] = y : (a.splice(s, 3), s -= 3), Tg(a);
        }
      }
  }
  function wg() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(h) {
            return c = h;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      c !== null && (c(), c = null), s || setTimeout(a, 20);
    }
    function a() {
      if (!s && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var s = !1, c = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        s = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), c !== null && (c(), c = null);
      };
    }
  }
  function nd(e) {
    this._internalRoot = e;
  }
  lu.prototype.render = nd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var a = t.current, s = cn();
    yg(a, s, e, t, null, null);
  }, lu.prototype.unmount = nd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      yg(e.current, 2, null, e, null, null), Br(), t[Rl] = null;
    }
  };
  function lu(e) {
    this._internalRoot = e;
  }
  lu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Lf();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ga.length && t !== 0 && t < Ga[a].priority; a++) ;
      Ga.splice(a, 0, e), a === 0 && jg(e);
    }
  };
  var Rg = l.version;
  if (Rg !== "19.2.6")
    throw Error(
      u(
        527,
        Rg,
        "19.2.6"
      )
    );
  Y.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = v(t), e = e !== null ? _(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var M1 = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.6"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var su = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!su.isDisabled && su.supportsFiber)
      try {
        et = su.inject(
          M1
        ), jt = su;
      } catch {
      }
  }
  return hi.createRoot = function(e, t) {
    if (!d(e)) throw Error(u(299));
    var a = !1, s = "", c = zh, o = Uh, h = Lh;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = gg(
      e,
      1,
      !1,
      null,
      null,
      a,
      s,
      null,
      c,
      o,
      h,
      wg
    ), e[Rl] = t.current, Lo(e), new nd(t);
  }, hi.hydrateRoot = function(e, t, a) {
    if (!d(e)) throw Error(u(299));
    var s = !1, c = "", o = zh, h = Uh, y = Lh, E = null;
    return a != null && (a.unstable_strictMode === !0 && (s = !0), a.identifierPrefix !== void 0 && (c = a.identifierPrefix), a.onUncaughtError !== void 0 && (o = a.onUncaughtError), a.onCaughtError !== void 0 && (h = a.onCaughtError), a.onRecoverableError !== void 0 && (y = a.onRecoverableError), a.formState !== void 0 && (E = a.formState)), t = gg(
      e,
      1,
      !0,
      t,
      a ?? null,
      s,
      c,
      E,
      o,
      h,
      y,
      wg
    ), t.context = vg(null), a = t.current, s = cn(), s = Xu(s), c = wa(s), c.callback = null, Ra(a, c, s), a = s, t.current.lanes = a, Ns(t, a), qn(t), e[Rl] = t.current, Lo(e), new lu(t);
  }, hi.version = "19.2.6", hi;
}
var Bg;
function $1() {
  if (Bg) return sd.exports;
  Bg = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), sd.exports = H1(), sd.exports;
}
var G1 = $1(), cd = { exports: {} }, od = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qg;
function Y1() {
  if (qg) return od;
  qg = 1;
  var n = Nu();
  function l(b, S) {
    return b === S && (b !== 0 || 1 / b === 1 / S) || b !== b && S !== S;
  }
  var i = typeof Object.is == "function" ? Object.is : l, u = n.useState, d = n.useEffect, f = n.useLayoutEffect, m = n.useDebugValue;
  function p(b, S) {
    var j = S(), T = u({ inst: { value: j, getSnapshot: S } }), C = T[0].inst, $ = T[1];
    return f(
      function() {
        C.value = j, C.getSnapshot = S, g(C) && $({ inst: C });
      },
      [b, j, S]
    ), d(
      function() {
        return g(C) && $({ inst: C }), b(function() {
          g(C) && $({ inst: C });
        });
      },
      [b]
    ), m(j), j;
  }
  function g(b) {
    var S = b.getSnapshot;
    b = b.value;
    try {
      var j = S();
      return !i(b, j);
    } catch {
      return !0;
    }
  }
  function v(b, S) {
    return S();
  }
  var _ = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? v : p;
  return od.useSyncExternalStore = n.useSyncExternalStore !== void 0 ? n.useSyncExternalStore : _, od;
}
var Hg;
function V1() {
  return Hg || (Hg = 1, cd.exports = Y1()), cd.exports;
}
var $g = V1();
const ny = 0, ay = 1, ly = 2, Gg = 3;
var Yg = Object.prototype.hasOwnProperty;
function Cd(n, l) {
  var i, u;
  if (n === l) return !0;
  if (n && l && (i = n.constructor) === l.constructor) {
    if (i === Date) return n.getTime() === l.getTime();
    if (i === RegExp) return n.toString() === l.toString();
    if (i === Array) {
      if ((u = n.length) === l.length)
        for (; u-- && Cd(n[u], l[u]); ) ;
      return u === -1;
    }
    if (!i || typeof n == "object") {
      u = 0;
      for (i in n)
        if (Yg.call(n, i) && ++u && !Yg.call(l, i) || !(i in l) || !Cd(n[i], l[i])) return !1;
      return Object.keys(l).length === u;
    }
  }
  return n !== n && l !== l;
}
const ma = /* @__PURE__ */ new WeakMap(), ha = () => {
}, Ht = (
  /*#__NOINLINE__*/
  ha()
), Md = Object, Me = (n) => n === Ht, Gn = (n) => typeof n == "function", Ia = (n, l) => ({
  ...n,
  ...l
}), sy = (n) => Gn(n.then), dd = {}, iu = {}, uf = "undefined", Ui = typeof window != uf, Ad = typeof document != uf, X1 = Ui && "Deno" in window, K1 = () => Ui && typeof window.requestAnimationFrame != uf, iy = (n, l) => {
  const i = ma.get(n);
  return [
    // Getter
    () => !Me(l) && n.get(l) || dd,
    // Setter
    (u) => {
      if (!Me(l)) {
        const d = n.get(l);
        l in iu || (iu[l] = d), i[5](l, Ia(d, u), d || dd);
      }
    },
    // Subscriber
    i[6],
    // Get server cache snapshot
    () => !Me(l) && l in iu ? iu[l] : !Me(l) && n.get(l) || dd
  ];
};
let Od = !0;
const F1 = () => Od, [Dd, kd] = Ui && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  ha,
  ha
], Q1 = () => {
  const n = Ad && document.visibilityState;
  return Me(n) || n !== "hidden";
}, Z1 = (n) => (Ad && document.addEventListener("visibilitychange", n), Dd("focus", n), () => {
  Ad && document.removeEventListener("visibilitychange", n), kd("focus", n);
}), I1 = (n) => {
  const l = () => {
    Od = !0, n();
  }, i = () => {
    Od = !1;
  };
  return Dd("online", l), Dd("offline", i), () => {
    kd("online", l), kd("offline", i);
  };
}, J1 = {
  isOnline: F1,
  isVisible: Q1
}, W1 = {
  initFocus: Z1,
  initReconnect: I1
}, Vg = !rf.useId, ms = !Ui || X1, P1 = (n) => K1() ? window.requestAnimationFrame(n) : setTimeout(n, 1), fd = ms ? x.useEffect : x.useLayoutEffect, md = typeof navigator < "u" && navigator.connection, Xg = !ms && md && ([
  "slow-2g",
  "2g"
].includes(md.effectiveType) || md.saveData), ru = /* @__PURE__ */ new WeakMap(), e_ = (n) => Md.prototype.toString.call(n), hd = (n, l) => n === `[object ${l}]`;
let t_ = 0;
const zd = (n) => {
  const l = typeof n, i = e_(n), u = hd(i, "Date"), d = hd(i, "RegExp"), f = hd(i, "Object");
  let m, p;
  if (Md(n) === n && !u && !d) {
    if (m = ru.get(n), m) return m;
    if (m = ++t_ + "~", ru.set(n, m), Array.isArray(n)) {
      for (m = "@", p = 0; p < n.length; p++)
        m += zd(n[p]) + ",";
      ru.set(n, m);
    }
    if (f) {
      m = "#";
      const g = Md.keys(n).sort();
      for (; !Me(p = g.pop()); )
        Me(n[p]) || (m += p + ":" + zd(n[p]) + ",");
      ru.set(n, m);
    }
  } else
    m = u ? n.toJSON() : l == "symbol" ? n.toString() : l == "string" ? JSON.stringify(n) : "" + n;
  return m;
}, cf = (n) => {
  if (Gn(n))
    try {
      n = n();
    } catch {
      n = "";
    }
  const l = n;
  return n = typeof n == "string" ? n : (Array.isArray(n) ? n.length : n) ? zd(n) : "", [
    n,
    l
  ];
};
let n_ = 0;
const Ud = () => ++n_;
async function ry(...n) {
  const [l, i, u, d] = n, f = Ia({
    populateCache: !0,
    throwOnError: !0
  }, typeof d == "boolean" ? {
    revalidate: d
  } : d || {});
  let m = f.populateCache;
  const p = f.rollbackOnError;
  let g = f.optimisticData;
  const v = (S) => typeof p == "function" ? p(S) : p !== !1, _ = f.throwOnError;
  if (Gn(i)) {
    const S = i, j = [], T = l.keys();
    for (const C of T)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(C) && S(l.get(C)._k) && j.push(C);
    return Promise.all(j.map(b));
  }
  return b(i);
  async function b(S) {
    const [j] = cf(S);
    if (!j) return;
    const [T, C] = iy(l, j), [$, G, V, K] = ma.get(l), M = () => {
      const J = $[j];
      return (Gn(f.revalidate) ? f.revalidate(T().data, S) : f.revalidate !== !1) && (delete V[j], delete K[j], J && J[0]) ? J[0](ly).then(() => T().data) : T().data;
    };
    if (n.length < 3)
      return M();
    let A = u, P, ee = !1;
    const q = Ud();
    G[j] = [
      q,
      0
    ];
    const te = !Me(g), se = T(), I = se.data, O = se._c, Q = Me(O) ? I : O;
    if (te && (g = Gn(g) ? g(Q, I) : g, C({
      data: g,
      _c: Q
    })), Gn(A))
      try {
        A = A(Q);
      } catch (J) {
        P = J, ee = !0;
      }
    if (A && sy(A))
      if (A = await A.catch((J) => {
        P = J, ee = !0;
      }), q !== G[j][0]) {
        if (ee) throw P;
        return A;
      } else ee && te && v(P) && (m = !0, C({
        data: Q,
        _c: Ht
      }));
    if (m && !ee)
      if (Gn(m)) {
        const J = m(A, Q);
        C({
          data: J,
          error: Ht,
          _c: Ht
        });
      } else
        C({
          data: A,
          error: Ht,
          _c: Ht
        });
    if (G[j][1] = Ud(), Promise.resolve(M()).then(() => {
      C({
        _c: Ht
      });
    }), ee) {
      if (_) throw P;
      return;
    }
    return A;
  }
}
const Kg = (n, l) => {
  for (const i in n)
    n[i][0] && n[i][0](l);
}, a_ = (n, l) => {
  if (!ma.has(n)) {
    const i = Ia(W1, l), u = /* @__PURE__ */ Object.create(null), d = ry.bind(Ht, n);
    let f = ha;
    const m = /* @__PURE__ */ Object.create(null), p = (_, b) => {
      const S = m[_] || [];
      return m[_] = S, S.push(b), () => S.splice(S.indexOf(b), 1);
    }, g = (_, b, S) => {
      n.set(_, b);
      const j = m[_];
      if (j)
        for (const T of j)
          T(b, S);
    }, v = () => {
      if (!ma.has(n) && (ma.set(n, [
        u,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        d,
        g,
        p
      ]), !ms)) {
        const _ = i.initFocus(setTimeout.bind(Ht, Kg.bind(Ht, u, ny))), b = i.initReconnect(setTimeout.bind(Ht, Kg.bind(Ht, u, ay)));
        f = () => {
          _ && _(), b && b(), ma.delete(n);
        };
      }
    };
    return v(), [
      n,
      d,
      v,
      f
    ];
  }
  return [
    n,
    ma.get(n)[4]
  ];
}, l_ = (n, l, i, u, d) => {
  const f = i.errorRetryCount, m = d.retryCount, p = ~~((Math.random() + 0.5) * (1 << (m < 8 ? m : 8))) * i.errorRetryInterval;
  !Me(f) && m > f || setTimeout(u, p, d);
}, s_ = Cd, [uy, i_] = a_(/* @__PURE__ */ new Map()), r_ = Ia(
  {
    // events
    onLoadingSlow: ha,
    onSuccess: ha,
    onError: ha,
    onErrorRetry: l_,
    onDiscarded: ha,
    // switches
    revalidateOnFocus: !0,
    revalidateOnReconnect: !0,
    revalidateIfStale: !0,
    shouldRetryOnError: !0,
    // timeouts
    errorRetryInterval: Xg ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: Xg ? 5e3 : 3e3,
    // providers
    compare: s_,
    isPaused: () => !1,
    cache: uy,
    mutate: i_,
    fallback: {}
  },
  // use web preset by default
  J1
), u_ = (n, l) => {
  const i = Ia(n, l);
  if (l) {
    const { use: u, fallback: d } = n, { use: f, fallback: m } = l;
    u && f && (i.use = u.concat(f)), d && m && (i.fallback = Ia(d, m));
  }
  return i;
}, c_ = x.createContext({}), o_ = "$inf$", cy = Ui && window.__SWR_DEVTOOLS_USE__, d_ = cy ? window.__SWR_DEVTOOLS_USE__ : [], f_ = () => {
  cy && (window.__SWR_DEVTOOLS_REACT__ = rf);
}, m_ = (n) => Gn(n[1]) ? [
  n[0],
  n[1],
  n[2] || {}
] : [
  n[0],
  null,
  (n[1] === null ? n[2] : n[1]) || {}
], h_ = () => {
  const n = x.useContext(c_);
  return x.useMemo(() => Ia(r_, n), [
    n
  ]);
}, p_ = (n) => (l, i, u) => n(l, i && ((...f) => {
  const [m] = cf(l), [, , , p] = ma.get(uy);
  if (m.startsWith(o_))
    return i(...f);
  const g = p[m];
  return Me(g) ? i(...f) : (delete p[m], g);
}), u), g_ = d_.concat(p_), v_ = (n) => function(...i) {
  const u = h_(), [d, f, m] = m_(i), p = u_(u, m);
  let g = n;
  const { use: v } = p, _ = (v || []).concat(g_);
  for (let b = _.length; b--; )
    g = _[b](g);
  return g(d, f || p.fetcher || null, p);
}, y_ = (n, l, i) => {
  const u = l[n] || (l[n] = []);
  return u.push(i), () => {
    const d = u.indexOf(i);
    d >= 0 && (u[d] = u[u.length - 1], u.pop());
  };
};
f_();
const pd = rf.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
// and emitting an error.
// We assume that this is only for the `use(thenable)` case, not `use(context)`.
// https://github.com/facebook/react/blob/aed00dacfb79d17c53218404c52b1c7aa59c4a89/packages/react-server/src/ReactFizzThenable.js#L45
((n) => {
  switch (n.status) {
    case "pending":
      throw n;
    case "fulfilled":
      return n.value;
    case "rejected":
      throw n.reason;
    default:
      throw n.status = "pending", n.then((l) => {
        n.status = "fulfilled", n.value = l;
      }, (l) => {
        n.status = "rejected", n.reason = l;
      }), n;
  }
}), gd = {
  dedupe: !0
}, Fg = Promise.resolve(Ht), x_ = () => ha, b_ = (n, l, i) => {
  const { cache: u, compare: d, suspense: f, fallbackData: m, revalidateOnMount: p, revalidateIfStale: g, refreshInterval: v, refreshWhenHidden: _, refreshWhenOffline: b, keepPreviousData: S, strictServerPrefetchWarning: j } = i, [T, C, $, G] = ma.get(u), [V, K] = cf(n), M = x.useRef(!1), A = x.useRef(!1), P = x.useRef(V), ee = x.useRef(l), q = x.useRef(i), te = () => q.current, se = () => te().isVisible() && te().isOnline(), [I, O, Q, J] = iy(u, V), ue = x.useRef({}).current, R = Me(m) ? Me(i.fallback) ? Ht : i.fallback[V] : m, Y = (Be, Ie) => {
    for (const Ve in ue) {
      const Xe = Ve;
      if (Xe === "data") {
        if (!d(Be[Xe], Ie[Xe]) && (!Me(Be[Xe]) || !d(le, Ie[Xe])))
          return !1;
      } else if (Ie[Xe] !== Be[Xe])
        return !1;
    }
    return !0;
  }, ie = !M.current, ye = x.useMemo(() => {
    const Be = I(), Ie = J(), Ve = (tt) => {
      const He = Ia(tt);
      return delete He._k, (() => {
        if (!V || !l || te().isPaused()) return !1;
        if (ie && !Me(p)) return p;
        const Tn = Me(R) ? He.data : R;
        return Me(Tn) || g;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...He
      } : He;
    }, Xe = Ve(Be), Dt = Be === Ie ? Xe : Ve(Ie);
    let bt = Xe;
    return [
      () => {
        const tt = Ve(I());
        return Y(tt, bt) ? (bt.data = tt.data, bt.isLoading = tt.isLoading, bt.isValidating = tt.isValidating, bt.error = tt.error, bt) : (bt = tt, tt);
      },
      () => Dt
    ];
  }, [
    u,
    V
  ]), ne = $g.useSyncExternalStore(x.useCallback(
    (Be) => Q(V, (Ie, Ve) => {
      Y(Ve, Ie) || Be();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      u,
      V
    ]
  ), ye[0], ye[1]), N = T[V] && T[V].length > 0, L = ne.data, ae = Me(L) ? R && sy(R) ? pd(R) : R : L, W = ne.error, ce = x.useRef(ae), le = S ? Me(L) ? Me(ce.current) ? ae : ce.current : L : ae, de = V && Me(ae), re = x.useRef(null);
  !ms && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  $g.useSyncExternalStore(x_, () => (re.current = !1, re), () => (re.current = !0, re));
  const be = re.current;
  j && be && !f && de && console.warn(`Missing pre-initiated data for serialized key "${V}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const Ae = !V || !l || te().isPaused() || N && !Me(W) ? !1 : ie && !Me(p) ? p : f ? Me(ae) ? !1 : g : Me(ae) || g, At = ie && Ae, kn = Me(ne.isValidating) ? At : ne.isValidating, wl = Me(ne.isLoading) ? At : ne.isLoading, Ot = x.useCallback(
    async (Be) => {
      const Ie = ee.current;
      if (!V || !Ie || A.current || te().isPaused())
        return !1;
      let Ve, Xe, Dt = !0;
      const bt = Be || {}, tt = !$[V] || !bt.dedupe, He = () => Vg ? !A.current && V === P.current && M.current : V === P.current, zn = {
        isValidating: !1,
        isLoading: !1
      }, Tn = () => {
        O(zn);
      }, Kn = () => {
        const Nt = $[V];
        Nt && Nt[1] === Xe && delete $[V];
      }, Fn = {
        isValidating: !0
      };
      Me(I().data) && (Fn.isLoading = !0);
      try {
        if (tt && (O(Fn), i.loadingTimeout && Me(I().data) && setTimeout(() => {
          Dt && He() && te().onLoadingSlow(V, i);
        }, i.loadingTimeout), $[V] = [
          Ie(K),
          Ud()
        ]), [Ve, Xe] = $[V], Ve = await Ve, tt && setTimeout(Kn, i.dedupingInterval), !$[V] || $[V][1] !== Xe)
          return tt && He() && te().onDiscarded(V), !1;
        zn.error = Ht;
        const Nt = C[V];
        if (!Me(Nt) && // case 1
        (Xe <= Nt[0] || // case 2
        Xe <= Nt[1] || // case 3
        Nt[1] === 0))
          return Tn(), tt && He() && te().onDiscarded(V), !1;
        const B = I().data;
        zn.data = d(B, Ve) ? B : Ve, tt && He() && te().onSuccess(Ve, V, i);
      } catch (Nt) {
        Kn();
        const B = te(), { shouldRetryOnError: fe } = B;
        B.isPaused() || (zn.error = Nt, tt && He() && (B.onError(Nt, V, B), (fe === !0 || Gn(fe) && fe(Nt)) && (!te().revalidateOnFocus || !te().revalidateOnReconnect || se()) && B.onErrorRetry(Nt, V, B, (Je) => {
          const et = T[V];
          et && et[0] && et[0](Gg, Je);
        }, {
          retryCount: (bt.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return Dt = !1, Tn(), !0;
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
      V,
      u
    ]
  ), Xn = x.useCallback(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...Be) => ry(u, P.current, ...Be),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (fd(() => {
    ee.current = l, q.current = i, Me(L) || (ce.current = L);
  }), fd(() => {
    if (!V) return;
    const Be = Ot.bind(Ht, gd);
    let Ie = 0;
    te().revalidateOnFocus && (Ie = Date.now() + te().focusThrottleInterval);
    const Xe = y_(V, T, (Dt, bt = {}) => {
      if (Dt == ny) {
        const tt = Date.now();
        te().revalidateOnFocus && tt > Ie && se() && (Ie = tt + te().focusThrottleInterval, Be());
      } else if (Dt == ay)
        te().revalidateOnReconnect && se() && Be();
      else {
        if (Dt == ly)
          return Ot();
        if (Dt == Gg)
          return Ot(bt);
      }
    });
    return A.current = !1, P.current = V, M.current = !0, O({
      _k: K
    }), Ae && ($[V] || (Me(ae) || ms ? Be() : P1(Be))), () => {
      A.current = !0, Xe();
    };
  }, [
    V
  ]), fd(() => {
    let Be;
    function Ie() {
      const Xe = Gn(v) ? v(I().data) : v;
      Xe && Be !== -1 && (Be = setTimeout(Ve, Xe));
    }
    function Ve() {
      !I().error && (_ || te().isVisible()) && (b || te().isOnline()) ? Ot(gd).then(Ie) : Ie();
    }
    return Ie(), () => {
      Be && (clearTimeout(Be), Be = -1);
    };
  }, [
    v,
    _,
    b,
    V
  ]), x.useDebugValue(le), f) {
    if (!Vg && ms && de)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    de && (ee.current = l, q.current = i, A.current = !1);
    const Be = G[V], Ie = !Me(Be) && de ? Xn(Be) : Fg;
    if (pd(Ie), !Me(W) && de)
      throw W;
    const Ve = de ? Ot(gd) : Fg;
    !Me(le) && de && (Ve.status = "fulfilled", Ve.value = !0), pd(Ve);
  }
  return {
    mutate: Xn,
    get data() {
      return ue.data = !0, le;
    },
    get error() {
      return ue.error = !0, W;
    },
    get isValidating() {
      return ue.isValidating = !0, kn;
    },
    get isLoading() {
      return ue.isLoading = !0, wl;
    }
  };
}, on = v_(b_), ju = "/api/v1/extensions/nexus.video.ltx23", Ni = 8 * 1024 * 1024, Eu = [
  "image/png",
  "image/jpeg",
  "image/webp"
], __ = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", S_ = "/models", N_ = [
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
], j_ = 6e4;
function E_(n) {
  return new TextEncoder().encode(n).length <= j_;
}
function T_(n, l) {
  const i = { method: "POST", body: n, keepalive: E_(n) };
  return l === void 0 ? i : { ...i, headers: { "Idempotency-Key": l } };
}
async function Hn(n, l) {
  const i = await fetch(`${ju}${n}`, {
    ...l,
    headers: { "Content-Type": "application/json", ...l?.headers ?? {} }
  });
  if (!i.ok) {
    const d = await i.text();
    throw new Error(`${i.status} ${i.statusText}: ${d}`);
  }
  const u = await i.text();
  if (!(i.status === 204 || u.trim() === ""))
    try {
      return JSON.parse(u);
    } catch {
      return;
    }
}
const Rt = {
  health: () => Hn("/health"),
  listProfiles: () => Hn("/runtime-profiles"),
  listModels: async () => {
    const { installs: n } = await R_(
      `/host-models?repo=${encodeURIComponent(__)}`
    );
    return n.length > 0 ? [...N_] : [];
  },
  plan: (n) => Hn("/recipe/plan", {
    method: "POST",
    body: JSON.stringify(n)
  }),
  createRender: (n, l, i) => {
    const u = l == null ? n : { ...n, deployment_id: l };
    return Hn(
      "/renders",
      T_(JSON.stringify(u), i)
    );
  },
  getRender: (n, l) => Hn(`/renders/${encodeURIComponent(n)}`, l ? { signal: l } : void 0),
  listRenders: (n, l, i) => {
    const u = new URLSearchParams({ limit: String(n) });
    return l && u.set("before", l), i && u.set("deployment_id", i), Hn(`/renders?${u}`);
  },
  cancel: (n) => Hn(`/renders/${n}/cancel`, { method: "POST", keepalive: !0 }),
  retrySegment: (n, l) => Hn(`/renders/${n}/retry-segment`, {
    method: "POST",
    keepalive: !0,
    body: JSON.stringify({ segment_index: l })
  }),
  uploadInputImage: async (n) => {
    const l = new FormData();
    l.append("image", n, n.name);
    const i = await fetch(`${ju}/input-images`, {
      method: "POST",
      body: l
    });
    if (!i.ok) {
      const u = await i.text();
      throw new Error(`${i.status} ${i.statusText}: ${u}`);
    }
    return await i.json();
  }
};
function oy(n) {
  return `${ju}/artifacts/${n}`;
}
function Tu(n) {
  return `${ju}/input-images/${encodeURIComponent(n)}`;
}
const w_ = "/api/v1";
async function R_(n, l) {
  const i = await fetch(`${w_}${n}`, {
    headers: { "Content-Type": "application/json" },
    ...l
  });
  if (!i.ok) {
    const d = await i.text();
    throw new Error(`${i.status}: ${d}`);
  }
  return (await i.json()).data;
}
const hu = {
  status: (n) => Hn(`/profiles/${n}/install`),
  start: (n) => Hn(`/profiles/${n}/install`, {
    method: "POST"
  })
};
var C_ = "_1vmg9ib0", ji = "_1vmg9ib1", pu = "_1vmg9ib2", M_ = "_1vmg9ib3", ke = "_1vmg9ib4", De = "_1vmg9ib5", Pe = "_1vmg9ib6", dy = "_1vmg9ib7 _1vmg9ib6", Qg = "_1vmg9ib8 _1vmg9ib6", Ei = "_1vmg9ib9", fy = "_1vmg9iba", my = "_1vmg9ibb _1vmg9iba", A_ = "_1vmg9ibc _1vmg9iba", fu = "_1vmg9ibd _1vmg9iba", wu = "_1vmg9ibe", Va = "_1vmg9ibf", Xa = "_1vmg9ibg", bl = "_1vmg9ibh", O_ = "_1vmg9ibj _1vmg9ibi", D_ = "_1vmg9ibk _1vmg9ibi", k_ = "_1vmg9ibl _1vmg9ibi", z_ = "_1vmg9ibm _1vmg9ibi", Ti = "_1vmg9ibn", wi = "_1vmg9ibo", U_ = "_1vmg9ibp", L_ = "_1vmg9ibq", Zg = "_1vmg9ibs _1vmg9ibr", B_ = "_1vmg9ibt _1vmg9ibr", q_ = "_1vmg9ibu _1vmg9ibr", H_ = "_1vmg9ibv _1vmg9ibr", $_ = "_1vmg9ibw", G_ = "_1vmg9ibx", Y_ = "_1vmg9iby", V_ = "_1vmg9ibz", X_ = "_1vmg9ib10 _1vmg9iba", _e = "_1vmg9ib11", K_ = "_1vmg9ib12", F_ = "_1vmg9ib13", Ru = "_1vmg9ib14", Cu = "_1vmg9ib15", Ig = "_1vmg9ib16", Q_ = "_1vmg9ib17", hy = "_1vmg9ib18", py = "_1vmg9ib19", gy = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", Z_ = "_1vmg9ib1b";
function gu(n) {
  return n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(2)} MB`;
}
function I_(n) {
  return Eu.includes(n.type) ? n.size === 0 ? "The selected file is empty." : n.size > Ni ? `Image is ${gu(n.size)} — limit is ${gu(
    Ni
  )}.` : null : `Unsupported type ${n.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function J_({
  artifactId: n,
  onChange: l
}) {
  const i = x.useId(), u = x.useRef(null), [d, f] = x.useState(null), [m, p] = x.useState(!1), [g, v] = x.useState(null), [_, b] = x.useState(!1);
  x.useEffect(() => {
    n === void 0 && d !== null && (URL.revokeObjectURL(d.url), f(null), v(null));
  }, [n, d]), x.useEffect(
    () => () => {
      d !== null && URL.revokeObjectURL(d.url);
    },
    [d]
  );
  const S = x.useCallback(
    async (M) => {
      const A = I_(M);
      if (A !== null) {
        v(A);
        return;
      }
      const P = URL.createObjectURL(M), ee = d;
      f({
        url: P,
        fileName: M.name,
        byteLength: M.size,
        mime: M.type
      }), p(!0), v(null);
      let q;
      try {
        q = await Rt.uploadInputImage(M);
      } catch (te) {
        URL.revokeObjectURL(P), f(ee), v(te instanceof Error ? te.message : String(te)), p(!1);
        return;
      }
      ee !== null && URL.revokeObjectURL(ee.url), l(q.artifact_id), p(!1);
    },
    [l, d]
  ), j = x.useCallback(
    (M) => {
      const A = M.target.files?.[0];
      M.target.value = "", A !== void 0 && S(A);
    },
    [S]
  ), T = x.useCallback(
    (M) => {
      M.preventDefault(), M.stopPropagation(), b(!1);
      const A = M.dataTransfer.files?.[0];
      A !== void 0 && S(A);
    },
    [S]
  ), C = x.useCallback((M) => {
    M.preventDefault(), M.stopPropagation(), b(!0);
  }, []), $ = x.useCallback((M) => {
    M.preventDefault(), M.stopPropagation(), b(!1);
  }, []), G = x.useCallback(
    (M) => {
      (M.key === " " || M.key === "Enter") && (M.preventDefault(), u.current?.click());
    },
    []
  );
  x.useEffect(() => {
    const M = (A) => {
      if (m) return;
      const P = A.clipboardData?.items;
      if (P) {
        for (const ee of P)
          if (ee.kind === "file" && ee.type.startsWith("image/")) {
            const q = ee.getAsFile();
            if (q !== null) {
              A.preventDefault(), S(q);
              return;
            }
          }
      }
    };
    return window.addEventListener("paste", M), () => window.removeEventListener("paste", M);
  }, [S, m]);
  const V = x.useCallback(() => {
    d !== null && URL.revokeObjectURL(d.url), f(null), v(null), l(void 0);
  }, [l, d]);
  if (d !== null && n !== void 0 && !m)
    return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: i, children: "Reference image" }),
      /* @__PURE__ */ r.jsxs("div", { className: hy, children: [
        /* @__PURE__ */ r.jsx(
          "img",
          {
            className: py,
            src: d.url,
            alt: "Reference frame to condition the first segment of the render."
          }
        ),
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("div", { style: { color: "inherit", fontSize: 13 }, children: d.fileName }),
          /* @__PURE__ */ r.jsxs("div", { className: _e, children: [
            d.mime,
            " · ",
            gu(d.byteLength)
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: _e, style: { marginTop: 2 }, children: [
            "artifact: ",
            n
          ] })
        ] }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: gy,
            onClick: V,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const K = _ ? `${Ig} ${Q_}` : Ig;
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: i, children: "Reference image (optional)" }),
    /* @__PURE__ */ r.jsxs(
      "label",
      {
        className: K,
        htmlFor: i,
        onDrop: T,
        onDragOver: C,
        onDragLeave: $,
        onKeyDown: G,
        tabIndex: 0,
        role: "button",
        "aria-label": "Upload reference image (drag, paste, or click)",
        "aria-busy": m,
        children: [
          /* @__PURE__ */ r.jsx(
            "input",
            {
              ref: u,
              id: i,
              type: "file",
              accept: Eu.join(","),
              style: { display: "none" },
              onChange: j,
              disabled: m
            }
          ),
          /* @__PURE__ */ r.jsx("strong", { style: { color: "inherit" }, children: m ? "Uploading…" : _ ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
            "PNG · JPEG · WEBP, up to ",
            gu(Ni),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    g !== null ? /* @__PURE__ */ r.jsx("div", { className: wi, role: "alert", children: g }) : null
  ] });
}
function W_(n, l) {
  let i = n < 0n ? -n : n, u = l < 0n ? -l : l;
  for (; u; ) [i, u] = [u, i % u];
  return i || 1n;
}
function ge(n, l = 1) {
  let i = BigInt(n), u = BigInt(l);
  if (!u) throw new Error("A time denominator cannot be zero.");
  u < 0n && (i = -i, u = -u);
  const d = W_(i, u);
  return { n: String(i / d), d: String(u / d) };
}
function Yn(n) {
  const l = String(n).trim();
  if (l.includes("/")) {
    if (!/^-?\d+\/-?\d+$/.test(l)) throw new Error("Enter a decimal number or n/d fraction.");
    const [d = "0", f = "1"] = l.split("/");
    return ge(d, f);
  }
  if (!/^-?\d+(\.\d+)?$/.test(l)) throw new Error("Enter a decimal number or n/d fraction.");
  const [i = "0", u = ""] = l.split(".");
  return ge(`${i}${u}`, 10n ** BigInt(u.length));
}
const Ct = (n, l) => ge(BigInt(n.n) * BigInt(l.d) + BigInt(l.n) * BigInt(n.d), BigInt(n.d) * BigInt(l.d)), En = (n, l) => Ct(n, ge(-BigInt(l.n), l.d)), it = (n, l) => ge(BigInt(n.n) * BigInt(l.n), BigInt(n.d) * BigInt(l.d)), Ze = (n, l) => it(n, ge(l.d, l.n)), pe = (n, l) => {
  const i = BigInt(n.n) * BigInt(l.d) - BigInt(l.n) * BigInt(n.d);
  return i < 0n ? -1 : i > 0n ? 1 : 0;
}, wt = (n) => Number(n.n) / Number(n.d), Gt = (n) => {
  const l = BigInt(n.n), i = BigInt(n.d), u = l / i - (l < 0n && l % i !== 0n ? 1n : 0n);
  if (u > BigInt(Number.MAX_SAFE_INTEGER) || u < BigInt(Number.MIN_SAFE_INTEGER))
    throw new Error("Time is outside the supported range.");
  return Number(u);
}, Tl = (n, l) => pe(n, l) <= 0 ? n : l, Ja = (n, l) => pe(n, l) >= 0 ? n : l, jl = (n) => wt(n).toFixed(3);
function Ld(n, l) {
  const i = wt(Ze(ge(n), l)), u = Math.floor(i / 60);
  return `${String(u).padStart(2, "0")}:${(i % 60).toFixed(3).padStart(6, "0")}`;
}
const P_ = 16, eS = 16;
function gs() {
  if (typeof crypto.randomUUID == "function")
    return crypto.randomUUID();
  const n = crypto.getRandomValues(new Uint8Array(P_));
  return Array.from(n, (l) => l.toString(eS).padStart(2, "0")).join("");
}
const en = gs, vi = {
  x: 0.5,
  y: 0.5,
  zoom: 1,
  exposure: 0,
  contrast: 1,
  saturation: 1,
  opacity: 1
}, tS = {
  x: [0, 1, 0.01],
  y: [0, 1, 0.01],
  zoom: [1, 4, 0.01],
  exposure: [-2, 2, 0.01],
  contrast: [0, 2, 0.01],
  saturation: [0, 2, 0.01],
  opacity: [0, 1, 0.01]
};
function Jg() {
  return {
    schema_version: 1,
    canvas: { width: 1280, height: 720, fps: ge(24) },
    clips: [],
    audio_clips: [],
    caption_style: {
      size: 42,
      color: "#ffffff",
      outline: !0,
      background: !1,
      position: "bottom"
    }
  };
}
const Dn = (n) => n.clips.reduce((l, i) => l + i.frame_count, 0), ga = (n, l, i) => Ct(n.source_start, it(Ze(ge(l), i), n.speed)), jn = (n, l) => ga(n, n.frame_count, l), Bd = (n, l, i) => Gt(it(Ze(En(l, n.source_start), n.speed), i));
function Ri(n, l) {
  let i = 0;
  for (const u of n.clips) {
    if (l >= i && l < i + u.frame_count)
      return { clip: u, local: l - i, start: i };
    i += u.frame_count;
  }
  return null;
}
function va(n, l, i) {
  return { ...n, clips: n.clips.map((u) => u.id === l ? i(u) : u) };
}
function nS(n, l, i = en()) {
  if (l.kind === "audio") throw new Error("Add this source as a sound clip.");
  if (l.status !== "ready")
    throw new Error("Wait for media preparation before adding this source.");
  const u = Gt(it(l.duration, n.canvas.fps));
  if (u < 1) throw new Error("This source is shorter than one project frame.");
  if (n.clips.length >= 1e3) throw new Error("A project can contain up to 1,000 clips.");
  return {
    ...n,
    clips: [
      ...n.clips,
      {
        id: i,
        asset_id: l.id,
        source_start: ge(0),
        frame_count: u,
        speed: ge(1),
        fit: "fit",
        curves: {},
        captions: []
      }
    ]
  };
}
function aS(n, l, i, u = en()) {
  const d = n.clips.find((f) => f.id === l);
  if (!d || !Number.isInteger(i) || i <= 0 || i >= d.frame_count)
    throw new Error("Split inside the selected clip, away from its edges.");
  return {
    ...n,
    clips: n.clips.flatMap(
      (f) => f.id !== l ? [f] : [
        { ...f, frame_count: i },
        {
          ...f,
          id: u,
          source_start: ga(f, i, n.canvas.fps),
          frame_count: f.frame_count - i
        }
      ]
    )
  };
}
function lS(n, l, i, u) {
  if (pe(i, ge(0)) < 0 || !Number.isInteger(u) || u < 1)
    throw new Error("Trim needs a nonnegative source start and at least one frame.");
  return va(n, l, (d) => ({
    ...d,
    source_start: i,
    frame_count: u
  }));
}
function sS(n, l, i) {
  if (pe(i, ge(1, 4)) < 0 || pe(i, ge(4)) > 0)
    throw new Error("Speed must be between 0.25 and 4.");
  return va(n, l, (u) => {
    const d = Gt(Ze(it(ge(u.frame_count), u.speed), i));
    if (d < 1) throw new Error("This speed leaves no complete output frame.");
    return { ...u, speed: i, frame_count: d };
  });
}
function qd(n, l, i) {
  const u = n.clips.findIndex((p) => p.id === l), d = u + i;
  if (u < 0 || d < 0 || d >= n.clips.length) return n;
  const f = [...n.clips], [m] = f.splice(u, 1);
  return m && f.splice(d, 0, m), { ...n, clips: f };
}
function iS(n, l) {
  return {
    ...n,
    clips: n.clips.flatMap(
      (i) => i.id === l ? [i, { ...structuredClone(i), id: en() }] : [i]
    )
  };
}
function vy(n, l, i) {
  const u = [...n.curves[l] ?? []].sort((f, m) => pe(f.time, m.time));
  if (!u.length) return vi[l];
  const d = u[0];
  if (!d) return vi[l];
  if (pe(i, d.time) <= 0) return d.value;
  for (let f = 0; f < u.length - 1; f++) {
    const m = u[f], p = u[f + 1];
    if (!(!m || !p) && pe(i, p.time) < 0) {
      let g = wt(Ze(En(i, m.time), En(p.time, m.time)));
      return m.interpolation === "hold" && (g = 0), m.interpolation === "ease" && (g = g * g * (3 - 2 * g)), m.value + (p.value - m.value) * g;
    }
  }
  return u[u.length - 1]?.value ?? vi[l];
}
function yy(n, l, i, u) {
  return va(n, l, (d) => ({
    ...d,
    curves: {
      ...d.curves,
      [i]: [
        ...(d.curves[i] ?? []).filter((f) => pe(f.time, u.time) !== 0),
        u
      ].sort((f, m) => pe(f.time, m.time))
    }
  }));
}
function Mu(n) {
  const l = [...n].sort((u, d) => pe(u.start, d.start) || pe(u.end, d.end));
  let i;
  for (const u of l) {
    if (pe(u.start, ge(0)) < 0 || pe(u.end, u.start) <= 0)
      throw new Error("Caption timing must be nonnegative, with its end after its start.");
    if (i && pe(i.end, u.start) > 0)
      throw new Error(
        "Captions overlap. Adjust the start/end times or replace existing captions before applying."
      );
    i = u;
  }
  return l;
}
function Nl(n, l, i) {
  return va(n, l, (u) => ({
    ...u,
    captions: Mu(i(u.captions))
  }));
}
function rS(n, l) {
  if (n.frame_count < 3) return [];
  const i = Math.min(
    Math.max(1, Math.round(wt(l) / 2)),
    Math.floor((n.frame_count - 1) / 2)
  );
  return [.../* @__PURE__ */ new Map([
    [0, 0],
    [i, 1],
    [n.frame_count - 1 - i, 1],
    [n.frame_count - 1, 0]
  ])].sort(([d], [f]) => d - f).map(([d, f]) => ({
    id: en(),
    time: ga(n, d, l),
    value: f,
    interpolation: "linear"
  }));
}
function uS(n, l, i) {
  return n.find((u) => u.id === l) ?? n.find((u) => pe(u.time, i) === 0);
}
function Wg(n, l, i, u) {
  const d = [...n].sort((m, p) => pe(m.time, p.time)), f = d.findIndex((m) => m.id === l);
  return f >= 0 ? d[f + u] : u === 1 ? d.find((m) => pe(m.time, i) > 0) : d.filter((m) => pe(m.time, i) < 0).at(-1);
}
function cS(n, l, i, u) {
  return va(n, l, (d) => ({
    ...d,
    curves: {
      ...d.curves,
      [i]: (d.curves[i] ?? []).filter((f) => f.id !== u)
    }
  }));
}
function xy(n, l) {
  const i = jn(n, l);
  return n.captions.flatMap((u) => {
    const d = Ja(u.start, n.source_start), f = Tl(u.end, i);
    return pe(f, d) > 0 ? [{ ...u, start: d, end: f }] : [];
  }).sort((u, d) => pe(u.start, d.start));
}
function oS(n, l, i, u, d) {
  const f = n.clips.find((_) => _.id === u);
  if (!f || f.asset_id !== l.target.asset_id || i.id !== f.asset_id || i.sha256 !== l.target.asset_sha256)
    throw new Error("Transcript source changed. Choose a surviving clip from the original source.");
  const m = Ja(f.source_start, l.target.source_start), p = Tl(jn(f, n.canvas.fps), l.target.source_end);
  if (pe(m, p) >= 0)
    throw new Error("This clip no longer contains the transcribed source interval.");
  if (f.captions.some(
    (_) => pe(_.end, m) > 0 && pe(_.start, p) < 0
  ) && !d)
    throw new Error("Existing caption corrections overlap. Explicitly replace them to continue.");
  const v = l.segments.flatMap((_) => {
    const b = Ja(m, _.start), S = Tl(p, _.end);
    return pe(b, S) < 0 ? [{ id: en(), start: b, end: S, text: _.text }] : [];
  });
  return Nl(n, f.id, (_) => [
    ..._.flatMap((b) => {
      if (pe(b.end, m) <= 0 || pe(b.start, p) >= 0) return [b];
      const S = [];
      return pe(b.start, m) < 0 && S.push({ ...b, end: m }), pe(b.end, p) > 0 && S.push({ ...b, id: en(), start: p }), S;
    }),
    ...v
  ]);
}
function Pg(n, l) {
  return l === n.present ? n : { past: [...n.past, n.present].slice(-100), present: l, future: [] };
}
function dS(n) {
  const l = n.past.at(-1);
  return l === void 0 ? n : {
    past: n.past.slice(0, -1),
    present: l,
    future: [n.present, ...n.future]
  };
}
function fS(n) {
  const l = n.future[0];
  return l === void 0 ? n : {
    past: [...n.past, n.present].slice(-100),
    present: l,
    future: n.future.slice(1)
  };
}
function Au(n) {
  if ((n.audio_clips?.length ?? 0) >= 32)
    throw new Error("A project can contain up to 32 sounds.");
}
function Ou(n, l, i) {
  if (!l.trim() || n.clips.some((u) => u.id === l) || n.audio_clips?.some((u) => u.id === l && u.id !== i))
    throw new Error("Each video and sound needs a unique clip ID.");
}
function ys(n, l) {
  if (!Number.isSafeInteger(l.start_frame) || l.start_frame < 0 || !Number.isSafeInteger(l.frame_count) || l.frame_count < 1 || !Number.isSafeInteger(l.start_frame + l.frame_count))
    throw new Error("Sound timing needs a nonnegative start frame and at least one whole frame.");
  if (pe(ge(l.source_start.n, l.source_start.d), ge(0)) < 0)
    throw new Error("The sound source start cannot be negative.");
  const i = ge(n.canvas.fps.n, n.canvas.fps.d);
  if (pe(i, ge(0)) <= 0) throw new Error("Project frame rate must be positive.");
  if (pe(Ze(ge(l.start_frame + l.frame_count), i), ge(3600)) > 0)
    throw new Error("A sound must end within the 60-minute project limit.");
}
function of(n) {
  if (n.status !== "ready")
    throw new Error("Wait for media preparation before adding or trimming this sound.");
  if (!n.has_audio) throw new Error("This source has no audio stream.");
}
function Du(n, l) {
  const i = n.audio_clips?.find((u) => u.id === l);
  if (!i) throw new Error("Select a surviving sound to edit.");
  return i;
}
function mS(n, l, i, u = en()) {
  const d = Dn(n) - i;
  if (!n.clips.length || d < 1)
    throw new Error("Add video first and place the sound inside the video timeline.");
  of(l), Au(n), Ou(n, u);
  const f = Math.min(Gt(it(l.duration, n.canvas.fps)), d), m = {
    id: u,
    asset_id: l.id,
    start_frame: i,
    source_start: ge(0),
    frame_count: f,
    muted: !1
  };
  return ys(n, m), { ...n, audio_clips: [...n.audio_clips ?? [], m] };
}
function by(n, l, i) {
  const u = i(Du(n, l));
  return Ou(n, u.id, l), ys(n, u), {
    ...n,
    audio_clips: (n.audio_clips ?? []).map((d) => d.id === l ? u : d)
  };
}
function hS(n, l, i, u, d, f) {
  const m = Du(n, l);
  if (of(f), f.id !== m.asset_id)
    throw new Error("The sound source changed. Select its source again.");
  const p = {
    ...m,
    start_frame: i,
    source_start: ge(u.n, u.d),
    frame_count: d
  };
  ys(n, p);
  const g = Ct(p.source_start, Ze(ge(p.frame_count), n.canvas.fps));
  if (pe(g, f.duration) > 0)
    throw new Error("Trim extends beyond the registered sound source duration.");
  return by(n, l, () => p);
}
function pS(n, l, i, u = en()) {
  const d = Du(n, l);
  if (!Number.isSafeInteger(i) || i <= 0 || i >= d.frame_count)
    throw new Error("Split inside the selected sound, away from its edges.");
  Au(n), Ou(n, u), ys(n, d);
  const f = {
    ...d,
    id: u,
    start_frame: d.start_frame + i,
    source_start: Ct(d.source_start, Ze(ge(i), n.canvas.fps)),
    frame_count: d.frame_count - i
  };
  return {
    ...n,
    audio_clips: (n.audio_clips ?? []).flatMap(
      (m) => m.id === l ? [{ ...d, frame_count: i }, f] : [m]
    )
  };
}
function gS(n, l, i = en()) {
  const u = Du(n, l);
  return Au(n), Ou(n, i), ys(n, u), {
    ...n,
    audio_clips: (n.audio_clips ?? []).flatMap(
      (d) => d.id === l ? [d, { ...structuredClone(d), id: i }] : [d]
    )
  };
}
function vS(n, l) {
  return n.audio_clips?.some((i) => i.id === l) ? { ...n, audio_clips: n.audio_clips.filter((i) => i.id !== l) } : n;
}
var yS = "_18wqpwo1", xS = "_18wqpwo2", ev = "_18wqpwo3", bS = "_18wqpwo4", st = "_18wqpwo5", _S = "_18wqpwo6 _18wqpwo5", ku = "_18wqpwo7", SS = "_18wqpwo8 _18wqpwo7", _y = "_18wqpwo9 _18wqpwo7", NS = "_18wqpwoa", jS = "_18wqpwob _18wqpwo7", ES = "_18wqpwoc", TS = "_18wqpwod", wS = "_18wqpwoe", RS = "_18wqpwof", CS = "_18wqpwog", rt = "_18wqpwoh", xt = "_18wqpwoi", MS = "_18wqpwoj _18wqpwoh", AS = "_18wqpwok", Sy = "_18wqpwol", OS = "_18wqpwom _18wqpwol", St = "_18wqpwon", $t = "_18wqpwoo", je = "_18wqpwop", DS = "_18wqpwoq", vs = "_18wqpwor", kS = "_18wqpwos", Ny = "_18wqpwot", $n = "_18wqpwou", df = "_18wqpwov", zS = "_18wqpwow", US = "_18wqpwox", LS = "_18wqpwoy", BS = "_18wqpwoz", qS = "_18wqpwo10 _18wqpwo5", ff = "_18wqpwo11", HS = "_18wqpwo12 _18wqpwol", $S = "_18wqpwo13", GS = "_18wqpwo14", YS = "_18wqpwo15", vd = "_18wqpwo16", tv = "_18wqpwo17", VS = "_18wqpwo18", XS = "_18wqpwo19 _18wqpwo15", nv = "_18wqpwo1a", KS = "_18wqpwo1b _18wqpwo5", FS = "_18wqpwo1c", jy = "_18wqpwo1d", yi = "_18wqpwo1e", QS = "_18wqpwo1f", Ey = "_18wqpwo1g", Wa = "_18wqpwo1h";
const Ty = [
  { command: "save", label: "Save", keys: "Ctrl/Cmd+S", ariaKeys: "Control+s Meta+s" },
  { command: "undo", label: "Undo", keys: "Ctrl/Cmd+Z", ariaKeys: "Control+z Meta+z" },
  {
    command: "redo",
    label: "Redo",
    keys: "Ctrl/Cmd+Shift+Z; Ctrl+Y",
    ariaKeys: "Control+Shift+z Meta+Shift+z Control+y"
  },
  { command: "togglePlayback", label: "Play / pause", keys: "Space", ariaKeys: "Space" },
  { command: "stepBackward", label: "Previous frame", keys: "Left", ariaKeys: "ArrowLeft" },
  { command: "stepForward", label: "Next frame", keys: "Right", ariaKeys: "ArrowRight" },
  {
    command: "jumpBackward",
    label: "Back 10 frames",
    keys: "Shift+Left",
    ariaKeys: "Shift+ArrowLeft"
  },
  {
    command: "jumpForward",
    label: "Forward 10 frames",
    keys: "Shift+Right",
    ariaKeys: "Shift+ArrowRight"
  },
  { command: "first", label: "First frame", keys: "Home", ariaKeys: "Home" },
  { command: "last", label: "Last frame", keys: "End", ariaKeys: "End" },
  { command: "split", label: "Split clip", keys: "S", ariaKeys: "s" },
  {
    command: "duplicate",
    label: "Duplicate clip",
    keys: "Ctrl/Cmd+D",
    ariaKeys: "Control+d Meta+d"
  },
  { command: "remove", label: "Delete clip", keys: "Delete", ariaKeys: "Delete" }
], ZS = /* @__PURE__ */ new Set([
  "stepBackward",
  "stepForward",
  "jumpBackward",
  "jumpForward",
  "first",
  "last"
]);
function IS(n, l) {
  if (l === null || n.defaultPrevented || n.isComposing || n.altKey || n.altGraph || n.ctrlKey && n.metaKey)
    return null;
  const i = n.key.toLowerCase();
  let u;
  return n.ctrlKey || n.metaKey ? n.shiftKey ? i === "z" && (u = "redo") : (i === "s" && (u = "save"), i === "z" && (u = "undo"), i === "y" && n.ctrlKey && (u = "redo"), i === "d" && (u = "duplicate")) : n.shiftKey ? (i === "arrowleft" && (u = "jumpBackward"), i === "arrowright" && (u = "jumpForward")) : ((i === " " || n.code === "Space") && l === "surface" && (u = "togglePlayback"), i === "arrowleft" && (u = "stepBackward"), i === "arrowright" && (u = "stepForward"), i === "home" && (u = "first"), i === "end" && (u = "last"), i === "s" && (u = "split"), i === "delete" && (u = "remove")), u ? { command: u, execute: !n.repeat || ZS.has(u) } : null;
}
function JS(n) {
  const { document: l, frame: i, selectedId: u, canUndo: d, canRedo: f, canSave: m, blocked: p } = n, g = Dn(l), v = !p && g > 0, _ = v && i > 0, b = v && i < g - 1, S = l.audio_clips?.find((C) => C.id === u), j = !p && (!!S || v && l.clips.some((C) => C.id === u)), T = Ri(l, i);
  return {
    save: !p && m,
    undo: !p && d,
    redo: !p && f,
    togglePlayback: v,
    stepBackward: _,
    stepForward: b,
    jumpBackward: _,
    jumpForward: b,
    first: _,
    last: b,
    split: v && (S ? (l.audio_clips?.length ?? 0) < 32 && i > S.start_frame && i < S.start_frame + S.frame_count : T?.clip.id === u && T.local > 0),
    duplicate: j && (!S || (l.audio_clips?.length ?? 0) < 32),
    remove: j
  };
}
function mf({ name: n }) {
  return /* @__PURE__ */ r.jsx("span", { className: CS, "aria-hidden": "true", children: n });
}
function me({
  children: n,
  icon: l,
  onClick: i,
  disabled: u = !1,
  primary: d = !1,
  title: f,
  shortcut: m
}) {
  const p = Ty.find((v) => v.command === m), g = p ? `${f ?? p.label} (${p.keys})` : f;
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      className: d ? SS : ku,
      onClick: i,
      disabled: u,
      title: g,
      "aria-label": f,
      "aria-keyshortcuts": p?.ariaKeys,
      children: [
        l && /* @__PURE__ */ r.jsx(mf, { name: l }),
        n
      ]
    }
  );
}
function ut({ label: n, children: l }) {
  const i = x.useId(), u = x.Children.only(l);
  return /* @__PURE__ */ r.jsxs("div", { className: DS, children: [
    /* @__PURE__ */ r.jsx("label", { htmlFor: i, children: n }),
    x.isValidElement(u) ? x.cloneElement(u, { id: i }) : l
  ] });
}
function On({
  label: n,
  value: l,
  onCommit: i,
  min: u,
  max: d,
  step: f = 1
}) {
  const [m, p] = x.useState(String(l));
  x.useEffect(() => {
    p(String(l));
  }, [l]);
  function g() {
    m !== String(l) && i(m);
  }
  return /* @__PURE__ */ r.jsx(ut, { label: n, children: /* @__PURE__ */ r.jsx(
    "input",
    {
      className: `${rt} ${xt}`,
      value: m,
      type: typeof l == "number" ? "number" : "text",
      min: u,
      max: d,
      step: f,
      onChange: (v) => p(v.target.value),
      onBlur: g,
      onKeyDown: (v) => {
        v.key === "Enter" && v.currentTarget.blur(), v.key === "Escape" && p(String(l));
      }
    }
  ) });
}
function av(n, l, i) {
  const u = URL.createObjectURL(new Blob([n], { type: i })), d = document.createElement("a");
  d.href = u, d.download = l, d.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
const _l = (n) => `${n.n}/${n.d}`, WS = (n, l) => Ct(n.source_start, Ze(ge(n.frame_count), l));
function PS({
  document: n,
  clip: l,
  asset: i,
  frame: u,
  edit: d,
  seek: f,
  fail: m
}) {
  const [p, g] = x.useState(_l(Ze(ge(l.start_frame), n.canvas.fps))), [v, _] = x.useState(_l(l.source_start)), [b, S] = x.useState(_l(WS(l, n.canvas.fps))), [j, T] = x.useState(String(l.frame_count)), [C, $] = x.useState(!1), { start_frame: G, frame_count: V } = l, { n: K, d: M } = l.source_start, { n: A, d: P } = n.canvas.fps;
  x.useEffect(() => {
    const q = ge(A, P), te = ge(K, M);
    g(_l(Ze(ge(G), q))), _(_l(te)), S(_l(Ct(te, Ze(ge(V), q)))), T(String(V)), $(!1);
  }, [G, V, K, M, A, P]);
  function ee() {
    try {
      if (!i) throw new Error("The sound source is unavailable. Restore it before trimming.");
      const q = Yn(v), te = C ? Gt(it(En(Yn(b), q), n.canvas.fps)) : Number(j), se = Gt(it(Yn(p), n.canvas.fps));
      d((I) => hS(I, l.id, se, q, te, i));
    } catch (q) {
      m(q);
    }
  }
  return /* @__PURE__ */ r.jsxs("div", { className: St, children: [
    /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("h3", { className: $t, children: i?.name ?? "Sound source unavailable" }),
      /* @__PURE__ */ r.jsx("p", { className: je, children: "Times accept exact n/d fractions or decimal seconds." })
    ] }),
    /* @__PURE__ */ r.jsx(ut, { label: "Timeline start (seconds)", children: /* @__PURE__ */ r.jsx(
      "input",
      {
        className: `${rt} ${xt}`,
        value: p,
        onChange: (q) => g(q.target.value)
      }
    ) }),
    /* @__PURE__ */ r.jsxs("div", { className: st, children: [
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "my_location",
          onClick: () => g(_l(Ze(ge(u), n.canvas.fps))),
          children: "Use playhead"
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "skip_previous",
          disabled: !n.clips.length,
          onClick: () => f(Math.min(Dn(n) - 1, l.start_frame)),
          children: "Go to sound"
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: vs, children: [
      /* @__PURE__ */ r.jsx(ut, { label: "Source in (seconds)", children: /* @__PURE__ */ r.jsx(
        "input",
        {
          className: `${rt} ${xt}`,
          value: v,
          onChange: (q) => _(q.target.value)
        }
      ) }),
      /* @__PURE__ */ r.jsx(ut, { label: "Output frames", children: /* @__PURE__ */ r.jsx(
        "input",
        {
          className: `${rt} ${xt}`,
          type: "number",
          min: 1,
          step: 1,
          value: j,
          onChange: (q) => {
            T(q.target.value), $(!1);
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ r.jsx(ut, { label: "Source out (exclusive seconds)", children: /* @__PURE__ */ r.jsx(
      "input",
      {
        className: `${rt} ${xt}`,
        value: b,
        onChange: (q) => {
          S(q.target.value), $(!0);
        }
      }
    ) }),
    /* @__PURE__ */ r.jsx(me, { icon: "crop", primary: !0, disabled: !i || i.status !== "ready", onClick: ee, children: "Apply trim" }),
    /* @__PURE__ */ r.jsxs("label", { className: je, children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          className: Wa,
          type: "checkbox",
          checked: l.muted,
          onChange: (q) => {
            const te = q.target.checked;
            try {
              d((se) => by(se, l.id, (I) => ({ ...I, muted: te })));
            } catch (se) {
              m(se);
            }
          }
        }
      ),
      " ",
      "Mute sound"
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: je, children: "Sounds stay at their timeline position when videos move and play at normal speed. Video sets the output duration; sound outside it is silent." })
  ] });
}
function lv(n) {
  const l = /^(?:(\d+):)?(\d{2}):(\d{2})[,.](\d{3})$/.exec(n.trim());
  if (!l) throw new Error(`Invalid subtitle timestamp: ${n}`);
  const i = Number(l[1] ?? 0), u = Number(l[2]), d = Number(l[3]);
  if (u > 59 || d > 59) throw new Error(`Invalid subtitle timestamp: ${n}`);
  return ge((i * 3600 + u * 60 + d) * 1e3 + Number(l[4]), 1e3);
}
function eN(n, l, i, u = "source") {
  const f = n.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).trim().replace(/^WEBVTT[^\n]*(?:\n[^\n]+)*?\n\n/, "").split(/\n\s*\n/), m = [];
  for (const p of f) {
    if (!p.trim() || /^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/.test(p)) continue;
    const g = p.split(`
`), v = g.findIndex((M) => M.includes("-->")), _ = g[v];
    if (!_) throw new Error("Every subtitle needs a timestamp range.");
    const [b = "", S = ""] = _.split("-->"), j = S.trim().split(/\s+/)[0] ?? "", T = (M) => u === "source" ? M : Ct(l.source_start, it(M, l.speed)), C = T(lv(b)), $ = T(lv(j));
    if (pe($, C) <= 0) throw new Error("Subtitle end must follow its start.");
    const G = g.slice(v + 1).join(`
`);
    if (!G.trim()) throw new Error("A subtitle cannot have empty text.");
    const V = Tl($, jn(l, i)), K = Ja(C, l.source_start);
    pe(V, K) > 0 && m.push({ id: gs(), start: K, end: V, text: G });
  }
  if (!m.length)
    throw new Error(
      `No captions overlap this clip using ${u === "source" ? "original source" : "clip-local output"} times. Choose the other timing mode if needed.`
    );
  if (m.length > 1e4) throw new Error("Subtitle import is limited to 10,000 cues.");
  return Mu(m);
}
function sv(n, l) {
  const i = Math.max(0, Gt(it(n, Yn(1e3))));
  return `${String(Math.floor(i / 36e5)).padStart(2, "0")}:${String(Math.floor(i / 6e4) % 60).padStart(2, "0")}:${String(Math.floor(i / 1e3) % 60).padStart(2, "0")}${l ? "." : ","}${String(i % 1e3).padStart(3, "0")}`;
}
function Hd(n, l) {
  const i = [];
  let u = ge(0);
  for (const d of n.clips) {
    for (const f of d.captions) {
      const m = Ja(f.start, d.source_start), p = Tl(f.end, jn(d, n.canvas.fps));
      pe(p, m) > 0 && i.push({
        start: Ct(u, Ze(En(m, d.source_start), d.speed)),
        end: Ct(u, Ze(En(p, d.source_start), d.speed)),
        text: f.text
      });
    }
    u = Ct(u, Ze(ge(d.frame_count), n.canvas.fps));
  }
  if (!n.captions_hidden)
    for (const d of n.captions ?? []) {
      const f = Tl(d.end, u);
      pe(f, d.start) > 0 && i.push({ start: d.start, end: f, text: d.text });
    }
  return i.sort((d, f) => pe(d.start, f.start) || pe(d.end, f.end)), `${l === "vtt" ? `WEBVTT

` : ""}${i.map((d, f) => `${f + 1}
${sv(d.start, l === "vtt")} --> ${sv(d.end, l === "vtt")}
${d.text}
`).join(`
`)}`;
}
function tN({
  document: n,
  clip: l,
  asset: i,
  localFrame: u,
  edit: d,
  seek: f,
  status: m,
  install: p,
  transcribe: g,
  busy: v,
  fail: _
}) {
  const [b, S] = x.useState(""), [j, T] = x.useState(!1), [C, $] = x.useState("source"), [G, V] = x.useState(null), K = xy(l, n.canvas.fps);
  function M(O, Q) {
    const ue = { ...l.captions.find((R) => R.id === O.id) ?? O, ...Q };
    if (pe(ue.start, ge(0)) < 0 || pe(ue.start, ue.end) >= 0 || i && pe(ue.end, i.duration) > 0) {
      _(new Error("Caption timing must be ordered and inside the source duration."));
      return;
    }
    d(
      (R) => Nl(
        R,
        l.id,
        (Y) => Y.map((ie) => ie.id === O.id ? ue : ie)
      )
    );
  }
  function A(O) {
    return Ct(l.source_start, it(Yn(O), l.speed));
  }
  const P = (O) => Number(wt(Ze(En(O, l.source_start), l.speed)).toFixed(3));
  async function ee(O) {
    try {
      if (O.size > 2 * 1024 * 1024) throw new Error("Subtitle import is limited to 2 MiB.");
      const Q = eN(await O.text(), l, n.canvas.fps, C);
      V({ clip: l, fps: n.canvas.fps, cues: Q, name: O.name, timing: C });
    } catch (Q) {
      _(Q);
    }
  }
  function q() {
    if (G)
      try {
        const O = G.clip;
        if (O.id !== l.id || O.asset_id !== l.asset_id || pe(O.source_start, l.source_start) !== 0 || O.frame_count !== l.frame_count || pe(G.fps, n.canvas.fps) !== 0 || pe(O.speed, l.speed) !== 0)
          throw new Error(
            "The selected clip changed after subtitle preview. Import again to review the new timing."
          );
        const Q = Nl(
          n,
          l.id,
          (J) => j ? G.cues : [...J, ...G.cues]
        );
        d(() => Q), V(null);
      } catch (O) {
        _(O);
      }
  }
  function te() {
    const O = ga(
      l,
      Math.max(0, Math.min(l.frame_count - 1, u)),
      n.canvas.fps
    ), Q = Tl(jn(l, n.canvas.fps), Ct(O, it(ge(2), l.speed)));
    d(
      (J) => Nl(J, l.id, (ue) => [
        ...ue,
        { id: en(), start: O, end: Q, text: "New caption" }
      ])
    );
  }
  function se(O) {
    const Q = ga(l, u, n.canvas.fps);
    if (pe(Q, O.start) <= 0 || pe(Q, O.end) >= 0) {
      _(new Error("Move the playhead inside this caption before splitting."));
      return;
    }
    d(
      (J) => Nl(
        J,
        l.id,
        (ue) => ue.flatMap(
          (R) => R.id !== O.id ? [R] : [
            { ...R, end: Q },
            { ...R, id: en(), start: Q }
          ]
        )
      )
    );
  }
  function I(O, Q) {
    if (!Q) return;
    const J = l.captions.find((ue) => ue.id === Q.id) ?? Q;
    d(
      (ue) => Nl(
        ue,
        l.id,
        (R) => R.flatMap(
          (Y) => Y.id === Q.id ? [] : Y.id === O.id ? [
            {
              ...Y,
              end: Ja(Y.end, J.end),
              text: `${Y.text}
${J.text}`
            }
          ] : [Y]
        )
      )
    );
  }
  return /* @__PURE__ */ r.jsxs("div", { className: St, children: [
    /* @__PURE__ */ r.jsxs("section", { className: St, "aria-label": "Automatic captions", children: [
      /* @__PURE__ */ r.jsx("h3", { className: $t, children: "Automatic captions" }),
      /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
        m?.state.replaceAll("_", " ") ?? "Checking setup",
        " · ",
        m?.model ?? "—"
      ] }),
      m?.error && /* @__PURE__ */ r.jsx("p", { className: je, role: "alert", children: m.error }),
      m?.state !== "ready" && /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "download",
          disabled: !m || m.state === "installing" || v,
          onClick: p,
          children: "Set up CPU captions"
        }
      ),
      m?.state !== "ready" && /* @__PURE__ */ r.jsx("p", { className: je, children: "Setup downloads a separate CPU speech model. Manual captions and subtitle import are available now." }),
      /* @__PURE__ */ r.jsx(ut, { label: "Speech language", children: /* @__PURE__ */ r.jsx(
        "input",
        {
          className: rt,
          placeholder: "Detect automatically, or en / bg / …",
          value: b,
          maxLength: 16,
          onChange: (O) => S(O.target.value)
        }
      ) }),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "closed_caption",
          disabled: v || m?.state !== "ready" || !i?.has_audio,
          onClick: () => g(b),
          children: "Transcribe selected clip"
        }
      ),
      !i?.has_audio && /* @__PURE__ */ r.jsx("p", { className: je, children: "This source has no audio stream." })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: `${St} ${yi}`, children: [
      /* @__PURE__ */ r.jsx("h3", { className: $t, children: "Subtitle files" }),
      /* @__PURE__ */ r.jsx(ut, { label: "Subtitle timing", children: /* @__PURE__ */ r.jsxs(
        "select",
        {
          className: rt,
          value: C,
          onChange: (O) => {
            $(O.target.value), V(null);
          },
          children: [
            /* @__PURE__ */ r.jsx("option", { value: "source", children: "Original source times" }),
            /* @__PURE__ */ r.jsx("option", { value: "clip_local", children: "Clip-local output times" })
          ]
        }
      ) }),
      /* @__PURE__ */ r.jsx(ut, { label: "Import SRT or VTT", children: /* @__PURE__ */ r.jsx(
        "input",
        {
          className: rt,
          type: "file",
          accept: ".srt,.vtt,text/vtt,application/x-subrip",
          onChange: (O) => {
            const Q = O.target.files?.[0];
            Q && ee(Q), O.target.value = "";
          }
        }
      ) }),
      /* @__PURE__ */ r.jsxs("label", { className: je, children: [
        /* @__PURE__ */ r.jsx(
          "input",
          {
            className: Wa,
            type: "checkbox",
            checked: j,
            onChange: (O) => T(O.target.checked)
          }
        ),
        " ",
        "Replace this clip's captions on import"
      ] }),
      /* @__PURE__ */ r.jsx("p", { className: je, children: "Source mode uses the original footage's timestamps. Clip-local mode starts at this clip's in point and accounts for playback speed. Review mapped cues before applying." }),
      G && /* @__PURE__ */ r.jsxs("div", { className: $n, children: [
        /* @__PURE__ */ r.jsxs("h3", { className: $t, children: [
          "Review ",
          G.name
        ] }),
        /* @__PURE__ */ r.jsxs("p", { className: je, children: [
          G.cues.length,
          " cues ·",
          " ",
          G.timing === "source" ? "Original source times" : "Clip-local output times",
          ". Values below are mapped source seconds."
        ] }),
        /* @__PURE__ */ r.jsx("div", { className: St, children: G.cues.map((O) => /* @__PURE__ */ r.jsxs("p", { className: je, children: [
          /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
            jl(O.start),
            "–",
            jl(O.end)
          ] }),
          " ",
          O.text
        ] }, O.id)) }),
        /* @__PURE__ */ r.jsxs("div", { className: st, children: [
          /* @__PURE__ */ r.jsx(me, { primary: !0, onClick: q, children: "Apply subtitle import" }),
          /* @__PURE__ */ r.jsx(me, { onClick: () => V(null), children: "Cancel import" })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: st, children: [
        /* @__PURE__ */ r.jsx(
          me,
          {
            onClick: () => av(
              Hd(n, "srt"),
              "captions.srt",
              "application/x-subrip;charset=utf-8"
            ),
            children: "Export SRT"
          }
        ),
        /* @__PURE__ */ r.jsx(
          me,
          {
            onClick: () => av(Hd(n, "vtt"), "captions.vtt", "text/vtt;charset=utf-8"),
            children: "Export VTT"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: `${St} ${yi}`, children: [
      /* @__PURE__ */ r.jsxs("div", { className: st, children: [
        /* @__PURE__ */ r.jsxs("h3", { className: $t, children: [
          "Captions · ",
          K.length
        ] }),
        /* @__PURE__ */ r.jsx(me, { icon: "add", primary: !0, onClick: te, children: "Add at playhead" })
      ] }),
      /* @__PURE__ */ r.jsx("p", { className: je, children: "Start and end below are clip-local output seconds. Enter inserts a line break. Captions must not overlap." }),
      K.map((O, Q) => /* @__PURE__ */ r.jsxs("div", { className: jy, children: [
        /* @__PURE__ */ r.jsxs("div", { className: vs, children: [
          /* @__PURE__ */ r.jsx(
            On,
            {
              label: "Caption start",
              value: P(O.start),
              onCommit: (J) => {
                try {
                  M(O, { start: A(J) });
                } catch (ue) {
                  _(ue);
                }
              }
            }
          ),
          /* @__PURE__ */ r.jsx(
            On,
            {
              label: "Caption end",
              value: P(O.end),
              onCommit: (J) => {
                try {
                  M(O, { end: A(J) });
                } catch (ue) {
                  _(ue);
                }
              }
            }
          )
        ] }),
        /* @__PURE__ */ r.jsx(ut, { label: `Caption ${Q + 1} text`, children: /* @__PURE__ */ r.jsx(
          "textarea",
          {
            className: rt,
            rows: 2,
            defaultValue: O.text,
            onBlur: (J) => {
              J.target.value !== O.text && M(O, { text: J.target.value });
            }
          },
          O.text
        ) }),
        /* @__PURE__ */ r.jsxs("div", { className: st, children: [
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "my_location",
              title: "Seek to caption",
              onClick: () => f(Math.max(0, Bd(l, O.start, n.canvas.fps)))
            }
          ),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "content_cut",
              title: "Split caption at playhead",
              onClick: () => se(O)
            }
          ),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "merge",
              title: "Merge with next caption",
              disabled: Q === K.length - 1,
              onClick: () => I(O, K[Q + 1])
            }
          ),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "delete",
              title: "Delete caption",
              onClick: () => d(
                (J) => Nl(
                  J,
                  l.id,
                  (ue) => ue.filter((R) => R.id !== O.id)
                )
              )
            }
          )
        ] })
      ] }, O.id))
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: `${St} ${yi}`, children: [
      /* @__PURE__ */ r.jsx("h3", { className: $t, children: "Caption style" }),
      /* @__PURE__ */ r.jsxs("div", { className: vs, children: [
        /* @__PURE__ */ r.jsx(
          On,
          {
            label: "Size (canvas pixels)",
            value: n.caption_style.size,
            min: 12,
            max: 200,
            onCommit: (O) => {
              const Q = Number(O);
              if (!Number.isFinite(Q) || Q < 12 || Q > 200) {
                _(new Error("Caption size must be 12–200 pixels."));
                return;
              }
              d((J) => ({ ...J, caption_style: { ...J.caption_style, size: Q } }));
            }
          }
        ),
        /* @__PURE__ */ r.jsx(ut, { label: "Color", children: /* @__PURE__ */ r.jsx(
          "input",
          {
            className: rt,
            type: "color",
            value: n.caption_style.color,
            onChange: (O) => d((Q) => ({
              ...Q,
              caption_style: { ...Q.caption_style, color: O.target.value }
            }))
          }
        ) })
      ] }),
      /* @__PURE__ */ r.jsx(ut, { label: "Position", children: /* @__PURE__ */ r.jsxs(
        "select",
        {
          className: rt,
          value: n.caption_style.position,
          onChange: (O) => d((Q) => ({
            ...Q,
            caption_style: {
              ...Q.caption_style,
              position: O.target.value
            }
          })),
          children: [
            /* @__PURE__ */ r.jsx("option", { value: "bottom", children: "Bottom" }),
            /* @__PURE__ */ r.jsx("option", { value: "center", children: "Center" }),
            /* @__PURE__ */ r.jsx("option", { value: "top", children: "Top" })
          ]
        }
      ) }),
      ["outline", "background"].map((O) => /* @__PURE__ */ r.jsxs("label", { className: je, children: [
        /* @__PURE__ */ r.jsx(
          "input",
          {
            className: Wa,
            type: "checkbox",
            checked: n.caption_style[O],
            onChange: (Q) => d((J) => ({
              ...J,
              caption_style: { ...J.caption_style, [O]: Q.target.checked }
            }))
          }
        ),
        " ",
        O === "outline" ? "Outline" : "Black background"
      ] }, O))
    ] })
  ] });
}
function nN({
  document: n,
  clip: l,
  asset: i,
  edit: u,
  fail: d
}) {
  const [f, m] = x.useState(`${l.source_start.n}/${l.source_start.d}`), [p, g] = x.useState(String(l.frame_count)), [v, _] = x.useState(
    `${jn(l, n.canvas.fps).n}/${jn(l, n.canvas.fps).d}`
  ), [b, S] = x.useState(!1), { n: j, d: T } = l.source_start, { n: C, d: $ } = l.speed, { n: G, d: V } = n.canvas.fps, K = l.frame_count;
  x.useEffect(() => {
    m(`${j}/${T}`), g(String(K));
    const A = Ct(
      ge(j, T),
      it(Ze(ge(K), ge(G, V)), ge(C, $))
    );
    _(`${A.n}/${A.d}`), S(!1);
  }, [j, T, C, $, G, V, K]);
  function M() {
    try {
      const A = Yn(f), P = b ? Gt(it(Ze(En(Yn(v), A), l.speed), n.canvas.fps)) : Number(p), ee = lS(n, l.id, A, P), q = ee.clips.find((te) => te.id === l.id);
      if (q && i && pe(jn(q, n.canvas.fps), i.duration) > 0)
        throw new Error("Trim extends beyond the registered source duration.");
      u(() => ee);
    } catch (A) {
      d(A);
    }
  }
  return /* @__PURE__ */ r.jsxs("div", { className: St, children: [
    /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("h3", { className: $t, children: i?.name ?? "Source unavailable" }),
      /* @__PURE__ */ r.jsx("p", { className: je, children: "Source times accept exact n/d fractions or decimal seconds." })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: vs, children: [
      /* @__PURE__ */ r.jsx(ut, { label: "Source in (seconds)", children: /* @__PURE__ */ r.jsx(
        "input",
        {
          className: `${rt} ${xt}`,
          value: f,
          onChange: (A) => m(A.target.value)
        }
      ) }),
      /* @__PURE__ */ r.jsx(ut, { label: "Output frames", children: /* @__PURE__ */ r.jsx(
        "input",
        {
          className: `${rt} ${xt}`,
          type: "number",
          min: 1,
          step: 1,
          value: p,
          onChange: (A) => {
            g(A.target.value), S(!1);
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ r.jsx(ut, { label: "Source out (exclusive seconds)", children: /* @__PURE__ */ r.jsx(
      "input",
      {
        className: `${rt} ${xt}`,
        value: v,
        onChange: (A) => {
          _(A.target.value), S(!0);
        }
      }
    ) }),
    /* @__PURE__ */ r.jsx(me, { icon: "crop", primary: !0, onClick: M, children: "Apply trim" }),
    /* @__PURE__ */ r.jsxs("label", { className: je, children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          className: Wa,
          type: "checkbox",
          checked: l.muted ?? !1,
          disabled: !i?.has_audio,
          onChange: (A) => {
            const P = A.target.checked;
            u((ee) => va(ee, l.id, (q) => ({ ...q, muted: P })));
          }
        }
      ),
      " ",
      "Mute original audio"
    ] }),
    /* @__PURE__ */ r.jsx(
      On,
      {
        label: "Speed (0.25–4×)",
        value: wt(l.speed),
        min: 0.25,
        max: 4,
        step: 0.05,
        onCommit: (A) => {
          try {
            u((P) => sS(P, l.id, Yn(A)));
          } catch (P) {
            d(P);
          }
        }
      }
    ),
    /* @__PURE__ */ r.jsx(ut, { label: "Canvas fit", children: /* @__PURE__ */ r.jsxs(
      "select",
      {
        className: rt,
        value: l.fit,
        onChange: (A) => u(
          (P) => va(P, l.id, (ee) => ({
            ...ee,
            fit: A.target.value
          }))
        ),
        children: [
          /* @__PURE__ */ r.jsx("option", { value: "fit", children: "Fit with black canvas" }),
          /* @__PURE__ */ r.jsx("option", { value: "fill", children: "Fill and crop" })
        ]
      }
    ) }),
    /* @__PURE__ */ r.jsxs("div", { className: st, children: [
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "arrow_back",
          disabled: n.clips[0]?.id === l.id,
          onClick: () => u((A) => qd(A, l.id, -1)),
          children: "Move earlier"
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "arrow_forward",
          disabled: n.clips.at(-1)?.id === l.id,
          onClick: () => u((A) => qd(A, l.id, 1)),
          children: "Move later"
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: je, children: "Original audio follows trim and speed. Server exports preserve pitch. Keys and captions retain original source timing." })
  ] });
}
function aN({
  property: n,
  clip: l,
  time: i,
  edit: u,
  interpolation: d
}) {
  const f = vy(l, n, i), [m, p] = x.useState(f);
  x.useEffect(() => {
    p(f);
  }, [f]);
  const [g, v, _] = tS[n], b = l.curves[n]?.find((T) => pe(T.time, i) === 0), S = {
    x: "Horizontal framing",
    y: "Vertical framing",
    zoom: "Zoom",
    exposure: "Exposure (stops)",
    contrast: "Contrast",
    saturation: "Saturation",
    opacity: "Opacity"
  }[n];
  function j(T) {
    if (!Number.isFinite(T)) return;
    const C = Math.min(v, Math.max(g, T));
    u(
      ($) => yy($, l.id, n, {
        id: b?.id ?? en(),
        time: i,
        value: C,
        interpolation: d
      })
    );
  }
  return /* @__PURE__ */ r.jsxs("div", { className: St, children: [
    /* @__PURE__ */ r.jsxs("div", { className: FS, children: [
      /* @__PURE__ */ r.jsx(
        On,
        {
          label: S,
          value: Math.round(m * 1e3) / 1e3,
          min: g,
          max: v,
          step: _,
          onCommit: (T) => j(Number(T))
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: b ? "key" : "add",
          title: `${b ? "Update" : "Add"} ${n} key`,
          onClick: () => j(m)
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        className: ff,
        type: "range",
        "aria-label": S,
        min: g,
        max: v,
        step: _,
        value: m,
        onChange: (T) => p(Number(T.target.value)),
        onPointerUp: (T) => j(Number(T.currentTarget.value)),
        onKeyUp: (T) => {
          [
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "Home",
            "End",
            "PageUp",
            "PageDown"
          ].includes(T.key) && j(Number(T.currentTarget.value));
        }
      }
    ),
    /* @__PURE__ */ r.jsxs("span", { className: je, children: [
      l.curves[n]?.length ?? 0,
      " keys · default ",
      vi[n]
    ] })
  ] });
}
function lN({
  document: n,
  clip: l,
  localFrame: i,
  edit: u,
  seek: d
}) {
  const [f, m] = x.useState("zoom"), [p, g] = x.useState("ease"), [v, _] = x.useState(null), b = ga(
    l,
    Math.max(0, Math.min(l.frame_count - 1, i)),
    n.canvas.fps
  ), S = l.curves[f] ?? [], j = v?.clip === l.id && v.property === f && v.frame === i ? v.keyId : null, T = uS(S, j, b), C = T?.time ?? b;
  x.useEffect(() => {
    T && g(T.interpolation);
  }, [T]);
  const $ = S.filter(
    (A) => pe(A.time, l.source_start) >= 0 && pe(A.time, jn(l, n.canvas.fps)) < 0
  ), G = Wg($, T?.id ?? null, b, -1), V = Wg($, T?.id ?? null, b, 1);
  function K(A) {
    const P = Math.max(
      0,
      Math.min(l.frame_count - 1, Bd(l, A.time, n.canvas.fps))
    );
    _({ clip: l.id, property: f, keyId: A.id, frame: P }), d(P);
  }
  function M() {
    l.frame_count < 3 || u(
      (A) => va(A, l.id, (P) => ({
        ...P,
        curves: {
          ...P.curves,
          opacity: rS(P, n.canvas.fps)
        }
      }))
    );
  }
  return /* @__PURE__ */ r.jsxs("div", { className: St, children: [
    /* @__PURE__ */ r.jsx("p", { className: je, children: "Keys evaluate in source time. Trim and split keep the original eased curve, including keys outside the current window." }),
    /* @__PURE__ */ r.jsx(ut, { label: "Property", children: /* @__PURE__ */ r.jsx(
      "select",
      {
        className: rt,
        value: f,
        onChange: (A) => m(A.target.value),
        children: Object.keys(vi).map((A) => /* @__PURE__ */ r.jsx("option", { value: A, children: A === "x" ? "Horizontal framing" : A === "y" ? "Vertical framing" : A[0]?.toUpperCase() + A.slice(1) }, A))
      }
    ) }),
    /* @__PURE__ */ r.jsx(ut, { label: "Interpolation to next key", children: /* @__PURE__ */ r.jsxs(
      "select",
      {
        className: rt,
        value: p,
        onChange: (A) => {
          const P = A.target.value;
          g(P), T && u((ee) => yy(ee, l.id, f, { ...T, interpolation: P }));
        },
        children: [
          /* @__PURE__ */ r.jsx("option", { value: "hold", children: "Hold" }),
          /* @__PURE__ */ r.jsx("option", { value: "linear", children: "Linear" }),
          /* @__PURE__ */ r.jsx("option", { value: "ease", children: "Ease in/out" })
        ]
      }
    ) }),
    /* @__PURE__ */ r.jsx(
      aN,
      {
        property: f,
        clip: l,
        time: C,
        edit: u,
        interpolation: p
      },
      f
    ),
    /* @__PURE__ */ r.jsxs("div", { className: st, children: [
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "skip_previous",
          title: "Previous key",
          disabled: !G,
          onClick: () => {
            G && K(G);
          }
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "skip_next",
          title: "Next key",
          disabled: !V,
          onClick: () => {
            V && K(V);
          }
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "key_off",
          disabled: !T,
          onClick: () => {
            T && (u((A) => cS(A, l.id, f, T.id)), _(null));
          },
          children: "Delete key"
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          disabled: !S.length,
          onClick: () => u(
            (A) => va(A, l.id, (P) => {
              const ee = { ...P.curves };
              return delete ee[f], { ...P, curves: ee };
            })
          ),
          children: "Reset property"
        }
      )
    ] }),
    $.length > 0 && /* @__PURE__ */ r.jsx("div", { className: st, children: $.map((A) => /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: A.id === T?.id ? _y : ku,
        onClick: () => K(A),
        title: `Source ${A.time.n}/${A.time.d} seconds`,
        children: [
          "F",
          Bd(l, A.time, n.canvas.fps),
          " · ",
          A.value.toFixed(2)
        ]
      },
      A.id
    )) }),
    T && pe(C, b) !== 0 && /* @__PURE__ */ r.jsxs("p", { className: je, children: [
      "Selected key is between output frames. Editing and deletion use its exact source time",
      " ",
      T.time.n,
      "/",
      T.time.d,
      " s."
    ] }),
    /* @__PURE__ */ r.jsx(me, { icon: "gradient", disabled: l.frame_count < 3, onClick: M, children: "Fade in and out" })
  ] });
}
function sN({
  jobs: n,
  api: l,
  project: i,
  document: u,
  assets: d,
  edit: f,
  refresh: m,
  fail: p
}) {
  const [g, v] = x.useState(null), [_, b] = x.useState(""), [S, j] = x.useState(!1), [T, C] = x.useState(null), $ = g?.transcript, G = $ ? u.clips.filter(
    (M) => M.asset_id === $.target.asset_id && pe(M.source_start, $.target.source_end) < 0 && pe(jn(M, u.canvas.fps), $.target.source_start) > 0
  ) : [], V = $ && (i?.id !== g?.project_id || i?.revision !== $.target.project_revision);
  function K() {
    if ($)
      try {
        if (i?.id !== g?.project_id)
          throw new Error("Open the transcript's original project before applying its captions.");
        const M = d.find((P) => P.id === $.target.asset_id);
        if (!M) throw new Error("The original source is unavailable in this deployment.");
        const A = oS(u, $, M, _, S);
        f(() => A), v(null);
      } catch (M) {
        p(M);
      }
  }
  return /* @__PURE__ */ r.jsxs("section", { className: `${Sy} ${St}`, "aria-label": "Media jobs", children: [
    /* @__PURE__ */ r.jsxs("div", { className: st, children: [
      /* @__PURE__ */ r.jsx("h2", { className: $t, children: "Media jobs" }),
      /* @__PURE__ */ r.jsx("span", { className: je, children: "Server jobs continue while you edit or change tabs." })
    ] }),
    !n.length && /* @__PURE__ */ r.jsx("p", { className: je, children: "Imports, transcription, preview renders and exports appear here." }),
    n.slice(0, 12).map((M) => /* @__PURE__ */ r.jsxs("div", { className: QS, children: [
      /* @__PURE__ */ r.jsxs("div", { className: st, children: [
        /* @__PURE__ */ r.jsx("span", { className: $t, children: M.kind }),
        /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
          M.status,
          " · ",
          M.phase
        ] }),
        ["queued", "running"].includes(M.status) && /* @__PURE__ */ r.jsx(
          me,
          {
            icon: "cancel",
            onClick: () => {
              l.cancel(M.id).then(m).catch(p);
            },
            children: "Cancel"
          }
        ),
        M.status === "completed" && M.transcript && /* @__PURE__ */ r.jsx(
          me,
          {
            icon: "subtitles",
            onClick: () => {
              v(M), b(""), j(!1);
            },
            children: "Review transcript"
          }
        )
      ] }),
      ["queued", "running", "cancelling"].includes(M.status) && /* @__PURE__ */ r.jsx(
        "progress",
        {
          className: Ey,
          "aria-label": `${M.kind} progress`,
          value: M.progress,
          max: 1
        }
      ),
      M.error && /* @__PURE__ */ r.jsx("p", { className: je, role: "alert", children: M.error }),
      M.status === "completed" && /* @__PURE__ */ r.jsx("div", { className: st, children: M.outputs.map((A) => {
        let P;
        try {
          P = l.url(
            `/jobs/${encodeURIComponent(M.id)}/outputs/${encodeURIComponent(A.id)}`
          );
        } catch {
          return null;
        }
        return /* @__PURE__ */ r.jsxs("div", { className: st, children: [
          A.mime.startsWith("video/") && /* @__PURE__ */ r.jsxs(
            me,
            {
              icon: "play_circle",
              onClick: () => {
                const ee = M.outputs.find(
                  (q) => q.mime === "text/vtt" || q.name.endsWith(".vtt")
                );
                C({
                  video: P,
                  ...ee ? {
                    captions: l.url(
                      `/jobs/${encodeURIComponent(M.id)}/outputs/${encodeURIComponent(ee.id)}`
                    )
                  } : {}
                });
              },
              children: [
                "Watch ",
                M.kind
              ]
            }
          ),
          /* @__PURE__ */ r.jsx("a", { className: ku, href: P, download: A.name, children: A.name })
        ] }, A.id);
      }) }),
      /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
        M.revision === null ? "Ingest" : `Saved revision ${M.revision}`,
        " ·",
        " ",
        M.id.slice(0, 12)
      ] })
    ] }, M.id)),
    T && /* @__PURE__ */ r.jsxs("div", { className: St, children: [
      /* @__PURE__ */ r.jsxs("div", { className: st, children: [
        /* @__PURE__ */ r.jsx("h3", { className: $t, children: "Rendered result" }),
        /* @__PURE__ */ r.jsx(
          me,
          {
            icon: "close",
            title: "Close rendered result",
            onClick: () => C(null)
          }
        )
      ] }),
      /* @__PURE__ */ r.jsx(
        "video",
        {
          controls: !0,
          playsInline: !0,
          src: T.video,
          style: { width: "100%", maxHeight: 420, background: "#000", borderRadius: 10 },
          children: /* @__PURE__ */ r.jsx(
            "track",
            {
              kind: "captions",
              src: T.captions,
              srcLang: "und",
              label: "Exported captions"
            }
          )
        }
      )
    ] }),
    $ && /* @__PURE__ */ r.jsxs("div", { className: $n, children: [
      /* @__PURE__ */ r.jsx("h3", { className: $t, children: "Review before applying" }),
      /* @__PURE__ */ r.jsxs("p", { className: je, children: [
        $.model,
        " · ",
        $.language,
        " · revision",
        " ",
        $.target.project_revision,
        ". Raw transcript stays on the server; applying makes an editable copy."
      ] }),
      V && /* @__PURE__ */ r.jsx("p", { className: je, children: "The project or saved revision changed. Review the surviving source interval and choose an explicit destination." }),
      /* @__PURE__ */ r.jsx(ut, { label: "Destination clip", children: /* @__PURE__ */ r.jsxs(
        "select",
        {
          className: rt,
          value: _,
          onChange: (M) => b(M.target.value),
          children: [
            /* @__PURE__ */ r.jsx("option", { value: "", children: "Choose original or surviving clip" }),
            G.map((M) => /* @__PURE__ */ r.jsxs("option", { value: M.id, children: [
              M.id.slice(0, 8),
              " · ",
              jl(M.source_start),
              "–",
              jl(jn(M, u.canvas.fps)),
              " s"
            ] }, M.id))
          ]
        }
      ) }),
      /* @__PURE__ */ r.jsxs("label", { className: je, children: [
        /* @__PURE__ */ r.jsx(
          "input",
          {
            type: "checkbox",
            className: Wa,
            checked: S,
            onChange: (M) => j(M.target.checked)
          }
        ),
        " ",
        "Replace existing captions in the transcribed interval"
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: St, children: $.segments.map((M, A) => /* @__PURE__ */ r.jsxs("p", { className: je, children: [
        /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
          jl(M.start),
          "–",
          jl(M.end)
        ] }),
        " ",
        M.text
      ] }, `${M.start.n}:${A}`)) }),
      /* @__PURE__ */ r.jsxs("div", { className: st, children: [
        /* @__PURE__ */ r.jsx(
          me,
          {
            primary: !0,
            disabled: !_ || i?.id !== g?.project_id,
            onClick: K,
            children: "Apply transcript"
          }
        ),
        /* @__PURE__ */ r.jsx(me, { onClick: () => v(null), children: "Keep draft unchanged" })
      ] })
    ] })
  ] });
}
const wy = 42, vu = wy * 2, iN = 1e4, rN = 0.1, uN = /(?<=[.!?…]["'”’)\]]*\s+|[。！？])/, cN = /(?<=[,;:—–]\s+|[，、；：])/, oN = /(?<=\s+)/, dN = [uN, cN, oN], Ci = (n) => [...n.trim()].length;
function fN(n) {
  const l = [...n], i = [];
  for (let u = 0; u < l.length; u += vu)
    i.push(l.slice(u, u + vu).join(""));
  return i;
}
function Ry(n, l = dN) {
  if (Ci(n) <= vu) return [n];
  const [i, ...u] = l;
  if (!i) return fN(n);
  const d = [];
  let f = "";
  for (const m of n.split(i)) {
    if (Ci(f + m) <= vu) {
      f += m;
      continue;
    }
    f && d.push(f);
    const p = Ry(m, u);
    f = p.pop() ?? "", d.push(...p);
  }
  return f && d.push(f), d;
}
function mN(n) {
  if (Ci(n) <= wy) return n;
  const l = n.length / 2;
  let i = -1;
  for (let u = n.indexOf(" "); u >= 0; u = n.indexOf(" ", u + 1))
    (i < 0 || Math.abs(u - l) < Math.abs(i - l)) && (i = u);
  return i < 0 ? n : `${n.slice(0, i)}
${n.slice(i + 1)}`;
}
function hN(n) {
  return Ry(n.replace(/\s+/g, " ").trim()).map((l) => l.trim()).filter((l) => l.length > 0).map(mN);
}
function pN(n, l) {
  const i = hN(n.text), u = i.reduce((p, g) => p + Ci(g), 0), d = En(n.end, n.start), f = Ct(l, n.start);
  let m = 0;
  return i.map((p) => {
    const g = Ct(f, it(d, ge(m, u)));
    m += Ci(p);
    const v = Ct(f, it(d, ge(m, u)));
    return { id: en(), start: g, end: v, text: p };
  });
}
function Cy(n, l) {
  const i = new Set(l.filter((u) => u.narration).map((u) => u.id));
  return (n.audio_clips ?? []).filter((u) => i.has(u.asset_id));
}
function gN(n, l) {
  const i = it(n, l);
  return -Gt(ge(-BigInt(i.n), i.d));
}
function vN(n, l) {
  const i = Cy(n, l).map((f) => f.start_frame + f.frame_count), u = n.captions?.at(-1);
  let d = 0;
  return u && (d = gN(u.end, n.canvas.fps)), Math.max(0, d, ...i);
}
function yN(n, l, i, u = en()) {
  if (!l.narration) throw new Error("This source has no narration captions.");
  of(l), Au(n);
  const d = vN(n, i), f = {
    id: u,
    asset_id: l.id,
    start_frame: d,
    source_start: ge(0),
    frame_count: Gt(it(l.duration, n.canvas.fps)),
    muted: !1
  };
  ys(n, f);
  const m = Ze(ge(d), n.canvas.fps), p = l.narration.cues.flatMap((_) => pN(_, m)), g = Mu([...n.captions ?? [], ...p]), v = n.clips.reduce((_, b) => _ + b.captions.length, 0);
  if (g.length + v > iN)
    throw new Error("A project can contain up to 10,000 captions.");
  return { ...n, audio_clips: [...n.audio_clips ?? [], f], captions: g };
}
function iv(n, l) {
  return { ...n, captions: Mu(l(n.captions ?? [])) };
}
function xN(n) {
  const { passage_count: l = 0, skipped_count: i = 0 } = n.narration ?? {}, u = l === 1 ? "1 passage" : `${l} passages`;
  return i ? `Imported ${u} with captions. Skipped ${i} without finished audio.` : `Imported ${u} with captions.`;
}
function bN(n, l) {
  const i = Cy(n, l).filter((m) => !m.muted), d = Math.max(0, ...i.map((m) => m.start_frame + m.frame_count)) - Dn(n);
  return d <= 0 ? null : `Narration is ${Math.max(rN, wt(Ze(ge(d), n.canvas.fps))).toFixed(1)} s longer than the video`;
}
const rv = (n, l) => pe(l, n.start) >= 0 && pe(l, n.end) < 0;
function _N(n, l) {
  const i = Ri(n, l);
  if (!i) return [];
  const u = n.canvas.fps, { clip: d } = i, f = ga(d, i.local, u), m = Ze(ge(i.start), u), p = d.captions.filter((v) => rv(v, f)).map((v) => {
    const _ = Ja(v.start, d.source_start), b = Ze(En(_, d.source_start), d.speed);
    return { start: Ct(m, b), text: v.text };
  });
  if (!n.captions_hidden) {
    const v = Ze(ge(l), u);
    p.push(...(n.captions ?? []).filter((_) => rv(_, v)));
  }
  p.sort((v, _) => pe(v.start, _.start));
  const g = p.map((v) => v.text);
  return n.caption_style.position === "top" ? g : g.reverse();
}
const uv = (n) => Number(wt(n).toFixed(3)), SN = x.memo(function({
  document: l,
  edit: i,
  seek: u,
  fail: d
}) {
  const f = l.captions ?? [], m = Dn(l), p = Ze(ge(m), l.canvas.fps);
  function g(b, S) {
    i(
      (j) => iv(
        j,
        (T) => T.map((C) => C.id === b.id ? { ...C, ...S } : C)
      )
    );
  }
  function v(b, S, j) {
    try {
      g(b, { [S]: Yn(j) });
    } catch (T) {
      d(T);
    }
  }
  function _(b, S) {
    if (S !== b.text) {
      if (!S.trim()) {
        d(new Error("A caption needs text. Delete the caption to remove it."));
        return;
      }
      g(b, { text: S });
    }
  }
  return /* @__PURE__ */ r.jsxs("section", { className: `${St} ${yi}`, "aria-label": "Narration captions", children: [
    /* @__PURE__ */ r.jsxs("div", { className: st, children: [
      /* @__PURE__ */ r.jsxs("h3", { className: $t, children: [
        "Narration captions · ",
        f.length
      ] }),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "delete_sweep",
          onClick: () => i((b) => ({ ...b, captions: [], captions_hidden: !1 })),
          children: "Delete all"
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("label", { className: je, children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          className: Wa,
          type: "checkbox",
          checked: !l.captions_hidden,
          onChange: (b) => {
            const S = !b.target.checked;
            i((j) => ({ ...j, captions_hidden: S }));
          }
        }
      ),
      " ",
      "Show narration captions"
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: je, children: "Start and end are timeline seconds. These captions stay in place when clips or sounds move." }),
    f.map((b, S) => {
      const j = pe(b.start, p) >= 0;
      return /* @__PURE__ */ r.jsxs("div", { className: jy, children: [
        /* @__PURE__ */ r.jsxs("div", { className: vs, children: [
          /* @__PURE__ */ r.jsx(
            On,
            {
              label: "Caption start",
              value: uv(b.start),
              onCommit: (T) => v(b, "start", T)
            }
          ),
          /* @__PURE__ */ r.jsx(
            On,
            {
              label: "Caption end",
              value: uv(b.end),
              onCommit: (T) => v(b, "end", T)
            }
          )
        ] }),
        /* @__PURE__ */ r.jsx(ut, { label: `Narration caption ${S + 1} text`, children: /* @__PURE__ */ r.jsx(
          "textarea",
          {
            className: rt,
            rows: 2,
            defaultValue: b.text,
            onBlur: (T) => _(b, T.target.value)
          },
          b.text
        ) }),
        /* @__PURE__ */ r.jsxs("div", { className: st, children: [
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "my_location",
              title: "Seek to caption",
              disabled: j,
              onClick: () => u(Gt(it(b.start, l.canvas.fps)))
            }
          ),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "delete",
              title: "Delete caption",
              onClick: () => i(
                (T) => iv(
                  T,
                  (C) => C.filter(($) => $.id !== b.id)
                )
              )
            }
          ),
          j && /* @__PURE__ */ r.jsx("span", { className: je, children: "After the video ends" })
        ] })
      ] }, b.id);
    })
  ] });
}), yu = "nexus:handoff:narration-bundle.v1", NN = 1, jN = 2048, EN = 200, TN = 60, cv = [80, 75], wN = /^\/api\/v1\/extensions\/[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)+(?:\?[A-Za-z0-9._~=&-]*)?$/;
function RN(n) {
  if (typeof n != "string" || n.length > jN || !wN.test(n))
    return !1;
  const [l = ""] = n.split("?");
  return !l.split("/").some((i) => i === "." || i === "..");
}
function CN(n) {
  if (!n) return null;
  let l;
  try {
    l = JSON.parse(n);
  } catch {
    return null;
  }
  if (typeof l != "object" || l === null || l.version !== NN)
    return null;
  const { url: i, title: u, createdAt: d } = l;
  if (!RN(i) || typeof u != "string" || typeof d != "string") return null;
  const f = u.replace(/\p{Cc}/gu, " ").trim().slice(0, EN);
  return !f || Number.isNaN(Date.parse(d)) ? null : { url: i, title: f, createdAt: d, raw: n };
}
function yd() {
  try {
    return CN(localStorage.getItem(yu));
  } catch {
    return null;
  }
}
function MN(n) {
  try {
    localStorage.getItem(yu) === n && localStorage.removeItem(yu);
  } catch {
  }
}
function AN(n) {
  return `${[...n.replace(/[\\/:*?"<>|]/g, " ")].slice(0, TN).join("").trim() || "Narration"}.zip`;
}
async function ON(n, l, i) {
  const u = await fetch(n.url, { signal: i, redirect: "error" });
  if (!u.ok)
    throw new Error(
      `The narration could not be downloaded (${u.status}). Create its export again, then retry.`
    );
  if (Number(u.headers.get("content-length") ?? 0) > l) throw new Error("This narration exceeds the server's upload limit.");
  const f = await u.blob();
  if (f.size > l) throw new Error("This narration exceeds the server's upload limit.");
  const m = new Uint8Array(await f.slice(0, cv.length).arrayBuffer());
  if (!cv.every((p, g) => m[g] === p))
    throw new Error("The narration download is not a ZIP bundle.");
  return new File([f], AN(n.title), {
    type: "application/zip",
    lastModified: Date.parse(n.createdAt)
  });
}
function DN(n) {
  const [l, i] = x.useState(yd);
  x.useEffect(() => {
    if (!n) return;
    const d = () => {
      i((m) => {
        const p = yd();
        return m?.raw === p?.raw ? m : p;
      });
    }, f = (m) => {
      (m.key === null || m.key === yu) && d();
    };
    return d(), window.addEventListener("storage", f), window.addEventListener("focus", d), () => {
      window.removeEventListener("storage", f), window.removeEventListener("focus", d);
    };
  }, [n]);
  const u = x.useCallback((d) => {
    MN(d), i(yd());
  }, []);
  return { handoff: l, clear: u };
}
function kN({
  handoff: n,
  preparing: l,
  disabled: i,
  onImport: u,
  onDismiss: d
}) {
  return /* @__PURE__ */ r.jsxs("output", { className: $n, children: [
    /* @__PURE__ */ r.jsxs("div", { className: st, children: [
      /* @__PURE__ */ r.jsxs("span", { children: [
        "Narration ready: ",
        /* @__PURE__ */ r.jsx("strong", { children: n.title })
      ] }),
      /* @__PURE__ */ r.jsx(me, { icon: "download", primary: !0, disabled: i || l, onClick: u, children: l ? "Preparing narration" : "Import" }),
      /* @__PURE__ */ r.jsx(me, { disabled: l, onClick: d, children: "Dismiss" })
    ] }),
    /* @__PURE__ */ r.jsx("span", { className: je, children: "Import adds the narration sound and its captions to this project. Undo removes both." })
  ] });
}
function zN({
  disabled: n,
  onFile: l
}) {
  return /* @__PURE__ */ r.jsx(ut, { label: "Import narration bundle (.zip)", children: /* @__PURE__ */ r.jsx(
    "input",
    {
      className: rt,
      type: "file",
      accept: ".zip,application/zip",
      disabled: n,
      onChange: (i) => {
        const u = i.target.files?.[0];
        u && l(u), i.target.value = "";
      }
    }
  ) });
}
function UN(n, l) {
  return n?.status === "ready" && n.has_audio ? l(n) : void 0;
}
function LN(n, l, i, u, d) {
  const f = Math.max(0, Math.min(n.frame_count, i - n.start_frame));
  return {
    seconds: wt(Ct(n.source_start, Ze(ge(f), l))),
    playing: d && !n.muted && i >= n.start_frame && i < n.start_frame + n.frame_count && i < u
  };
}
function BN(n, l, i) {
  return Math.abs(n - l) > (i ? 0.1 : 2e-3);
}
class qN {
  constructor(l, i) {
    this.element = l, this.onError = i, l.addEventListener("loadedmetadata", this.metadata), l.addEventListener("error", this.mediaError);
  }
  target = null;
  scope;
  generation = 0;
  pending = null;
  disposed = !1;
  failed = !1;
  metadata = () => this.synchronize(!0);
  mediaError = () => {
    const l = this.element.error;
    this.fail(l?.message || `Browser media error ${l?.code ?? "unknown"}`);
  };
  update(l, i) {
    if (this.disposed) return;
    const u = this.target, d = i !== this.scope;
    d && (this.stop(), this.failed = !1, this.scope = i), this.target = l, l.playing || ((u?.playing || this.pending !== null || !this.element.paused) && this.stop(), this.failed = !1), this.synchronize(d || !u?.playing);
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.element.removeEventListener("loadedmetadata", this.metadata), this.element.removeEventListener("error", this.mediaError), this.stop());
  }
  stop() {
    this.generation++, this.pending = null, this.element.pause();
  }
  fail(l) {
    if (this.disposed || this.failed) return;
    this.failed = !0, this.stop();
    const i = l instanceof Error ? l.message : String(l);
    this.onError(`Sound playback failed: ${i}`);
  }
  synchronize(l = !1) {
    const i = this.target;
    if (this.disposed || this.failed || !i || this.element.readyState < 1) return;
    try {
      BN(this.element.currentTime, i.seconds, i.playing && !l) && (this.element.currentTime = i.seconds), this.element.playbackRate = 1;
    } catch (d) {
      this.fail(d);
      return;
    }
    if (!i.playing) {
      this.element.pause();
      return;
    }
    if (!this.element.paused || this.pending !== null) return;
    const u = ++this.generation;
    this.pending = u;
    try {
      this.element.play().then(
        () => {
          this.pending === u && (this.pending = null), (this.disposed || this.failed || !this.target?.playing) && this.element.pause();
        },
        (d) => {
          this.pending === u && (this.pending = null), this.generation === u && this.target?.playing && this.fail(d);
        }
      );
    } catch (d) {
      this.fail(d);
    }
  }
}
function HN({
  document: n,
  clip: l,
  asset: i,
  frame: u,
  playing: d,
  url: f,
  onError: m
}) {
  const p = x.useRef(null), g = x.useRef(null), v = x.useRef(m), _ = x.useRef(!1);
  v.current = m;
  const b = LN(l, n.canvas.fps, u, Dn(n), d);
  return x.useEffect(() => {
    const S = p.current;
    if (!S || !f) return;
    const j = new qN(S, (T) => v.current(T));
    return g.current = j, () => {
      g.current = null, j.dispose();
    };
  }, [f]), x.useEffect(() => {
    g.current?.update(b, n), b.playing ? !f && !_.current && (_.current = !0, v.current(`Sound "${i?.name ?? l.asset_id}" is unavailable for playback.`)) : _.current = !1;
  }), f ? /* @__PURE__ */ r.jsx("audio", { ref: p, src: f, hidden: !0, preload: "auto", muted: l.muted }, f) : null;
}
function $N({ document: n, assets: l, frame: i, playing: u, mediaUrl: d, onError: f }) {
  return (n.audio_clips ?? []).slice(0, 32).map((m) => {
    const p = l.find((v) => v.id === m.asset_id), g = UN(p, d);
    return /* @__PURE__ */ r.jsx(
      HN,
      {
        document: n,
        clip: m,
        asset: p,
        frame: i,
        playing: u,
        url: g,
        onError: f
      },
      m.id
    );
  });
}
function GN({
  document: n,
  assets: l,
  frame: i,
  setFrame: u,
  playing: d,
  setPlaying: f,
  togglePlayback: m,
  first: p,
  previous: g,
  next: v,
  available: _,
  mediaUrl: b
}) {
  const S = x.useRef(null), j = x.useRef(null), [T, C] = x.useState(640), [$, G] = x.useState(null), [V, K] = x.useState(null), M = Ri(n, i), A = M?.clip, P = l.find((ne) => ne.id === A?.asset_id), ee = A && M ? ga(A, M.local, n.canvas.fps) : null, q = Dn(n), te = x.useRef(i);
  te.current = i;
  const [se, I] = x.useState();
  x.useEffect(() => {
    if (!A || !P) {
      I(void 0);
      return;
    }
    const ne = {
      ...n,
      captions: [],
      clips: [
        {
          ...A,
          source_start: ge(0),
          speed: ge(1),
          frame_count: Gt(it(P.duration, n.canvas.fps))
        }
      ]
    }, N = URL.createObjectURL(
      new Blob([Hd(ne, "vtt")], { type: "text/vtt" })
    );
    return I(N), () => URL.revokeObjectURL(N);
  }, [A, P, n]), x.useEffect(() => {
    const ne = j.current;
    if (!ne) return;
    const N = new ResizeObserver(([L]) => {
      L && C(L.contentRect.width);
    });
    return N.observe(ne), () => N.disconnect();
  }, []), x.useEffect(() => {
    const ne = S.current;
    if (!ne || !A || !P) return;
    if (!d) {
      ne.pause();
      return;
    }
    const N = Ri(n, te.current);
    if (!N || N.clip.id !== A.id) return;
    const L = N.start, ae = wt(jn(A, n.canvas.fps)), W = wt(ga(A, N.local, n.canvas.fps));
    let ce = 0, le = !1;
    function de() {
      if (le) return;
      le = !0, ne?.pause();
      const Ae = L + (A?.frame_count ?? 0);
      Ae >= q ? (u(Math.max(0, q - 1)), f(!1)) : u(Ae);
    }
    function re() {
      if (le || !ne || !A) return;
      if (ne.currentTime >= ae - 1e-6 || ne.ended) {
        de();
        return;
      }
      const Ae = Math.floor(
        (ne.currentTime - wt(A.source_start)) / wt(A.speed) * wt(n.canvas.fps) + 1e-6
      );
      u(L + Math.max(0, Math.min(A.frame_count - 1, Ae))), ce = requestAnimationFrame(re);
    }
    function be() {
      ne && (Math.abs(ne.currentTime - W) > 2e-3 && (ne.currentTime = W), ne.playbackRate = wt(A?.speed ?? ge(1)), ne.play().catch((Ae) => {
        le || (f(!1), G(String(Ae)));
      }), ce = requestAnimationFrame(re));
    }
    return ne.readyState >= 1 ? be() : ne.addEventListener("loadedmetadata", be, { once: !0 }), ne.addEventListener("ended", de), () => {
      le = !0, cancelAnimationFrame(ce), ne.removeEventListener("loadedmetadata", be), ne.removeEventListener("ended", de), ne.pause();
    };
  }, [d, q, n, A, P, u, f]), x.useEffect(() => {
    const ne = S.current;
    if (!ne || !ee || !A || d) return;
    const N = wt(ee), L = () => {
      Math.abs(ne.currentTime - N) > 2e-3 && (ne.currentTime = N), ne.playbackRate = wt(A.speed), ne.pause();
    };
    return ne.readyState >= 1 && L(), ne.addEventListener("loadedmetadata", L), () => ne.removeEventListener("loadedmetadata", L);
  }, [ee, A, d]);
  const O = (ne) => A && ee ? vy(A, ne, ee) : 1, Q = n.canvas.width / n.canvas.height, J = T / Q;
  let ue = T, R = J, Y = 0, ie = 0;
  if (P && A) {
    const ne = (A.fit === "fit" ? Math.min(T / P.width, J / P.height) : Math.max(T / P.width, J / P.height)) * O("zoom");
    ue = P.width * ne, R = P.height * ne, Y = (T - ue) * (ue > T ? O("x") : 0.5), ie = (J - R) * (R > J ? O("y") : 0.5);
  }
  const ye = _N(n, i);
  return /* @__PURE__ */ r.jsxs("div", { className: zS, children: [
    /* @__PURE__ */ r.jsxs(
      "section",
      {
        ref: j,
        className: US,
        style: { aspectRatio: String(Q) },
        "aria-label": "Interactive video preview",
        tabIndex: 0,
        "data-editor-shortcuts": "surface",
        onPointerDown: (ne) => ne.currentTarget.focus({ preventScroll: !0 }),
        children: [
          P && A ? /* @__PURE__ */ r.jsx(
            "video",
            {
              ref: S,
              className: LS,
              src: b(P),
              playsInline: !0,
              muted: A.muted ?? !1,
              onPlaying: () => K(A.id),
              onWaiting: () => K(null),
              onSeeking: () => K(null),
              onSeeked: (ne) => {
                !ne.currentTarget.paused && ne.currentTarget.readyState >= 3 && K(A.id);
              },
              onPause: () => K(null),
              onEnded: () => K(null),
              preload: "metadata",
              style: {
                width: ue,
                height: R,
                left: Y,
                top: ie,
                opacity: O("opacity"),
                filter: `brightness(${2 ** O("exposure")}) contrast(${O("contrast")}) saturate(${O("saturation")})`
              },
              onLoadedMetadata: () => G(null),
              onError: () => {
                f(!1), G(
                  "Browser playback failed. Use Render preview to inspect the server-rendered result."
                );
              },
              children: /* @__PURE__ */ r.jsx("track", { kind: "captions", src: se, srcLang: "und", label: "Editable captions" })
            },
            P.id
          ) : /* @__PURE__ */ r.jsxs("div", { className: df, children: [
            "Your canvas is ready.",
            /* @__PURE__ */ r.jsx("br", {}),
            "Import footage, then add it to the timeline."
          ] }),
          ye.length > 0 && /* @__PURE__ */ r.jsx(
            "div",
            {
              className: BS,
              style: {
                fontSize: n.caption_style.size * T / n.canvas.width,
                color: n.caption_style.color,
                textShadow: n.caption_style.outline ? "1px 1px 2px #000, -1px -1px 2px #000, 1px -1px 2px #000, -1px 1px 2px #000" : void 0,
                background: n.caption_style.background ? "rgba(0,0,0,.65)" : "transparent",
                ...n.caption_style.position === "bottom" ? { bottom: "7%" } : n.caption_style.position === "top" ? { top: "7%" } : { top: "50%", transform: "translateY(-50%)" }
              },
              children: ye.join(`
`)
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ r.jsx(
      $N,
      {
        document: n,
        assets: l,
        frame: i,
        playing: d && V === A?.id,
        mediaUrl: b,
        onError: (ne) => {
          f(!1), G(ne);
        }
      }
    ),
    $ && /* @__PURE__ */ r.jsx("div", { className: $n, role: "alert", children: $ }),
    /* @__PURE__ */ r.jsxs("div", { className: qS, children: [
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "first_page",
          title: "Go to first frame",
          shortcut: "first",
          disabled: !_.first,
          onClick: p
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "chevron_left",
          title: "Previous frame",
          shortcut: "stepBackward",
          disabled: !_.stepBackward,
          onClick: g
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: d ? "pause" : "play_arrow",
          title: d ? "Pause" : "Play",
          shortcut: "togglePlayback",
          disabled: !_.togglePlayback,
          onClick: m
        }
      ),
      /* @__PURE__ */ r.jsx(
        me,
        {
          icon: "chevron_right",
          title: "Next frame",
          shortcut: "stepForward",
          disabled: !_.stepForward,
          onClick: v
        }
      ),
      /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
        Ld(i, n.canvas.fps),
        " / ",
        Ld(q, n.canvas.fps)
      ] }),
      /* @__PURE__ */ r.jsx(
        On,
        {
          label: "Frame",
          value: i,
          min: 0,
          max: Math.max(0, q - 1),
          onCommit: (ne) => {
            f(!1), u(Math.max(0, Math.min(q - 1, Math.round(Number(ne) || 0))));
          }
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        className: ff,
        type: "range",
        "aria-label": "Timeline playhead",
        min: 0,
        max: Math.max(0, q - 1),
        step: 1,
        value: i,
        onChange: (ne) => {
          f(!1), u(Number(ne.target.value));
        },
        disabled: !q
      }
    ),
    /* @__PURE__ */ r.jsx("p", { className: je, children: "Interactive preview. Render preview uses the export engine for authoritative color, framing and caption review. Sounds mix within the video duration." })
  ] });
}
function YN() {
  return /* @__PURE__ */ r.jsxs("details", { className: NS, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: jS, children: [
      /* @__PURE__ */ r.jsx(mf, { name: "keyboard" }),
      "Shortcuts"
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: ES, children: [
      /* @__PURE__ */ r.jsx("p", { className: je, children: "Focus the timeline, ruler, preview, or a timeline clip to use these commands. Space keeps native activation on clip buttons and other buttons." }),
      /* @__PURE__ */ r.jsx("dl", { className: TS, children: Ty.map(({ command: n, label: l, keys: i }) => /* @__PURE__ */ r.jsxs("div", { className: wS, children: [
        /* @__PURE__ */ r.jsx("dt", { children: l }),
        /* @__PURE__ */ r.jsx("dd", { className: RS, children: /* @__PURE__ */ r.jsx("kbd", { children: i }) })
      ] }, n)) }),
      /* @__PURE__ */ r.jsx("p", { className: je, children: "Fields and native controls keep their usual keys. Ctrl/Cmd+S saves the committed document; field edits apply normally." })
    ] })
  ] });
}
function VN(n, l) {
  const i = Dn(n);
  let u = 0, d = 0;
  const f = n.clips.map((p) => {
    const g = u;
    u += p.frame_count;
    const v = d, _ = Math.max(24, p.frame_count * l);
    return d += _ + 3, { clip: p, start: g, left: v, width: _, unit: _ / p.frame_count };
  }), m = Math.max(0, d - 3);
  return {
    positions: f,
    width: Math.max(400, m),
    toPixel(p) {
      if (!i || p <= 0) return 0;
      const g = f.find((v) => p < v.start + v.clip.frame_count);
      return g ? g.left + (p - g.start) * g.unit : m;
    },
    toFrame(p) {
      const g = f.find((_) => p < _.left + _.width + 3), v = g ? g.start + Math.round((p - g.left) / g.unit) : i - 1;
      return Math.max(0, Math.min(i - 1, v));
    }
  };
}
const XN = 0.4;
function KN({
  document: n,
  assets: l,
  selectedId: i,
  select: u,
  frame: d,
  seek: f,
  edit: m,
  split: p,
  duplicate: g,
  remove: v,
  undo: _,
  redo: b,
  available: S
}) {
  const [j, T] = x.useState(2), [C, $] = x.useState(!0), G = Dn(n), { positions: V, width: K, toPixel: M, toFrame: A } = VN(n, j), P = M(d);
  function ee(q) {
    if (q.button !== 0) return;
    const te = q.currentTarget;
    te.focus({ preventScroll: !0 }), te.setPointerCapture(q.pointerId);
    function se(I) {
      const O = I - te.getBoundingClientRect().left;
      let Q = A(O);
      if (C) {
        const ue = [...V.map((R) => R.start), G - 1].find((R) => Math.abs(R - Q) * j <= 6);
        ue !== void 0 && (Q = ue);
      }
      f(Math.max(0, Math.min(G - 1, Q)));
    }
    se(q.clientX), te.onpointermove = (I) => se(I.clientX), te.onpointerup = () => {
      te.onpointermove = null, te.onpointerup = null;
    }, te.onpointercancel = () => {
      te.onpointermove = null, te.onpointerup = null;
    };
  }
  return /* @__PURE__ */ r.jsxs(
    "section",
    {
      className: HS,
      "aria-label": "Clip timeline",
      tabIndex: 0,
      "data-editor-shortcuts": "surface",
      "data-editor-timeline": "",
      onPointerDown: (q) => {
        const te = q.target;
        te.closest("button, input, select, textarea, a") || te.closest("[data-editor-shortcuts]") === q.currentTarget && q.currentTarget.focus({ preventScroll: !0 });
      },
      children: [
        /* @__PURE__ */ r.jsxs("div", { className: st, children: [
          /* @__PURE__ */ r.jsx("h2", { className: $t, children: "Timeline" }),
          /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
            G,
            " frames · ",
            n.clips.length,
            " video · ",
            n.audio_clips?.length ?? 0,
            " sound"
          ] }),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "undo",
              title: "Undo",
              shortcut: "undo",
              disabled: !S.undo,
              onClick: _
            }
          ),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "redo",
              title: "Redo",
              shortcut: "redo",
              disabled: !S.redo,
              onClick: b
            }
          ),
          /* @__PURE__ */ r.jsx(me, { icon: "content_cut", shortcut: "split", disabled: !S.split, onClick: p, children: "Split at playhead" }),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "content_copy",
              title: "Duplicate selected clip",
              shortcut: "duplicate",
              disabled: !S.duplicate,
              onClick: g
            }
          ),
          /* @__PURE__ */ r.jsx(
            me,
            {
              icon: "delete",
              title: "Delete selected clip",
              shortcut: "remove",
              disabled: !S.remove,
              onClick: v
            }
          ),
          /* @__PURE__ */ r.jsx(ut, { label: "Timeline zoom", children: /* @__PURE__ */ r.jsx(
            "input",
            {
              className: ff,
              "aria-label": "Timeline zoom",
              type: "range",
              min: 0.5,
              max: 10,
              step: 0.5,
              value: j,
              onChange: (q) => T(Number(q.target.value))
            }
          ) }),
          /* @__PURE__ */ r.jsxs("label", { className: je, children: [
            /* @__PURE__ */ r.jsx(
              "input",
              {
                className: Wa,
                type: "checkbox",
                checked: C,
                onChange: (q) => $(q.target.checked)
              }
            ),
            " ",
            "Snap"
          ] })
        ] }),
        !G && !n.audio_clips?.length ? /* @__PURE__ */ r.jsx("div", { className: df, children: "Add video, then place sounds from the library at the playhead." }) : /* @__PURE__ */ r.jsx("div", { className: $S, children: /* @__PURE__ */ r.jsxs("div", { style: { width: K }, children: [
          /* @__PURE__ */ r.jsxs(
            "div",
            {
              role: "slider",
              tabIndex: 0,
              "aria-label": "Timeline ruler",
              "aria-valuemin": 0,
              "aria-valuemax": Math.max(0, G - 1),
              "aria-disabled": !G,
              "aria-valuenow": d,
              "data-editor-shortcuts": "surface",
              className: xt,
              style: { height: 26, position: "relative", touchAction: "none", cursor: "crosshair" },
              onPointerDown: ee,
              children: [
                /* @__PURE__ */ r.jsx("span", { children: "00:00.000" }),
                /* @__PURE__ */ r.jsx("span", { style: { position: "absolute", right: 0 }, children: Ld(G, n.canvas.fps) }),
                /* @__PURE__ */ r.jsx("span", { className: vd, style: { left: P } })
              ]
            }
          ),
          /* @__PURE__ */ r.jsxs("div", { className: GS, children: [
            V.map(({ clip: q, start: te, width: se }) => /* @__PURE__ */ r.jsxs(
              "button",
              {
                type: "button",
                "data-editor-shortcuts": "clip",
                className: YS,
                "aria-pressed": i === q.id,
                "aria-label": `Select ${l.find((I) => I.id === q.asset_id)?.name ?? "clip"}, ${q.frame_count} frames`,
                style: { width: se },
                draggable: !0,
                onDragStart: (I) => {
                  I.dataTransfer.setData("text/x-ltx-clip", q.id), I.dataTransfer.effectAllowed = "move";
                },
                onDragOver: (I) => I.preventDefault(),
                onDrop: (I) => {
                  I.preventDefault();
                  const O = I.dataTransfer.getData("text/x-ltx-clip"), Q = n.clips.findIndex((ue) => ue.id === O), J = n.clips.findIndex((ue) => ue.id === q.id);
                  Q >= 0 && m((ue) => qd(ue, O, J - Q));
                },
                onClick: () => {
                  u(q.id), f(te);
                },
                children: [
                  /* @__PURE__ */ r.jsx("span", { className: Ny, children: l.find((I) => I.id === q.asset_id)?.name ?? "Source unavailable" }),
                  /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
                    q.frame_count,
                    " fr"
                  ] })
                ]
              },
              q.id
            )),
            /* @__PURE__ */ r.jsx("span", { className: vd, style: { left: P } })
          ] }),
          /* @__PURE__ */ r.jsx("div", { className: tv, "aria-label": "Caption lane", children: V.flatMap(
            ({ clip: q, start: te, left: se, unit: I }) => xy(q, n.canvas.fps).map((O) => {
              const Q = Gt(
                it(Ze(En(O.start, q.source_start), q.speed), n.canvas.fps)
              ), J = Gt(
                it(Ze(En(Ja(O.end, O.start), O.start), q.speed), n.canvas.fps)
              );
              return /* @__PURE__ */ r.jsx(
                "button",
                {
                  type: "button",
                  className: nv,
                  style: { left: se + Q * I, width: Math.max(8, J * I) },
                  title: O.text,
                  onClick: () => {
                    u(q.id), f(te + Q);
                  },
                  children: O.text
                },
                `${q.id}:${O.id}`
              );
            })
          ) }),
          !!n.captions?.length && /* @__PURE__ */ r.jsx(
            "div",
            {
              className: tv,
              "aria-label": "Narration caption lane",
              style: { opacity: n.captions_hidden ? XN : 1 },
              children: n.captions.map((q) => ({ cue: q, start: Gt(it(q.start, n.canvas.fps)) })).filter(({ start: q }) => q < G).map(({ cue: q, start: te }) => {
                const se = M(te), I = M(Gt(it(q.end, n.canvas.fps)));
                return /* @__PURE__ */ r.jsx(
                  "button",
                  {
                    type: "button",
                    className: nv,
                    style: { left: se, width: Math.max(8, I - se) },
                    title: q.text,
                    onClick: () => f(te),
                    children: q.text
                  },
                  q.id
                );
              })
            }
          ),
          n.audio_clips?.map((q, te) => {
            const se = Math.min(q.start_frame, Math.max(0, G - 1)), I = M(se), O = M(Math.min(G, q.start_frame + q.frame_count)), Q = l.find((J) => J.id === q.asset_id)?.name ?? "Source unavailable";
            return /* @__PURE__ */ r.jsxs("div", { className: VS, "aria-label": `Sound lane ${te + 1}`, children: [
              /* @__PURE__ */ r.jsxs(
                "button",
                {
                  type: "button",
                  "data-editor-shortcuts": "clip",
                  className: XS,
                  "aria-pressed": i === q.id,
                  "aria-label": `Select sound ${te + 1}: ${Q}${q.muted ? ", muted" : ""}`,
                  style: { left: I, width: Math.max(24, O - I) },
                  onClick: () => {
                    u(q.id), f(se);
                  },
                  children: [
                    q.muted ? "Muted" : `Sound ${te + 1}`,
                    " · ",
                    Q,
                    q.start_frame >= G ? " · Outside video" : ""
                  ]
                }
              ),
              /* @__PURE__ */ r.jsx("span", { className: vd, style: { left: P } })
            ] }, q.id);
          })
        ] }) }),
        /* @__PURE__ */ r.jsx("p", { className: je, children: "Drag clips to reorder. Use clip controls for precise trim and ordering. Scrub the ruler, or use the frame field and arrow keys. Sound positions stay fixed when video clips move." })
      ]
    }
  );
}
const My = "/api/v1/extensions/nexus.video.ltx23/editor";
class xu extends Error {
  constructor(l, i, u) {
    super(l), this.status = i, this.code = u;
  }
}
function Ay(n, l) {
  const i = new URL(n, window.location.origin);
  if (i.origin !== window.location.origin || !i.pathname.startsWith(`${My}/`))
    throw new Error("Invalid editor resource URL.");
  return l ? i.searchParams.set("deployment_id", l) : i.searchParams.delete("deployment_id"), `${i.pathname}${i.search}`;
}
function FN(n) {
  const l = (d) => Ay(`${My}${d}`, n);
  async function i(d, f = "GET", m) {
    const p = await fetch(l(d), {
      method: f,
      ...m === void 0 ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(m) }
    });
    if (!p.ok) {
      const g = await p.json().catch(() => null);
      throw new xu(
        g?.error?.message ?? `Editor request failed (${p.status}).`,
        p.status,
        g?.error?.code ?? "request_failed"
      );
    }
    return p.json();
  }
  async function u(d) {
    const f = `/uploads/${encodeURIComponent(d)}/complete`, m = await i(f, "POST");
    return { uploadId: d, assetId: m.asset_id };
  }
  return {
    url: l,
    request: i,
    assets: () => i("/assets"),
    projects: () => i("/projects"),
    project: (d) => i(`/projects/${encodeURIComponent(d)}`),
    capabilities: () => i("/capabilities"),
    jobs: () => i("/jobs"),
    install: () => i("/captions/install", "POST"),
    importRun: (d) => i("/assets/from-render", "POST", { run_id: d, deployment_id: n }),
    create: (d, f, m) => i("/projects", "POST", {
      title: d,
      document: f,
      deployment_id: n,
      create_key: m
    }),
    save: (d, f, m) => i(`/projects/${encodeURIComponent(d.id)}`, "PUT", {
      expected_revision: d.revision,
      title: f,
      document: m
    }),
    job: (d, f) => i(`/projects/${encodeURIComponent(d.id)}/jobs`, "POST", {
      revision: d.revision,
      idempotency_key: gs(),
      ...f
    }),
    cancel: (d) => i(`/jobs/${encodeURIComponent(d)}/cancel`, "POST"),
    async abortUpload(d) {
      const f = await fetch(l(`/uploads/${encodeURIComponent(d)}`), {
        method: "DELETE"
      });
      if (!f.ok) throw new Error(`The upload was not removed (${f.status}).`);
    },
    async upload(d, f, m) {
      const p = `ltx-editor-upload:${n ?? "unassigned"}:${d.name}:${d.size}:${d.lastModified}`;
      let g = null, v = null;
      try {
        v = localStorage.getItem(p);
      } catch {
      }
      if (v)
        try {
          g = await i(`/uploads/${encodeURIComponent(v)}`), g.status === "aborted" && (g = null);
        } catch (b) {
          if (!(b instanceof xu) || b.status !== 404) throw b;
        }
      g ??= await i("/uploads", "POST", {
        name: d.name,
        byte_length: d.size,
        deployment_id: n
      });
      try {
        localStorage.setItem(p, g.id);
      } catch {
      }
      if (g.status !== "accepting") {
        m?.throwIfAborted();
        const b = await u(g.id);
        return f(100), b;
      }
      const _ = Math.ceil(d.size / g.chunk_bytes);
      for (let b = 0; b < _; b++) {
        if (m?.throwIfAborted(), !g.received.includes(b)) {
          const S = await fetch(
            l(`/uploads/${encodeURIComponent(g.id)}/chunks/${b}`),
            {
              method: "PUT",
              body: d.slice(b * g.chunk_bytes, (b + 1) * g.chunk_bytes),
              ...m ? { signal: m } : {},
              headers: { "Content-Type": "application/octet-stream" }
            }
          );
          if (!S.ok) {
            const j = await S.json().catch(() => null);
            throw new Error(
              j?.error?.message ?? `Chunk ${b + 1} failed. Choose the same file to resume.`
            );
          }
        }
        f((b + 1) / _ * 100);
      }
      return u(g.id);
    }
  };
}
const Oy = 409, QN = (n, l, i = !0, u) => JSON.stringify({ project: n, draft: l, dirty: i, createKey: u });
function Dy(n) {
  if (!n) return null;
  try {
    const l = JSON.parse(n);
    if (typeof l.draft?.title != "string" || l.draft.document?.schema_version !== 1 || !Array.isArray(l.draft.document.clips) || !l.draft.document.canvas)
      return null;
    const i = {
      project: l.project ?? null,
      draft: l.draft,
      dirty: l.dirty !== !1
    };
    return typeof l.createKey == "string" && (i.createKey = l.createKey), i;
  } catch {
    return null;
  }
}
function ov(n) {
  return JSON.stringify(n, (l, i) => {
    if (typeof i != "object" || i === null || Array.isArray(i)) return i;
    const u = Object.entries(i).sort(([d], [f]) => d.localeCompare(f));
    return Object.fromEntries(u);
  });
}
function dv(n) {
  return {
    ...n,
    clips: n.clips.map((l) => ({ ...l, muted: l.muted ?? !1 })),
    audio_clips: n.audio_clips ?? [],
    captions: n.captions ?? [],
    captions_hidden: n.captions_hidden ?? !1
  };
}
function fv(n, l) {
  return n.title !== l.title ? !1 : ov(dv(n.document)) === ov(dv(l.document));
}
async function ZN(n, l, i, u) {
  if (!l) {
    const d = await n.create(i.title, i.document, u);
    return fv(i, d) ? d : n.create(i.title, i.document);
  }
  try {
    return await n.save(l, i.title, i.document);
  } catch (d) {
    if (!(d instanceof xu) || d.status !== Oy) throw d;
    const f = await n.project(l.id).catch(() => null);
    if (f && fv(i, f)) return f;
    throw d;
  }
}
async function IN(n, l, i, u) {
  const d = await l(`${n.draft.title} copy`, n.draft.document), f = i();
  if (f.epoch !== n.epoch) return d;
  const m = f.draft === n.draft, p = m ? { title: d.title, document: d.document } : {
    title: f.draft.title === n.draft.title ? d.title : f.draft.title,
    document: f.draft.document
  };
  return u(d, p, m), d;
}
async function JN(n, l, i, u, d) {
  function f() {
    const g = l();
    return g.request !== n.request || g.epoch !== n.epoch ? "superseded" : g.draft !== n.draft ? "changed" : null;
  }
  if (d) {
    await d();
    const g = f();
    if (g) return g;
  }
  const m = await i(), p = f();
  return p || (u(m), "opened");
}
function WN(n, l) {
  try {
    const i = sessionStorage.getItem(n);
    return i === null ? null : l(JSON.parse(i));
  } catch {
    return null;
  }
}
function PN(n, l) {
  try {
    l === null ? sessionStorage.removeItem(n) : sessionStorage.setItem(n, JSON.stringify(l));
  } catch {
  }
}
function hf(n, l, i) {
  const [u, d] = x.useState(() => WN(n, i) ?? l), f = x.useCallback(
    (m) => {
      PN(n, m), d(m);
    },
    [n]
  );
  return [u, f];
}
const mv = (n) => n === null || typeof n == "string";
function ej(n) {
  if (typeof n != "object" || n === null) return null;
  const { assetId: l, uploadId: i, handoff: u } = n;
  return typeof l != "string" || !mv(i) || !mv(u) ? null : { assetId: l, uploadId: i, handoff: u };
}
function tj(n) {
  return typeof n == "boolean" ? n : null;
}
function nj(n) {
  return typeof n == "string" ? n : null;
}
function aj(n, l) {
  const [i, u] = x.useState(null), [d, f] = hf(
    `ltx-editor-upload-active:${l}`,
    null,
    nj
  ), m = x.useRef(null), p = x.useCallback(
    async (_, b) => {
      const S = new AbortController();
      m.current = S, u({ name: _, percent: 0 }), f(_);
      try {
        const j = await b(S.signal);
        return await n.upload(j, (T) => u({ name: _, percent: T }), S.signal);
      } catch (j) {
        if (S.signal.aborted) return null;
        throw j;
      } finally {
        m.current = null, u(null), f(null);
      }
    },
    [n, f]
  ), g = x.useCallback(() => m.current?.abort(), []);
  return { progress: i, interrupted: i ? null : d, run: p, pause: g };
}
function lj(n) {
  const { api: l, scope: i, document: u, sources: d, maxSourceBytes: f, refresh: m, fail: p } = n, g = aj(l, i), { handoff: v, clear: _ } = DN(n.active), [b, S] = x.useState(null), [j, T] = hf(
    `ltx-editor-pending-asset:${i}`,
    null,
    ej
  ), C = x.useRef(null), $ = d.find((I) => I.id === j?.assetId);
  function G(I) {
    if (f !== void 0 && I.size > f)
      throw new Error("This source exceeds the server's upload limit.");
    return I;
  }
  async function V(I) {
    try {
      for (const O of Array.from(I)) {
        if (!await g.run(O.name, async () => G(O))) return;
        await m();
      }
    } catch (O) {
      p(O);
    }
  }
  async function K(I, O, Q) {
    S(null);
    try {
      const J = await g.run(I, O);
      if (!J) return;
      await m();
      const { assetId: ue, uploadId: R } = J;
      ue && T({ assetId: ue, uploadId: R, handoff: Q });
    } catch (J) {
      p(J);
    }
  }
  function M() {
    !v || f === void 0 || K(
      v.title,
      (I) => ON(v, f, I),
      v.raw
    );
  }
  function A(I) {
    K(I.name, async () => G(I), null);
  }
  function P() {
    v && _(v.raw);
  }
  function ee(I) {
    try {
      return n.applyNarration(yN(u, I, d)), S(xN(I)), !0;
    } catch (O) {
      return p(O), !1;
    }
  }
  function q(I, O) {
    if (O.status === "failed") {
      I.uploadId && l.abortUpload(I.uploadId).catch(() => {
      }), p(new Error(O.error ?? "Source preparation failed."));
      return;
    }
    if (!O.narration) {
      try {
        n.addVideo(O);
      } catch (J) {
        p(J);
      }
      return;
    }
    ee(O) && I.handoff && _(I.handoff);
  }
  x.useEffect(() => {
    !j || !$ || $.status === "processing" || C.current !== j && (C.current = j, T(null), q(j, $));
  }, [j, $]);
  const te = x.useCallback(
    (I) => T({ assetId: I, uploadId: null, handoff: null }),
    [T]
  ), se = typeof j?.handoff == "string" && $?.status === "processing";
  return {
    upload: g.progress,
    interrupted: g.interrupted,
    pauseUpload: g.pause,
    uploadFiles: V,
    handoff: v,
    importHandoff: M,
    dismissHandoff: P,
    importNarrationFile: A,
    addNarration: ee,
    isPreparingNarration: se,
    message: b,
    dismissMessage: () => S(null),
    /** Adds a source to the timeline as soon as it is ready. */
    placeWhenReady: te
  };
}
const sj = "ltx-editor-draft-v2", ij = "ltx-editor-draft-v1", hv = "ltx-editor-tab-v1", rj = 720 * 60 * 60 * 1e3;
function xd(n) {
  const [l = "", i = "0", ...u] = n.split(`
`);
  return { owner: l, savedAt: Number(i) || 0, recovery: Dy(u.join(`
`)) };
}
class uj {
  constructor(l, i, u, d, f = Date.now) {
    this.scope = l, this.local = i, this.session = u, this.newId = d, this.now = f, this.owner = d(), this.slot = u.getItem(`${hv}:${l}`);
  }
  owner;
  slot;
  inheritedOwner = null;
  load() {
    this.dropExpired();
    let l = null;
    if (this.slot && (l = this.local.getItem(this.recordKey(this.slot))), l) {
      const i = xd(l);
      return this.inheritedOwner = i.owner, i.recovery;
    }
    return this.adoptLatest();
  }
  write(l) {
    const i = this.ownSlot(), { project: u, draft: d, dirty: f, createKey: m } = l, p = QN(u, d, f, m);
    this.local.setItem(this.recordKey(i), `${this.owner}
${this.now()}
${p}`);
  }
  recordKey(l) {
    return `${sj}:${this.scope}:${l}`;
  }
  /** A duplicated tab copies the slot, so a foreign owner means: move away. */
  ownSlot() {
    const l = this.slot ?? this.claimSlot(), i = this.local.getItem(this.recordKey(l));
    if (!i) return l;
    const u = i.slice(0, i.indexOf(`
`));
    return u === this.owner || u === this.inheritedOwner ? l : this.claimSlot();
  }
  claimSlot() {
    const l = this.newId();
    return this.slot = l, this.session.setItem(`${hv}:${this.scope}`, l), l;
  }
  recordKeys() {
    const l = this.recordKey(""), i = [];
    for (let u = 0; u < this.local.length; u++) {
      const d = this.local.key(u);
      d?.startsWith(l) && i.push(d);
    }
    return i;
  }
  adoptLatest() {
    let l = null;
    for (const d of this.recordKeys()) {
      const { savedAt: f, recovery: m } = xd(this.local.getItem(d) ?? "");
      m && (!l || f > l.savedAt) && (l = { key: d, savedAt: f, recovery: m });
    }
    const i = `${ij}:${this.scope}`, u = l?.recovery ?? Dy(this.local.getItem(i));
    return u ? (this.write(u), this.local.removeItem(l?.key ?? i), u) : null;
  }
  dropExpired() {
    for (const l of this.recordKeys()) {
      const { savedAt: i } = xd(this.local.getItem(l) ?? "");
      this.now() - i > rj && this.local.removeItem(l);
    }
  }
}
function cj(n) {
  try {
    return new uj(n, localStorage, sessionStorage, gs);
  } catch {
    return null;
  }
}
function oj(n, l) {
  const i = x.useRef(null), u = x.useRef(null), d = x.useRef(!1);
  if (!d.current) {
    d.current = !0, i.current = cj(l);
    try {
      u.current = i.current?.load() ?? null;
    } catch {
      u.current = null;
    }
  }
  const f = u.current?.draft, [m, p] = x.useState({
    past: [],
    present: f ?? { title: "Untitled edit", document: Jg() },
    future: []
  }), [g, v] = x.useState(u.current?.project ?? null), [_, b] = x.useState(
    u.current?.dirty ? "unsaved" : "saved"
  ), [S, j] = x.useState(null), T = x.useRef(m.present);
  T.current = m.present;
  const C = x.useRef(u.current?.dirty ? null : m.present), $ = x.useRef(g);
  $.current = g;
  const G = x.useRef(null), V = x.useRef(u.current?.createKey ?? gs()), K = x.useRef(0), M = x.useRef(!0), A = x.useCallback(() => ({ epoch: K.current, draft: T.current }), []);
  x.useEffect(() => (M.current = !0, () => {
    M.current = !1;
  }), []);
  const P = x.useCallback(() => {
    const O = T.current;
    try {
      i.current?.write({
        project: $.current,
        draft: O,
        dirty: C.current !== O,
        createKey: V.current
      });
    } catch {
    }
  }, []);
  x.useEffect(P, [P, g, m.present, _]), x.useEffect(() => (window.addEventListener("pagehide", P), () => window.removeEventListener("pagehide", P)), [P]);
  const ee = x.useCallback(
    async function O() {
      if (G.current)
        return await G.current, O();
      const Q = T.current;
      if (C.current === Q && $.current) return $.current;
      const J = K.current;
      b("saving"), j(null);
      const ue = ZN(n, $.current, Q, V.current);
      G.current = ue;
      try {
        const R = await ue;
        return J === K.current && M.current && ($.current = R, v(R), C.current = Q, b(T.current === Q ? "saved" : "unsaved")), R;
      } catch (R) {
        throw J === K.current && M.current && (b(
          R instanceof xu && R.status === Oy ? "conflict" : "failed"
        ), j(R instanceof Error ? R.message : String(R))), R;
      } finally {
        G.current === ue && (G.current = null);
      }
    },
    [n]
  );
  x.useEffect(() => {
    if (C.current === m.present) {
      _ === "unsaved" && b("saved");
      return;
    }
    if (_ === "conflict" || _ === "failed") return;
    const O = setTimeout(() => {
      ee().catch(() => {
      });
    }, 900);
    return () => clearTimeout(O);
  }, [m.present, ee, _]);
  const q = x.useCallback((O) => {
    const Q = { ...T.current, document: O(T.current.document) };
    T.current = Q, p((J) => Pg(J, Q)), b(
      (J) => J === "conflict" || J === "saving" ? J : "unsaved"
    );
  }, []), te = x.useCallback((O) => {
    const Q = { ...T.current, title: O };
    T.current = Q, p((J) => Pg(J, Q)), b(
      (J) => J === "conflict" || J === "saving" ? J : "unsaved"
    );
  }, []), se = x.useCallback((O) => {
    K.current++;
    const Q = {
      title: O?.title ?? "Untitled edit",
      document: O?.document ?? Jg()
    };
    T.current = Q, C.current = Q, $.current = O, V.current = gs(), v(O), p({ past: [], present: Q, future: [] }), b("saved"), j(null);
  }, []);
  x.useEffect(() => {
    const O = u.current;
    if (!O?.project || O.dirty) return;
    const { id: Q, revision: J } = O.project, ue = K.current, R = T.current;
    n.project(Q).then((Y) => {
      const ie = K.current === ue && T.current === R;
      M.current && ie && Y.revision > J && se(Y);
    }).catch(() => {
    });
  }, [n, se]);
  const I = x.useCallback(async () => {
    G.current && await G.current.catch(() => {
    });
    const O = ++K.current;
    b("saving"), j(null);
    const Q = IN(
      { epoch: O, draft: T.current },
      n.create,
      () => ({ epoch: K.current, draft: T.current }),
      (J, ue, R) => {
        M.current && ($.current = J, v(J), T.current = ue, C.current = R ? ue : { title: J.title, document: J.document }, p((Y) => ({ ...Y, present: ue })), b(R ? "saved" : "unsaved"));
      }
    );
    G.current = Q;
    try {
      return await Q;
    } catch (J) {
      throw O === K.current && M.current && (b("failed"), j(J instanceof Error ? J.message : String(J))), J;
    } finally {
      G.current === Q && (G.current = null);
    }
  }, [n]);
  return {
    project: g,
    document: m.present.document,
    title: m.present.title,
    state: _,
    error: S,
    commit: q,
    rename: te,
    save: ee,
    open: se,
    copy: I,
    snapshot: A,
    canUndo: m.past.length > 0,
    canRedo: m.future.length > 0,
    undo: () => {
      p(dS), b((O) => O === "conflict" ? O : "unsaved");
    },
    redo: () => {
      p(fS), b((O) => O === "conflict" ? O : "unsaved");
    }
  };
}
function dj(n) {
  const i = n?.getRootNode()?.activeElement;
  i instanceof HTMLElement && n?.contains(i) && i.blur();
}
function fj(n) {
  return /* @__PURE__ */ r.jsx(mj, { ...n }, n.deploymentId ?? "unassigned");
}
function mj({
  deploymentId: n,
  viewSwitch: l,
  importRunId: i,
  onImportedRun: u,
  active: d = !0
}) {
  const f = x.useMemo(() => FN(n), [n]), m = n ?? "unassigned", p = oj(f, m), { document: g } = p, [v, _] = x.useState(0), [b, S] = x.useState(!1);
  x.useEffect(() => {
    d || S(!1);
  }, [d]);
  const [j, T] = x.useState(g.clips[0]?.id ?? null), [C, $] = x.useState("clip"), [G, V] = x.useState(null), [K, M] = x.useState(!1), [A, P] = hf(
    `ltx-editor-burn-captions:${m}`,
    !0,
    tj
  ), [ee, q] = x.useState(""), [te, se] = x.useState(null), I = x.useRef(null), O = x.useRef(0), [Q, J] = x.useState(null), ue = x.useRef(null), R = on(["editor-assets", m], f.assets, { refreshInterval: 3e3 }), Y = on(["editor-projects", m], f.projects, { refreshInterval: 1e4 }), ie = on(["editor-jobs", m], f.jobs, { refreshInterval: 2e3 }), ye = on(["editor-capabilities", m], f.capabilities, {
    refreshInterval: (B) => B?.captions.state === "installing" ? 3e3 : 15e3
  }), ne = R.data ?? [], N = g.clips.find((B) => B.id === j), L = g.audio_clips?.find((B) => B.id === j), ae = ne.find((B) => B.id === N?.asset_id), W = Dn(g), ce = JS({
    document: g,
    frame: v,
    selectedId: j,
    canUndo: p.canUndo,
    canRedo: p.canRedo,
    canSave: p.state !== "saving" && p.state !== "conflict",
    blocked: te !== null
  }), le = x.useCallback(
    (B) => V(B instanceof Error ? B.message : String(B)),
    []
  ), de = x.useCallback((B) => {
    S(!1), _(B);
  }, []), re = x.useCallback(
    (B) => {
      try {
        p.commit(B);
      } catch (fe) {
        le(fe);
      }
    },
    [p.commit, le]
  );
  x.useEffect(() => {
    _((B) => Math.max(0, Math.min(B, W - 1)));
  }, [W]), x.useEffect(() => {
    j && !g.clips.some((B) => B.id === j) && !g.audio_clips?.some((B) => B.id === j) && T(g.clips[0]?.id ?? g.audio_clips?.[0]?.id ?? null);
  }, [g.clips, g.audio_clips, j]);
  const be = x.useCallback(
    (B) => {
      const fe = nS(g, B);
      re(() => fe);
      const Je = fe.clips.at(-1);
      Je && T(Je.id), de(W);
    },
    [g, re, de, W]
  ), Ae = lj({
    api: f,
    scope: m,
    active: d,
    document: g,
    sources: ne,
    maxSourceBytes: ye.data?.limits.max_source_bytes,
    refresh: () => Promise.all([R.mutate(), ie.mutate()]),
    addVideo: be,
    applyNarration: (B) => {
      re(() => B), T(B.audio_clips?.at(-1)?.id ?? null), S(!1);
    },
    fail: le
  }), { upload: At } = Ae;
  x.useEffect(() => {
    const B = p.state !== "saved" || At !== null, fe = (Je) => {
      dj(I.current), B && (Je.preventDefault(), Je.returnValue = "");
    };
    return window.addEventListener("beforeunload", fe), () => window.removeEventListener("beforeunload", fe);
  }, [p.state, At]);
  const kn = x.useCallback(
    async (B) => {
      M(!0), V(null);
      try {
        const fe = await f.importRun(B);
        await R.mutate(), Ae.placeWhenReady(fe.id), J(null);
      } catch (fe) {
        le(fe), J(B);
      } finally {
        M(!1);
      }
    },
    [f, R.mutate, le, Ae.placeWhenReady]
  );
  function wl(B) {
    try {
      const fe = mS(g, B, v);
      re(() => fe), T(fe.audio_clips?.at(-1)?.id ?? null), S(!1);
    } catch (fe) {
      le(fe);
    }
  }
  x.useEffect(() => {
    !i || ue.current === i || (ue.current = i, kn(i).finally(() => u?.()));
  }, [i, kn, u]);
  async function Ot(B, fe = !1) {
    const Je = ++O.current;
    try {
      const et = await JN(
        { ...p.snapshot(), request: Je },
        () => ({ ...p.snapshot(), request: O.current }),
        async () => B === "new" ? null : f.project(B),
        p.open,
        fe ? p.save : void 0
      );
      if (et === "superseded") return;
      if (et === "changed") {
        se(B), le(
          new Error(
            "Your draft changed while opening the project. New edits were retained. Choose how to continue."
          )
        );
        return;
      }
      se(null), V(null), T(null), de(0);
    } catch (et) {
      Je === O.current && le(et);
    }
  }
  function Xn(B) {
    p.state !== "saved" ? (O.current++, se(B)) : Ot(B);
  }
  async function ya(B, fe) {
    M(!0), S(!1), V(null);
    try {
      const Je = await p.save(), et = { kind: B, burn_captions: A };
      if (B === "transcribe") {
        if (!N) throw new Error("Select an audio clip first.");
        et.clip_id = N.id, fe?.trim() && (et.language = fe.trim());
      }
      B === "preview" && (et.preview_start_frame = v, et.preview_frame_count = Math.min(
        Dn(Je.document) - v,
        Math.round(wt(Je.document.canvas.fps) * 5)
      )), await f.job(Je, et), await ie.mutate(), await Y.mutate();
    } catch (Je) {
      le(Je);
    } finally {
      M(!1);
    }
  }
  function Be() {
    if (ce.split)
      try {
        if (L) {
          re((fe) => pS(fe, L.id, v - L.start_frame));
          return;
        }
        const B = Ri(g, v);
        if (!N || B?.clip.id !== N.id)
          throw new Error("Move the playhead inside the selected clip.");
        re((fe) => aS(fe, N.id, B.local));
      } catch (B) {
        le(B);
      }
  }
  function Ie() {
    ce.save && p.save().then(() => Y.mutate()).catch(le);
  }
  function Ve() {
    ce.duplicate && (L ? re((B) => gS(B, L.id)) : N && re((B) => iS(B, N.id)));
  }
  function Xe() {
    if (!ce.remove || !N && !L) return;
    I.current?.getRootNode()?.activeElement?.getAttribute("data-editor-shortcuts") === "clip" && I.current?.querySelector("[data-editor-timeline]")?.focus({
      preventScroll: !0
    }), L ? re((fe) => vS(fe, L.id)) : N && re((fe) => ({ ...fe, clips: fe.clips.filter((Je) => Je.id !== N.id) }));
  }
  function Dt() {
    ce.togglePlayback && (!b && v >= W - 1 && _(0), S(!b));
  }
  const bt = {
    save: Ie,
    undo: p.undo,
    redo: p.redo,
    togglePlayback: Dt,
    stepBackward: () => de(Math.max(0, v - 1)),
    stepForward: () => de(Math.min(W - 1, v + 1)),
    jumpBackward: () => de(Math.max(0, v - 10)),
    jumpForward: () => de(Math.min(W - 1, v + 10)),
    first: () => de(0),
    last: () => de(Math.max(0, W - 1)),
    split: Be,
    duplicate: Ve,
    remove: Xe
  };
  function tt(B) {
    const fe = { ...g.canvas, ...B };
    if (!Number.isInteger(fe.width) || !Number.isInteger(fe.height) || fe.width < 2 || fe.height < 2 || fe.width % 2 || fe.height % 2 || fe.width * fe.height > 8294400) {
      le(new Error("Canvas needs even dimensions within 8,294,400 pixels."));
      return;
    }
    if (pe(fe.fps, ge(0)) <= 0 || pe(fe.fps, ge(60)) > 0) {
      le(new Error("FPS must be positive and no greater than 60."));
      return;
    }
    re((Je) => ({ ...Je, canvas: fe }));
  }
  const He = N ? Math.max(
    0,
    Math.min(
      N.frame_count - 1,
      v - g.clips.slice(
        0,
        g.clips.findIndex((B) => B.id === N.id)
      ).reduce((B, fe) => B + fe.frame_count, 0)
    )
  ) : 0, zn = (B) => {
    if (!N) return;
    const fe = g.clips.slice(
      0,
      g.clips.findIndex((Je) => Je.id === N.id)
    ).reduce((Je, et) => Je + et.frame_count, 0);
    de(fe + Math.max(0, Math.min(N.frame_count - 1, B)));
  }, Tn = bN(g, ne), Kn = !At && !!ye.data?.media.ready, Fn = !!g.captions?.length && (!N || !!L || C === "captions"), Nt = R.error ?? Y.error ?? ie.error ?? ye.error;
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      ref: I,
      className: yS,
      onKeyDown: (B) => {
        const fe = B.target;
        if (fe.closest(
          'input, textarea, select, a, summary, video, audio, [contenteditable]:not([contenteditable="false"]), [role="tab"]'
        ) || fe.isContentEditable || fe.closest("button") && fe.closest("button")?.getAttribute("data-editor-shortcuts") !== "clip")
          return;
        const et = fe.closest("[data-editor-shortcuts]")?.dataset.editorShortcuts, jt = IS(
          {
            key: B.key,
            code: B.code,
            ctrlKey: B.ctrlKey,
            metaKey: B.metaKey,
            shiftKey: B.shiftKey,
            altKey: B.altKey,
            repeat: B.repeat,
            isComposing: B.nativeEvent.isComposing,
            defaultPrevented: B.defaultPrevented,
            altGraph: B.getModifierState("AltGraph")
          },
          et === "surface" || et === "clip" ? et : null
        );
        jt && (B.preventDefault(), jt.execute && ce[jt.command] && bt[jt.command]());
      },
      children: [
        /* @__PURE__ */ r.jsxs("header", { className: xS, children: [
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsx("p", { className: ev, children: "Authoring surface · Video finishing" }),
            /* @__PURE__ */ r.jsx("h1", { className: bS, children: "Edit" })
          ] }),
          l
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: _S, children: [
          /* @__PURE__ */ r.jsxs("div", { className: st, children: [
            /* @__PURE__ */ r.jsx(
              "input",
              {
                className: MS,
                "aria-label": "Project title",
                value: p.title,
                maxLength: 200,
                onChange: (B) => p.rename(B.target.value)
              }
            ),
            /* @__PURE__ */ r.jsx("span", { className: xt, "aria-live": "polite", children: p.state === "saved" ? p.project ? `Saved · r${p.project.revision}` : "New project" : p.state === "saving" ? "Saving…" : p.state === "conflict" ? "Save conflict" : p.state === "failed" ? "Save failed" : "Unsaved changes" }),
            /* @__PURE__ */ r.jsx(me, { icon: "save", shortcut: "save", disabled: !ce.save, onClick: Ie, children: "Save" }),
            /* @__PURE__ */ r.jsx(
              me,
              {
                icon: "add",
                disabled: p.state === "saving",
                onClick: () => Xn("new"),
                children: "New"
              }
            ),
            /* @__PURE__ */ r.jsxs(
              "select",
              {
                className: rt,
                style: { width: 185 },
                "aria-label": "Open saved project",
                value: "",
                disabled: p.state === "saving",
                onChange: (B) => {
                  B.target.value && Xn(B.target.value);
                },
                children: [
                  /* @__PURE__ */ r.jsx("option", { value: "", children: "Open project…" }),
                  (Y.data ?? []).map((B) => /* @__PURE__ */ r.jsxs("option", { value: B.id, children: [
                    B.title,
                    " · r",
                    B.revision
                  ] }, B.id))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ r.jsx(YN, {}),
          /* @__PURE__ */ r.jsxs("div", { className: st, children: [
            /* @__PURE__ */ r.jsxs("label", { className: je, children: [
              /* @__PURE__ */ r.jsx(
                "input",
                {
                  type: "checkbox",
                  className: Wa,
                  checked: A,
                  onChange: (B) => P(B.target.checked)
                }
              ),
              " ",
              "Burn captions"
            ] }),
            /* @__PURE__ */ r.jsx(
              me,
              {
                icon: "preview",
                disabled: K || !W || !ye.data?.media.ready || p.state === "conflict",
                onClick: () => void ya("preview"),
                children: "Render preview"
              }
            ),
            /* @__PURE__ */ r.jsx(
              me,
              {
                icon: "movie",
                primary: !0,
                disabled: K || !W || !ye.data?.media.ready || p.state === "conflict",
                onClick: () => void ya("export"),
                children: "Export MP4"
              }
            )
          ] })
        ] }),
        (G || Nt) && /* @__PURE__ */ r.jsxs("div", { className: $n, role: "alert", children: [
          /* @__PURE__ */ r.jsxs("div", { className: st, children: [
            /* @__PURE__ */ r.jsx(mf, { name: "error" }),
            /* @__PURE__ */ r.jsx("span", { children: G ?? String(Nt) }),
            /* @__PURE__ */ r.jsx(me, { title: "Dismiss editor message", icon: "close", onClick: () => V(null) })
          ] }),
          Q && /* @__PURE__ */ r.jsx(me, { onClick: () => void kn(Q), children: "Retry generated clip import" }),
          Nt && /* @__PURE__ */ r.jsx(
            me,
            {
              onClick: () => {
                R.mutate(), Y.mutate(), ie.mutate(), ye.mutate();
              },
              children: "Retry connection"
            }
          )
        ] }),
        ye.data && !ye.data.media.ready && /* @__PURE__ */ r.jsxs("div", { className: $n, children: [
          "Media tools unavailable: ",
          ye.data.media.missing.join(", "),
          ". Editing drafts remains available. Install the required media tools on the host before importing or rendering."
        ] }),
        p.error && /* @__PURE__ */ r.jsxs("div", { className: $n, role: "alert", children: [
          /* @__PURE__ */ r.jsxs("span", { children: [
            p.error,
            " Your local draft is retained."
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: st, children: [
            p.state !== "conflict" && /* @__PURE__ */ r.jsx(
              me,
              {
                onClick: () => {
                  p.save().catch(le);
                },
                children: "Retry save"
              }
            ),
            /* @__PURE__ */ r.jsx(
              me,
              {
                onClick: () => {
                  p.copy().then(() => Y.mutate()).catch(le);
                },
                children: "Save as copy"
              }
            ),
            p.project && /* @__PURE__ */ r.jsx(me, { onClick: () => se(p.project?.id ?? null), children: "Reload server revision" })
          ] })
        ] }),
        te && /* @__PURE__ */ r.jsxs("div", { className: $n, children: [
          /* @__PURE__ */ r.jsx("p", { className: je, children: "Opening another revision replaces this local draft. Save it first, or explicitly discard it." }),
          /* @__PURE__ */ r.jsxs("div", { className: st, children: [
            /* @__PURE__ */ r.jsx(
              me,
              {
                primary: !0,
                disabled: p.state === "conflict",
                onClick: () => {
                  Ot(te, !0);
                },
                children: "Save and open"
              }
            ),
            /* @__PURE__ */ r.jsx(me, { onClick: () => void Ot(te), children: "Discard local changes and open" }),
            /* @__PURE__ */ r.jsx(
              me,
              {
                onClick: () => {
                  O.current++, se(null);
                },
                children: "Keep editing"
              }
            )
          ] })
        ] }),
        Ae.handoff && /* @__PURE__ */ r.jsx(
          kN,
          {
            handoff: Ae.handoff,
            preparing: Ae.isPreparingNarration,
            disabled: !Kn || te !== null,
            onImport: Ae.importHandoff,
            onDismiss: Ae.dismissHandoff
          }
        ),
        Ae.message && /* @__PURE__ */ r.jsx("output", { className: $n, children: /* @__PURE__ */ r.jsxs("div", { className: st, children: [
          /* @__PURE__ */ r.jsx("span", { children: Ae.message }),
          /* @__PURE__ */ r.jsx(me, { title: "Dismiss message", icon: "close", onClick: Ae.dismissMessage })
        ] }) }),
        Tn && /* @__PURE__ */ r.jsxs("output", { className: $n, children: [
          Tn,
          ". The export stops where the video ends."
        ] }),
        /* @__PURE__ */ r.jsxs("main", { className: AS, children: [
          /* @__PURE__ */ r.jsxs("aside", { className: `${Sy} ${St}`, "aria-label": "Source library", children: [
            /* @__PURE__ */ r.jsxs("div", { children: [
              /* @__PURE__ */ r.jsx("p", { className: ev, children: "Immutable sources" }),
              /* @__PURE__ */ r.jsx("h2", { className: $t, children: "Library" })
            ] }),
            /* @__PURE__ */ r.jsx(ut, { label: "Import video or audio", children: /* @__PURE__ */ r.jsx(
              "input",
              {
                className: rt,
                type: "file",
                accept: "video/mp4,video/quicktime,video/webm,audio/mpeg,audio/wav,audio/mp4,audio/flac,audio/ogg,.mp4,.mov,.webm,.mp3,.wav,.m4a,.flac,.ogg",
                multiple: !0,
                disabled: !Kn,
                onChange: (B) => {
                  B.target.files?.length && Ae.uploadFiles(B.target.files), B.target.value = "";
                }
              }
            ) }),
            /* @__PURE__ */ r.jsx(zN, { disabled: !Kn, onFile: Ae.importNarrationFile }),
            Ae.interrupted && /* @__PURE__ */ r.jsxs("output", { className: je, children: [
              "The upload of ",
              Ae.interrupted,
              " was interrupted. Import the same source again to continue it."
            ] }),
            At && /* @__PURE__ */ r.jsxs("div", { className: St, children: [
              /* @__PURE__ */ r.jsxs("span", { className: je, children: [
                At.name,
                " · ",
                Math.round(At.percent),
                "%"
              ] }),
              /* @__PURE__ */ r.jsx(
                "progress",
                {
                  className: Ey,
                  "aria-label": "Upload progress",
                  value: At.percent,
                  max: 100
                }
              ),
              /* @__PURE__ */ r.jsx(me, { onClick: () => Ae.pauseUpload(), children: "Pause upload" })
            ] }),
            /* @__PURE__ */ r.jsx("p", { className: je, children: "SDR MP4/MOV/WebM video or MP3/WAV/M4A/FLAC/Ogg audio. Choose the same file to resume or retry preparation. Completed files reuse the existing source." }),
            /* @__PURE__ */ r.jsx(ut, { label: "Completed generation run", children: /* @__PURE__ */ r.jsx(
              "input",
              {
                className: rt,
                placeholder: "Run ID",
                value: ee,
                onChange: (B) => q(B.target.value)
              }
            ) }),
            /* @__PURE__ */ r.jsx(
              me,
              {
                icon: "add_to_queue",
                disabled: K || !ee.trim() || !ye.data?.media.ready,
                onClick: () => void kn(ee.trim()),
                children: "Import generation"
              }
            ),
            !ne.length && /* @__PURE__ */ r.jsx("p", { className: je, children: "Sources appear after probing. Generation history and original files stay independent of your edit." }),
            ne.map((B) => /* @__PURE__ */ r.jsxs("div", { className: kS, children: [
              /* @__PURE__ */ r.jsx("span", { className: `${$t} ${Ny}`, title: B.name, children: B.name }),
              /* @__PURE__ */ r.jsx("span", { className: xt, children: B.status === "ready" ? `${B.kind === "audio" ? "Audio" : `${B.width}×${B.height}`} · ${jl(B.duration)} s` : B.status }),
              B.error && /* @__PURE__ */ r.jsx("p", { className: je, children: B.error }),
              B.kind !== "audio" && /* @__PURE__ */ r.jsx(
                me,
                {
                  icon: "add",
                  disabled: B.status !== "ready",
                  onClick: () => {
                    try {
                      be(B);
                    } catch (fe) {
                      le(fe);
                    }
                  },
                  children: "Add to timeline"
                }
              ),
              B.narration && /* @__PURE__ */ r.jsx(
                me,
                {
                  icon: "subtitles",
                  disabled: B.status !== "ready" || (g.audio_clips?.length ?? 0) >= 32,
                  onClick: () => Ae.addNarration(B),
                  children: "Add narration with captions"
                }
              ),
              B.has_audio && /* @__PURE__ */ r.jsx(
                me,
                {
                  icon: "audio_file",
                  disabled: B.status !== "ready" || !W || (g.audio_clips?.length ?? 0) >= 32,
                  onClick: () => wl(B),
                  children: "Add sound at playhead"
                }
              )
            ] }, B.id)),
            /* @__PURE__ */ r.jsxs("div", { className: `${St} ${yi}`, children: [
              /* @__PURE__ */ r.jsx("h3", { className: $t, children: "Canvas" }),
              /* @__PURE__ */ r.jsxs("div", { className: vs, children: [
                /* @__PURE__ */ r.jsx(
                  On,
                  {
                    label: "Width",
                    value: g.canvas.width,
                    min: 2,
                    max: 7680,
                    step: 2,
                    onCommit: (B) => tt({ width: Number(B) })
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  On,
                  {
                    label: "Height",
                    value: g.canvas.height,
                    min: 2,
                    max: 7680,
                    step: 2,
                    onCommit: (B) => tt({ height: Number(B) })
                  }
                )
              ] }),
              /* @__PURE__ */ r.jsx(
                On,
                {
                  label: "FPS (n/d)",
                  value: `${g.canvas.fps.n}/${g.canvas.fps.d}`,
                  onCommit: (B) => {
                    try {
                      tt({ fps: Yn(B) });
                    } catch (fe) {
                      le(fe);
                    }
                  }
                }
              ),
              /* @__PURE__ */ r.jsx("p", { className: je, children: "Changing FPS preserves clip frame counts and changes their output duration. Save validation checks source bounds." })
            ] })
          ] }),
          /* @__PURE__ */ r.jsx(
            GN,
            {
              document: g,
              assets: ne,
              frame: v,
              setFrame: _,
              playing: b,
              setPlaying: S,
              togglePlayback: Dt,
              first: bt.first,
              previous: bt.stepBackward,
              next: bt.stepForward,
              available: ce,
              mediaUrl: (B) => Ay(
                B.media_url || f.url(`/assets/${encodeURIComponent(B.id)}/media`),
                n
              )
            }
          ),
          /* @__PURE__ */ r.jsxs("aside", { className: `${OS} ${St}`, "aria-label": "Clip inspector", children: [
            !L && /* @__PURE__ */ r.jsx("div", { className: KS, role: "tablist", "aria-label": "Inspector section", children: ["clip", "finishing", "captions"].map((B) => /* @__PURE__ */ r.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": C === B,
                className: C === B ? _y : ku,
                onClick: () => $(B),
                children: B.charAt(0).toUpperCase() + B.slice(1)
              },
              B
            )) }),
            L ? /* @__PURE__ */ r.jsx(
              PS,
              {
                document: g,
                clip: L,
                asset: ne.find((B) => B.id === L.asset_id),
                frame: v,
                edit: re,
                seek: de,
                fail: le
              },
              L.id
            ) : N ? /* @__PURE__ */ r.jsxs("div", { role: "tabpanel", className: St, children: [
              /* @__PURE__ */ r.jsxs("span", { className: xt, children: [
                "Clip frame ",
                He,
                " / ",
                N.frame_count - 1
              ] }),
              C === "clip" && /* @__PURE__ */ r.jsx(
                nN,
                {
                  document: g,
                  clip: N,
                  asset: ae,
                  edit: re,
                  fail: le
                },
                N.id
              ),
              C === "finishing" && /* @__PURE__ */ r.jsx(
                lN,
                {
                  document: g,
                  clip: N,
                  localFrame: He,
                  edit: re,
                  seek: zn
                }
              ),
              C === "captions" && /* @__PURE__ */ r.jsx(
                tN,
                {
                  document: g,
                  clip: N,
                  asset: ae,
                  localFrame: He,
                  edit: re,
                  seek: zn,
                  status: ye.data?.captions,
                  install: () => {
                    M(!0), f.install().then(() => ye.mutate()).catch(le).finally(() => M(!1));
                  },
                  transcribe: (B) => void ya("transcribe", B),
                  busy: K,
                  fail: le
                }
              )
            ] }) : /* @__PURE__ */ r.jsx("div", { className: df, children: "Select a video or sound clip in the timeline to edit it." }),
            Fn && /* @__PURE__ */ r.jsx(SN, { document: g, edit: re, seek: de, fail: le })
          ] }),
          /* @__PURE__ */ r.jsx(
            KN,
            {
              document: g,
              assets: ne,
              selectedId: j,
              select: T,
              frame: v,
              seek: de,
              edit: re,
              split: Be,
              duplicate: Ve,
              remove: Xe,
              undo: p.undo,
              redo: p.redo,
              available: ce
            }
          )
        ] }),
        /* @__PURE__ */ r.jsx(
          sN,
          {
            jobs: ie.data ?? [],
            api: f,
            project: p.project,
            document: g,
            assets: ne,
            edit: re,
            refresh: () => {
              ie.mutate();
            },
            fail: le
          }
        )
      ]
    }
  );
}
class hj extends x.Component {
  state = { failed: !1 };
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch(l, i) {
    console.error("Editor workspace failed", l, i.componentStack);
  }
  render() {
    return this.state.failed ? /* @__PURE__ */ r.jsxs("div", { role: "alert", style: { padding: "var(--d-6, 24px)" }, children: [
      /* @__PURE__ */ r.jsx("p", { children: "The editor could not display this project. Saved projects and source videos are preserved." }),
      /* @__PURE__ */ r.jsx("button", { type: "button", onClick: () => this.setState({ failed: !1 }), children: "Reopen editor" })
    ] }) : this.props.children;
  }
}
function $d(n) {
  return n === "rtx50-ltx25-nvfp4" ? 1 : 4;
}
function pj(n) {
  const l = n.advanced?.guidance_scale ?? $d(n.runtime_profile);
  return n.runtime_profile !== "auto" && l > 1 + 1e-6;
}
const Li = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], gj = ["standard", "draft"], ky = 1536 * 896, Gd = "16:9", vj = 1216 * 512, pv = 64, uu = 256, gv = 2048, bd = 999, vv = 8, zy = { w: 4, h: 5 }, Mi = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } }
}, Uy = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9
}, Yd = {
  "16:9": { w: 16, h: 9 },
  "9:16": { w: 9, h: 16 },
  "1:1": { w: 1, h: 1 },
  "4:3": { w: 4, h: 3 },
  "3:4": { w: 3, h: 4 },
  "21:9": { w: 21, h: 9 }
}, yj = 0.01, yv = 1e-12;
function Vd(n) {
  if (!n) return null;
  const { width: l, height: i } = n;
  return Number.isFinite(l) && Number.isFinite(i) && l > 0 && i > 0 ? l / i : null;
}
function zu(n) {
  const l = Vd(n);
  if (l === null) return Gd;
  const i = (u) => Math.abs(Math.log(l / Uy[u]));
  return Li.reduce((u, d) => i(d) < i(u) ? d : u, Gd);
}
function xj(n) {
  return Yd[n];
}
function Ly(n) {
  return Uy[n];
}
function By(n, l) {
  return l === 0 ? n : By(l, n % l);
}
function pf({ w: n, h: l }) {
  const i = By(n, l) || 1;
  return { w: n / i, h: l / i };
}
function qy(n) {
  return Li.find((l) => Yd[l].w * n.h === Yd[l].h * n.w) ?? null;
}
function Ai(n, l) {
  return Number.isInteger(n) && Number.isInteger(l) && n >= 1 && l >= 1 ? n > bd || l > bd ? `Ratio terms go up to ${bd}.` : Math.max(n, l) / Math.min(n, l) > vv ? `Ratio can be at most ${vv}:1 either way.` : null : "Ratio needs whole numbers of at least 1.";
}
function Hy(n, l) {
  const i = qy(n);
  if (i) return Mi[i][l];
  const u = l === "draft" ? vj : ky, d = Math.log(n.w / n.h);
  let f = { width: uu, height: uu, err: Number.POSITIVE_INFINITY };
  for (let m = uu; m <= gv; m += pv)
    for (let p = uu; p <= gv; p += pv) {
      if (m * p > u) continue;
      const g = Math.abs(Math.log(m / p) - d), v = Math.abs(g - f.err) < yv && m * p > f.width * f.height;
      (g < f.err - yv || v) && (f = { width: m, height: p, err: g });
    }
  return { width: f.width, height: f.height };
}
function gf(n, l, i, u = zy) {
  if (n === "custom") return { aspect: n, tier: l, auto: !1, ...Hy(pf(u), l) };
  const d = n === "auto", f = d ? zu(i) : n;
  return { aspect: f, tier: l, auto: d, ...Mi[f][l] };
}
function bj(n, l) {
  const i = Vd(l), u = Vd(n);
  if (i === null || u === null) return { axis: null, percent: 0 };
  const d = i > u ? 1 - u / i : 1 - i / u;
  return d < yj ? { axis: null, percent: 0 } : { axis: i > u ? "sides" : "top-bottom", percent: Math.round(d * 100) };
}
const Xd = 256, xi = 2560, Kd = 1440, _j = ["1080p", "1440p"], Sj = { "1080p": 1080 }, Nj = 2e-3;
function Fd(n) {
  return Math.floor(n / 2 + 0.5) * 2;
}
function $y(n) {
  return Math.floor(n / 2) * 2;
}
function vf(n, l) {
  const i = Math.max(n, 1 / n), u = Fd(l * i) > xi ? $y(xi / i) : l, d = Math.min(xi, Fd(u * i));
  return n >= 1 ? { width: d, height: u } : { width: u, height: d };
}
function jj(n) {
  return Math.min(n.width, n.height) > Sj["1080p"] ? "1440p" : "1080p";
}
function bu(n, l) {
  if (!Number.isInteger(n) || !Number.isInteger(l)) return "Width and height must be whole numbers.";
  if (n % 2 !== 0) return "Width must be an even number.";
  if (l % 2 !== 0) return "Height must be an even number.";
  const [i, u] = n <= l ? ["Width", n] : ["Height", l];
  return u > Kd ? `Largest delivered size is ${Kd} on the short side (${i}).` : Math.min(n, l) < Xd ? `Smallest delivered side is ${Xd}.` : Math.max(n, l) > xi ? `Largest delivered side is ${xi}.` : null;
}
function Ej(n) {
  return n.upscale ? n.deliveredExact ? "exact" : n.upscaleTarget : "native";
}
function Tj(n, l) {
  return n.aspect === "custom" ? n.customRatio.w / n.customRatio.h : l.aspect && l.aspect !== "custom" ? Ly(l.aspect) : null;
}
function wj(n, l) {
  const i = n.width / n.height, u = l.width / l.height, d = i > u ? 1 - u / i : 1 - i / u;
  return d >= Nj ? { axis: i > u ? "sides" : "top-bottom", fraction: d } : null;
}
function Rj(n, l) {
  return Math.min(l.width, l.height) > Math.min(n.width, n.height);
}
function Gy(n) {
  return `${(Math.round(n * 1e3) / 10).toFixed(1)}%`;
}
function _d(n, l) {
  return l === "trim" ? n.axis : n.axis === "sides" ? "top-bottom" : "sides";
}
const yf = [
  { id: "shorts", label: "Shorts / Reels / TikTok", aspect: "9:16", size: { width: 1080, height: 1920 } },
  { id: "youtube", label: "YouTube 1080p", aspect: "16:9", size: { width: 1920, height: 1080 } }
];
function Cj(n) {
  return { aspect: n.aspect, tier: "standard", upscale: !0, upscaleTarget: "1080p", deliveredExact: !1 };
}
function Mj(n) {
  return n.tier === "standard" && n.upscale && !n.deliveredExact && n.upscaleTarget === "1080p" ? yf.find((i) => i.aspect === n.aspect)?.id ?? null : null;
}
function Yy(n, l) {
  const i = Math.min(l, Kd);
  return vf(n, Math.max(Xd, $y(i)));
}
function Aj(n, l, i, u) {
  const d = l === "auto" ? zu(u) : l === "custom" ? Oj(i) : l, f = d === null ? null : xj(d), m = { aspect: l };
  if (l === "custom" && n.aspect !== "custom" && f && (m.customRatio = f), n.deliveredExact && f) {
    const p = Yy(f.w / f.h, Math.min(n.exactWidth, n.exactHeight));
    m.exactWidth = p.width, m.exactHeight = p.height;
  }
  return m;
}
function Oj(n) {
  return n.aspect === "custom" ? null : n.aspect;
}
function xv(n, l) {
  const i = { aspect: "custom", customRatio: l };
  if (n.deliveredExact && Ai(l.w, l.h) === null) {
    const u = Yy(l.w / l.h, Math.min(n.exactWidth, n.exactHeight));
    i.exactWidth = u.width, i.exactHeight = u.height;
  }
  return i;
}
function bv(n, l) {
  const i = pf({ w: n, h: l }), u = qy(i), d = { upscale: !0, deliveredExact: !0, exactWidth: n, exactHeight: l };
  return u ? d.aspect = u : Ai(i.w, i.h) === null && Object.assign(d, { aspect: "custom", customRatio: i }), d;
}
function Dj(n, l) {
  return n === "native" ? { upscale: !1, deliveredExact: !1 } : n === "exact" ? { upscale: !0, deliveredExact: !0, exactWidth: l.width, exactHeight: l.height } : { upscale: !0, deliveredExact: !1, upscaleTarget: n };
}
const pa = 5, kj = 121, Pa = 24, _v = [3, 5, 10, 20, 30, 60], El = 1, fs = 300, Sv = { low: 1.7, high: 2.5 }, cu = { low: 0.15, high: 0.65 }, zj = { low: 1.17, high: 1.68 }, Nv = { low: 0.14, high: 0.2 }, Uj = { low: 3.6, high: 4.3 }, Lj = { low: 0.01, high: 0.03 }, Bj = 1.5, qj = 1.1, jv = { low: 0.25, high: 0.5 }, Hj = "2160p";
function xf(n) {
  const l = Number.isFinite(n) ? n : El;
  return Math.min(fs, Math.max(El, l));
}
const Ev = 60;
function Oi(n) {
  const l = Math.max(0, Math.round(n));
  return `${Math.floor(l / Ev)}:${String(l % Ev).padStart(2, "0")}`;
}
function $j(n, l) {
  return `${Oi(n)}–${Oi(l)}`;
}
function Gj(n) {
  const l = Math.max(1, Math.round(n * Pa));
  return 8 * Math.ceil((l - 1) / 8) + 1;
}
function Vy(n) {
  let l = 0;
  return n.map((i, u) => {
    const d = {
      index: u,
      startS: l,
      endS: l + i,
      seconds: i,
      frames: Gj(i),
      label: $j(l, l + i),
      startLabel: Oi(l),
      ariaLabel: `${Math.round(l)} to ${Math.round(l + i)} seconds`
    };
    return l += i, d;
  });
}
function el(n) {
  return Vy([...n].sort((l, i) => l.index - i.index).map((l) => l.duration_seconds));
}
function Xy(n) {
  return n.reduce((l, i) => l + i.frames, 0) / kj;
}
function Ky(n, l, i = 0) {
  const u = n >= l && i > 0 ? i : n * pa;
  return Oi(u);
}
function bf(n, l) {
  return Oi(n.slice(0, Math.max(0, l)).reduce((i, u) => i + u, 0));
}
function Bi(n) {
  return Number.isInteger(n) ? `${n} s` : `${n.toFixed(1)} s`;
}
const Fy = 4;
function Yj(n, l = Fy) {
  if (n.length <= l) return { visible: [...n], hidden: 0 };
  const i = n[0], u = n[n.length - 1];
  return { visible: i && u ? [i, u] : [], hidden: n.length - 2 };
}
function Vj(n, l) {
  const i = n.trim(), u = Number(i);
  if (i === "" || !Number.isFinite(u))
    return { value: l, note: `Enter whole seconds, ${El}–${fs}.` };
  const d = Math.round(u);
  return d < El ? { value: El, note: `Shortest length is ${El} s.` } : d > fs ? { value: fs, note: `Longest length is ${fs} s.` } : { value: d, note: null };
}
function qi(n) {
  const l = Math.round(xf(n)), i = Math.floor(l / pa), u = l - i * pa, d = [...Array.from({ length: i }, () => pa), ...u > 0 ? [u] : []], f = Vy(d);
  return {
    segmentCount: f.length,
    totalFrames: l * Pa,
    actualSeconds: l,
    ranges: f,
    weightedSegments: Xy(f)
  };
}
function Uu(n) {
  return !n || !(n.width > 0) || !(n.height > 0) ? 1 : n.width * n.height / ky;
}
function Qy(n) {
  return {
    low: cu.low + (Sv.low - cu.low) * n,
    high: cu.high + (Sv.high - cu.high) * n
  };
}
function Xj(n, l) {
  if (!n || !l) return 1;
  const i = Math.min(n.width, n.height);
  return i > 0 ? Math.min(l.width, l.height) / i : 1;
}
function Qd(n, l) {
  const i = n.outputFps ?? 2 * Pa, u = n.rife ? Math.max(0, i / Pa - 1) : 0, d = n.delivered ? Uu(n.delivered) : l, f = !!n.delivered && Xj(n.frame, n.delivered) < Bj, m = n.upscaleTarget === Hj ? qj : 1, p = f ? Lj : Uj, g = n.upscale ? f ? 1 : d * m : 0;
  return {
    low: Nv.low * u * d + p.low * g,
    high: Nv.high * u * d + p.high * g
  };
}
function Zy(n, l, i) {
  const u = i === "extend" ? Math.max(0, l - 1) : 0;
  return { low: n.low * jv.low * u, high: n.high * jv.high * u };
}
function Tv(n, l) {
  return { low: n.low + l.low, high: n.high + l.high };
}
function bi(n, l, i = { low: 0, high: 0 }) {
  const u = l > 0 ? i : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(n.low * l + u.low + 1e-9)),
    high: Math.max(0, Math.ceil(n.high * l + u.high - 1e-9))
  };
}
function Iy(n, l) {
  const i = Math.max(0, n), u = i > 0 ? Math.max(0, l.weightedSegments ?? i) : 0, d = Uu(l.frame), f = Qy(d), m = Qd(l, d), p = Tv(zj, Zy(f, i, l.joinMode));
  return {
    segments: bi(f, u, p),
    finishing: bi(m, u),
    total: bi(Tv(f, m), u, p)
  };
}
function Kj(n, l) {
  const i = Math.max(0, n);
  return bi(Zy(Qy(Uu(l)), i, "extend"), 1);
}
function Jy(n, l, i = {}) {
  const u = Math.max(0, n), d = u > 0 ? Math.max(0, i.weightedSegments ?? u) : 0, f = Uu(i.frame), m = { ...i, rife: i.rife ?? !1, upscale: i.upscale ?? !1 }, p = Qd({ ...m, [l]: !0 }, f), g = Qd({ ...m, [l]: !1 }, f);
  return bi({ low: p.low - g.low, high: p.high - g.high }, d);
}
const Fj = ["extend", "handoff"], Zd = "extend", _f = "handoff", Qj = ["temporal", "width"], Id = "temporal", Wy = "width", Zj = ["native", "sage_refine", "sage", "sol_refine"], Ij = "sol_refine", Py = "native", e0 = {
  x1t: { joinMode: Zd, extendContextTiling: Id },
  x1: { joinMode: Zd, extendContextTiling: Wy },
  handoff: { joinMode: _f, extendContextTiling: Id }
};
function Jj(n) {
  return n.joinMode === "handoff" ? "handoff" : n.extendContextTiling === e0.x1.extendContextTiling ? "x1" : "x1t";
}
const Wj = {
  x1t: {
    label: "Best (default)",
    gloss: "Invisible seams and steady colour. Carries camera momentum from range to range.",
    hint: "Needs the most VRAM while encoding; close other GPU apps first."
  },
  x1: {
    label: "Balanced (less VRAM)",
    gloss: "The same seamless join with a lower VRAM peak."
  },
  handoff: {
    label: "Fast (may drift)",
    gloss: "Each range restarts from the last frame of the one before. Brightness and colour may drift."
  }
}, pi = ["x1t", "x1", "handoff"];
function Pj(n) {
  const { joinMode: l, extendContextTiling: i } = e0[n];
  return { joinMode: l, extendContextTiling: i };
}
const t0 = 9, n0 = 97, Jd = 8, a0 = 73;
function l0(n, l = a0) {
  if (typeof n != "number" || !Number.isFinite(n)) return l;
  const i = Math.min(n0, Math.max(t0, n));
  return Math.round((i - 1) / Jd) * Jd + 1;
}
function s0(n, l) {
  if (n === "handoff") return "starting from the last frame of the previous range";
  const i = l / Pa;
  return `continuing from the last ~${i >= 1 ? String(Math.round(i)) : i.toFixed(1)} s of the previous range`;
}
function i0(n) {
  return n.joinMode === "extend" ? "cut" : n.seamMode;
}
const eE = 24, r0 = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, tE = 0.1, nE = Mi["16:9"].standard;
function aE(n, l) {
  const i = r0[l], u = n.width >= n.height, [d, f] = u ? [n.height, n.width] : [n.width, n.height];
  if (d >= i) return { width: n.width, height: n.height };
  const m = Fd(i * f / d);
  return u ? { width: m, height: i } : { width: i, height: m };
}
const lE = { w: 1, h: 1 };
function sE(n, l) {
  if (!n.upscale) return { width: l.width, height: l.height };
  if (n.deliveredExact && n.exactWidth !== void 0 && n.exactHeight !== void 0)
    return { width: n.exactWidth, height: n.exactHeight };
  const i = Tj({ aspect: n.aspect ?? "auto", customRatio: n.customRatio ?? lE }, l);
  return i === null ? aE(l, n.upscaleTarget) : vf(i, r0[n.upscaleTarget]);
}
function u0(n, l = nE) {
  const { width: i, height: u } = sE(n, l), d = n.rife ? n.outputFps : eE, f = { width: l.width, height: l.height };
  return {
    width: i,
    height: u,
    fps: d,
    label: `${i}x${u} @ ${d} fps`,
    render: f,
    upscaled: Rj(f, { width: i, height: u }),
    fit: wj(f, { width: i, height: u })
  };
}
function iE(n, l) {
  if (l <= 0) return 0;
  const i = n.width * n.height * n.fps * tE * l;
  return Math.round(i / 8 / 1e6 * 10) / 10;
}
const Di = "ltx25-i2v-official", Mn = {
  keyframeStrength: 1,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1
}, ft = {
  imageArtifactId: null,
  prompt: "",
  negativePrompt: "",
  durationSeconds: 10,
  aspect: "auto",
  customRatio: zy,
  tier: "standard",
  seed: 42,
  seedMode: "keep",
  overrides: [],
  rife: !0,
  outputFps: 48,
  upscale: !1,
  upscaleTarget: "1080p",
  deliveredExact: !1,
  exactWidth: 1920,
  exactHeight: 1080,
  fitMode: "trim",
  seamMode: "cut",
  joinMode: Zd,
  extendContextFrames: a0,
  extendContextTiling: Id,
  attentionBackend: Ij,
  refineCompile: !1,
  colorLock: !1,
  presetId: Di,
  knobs: Mn
}, Lu = 2 ** 31 - 1, rE = ["keep", "new"];
function c0(n) {
  return typeof n == "number" && Number.isInteger(n) && n >= 0 && n <= Lu;
}
function o0(n = Math.random) {
  const l = n(), i = Number.isFinite(l) ? Math.min(Math.max(l, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(i * (Lu + 1));
}
function Sd(n) {
  const l = n.trim();
  if (!/^\d+$/.test(l)) return null;
  const i = Number(l);
  return c0(i) ? i : null;
}
function uE(n, l = Math.random) {
  return n.seedMode === "new" ? o0(l) : c0(n.seed) ? n.seed : 0;
}
const wv = ["euler", "euler_ancestral"], cE = ["1080p", "1440p"], oE = ["trim", "pad"], dE = "2160p", fE = ["cut", "rife_bridge"], mE = [48, 60], hE = ["auto", ...Li, "custom"];
function d0(n, l, i, u = !1) {
  return typeof n == "number" && Number.isFinite(n) && n >= l && n <= i && (!u || Number.isInteger(n));
}
function Sn(n, l, i) {
  return l.includes(n) ? n : i;
}
function fa(n, l, i, u, d = !1) {
  return d0(n, l, i, d) ? n : u;
}
function pE(n, l) {
  const i = typeof n == "object" && n !== null ? n : {};
  return typeof i.w == "number" && typeof i.h == "number" && Ai(i.w, i.h) === null ? { w: i.w, h: i.h } : l;
}
function gE(n, l) {
  return n === dE ? "1440p" : Sn(n, cE, l);
}
function f0(n) {
  return Array.isArray(n) ? n.flatMap((l) => {
    const i = l;
    return typeof i == "object" && i !== null && d0(i.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof i.action == "string" ? [{ index: i.index, action: i.action }] : [];
  }) : [];
}
function m0(n) {
  const l = ft.knobs;
  return {
    keyframeStrength: fa(n.keyframeStrength, 0, 1, l.keyframeStrength),
    referenceStrength: fa(n.referenceStrength, 0, 1, l.referenceStrength),
    stillSpanFrames: fa(n.stillSpanFrames, 0, 16, l.stillSpanFrames, !0),
    sampler: Sn(n.sampler, wv, l.sampler),
    stage2Sampler: Sn(n.stage2Sampler, wv, l.stage2Sampler),
    eta: fa(n.eta, 0, 2, l.eta),
    sNoise: fa(n.sNoise, 0, 2, l.sNoise),
    keepResidentBlocks: fa(n.keepResidentBlocks, -1, 48, l.keepResidentBlocks, !0),
    keepResidentBlocksStage2: fa(n.keepResidentBlocksStage2, -1, 48, l.keepResidentBlocksStage2, !0)
  };
}
function Sf(n) {
  const l = ft, i = (m, p) => typeof m == "string" ? m : p, u = (m, p) => typeof m == "boolean" ? m : p, d = typeof n.exactWidth == "number" && typeof n.exactHeight == "number" && bu(n.exactWidth, n.exactHeight) === null, f = typeof n.knobs == "object" && n.knobs !== null ? n.knobs : {};
  return {
    imageArtifactId: typeof n.imageArtifactId == "string" ? n.imageArtifactId : null,
    prompt: i(n.prompt, l.prompt),
    negativePrompt: i(n.negativePrompt, l.negativePrompt),
    durationSeconds: fa(n.durationSeconds, El, fs, l.durationSeconds),
    aspect: Sn(n.aspect, hE, l.aspect),
    customRatio: pE(n.customRatio, l.customRatio),
    tier: Sn(n.tier, gj, l.tier),
    seed: fa(n.seed, 0, Lu, l.seed, !0),
    seedMode: Sn(n.seedMode, rE, l.seedMode),
    overrides: f0(n.overrides),
    rife: u(n.rife, l.rife),
    outputFps: Sn(n.outputFps, mE, l.outputFps),
    upscale: u(n.upscale, l.upscale),
    upscaleTarget: gE(n.upscaleTarget, l.upscaleTarget),
    deliveredExact: d && u(n.deliveredExact, l.deliveredExact),
    exactWidth: d ? n.exactWidth : l.exactWidth,
    exactHeight: d ? n.exactHeight : l.exactHeight,
    fitMode: Sn(n.fitMode, oE, l.fitMode),
    seamMode: Sn(n.seamMode, fE, l.seamMode),
    joinMode: Sn(n.joinMode, Fj, l.joinMode),
    extendContextFrames: l0(n.extendContextFrames, l.extendContextFrames),
    extendContextTiling: Sn(n.extendContextTiling, Qj, l.extendContextTiling),
    attentionBackend: Sn(n.attentionBackend, Zj, Py),
    refineCompile: u(n.refineCompile, l.refineCompile),
    colorLock: u(n.colorLock, l.colorLock),
    presetId: i(n.presetId, l.presetId),
    knobs: m0(f)
  };
}
function Sl(n, l, i, u, d = !1) {
  if (typeof n != "number" || !Number.isFinite(n)) return u;
  const f = Math.min(i, Math.max(l, n));
  return d ? Math.round(f) : f;
}
function vE(n) {
  const l = m0(n);
  return {
    ...l,
    keyframeStrength: Sl(n.keyframeStrength, 0, 1, l.keyframeStrength),
    referenceStrength: Sl(n.referenceStrength, 0, 1, l.referenceStrength),
    stillSpanFrames: Sl(n.stillSpanFrames, 0, 16, l.stillSpanFrames, !0),
    eta: Sl(n.eta, 0, 2, l.eta),
    sNoise: Sl(n.sNoise, 0, 2, l.sNoise),
    keepResidentBlocks: Sl(n.keepResidentBlocks, -1, 48, l.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Sl(n.keepResidentBlocksStage2, -1, 48, l.keepResidentBlocksStage2, !0)
  };
}
function yE(n, l, i) {
  const u = /* @__PURE__ */ new Map();
  for (const d of n) {
    const f = d.action.trim();
    d.index >= 0 && d.index < l && f && u.set(d.index, f);
  }
  return u.size === 0 ? [] : Array.from({ length: l }, (d, f) => ({
    prompt: u.get(f) ?? "",
    duration_seconds: i !== void 0 && f === l - 1 ? Math.min(pa, Math.max(1, i - pa * (l - 1))) : pa
  }));
}
const h0 = "rtx50-ltx25-nvfp4";
function xs(n) {
  return typeof n == "string" && n.includes("ltx25");
}
function xE(n, l) {
  return n.upscale ? { output_width: l.width, output_height: l.height, fit_mode: n.fitMode } : {};
}
function bE(n, l) {
  const i = vE(n.knobs);
  return {
    keyframe_strength: i.keyframeStrength,
    reference_strength: i.referenceStrength,
    still_span_frames: i.stillSpanFrames,
    sampler: i.sampler,
    stage2_sampler: i.stage2Sampler,
    eta: i.eta,
    s_noise: i.sNoise,
    keep_resident_blocks: i.keepResidentBlocks,
    keep_resident_blocks_stage2: i.keepResidentBlocksStage2,
    output_fps: l.fps,
    upscale_engine: l.upscaled ? "realesrgan" : "off",
    upscale_target: n.deliveredExact ? jj(l) : n.upscaleTarget,
    ...xE(n, l),
    seam_mode: i0(n),
    join_mode: n.joinMode,
    extend_context_frames: l0(n.extendContextFrames),
    ...n.joinMode === "extend" ? { extend_context_tiling: n.extendContextTiling } : {},
    attention_backend: n.attentionBackend,
    refine_compile: n.refineCompile,
    color_lock: n.colorLock
  };
}
function _E(n) {
  return n.upscaleTarget === "2160p" ? { ...n, upscaleTarget: "1440p" } : n;
}
function SE(n, l) {
  const i = _E(n), u = gf(i.aspect, i.tier, l, i.customRatio), { width: d, height: f } = u, m = u0(i, u), { segmentCount: p, actualSeconds: g } = qi(i.durationSeconds), v = yE(f0(i.overrides), p, g), _ = {
    prompt: i.prompt,
    duration_seconds: xf(i.durationSeconds),
    runtime_profile: h0,
    quality_preset: "high",
    width: d,
    height: f,
    seed: Number.isInteger(i.seed) && i.seed >= 0 ? i.seed : 0,
    advanced: bE(i, m)
  };
  return v.length > 0 && (_.scenes = v), i.imageArtifactId && (_.input_image_artifact_id = i.imageArtifactId), _;
}
const Nf = "nexus.ltx23.studio.source";
function Vt() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function Wd(n, l) {
  return l === null ? n : `${n}@${l}`;
}
function hs(n, l, i = Vt()) {
  try {
    return i?.getItem(Wd(n, l)) ?? null;
  } catch {
    return null;
  }
}
function dn(n, l, i, u = Vt()) {
  if (!u)
    return !1;
  try {
    return i === null ? u.removeItem(Wd(n, l)) : u.setItem(Wd(n, l), i), !0;
  } catch {
    return !1;
  }
}
const NE = "#claimed";
function jf(n, l, i = Vt()) {
  const u = hs(n, l, i), d = `${n}${NE}`;
  if (hs(d, null, i) !== null)
    return u;
  if (l === null)
    return u === null && dn(d, null, "standalone", i), u;
  if (u !== null)
    return dn(d, null, l, i), u;
  const f = hs(n, null, i);
  return f !== null && dn(n, l, f, i) && dn(d, null, l, i), f;
}
const Pd = "ltx25.studio.v1";
function jE(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function EE(n = Vt(), l = null) {
  try {
    const i = jf(Pd, l, n);
    if (!i) return ft;
    const u = JSON.parse(i);
    return jE(u) ? Sf(u) : ft;
  } catch {
    return ft;
  }
}
function p0(n, l = Vt(), i = null) {
  const u = JSON.stringify(n);
  return dn(Pd, i, u, l) ? !0 : (dn(Nf, null, null, l), dn(Pd, i, u, l));
}
const TE = {
  presetId: Di,
  negativePrompt: ft.negativePrompt,
  seamMode: ft.seamMode,
  colorLock: ft.colorLock,
  extendContextFrames: ft.extendContextFrames,
  joinMode: ft.joinMode,
  extendContextTiling: ft.extendContextTiling,
  attentionBackend: ft.attentionBackend,
  refineCompile: ft.refineCompile,
  knobs: Mn
};
function wE(n) {
  const l = Object.keys(Mn);
  return n.presetId === Di && n.seamMode === ft.seamMode && n.colorLock === ft.colorLock && n.extendContextFrames === ft.extendContextFrames && n.extendContextTiling === ft.extendContextTiling && n.joinMode === ft.joinMode && n.attentionBackend === ft.attentionBackend && n.refineCompile === ft.refineCompile && l.every((i) => n.knobs[i] === Mn[i]);
}
const RE = ["standard", "draft"];
function CE(n) {
  const l = pf({ w: n.width, h: n.height });
  for (const i of RE) {
    const u = Hy(l, i);
    if (u.width === n.width && u.height === n.height) return { aspect: "custom", tier: i, customRatio: l };
  }
  return null;
}
function ME(n) {
  for (const f of Li)
    for (const m of ["standard", "draft"]) {
      const p = Mi[f][m];
      if (p.width === n.width && p.height === n.height) return { aspect: f, tier: m };
    }
  const l = CE(n);
  if (l) return l;
  const i = zu(n), u = n.width * n.height, d = (f) => {
    const m = Mi[i][f];
    return Math.abs(m.width * m.height - u);
  };
  return { aspect: i, tier: d("draft") < d("standard") ? "draft" : "standard" };
}
function AE(n) {
  return (n.scenes ?? []).flatMap((l, i) => {
    const u = typeof l?.prompt == "string" ? l.prompt.trim() : "";
    return u ? [{ index: i, action: u }] : [];
  });
}
function OE(n, l) {
  const { width: i, height: u } = n;
  return typeof i != "number" || typeof u != "number" || !(i > 0) || !(u > 0) ? { aspect: l.aspect, tier: l.tier } : ME({ width: i, height: u });
}
function DE(n, l) {
  if (n.aspect === "custom") {
    const { w: i, h: u } = n.customRatio ?? l.customRatio;
    return i / u;
  }
  return Ly(n.aspect === "auto" ? Gd : n.aspect);
}
function kE(n, l, i) {
  const u = n.fit_mode === "pad" || n.fit_mode === "trim" ? n.fit_mode : i.fitMode, d = n.output_width, f = n.output_height;
  if (typeof d != "number" || typeof f != "number" || bu(d, f) !== null)
    return { upscale: n.upscale_engine === "realesrgan", deliveredExact: !1, fitMode: u };
  const m = DE(l, i), p = _j.find((g) => {
    const v = vf(m, g === "1440p" ? 1440 : 1080);
    return v.width === d && v.height === f;
  });
  return p ? { upscale: !0, upscaleTarget: p, deliveredExact: !1, fitMode: u } : { upscale: !0, deliveredExact: !0, exactWidth: d, exactHeight: f, fitMode: u };
}
function zE(n, l) {
  const i = n.advanced ?? {}, u = typeof i.output_fps == "number" ? i.output_fps : Pa, d = u > Pa, f = OE(n, l);
  return Sf({
    ...l,
    imageArtifactId: n.input_image_artifact_id ?? null,
    prompt: n.prompt,
    durationSeconds: xf(n.duration_seconds),
    ...f,
    seed: n.seed ?? l.seed,
    seedMode: "keep",
    overrides: AE(n),
    rife: d,
    outputFps: d ? u : l.outputFps,
    upscaleTarget: i.upscale_target ?? l.upscaleTarget,
    ...kE(i, f, l),
    seamMode: i.seam_mode ?? l.seamMode,
    joinMode: i.join_mode ?? _f,
    extendContextFrames: i.extend_context_frames ?? l.extendContextFrames,
    extendContextTiling: i.extend_context_tiling ?? (i.join_mode === "extend" ? Wy : l.extendContextTiling),
    attentionBackend: i.attention_backend ?? Py,
    refineCompile: i.refine_compile ?? !1,
    colorLock: i.color_lock ?? l.colorLock,
    knobs: {
      keyframeStrength: i.keyframe_strength,
      referenceStrength: i.reference_strength,
      stillSpanFrames: i.still_span_frames,
      sampler: i.sampler,
      stage2Sampler: i.stage2_sampler,
      eta: i.eta,
      sNoise: i.s_noise,
      keepResidentBlocks: i.keep_resident_blocks,
      keepResidentBlocksStage2: i.keep_resident_blocks_stage2
    }
  });
}
var g0 = "_18tn8m30", UE = "_18tn8m31", LE = "_18tn8m32", BE = "_18tn8m33", qE = "_18tn8m34", HE = "_18tn8m35", $E = "_18tn8m36", GE = "_18tn8m37", YE = "_18tn8m38", Hi = "_18tn8m39", Kt = "_18tn8m3a", Yt = "_18tn8m3b", Mt = "_18tn8m3c", Qa = "_18tn8m3d", VE = "_18tn8m3e", XE = "_18tn8m3f", KE = "_18tn8m3g _18tn8m3f", v0 = "_18tn8m3h _18tn8m3f", Ye = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, FE = "_18tn8m3p", QE = "_18tn8m3q", ki = "_18tn8m3r", tl = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, ZE = "_18tn8m3y", IE = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, y0 = "_18tn8m312", bs = "_18tn8m313", JE = "mdhfsr0", WE = "mdhfsr1", PE = "mdhfsr2", e2 = "mdhfsr3", Rv = "mdhfsr7", t2 = "mdhfsr8", n2 = "mdhfsr9", a2 = "mdhfsra", l2 = "mdhfsrb", s2 = "mdhfsrc", i2 = "mdhfsrd", r2 = "mdhfsre", u2 = "mdhfsrf", c2 = "mdhfsrg";
function Ka({
  label: n,
  hint: l,
  value: i,
  min: u,
  max: d,
  step: f,
  profileValue: m,
  format: p = (v) => String(v),
  onChange: g
}) {
  const v = x.useId(), _ = x.useId(), b = i !== m, S = `${(i - u) / (d - u) * 100}%`;
  return /* @__PURE__ */ r.jsxs("div", { className: n2, children: [
    /* @__PURE__ */ r.jsxs("div", { className: a2, children: [
      /* @__PURE__ */ r.jsx("label", { className: Kt, htmlFor: v, children: n }),
      /* @__PURE__ */ r.jsx("output", { htmlFor: v, className: `${Mt} ${b ? s2 : l2}`, children: p(i) })
    ] }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        id: v,
        className: u2,
        style: { "--fill": S },
        type: "range",
        min: u,
        max: d,
        step: f,
        value: i,
        "aria-valuetext": p(i),
        "aria-describedby": _,
        onChange: (j) => g(Number(j.target.value))
      }
    ),
    /* @__PURE__ */ r.jsx("span", { className: r2, id: _, children: l }),
    /* @__PURE__ */ r.jsxs("span", { className: `${Mt} ${i2}`, children: [
      "recommended ",
      p(m)
    ] })
  ] });
}
var o2 = "_1qvk5k60", d2 = "_1qvk5k61", f2 = "_1qvk5k62", m2 = "_1qvk5k63", h2 = "_1qvk5k64", p2 = "_1qvk5k65", g2 = "_1qvk5k66", v2 = "_1qvk5k67", y2 = "_1qvk5k68", x2 = "_1qvk5k69", b2 = { ready: "_1qvk5k6a", pending: "_1qvk5k6b", running: "_1qvk5k6c", done: "_1qvk5k6d" }, _2 = "_1qvk5k6e", S2 = { ready: "_1qvk5k6f", pending: "_1qvk5k6g", running: "_1qvk5k6h", done: "_1qvk5k6i" };
function Le({ name: n }) {
  return /* @__PURE__ */ r.jsx("span", { className: `material-symbols-outlined ${UE}`, "aria-hidden": "true", children: n });
}
function $i({ index: n, title: l, aside: i, children: u }) {
  const d = x.useId();
  return /* @__PURE__ */ r.jsxs("section", { className: HE, "aria-labelledby": d, children: [
    /* @__PURE__ */ r.jsxs("header", { className: $E, children: [
      /* @__PURE__ */ r.jsxs("h2", { className: GE, id: d, children: [
        /* @__PURE__ */ r.jsx("span", { className: YE, "aria-hidden": "true", children: n }),
        l
      ] }),
      i
    ] }),
    u
  ] });
}
function Nn({
  label: n,
  options: l,
  value: i,
  onChange: u,
  disabled: d = !1
}) {
  const f = (p, g, v) => {
    const _ = (p + g + l.length) % l.length, b = l[_];
    b !== void 0 && (u(b.value), v?.children[_]?.focus());
  }, m = Math.max(
    0,
    l.findIndex((p) => p.value === i)
  );
  return /* @__PURE__ */ r.jsx("div", { className: FE, role: "radiogroup", "aria-label": n, "aria-disabled": d, children: l.map((p, g) => /* @__PURE__ */ r.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": p.value === i,
      tabIndex: g === m ? 0 : -1,
      className: QE,
      disabled: d,
      onClick: () => u(p.value),
      onKeyDown: (v) => {
        v.key === "ArrowRight" || v.key === "ArrowDown" ? (v.preventDefault(), f(g, 1, v.currentTarget.parentElement)) : (v.key === "ArrowLeft" || v.key === "ArrowUp") && (v.preventDefault(), f(g, -1, v.currentTarget.parentElement));
      },
      children: p.label
    },
    String(p.value)
  )) });
}
function ef({ label: n, description: l, checked: i, onChange: u }) {
  const d = x.useId();
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": i,
      "aria-describedby": l ? d : void 0,
      className: o2,
      onClick: () => u(!i),
      children: [
        /* @__PURE__ */ r.jsx("span", { className: d2, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("span", { className: f2 }) }),
        /* @__PURE__ */ r.jsxs("span", { className: m2, children: [
          /* @__PURE__ */ r.jsx("span", { className: h2, children: n }),
          l ? /* @__PURE__ */ r.jsx("span", { className: p2, id: d, children: l }) : null
        ] })
      ]
    }
  );
}
const N2 = { warn: "warning", error: "error", info: "info" };
function Vn({ tone: n, icon: l, children: i }) {
  return /* @__PURE__ */ r.jsxs("div", { className: `${ZE} ${IE[n]}`, role: n === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ r.jsx(Le, { name: l ?? N2[n] }),
    /* @__PURE__ */ r.jsx("div", { children: i })
  ] });
}
function x0({ ranges: n, states: l }) {
  const i = n.length <= Fy;
  return /* @__PURE__ */ r.jsx("ol", { className: g2, "aria-hidden": i ? void 0 : !0, "aria-label": "Timeline", children: n.map((u, d) => {
    const f = l?.[d] ?? "ready";
    return /* @__PURE__ */ r.jsxs("li", { className: `${v2} ${i ? y2 : ""}`, style: { flexGrow: u.seconds }, "data-state": f, children: [
      /* @__PURE__ */ r.jsx("span", { className: `${x2} ${b2[f]}` }),
      i ? /* @__PURE__ */ r.jsx("span", { className: `${_2} ${S2[f]}`, "aria-label": u.ariaLabel, children: u.label }) : null
    ] }, u.index);
  }) });
}
const Cv = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], j2 = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], E2 = [
  { value: "native", label: "Native (BF16)" },
  { value: "sage_refine", label: "Sage · refine only" },
  { value: "sage", label: "Sage · full" },
  { value: "sol_refine", label: "Sol · refine only (default)" }
], ou = (n) => n.toFixed(2), Mv = (n) => n < 0 ? "all" : String(n);
function T2({ value: n, onChange: l }) {
  const i = x.useId(), [u, d] = x.useState(!1), f = wE(n), m = n.joinMode === "extend", p = (g, v) => l({ knobs: { ...n.knobs, [g]: v } });
  return /* @__PURE__ */ r.jsxs("section", { className: JE, "aria-labelledby": `${i}-h`, children: [
    /* @__PURE__ */ r.jsx("h2", { className: y0, id: `${i}-h`, children: /* @__PURE__ */ r.jsxs("button", { type: "button", className: WE, "aria-expanded": u, "aria-controls": i, onClick: () => d((g) => !g), children: [
      /* @__PURE__ */ r.jsx("span", { className: PE, children: "Advanced" }),
      /* @__PURE__ */ r.jsxs("span", { className: ki, title: `Preset ${Di}`, children: [
        /* @__PURE__ */ r.jsx("span", { className: tl[f ? "ok" : "idle"], "aria-hidden": "true" }),
        f ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ r.jsx(Le, { name: u ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ r.jsxs("div", { id: i, className: e2, hidden: !u, children: [
      /* @__PURE__ */ r.jsxs("p", { className: Yt, children: [
        "The recommended recipe (preset ",
        /* @__PURE__ */ r.jsx("span", { className: Mt, children: Di }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Rv, children: [
        /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
          /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Range seam" }),
          /* @__PURE__ */ r.jsx(
            Nn,
            {
              label: "Range seam",
              options: j2,
              value: i0(n),
              disabled: m,
              onChange: (g) => l({ seamMode: g })
            }
          ),
          m ? /* @__PURE__ */ r.jsx("p", { className: Yt, children: "Best and Balanced joins always cut: the next range already continues the motion. RIFE bridge applies to Fast joins." }) : null
        ] }),
        /* @__PURE__ */ r.jsx(
          ef,
          {
            label: "Color lock",
            description: "Match each range's color to the first frame.",
            checked: n.colorLock,
            onChange: (g) => l({ colorLock: g })
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
        /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Attention" }),
        /* @__PURE__ */ r.jsx(Nn, { label: "Attention", options: E2, value: n.attentionBackend, onChange: (g) => l({ attentionBackend: g }) }),
        /* @__PURE__ */ r.jsx("p", { className: Yt, children: "Sage refine and Sol apply only during refinement. Sol uses experimental sparse video attention; compare detail and motion. Unsupported attention falls back to Native." })
      ] }),
      /* @__PURE__ */ r.jsx(
        ef,
        {
          label: "Compile refinement",
          description: "Compile repeated refinement operations. The first compile can be slow; unavailable compilers use eager execution.",
          checked: n.refineCompile,
          onChange: (g) => l({ refineCompile: g })
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: Rv, children: [
        /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
          /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Stage 1 sampler" }),
          /* @__PURE__ */ r.jsx(Nn, { label: "Stage 1 sampler", options: Cv, value: n.knobs.sampler, onChange: (g) => p("sampler", g) })
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
          /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Stage 2 sampler" }),
          /* @__PURE__ */ r.jsx(Nn, { label: "Stage 2 sampler", options: Cv, value: n.knobs.stage2Sampler, onChange: (g) => p("stage2Sampler", g) })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: t2, children: [
        m ? /* @__PURE__ */ r.jsx(Ka, { label: "Context frames", hint: "Frames of the previous range each join continues from. More context = steadier look, slower.", value: n.extendContextFrames, min: t0, max: n0, step: Jd, profileValue: ft.extendContextFrames, onChange: (g) => l({ extendContextFrames: g }) }) : null,
        /* @__PURE__ */ r.jsx(Ka, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: n.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: Mn.keyframeStrength, format: ou, onChange: (g) => p("keyframeStrength", g) }),
        /* @__PURE__ */ r.jsx(Ka, { label: "Reference strength", hint: "Extra pull toward the seed image across the video. Higher = steadier look, less motion.", value: n.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: Mn.referenceStrength, format: ou, onChange: (g) => p("referenceStrength", g) }),
        /* @__PURE__ */ r.jsx(Ka, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: n.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: Mn.stillSpanFrames, onChange: (g) => p("stillSpanFrames", g) }),
        /* @__PURE__ */ r.jsx(Ka, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: n.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: Mn.eta, format: ou, onChange: (g) => p("eta", g) }),
        /* @__PURE__ */ r.jsx(Ka, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: n.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: Mn.sNoise, format: ou, onChange: (g) => p("sNoise", g) }),
        /* @__PURE__ */ r.jsx(Ka, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: n.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: Mn.keepResidentBlocks, format: Mv, onChange: (g) => p("keepResidentBlocks", g) }),
        /* @__PURE__ */ r.jsx(Ka, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: n.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: Mn.keepResidentBlocksStage2, format: Mv, onChange: (g) => p("keepResidentBlocksStage2", g) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: c2, children: [
        /* @__PURE__ */ r.jsx("p", { className: Yt, children: "Reset restores every setting in this panel, and the Best recipe. Seed lives under Length and seed." }),
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, "aria-disabled": f, onClick: f ? void 0 : () => l(TE), children: [
          /* @__PURE__ */ r.jsx(Le, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const Av = 5, b0 = 6e4, w2 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function An(n) {
  const l = Math.max(1, Math.round(n));
  if (l < 60) return `${l} min`;
  const i = Math.round(l / Av) * Av, u = Math.floor(i / 60), d = i % 60;
  return d === 0 ? `${u} h` : `${u} h ${d} min`;
}
function ps(n) {
  return (n.low + n.high) / 2;
}
function tf(n, l) {
  return n.getFullYear() === l.getFullYear() && n.getMonth() === l.getMonth() && n.getDate() === l.getDate();
}
function Bu(n, l) {
  const i = new Date(n), u = new Date(n + Math.max(0, l) * b0), d = `${String(u.getHours()).padStart(2, "0")}:${String(u.getMinutes()).padStart(2, "0")}`;
  if (tf(i, u)) return d;
  const f = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 1);
  return tf(f, u) ? `tomorrow ${d}` : `${w2[u.getDay()]} ${d}`;
}
function _0(n, l) {
  const i = l && l.high > 0 ? ` incl. ≈ ${An(ps(l))} finishing` : "";
  return `≈ ${An(ps(n))}${i}`;
}
function S0(n, l, i) {
  return `${_0(n, i)} · done ≈ ${Bu(l, ps(n))}`;
}
function N0(n, l) {
  const i = n / b0;
  return `~${An(i)} left · done ≈ ${Bu(l, i)}`;
}
function Ef(n) {
  return n.high <= 0 ? "+0 min" : n.low <= 0 ? `+≤${An(n.high)}` : n.low === n.high ? `+${An(n.high)}` : n.high < 60 ? `+${n.low}–${n.high} min` : `+${An(n.low)}–${An(n.high)}`;
}
const R2 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function C2(n, l) {
  const i = Date.parse(n);
  if (!Number.isFinite(i)) return "";
  const u = Bu(i, 0), d = new Date(i);
  return tf(d, new Date(l)) ? u : `${R2[d.getMonth()]} ${d.getDate()} ${u}`;
}
var M2 = "var(--ts352b0)", A2 = "ts352b1", Nd = "ts352b3", j0 = "ts352b4", O2 = "ts352b5", Ov = "ts352b6", Dv = "ts352b7", D2 = "ts352b8", k2 = "ts352b9", z2 = "ts352ba _18tn8m3h _18tn8m3f", U2 = "ts352bb", L2 = "ts352bc", B2 = "ts352be", q2 = "ts352bf", H2 = "ts352bg", $2 = "ts352bh", G2 = "ts352bi", Y2 = "ts352bj", V2 = "ts352bl", X2 = "ts352bm", K2 = "ts352bn", F2 = "ts352bo", Q2 = "ts352bp", Z2 = "ts352bq", I2 = "ts352br", J2 = "ts352bs", W2 = "ts352bt", P2 = "ts352bu", eT = "ts352bv", tT = "ts352bw", E0 = "ts352bx", T0 = "ts352by", w0 = "ts352bz", R0 = "ts352b10", nT = "ts352b11", aT = "ts352b12", lT = "ts352b14", sT = "ts352b16", iT = "ts352b17";
function rT(n) {
  return n === "sides" ? "the sides" : "the top and bottom";
}
function uT(n, l) {
  return l === "pad" ? "Adds bars, nothing is cut." : `Trims ${Gy(n.fraction)} from ${rT(n.axis)}.`;
}
function cT(n, l) {
  const i = [];
  return n.upscaled && i.push({ label: "upscaled", dot: null }), n.fit && i.push(
    l === "pad" ? { label: "padded", dot: "idle" } : { label: `trims ~${Gy(n.fit.fraction)}`, dot: "warn" }
  ), i;
}
function _u(n) {
  return `${n.width}×${n.height}`;
}
function oT(n) {
  return `Renders at ${_u(n.render)} · delivered at ${_u(n)}`;
}
function dT(n) {
  const { render: l } = n;
  return n.upscaled ? null : n.width === l.width && n.height === l.height ? "Renders at this size, no upscale." : "Scaled down from the render, no upscale.";
}
function fT(n, l) {
  const i = (u, d) => ({
    value: u,
    label: `${d} · ${_u(gf(n.aspect, u, l, n.customRatio))}`
  });
  return [i("standard", "Standard"), i("draft", "Draft")];
}
function mT(n) {
  return [
    { value: "auto", label: n ? `Match source · ${zu(n)}` : "Match source" },
    ...Li.map((i) => ({ value: i, label: i })),
    { value: "custom", label: "Custom" }
  ];
}
function du({ label: n, value: l, validate: i, onCommit: u, onError: d }) {
  const f = x.useId(), m = x.useId(), [p, g] = x.useState(String(l)), [v, _] = x.useState(null);
  x.useEffect(() => {
    g(String(l)), _(null);
  }, [l]), x.useEffect(() => d(v), [v, d]), x.useEffect(() => () => d(null), [d]);
  const b = () => {
    g(String(l)), _(null);
  }, S = () => {
    const T = p.trim(), C = /^\d+$/.test(T) ? Number(T) : Number.NaN, $ = Number.isNaN(C) ? `${n} needs a whole number.` : i(C);
    _($), $ === null && C !== l && u(C);
  }, j = p !== String(l) || v !== null;
  return /* @__PURE__ */ r.jsxs("div", { className: D2, children: [
    /* @__PURE__ */ r.jsx("label", { className: Kt, htmlFor: f, children: n }),
    /* @__PURE__ */ r.jsxs("div", { className: k2, children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: f,
          className: z2,
          type: "text",
          inputMode: "numeric",
          pattern: "[0-9]*",
          enterKeyHint: "done",
          autoComplete: "off",
          value: p,
          "aria-invalid": v !== null,
          "aria-describedby": v ? m : void 0,
          onChange: (T) => g(T.target.value),
          onFocus: (T) => T.currentTarget.select(),
          onBlur: S,
          onKeyDown: (T) => {
            T.key === "Enter" ? T.currentTarget.blur() : T.key === "Escape" && b();
          }
        }
      ),
      j ? /* @__PURE__ */ r.jsx("button", { type: "button", className: `${Ye.quiet} ${U2}`, onMouseDown: (T) => T.preventDefault(), onClick: b, children: "Revert" }) : null
    ] }),
    v ? /* @__PURE__ */ r.jsx("p", { className: L2, id: m, children: v }) : null
  ] });
}
function hT(n) {
  return Eu.includes(n.type) ? n.size === 0 ? "The selected file is empty." : n.size > Ni ? `Image exceeds the ${Ni / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function pT(n) {
  const l = n.composedPath()[0];
  return l instanceof HTMLElement ? l.isContentEditable || l.tagName === "INPUT" || l.tagName === "TEXTAREA" : !1;
}
function gT(n) {
  return n !== null && n.closest("[hidden]") !== null;
}
function vT(n, l) {
  const i = n.axis === "sides" ? "the sides" : "the top and bottom", u = l.aspect === "custom" ? "the custom shape" : l.aspect;
  return l.auto ? `Trims ${n.percent}% from ${i}. The viewfinder shows exactly what is kept.` : `Crops ${n.percent}% from ${i} to fill ${u}. Choose Match source to keep more of the image.`;
}
function yT(n, l, i) {
  return n ? "Uploading…" : l ? "Drop to use as the first frame" : i ? "Image attached · click to replace" : "Add a source image";
}
const xT = 5, C0 = 100;
function bT(n, l) {
  return { aspectRatio: `${n} / ${l}`, width: `min(100%, calc(${M2} * ${n / l}))` };
}
function kv(n, l) {
  const i = `${l / 2 * C0}%`;
  return n === "sides" ? { top: 0, bottom: 0, left: i, right: i } : { left: 0, right: 0, top: i, bottom: i };
}
function M0({ axis: n, fraction: l, className: i, extra: u }) {
  const d = `${l / 2 * C0}%`, f = n === "sides";
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("span", { className: `${i} ${u[0]}`, style: f ? { width: d } : { height: d } }),
    /* @__PURE__ */ r.jsx("span", { className: `${i} ${u[1]}`, style: f ? { width: d } : { height: d } })
  ] });
}
function zv({ axis: n, fraction: l }) {
  const u = n === "sides" ? [w0, R0] : [E0, T0];
  return /* @__PURE__ */ r.jsx(M0, { axis: n, fraction: l, className: tT, extra: u });
}
function _T({ axis: n, fraction: l }) {
  const i = n === "sides" ? [w0, R0] : [E0, T0];
  return /* @__PURE__ */ r.jsx(M0, { axis: n, fraction: l, className: sT, extra: i });
}
function Uv(n, l, i) {
  const u = l.width / l.height, d = n.width / n.height;
  return i === "sides" ? 1 - d / u : 1 - u / d;
}
function ST({ frame: n, spec: l, fitMode: i, imageUrl: u, crop: d, source: f }) {
  const [m, p] = x.useState(null), g = u !== null && u !== m ? u : null, v = g !== null && f !== null && d?.axis ? { axis: d.axis, source: f } : null, _ = l.fit !== null && i === "pad", b = v ? v.source : _ ? l : n, S = `Viewfinder ${n.width}×${n.height}${l.fit ? _ ? ", bars added" : ", trimmed edges shaded" : ""}`, j = l.fit, T = j ? _ ? /* @__PURE__ */ r.jsx(_T, { axis: _d(j, "pad"), fraction: j.fraction }) : /* @__PURE__ */ r.jsx(zv, { axis: _d(j, "trim"), fraction: j.fraction }) : null;
  return /* @__PURE__ */ r.jsxs("div", { className: K2, children: [
    /* @__PURE__ */ r.jsxs(
      "div",
      {
        className: `${F2} ${g ? "" : Q2} ${_ && !v ? Z2 : ""}`,
        style: bT(b.width, b.height),
        role: "img",
        "aria-label": S,
        children: [
          /* @__PURE__ */ r.jsx(
            "div",
            {
              className: `${I2} ${_ && !v ? J2 : ""}`,
              style: _ && !v && j ? kv(_d(j, "pad"), j.fraction) : void 0,
              children: g ? /* @__PURE__ */ r.jsx("img", { className: v ? iT : W2, src: g, alt: "", onError: () => p(g) }) : /* @__PURE__ */ r.jsxs("span", { className: P2, children: [
                /* @__PURE__ */ r.jsx("strong", { children: "Add a source image in 01" }),
                /* @__PURE__ */ r.jsx("span", { className: eT, children: "the frame shows here" })
              ] })
            }
          ),
          v ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
            /* @__PURE__ */ r.jsx(zv, { axis: v.axis, fraction: Uv(n, v.source, v.axis) }),
            /* @__PURE__ */ r.jsx("div", { className: lT, style: kv(v.axis, Uv(n, v.source, v.axis)), children: T })
          ] }) : T && !_ && T,
          /* @__PURE__ */ r.jsx("span", { className: nT, "aria-hidden": "true" })
        ]
      }
    ),
    d?.axis ? /* @__PURE__ */ r.jsxs("div", { className: aT, children: [
      /* @__PURE__ */ r.jsxs("span", { className: ki, children: [
        /* @__PURE__ */ r.jsx("span", { className: tl[d.percent > xT ? "warn" : "ok"], "aria-hidden": "true" }),
        `crops ${d.percent}%`
      ] }),
      /* @__PURE__ */ r.jsx("p", { className: Yt, children: vT(d, n) })
    ] }) : null
  ] });
}
const NT = [
  { value: "native", label: "Native" },
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "exact", label: "Exact" }
], jT = [
  { value: "trim", label: "Trim edges" },
  { value: "pad", label: "Pad" }
], ET = yf.map((n) => ({ value: n.id, label: `${n.label} · ${_u(n.size)}` }));
function TT(n) {
  const l = x.useRef({}), i = x.useCallback(
    (u) => (d) => {
      l.current = { ...l.current, [u]: d }, n(Object.values(l.current).find((f) => f) ?? null);
    },
    [n]
  );
  return {
    ratioW: x.useMemo(() => i("ratio-w"), [i]),
    ratioH: x.useMemo(() => i("ratio-h"), [i]),
    width: x.useMemo(() => i("width"), [i]),
    height: x.useMemo(() => i("height"), [i])
  };
}
function wT(n) {
  const { value: l, frame: i, spec: u, source: d, imageUrl: f, segmentCount: m, onChange: p, onInvalid: g } = n, v = TT(g), _ = Ej(l), b = Mj(l), S = d ? bj(i, d) : null, j = u.upscaled ? Ef(Jy(m, "upscale", {
    frame: i,
    delivered: u,
    outputFps: l.outputFps,
    rife: l.rife,
    upscaleTarget: l.upscaleTarget
  })) : null, T = l.upscale ? dT(u) : null;
  return /* @__PURE__ */ r.jsx($i, { index: "03", title: "Frame & size", children: /* @__PURE__ */ r.jsxs("div", { className: A2, children: [
    /* @__PURE__ */ r.jsx(ST, { frame: i, spec: u, fitMode: l.fitMode, imageUrl: f, crop: S, source: d }),
    /* @__PURE__ */ r.jsxs("div", { className: Nd, children: [
      /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Named targets" }),
      /* @__PURE__ */ r.jsx(
        Nn,
        {
          label: "Named targets",
          options: ET,
          value: b,
          onChange: (C) => {
            const $ = yf.find((G) => G.id === C);
            $ && p(Cj($));
          }
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Nd, children: [
      /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Aspect" }),
      /* @__PURE__ */ r.jsx(
        Nn,
        {
          label: "Aspect",
          options: mT(d),
          value: l.aspect,
          onChange: (C) => p(Aj(l, C, i, d))
        }
      ),
      l.aspect === "auto" && !d ? /* @__PURE__ */ r.jsx("p", { className: Yt, children: "Match source uses 16:9 until you add an image." }) : null,
      l.aspect === "custom" ? /* @__PURE__ */ r.jsx("div", { className: O2, children: /* @__PURE__ */ r.jsxs("div", { className: Ov, children: [
        /* @__PURE__ */ r.jsx(
          du,
          {
            label: "Ratio width",
            value: l.customRatio.w,
            validate: (C) => Ai(C, l.customRatio.h),
            onCommit: (C) => p(xv(l, { w: C, h: l.customRatio.h })),
            onError: v.ratioW
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: Dv, "aria-hidden": "true", children: ":" }),
        /* @__PURE__ */ r.jsx(
          du,
          {
            label: "Ratio height",
            value: l.customRatio.h,
            validate: (C) => Ai(l.customRatio.w, C),
            onCommit: (C) => p(xv(l, { w: l.customRatio.w, h: C })),
            onError: v.ratioH
          }
        )
      ] }) }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Nd, children: [
      /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Render size" }),
      /* @__PURE__ */ r.jsx(
        Nn,
        {
          label: "Render size",
          options: fT(l, d),
          value: l.tier,
          onChange: (C) => p({ tier: C })
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: j0, children: [
      /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Delivered size" }),
      /* @__PURE__ */ r.jsxs("div", { className: q2, children: [
        /* @__PURE__ */ r.jsx(
          Nn,
          {
            label: "Delivered size",
            options: NT,
            value: _,
            onChange: (C) => p(Dj(C, u))
          }
        ),
        j ? /* @__PURE__ */ r.jsxs("span", { className: B2, children: [
          j,
          /* @__PURE__ */ r.jsx("span", { className: bs, children: " of render time" })
        ] }) : null
      ] }),
      _ === "exact" ? /* @__PURE__ */ r.jsxs("div", { className: Ov, children: [
        /* @__PURE__ */ r.jsx(
          du,
          {
            label: "Width",
            value: l.exactWidth,
            validate: (C) => bu(C, l.exactHeight),
            onCommit: (C) => p(bv(C, l.exactHeight)),
            onError: v.width
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: Dv, "aria-hidden": "true", children: "×" }),
        /* @__PURE__ */ r.jsx(
          du,
          {
            label: "Height",
            value: l.exactHeight,
            validate: (C) => bu(l.exactWidth, C),
            onCommit: (C) => p(bv(l.exactWidth, C)),
            onError: v.height
          }
        )
      ] }) : null,
      T ? /* @__PURE__ */ r.jsx("p", { className: Yt, children: T }) : null
    ] }),
    u.fit ? /* @__PURE__ */ r.jsx(RT, { spec: u, mode: l.fitMode, informational: b !== null, onChange: p }) : null,
    /* @__PURE__ */ r.jsx(CT, { spec: u, mode: l.fitMode })
  ] }) });
}
function RT({ spec: n, mode: l, informational: i, onChange: u }) {
  if (!n.fit) return null;
  const d = l === "trim" && !i;
  return /* @__PURE__ */ r.jsxs("div", { className: H2, children: [
    /* @__PURE__ */ r.jsxs("p", { className: `${$2} ${d ? G2 : Y2}`, children: [
      d ? /* @__PURE__ */ r.jsx("span", { className: tl.warn, "aria-hidden": "true" }) : null,
      uT(n.fit, l)
    ] }),
    /* @__PURE__ */ r.jsx(Nn, { label: "Fit", options: jT, value: l, onChange: (f) => u({ fitMode: f }) })
  ] });
}
function CT({ spec: n, mode: l }) {
  const i = cT(n, l);
  return /* @__PURE__ */ r.jsxs("div", { className: j0, "aria-live": "polite", children: [
    /* @__PURE__ */ r.jsx("p", { className: V2, children: oT(n) }),
    i.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: X2, children: i.map((u) => /* @__PURE__ */ r.jsxs("span", { className: ki, children: [
      u.dot ? /* @__PURE__ */ r.jsx("span", { className: tl[u.dot], "aria-hidden": "true" }) : null,
      u.label
    ] }, u.label)) }) : null
  ] });
}
var MT = "_1qj8d100", AT = "_1qj8d101", OT = "_1qj8d102", DT = "_1qj8d103", kT = "_1qj8d104", zT = "_1qj8d105", UT = "_1qj8d106", Lv = "_1qj8d107", Bv = "_1qj8d108";
const LT = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), BT = /* @__PURE__ */ new Set(["failed", "cancelled"]), qT = 1e3, HT = 2e3, Tf = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), A0 = "nexus.ltx23.studio.activeRun", qv = "nexus.ltx23.legacy.activeRun", $T = "";
function ct(n) {
  return LT.has(n);
}
function GT(n) {
  return n ? ct(n.status) ? 0 : HT : qT;
}
function YT(n, l) {
  return n ? `ltx:studio:renders:${n}#${l}` : null;
}
function _s(n) {
  if (!BT.has(n.status)) return null;
  const l = [...n.segments].sort((i, u) => i.index - u.index).find((i) => i.status !== "completed");
  return l ? l.index : n.segments.length > 0 ? n.segment_count : null;
}
function qu(n, l) {
  return n >= l;
}
const O0 = "Finish video (re-stitch)";
function VT(n, l, i) {
  return qu(n, l) ? O0 : `Resume from ${i}`;
}
const XT = "Saved ranges expired; start a new render.";
function wf(n) {
  return n === "completed" ? "ok" : n === "failed" ? "failed" : Tf.has(n) ? "running" : "idle";
}
function Gi(n) {
  return n.segments.find((l) => Tf.has(l.status)) ?? n.segments.find((l) => l.status !== "completed");
}
function KT(n) {
  const l = n.started_at ? Date.parse(n.started_at) : Number.NaN, i = n.completed_at ? Date.parse(n.completed_at) : Number.NaN;
  return Number.isFinite(l) && Number.isFinite(i) && i > l ? i - l : null;
}
function FT(n) {
  const l = n.segments.map((i) => i.completed_at ? Date.parse(i.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...l.filter(Number.isFinite));
}
function D0(n, l, i, u = 0) {
  if (ct(n.status)) return null;
  const d = n.segment_count - n.completed_segments;
  if (d <= 0) {
    const _ = FT(n), b = Number.isFinite(_) ? Math.max(0, l - _) : 0;
    return u > 0 ? Math.max(0, u - b) : null;
  }
  const f = n.segments.map(KT).filter((_) => _ !== null), m = f.length > 0 ? f.reduce((_, b) => _ + b, 0) / f.length : i, p = Gi(n), g = p?.started_at ? Date.parse(p.started_at) : Number.NaN, v = Number.isFinite(g) ? Math.min(m, Math.max(0, l - g)) : 0;
  return d * m - v + u;
}
function QT(n, l) {
  if (!n?.started_at || !Tf.has(n.status)) return null;
  const i = Date.parse(n.started_at);
  return Number.isFinite(i) ? Math.max(0, l - i) : null;
}
function k0(n) {
  const l = n.post_fallbacks;
  return Array.isArray(l) ? l.filter((i) => typeof i == "string") : [];
}
function z0(n) {
  const l = n.current_step, i = n.total_steps;
  return typeof l == "number" && typeof i == "number" && i > 0 ? { step: l, total: i } : null;
}
function ZT(n, l) {
  return n === "rife:unavailable" ? `RIFE unavailable — delivered at ${l.base_fps} fps` : n === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : n === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : n === "compile:eager" ? "Refinement compilation unavailable — using eager execution" : n === "attention:native" ? "Requested attention unavailable — using Native attention" : n.replace(/[:_]/g, " ");
}
function IT(n) {
  const l = n.tail_frame_url;
  return typeof l != "string" || l === "" ? null : n.completed_at ? `${l}${l.includes("?") ? "&" : "?"}v=${encodeURIComponent(n.completed_at)}` : l;
}
function JT(n) {
  const l = n ? _s(n) : null;
  return l === null ? { kind: "generate" } : { kind: "resume", index: l };
}
const WT = "GPU memory was short when this render started, so it may run many times slower. Close games and other apps that use the GPU.";
function PT(n) {
  return !n.gpu_memory_low || ct(n.status) ? null : WT;
}
function ew(n, l) {
  const i = k0(n), u = i.includes("rife:unavailable") ? n.base_fps : l?.fps ?? n.output_fps;
  return !l || i.includes("lanczos:failed") ? { width: n.width, height: n.height, fps: u } : { width: l.width, height: l.height, fps: u };
}
const tw = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function U0(n, l) {
  const i = tw[n.status];
  if (i) return `${i} · ${l}`;
  const u = el(n.segments ?? [])[Gi(n)?.index ?? n.completed_segments]?.label;
  return u ? `[${u}] ${l}` : `Rendering · ${l}`;
}
function nw(n, l) {
  return n !== void 0 && l !== void 0 && !ct(n) && ct(l);
}
function aw(n) {
  const l = Date.parse(n.started_at ?? n.created_at), i = n.completed_at ? Date.parse(n.completed_at) : Number.NaN;
  return Number.isFinite(l) && Number.isFinite(i) && i > l ? i - l : null;
}
function L0(n = null, l = A0, i = Vt()) {
  return jf(l, n, i) || null;
}
function B0(n, l = null, i = A0, u = Vt()) {
  dn(i, l, n ?? $T, u);
}
function lw(n) {
  if (n.finalize) return "Every range finished; the final video did not complete. A new render starts over.";
  const l = n.finished > 0 ? `0:00–${n.from} kept` : "nothing finished yet";
  return `Stopped at ${n.range} · ${l}. A new render starts over; this one stays in Recent renders.`;
}
const Hv = "--generate-bar-h", sw = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]), iw = /* @__PURE__ */ new Set(["range", "checkbox", "radio", "file", "button", "submit", "reset", "color", "image"]);
function rw(n) {
  return !(n instanceof HTMLElement) || n instanceof HTMLInputElement && iw.has(n.type) ? !1 : sw.has(n.tagName) || n.isContentEditable;
}
function uw(n) {
  const [l, i] = x.useState(!1);
  return x.useEffect(() => {
    const u = n.current;
    if (!u || typeof ResizeObserver > "u") return;
    const d = u.getRootNode(), f = d instanceof ShadowRoot ? d.host : u.ownerDocument.documentElement, m = () => f.style.setProperty(Hv, `${Math.ceil(u.getBoundingClientRect().height)}px`);
    m();
    const p = new ResizeObserver(m);
    return p.observe(u), () => {
      p.disconnect(), f.style.removeProperty(Hv);
    };
  }, [n]), x.useEffect(() => {
    const u = n.current?.getRootNode(), d = u instanceof ShadowRoot ? u : document, f = (g) => {
      g.target instanceof Node && n.current?.contains(g.target) || i(rw(g.target));
    }, m = (g) => {
      const v = n.current;
      v && g.relatedTarget instanceof Node && v.contains(g.relatedTarget) || i(!1);
    }, p = (g) => {
      g.target instanceof Node && n.current?.contains(g.target) && i(!1);
    };
    return d.addEventListener("focusin", f), d.addEventListener("focusout", m), d.addEventListener("click", p), () => {
      d.removeEventListener("focusin", f), d.removeEventListener("focusout", m), d.removeEventListener("click", p);
    };
  }, [n]), l;
}
function cw(n, l) {
  return l ? l.blocked ?? lw(l) : n.length > 0 ? n.join(" · ") : "Ready to render";
}
function ow(n) {
  const { summary: l, eta: i, blockers: u, warning: d, submitting: f, resume: m, onGenerate: p, onResume: g } = n, v = x.useId(), _ = x.useRef(null), b = uw(_), S = u.length > 0 || f, j = (m ? m.blocked : u.length > 0) ? Lv : zT;
  return /* @__PURE__ */ r.jsxs("div", { ref: _, className: `${MT} ${b ? AT : ""}`, "data-unstuck": b || void 0, children: [
    /* @__PURE__ */ r.jsxs("div", { className: OT, children: [
      /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${DT}`, children: l }),
      /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${kT}`, children: i }),
      /* @__PURE__ */ r.jsx("span", { id: v, className: j, "aria-live": "polite", children: cw(u, m) }),
      d ? /* @__PURE__ */ r.jsx("span", { className: Lv, children: d }) : null
    ] }),
    /* @__PURE__ */ r.jsx("div", { className: UT, children: m ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: Ye.ghost,
          "aria-disabled": S,
          "aria-describedby": v,
          onClick: S ? void 0 : p,
          children: "Start new render"
        }
      ),
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Bv,
          "aria-disabled": m.pending || m.blocked !== null,
          "aria-busy": m.pending,
          "aria-describedby": v,
          onClick: m.pending || m.blocked !== null ? void 0 : g,
          children: [
            /* @__PURE__ */ r.jsx(Le, { name: "play_arrow" }),
            m.pending ? "Resuming…" : m.finalize ? O0 : `Resume from ${m.from}`
          ]
        }
      )
    ] }) : /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Bv,
        "aria-disabled": S,
        "aria-describedby": v,
        "aria-busy": f,
        onClick: S ? void 0 : p,
        children: [
          /* @__PURE__ */ r.jsx(Le, { name: "movie" }),
          f ? "Starting…" : "Generate"
        ]
      }
    ) })
  ] });
}
var dw = "i0a4ui0", fw = "i0a4ui1", mw = "i0a4ui2", hw = "i0a4ui3", pw = "i0a4ui4", gw = "i0a4ui5", vw = "i0a4ui6", yw = "i0a4ui7", xw = "i0a4ui8", bw = "i0a4ui9", _w = "i0a4uia", Sw = "i0a4uib i0a4uia", Nw = "i0a4uid i0a4uia", jw = "i0a4uie", Ew = "i0a4uif", Tw = "i0a4uig", ww = "i0a4uih", Rw = "i0a4uii", Cw = "i0a4uij", Mw = "i0a4uik", $v = "i0a4uil", Aw = "i0a4uim";
function Ow(n, l, i) {
  return n === "handoff" ? "fastest" : i ? "+0 min" : `${Ef(l)} vs Fast`;
}
function Dw({ recipe: n, segmentCount: l, extendCost: i, onChange: u }) {
  const d = x.useId(), f = l <= 1, m = Math.max(0, pi.indexOf(n)), p = (g, v, _) => {
    const b = (g + v + pi.length) % pi.length, S = pi[b];
    S !== void 0 && (u(S), _?.children[b]?.focus());
  };
  return /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
    /* @__PURE__ */ r.jsx("span", { className: Kt, id: d, children: "Recipe" }),
    /* @__PURE__ */ r.jsx("div", { className: Rw, role: "radiogroup", "aria-labelledby": d, children: pi.map((g, v) => {
      const _ = Wj[g];
      return /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": g === n,
          tabIndex: v === m ? 0 : -1,
          className: Cw,
          onClick: () => u(g),
          onKeyDown: (b) => {
            b.key === "ArrowRight" || b.key === "ArrowDown" ? (b.preventDefault(), p(v, 1, b.currentTarget.parentElement)) : (b.key === "ArrowLeft" || b.key === "ArrowUp") && (b.preventDefault(), p(v, -1, b.currentTarget.parentElement));
          },
          children: [
            /* @__PURE__ */ r.jsx("span", { className: Mw, children: _.label }),
            /* @__PURE__ */ r.jsx("span", { className: $v, children: _.gloss }),
            /* @__PURE__ */ r.jsx("span", { className: Aw, children: Ow(g, i, f) }),
            _.hint ? /* @__PURE__ */ r.jsx("span", { className: $v, children: _.hint }) : null
          ]
        },
        g
      );
    }) }),
    f ? /* @__PURE__ */ r.jsx("p", { className: Nw, children: `One range, nothing to join yet. Applies once the length passes ${pa} s.` }) : null
  ] });
}
const kw = 45, Gv = 60;
function zw({ durationSeconds: n, phases: l, now: i, onDuration: u, children: d }) {
  const f = l.total, m = x.useId(), p = x.useId(), g = x.useRef(null), [v, _] = x.useState(String(n)), [b, S] = x.useState(null);
  x.useEffect(() => _(String(n)), [n]);
  const j = qi(n), T = _v.includes(n) ? n : null, C = j.weightedSegments > 0 ? ps(l.segments) / j.weightedSegments : 0, $ = v !== String(n), G = () => {
    const K = Vj(v, n);
    _(String(K.value)), S(K.note), K.value !== n && u(K.value);
  }, V = () => {
    _(String(n)), S(null), g.current?.focus();
  };
  return /* @__PURE__ */ r.jsxs($i, { index: "04", title: "Length & recipe", children: [
    /* @__PURE__ */ r.jsxs("div", { className: dw, children: [
      /* @__PURE__ */ r.jsx(
        Nn,
        {
          label: "Length preset",
          options: _v.map((K) => ({ value: K, label: `${K} s` })),
          value: T,
          onChange: (K) => {
            S(null), u(K);
          }
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: fw, children: [
        /* @__PURE__ */ r.jsx("label", { className: Kt, htmlFor: m, children: "Custom" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: m,
            ref: g,
            className: `${v0} ${mw}`,
            type: "text",
            inputMode: "numeric",
            pattern: "[0-9]*",
            enterKeyHint: "done",
            autoComplete: "off",
            "aria-describedby": b ? p : void 0,
            "aria-invalid": b ? !0 : void 0,
            value: v,
            onChange: (K) => {
              _(K.target.value), S(null);
            },
            onFocus: (K) => K.currentTarget.select(),
            onBlur: G,
            onKeyDown: (K) => {
              K.key === "Enter" ? G() : K.key === "Escape" && V();
            }
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: hw, children: "s" }),
        $ ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Ye.quiet, onMouseDown: (K) => K.preventDefault(), onClick: V, children: "Revert" }) : null
      ] })
    ] }),
    b ? /* @__PURE__ */ r.jsx("p", { className: jw, id: p, "aria-live": "polite", children: b }) : null,
    /* @__PURE__ */ r.jsx(x0, { ranges: j.ranges }),
    /* @__PURE__ */ r.jsx(Uw, { ranges: j.ranges }),
    /* @__PURE__ */ r.jsxs("dl", { className: pw, children: [
      /* @__PURE__ */ r.jsx(jd, { term: "length", value: Bi(j.actualSeconds) }),
      /* @__PURE__ */ r.jsx(jd, { term: "est. render", value: `≈ ${An(ps(f))}`, strong: !0 }),
      l.finishing.high > 0 ? /* @__PURE__ */ r.jsx(jd, { term: "of which finishing", value: `≈ ${An(ps(l.finishing))}` }) : null
    ] }),
    f.high >= kw || n > Gv ? /* @__PURE__ */ r.jsxs(Vn, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ r.jsxs("strong", { children: [
        n > Gv ? "Beyond the validated 60 s: " : "Long render: ",
        S0(f, i, l.finishing),
        "."
      ] }),
      " ",
      "Every 5 s of video takes about ",
      An(C),
      " on this frame",
      l.finishing.high > 0 ? "; RIFE and upscale then run once over the finished video" : "",
      ". The run continues on the host if you leave this page. Cancel any time; finished work is kept."
    ] }) : null,
    d
  ] });
}
function Uw({ ranges: n }) {
  const l = x.useId(), [i, u] = x.useState(!1), { visible: d, hidden: f } = Yj(n);
  if (f === 0) return null;
  const m = i ? n : d;
  return /* @__PURE__ */ r.jsxs("ul", { id: l, className: Ew, "aria-label": "Time ranges", children: [
    m.map((p, g) => /* @__PURE__ */ r.jsxs("li", { children: [
      /* @__PURE__ */ r.jsx("span", { "aria-label": p.ariaLabel, children: p.label }),
      !i && g === 0 ? /* @__PURE__ */ r.jsx("span", { className: Tw, children: " …" }) : null
    ] }, p.index)),
    /* @__PURE__ */ r.jsx("li", { children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: ww,
        "aria-expanded": i,
        "aria-controls": l,
        onClick: () => u((p) => !p),
        children: i ? "show fewer" : `${f} more`
      }
    ) })
  ] });
}
function jd({ term: n, value: l, strong: i = !1 }) {
  return /* @__PURE__ */ r.jsxs("div", { className: gw, children: [
    /* @__PURE__ */ r.jsx("dt", { className: Hi, children: n }),
    /* @__PURE__ */ r.jsx("dd", { className: `${Mt} ${i ? yw : vw}`, children: l })
  ] });
}
var Lw = "_1l01k6r0", Bw = "_1l01k6r1", Yv = "_1l01k6r2", qw = "_1l01k6r3", Hw = "_1l01k6r4", $w = "_1l01k6r5", Ed = "_1l01k6r6", Rf = "_1l01k6r7", Gw = "_1l01k6r8", Td = "_1l01k6r9", q0 = "_1l01k6ra", Yw = "_1l01k6rb";
const H0 = "nexus.ltx23.studio.recentRuns", $0 = 8, Vw = 140, Xw = 40;
function Hu(n, l = Vw) {
  const i = n.trim().replace(/\s+/g, " ");
  return i.length <= l ? i : `${i.slice(0, l - 1).trimEnd()}…`;
}
function Vv(n) {
  const l = n;
  return typeof l == "object" && l !== null && Number(l.width) > 0 && Number(l.height) > 0 ? { width: Number(l.width), height: Number(l.height) } : null;
}
function Kw(n) {
  const l = n;
  if (typeof l != "object" || l === null || typeof l.id != "string" || l.id === "") return null;
  const i = Vv(l.frame), u = Vv(l.output), d = Number(l.output?.fps);
  return !i || !u || !(d > 0) ? null : {
    id: l.id,
    createdAt: typeof l.createdAt == "string" ? l.createdAt : "",
    prompt: typeof l.prompt == "string" ? Hu(l.prompt) : "",
    seconds: Number(l.seconds) > 0 ? Number(l.seconds) : 0,
    frame: i,
    output: { ...u, fps: d },
    seed: Number.isInteger(l.seed) && Number(l.seed) >= 0 ? Number(l.seed) : null,
    thumb: typeof l.thumb == "string" && l.thumb.startsWith("data:image/") ? l.thumb : null
  };
}
function Fw(n) {
  if (!Array.isArray(n)) return [];
  const l = /* @__PURE__ */ new Set();
  return n.flatMap((i) => {
    const u = Kw(i);
    return !u || l.has(u.id) ? [] : (l.add(u.id), [u]);
  }).slice(0, $0);
}
function G0(n, l, i = $0) {
  return [l, ...n.filter((d) => d.id !== l.id)].sort((d, f) => f.createdAt.localeCompare(d.createdAt)).slice(0, i);
}
function Qw(n) {
  const l = n.request?.advanced?.output_width ?? n.width, i = n.request?.advanced?.output_height ?? n.height;
  return { width: l, height: i, fps: n.output_fps };
}
function Xv(n) {
  return {
    id: n.id,
    createdAt: n.created_at,
    prompt: Hu(n.request?.prompt ?? ""),
    seconds: n.planned_duration_seconds ?? n.requested_duration_seconds,
    frame: { width: n.width, height: n.height },
    output: Qw(n),
    seed: n.request?.seed ?? null,
    thumb: null
  };
}
function Zw(n, l, i) {
  return n.map((u) => u.id === l ? { ...u, ...i } : u);
}
function Iw(n, l) {
  return n.filter((i) => i.id !== l);
}
function Jw(n, l) {
  return l.filter((i) => !n.some((u) => u.id === i.id)).reduce((i, u) => G0(i, u), [...n]);
}
function Kv(n = Vt(), l = null) {
  try {
    const i = jf(H0, l, n);
    return i ? Fw(JSON.parse(i)) : [];
  } catch {
    return [];
  }
}
function Ww(n, l = Vt(), i = null) {
  dn(H0, i, JSON.stringify(n), l);
}
function Y0(n) {
  return n instanceof Error && /^404\b/.test(n.message);
}
function Pw(n, l) {
  const i = (n?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, Xw).replace(/^-+|-+$/g, ""), u = n?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", d = n && n.seconds > 0 ? `${Math.round(n.seconds)}s` : "", f = [i || "ltx25", /^\d{8}$/.test(u) ? u : "", d].filter(Boolean);
  return f.length > 1 ? `${f.join("-")}.mp4` : `ltx25-${l}.mp4`;
}
function eR({ notice: n, onUndo: l, onDismiss: i, undoDisabled: u = !1 }) {
  const d = n.prompt ? `“${Hu(n.prompt, 60)}”` : n.runId;
  return /* @__PURE__ */ r.jsx(Vn, { tone: n.failure ? "warn" : "info", icon: n.failure ? "info" : "history", children: /* @__PURE__ */ r.jsxs("div", { className: Yw, children: [
    /* @__PURE__ */ r.jsx("span", { children: n.failure ?? `Loaded the settings of ${d}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ r.jsxs("span", { className: Rf, children: [
      n.previous ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, onClick: l, disabled: u, children: [
        /* @__PURE__ */ r.jsx(Le, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ r.jsx("button", { type: "button", className: Ye.icon, "aria-label": "Dismiss", onClick: i, children: /* @__PURE__ */ r.jsx(Le, { name: "close" }) })
    ] })
  ] }) });
}
function tR(n) {
  const l = Math.max(0, Math.round(n / 1e3)), i = Math.floor(l / 3600), u = Math.floor(l % 3600 / 60), d = l % 60;
  return i > 0 ? `${i}h ${String(u).padStart(2, "0")}m` : u > 0 ? `${u}m ${String(d).padStart(2, "0")}s` : `${d}s`;
}
function nR(n) {
  return n >= 1024 ? `${(n / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(n))} MB`;
}
function Fa(n) {
  return n instanceof Error ? n.message : String(n);
}
var aR = "kgbiw30", lR = "kgbiw31", sR = "kgbiw32", iR = "kgbiw33", rR = "kgbiw34", uR = "kgbiw35", cR = "kgbiw36";
const oR = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
];
function dR({ value: n, frame: l, spec: i, segmentCount: u, eta: d, onChange: f }) {
  const m = qi(n.durationSeconds), p = Ef(
    Jy(u, "rife", {
      frame: l,
      delivered: i,
      outputFps: n.outputFps,
      upscale: i.upscaled,
      weightedSegments: m.weightedSegments
    })
  );
  return /* @__PURE__ */ r.jsxs($i, { index: "05", title: "Output", children: [
    /* @__PURE__ */ r.jsxs("div", { className: aR, children: [
      /* @__PURE__ */ r.jsx(
        ef,
        {
          label: "Frame interpolation",
          description: "RIFE lifts the native 24 fps to a smoother rate.",
          checked: n.rife,
          onChange: (g) => f({ rife: g })
        }
      ),
      /* @__PURE__ */ r.jsxs("span", { className: lR, children: [
        p,
        /* @__PURE__ */ r.jsx("span", { className: bs, children: " of render time" })
      ] }),
      n.rife ? /* @__PURE__ */ r.jsx(
        Nn,
        {
          label: "Output frame rate",
          options: oR,
          value: n.outputFps,
          onChange: (g) => f({ outputFps: g })
        }
      ) : null
    ] }),
    /* @__PURE__ */ r.jsx(fR, { seconds: m.actualSeconds, spec: i, eta: d })
  ] });
}
function fR({ seconds: n, spec: l, eta: i }) {
  const u = iE(l, n), d = [
    ["resolution", `${l.width}×${l.height}`],
    ["frame rate", `${l.fps} fps`],
    ["length", Bi(n)],
    ["est. size", `~${nR(u)}`],
    ["est. render time", i]
  ];
  return /* @__PURE__ */ r.jsxs("div", { className: sR, "aria-label": "Output specification", children: [
    /* @__PURE__ */ r.jsx("span", { className: iR, children: "final file" }),
    /* @__PURE__ */ r.jsx("dl", { className: rR, children: d.map(([f, m]) => /* @__PURE__ */ r.jsxs("div", { className: uR, children: [
      /* @__PURE__ */ r.jsx("dt", { className: bs, children: f }),
      /* @__PURE__ */ r.jsx("dd", { className: cR, children: m })
    ] }, f)) })
  ] });
}
var mR = "rkh4kr0", hR = "rkh4kr1", pR = "rkh4kr2", Fv = "rkh4kr3", gR = "rkh4kr4", vR = "rkh4kr5", yR = "rkh4kr6", xR = "rkh4kr7", bR = "rkh4kr8", _R = "rkh4kr9", Qv = "rkh4kra", Zv = "rkh4krb";
const _i = "rtx50-ltx25-nvfp4", SR = `nexus.video.ltx23.${_i}`;
function NR(n, l, i, u) {
  return n?.in_flight || i ? "installing" : n === void 0 ? u ? "unknown" : "checking" : n.installed ? !l && u ? "unknown" : l && !l.healthy ? "degraded" : "ready" : "missing";
}
function jR() {
  const [n, l] = x.useState(!1), i = x.useRef(!1), u = x.useRef(!1), [d, f] = x.useState(!1), [m, p] = x.useState(null), { data: g, error: v, mutate: _ } = on(
    "ltx:runtime-profiles",
    () => Rt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: b, error: S, mutate: j } = on(
    `profile-install:${_i}`,
    () => hu.status(_i),
    { refreshInterval: (G) => G?.in_flight ? 2e3 : 0 }
  ), T = x.useCallback(() => {
    i.current || b?.in_flight || u.current || (i.current = !0, l(!0), p(null), hu.start(_i).then(() => j()).catch((G) => p(G instanceof Error ? G.message : String(G))).finally(() => {
      i.current = !1, l(!1);
    }));
  }, [j, b?.in_flight]), C = x.useCallback(() => {
    u.current || i.current || b?.in_flight || (u.current = !0, f(!0), p(null), Promise.allSettled([_(), j()]).then((G) => {
      const V = G.find((K) => K.status === "rejected");
      V?.status === "rejected" && p(V.reason instanceof Error ? V.reason.message : String(V.reason));
    }).finally(() => {
      u.current = !1, f(!1);
    }));
  }, [_, j, b?.in_flight]), $ = g?.find((G) => G.runtime_id === SR);
  return {
    state: NR(b, $, n, S !== void 0 || v !== void 0),
    summary: $,
    install: b,
    actionError: m,
    startInstall: T,
    refreshing: d,
    refresh: C
  };
}
const ER = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, TR = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function wR({ readiness: n }) {
  const { state: l, install: i, summary: u, actionError: d, startInstall: f, refreshing: m, refresh: p } = n, g = i?.last_error ?? (l === "degraded" ? u?.status_message : null), v = i?.phase ?? null, _ = i?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ r.jsxs("div", { className: yR, "aria-live": "polite", children: [
    /* @__PURE__ */ r.jsxs("div", { className: xR, children: [
      /* @__PURE__ */ r.jsx("span", { className: tl[TR[l]], "aria-hidden": "true" }),
      /* @__PURE__ */ r.jsx("span", { className: bR, children: ER[l] }),
      /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${_R}`, children: _i })
    ] }),
    l === "installing" && v ? /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${Qv}`, children: v }) : null,
    l === "installing" && _ ? /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${Qv}`, children: _ }) : null,
    g ? /* @__PURE__ */ r.jsx("span", { className: Zv, children: g }) : null,
    d ? /* @__PURE__ */ r.jsx("span", { className: Zv, children: d }) : null,
    l === "missing" ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, onClick: f, disabled: m, children: [
      /* @__PURE__ */ r.jsx(Le, { name: "download" }),
      "Install runtime and weights"
    ] }) : null,
    l === "unknown" || l === "degraded" || l === "missing" ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.quiet, onClick: p, disabled: m, "aria-busy": m, children: [
      /* @__PURE__ */ r.jsx(Le, { name: "refresh" }),
      m ? "Checking…" : "Refresh runtime status"
    ] }) : null
  ] });
}
var RR = "_10ipynx0", CR = "_10ipynx1", MR = "_10ipynx2", AR = "_10ipynx3", OR = "_10ipynx4", DR = "_10ipynx5", kR = "_10ipynx6", zR = "_10ipynx7", UR = "_10ipynx8", LR = "_10ipynx9", BR = "_10ipynxa", qR = "_10ipynxb", HR = "_10ipynxc", $R = "_10ipynxd", GR = "_10ipynxf";
const YR = 5;
function Iv(n, l, i) {
  const u = n.filter((f) => f.index !== l);
  return (i === "" ? u : [...u, { index: l, action: i }]).sort((f, m) => f.index - m.index);
}
function VR({
  overrides: n,
  segmentCount: l,
  ranges: i,
  fallbackPrompt: u,
  onChange: d
}) {
  const f = x.useId(), [m, p] = x.useState(() => n.length > 0), g = x.useRef([]), v = new Map(n.map((C) => [C.index, C.action])), _ = n.filter((C) => C.index < l && C.action.trim() !== "").length, b = n.filter((C) => C.index >= l).length, S = i ?? qi(l * YR).ranges, j = S.map((C) => C.index), T = (C) => {
    p(!0), requestAnimationFrame(() => g.current[C]?.focus());
  };
  return /* @__PURE__ */ r.jsxs("div", { className: MR, children: [
    /* @__PURE__ */ r.jsxs("div", { className: AR, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: OR,
          "aria-expanded": m,
          "aria-controls": f,
          onClick: () => p((C) => !C),
          children: [
            /* @__PURE__ */ r.jsx(Le, { name: m ? "expand_less" : "expand_more" }),
            "Per-range prompts",
            /* @__PURE__ */ r.jsxs("span", { className: `${Mt} ${DR}`, children: [
              _,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("ol", { className: kR, "aria-label": "Time ranges; select one to edit its prompt", children: j.map((C) => /* @__PURE__ */ r.jsx("li", { className: zR, children: /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: `${UR} ${v.get(C)?.trim() ? LR : ""}`,
          "aria-label": `Prompt for ${S[C]?.label ?? ""}${v.get(C)?.trim() ? ", custom" : ""}`,
          onClick: () => T(C)
        }
      ) }, C)) })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { id: f, className: BR, hidden: !m, children: [
      j.map((C) => {
        const $ = v.get(C) ?? "", G = S[C];
        return /* @__PURE__ */ r.jsxs("div", { className: `${qR} ${$.trim() ? HR : ""}`, children: [
          /* @__PURE__ */ r.jsx("label", { className: $R, htmlFor: `${f}-${C}`, children: /* @__PURE__ */ r.jsx("span", { className: Mt, "aria-label": `Prompt for ${G?.ariaLabel ?? ""}`, children: G?.label }) }),
          /* @__PURE__ */ r.jsx(
            "input",
            {
              id: `${f}-${C}`,
              ref: (V) => {
                g.current[C] = V;
              },
              className: XE,
              value: $,
              placeholder: u.trim() ? "Follows the prompt" : "Prompt for this range",
              onChange: (V) => d(Iv(n, C, V.target.value))
            }
          ),
          $ ? /* @__PURE__ */ r.jsx(
            "button",
            {
              type: "button",
              className: Ye.icon,
              "aria-label": `Clear prompt for ${G?.label ?? ""}`,
              onClick: () => d(Iv(n, C, "")),
              children: /* @__PURE__ */ r.jsx(Le, { name: "backspace" })
            }
          ) : /* @__PURE__ */ r.jsx("span", { className: GR, "aria-hidden": "true" })
        ] }, C);
      }),
      b > 0 ? /* @__PURE__ */ r.jsxs("p", { className: Yt, children: [
        b,
        " prompt",
        b === 1 ? "" : "s",
        " past the current length ",
        b === 1 ? "is" : "are",
        " kept but not rendered."
      ] }) : null
    ] })
  ] });
}
function XR({
  prompt: n,
  overrides: l,
  segmentCount: i,
  ranges: u,
  onPrompt: d,
  onOverrides: f,
  onSubmitShortcut: m,
  shortcutAction: p
}) {
  const g = x.useId(), v = x.useId();
  return /* @__PURE__ */ r.jsxs($i, { index: "02", title: "Direction", children: [
    /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
      /* @__PURE__ */ r.jsx("label", { className: Kt, htmlFor: g, children: "Prompt" }),
      /* @__PURE__ */ r.jsx(
        "textarea",
        {
          id: g,
          className: KE,
          value: n,
          "aria-describedby": v,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (_) => d(_.target.value),
          onKeyDown: (_) => {
            _.key === "Enter" && (_.ctrlKey || _.metaKey) && (_.preventDefault(), m());
          }
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: RR, children: [
        /* @__PURE__ */ r.jsx("p", { className: Yt, id: v, children: "Drives the whole video unless a time range below sets its own prompt." }),
        /* @__PURE__ */ r.jsxs("kbd", { className: CR, children: [
          "Ctrl/⌘ Enter · ",
          p
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(
      VR,
      {
        overrides: l,
        segmentCount: i,
        ranges: u,
        fallbackPrompt: n,
        onChange: f
      }
    )
  ] });
}
const KR = 18e4, Si = { phase: "idle" };
function FR(n, l) {
  switch (l.type) {
    case "open":
      return n.phase === "idle" ? { phase: "confirming" } : n;
    case "keep":
      return n.phase === "confirming" || l.at !== void 0 && V0(n, l.at) ? Si : n;
    case "submit":
      return n.phase === "confirming" ? { phase: "sending", at: l.at } : n;
    case "accepted":
      return n.phase === "sending" ? { phase: "stopping", since: l.at } : n;
    case "rejected":
      return n.phase === "sending" ? { phase: "confirming", error: l.message } : n;
    case "terminal":
      return Si;
  }
}
function V0(n, l) {
  return n.phase === "stopping" && l - n.since >= KR;
}
function QR(n, l) {
  return n.phase === "sending" && l.phase === "confirming";
}
async function ZR(n, l, i, u) {
  if (i.current) return !1;
  i.current = !0, l({ type: "submit", at: u() });
  try {
    const d = await n();
    return l(d === null ? { type: "accepted", at: u() } : { type: "rejected", message: d }), d === null;
  } finally {
    i.current = !1;
  }
}
function $u(n, l = 1e3) {
  const [i, u] = x.useState(() => Date.now());
  return x.useEffect(() => {
    if (!n) return;
    u(Date.now());
    const d = window.setInterval(() => u(Date.now()), l);
    return () => window.clearInterval(d);
  }, [n, l]), i;
}
const IR = "Stopping… the current stage finishes first (up to ~1 min).", JR = "Still stopping — the worker is finishing a long stage.";
function WR(n) {
  return n === null ? "Nothing has finished yet, so nothing is kept." : `Everything up to ${n} is kept and you can resume from ${n} later.`;
}
function X0({ keptClock: n, state: l, onStop: i, onKeep: u }) {
  const d = x.useRef(null), f = x.useRef(null), m = x.useRef(l);
  x.useEffect(() => d.current?.focus(), []), x.useEffect(() => {
    QR(m.current, l) && f.current?.focus(), m.current = l;
  }, [l]);
  const p = $u(l.phase === "stopping"), g = V0(l, p), v = l.phase === "sending" || l.phase === "stopping", _ = l.phase === "confirming" ? l.error : void 0;
  return /* @__PURE__ */ r.jsxs("fieldset", { className: Gw, "aria-busy": v, children: [
    /* @__PURE__ */ r.jsx("legend", { className: bs, children: "Confirm cancel" }),
    /* @__PURE__ */ r.jsxs("p", { className: Td, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Stop this render now?" }),
      " ",
      WR(n)
    ] }),
    /* @__PURE__ */ r.jsx("output", { className: Td, "aria-live": "polite", children: l.phase === "stopping" ? IR : null }),
    g ? /* @__PURE__ */ r.jsx("p", { className: q0, children: JR }) : null,
    _ ? /* @__PURE__ */ r.jsxs("p", { className: Td, role: "alert", children: [
      "Cancel failed: ",
      _
    ] }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: Rf, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          ref: f,
          type: "button",
          className: Ye.danger,
          disabled: v,
          "aria-busy": v,
          onClick: i,
          children: [
            /* @__PURE__ */ r.jsx(Le, { name: "stop_circle" }),
            v ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("button", { ref: d, type: "button", className: Ye.ghost, disabled: v && !g, onClick: u, children: g ? "Close" : "Keep rendering" })
    ] })
  ] });
}
const K0 = "nexus.ltx23.studio.stopping";
function F0() {
  try {
    return globalThis.sessionStorage ?? void 0;
  } catch {
    return;
  }
}
function PR(n, l = F0()) {
  try {
    const i = Number(l?.getItem(`${K0}@${n}`) ?? Number.NaN);
    return Number.isFinite(i) ? { phase: "stopping", since: i } : Si;
  } catch {
    return Si;
  }
}
function eC(n, l, i = F0()) {
  const u = `${K0}@${n}`;
  try {
    l.phase === "stopping" ? i?.setItem(u, String(l.since)) : i?.removeItem(u);
  } catch {
    return;
  }
}
function Q0(n, l, i) {
  const [u, d] = x.useReducer(FR, i, (v) => PR(v)), f = x.useRef(!1);
  x.useEffect(() => {
    l || d({ type: "terminal" });
  }, [l]), x.useEffect(() => eC(i, u), [i, u]);
  const m = x.useCallback(() => ZR(n, d, f, Date.now), [n]), p = x.useCallback(() => d({ type: "open" }), []), g = x.useCallback(() => d({ type: "keep", at: Date.now() }), []);
  return { state: u, open: p, keep: g, stop: m };
}
const tC = 8, nC = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function aC(n, l) {
  const i = !ct(n.status);
  return {
    id: n.id,
    prompt: n.prompt_excerpt || l?.prompt || "",
    status: n.status,
    completed: n.completed_segments,
    segments: n.segment_count,
    seconds: n.requested_duration_seconds,
    createdAt: n.created_at,
    thumb: l?.thumb ?? (n.input_image_artifact_id ? Tu(n.input_image_artifact_id) : null),
    legacy: !xs(n.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: i,
    resumable: nC.has(n.status) && n.segment_count > 0
  };
}
function lC(n, l) {
  const i = l?.kind === "ok" ? l.run : null;
  return {
    id: n.id,
    prompt: n.prompt,
    status: i?.status ?? null,
    completed: i?.completed_segments ?? 0,
    segments: i?.segment_count ?? 0,
    seconds: n.seconds,
    createdAt: n.createdAt,
    thumb: n.thumb,
    legacy: !!(i?.runtime_profile && !xs(i.runtime_profile)),
    missing: l?.kind === "missing",
    unreachable: l?.kind === "error",
    live: i ? !ct(i.status) : !1,
    resumable: i ? _s(i) !== null : !1
  };
}
function sC(n, l) {
  return !l || l.id !== n.id ? n : {
    ...n,
    status: l.status,
    completed: l.completed_segments,
    segments: l.segment_count,
    live: !ct(l.status),
    resumable: _s(l) !== null
  };
}
function iC(n) {
  if (n.missing) return "expired · no longer on the host";
  if (n.status === null) return n.unreachable ? "status unavailable" : "checking…";
  const l = Ky(n.completed, n.segments, n.seconds), i = `${n.status.replace(/_/g, " ")}${n.resumable ? ` at ${l} · resumable` : ` · ${l}`}`;
  return n.legacy ? `${i} · view only` : i;
}
var rC = "_18llawu0", uC = "_18llawu1", cC = "_18llawu2", oC = "_18llawu3", Jv = "_18llawu4", dC = "_18llawu5", fC = "_18llawu6", mC = "_18llawu7", hC = "_18llawu8";
const pC = 50, gC = 1440 * 6e4;
function Z0(n) {
  return n.request?.deployment_id ?? null;
}
function I0(n, l) {
  const i = Z0(n);
  return l === null || i === null || i === l;
}
function Yi(n) {
  return n instanceof Error && /^40[04]\b/.test(n.message);
}
function vC(n, l, i) {
  return n && I0(n, i) ? "keep" : n || Yi(l) ? "drop" : "wait";
}
function yC(n, l) {
  return !ct(n.status) && l - Date.parse(n.created_at) < gC;
}
async function xC(n, l) {
  try {
    return await n.getRender(l);
  } catch (i) {
    if (Yi(i))
      return null;
    throw i;
  }
}
async function bC(n, l, i, u) {
  const f = (await n.listRenders(pC, null, l)).runs.filter((m) => yC(m, u) && i(m));
  for (const m of f) {
    const p = await xC(n, m.id);
    if (p && Z0(p) === l && !ct(p.status))
      return p;
  }
  return null;
}
const J0 = 5e3, Cf = (n, l, i, u, d) => {
  Yi(n) || setTimeout(() => void u(d), J0);
}, _C = 15e3, SC = 3e4;
async function NC(n) {
  const l = await Promise.all(
    n.map(async (i) => {
      try {
        return [i, { kind: "ok", run: await Rt.getRender(i) }];
      } catch (u) {
        return [i, Y0(u) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(l);
}
function jC(n, l, i) {
  const u = l ? `${l.id}:${l.status}` : "", d = { revalidateOnFocus: !1, keepPreviousData: !0, onErrorRetry: Cf }, f = on(`ltx:studio:history:${i ?? ""}:${u}`, () => Rt.listRenders(tC, null, i), {
    ...d,
    refreshInterval: _C
  }), m = f.error !== void 0 && f.data === void 0, p = m ? n.map((j) => j.id).filter((j) => j !== l?.id) : [], g = on(p.length > 0 ? `ltx:studio:recent:${p.join(",")}:${u}` : null, () => NC(p), {
    ...d,
    refreshInterval: SC
  }), v = new Map(n.map((j) => [j.id, j])), _ = (j) => l?.id === j ? { kind: "ok", run: l } : g.data?.[j], b = m ? n.map((j) => lC(j, _(j.id))) : (f.data?.runs ?? []).map((j) => aC(j, v.get(j.id))), S = m && !Y0(f.error) ? `History unavailable (${Fa(f.error)}); showing renders started in this browser.` : null;
  return {
    rows: b.map((j) => sC(j, l)),
    source: m ? "local" : "server",
    note: S,
    refresh: () => {
      f.mutate(), g.mutate();
    }
  };
}
function EC({ studioRun: n, deploymentId: l, onOpen: i, savedRerun: u, rerunBlocker: d }) {
  const f = x.useId(), m = jC(n.recent, n.run, l), [p, g] = x.useState([]);
  if (m.rows.length === 0 && !m.note && !u.error && !u.pendingId) return null;
  const v = Date.now(), _ = (b) => g((S) => S.filter((j) => j !== b));
  return /* @__PURE__ */ r.jsxs("section", { className: rC, "aria-labelledby": f, children: [
    /* @__PURE__ */ r.jsx("h2", { id: f, className: `${Hi} ${y0}`, children: "Recent renders" }),
    /* @__PURE__ */ r.jsx("p", { className: Yt, children: "Rerun repeats the saved settings and seed. Your draft stays unchanged." }),
    m.note ? /* @__PURE__ */ r.jsx("p", { className: Yt, children: m.note }) : null,
    u.error ? /* @__PURE__ */ r.jsx(Vn, { tone: "error", children: u.error }) : null,
    u.pendingId ? /* @__PURE__ */ r.jsx("output", { className: Yt, children: "Starting a new render from saved settings…" }) : null,
    /* @__PURE__ */ r.jsx("ul", { className: uC, children: m.rows.map((b) => /* @__PURE__ */ r.jsxs("li", { className: hC, children: [
      /* @__PURE__ */ r.jsxs("div", { className: cC, children: [
        /* @__PURE__ */ r.jsx(wC, { row: b, current: b.id === n.runId, now: v, onOpen: () => i(b) }),
        !b.live && !b.missing && !b.legacy ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Ye.icon,
            "aria-label": `Rerun saved settings for ${b.prompt || b.id}`,
            title: d ?? "Rerun saved settings",
            disabled: d !== null || u.pendingId !== null,
            "aria-busy": u.pendingId === b.id,
            onClick: () => void u.rerun(b.id),
            children: /* @__PURE__ */ r.jsx(Le, { name: "replay" })
          }
        ) : null,
        b.live && b.id !== n.runId && !b.legacy ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Ye.icon,
            "aria-label": `Cancel ${b.prompt || b.id}`,
            onClick: () => g((S) => S.includes(b.id) ? S : [...S, b.id]),
            children: /* @__PURE__ */ r.jsx(Le, { name: "stop_circle" })
          }
        ) : null,
        m.source === "local" && b.id !== n.runId ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Ye.icon,
            "aria-label": `Forget ${b.prompt || b.id}`,
            onClick: () => n.forget(b.id),
            children: /* @__PURE__ */ r.jsx(Le, { name: "close" })
          }
        ) : null
      ] }),
      p.includes(b.id) ? /* @__PURE__ */ r.jsx(TC, { row: b, refresh: m.refresh, onClose: () => _(b.id) }) : null
    ] }, b.id)) })
  ] });
}
function TC({ row: n, refresh: l, onClose: i }) {
  const { id: u } = n, d = x.useCallback(async () => {
    try {
      return await Rt.cancel(u), l(), null;
    } catch (g) {
      return Fa(g);
    }
  }, [u, l]), f = Q0(d, n.live, u), { open: m, state: p } = f;
  return x.useEffect(() => m(), [m]), x.useEffect(() => {
    n.live || i();
  }, [n.live, i]), p.phase === "idle" ? null : /* @__PURE__ */ r.jsx(
    X0,
    {
      keptClock: n.completed > 0 ? Ky(n.completed, n.segments, n.seconds) : null,
      state: p,
      onStop: () => void f.stop(),
      onKeep: () => {
        f.keep(), i();
      }
    }
  );
}
function wC({ row: n, current: l, now: i, onOpen: u }) {
  const d = l || n.missing, f = [
    l ? "watching" : null,
    iC(n),
    n.seconds > 0 ? `${Math.round(n.seconds)} s` : null,
    C2(n.createdAt, i)
  ];
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      className: oC,
      "aria-current": l,
      "aria-disabled": d,
      title: n.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: d ? void 0 : u,
      children: [
        n.thumb ? /* @__PURE__ */ r.jsx("img", { className: Jv, src: n.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ r.jsx("span", { className: Jv, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx(Le, { name: "movie" }) }),
        /* @__PURE__ */ r.jsxs("span", { className: dC, children: [
          /* @__PURE__ */ r.jsx("span", { className: fC, children: n.prompt || "Untitled render" }),
          /* @__PURE__ */ r.jsx("span", { className: mC, children: f.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var RC = "_6rufpa0", CC = "_6rufpa1", MC = "_6rufpa2", AC = "_6rufpa3", OC = "_6rufpa4", DC = "_6rufpa5", kC = "_6rufpa6", zC = "_6rufpa7", UC = "_6rufpa8", LC = "_6rufpa9", BC = "_6rufpaa", qC = "_6rufpab", HC = "_6rufpac", $C = "_6rufpad", GC = "_6rufpae", YC = "_6rufpaf", VC = "_6rufpag", XC = "_6rufpai _6rufpah", W0 = "_6rufpaj _6rufpah", KC = "_6rufpak", FC = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, QC = "_6rufpap", ZC = "_6rufpaq", IC = "_6rufpar", JC = "_6rufpas", WC = "_6rufpat", PC = "_6rufpau", eM = "_6rufpav", tM = "_6rufpaw", P0 = "_6rufpax";
const nM = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function aM(n, l) {
  const i = el(n.segments).map((u) => u.seconds);
  return VT(l, n.segment_count, bf(i, l));
}
function lM(n) {
  const { run: l, studioRun: i, resumeIndex: u, notify: d, onToggleNotify: f, onFocusMonitor: m } = n, p = ct(l.status), g = x.useRef(null), v = Q0(i.cancel, !p, l.id);
  if (v.state.phase !== "idle" && !p)
    return /* @__PURE__ */ r.jsx(
      X0,
      {
        keptClock: l.completed_segments > 0 ? bf(el(l.segments).map((S) => S.seconds), l.completed_segments) : null,
        state: v.state,
        onStop: async () => {
          await v.stop() && m();
        },
        onKeep: () => {
          v.keep(), requestAnimationFrame(() => g.current?.focus());
        }
      }
    );
  const _ = i.resumingIndex !== null, b = !p && d !== "unsupported";
  return u === null && p ? null : /* @__PURE__ */ r.jsxs("div", { className: Rf, children: [
    u !== null ? /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Ye.write,
        "aria-disabled": _,
        "aria-busy": _,
        onClick: _ ? void 0 : () => void i.resume(u).then(m),
        children: [
          /* @__PURE__ */ r.jsx(Le, { name: "play_arrow" }),
          _ ? "Resuming…" : aM(l, u)
        ]
      }
    ) : null,
    p ? null : /* @__PURE__ */ r.jsxs("button", { ref: g, type: "button", className: Ye.danger, onClick: v.open, children: [
      /* @__PURE__ */ r.jsx(Le, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    b ? /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Ye.quiet,
        "aria-pressed": d === "on",
        "aria-disabled": d === "blocked",
        onClick: d === "blocked" ? void 0 : f,
        children: [
          /* @__PURE__ */ r.jsx(Le, { name: d === "on" ? "notifications_active" : "notifications" }),
          nM[d]
        ]
      }
    ) : null
  ] });
}
const ex = "This run did not record its settings, so it cannot be rerun.", sM = "This run uses the legacy LTX path and is view only in this studio.", iM = "The saved runtime is ambiguous. Only explicit LTX-2.5 requests can be rerun here.", rM = "The saved seed is unavailable, so this run cannot be repeated with the same settings.", wd = "The saved settings are incomplete or invalid, so this run cannot be rerun.", uM = "Wait for the original render to finish before rerunning its saved settings.";
function nf(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Za(n) {
  return typeof n == "number" && Number.isFinite(n) && n > 0;
}
function tx(n) {
  if (!ct(n.status)) return uM;
  if (n.runtime_profile && !xs(n.runtime_profile)) return sM;
  const l = n.request;
  if (l == null) return ex;
  if (!nf(l)) return wd;
  if (l.runtime_profile !== h0) return iM;
  if (!Number.isSafeInteger(l.seed) || Number(l.seed) < 0) return rM;
  const i = l.advanced;
  if (i != null && !nf(i)) return wd;
  const u = l.width ?? n.width, d = l.height ?? n.height;
  return typeof l.prompt != "string" || typeof l.quality_preset != "string" || !Za(l.duration_seconds) || !Za(u) || !Za(d) || !Za(n.output_fps) ? wd : null;
}
function cM(n, l = null) {
  const i = tx(n);
  if (i || !n.request) throw new Error(i ?? ex);
  const { deployment_id: u, ...d } = structuredClone(n.request), f = d, m = nf(d.advanced) ? d.advanced : {}, p = { width: d.width ?? n.width, height: d.height ?? n.height };
  return {
    request: d,
    meta: {
      prompt: d.prompt,
      seconds: d.duration_seconds,
      frame: p,
      output: {
        width: Za(m.output_width) ? m.output_width : p.width,
        height: Za(m.output_height) ? m.output_height : p.height,
        fps: Za(f.output_fps) ? f.output_fps : Za(m.output_fps) ? m.output_fps : n.output_fps
      },
      seed: d.seed ?? null,
      thumbSource: l?.startsWith("data:image/") ? l : null
    }
  };
}
function oM(n) {
  let l = null;
  return {
    isPending: () => l !== null,
    cancel: () => {
      l?.abort(), l = null;
    },
    rerun: async (i) => {
      if (l) return !1;
      const u = n.blocked();
      if (u)
        return n.onState({ pendingId: null, error: u }), !1;
      const d = new AbortController();
      l = d, n.onState({ pendingId: i, error: null });
      let f = null, m = !1;
      try {
        const p = await n.getRun(i, d.signal);
        if (d.signal.aborted || l !== d) return !1;
        if (p?.id !== i) throw new Error("The host did not return the selected run's saved settings.");
        const g = cM(p, n.thumbForRun?.(i)), v = n.blocked();
        if (v) throw new Error(v);
        if (d.signal.aborted || l !== d) return !1;
        m = await n.submit(g.request, g.meta), m || (f = "Could not rerun the saved settings. Check the render monitor for details.");
      } catch (p) {
        if (d.signal.aborted || l !== d) return !1;
        f = `Could not rerun saved settings: ${Fa(p)}`;
      } finally {
        l === d && (l = null, n.onState({ pendingId: null, error: f }));
      }
      return m && !d.signal.aborted && n.onStarted?.(), m;
    }
  };
}
function dM({ run: n, recent: l, onReuseSeed: i, onLoadSettings: u, savedRerun: d, rerunBlocker: f }) {
  const m = l?.seconds || n.planned_duration_seconds || n.requested_duration_seconds, p = l?.frame ?? { width: n.width, height: n.height }, g = l?.seed ?? n.request?.seed ?? null, v = l?.prompt || n.request?.prompt || "", _ = tx(n) ?? f;
  return /* @__PURE__ */ r.jsxs("div", { className: Bw, children: [
    l?.thumb ? /* @__PURE__ */ r.jsx("img", { className: Yv, src: l.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ r.jsx("span", { className: Yv, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx(Le, { name: "image" }) }),
    /* @__PURE__ */ r.jsxs("div", { className: qw, children: [
      /* @__PURE__ */ r.jsx("p", { className: Hw, title: v || void 0, children: v || "Prompt not recorded for this run" }),
      /* @__PURE__ */ r.jsxs("span", { className: $w, children: [
        /* @__PURE__ */ r.jsx("span", { children: Bi(m) }),
        /* @__PURE__ */ r.jsx("span", { children: `${p.width}×${p.height}` }),
        g !== null ? /* @__PURE__ */ r.jsx("span", { children: `seed ${g}` }) : null,
        g !== null && i ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Ed, onClick: () => i(g), children: "Reuse this seed" }) : null,
        u ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Ed, onClick: u, children: "Load settings" }) : null,
        ct(n.status) ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Ed,
            disabled: _ !== null || d.pendingId !== null,
            "aria-busy": d.pendingId === n.id,
            title: _ ?? "Start a new render; your draft stays unchanged",
            onClick: () => void d.rerun(n.id),
            children: d.pendingId === n.id ? "Starting rerun…" : "Rerun saved settings"
          }
        ) : null
      ] }),
      ct(n.status) && _ ? /* @__PURE__ */ r.jsx("p", { className: Yt, children: _ }) : null
    ] })
  ] });
}
const Wv = 8;
function fM(n, l) {
  x.useEffect(() => {
    const i = n.current;
    if (!i || l === null) return;
    const u = i.querySelector(`[data-seg="${l}"]`);
    if (!u) return;
    const d = i.getBoundingClientRect(), f = u.getBoundingClientRect();
    f.top < d.top ? i.scrollTop -= d.top - f.top + Wv : f.bottom > d.bottom && (i.scrollTop += f.bottom - d.bottom + Wv);
  }, [n, l]);
}
function mM({ url: n, label: l }) {
  const [i, u] = x.useState(!1);
  return i ? /* @__PURE__ */ r.jsx("span", { className: W0, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ r.jsx(
    "img",
    {
      className: XC,
      src: n,
      alt: l,
      title: l,
      width: 64,
      height: 36,
      loading: "lazy",
      decoding: "async",
      onError: () => u(!0)
    }
  );
}
function hM({ segments: n, resumeIndex: l, resumingIndex: i, focusIndex: u, onResume: d }) {
  const f = x.useRef(null);
  fM(f, u);
  const m = el(n);
  return /* @__PURE__ */ r.jsx("ol", { ref: f, className: YC, "aria-label": "Time ranges", children: n.map((p) => {
    const g = m[p.index], v = wf(p.status), _ = p.index === l, b = IT(p);
    return /* @__PURE__ */ r.jsxs("li", { "data-seg": p.index, className: `${VC} ${FC[v]}`, children: [
      /* @__PURE__ */ r.jsx("span", { className: tl[v], "aria-hidden": "true" }),
      b ? /* @__PURE__ */ r.jsx(mM, { url: b, label: `Last frame of ${g?.label ?? "this range"}` }, b) : /* @__PURE__ */ r.jsx("span", { className: W0, "aria-hidden": "true" }),
      /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${QC}`, "aria-label": g?.ariaLabel, children: g?.label }),
      /* @__PURE__ */ r.jsx("span", { className: ZC, children: p.status.replace(/_/g, " ") }),
      _ ? /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Ye.ghost,
          "aria-disabled": i !== null,
          "aria-busy": i === p.index,
          onClick: i !== null ? void 0 : () => d(p.index),
          children: [
            /* @__PURE__ */ r.jsx(Le, { name: "play_arrow" }),
            i === p.index ? "Resuming…" : `Resume from ${g?.startLabel}`
          ]
        }
      ) : null
    ] }, p.index);
  }) });
}
function pM({ artifactId: n, fileName: l, spec: i, finished: u, notices: d = [], onEdit: f }) {
  const m = oy(n);
  return /* @__PURE__ */ r.jsxs("figure", { className: IC, children: [
    d.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: KC, children: d.map((p) => /* @__PURE__ */ r.jsx(Vn, { tone: "warn", children: p }, p)) }) : null,
    /* @__PURE__ */ r.jsx(
      "video",
      {
        className: JC,
        style: { aspectRatio: `${i.width} / ${i.height}` },
        src: m,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ r.jsxs("figcaption", { className: WC, children: [
      /* @__PURE__ */ r.jsxs("span", { className: PC, children: [
        /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${tM}`, children: l }),
        /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${eM}`, children: [`${i.width}×${i.height} · ${i.fps} fps`, u].filter(Boolean).join(" · ") })
      ] }),
      f ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, onClick: f, children: [
        /* @__PURE__ */ r.jsx(Le, { name: "video_settings" }),
        "Edit clip"
      ] }) : null,
      /* @__PURE__ */ r.jsxs("a", { className: Ye.accent, href: m, download: l, children: [
        /* @__PURE__ */ r.jsx(Le, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function gM(n) {
  const l = n.completed_at ? Date.parse(n.completed_at) : Number.NaN;
  if (!Number.isFinite(l)) return null;
  const i = aw(n), u = `finished ${Bu(l, 0)}`;
  return i === null ? u : `${u} · took ${An(i / 6e4)}`;
}
function vM(n, l, i) {
  const u = l[l.length - 1]?.endS ?? 0;
  if (n.status === "completed") return { label: "length", value: `${Math.round(u)} s` };
  const d = i ?? Gi(n)?.index ?? n.completed_segments, f = l[d]?.label ?? "finishing";
  return { label: ct(n.status) ? "stopped at" : "now", value: f };
}
function yM(n, l) {
  const i = new Map(n.segments.map((u) => [u.index, wf(u.status)]));
  return l.map((u) => {
    const d = i.get(u.index);
    return d === "ok" ? "done" : d === "running" ? "running" : "pending";
  });
}
function xM(n) {
  const { run: l, studioRun: i, estimate: u, signals: d, onFocusMonitor: f, onReuseSeed: m } = n, p = ct(l.status), g = $u(!p), v = Gi(l), _ = QT(v, g), b = D0(l, g, u.segmentMs, u.finishingMs), S = z0(l), j = k0(l).map((A) => ZT(A, l)), T = PT(l), C = ew(l, i.current?.output), $ = l.status === "completed" && l.final_artifact_id ? l.final_artifact_id : null, G = _s(l), V = Math.max(0, Math.min(100, l.progress_percent)), K = el(l.segments), M = vM(l, K, G);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(
      dM,
      {
        run: l,
        recent: i.current,
        onReuseSeed: p ? m : void 0,
        onLoadSettings: n.onLoadSettings,
        savedRerun: n.savedRerun,
        rerunBlocker: n.rerunBlocker
      }
    ),
    /* @__PURE__ */ r.jsxs("div", { className: zC, "aria-live": "polite", children: [
      /* @__PURE__ */ r.jsxs("span", { className: ki, children: [
        /* @__PURE__ */ r.jsx("span", { className: tl[bM(l.status)], "aria-hidden": "true" }),
        l.status.replace(/_/g, " ")
      ] }),
      l.restart_count > 0 ? /* @__PURE__ */ r.jsx("span", { className: ki, children: `recovered ×${l.restart_count} (VRAM)` }) : null
    ] }),
    l.restart_count > 0 ? /* @__PURE__ */ r.jsxs("p", { className: q0, children: [
      `The VRAM supervisor restarted the chain ${l.restart_count} of ${l.max_restart_count || l.restart_count} allowed times`,
      l.last_breach_reason ? `: ${l.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: UC, children: [
      /* @__PURE__ */ r.jsx("span", { className: LC, children: M.label }),
      /* @__PURE__ */ r.jsx("span", { className: `${BC} ${qC}`, children: M.value })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: `${Mt} ${HC}`, children: [
      S ? `step ${S.step}/${S.total}` : null,
      _ !== null ? `${tR(_)} in this range` : null,
      b !== null ? N0(b, g) : null,
      `${$ ? "delivered " : ""}${C.width}×${C.height} · ${C.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ r.jsx("progress", { className: bs, "aria-label": "Render progress", max: 100, value: Math.round(V) }),
    /* @__PURE__ */ r.jsx("div", { className: $C, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("span", { className: GC, style: { width: `${Math.max(2, V)}%` } }) }),
    T ? /* @__PURE__ */ r.jsx(Vn, { tone: "warn", children: T }) : null,
    /* @__PURE__ */ r.jsx(x0, { ranges: K, states: yM(l, K) }),
    l.error_code ? /* @__PURE__ */ r.jsxs(Vn, { tone: "error", children: [
      /* @__PURE__ */ r.jsx("strong", { className: Mt, children: l.error_code }),
      " ",
      l.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ r.jsx(
      lM,
      {
        run: l,
        studioRun: i,
        resumeIndex: G,
        notify: d.notify,
        onToggleNotify: d.toggleNotify,
        onFocusMonitor: f
      }
    ),
    $ ? /* @__PURE__ */ r.jsx(
      pM,
      {
        artifactId: $,
        fileName: Pw(i.current, $),
        spec: C,
        finished: gM(l),
        notices: j,
        onEdit: n.onEditRun ? () => n.onEditRun?.(l.id) : void 0
      }
    ) : j.map((A) => /* @__PURE__ */ r.jsx(Vn, { tone: "warn", children: A }, A)),
    /* @__PURE__ */ r.jsx(
      hM,
      {
        segments: l.segments,
        resumeIndex: G,
        resumingIndex: i.resumingIndex,
        focusIndex: G ?? v?.index ?? null,
        onResume: (A) => void i.resume(A).then(f)
      }
    ),
    p ? /* @__PURE__ */ r.jsx("div", { className: P0, children: /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.quiet, onClick: i.dismiss, children: [
      /* @__PURE__ */ r.jsx(Le, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function bM(n) {
  if (n === "cancelled") return "idle";
  const l = wf(n);
  return l === "idle" && !ct(n) ? "running" : l;
}
function _M(n) {
  const { studioRun: l, plannedSegments: i, headingRef: u } = n, { run: d, runId: f, error: m } = l, p = x.useId();
  return /* @__PURE__ */ r.jsxs("aside", { className: RC, "aria-labelledby": p, children: [
    /* @__PURE__ */ r.jsxs("div", { className: CC, children: [
      /* @__PURE__ */ r.jsx("h2", { id: p, ref: u, tabIndex: -1, className: `${Hi} ${Lw}`, children: "Render monitor" }),
      f ? /* @__PURE__ */ r.jsx("span", { className: `${Mt} ${MC}`, children: f }) : null
    ] }),
    d ? /* @__PURE__ */ r.jsx(
      xM,
      {
        run: d,
        studioRun: l,
        estimate: n.estimate,
        signals: n.signals,
        onFocusMonitor: n.onFocusMonitor,
        onReuseSeed: n.onReuseSeed,
        onLoadSettings: n.onLoadSettings,
        savedRerun: n.savedRerun,
        rerunBlocker: n.rerunBlocker,
        onEditRun: n.onEditRun
      },
      d.id
    ) : /* @__PURE__ */ r.jsx(
      NM,
      {
        plannedSegments: i,
        plannedSeconds: n.plannedSeconds,
        carry: s0(n.joinMode, n.contextFrames),
        loading: f !== null && m === null
      }
    ),
    m ? /* @__PURE__ */ r.jsx(Vn, { tone: "error", children: m }) : null,
    f && !d && m ? /* @__PURE__ */ r.jsxs("div", { className: P0, children: [
      /* @__PURE__ */ r.jsx("button", { type: "button", className: Ye.ghost, onClick: l.refresh, disabled: l.refreshing, "aria-busy": l.refreshing, children: l.refreshing ? "Retrying…" : "Retry" }),
      /* @__PURE__ */ r.jsx("button", { type: "button", className: Ye.quiet, onClick: l.dismiss, children: "Clear" })
    ] }) : null
  ] });
}
function SM(n, l, i) {
  return n <= 1 ? `The next run renders one ${Bi(l)} range.` : `The next run renders in 5 s ranges, each ${i}.`;
}
function NM({ plannedSegments: n, plannedSeconds: l, carry: i, loading: u }) {
  return /* @__PURE__ */ r.jsxs("div", { className: AC, children: [
    /* @__PURE__ */ r.jsx("div", { className: OC, "aria-hidden": "true", children: Array.from({ length: n }, (d, f) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ r.jsx("span", { className: DC }, f)
    )) }),
    /* @__PURE__ */ r.jsx("p", { className: kC, children: u ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ r.jsx("p", { className: Yt, children: u ? "Fetching its status from the host." : SM(n, l, i) })
  ] });
}
var jM = "ozeyh60", EM = "ozeyh61";
function TM(n, l, i) {
  const u = el(n.segments), d = _s(n);
  if (d !== null && qu(d, n.segment_count)) return `${n.status} · every range done · finish available`;
  if (d !== null) return `${n.status} at ${u[d]?.label ?? ""} · resumable`;
  const f = z0(n), m = D0(n, l, i.segmentMs, i.finishingMs);
  return [
    n.segment_count > 0 && n.completed_segments >= n.segment_count ? "finishing" : u[Gi(n)?.index ?? n.completed_segments]?.label,
    f ? `step ${f.step}/${f.total}` : null,
    m !== null ? N0(m, l) : n.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function wM({ run: n, estimate: l, onView: i }) {
  const u = n !== void 0 && !ct(n.status), d = $u(u);
  return !n || !(u || _s(n) !== null) ? null : /* @__PURE__ */ r.jsxs("div", { className: jM, children: [
    /* @__PURE__ */ r.jsx("span", { className: tl[u ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ r.jsx("span", { className: EM, children: TM(n, d, l) }),
    /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, onClick: i, children: [
      /* @__PURE__ */ r.jsx(Le, { name: "south" }),
      "View"
    ] })
  ] });
}
const RM = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function CM(n, l) {
  return n === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${l}).` : "The same seed with the same settings reproduces the same shot.";
}
function MM({ value: n, onChange: l }) {
  const i = x.useId(), u = x.useId(), [d, f] = x.useState(String(n.seed));
  x.useEffect(() => {
    f((b) => Sd(b) === n.seed ? b : String(n.seed));
  }, [n.seed]);
  const p = Sd(d) === null, g = n.seedMode === "new", v = (b) => {
    f(b);
    const S = Sd(b);
    S !== null && S !== n.seed && l({ seed: S });
  }, _ = () => f(String(n.seed));
  return /* @__PURE__ */ r.jsxs("div", { className: xw, children: [
    /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
      /* @__PURE__ */ r.jsx("label", { className: Kt, htmlFor: i, children: "Seed" }),
      /* @__PURE__ */ r.jsxs("div", { className: VE, children: [
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: i,
            className: `${v0} ${bw}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: d,
            disabled: g,
            "aria-invalid": p,
            "aria-describedby": u,
            onChange: (b) => v(b.target.value),
            onBlur: _,
            onKeyDown: (b) => {
              b.key === "Enter" && _();
            }
          }
        ),
        /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            className: Ye.ghost,
            disabled: g,
            onClick: () => l({ seed: o0() }),
            children: [
              /* @__PURE__ */ r.jsx(Le, { name: "casino" }),
              "Randomize"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Qa, children: [
      /* @__PURE__ */ r.jsx("span", { className: Kt, children: "Each render" }),
      /* @__PURE__ */ r.jsx(
        Nn,
        {
          label: "Seed for each render",
          options: RM,
          value: n.seedMode,
          onChange: (b) => l({ seedMode: b })
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx("p", { id: u, className: p && !g ? Sw : _w, children: p && !g ? `Use a whole number from 0 to ${Lu}.` : CM(n.seedMode, n.seed) })
  ] });
}
var AM = "_1qpxnsx0", OM = "_1qpxnsx1", DM = "_1qpxnsx2", kM = "_1qpxnsx3", zM = "_1qpxnsx4", UM = "_1qpxnsx5", LM = "_1qpxnsx6", BM = "_1qpxnsx7", qM = "_1qpxnsx8", HM = "_1qpxnsx9";
const $M = 480;
function Gu(n) {
  if (n === null) return null;
  try {
    const l = globalThis.localStorage?.getItem(Nf), i = l ? JSON.parse(l) : null;
    return i?.artifactId === n && typeof i.dataUrl == "string" ? i : null;
  } catch {
    return null;
  }
}
function GM(n) {
  try {
    globalThis.localStorage?.setItem(Nf, JSON.stringify(n));
  } catch {
  }
}
async function YM(n) {
  const l = await createImageBitmap(n), i = Math.min(1, $M / Math.max(l.width, l.height)), u = document.createElement("canvas");
  u.width = Math.max(1, Math.round(l.width * i)), u.height = Math.max(1, Math.round(l.height * i)), u.getContext("2d")?.drawImage(l, 0, 0, u.width, u.height);
  const d = { dataUrl: u.toDataURL("image/jpeg", 0.82), width: l.width, height: l.height };
  return l.close(), d;
}
function VM(n, l) {
  return new Promise((i) => {
    const u = new Image();
    u.onload = () => {
      const d = Math.min(1, l / Math.max(u.naturalWidth, u.naturalHeight, 1)), f = document.createElement("canvas");
      f.width = Math.max(1, Math.round(u.naturalWidth * d)), f.height = Math.max(1, Math.round(u.naturalHeight * d));
      const m = f.getContext("2d");
      if (!m) return i(null);
      m.drawImage(u, 0, 0, f.width, f.height), i(f.toDataURL("image/jpeg", 0.72));
    }, u.onerror = () => i(null), u.src = n;
  });
}
function XM({ artifactId: n, onChange: l, onDims: i, onUploadingChange: u }) {
  const d = x.useId(), f = x.useRef(null), [m, p] = x.useState(() => Gu(n)), [g, v] = x.useState(!1), _ = x.useRef(!1), b = x.useRef(0), [S, j] = x.useState(null), [T, C] = x.useState(!1), [$, G] = x.useState(null), V = x.useCallback(
    async (se) => {
      if (_.current) return;
      const I = hT(se);
      if (I !== null) {
        j(I);
        return;
      }
      _.current = !0;
      const O = ++b.current;
      v(!0), u?.(!0), j(null);
      try {
        const Q = await YM(se);
        if (O !== b.current) return;
        const J = await Rt.uploadInputImage(se);
        if (O !== b.current) return;
        const ue = { ...Q, artifactId: J.artifact_id, fileName: se.name };
        GM(ue), p(ue), l(J.artifact_id, { width: Q.width, height: Q.height });
      } catch (Q) {
        O === b.current && j(Q instanceof Error ? Q.message : String(Q));
      } finally {
        O === b.current && (_.current = !1, v(!1), u?.(!1));
      }
    },
    [l, u]
  );
  x.useEffect(() => () => {
    b.current += 1;
  }, []), x.useEffect(() => {
    if (!g) return;
    const se = (I) => I.preventDefault();
    return window.addEventListener("beforeunload", se), () => window.removeEventListener("beforeunload", se);
  }, [g]), x.useEffect(() => {
    const se = (I) => {
      if (_.current || pT(I) || gT(f.current)) return;
      const Q = [...I.clipboardData?.items ?? []].find(
        (J) => J.kind === "file" && J.type.startsWith("image/")
      )?.getAsFile();
      Q && (I.preventDefault(), V(Q));
    };
    return window.addEventListener("paste", se), () => window.removeEventListener("paste", se);
  }, [V]);
  const K = (se) => {
    se.preventDefault(), C(!1);
    const I = se.dataTransfer.files?.[0];
    I && V(I);
  }, M = m !== null && m.artifactId === n ? m : null;
  x.useEffect(() => {
    M && i?.({ width: M.width, height: M.height });
  }, [M, i]);
  const A = $?.artifactId === n ? $ : null, P = n && !M && !A?.failed ? Tu(n) : null, ee = M?.dataUrl ?? P, q = M ?? A?.dims ?? null, te = () => {
    _.current || f.current?.click();
  };
  return /* @__PURE__ */ r.jsxs($i, { index: "01", title: "Source", children: [
    /* @__PURE__ */ r.jsx(
      "input",
      {
        ref: f,
        id: d,
        className: bs,
        type: "file",
        tabIndex: -1,
        accept: Eu.join(","),
        disabled: g,
        onChange: (se) => {
          const I = se.target.files?.[0];
          se.target.value = "", I && V(I);
        }
      }
    ),
    /* @__PURE__ */ r.jsxs("div", { className: AM, children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: `${OM} ${ee ? "" : DM} ${T ? kM : ""}`,
          onClick: te,
          disabled: g,
          onDragOver: (se) => {
            se.preventDefault(), _.current || C(!0);
          },
          onDragLeave: () => C(!1),
          onDrop: K,
          "aria-busy": g,
          "aria-label": n ? "Replace source image" : "Upload source image",
          children: ee && n ? /* @__PURE__ */ r.jsx(
            "img",
            {
              className: zM,
              src: ee,
              alt: "",
              onLoad: (se) => {
                if (M) return;
                const I = { width: se.currentTarget.naturalWidth, height: se.currentTarget.naturalHeight };
                G({ artifactId: n, dims: I, failed: !1 }), i?.(I);
              },
              onError: () => G({ artifactId: n, dims: null, failed: !0 })
            }
          ) : /* @__PURE__ */ r.jsxs("span", { className: UM, children: [
            /* @__PURE__ */ r.jsx(Le, { name: n ? "image" : "add_photo_alternate" }),
            /* @__PURE__ */ r.jsx("strong", { children: yT(g, T, n) }),
            /* @__PURE__ */ r.jsx("span", { className: LM, children: "PNG · JPEG · WEBP · drop, paste or click" })
          ] })
        }
      ),
      n ? /* @__PURE__ */ r.jsxs("div", { className: BM, children: [
        /* @__PURE__ */ r.jsxs("span", { className: `${Mt} ${qM}`, title: M ? M.fileName : n, children: [
          M ? M.fileName : n,
          q ? ` · ${q.width}×${q.height}` : ""
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: HM, children: [
          /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, onClick: te, disabled: g, children: [
            /* @__PURE__ */ r.jsx(Le, { name: "image" }),
            "Replace image"
          ] }),
          /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.quiet, disabled: g, onClick: () => {
            _.current || l(null, null);
          }, children: [
            /* @__PURE__ */ r.jsx(Le, { name: "close" }),
            "Remove"
          ] })
        ] })
      ] }) : null
    ] }),
    g ? /* @__PURE__ */ r.jsx("output", { className: Yt, children: "Uploading image…" }) : null,
    S ? /* @__PURE__ */ r.jsx(Vn, { tone: "error", children: S }) : null
  ] });
}
function KM({ readiness: n, joinMode: l, contextFrames: i, viewSwitch: u, embedded: d = !1 }) {
  return /* @__PURE__ */ r.jsxs("header", { className: mR, children: [
    /* @__PURE__ */ r.jsxs("div", { className: hR, children: [
      /* @__PURE__ */ r.jsx("span", { className: Hi, children: d ? "LTX-2.5 · image to video" : "Image to video" }),
      u
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: pR, children: [
      d ? /* @__PURE__ */ r.jsx("h2", { className: Fv, children: "Create video" }) : /* @__PURE__ */ r.jsxs("h1", { className: Fv, children: [
        "LTX-2.5 ",
        /* @__PURE__ */ r.jsx("span", { className: gR, children: "Studio" })
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: vR, children: [
        "Animate one source image into a continuous shot. Render in ",
        pa,
        " s ranges, each",
        " ",
        s0(l, i),
        "."
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(wR, { readiness: n })
  ] });
}
const nx = "LTX studio", ax = "nexus.ltx23.studio.notify";
function af() {
  return typeof Notification > "u" ? null : Notification;
}
function FM() {
  try {
    return globalThis.localStorage?.getItem(ax) === "1";
  } catch {
    return !1;
  }
}
function Pv(n) {
  try {
    globalThis.localStorage?.setItem(ax, n ? "1" : "0");
  } catch {
    return;
  }
}
function ey(n) {
  const l = af();
  return l ? l.permission === "denied" ? "blocked" : n && l.permission === "granted" ? "on" : "off" : "unsupported";
}
function QM(n) {
  const l = x.useRef(null);
  x.useEffect(() => {
    l.current === null && (l.current = document.title), document.title = n ? U0(n, nx) : l.current;
  }, [n]), x.useEffect(
    () => () => {
      l.current !== null && (document.title = l.current);
    },
    []
  );
}
function ZM(n, l) {
  QM(n);
  const [i, u] = x.useState(FM), [, d] = x.useState(0), f = x.useRef(null);
  x.useEffect(() => {
    const p = f.current?.id === n?.id ? f.current?.status : void 0;
    if (f.current = n ? { id: n.id, status: n.status } : null, !n || !nw(p, n.status) || ey(i) !== "on") return;
    const g = af();
    g && new g(`${U0(n, nx)}`, { body: l, tag: `ltx25-${n.id}` });
  }, [n, i, l]);
  const m = x.useCallback(() => {
    const p = af();
    if (p) {
      if (i && p.permission === "granted") {
        Pv(!1), u(!1);
        return;
      }
      p.requestPermission().then((g) => {
        const v = g === "granted";
        Pv(v), u(v), d((_) => _ + 1);
      });
    }
  }, [i]);
  return { notify: ey(i), toggleNotify: m };
}
const lx = "nexus.ltx23.studio.undoLoad";
function mu(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function IM(n) {
  return !mu(n) || !(Number(n.width) > 0) || !(Number(n.height) > 0) ? null : { width: Number(n.width), height: Number(n.height) };
}
function JM(n, l = Vt()) {
  try {
    const i = JSON.parse(hs(lx, n, l) ?? "null");
    return !mu(i) || typeof i.runId != "string" || !mu(i.previous) || !mu(i.previous.state) ? null : {
      runId: i.runId,
      prompt: typeof i.prompt == "string" ? i.prompt : "",
      previous: { state: Sf(i.previous.state), dims: IM(i.previous.dims) },
      failure: null
    };
  } catch {
    return null;
  }
}
function WM(n, l, i = Vt()) {
  const u = n?.previous ? JSON.stringify(n) : null;
  dn(lx, l, u, i);
}
const PM = "Rendered by the legacy LTX-2.3 path, so it is view only here.", eA = "This run did not record its settings, so the form was left as it was.";
function sx(n) {
  return n.runtime_profile && !xs(n.runtime_profile) ? PM : n.request ? null : eA;
}
function tA(n, l, i, u, d) {
  const [f, m] = x.useState(null), [p, g] = x.useState(() => JM(d));
  x.useEffect(() => WM(p, d), [p, d]), x.useEffect(() => {
    if (!f || !n || n.id !== f) return;
    m(null);
    const _ = sx(n), b = n.request?.prompt ?? "";
    if (_ || !n.request) {
      g({ runId: n.id, prompt: b, previous: null, failure: _ });
      return;
    }
    const S = { ...n.request, width: n.request.width ?? n.width, height: n.request.height ?? n.height };
    g({ runId: n.id, prompt: b, previous: { state: l, dims: i }, failure: null }), u(zE(S, l), null);
  }, [f, n, l, i, u]);
  const v = x.useCallback(() => {
    p?.previous && u(p.previous.state, p.previous.dims), g(null);
  }, [p, u]);
  return { notice: p, request: m, undo: v, dismiss: () => g(null) };
}
const Mf = "nexus.ltx23.pendingSubmit", nA = 9 * 6e4, aA = 1e4, lA = 16, sA = 16;
function iA() {
  return [...globalThis.crypto.getRandomValues(new Uint8Array(lA))].map((l) => l.toString(sA).padStart(2, "0")).join("");
}
function ix(n, l) {
  try {
    const i = JSON.parse(hs(Mf, n, l) ?? "null");
    return typeof i?.key == "string" && typeof i.body == "string" && typeof i.at == "number" ? i : null;
  } catch {
    return null;
  }
}
function rA(n, l, i, u = Vt()) {
  const d = ix(l, u);
  if (d !== null && d.body === n && i - d.at < nA)
    return d.key;
  const m = iA();
  return dn(Mf, l, JSON.stringify({ key: m, body: n, at: i }), u), m;
}
function lf(n, l = Vt()) {
  dn(Mf, n, null, l);
}
function uA(n, l, i = Vt()) {
  const u = ix(n, i);
  return u !== null && l - u.at < aA;
}
function Af(n) {
  return n instanceof Error && /^4\d\d\b/.test(n.message);
}
async function rx(n, l) {
  const i = rA(JSON.stringify(n), l, Date.now());
  try {
    const u = await Rt.createRender(n, l, i);
    return lf(l), u;
  } catch (u) {
    throw Af(u) && lf(l), u;
  }
}
function cA(n) {
  const [l, i] = x.useState(() => Kv(void 0, n)), u = x.useRef(l), d = x.useCallback(
    (g) => {
      const v = g(Jw(u.current, Kv(void 0, n)));
      u.current = v, Ww(v, void 0, n), i(v);
    },
    [n]
  ), f = x.useCallback((g) => d((v) => G0(v, g)), [d]), m = x.useCallback(
    (g, v) => d((_) => Zw(_, g, v)),
    [d]
  ), p = x.useCallback((g) => d((v) => Iw(v, g)), [d]);
  return { list: l, record: f, patch: m, forget: p };
}
const oA = 15e3, dA = 1e3;
function fA(n, l) {
  return n ? dA : l ? J0 : oA;
}
function ux(n) {
  const { scope: l, runId: i, run: u, pollError: d, paused: f, accepts: m, watch: p } = n, [g, v] = x.useState(i !== null), [_, b] = x.useState(!0), [S, j] = x.useState(!1);
  x.useEffect(() => {
    if (!g)
      return;
    const V = vC(u, d, l);
    V !== "wait" && (v(!1), V === "drop" && p(null), u && !ct(u.status) && b(!1));
  }, [g, u, d, l, p]);
  const T = u !== void 0 && ct(u.status), C = !f && (i === null || _ && T);
  x.useEffect(() => {
    if (!C)
      return;
    let V = !1, K;
    const M = async () => {
      let A = null, P = !1;
      try {
        A = await bC(Rt, l, m, Date.now());
      } catch (q) {
        P = !Yi(q);
      }
      if (V)
        return;
      if (A) {
        lf(l), b(!1), j(!0), p(A.id);
        return;
      }
      const ee = uA(l, Date.now());
      !ee && !P && (j(!0), b(!1)), K = window.setTimeout(() => void M(), fA(ee, P));
    };
    return M(), () => {
      V = !0, window.clearTimeout(K);
    };
  }, [C, l, m, p]);
  const $ = x.useCallback(() => {
    j(!1), b(!0);
  }, []), G = x.useCallback(() => {
    v(!1), b(!1);
  }, []);
  return { checking: C && !S, lookAgain: $, settle: G };
}
const mA = 15e3, hA = 96, pA = (n) => xs(n.runtime_profile);
function gA(n = null) {
  const [l, i] = x.useState(() => L0(n)), [u, d] = x.useState(!1), [f, m] = x.useState(null), p = x.useRef(!1), g = x.useRef(!1), v = x.useRef(!1), [_, b] = x.useState(!1), [S, j] = x.useState(null), [T, C] = x.useState(0), $ = cA(n), { data: G, error: V, mutate: K } = on(
    YT(l, T),
    () => Rt.getRender(l ?? ""),
    { refreshInterval: GT, refreshWhenHidden: !0, onErrorRetry: Cf, keepPreviousData: !0 }
  ), M = G && G.id === l ? G : void 0, A = M?.segment_count;
  x.useEffect(() => B0(l, n), [l, n]);
  const P = ux({
    scope: n,
    runId: l,
    run: M,
    pollError: V,
    paused: u,
    accepts: pA,
    watch: i
  }), { settle: ee, lookAgain: q } = P, te = x.useRef(null);
  x.useEffect(() => {
    if (M) {
      if (ct(M.status)) {
        te.current = M.id;
        return;
      }
      te.current === M.id && (te.current = null, C((W) => W + 1));
    }
  }, [M]), x.useEffect(() => {
    if (f === null) return;
    if (M && !ct(M.status)) {
      g.current = !1, m(null);
      return;
    }
    const W = window.setTimeout(() => {
      g.current = !1, m(null);
    }, mA);
    return () => window.clearTimeout(W);
  }, [M, f]);
  const { record: se, patch: I, list: O } = $, Q = x.useRef(null);
  x.useEffect(() => {
    !M || Q.current === M.id || !I0(M, n) || (Q.current = M.id, O.some((W) => W.id === M.id) || se(Xv(M)));
  }, [M, O, se, n]);
  const J = x.useCallback(
    async (W, ce) => {
      if (p.current) return !1;
      p.current = !0, d(!0), j(null);
      try {
        const le = await rx(W, n), { thumbSource: de, ...re } = ce;
        return se({ ...re, prompt: Hu(re.prompt), id: le.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), ee(), i(le.id), de && VM(de, hA).then((be) => be && I(le.id, { thumb: be })), !0;
      } catch (le) {
        return j(`Could not start the render: ${Fa(le)}`), Af(le) || q(), !1;
      } finally {
        p.current = !1, d(!1);
      }
    },
    [se, I, n, ee, q]
  ), ue = x.useCallback(async () => {
    if (!l) return "No render is being watched.";
    j(null);
    try {
      return await Rt.cancel(l), K(), null;
    } catch (W) {
      return Fa(W);
    }
  }, [l, K]), R = x.useCallback(
    async (W) => {
      if (!(!l || g.current)) {
        g.current = !0, m(W), j(null);
        try {
          await Rt.retrySegment(l, W), C((ce) => ce + 1);
        } catch (ce) {
          const le = A !== void 0 && qu(W, A);
          le && Fa(ce).startsWith("409") ? j(XT) : j(`${le ? "Finish" : "Resume"} failed: ${Fa(ce)}`), g.current = !1, m(null);
        }
      }
    },
    [l, A]
  ), Y = x.useCallback((W) => {
    g.current = !1, m(null), j(null), ee(), i(W), C((ce) => ce + 1);
  }, [ee]), ie = x.useCallback(() => {
    i(null), j(null);
  }, []), ye = x.useCallback(() => {
    !l || v.current || (v.current = !0, b(!0), j(null), K().catch(() => {
    }).finally(() => {
      v.current = !1, b(!1);
    }));
  }, [l, K]), N = O.find((W) => W.id === l) ?? (M ? Xv(M) : null), L = M === void 0 ? !Yi(V) : !ct(M.status), ae = V && !M ? `Could not load render ${l}: ${Fa(V)}` : null;
  return {
    runId: l,
    run: M,
    current: N,
    recent: O,
    submitting: u,
    resumingIndex: f,
    error: S ?? ae,
    busy: u || l !== null && L,
    checking: P.checking,
    refreshing: _,
    refresh: ye,
    submit: J,
    cancel: ue,
    resume: R,
    attach: Y,
    forget: $.forget,
    dismiss: ie
  };
}
function vA(n) {
  const l = x.useRef(n);
  l.current = n;
  const [i, u] = x.useState({ pendingId: null, error: null }), d = x.useRef(null);
  d.current || (d.current = oM({
    getRun: (m, p) => Rt.getRender(m, p),
    submit: (m, p) => l.current.submit(m, p),
    blocked: () => l.current.blocked(),
    onStarted: () => l.current.onStarted?.(),
    thumbForRun: (m) => l.current.thumbForRun?.(m) ?? null,
    onState: u
  }));
  const f = d.current;
  return x.useEffect(() => () => f.cancel(), [f]), { ...i, rerun: f.rerun, isPending: f.isPending };
}
const yA = 6e4;
function Of(n) {
  return (n.low + n.high) / 2 * yA;
}
function cx(n, l) {
  return n > 0 ? Of(l) / n : 0;
}
function xA(n, l) {
  const i = qi(n.durationSeconds), u = gf(n.aspect, n.tier, l, n.customRatio), d = u0(n, u), f = d.upscaled, m = Iy(i.segmentCount, {
    weightedSegments: i.weightedSegments,
    rife: n.rife,
    upscale: f,
    frame: u,
    delivered: { width: d.width, height: d.height },
    outputFps: n.outputFps,
    upscaleTarget: n.upscaleTarget,
    joinMode: n.joinMode
  }), p = [
    Bi(i.actualSeconds),
    `${d.width}×${d.height} @ ${d.fps} fps${u.tier === "draft" ? " draft" : ""}`
  ].join(" · ");
  return {
    plan: i,
    frame: u,
    spec: d,
    phases: m,
    eta: m.total,
    extendCost: Kj(i.segmentCount, u),
    upscaleOn: f,
    segmentMs: cx(i.segmentCount, m.segments),
    finishingMs: Of(m.finishing),
    summary: p
  };
}
const bA = 2160;
function _A(n, l) {
  const i = l?.frame ?? { width: n.width, height: n.height }, u = l?.output ?? { width: n.width, height: n.height, fps: n.output_fps }, d = u.width !== i.width || u.height !== i.height, f = el(n.segments ?? []), m = f.length === n.segment_count ? Xy(f) : n.segment_count, p = Iy(n.segment_count, {
    weightedSegments: m,
    rife: u.fps > Pa,
    upscale: d,
    frame: i,
    delivered: { width: u.width, height: u.height },
    outputFps: u.fps,
    upscaleTarget: Math.min(u.width, u.height) >= bA ? "2160p" : "1080p",
    joinMode: n.request?.advanced?.join_mode ?? _f
  });
  return { segmentMs: cx(n.segment_count, p.segments), finishingMs: Of(p.finishing) };
}
function SA(n, l, i) {
  const u = [];
  return i ? ["Rendering · edits here apply to the next render"] : (n.imageArtifactId || u.push("Add a source image to generate"), n.prompt.trim() || u.push("Write a prompt"), l === "missing" && u.push("Install the runtime"), l === "installing" && u.push("Runtime is installing"), u);
}
function NA(n, l) {
  return n.aspect !== "auto" || n.imageArtifactId === null || l !== null ? null : "Reading the source image size · if this stays, replace the image or choose an aspect";
}
function jA(n, l) {
  return n === "degraded" ? `Runtime reports: ${l || "unhealthy"}. The render may fail.` : n === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function EA(n, l, i, u) {
  const d = JT(n);
  if (l || !n || d.kind !== "resume") return null;
  const f = i === "missing" ? "Install the runtime to resume" : i === "installing" ? "Runtime is installing" : null, m = el(n.segments), p = m[d.index]?.label ?? "";
  return {
    index: d.index,
    finalize: qu(d.index, n.segment_count),
    finished: n.completed_segments,
    from: bf(m.map((g) => g.seconds), d.index),
    range: p,
    pending: u !== null,
    blocked: f
  };
}
const TA = 3e4, ox = "Wait for the source image to finish uploading", sf = "Checking for a render that is already running", wA = "This browser is not storing the form, so a refresh would lose your changes.", dx = "Starting a new render from saved settings…";
function RA(n) {
  return n === null ? null : Gu(n)?.dataUrl ?? Tu(n);
}
function ty(n) {
  const l = Gu(n);
  return l ? { width: l.width, height: l.height } : null;
}
function CA(n, l, i) {
  return n ? ox : l ? dx : i ? sf : null;
}
function MA({ viewSwitch: n, deploymentId: l = null, embedded: i = !1, onEditRun: u }) {
  const [d, f] = x.useState(() => EE(void 0, l)), [m, p] = x.useState(() => ty(d.imageArtifactId)), g = jR(), v = gA(l), _ = ZM(v.run, v.current?.prompt || "LTX-2.5 render"), b = x.useRef(null), S = $u(!0, TA), [j, T] = x.useState(null), [C, $] = x.useState(!1), G = x.useRef(!1), V = x.useCallback((re) => {
    G.current = re, $(re);
  }, []), K = x.useCallback((re) => {
    const be = b.current;
    be && (be.focus({ preventScroll: !0 }), re && be.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), M = v.busy || v.resumingIndex !== null ? "Wait for the current render to finish" : v.checking ? sf : g.state === "missing" ? "Install the runtime to rerun" : g.state === "installing" ? "Runtime is installing" : null, A = vA({
    submit: v.submit,
    blocked: () => M,
    onStarted: () => K(!0),
    thumbForRun: (re) => v.recent.find((be) => be.id === re)?.thumb ?? null
  }), [P, ee] = x.useState(!0);
  x.useEffect(() => ee(p0(d, void 0, l)), [d, l]);
  const q = x.useCallback((re) => f((be) => ({ ...be, ...re })), []), te = x.useCallback((re, be) => {
    const At = re.imageArtifactId === d.imageArtifactId ? m : ty(re.imageArtifactId);
    f(re), p(be ?? At);
  }, [d.imageArtifactId, m]), se = tA(v.run, d, m, te, l), { attach: I } = v, { request: O } = se, Q = x.useCallback((re) => I(re.id), [I]), J = v.run, ue = J && !C && !sx(J) ? () => {
    G.current || O(J.id);
  } : void 0, R = xA(d, m), { frame: Y, spec: ie } = R, ye = x.useMemo(() => RA(d.imageArtifactId), [d.imageArtifactId]), ne = NA(d, m), N = A.pendingId ? [dx] : [
    ...SA(d, g.state, v.busy),
    ...C ? [ox] : [],
    ...v.checking ? [sf] : [],
    ...ne && !C ? [ne] : [],
    ...j ? [j] : []
  ], L = EA(v.run, v.busy, g.state, v.resumingIndex), ae = CA(C, A.pendingId !== null, v.checking), W = L && ae ? { ...L, blocked: ae } : L, ce = v.run ? _A(v.run, v.current) : { segmentMs: R.segmentMs, finishingMs: R.finishingMs }, le = x.useCallback(async () => {
    if (A.isPending() || G.current || N.length > 0 || v.submitting) return;
    const re = uE(d);
    re !== d.seed && q({ seed: re });
    const { plan: be } = R;
    await v.submit(SE({ ...d, seed: re }, m), {
      prompt: d.prompt,
      seconds: be.actualSeconds,
      frame: { width: Y.width, height: Y.height },
      output: { width: ie.width, height: ie.height, fps: ie.fps },
      seed: re,
      thumbSource: Gu(d.imageArtifactId)?.dataUrl ?? null
    }) && K(!1);
  }, [N.length, R, K, Y, q, A, m, ie, d, v]), de = x.useCallback(() => {
    A.isPending() || G.current || !W || W.pending || W.blocked || v.resume(W.index).then(() => K(!1));
  }, [K, W, A, v]);
  return /* @__PURE__ */ r.jsxs("div", { className: g0, children: [
    /* @__PURE__ */ r.jsx(
      KM,
      {
        readiness: g,
        joinMode: d.joinMode,
        contextFrames: d.extendContextFrames,
        viewSwitch: n,
        embedded: i
      }
    ),
    /* @__PURE__ */ r.jsx(wM, { run: v.run, estimate: ce, onView: () => K(!0) }),
    /* @__PURE__ */ r.jsxs("div", { className: LE, children: [
      /* @__PURE__ */ r.jsxs("div", { className: BE, children: [
        se.notice ? /* @__PURE__ */ r.jsx(
          eR,
          {
            notice: se.notice,
            onUndo: () => {
              G.current || se.undo();
            },
            onDismiss: se.dismiss,
            undoDisabled: C
          }
        ) : null,
        P ? null : /* @__PURE__ */ r.jsx(Vn, { tone: "warn", children: wA }),
        /* @__PURE__ */ r.jsx(
          XM,
          {
            artifactId: d.imageArtifactId,
            onChange: (re, be) => {
              p(be), q({ imageArtifactId: re });
            },
            onDims: p,
            onUploadingChange: V
          }
        ),
        /* @__PURE__ */ r.jsx(
          XR,
          {
            prompt: d.prompt,
            overrides: d.overrides,
            segmentCount: R.plan.segmentCount,
            ranges: R.plan.ranges,
            onPrompt: (re) => q({ prompt: re }),
            onOverrides: (re) => q({ overrides: re }),
            onSubmitShortcut: W ? de : () => void le(),
            shortcutAction: W ? W.finalize ? "Finalize" : "Resume" : "Generate"
          }
        ),
        /* @__PURE__ */ r.jsx(
          wT,
          {
            value: d,
            frame: Y,
            spec: ie,
            source: m,
            imageUrl: ye,
            segmentCount: R.plan.segmentCount,
            onChange: q,
            onInvalid: T
          }
        ),
        /* @__PURE__ */ r.jsxs(
          zw,
          {
            durationSeconds: d.durationSeconds,
            phases: R.phases,
            now: S,
            onDuration: (re) => q({ durationSeconds: re }),
            children: [
              /* @__PURE__ */ r.jsx(
                Dw,
                {
                  recipe: Jj(d),
                  segmentCount: R.plan.segmentCount,
                  extendCost: R.extendCost,
                  onChange: (re) => q(Pj(re))
                }
              ),
              /* @__PURE__ */ r.jsx(MM, { value: d, onChange: q })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx(
          dR,
          {
            value: d,
            frame: Y,
            spec: ie,
            segmentCount: R.plan.segmentCount,
            eta: _0(R.eta, R.phases.finishing),
            onChange: q
          }
        ),
        /* @__PURE__ */ r.jsx(T2, { value: d, onChange: q }),
        /* @__PURE__ */ r.jsx(
          ow,
          {
            summary: R.summary,
            eta: S0(R.eta, S, R.phases.finishing),
            blockers: N,
            warning: jA(g.state, g.summary?.status_message),
            submitting: v.submitting,
            resume: W,
            onGenerate: () => void le(),
            onResume: de
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: qE, children: [
        /* @__PURE__ */ r.jsx(
          _M,
          {
            studioRun: v,
            plannedSegments: R.plan.segmentCount,
            plannedSeconds: R.plan.actualSeconds,
            joinMode: d.joinMode,
            contextFrames: d.extendContextFrames,
            estimate: ce,
            signals: _,
            headingRef: b,
            onFocusMonitor: () => K(!1),
            onReuseSeed: (re) => q({ seed: re, seedMode: "keep" }),
            onLoadSettings: ue,
            savedRerun: A,
            rerunBlocker: M,
            onEditRun: u
          }
        ),
        /* @__PURE__ */ r.jsx(EC, { studioRun: v, deploymentId: l, onOpen: Q, savedRerun: A, rerunBlocker: M })
      ] })
    ] })
  ] });
}
var AA = "ozy5by0", OA = "ozy5by1", DA = "ozy5by2", kA = "ozy5by3", zA = "ozy5by4";
class UA extends x.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(l) {
    return { error: l instanceof Error ? l : new Error(String(l)) };
  }
  componentDidCatch(l, i) {
    console.error("LTX-2.5 studio crashed", l, i.componentStack);
  }
  reset = () => {
    p0(ft, void 0, this.props.deploymentId) ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: l, resetFailed: i } = this.state;
    return l ? /* @__PURE__ */ r.jsx("div", { className: g0, children: /* @__PURE__ */ r.jsxs("section", { className: AA, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ r.jsx("span", { className: Hi, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ r.jsx("h1", { id: "ltx25-studio-crash-title", className: OA, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ r.jsx("p", { className: DA, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ r.jsx("pre", { className: kA, children: l.message || l.name }),
      i ? /* @__PURE__ */ r.jsx("p", { className: Yt, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: zA, children: [
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.accent, onClick: this.reset, children: [
          /* @__PURE__ */ r.jsx(Le, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Ye.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ r.jsx(Le, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
var LA = "ff5d600", BA = "ff5d601";
const fx = "nexus.ltx23.view";
function qA() {
  try {
    const n = globalThis.localStorage?.getItem(fx);
    return n === "legacy" || n === "editor" ? n : "studio";
  } catch {
    return "studio";
  }
}
function HA(n) {
  try {
    globalThis.localStorage?.setItem(fx, n);
  } catch {
  }
}
const gi = [
  { id: "studio", label: "Generate", icon: "movie" },
  { id: "editor", label: "Edit", icon: "video_settings" },
  { id: "legacy", label: "Legacy", icon: "history" }
];
function $A({ view: n, onChange: l, idPrefix: i }) {
  const u = (d, f) => {
    const m = d.key === "ArrowRight" ? 1 : d.key === "ArrowLeft" ? -1 : 0, p = d.key === "Home" ? 0 : d.key === "End" ? gi.length - 1 : m ? (f + m + gi.length) % gi.length : null;
    if (p === null) return;
    d.preventDefault();
    const g = gi[p];
    g && (l(g.id), d.currentTarget.parentElement?.querySelectorAll("[role=tab]")[p]?.focus());
  };
  return /* @__PURE__ */ r.jsx("div", { role: "tablist", "aria-label": "LTX workspace", className: LA, children: gi.map((d, f) => /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      role: "tab",
      id: `${i}-tab-${d.id}`,
      "aria-controls": `${i}-panel-${d.id}`,
      "aria-selected": n === d.id,
      tabIndex: n === d.id ? 0 : -1,
      className: BA,
      onClick: () => l(d.id),
      onKeyDown: (m) => u(m, f),
      children: [
        /* @__PURE__ */ r.jsx(Le, { name: d.icon }),
        d.label
      ]
    },
    d.id
  )) });
}
const mx = "nexus.ltx23.legacy.draft.v1", GA = ["auto", "rtx50-ltx25-nvfp4", "rtx50-nvfp4", "rtx50-fp8", "rtx40-fp8"], YA = ["draft", "balanced_16gb", "quality_16gb", "high"], VA = 1, XA = 300;
function Yu(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function zi(n) {
  return typeof n == "number" && Number.isFinite(n);
}
function KA(n) {
  return zi(n) || typeof n == "string" || typeof n == "boolean" || Yu(n);
}
function FA(n) {
  return Array.isArray(n) ? n.filter(Yu).map((l) => ({
    prompt: typeof l.prompt == "string" ? l.prompt : "",
    ...zi(l.duration_seconds) ? { duration_seconds: l.duration_seconds } : {},
    ...zi(l.seed) ? { seed: l.seed } : {}
  })) : [];
}
function QA(n) {
  if (!Yu(n))
    return null;
  const l = Object.entries(n).filter(([, i]) => KA(i));
  return l.length === 0 ? null : Object.fromEntries(l);
}
function ZA(n) {
  const i = ["negative_prompt", "style_prompt", "character_prompt", "input_image_artifact_id"].filter((u) => typeof n[u] == "string" && n[u] !== "");
  return Object.fromEntries(i.map((u) => [u, n[u]]));
}
function IA(n, l) {
  if (!Yu(n))
    return l;
  const i = FA(n.scenes), u = QA(n.advanced), d = zi(n.duration_seconds) ? n.duration_seconds : l.duration_seconds, f = GA.includes(n.runtime_profile) ? n.runtime_profile : l.runtime_profile, m = YA.includes(n.quality_preset) ? n.quality_preset : l.quality_preset;
  return {
    ...l,
    ...ZA(n),
    prompt: typeof n.prompt == "string" ? n.prompt : l.prompt,
    duration_seconds: Math.min(XA, Math.max(VA, d)),
    runtime_profile: f,
    quality_preset: m,
    ...zi(n.seed) ? { seed: n.seed } : {},
    ...i.length > 0 ? { scenes: i } : {},
    ...u ? { advanced: u } : {}
  };
}
function JA(n, l, i = Vt()) {
  try {
    return IA(JSON.parse(hs(mx, l, i) ?? "null"), n);
  } catch {
    return n;
  }
}
function WA(n, l, i = Vt()) {
  return dn(mx, l, JSON.stringify(n), i);
}
const PA = (n) => !xs(n.runtime_profile), e3 = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function t3({ deploymentId: n = null, embedded: l = !1, onViewChange: i } = {}) {
  const [u, d] = x.useState(qA), [f, m] = x.useState(() => /* @__PURE__ */ new Set([u])), [p, g] = x.useState(null), v = x.useId();
  x.useEffect(() => i?.(u), [i, u]);
  const _ = x.useCallback((S) => {
    HA(S), m((j) => /* @__PURE__ */ new Set([...j, S])), d(S);
  }, []), b = x.useCallback((S) => {
    g(S), _("editor");
  }, [_]);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx($A, { view: u, onChange: _, idPrefix: v }),
    /* @__PURE__ */ r.jsx("div", { role: "tabpanel", id: `${v}-panel-studio`, "aria-labelledby": `${v}-tab-studio`, hidden: u !== "studio", children: f.has("studio") ? /* @__PURE__ */ r.jsx(UA, { deploymentId: n, onOpenLegacy: () => _("legacy"), children: /* @__PURE__ */ r.jsx(MA, { deploymentId: n, embedded: l, onEditRun: b }) }) : null }),
    /* @__PURE__ */ r.jsx("div", { role: "tabpanel", id: `${v}-panel-editor`, "aria-labelledby": `${v}-tab-editor`, hidden: u !== "editor", children: f.has("editor") ? /* @__PURE__ */ r.jsx(hj, { children: /* @__PURE__ */ r.jsx(fj, { deploymentId: n, embedded: l, active: u === "editor", importRunId: p, onImportedRun: () => g(null) }) }, n ?? "global") : null }),
    /* @__PURE__ */ r.jsx("div", { role: "tabpanel", id: `${v}-panel-legacy`, "aria-labelledby": `${v}-tab-legacy`, hidden: u !== "legacy", children: f.has("legacy") ? /* @__PURE__ */ r.jsx(n3, { deploymentId: n, active: u === "legacy" }) : null })
  ] });
}
function n3({ deploymentId: n, active: l }) {
  const [i, u] = x.useState(() => JA(e3, n));
  x.useEffect(() => {
    WA(i, n);
  }, [i, n]);
  const [d, f] = x.useState(null), [m, p] = x.useState(null), [g, v] = x.useState(!1), [_, b] = x.useState(() => L0(n, qv));
  x.useEffect(() => B0(_, n, qv), [_, n]);
  const [S, j] = x.useState(null), [T, C] = x.useState(!1), [$, G] = x.useState(!1), [V, K] = x.useState(
    null
  ), [M, A] = x.useState(null), { data: P } = on(
    "ltx:runtime-profiles",
    () => Rt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: ee, error: q, mutate: te } = on(
    _ ? `ltx:renders:${_}` : null,
    () => _ ? Rt.getRender(_) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (Y) => Y ? Y.status === "completed" || Y.status === "failed" || Y.status === "cancelled" ? 0 : 2e3 : 1e3,
      onErrorRetry: Cf
    }
  ), { checking: se, settle: I, lookAgain: O } = ux({
    scope: n,
    runId: _,
    run: ee ?? void 0,
    pollError: q,
    paused: T,
    accepts: PA,
    watch: b
  }), Q = x.useCallback(async () => {
    v(!0), p(null);
    try {
      const Y = await Rt.plan(i);
      f(Y);
    } catch (Y) {
      p(Y instanceof Error ? Y.message : String(Y)), f(null);
    } finally {
      v(!1);
    }
  }, [i]), J = x.useCallback(async () => {
    C(!0), j(null);
    try {
      const Y = await rx(i, n);
      I(), b(Y.id), te();
    } catch (Y) {
      j(Y instanceof Error ? Y.message : String(Y)), Af(Y) || O();
    } finally {
      C(!1);
    }
  }, [i, te, n, I, O]), ue = x.useCallback(async () => {
    if (!(!_ || $)) {
      G(!0), j(null);
      try {
        await Rt.cancel(_), te();
      } catch (Y) {
        j(
          `Cancel failed: ${Y instanceof Error ? Y.message : String(Y)}`
        );
      } finally {
        G(!1);
      }
    }
  }, [_, $, te]), R = x.useCallback(
    async (Y) => {
      if (!(!_ || V !== null)) {
        K(Y), A(null);
        try {
          await Rt.retrySegment(_, Y), te();
        } catch (ie) {
          A(
            `Retry of segment ${Y + 1} failed: ${ie instanceof Error ? ie.message : String(ie)}`
          );
        } finally {
          K(null);
        }
      }
    },
    [_, V, te]
  );
  return /* @__PURE__ */ r.jsxs("div", { className: C_, children: [
    /* @__PURE__ */ r.jsx("div", { className: F_, children: /* @__PURE__ */ r.jsx(
      a3,
      {
        draft: i,
        onChange: u,
        profiles: P ?? [],
        onPlan: Q,
        onSubmit: J,
        planning: g,
        submitting: T,
        checking: se,
        active: l,
        plan: d,
        planError: m,
        submitError: S
      }
    ) }),
    /* @__PURE__ */ r.jsx(
      m3,
      {
        run: ee ?? null,
        onCancel: ue,
        cancelling: $,
        onRetrySegment: R,
        retryingSegmentIndex: V,
        retryError: M
      }
    )
  ] });
}
function a3({
  draft: n,
  onChange: l,
  profiles: i,
  onPlan: u,
  onSubmit: d,
  planning: f,
  submitting: m,
  checking: p,
  active: g,
  plan: v,
  planError: _,
  submitError: b
}) {
  const S = x.useCallback(
    (T, C) => l(($) => ({ ...$, [T]: C })),
    [l]
  ), j = x.useCallback(
    (T) => {
      T.preventDefault(), !(m || p || n.prompt.trim().length === 0) && d();
    },
    [m, p, n.prompt, d]
  );
  return /* @__PURE__ */ r.jsxs("form", { className: ji, onSubmit: j, noValidate: !0, children: [
    /* @__PURE__ */ r.jsx("h2", { className: pu, children: "Legacy generator" }),
    /* @__PURE__ */ r.jsx("p", { className: M_, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ r.jsx("div", { className: ke, children: /* @__PURE__ */ r.jsx(
      l3,
      {
        artifactId: n.input_image_artifact_id,
        active: g,
        onChange: (T) => S("input_image_artifact_id", T)
      }
    ) }),
    /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
      /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-prompt", children: "Prompt" }),
      /* @__PURE__ */ r.jsx(
        "textarea",
        {
          id: "ltx-prompt",
          className: dy,
          value: n.prompt,
          onChange: (T) => S("prompt", T.target.value),
          placeholder: "describe the scene…"
        }
      )
    ] }),
    pj(n) && /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
      /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-neg", children: "Negative prompt (optional)" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: "ltx-neg",
          className: Pe,
          value: n.negative_prompt ?? "",
          onChange: (T) => S(
            "negative_prompt",
            T.target.value.length > 0 ? T.target.value : void 0
          ),
          placeholder: "flicker, watermark, distortion…"
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
      /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-character", children: "Character anchor (optional)" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: "ltx-character",
          className: Pe,
          value: n.character_prompt ?? "",
          onChange: (T) => S(
            "character_prompt",
            T.target.value.length > 0 ? T.target.value : void 0
          ),
          placeholder: "a woman in a red coat, short black hair, brown eyes"
        }
      ),
      /* @__PURE__ */ r.jsx("span", { className: _e, children: "Prepended to every scene's prompt; combined with image conditioning to keep characters consistent across cuts." })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
      /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-style", children: "Style anchor (optional)" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: "ltx-style",
          className: Pe,
          value: n.style_prompt ?? "",
          onChange: (T) => S(
            "style_prompt",
            T.target.value.length > 0 ? T.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ r.jsx("span", { className: _e, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ r.jsx(c3, { draft: n, update: S }),
    /* @__PURE__ */ r.jsxs("div", { className: Ei, children: [
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-duration",
            className: Pe,
            type: "number",
            min: 1,
            max: 300,
            value: n.duration_seconds,
            onChange: (T) => {
              const C = Number(T.target.value);
              Number.isFinite(C) && S(
                "duration_seconds",
                Math.max(1, Math.min(300, C))
              );
            }
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-seed", children: "Seed (optional)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-seed",
            className: Pe,
            type: "number",
            value: n.seed ?? "",
            onChange: (T) => {
              const C = T.target.value;
              if (C === "") {
                S("seed", void 0);
                return;
              }
              const $ = Number(C);
              Number.isFinite($) && S("seed", $);
            },
            placeholder: "leave blank for random"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Ei, children: [
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-runtime", children: "Runtime" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-runtime",
            className: Qg,
            value: n.runtime_profile,
            onChange: (T) => S(
              "runtime_profile",
              T.target.value
            ),
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "auto", children: "Auto (recommended)" }),
              /* @__PURE__ */ r.jsx("option", { value: "rtx40-fp8", children: "RTX 40 FP8" }),
              /* @__PURE__ */ r.jsx("option", { value: "rtx50-fp8", children: "RTX 50 FP8 (Blackwell)" }),
              /* @__PURE__ */ r.jsx("option", { value: "rtx50-ltx25-nvfp4", children: "RTX 50 LTX-2.5 NVFP4 (Blackwell)" }),
              /* @__PURE__ */ r.jsx("option", { value: "rtx50-nvfp4", children: "RTX 50 NVFP4 (experimental)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-quality", children: "Quality" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-quality",
            className: Qg,
            value: n.quality_preset,
            onChange: (T) => S("quality_preset", T.target.value),
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "draft", children: "Draft (fastest)" }),
              /* @__PURE__ */ r.jsx("option", { value: "balanced_16gb", children: "Balanced 16 GB" }),
              /* @__PURE__ */ r.jsx("option", { value: "quality_16gb", children: "Quality 16 GB" }),
              /* @__PURE__ */ r.jsx("option", { value: "high", children: "High (24 GB+)" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(u3, { profiles: i, selected: n.runtime_profile }),
    /* @__PURE__ */ r.jsx(s3, { selected: n.runtime_profile }),
    /* @__PURE__ */ r.jsx(o3, { draft: n, update: S }),
    /* @__PURE__ */ r.jsxs("div", { className: wu, children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: my,
          onClick: u,
          disabled: f || m || n.prompt.trim().length === 0,
          children: f ? "Planning…" : "Preview plan"
        }
      ),
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "submit",
          className: fy,
          disabled: m || p || n.prompt.trim().length === 0,
          "aria-busy": m,
          children: m ? "Submitting…" : "Generate video"
        }
      )
    ] }),
    _ ? /* @__PURE__ */ r.jsx("div", { className: wi, role: "alert", children: _ }) : null,
    b ? /* @__PURE__ */ r.jsx("div", { className: wi, role: "alert", children: b }) : null,
    v ? /* @__PURE__ */ r.jsx(f3, { plan: v }) : null
  ] });
}
function l3({ artifactId: n, active: l, onChange: i }) {
  return n === void 0 ? l ? /* @__PURE__ */ r.jsx(J_, { artifactId: void 0, onChange: i }) : null : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("span", { className: De, children: "Reference image" }),
    /* @__PURE__ */ r.jsxs("div", { className: hy, children: [
      /* @__PURE__ */ r.jsx(
        "img",
        {
          className: py,
          src: Tu(n),
          alt: "Reference frame to condition the first segment of the render."
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: _e, children: [
        "artifact: ",
        n
      ] }),
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: gy,
          onClick: () => i(void 0),
          "aria-label": "Remove reference image",
          title: "Remove reference image",
          children: "✕"
        }
      )
    ] })
  ] });
}
function s3({
  selected: n
}) {
  const l = r3(n), [i, u] = x.useState(!1), [d, f] = x.useState(null), { data: m, mutate: p } = on(
    l ? `profile-install:${l}` : null,
    () => l ? hu.status(l) : Promise.resolve(null),
    {
      refreshInterval: (S) => S && S.in_flight ? 2e3 : 0
    }
  ), g = x.useCallback(async () => {
    if (l) {
      u(!0), f(null);
      try {
        await hu.start(l), p();
      } catch (S) {
        f(S instanceof Error ? S.message : String(S));
      } finally {
        u(!1);
      }
    }
  }, [l, p]);
  if (!l || !m) return null;
  if (m.installed)
    return /* @__PURE__ */ r.jsxs("div", { className: Ti, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Runtime installed" }),
      " · ",
      m.repo
    ] });
  const v = m.in_flight || i, _ = hx(m.phase), b = v ? _ ?? "Installing…" : "Install runtime & download weights";
  return /* @__PURE__ */ r.jsxs("div", { className: Ti, children: [
    /* @__PURE__ */ r.jsx("strong", { children: "Runtime not installed" }),
    ": ",
    m.repo ?? "unknown repo",
    /* @__PURE__ */ r.jsxs("div", { className: _e, style: { marginTop: 4 }, children: [
      "Resolves the diffusers extras (torch · diffusers · accelerate) via",
      " ",
      /* @__PURE__ */ r.jsx("code", { children: "uv sync --extra diffusers" }),
      ", then downloads weights from Hugging Face into ",
      m.dest ?? "<host_data_dir>/models/…",
      "."
    ] }),
    m.last_error ? /* @__PURE__ */ r.jsxs("div", { className: _e, style: { marginTop: 4, color: "#e57373" }, children: [
      "Last error: ",
      m.last_error
    ] }) : null,
    d ? /* @__PURE__ */ r.jsx("div", { className: _e, style: { marginTop: 4, color: "#e57373" }, children: d }) : null,
    /* @__PURE__ */ r.jsx("div", { className: wu, style: { marginTop: 8 }, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: fy,
        disabled: v,
        onClick: () => void g(),
        children: b
      }
    ) }),
    /* @__PURE__ */ r.jsx(
      i3,
      {
        phase: m.phase,
        recentProgress: m.recent_progress
      }
    )
  ] });
}
function hx(n) {
  if (!n) return null;
  if (n.startsWith("error:")) return "Failed";
  switch (n) {
    case "starting":
      return "Starting…";
    case "resolving_deps":
      return "Resolving deps…";
    case "downloading_weights":
      return "Downloading weights…";
    case "done":
      return "Finishing…";
    default:
      return n;
  }
}
function i3({
  phase: n,
  recentProgress: l
}) {
  if (!n && l.length === 0) return null;
  const i = hx(n);
  return /* @__PURE__ */ r.jsxs("details", { className: Ru, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Cu, children: [
      "Install progress",
      i ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
        " · ",
        i
      ] }) : null,
      l.length > 0 ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
        " · ",
        l.length,
        " lines"
      ] }) : null
    ] }),
    l.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: _e, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ r.jsx("pre", { className: Z_, children: l.join(`
`) })
  ] });
}
function r3(n) {
  return n === "auto" ? null : n;
}
function u3({
  profiles: n,
  selected: l
}) {
  if (n.length === 0) return null;
  const i = l === "auto" ? "nexus.video.ltx23.fake" : `nexus.video.ltx23.${l}`, u = n.find((f) => f.runtime_id === i);
  if (!u) return null;
  const d = u.healthy ? "ok" : "warn";
  return /* @__PURE__ */ r.jsxs("div", { className: Ti, children: [
    /* @__PURE__ */ r.jsx("strong", { children: u.display_name }),
    ": ",
    u.status_message,
    u.experimental ? " (experimental)" : null
  ] });
}
function c3({
  draft: n,
  update: l
}) {
  const i = n.scenes ?? [], u = x.useRef(0), [d, f] = x.useState(
    () => i.map(() => `scene-${u.current++}`)
  );
  if (d.length !== i.length) {
    const S = d.slice(0, i.length);
    for (; S.length < i.length; )
      S.push(`scene-${u.current++}`);
    f(S);
  }
  const m = x.useCallback(
    (S, j) => {
      l("scenes", S.length > 0 ? S : void 0), f(j);
    },
    [l]
  ), p = x.useCallback(() => {
    const S = i.length > 0 ? n.duration_seconds / (i.length + 1) : n.duration_seconds;
    m(
      [
        ...i,
        { prompt: "", duration_seconds: Math.max(1, Math.round(S)) }
      ],
      [...d, `scene-${u.current++}`]
    );
  }, [i, d, m, n.duration_seconds]), g = x.useCallback(
    (S, j) => {
      const T = i.map((C, $) => {
        if ($ !== S) return C;
        const G = { ...C };
        return j.prompt !== void 0 && (G.prompt = j.prompt ?? ""), j.duration_seconds !== void 0 && (j.duration_seconds === null ? delete G.duration_seconds : G.duration_seconds = j.duration_seconds), j.seed !== void 0 && (j.seed === null ? delete G.seed : G.seed = j.seed), G;
      });
      m(T, d);
    },
    [i, d, m]
  ), v = x.useCallback(
    (S) => {
      m(
        i.filter((j, T) => T !== S),
        d.filter((j, T) => T !== S)
      );
    },
    [i, d, m]
  ), _ = x.useCallback(
    (S, j) => {
      const T = S + j;
      if (T < 0 || T >= i.length) return;
      const C = i[S], $ = i[T], G = d[S], V = d[T];
      if (C === void 0 || $ === void 0 || G === void 0 || V === void 0)
        return;
      const K = [...i], M = [...d];
      K[S] = $, K[T] = C, M[S] = V, M[T] = G, m(K, M);
    },
    [i, d, m]
  ), b = i.reduce(
    (S, j) => S + (j.duration_seconds ?? 0),
    0
  );
  return /* @__PURE__ */ r.jsxs("details", { className: Ru, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Cu, children: [
      "Scenes — ",
      i.length === 0 ? "none (single prompt)" : `${i.length} scenes`,
      b > 0 ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
        " · ",
        b.toFixed(1),
        "s / ",
        n.duration_seconds,
        "s"
      ] }) : null
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: _e, style: { marginTop: 8 }, children: "Split the video into named scenes. Each scene's midpoint determines which prompt the corresponding segments use; scenes run consecutively in order. Leave empty to use the global prompt for the whole video." }),
    i.map((S, j) => {
      const T = d[j] ?? `scene-fallback-${j}`, C = ($) => {
        if ($ === "") return null;
        const G = Number($);
        return Number.isFinite(G) ? G : null;
      };
      return /* @__PURE__ */ r.jsxs(
        "div",
        {
          className: ji,
          style: { background: "rgba(0,0,0,0.18)", marginTop: 10, padding: 12 },
          children: [
            /* @__PURE__ */ r.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6
                },
                children: [
                  /* @__PURE__ */ r.jsxs("strong", { className: _e, children: [
                    "Scene ",
                    j + 1
                  ] }),
                  /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
                    /* @__PURE__ */ r.jsx(
                      "button",
                      {
                        type: "button",
                        className: fu,
                        onClick: () => _(j, -1),
                        disabled: j === 0,
                        "aria-label": `Move scene ${j + 1} up`,
                        title: "Move up",
                        children: "↑"
                      }
                    ),
                    /* @__PURE__ */ r.jsx(
                      "button",
                      {
                        type: "button",
                        className: fu,
                        onClick: () => _(j, 1),
                        disabled: j === i.length - 1,
                        "aria-label": `Move scene ${j + 1} down`,
                        title: "Move down",
                        children: "↓"
                      }
                    ),
                    /* @__PURE__ */ r.jsx(
                      "button",
                      {
                        type: "button",
                        className: fu,
                        onClick: () => v(j),
                        "aria-label": `Remove scene ${j + 1}`,
                        title: "Remove scene",
                        children: "✕"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
              /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: `ltx-${T}-prompt`, children: "Scene prompt" }),
              /* @__PURE__ */ r.jsx(
                "textarea",
                {
                  id: `ltx-${T}-prompt`,
                  className: dy,
                  value: S.prompt,
                  onChange: ($) => g(j, { prompt: $.target.value }),
                  placeholder: "what happens in this scene…",
                  rows: 2
                }
              )
            ] }),
            /* @__PURE__ */ r.jsxs("div", { className: Ei, children: [
              /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
                /* @__PURE__ */ r.jsx(
                  "label",
                  {
                    className: De,
                    htmlFor: `ltx-${T}-duration`,
                    children: "Duration (s)"
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "input",
                  {
                    id: `ltx-${T}-duration`,
                    className: Pe,
                    type: "number",
                    min: 1,
                    step: 0.5,
                    value: S.duration_seconds ?? "",
                    onChange: ($) => {
                      g(j, {
                        duration_seconds: C($.target.value)
                      });
                    },
                    placeholder: "auto"
                  }
                )
              ] }),
              /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
                /* @__PURE__ */ r.jsx(
                  "label",
                  {
                    className: De,
                    htmlFor: `ltx-${T}-seed`,
                    children: "Scene seed (optional)"
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "input",
                  {
                    id: `ltx-${T}-seed`,
                    className: Pe,
                    type: "number",
                    value: S.seed ?? "",
                    onChange: ($) => {
                      g(j, {
                        seed: C($.target.value)
                      });
                    },
                    placeholder: "derived"
                  }
                )
              ] })
            ] })
          ]
        },
        T
      );
    }),
    /* @__PURE__ */ r.jsx("div", { className: wu, style: { marginTop: 10 }, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: my,
        onClick: p,
        children: "+ Add scene"
      }
    ) })
  ] });
}
function o3({
  draft: n,
  update: l
}) {
  const i = n.advanced ?? {}, u = x.useCallback(
    (d, f) => {
      const m = { ...i };
      f == null ? delete m[d] : m[d] = f, l("advanced", Object.keys(m).length > 0 ? m : void 0);
    },
    [i, l]
  );
  return /* @__PURE__ */ r.jsxs("details", { className: Ru, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Cu, children: [
      "Advanced — guidance, steps & offload",
      i.guidance_scale !== void 0 ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
        " · cfg ",
        i.guidance_scale
      ] }) : null,
      i.num_inference_steps !== void 0 ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
        " · ",
        i.num_inference_steps,
        " steps"
      ] }) : null,
      i.offload_mode && i.offload_mode !== "auto" ? /* @__PURE__ */ r.jsx("span", { className: _e, children: ` · offload ${i.offload_mode}` }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Ei, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-cfg", children: "Guidance scale (temperature)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-cfg",
            className: Pe,
            type: "number",
            min: 1,
            max: 15,
            step: 0.5,
            value: i.guidance_scale ?? "",
            onChange: (d) => {
              const f = d.target.value;
              u(
                "guidance_scale",
                f === "" ? void 0 : Number(f)
              );
            },
            placeholder: `${$d(n.runtime_profile).toFixed(1)} (default)`
          }
        ),
        /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
          "1–7. Higher = stricter prompt adherence; lower = more creative drift. This runtime defaults to ",
          $d(n.runtime_profile).toFixed(1),
          "."
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-steps", children: "Inference steps" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-steps",
            className: Pe,
            type: "number",
            min: 2,
            max: 50,
            step: 1,
            value: i.num_inference_steps ?? "",
            onChange: (d) => {
              const f = d.target.value;
              u(
                "num_inference_steps",
                f === "" ? void 0 : Math.round(Number(f))
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Distilled model is tuned for 8. Higher steps improve detail with ~linear wall-clock cost." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-offload-mode", children: "Offload strategy" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-offload-mode",
            className: Pe,
            value: i.offload_mode ?? "auto",
            onChange: (d) => {
              const f = d.target.value;
              u("offload_mode", f === "auto" ? void 0 : f);
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "auto", children: "Auto (profile default)" }),
              /* @__PURE__ */ r.jsx("option", { value: "none", children: "None — full GPU resident (needs 16 GB+)" }),
              /* @__PURE__ */ r.jsx("option", { value: "model", children: "Model — mid-grained offload (balanced)" }),
              /* @__PURE__ */ r.jsx("option", { value: "sequential", children: "Sequential — per-layer offload (lowest VRAM)" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "NVFP4 defaults to None; FP8 profiles default to Sequential. Pick None on a 16 GB+ card for the fastest inference." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-max-vram", children: "Max GPU VRAM (GiB)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-max-vram",
            className: Pe,
            type: "number",
            min: 4,
            max: 128,
            step: 1,
            value: i.max_gpu_vram_gib ?? "",
            onChange: (d) => {
              const f = d.target.value, m = Math.round(Number(f));
              u(
                "max_gpu_vram_gib",
                f === "" || !Number.isFinite(m) ? void 0 : m
              );
            },
            placeholder: "No cap"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Hard ceiling for model/sequential offload. Set ~1 GiB below your card (e.g. 15 on a 16 GB GPU) to stop NVFP4 spilling into shared VRAM. Ignored under None." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-scheduler", children: "Scheduler" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-scheduler",
            className: Pe,
            value: i.scheduler ?? "flow_match_euler",
            onChange: (d) => {
              const f = d.target.value;
              u(
                "scheduler",
                f === "flow_match_euler" ? void 0 : f
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "flow_match_euler", children: "Flow-match Euler — distilled-LTX default" }),
              /* @__PURE__ */ r.jsx("option", { value: "flow_match_heun", children: "Flow-match Heun — ~30% slower, marginally higher quality" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Non-flow-matching schedulers (DDIM, DPM++, UniPC) are intentionally absent — they break on LTX-2.3." })
      ] }),
      /* @__PURE__ */ r.jsx(d3, { advanced: i, setAdvanced: u })
    ] })
  ] });
}
function d3({
  advanced: n,
  setAdvanced: l
}) {
  const { data: i } = on(
    "ltx:models",
    () => Rt.listModels(),
    { revalidateOnFocus: !1 }
  ), u = n.component_placement ?? {}, d = u.transformer && u.transformer !== "auto" || u.vae && u.vae !== "auto" || u.text_encoder && u.text_encoder !== "auto", f = (p, g) => {
    const v = { ...u };
    g === "auto" ? delete v[p] : v[p] = g;
    const _ = Object.keys(v).length === 0 || Object.values(v).every((b) => b === "auto" || b === void 0);
    l("component_placement", _ ? void 0 : v);
  }, m = [
    u.transformer && u.transformer !== "auto" ? `T:${u.transformer}` : null,
    u.vae && u.vae !== "auto" ? `V:${u.vae}` : null,
    u.text_encoder && u.text_encoder !== "auto" ? `E:${u.text_encoder}` : null,
    n.quantization && n.quantization !== "none" ? `quant:${n.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ r.jsxs("details", { className: Ru, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Cu, children: [
      "Pipeline tuning ",
      d ? "·" : "",
      " ",
      m ? /* @__PURE__ */ r.jsx("span", { className: _e, children: m }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Ei, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("span", { className: De, children: "Per-component placement" }),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Override where each pipeline component lives. Auto follows the offload preset; explicit values switch the worker away from offload hooks onto direct .to(device) placement." }),
        /* @__PURE__ */ r.jsx(
          Rd,
          {
            label: "Transformer",
            value: u.transformer ?? "auto",
            onChange: (p) => f("transformer", p)
          }
        ),
        /* @__PURE__ */ r.jsx(
          Rd,
          {
            label: "VAE",
            value: u.vae ?? "auto",
            onChange: (p) => f("vae", p)
          }
        ),
        /* @__PURE__ */ r.jsx(
          Rd,
          {
            label: "Text encoder",
            value: u.text_encoder ?? "auto",
            onChange: (p) => f("text_encoder", p)
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-quantization", children: "Weight quantisation" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-quantization",
            className: Pe,
            value: n.quantization ?? "none",
            onChange: (p) => {
              const g = p.target.value;
              l("quantization", g === "none" ? void 0 : g);
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "none", children: "None — raw bf16 (~83 GB, 80 GB+ card)" }),
              /* @__PURE__ */ r.jsx("option", { value: "nf4", children: "NF4 (bnb 4-bit) — ~22 GB, 16 GB-card default" }),
              /* @__PURE__ */ r.jsx("option", { value: "int8", children: "INT8 (bnb 8-bit) — ~42 GB, higher fidelity" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
          "Quantises BOTH the LTX-2.3 transformer and the Gemma-3 text encoder at load. The shipped checkpoint is raw bf16 (~83 GB); nvfp4 defaults to NF4 so it runs on a 16 GB card. Requires",
          " ",
          /* @__PURE__ */ r.jsx("code", { children: "bitsandbytes" }),
          " in the worker venv."
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-decode-timestep", children: "Decode timestep" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-decode-timestep",
            className: Pe,
            type: "number",
            min: 0,
            max: 1,
            step: 0.01,
            value: n.decode_timestep ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "decode_timestep",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.05 (pipeline default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Flow-matching trajectory decode point. 0.0–1.0. Lower → smoother motion at the cost of extra decoder work." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-image-cond-noise", children: "Image-conditioning noise" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-image-cond-noise",
            className: Pe,
            type: "number",
            min: 0,
            max: 0.3,
            step: 5e-3,
            value: n.image_cond_noise_scale ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "image_cond_noise_scale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.025 (pipeline default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Noise injected into the segment-chaining image latent. 0.0–0.3. Lower → sharper continuity across cuts (risk of stutter); higher → more creative drift." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-guidance-rescale", children: "Guidance rescale" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-guidance-rescale",
            className: Pe,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: n.guidance_rescale ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "guidance_rescale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0 (off)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Rescales CFG to avoid over-saturation when guidance scale is pushed above ~7. 0.0–1.0. Leave at 0 unless you see burnt highlights." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-decode-noise-scale", children: "Decode noise scale" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-decode-noise-scale",
            className: Pe,
            type: "number",
            min: 0,
            max: 0.5,
            step: 5e-3,
            value: n.decode_noise_scale ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "decode_noise_scale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.025 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "VAE-decode noise. 0.0–0.5. Higher → grainier decode." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-condition-strength", children: "Condition strength" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-condition-strength",
            className: Pe,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: n.condition_strength ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "condition_strength",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.7 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Scene-continuation anchor. 0.0–1.0. 1.0 fully anchors to the prior tail (static); lower lets the next scene animate while keeping identity." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-condition-tail-frames", children: "Condition tail frames" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-condition-tail-frames",
            className: Pe,
            type: "number",
            min: 1,
            max: 120,
            step: 1,
            value: n.condition_tail_frames ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "condition_tail_frames",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "24 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Trailing frames of the previous scene fed as the next scene's video condition. 1–120. Larger = more motion context but heavier conditioned VRAM (Q6 spills >16 GB)." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-interpolation", children: "Seam interpolation" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-interpolation",
            className: Pe,
            value: n.interpolation ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "interpolation",
                g === "" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (overlap_blend)" }),
              /* @__PURE__ */ r.jsx("option", { value: "overlap_blend", children: "overlap_blend — trim + colour match (no model)" }),
              /* @__PURE__ */ r.jsx("option", { value: "film", children: "film — FILM motion bridge (Apache-2.0)" }),
              /* @__PURE__ */ r.jsx("option", { value: "rife2x", children: "rife2x — Practical-RIFE bridge" }),
              /* @__PURE__ */ r.jsx("option", { value: "none", children: "none — hard concat (legacy)" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Scene-boundary treatment. overlap_blend is the proven no-model default; film/rife add a motion-aware bridge (operator-supplied weights, graceful linear fallback)." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-seam-overlap-frames", children: "Seam overlap frames" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-seam-overlap-frames",
            className: Pe,
            type: "number",
            min: 0,
            max: 48,
            step: 1,
            value: n.seam_overlap_frames ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "seam_overlap_frames",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Frames trimmed from the re-rendered conditioned overlap. 0–48." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-seam-blend-frames", children: "Seam blend frames" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-seam-blend-frames",
            className: Pe,
            type: "number",
            min: 0,
            max: 24,
            step: 1,
            value: n.seam_blend_frames ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "seam_blend_frames",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0 / 6 for model bridges"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Transition-bridge length. 0–24. A linear bridge ghosts on motion (kept 0 for overlap_blend); model bridges default 6." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-seam-color-match", children: "Seam colour match" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-seam-color-match",
            className: Pe,
            value: n.seam_color_match === void 0 ? "" : n.seam_color_match ? "on" : "off",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "seam_color_match",
                g === "" ? void 0 : g === "on"
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (on)" }),
              /* @__PURE__ */ r.jsx("option", { value: "on", children: "On — Reinhard match across boundary" }),
              /* @__PURE__ */ r.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Reinhard per-channel colour match removes the exposure/tone step at the cut." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-upscale", children: "720p two-pass upscale" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-upscale",
            className: Pe,
            value: n.upscale === void 0 ? "" : n.upscale ? "on" : "off",
            onChange: (p) => {
              const g = p.target.value;
              l("upscale", g === "" ? void 0 : g === "on");
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (off — native 768×512)" }),
              /* @__PURE__ */ r.jsx("option", { value: "on", children: "On — render then upscale to 1280×720" }),
              /* @__PURE__ */ r.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Opt-in official two-pass: render native → spatial latent upsample → tiled decode → 720p. Verified peak ≈13.5 GiB." })
      ] }),
      n.upscale === !0 && /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-upscale-mode", children: "Upscale mode" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-upscale-mode",
            className: Pe,
            value: n.upscale_mode ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "upscale_mode",
                g === "" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (two-pass — refined)" }),
              /* @__PURE__ */ r.jsx("option", { value: "two_pass", children: "Two-pass — refined (crispest; needs Q4_K_M to fit 16 GB)" }),
              /* @__PURE__ */ r.jsx("option", { value: "decoupled", children: "Decoupled — no refine (fits Q5_K_S, faster, softer)" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Decoupled skips the transformer refine and decodes the upsampled latents directly — the only mode that fits full-frame 720p on a 16 GB card at the Q5_K_S default." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-model-id", children: "GGUF model" }),
        i && i.length === 0 ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
          "No LTX-Video GGUF model installed. Install one from the",
          " ",
          /* @__PURE__ */ r.jsx("a", { href: S_, children: "Model Foundry" }),
          " (search",
          " ",
          /* @__PURE__ */ r.jsx("code", { children: "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF" }),
          "), then reload."
        ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          /* @__PURE__ */ r.jsxs(
            "select",
            {
              id: "ltx-model-id",
              className: Pe,
              value: n.model_id ?? "",
              onChange: (p) => {
                const g = p.target.value;
                l("model_id", g === "" ? void 0 : g);
              },
              children: [
                /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (profile quant)" }),
                (i ?? []).map((p) => /* @__PURE__ */ r.jsxs("option", { value: p.basename, children: [
                  p.basename,
                  " — ",
                  p.label
                ] }, p.basename))
              ]
            }
          ),
          /* @__PURE__ */ r.jsx("span", { className: _e, children: "Per-render GGUF quant. Q5_K_S = balanced default; Q4_K_M = lighter (use for two-pass 720p); Q6_K/Q8_0 do not fit conditioned renders on a 16 GB card." })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
        /* @__PURE__ */ r.jsx("label", { className: De, htmlFor: "ltx-vae-tiling", children: "VAE tiling" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-vae-tiling",
            className: Pe,
            value: n.vae_tiling ?? "",
            onChange: (p) => {
              const g = p.target.value;
              l(
                "vae_tiling",
                g === "" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (mandatory 16 GB tiling)" }),
              /* @__PURE__ */ r.jsx("option", { value: "aggressive", children: "Aggressive — smaller tiles, lower VAE peak" }),
              /* @__PURE__ */ r.jsx("option", { value: "off", children: "Off — only safe on >16 GB cards" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "VRAM↔seam tradeoff for the VAE encode/decode. Not the 720p spill lever (that is the transformer — use Decoupled or Q4_K_M). Off disables the mandatory 16 GB tiling." })
      ] })
    ] })
  ] });
}
function Rd({
  label: n,
  value: l,
  onChange: i
}) {
  return /* @__PURE__ */ r.jsxs(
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
        /* @__PURE__ */ r.jsx("span", { style: { minWidth: 110, fontSize: 13 }, children: n }),
        ["auto", "cuda", "cpu"].map((u) => /* @__PURE__ */ r.jsxs(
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
              /* @__PURE__ */ r.jsx(
                "input",
                {
                  type: "radio",
                  name: `placement-${n}`,
                  value: u,
                  checked: l === u,
                  onChange: () => i(u)
                }
              ),
              u === "auto" ? "Auto" : u === "cuda" ? "GPU" : "CPU"
            ]
          },
          u
        ))
      ]
    }
  );
}
function f3({ plan: n }) {
  const l = n.vram_risk === "safe" ? O_ : n.vram_risk === "moderate" ? D_ : n.vram_risk === "risky" ? k_ : z_;
  return /* @__PURE__ */ r.jsxs("div", { className: ji, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ r.jsx("h3", { className: pu, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "Mode" }),
      /* @__PURE__ */ r.jsx("span", { className: bl, children: n.mode })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "Segments" }),
      /* @__PURE__ */ r.jsx("span", { className: bl, children: n.segment_count })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "Resolution" }),
      /* @__PURE__ */ r.jsxs("span", { className: bl, children: [
        n.width,
        "×",
        n.height
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "FPS" }),
      /* @__PURE__ */ r.jsxs("span", { className: bl, children: [
        n.base_fps,
        " → ",
        n.output_fps,
        " (",
        n.interpolation,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "Duration" }),
      /* @__PURE__ */ r.jsxs("span", { className: bl, children: [
        n.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "VRAM budget" }),
      /* @__PURE__ */ r.jsxs("span", { className: bl, children: [
        n.gpu_memory_budget_mb,
        " MB"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "VRAM risk" }),
      /* @__PURE__ */ r.jsx("span", { className: l, children: n.vram_risk })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Va, children: [
      /* @__PURE__ */ r.jsx("span", { className: Xa, children: "Runtime" }),
      /* @__PURE__ */ r.jsx("span", { className: bl, children: n.runtime_profile })
    ] }),
    n.warnings.length > 0 ? /* @__PURE__ */ r.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: n.warnings.map((i) => /* @__PURE__ */ r.jsxs("div", { className: Ti, children: [
      /* @__PURE__ */ r.jsx("strong", { children: i.code }),
      ": ",
      i.message
    ] }, i.code)) }) : null
  ] });
}
function m3({
  run: n,
  onCancel: l,
  cancelling: i,
  onRetrySegment: u,
  retryingSegmentIndex: d,
  retryError: f
}) {
  if (!n)
    return /* @__PURE__ */ r.jsxs("section", { className: ji, children: [
      /* @__PURE__ */ r.jsx("h2", { className: pu, children: "Output" }),
      /* @__PURE__ */ r.jsx("p", { className: K_, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const m = n.status === "completed" || n.status === "failed" || n.status === "cancelled", p = n.status !== "completed" && n.status !== "cancelled";
  return /* @__PURE__ */ r.jsxs("section", { className: ji, children: [
    /* @__PURE__ */ r.jsxs("h2", { className: pu, children: [
      "Render ",
      _3(n.id)
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: _e, children: [
      "runtime: ",
      n.runtime_profile ?? "?",
      " · ",
      n.width,
      "×",
      n.height,
      " ·",
      " ",
      n.requested_duration_seconds.toFixed(1),
      "s"
    ] }),
    /* @__PURE__ */ r.jsx(h3, { run: n }),
    n.error_code ? /* @__PURE__ */ r.jsxs("div", { className: wi, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ r.jsx("strong", { children: n.error_code }),
      ":",
      " ",
      n.error_message ?? "unknown error"
    ] }) : null,
    f ? /* @__PURE__ */ r.jsx("div", { className: wi, role: "alert", "aria-live": "polite", children: f }) : null,
    /* @__PURE__ */ r.jsx(
      p3,
      {
        segments: n.segments,
        onRetry: p ? u : null,
        retryingSegmentIndex: d
      }
    ),
    n.status === "completed" && n.final_artifact_id ? /* @__PURE__ */ r.jsx(b3, { artifactId: n.final_artifact_id }) : null,
    m ? null : /* @__PURE__ */ r.jsx("div", { className: wu, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: A_,
        onClick: l,
        disabled: i,
        "aria-busy": i,
        children: i ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function h3({ run: n }) {
  const l = g3(n), i = y3(n);
  return /* @__PURE__ */ r.jsxs("div", { className: ke, children: [
    /* @__PURE__ */ r.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13
        },
        children: [
          /* @__PURE__ */ r.jsxs("span", { children: [
            /* @__PURE__ */ r.jsx("strong", { children: n.status }),
            i,
            l ? /* @__PURE__ */ r.jsxs("span", { className: _e, children: [
              " · ",
              l
            ] }) : null
          ] }),
          /* @__PURE__ */ r.jsxs("span", { children: [
            n.completed_segments,
            "/",
            n.segment_count,
            " segments ·",
            " ",
            n.progress_percent.toFixed(0),
            "%"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ r.jsx("div", { className: $_, children: /* @__PURE__ */ r.jsx(
      "div",
      {
        className: G_,
        style: { width: `${Math.max(2, n.progress_percent)}%` }
      }
    ) })
  ] });
}
function p3({
  segments: n,
  onRetry: l,
  retryingSegmentIndex: i
}) {
  return /* @__PURE__ */ r.jsx("div", { className: U_, children: n.map((u) => {
    const d = i === u.index, f = l !== null && u.status === "failed";
    return /* @__PURE__ */ r.jsxs("div", { className: L_, children: [
      /* @__PURE__ */ r.jsx("span", { className: x3(u.status) }),
      /* @__PURE__ */ r.jsxs("span", { children: [
        "Segment ",
        u.index + 1,
        " · ",
        u.duration_seconds.toFixed(1),
        "s"
      ] }),
      /* @__PURE__ */ r.jsx("span", { className: _e, children: u.status }),
      f ? /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: fu,
          onClick: () => l?.(u.index),
          disabled: i !== null,
          "aria-busy": d,
          "aria-label": `Retry segment ${u.index + 1}`,
          children: d ? "Retrying…" : "Retry"
        }
      ) : null
    ] }, u.index);
  }) });
}
function g3(n) {
  if (n.status === "completed" || n.status === "failed" || n.status === "cancelled" || n.segment_count <= 0)
    return null;
  const l = n.segments.filter(
    (m) => m.status === "completed" && m.started_at && m.completed_at
  );
  if (l.length === 0)
    return null;
  const i = l.reduce((m, p) => {
    const g = Date.parse(p.started_at), v = Date.parse(p.completed_at);
    return !Number.isFinite(g) || !Number.isFinite(v) || v <= g ? m : m + (v - g);
  }, 0);
  if (i === 0)
    return null;
  const u = i / l.length, d = n.segment_count - n.completed_segments;
  if (d <= 0)
    return null;
  const f = d * u;
  return `~${v3(f)} remaining`;
}
function v3(n) {
  const l = Math.round(n / 1e3);
  if (l < 60)
    return `${l}s`;
  const i = Math.floor(l / 60), u = l % 60;
  if (i < 60)
    return u === 0 ? `${i}m` : `${i}m ${u}s`;
  const d = Math.floor(i / 60), f = i % 60;
  return `${d}h ${f}m`;
}
function y3(n) {
  if (!n.restart_count || n.restart_count <= 0)
    return null;
  const l = n.max_restart_count > 0 ? n.max_restart_count : n.restart_count, i = n.last_breach_reason?.trim(), u = i ? `VRAM supervisor breach: ${i}` : "VRAM supervisor halted this chain at least once";
  return /* @__PURE__ */ r.jsxs("span", { className: _e, "aria-live": "polite", title: u, children: [
    " · ",
    "restart ",
    n.restart_count,
    "/",
    l
  ] });
}
function x3(n) {
  switch (n) {
    case "queued":
      return Zg;
    case "rendering":
      return B_;
    case "completed":
      return q_;
    case "failed":
      return H_;
    default:
      return Zg;
  }
}
function b3({ artifactId: n }) {
  const l = oy(n);
  return /* @__PURE__ */ r.jsxs("div", { className: Y_, children: [
    /* @__PURE__ */ r.jsx("video", { className: V_, src: l, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ r.jsx(
      "a",
      {
        className: X_,
        href: l,
        download: `${n}.mp4`,
        children: "Download MP4"
      }
    ),
    /* @__PURE__ */ r.jsxs("p", { className: _e, children: [
      "artifact: ",
      n
    ] })
  ] });
}
function _3(n) {
  return n.length > 12 ? `${n.slice(0, 6)}…${n.slice(-4)}` : n;
}
const Su = "ltx23-video-app", S3 = new URL("./ltx23-video.css", import.meta.url).href;
class px extends HTMLElement {
  root = null;
  shadow = null;
  static get observedAttributes() {
    return ["deployment-id", "layout-sizing"];
  }
  attributeChangedCallback() {
    this.paint();
  }
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = G1.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(l) {
    const i = document.createElement("link");
    i.rel = "stylesheet", i.href = S3, l.appendChild(i);
  }
  paint() {
    if (!this.root) return;
    const l = this.getAttribute("deployment-id");
    this.root.render(
      /* @__PURE__ */ r.jsx(x.StrictMode, { children: /* @__PURE__ */ r.jsx(
        t3,
        {
          deploymentId: l,
          embedded: this.getAttribute("layout-sizing") === "document",
          onViewChange: (i) => this.setAttribute("data-view", i)
        },
        l ?? "global"
      ) })
    );
  }
}
customElements.get(Su) || customElements.define(Su, px);
function N3() {
  customElements.get(Su) || customElements.define(Su, px);
}
export {
  N3 as register
};
//# sourceMappingURL=ltx23-video.js.map
