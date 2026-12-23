function wb(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var $o = { exports: {} }, ii = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lg;
function Cb() {
  if (lg) return ii;
  lg = 1;
  var a = Symbol.for("react.transitional.element"), s = Symbol.for("react.fragment");
  function u(c, d, f) {
    var p = null;
    if (f !== void 0 && (p = "" + f), d.key !== void 0 && (p = "" + d.key), "key" in d) {
      f = {};
      for (var h in d)
        h !== "key" && (f[h] = d[h]);
    } else f = d;
    return d = f.ref, {
      $$typeof: a,
      type: c,
      key: p,
      ref: d !== void 0 ? d : null,
      props: f
    };
  }
  return ii.Fragment = s, ii.jsx = u, ii.jsxs = u, ii;
}
var sg;
function Mb() {
  return sg || (sg = 1, $o.exports = Cb()), $o.exports;
}
var i = Mb(), Go = { exports: {} }, be = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ig;
function Ab() {
  if (ig) return be;
  ig = 1;
  var a = Symbol.for("react.transitional.element"), s = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), p = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), _ = Symbol.iterator;
  function T(N) {
    return N === null || typeof N != "object" ? null : (N = _ && N[_] || N["@@iterator"], typeof N == "function" ? N : null);
  }
  var R = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, A = Object.assign, V = {};
  function H(N, L, ne) {
    this.props = N, this.context = L, this.refs = V, this.updater = ne || R;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(N, L) {
    if (typeof N != "object" && typeof N != "function" && N != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, N, L, "setState");
  }, H.prototype.forceUpdate = function(N) {
    this.updater.enqueueForceUpdate(this, N, "forceUpdate");
  };
  function G() {
  }
  G.prototype = H.prototype;
  function Z(N, L, ne) {
    this.props = N, this.context = L, this.refs = V, this.updater = ne || R;
  }
  var O = Z.prototype = new G();
  O.constructor = Z, A(O, H.prototype), O.isPureReactComponent = !0;
  var D = Array.isArray;
  function Q() {
  }
  var I = { H: null, A: null, T: null, S: null }, $ = Object.prototype.hasOwnProperty;
  function ae(N, L, ne) {
    var F = ne.ref;
    return {
      $$typeof: a,
      type: N,
      key: L,
      ref: F !== void 0 ? F : null,
      props: ne
    };
  }
  function le(N, L) {
    return ae(N.type, L, N.props);
  }
  function te(N) {
    return typeof N == "object" && N !== null && N.$$typeof === a;
  }
  function w(N) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + N.replace(/[=:]/g, function(ne) {
      return L[ne];
    });
  }
  var ee = /\/+/g;
  function J(N, L) {
    return typeof N == "object" && N !== null && N.key != null ? w("" + N.key) : L.toString(36);
  }
  function re(N) {
    switch (N.status) {
      case "fulfilled":
        return N.value;
      case "rejected":
        throw N.reason;
      default:
        switch (typeof N.status == "string" ? N.then(Q, Q) : (N.status = "pending", N.then(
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
  function C(N, L, ne, F, ie) {
    var ue = typeof N;
    (ue === "undefined" || ue === "boolean") && (N = null);
    var fe = !1;
    if (N === null) fe = !0;
    else
      switch (ue) {
        case "bigint":
        case "string":
        case "number":
          fe = !0;
          break;
        case "object":
          switch (N.$$typeof) {
            case a:
            case s:
              fe = !0;
              break;
            case b:
              return fe = N._init, C(
                fe(N._payload),
                L,
                ne,
                F,
                ie
              );
          }
      }
    if (fe)
      return ie = ie(N), fe = F === "" ? "." + J(N, 0) : F, D(ie) ? (ne = "", fe != null && (ne = fe.replace(ee, "$&/") + "/"), C(ie, L, ne, "", function(et) {
        return et;
      })) : ie != null && (te(ie) && (ie = le(
        ie,
        ne + (ie.key == null || N && N.key === ie.key ? "" : ("" + ie.key).replace(
          ee,
          "$&/"
        ) + "/") + fe
      )), L.push(ie)), 1;
    fe = 0;
    var Je = F === "" ? "." : F + ":";
    if (D(N))
      for (var Ne = 0; Ne < N.length; Ne++)
        F = N[Ne], ue = Je + J(F, Ne), fe += C(
          F,
          L,
          ne,
          ue,
          ie
        );
    else if (Ne = T(N), typeof Ne == "function")
      for (N = Ne.call(N), Ne = 0; !(F = N.next()).done; )
        F = F.value, ue = Je + J(F, Ne++), fe += C(
          F,
          L,
          ne,
          ue,
          ie
        );
    else if (ue === "object") {
      if (typeof N.then == "function")
        return C(
          re(N),
          L,
          ne,
          F,
          ie
        );
      throw L = String(N), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return fe;
  }
  function W(N, L, ne) {
    if (N == null) return N;
    var F = [], ie = 0;
    return C(N, F, "", "", function(ue) {
      return L.call(ne, ue, ie++);
    }), F;
  }
  function se(N) {
    if (N._status === -1) {
      var L = N._result;
      L = L(), L.then(
        function(ne) {
          (N._status === 0 || N._status === -1) && (N._status = 1, N._result = ne);
        },
        function(ne) {
          (N._status === 0 || N._status === -1) && (N._status = 2, N._result = ne);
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
  }, P = {
    map: W,
    forEach: function(N, L, ne) {
      W(
        N,
        function() {
          L.apply(this, arguments);
        },
        ne
      );
    },
    count: function(N) {
      var L = 0;
      return W(N, function() {
        L++;
      }), L;
    },
    toArray: function(N) {
      return W(N, function(L) {
        return L;
      }) || [];
    },
    only: function(N) {
      if (!te(N))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return N;
    }
  };
  return be.Activity = S, be.Children = P, be.Component = H, be.Fragment = u, be.Profiler = d, be.PureComponent = Z, be.StrictMode = c, be.Suspense = g, be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I, be.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(N) {
      return I.H.useMemoCache(N);
    }
  }, be.cache = function(N) {
    return function() {
      return N.apply(null, arguments);
    };
  }, be.cacheSignal = function() {
    return null;
  }, be.cloneElement = function(N, L, ne) {
    if (N == null)
      throw Error(
        "The argument must be a React element, but you passed " + N + "."
      );
    var F = A({}, N.props), ie = N.key;
    if (L != null)
      for (ue in L.key !== void 0 && (ie = "" + L.key), L)
        !$.call(L, ue) || ue === "key" || ue === "__self" || ue === "__source" || ue === "ref" && L.ref === void 0 || (F[ue] = L[ue]);
    var ue = arguments.length - 2;
    if (ue === 1) F.children = ne;
    else if (1 < ue) {
      for (var fe = Array(ue), Je = 0; Je < ue; Je++)
        fe[Je] = arguments[Je + 2];
      F.children = fe;
    }
    return ae(N.type, ie, F);
  }, be.createContext = function(N) {
    return N = {
      $$typeof: p,
      _currentValue: N,
      _currentValue2: N,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, N.Provider = N, N.Consumer = {
      $$typeof: f,
      _context: N
    }, N;
  }, be.createElement = function(N, L, ne) {
    var F, ie = {}, ue = null;
    if (L != null)
      for (F in L.key !== void 0 && (ue = "" + L.key), L)
        $.call(L, F) && F !== "key" && F !== "__self" && F !== "__source" && (ie[F] = L[F]);
    var fe = arguments.length - 2;
    if (fe === 1) ie.children = ne;
    else if (1 < fe) {
      for (var Je = Array(fe), Ne = 0; Ne < fe; Ne++)
        Je[Ne] = arguments[Ne + 2];
      ie.children = Je;
    }
    if (N && N.defaultProps)
      for (F in fe = N.defaultProps, fe)
        ie[F] === void 0 && (ie[F] = fe[F]);
    return ae(N, ue, ie);
  }, be.createRef = function() {
    return { current: null };
  }, be.forwardRef = function(N) {
    return { $$typeof: h, render: N };
  }, be.isValidElement = te, be.lazy = function(N) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: N },
      _init: se
    };
  }, be.memo = function(N, L) {
    return {
      $$typeof: v,
      type: N,
      compare: L === void 0 ? null : L
    };
  }, be.startTransition = function(N) {
    var L = I.T, ne = {};
    I.T = ne;
    try {
      var F = N(), ie = I.S;
      ie !== null && ie(ne, F), typeof F == "object" && F !== null && typeof F.then == "function" && F.then(Q, ye);
    } catch (ue) {
      ye(ue);
    } finally {
      L !== null && ne.types !== null && (L.types = ne.types), I.T = L;
    }
  }, be.unstable_useCacheRefresh = function() {
    return I.H.useCacheRefresh();
  }, be.use = function(N) {
    return I.H.use(N);
  }, be.useActionState = function(N, L, ne) {
    return I.H.useActionState(N, L, ne);
  }, be.useCallback = function(N, L) {
    return I.H.useCallback(N, L);
  }, be.useContext = function(N) {
    return I.H.useContext(N);
  }, be.useDebugValue = function() {
  }, be.useDeferredValue = function(N, L) {
    return I.H.useDeferredValue(N, L);
  }, be.useEffect = function(N, L) {
    return I.H.useEffect(N, L);
  }, be.useEffectEvent = function(N) {
    return I.H.useEffectEvent(N);
  }, be.useId = function() {
    return I.H.useId();
  }, be.useImperativeHandle = function(N, L, ne) {
    return I.H.useImperativeHandle(N, L, ne);
  }, be.useInsertionEffect = function(N, L) {
    return I.H.useInsertionEffect(N, L);
  }, be.useLayoutEffect = function(N, L) {
    return I.H.useLayoutEffect(N, L);
  }, be.useMemo = function(N, L) {
    return I.H.useMemo(N, L);
  }, be.useOptimistic = function(N, L) {
    return I.H.useOptimistic(N, L);
  }, be.useReducer = function(N, L, ne) {
    return I.H.useReducer(N, L, ne);
  }, be.useRef = function(N) {
    return I.H.useRef(N);
  }, be.useState = function(N) {
    return I.H.useState(N);
  }, be.useSyncExternalStore = function(N, L, ne) {
    return I.H.useSyncExternalStore(
      N,
      L,
      ne
    );
  }, be.useTransition = function() {
    return I.H.useTransition();
  }, be.version = "19.2.6", be;
}
var ug;
function dr() {
  return ug || (ug = 1, Go.exports = Ab()), Go.exports;
}
var y = dr();
const Ld = /* @__PURE__ */ wb(y);
var Yo = { exports: {} }, ui = {}, Vo = { exports: {} }, Xo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rg;
function Db() {
  return rg || (rg = 1, (function(a) {
    function s(C, W) {
      var se = C.length;
      C.push(W);
      e: for (; 0 < se; ) {
        var ye = se - 1 >>> 1, P = C[ye];
        if (0 < d(P, W))
          C[ye] = W, C[se] = P, se = ye;
        else break e;
      }
    }
    function u(C) {
      return C.length === 0 ? null : C[0];
    }
    function c(C) {
      if (C.length === 0) return null;
      var W = C[0], se = C.pop();
      if (se !== W) {
        C[0] = se;
        e: for (var ye = 0, P = C.length, N = P >>> 1; ye < N; ) {
          var L = 2 * (ye + 1) - 1, ne = C[L], F = L + 1, ie = C[F];
          if (0 > d(ne, se))
            F < P && 0 > d(ie, ne) ? (C[ye] = ie, C[F] = se, ye = F) : (C[ye] = ne, C[L] = se, ye = L);
          else if (F < P && 0 > d(ie, se))
            C[ye] = ie, C[F] = se, ye = F;
          else break e;
        }
      }
      return W;
    }
    function d(C, W) {
      var se = C.sortIndex - W.sortIndex;
      return se !== 0 ? se : C.id - W.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      a.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, h = p.now();
      a.unstable_now = function() {
        return p.now() - h;
      };
    }
    var g = [], v = [], b = 1, S = null, _ = 3, T = !1, R = !1, A = !1, V = !1, H = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    function O(C) {
      for (var W = u(v); W !== null; ) {
        if (W.callback === null) c(v);
        else if (W.startTime <= C)
          c(v), W.sortIndex = W.expirationTime, s(g, W);
        else break;
        W = u(v);
      }
    }
    function D(C) {
      if (A = !1, O(C), !R)
        if (u(g) !== null)
          R = !0, Q || (Q = !0, w());
        else {
          var W = u(v);
          W !== null && re(D, W.startTime - C);
        }
    }
    var Q = !1, I = -1, $ = 5, ae = -1;
    function le() {
      return V ? !0 : !(a.unstable_now() - ae < $);
    }
    function te() {
      if (V = !1, Q) {
        var C = a.unstable_now();
        ae = C;
        var W = !0;
        try {
          e: {
            R = !1, A && (A = !1, G(I), I = -1), T = !0;
            var se = _;
            try {
              t: {
                for (O(C), S = u(g); S !== null && !(S.expirationTime > C && le()); ) {
                  var ye = S.callback;
                  if (typeof ye == "function") {
                    S.callback = null, _ = S.priorityLevel;
                    var P = ye(
                      S.expirationTime <= C
                    );
                    if (C = a.unstable_now(), typeof P == "function") {
                      S.callback = P, O(C), W = !0;
                      break t;
                    }
                    S === u(g) && c(g), O(C);
                  } else c(g);
                  S = u(g);
                }
                if (S !== null) W = !0;
                else {
                  var N = u(v);
                  N !== null && re(
                    D,
                    N.startTime - C
                  ), W = !1;
                }
              }
              break e;
            } finally {
              S = null, _ = se, T = !1;
            }
            W = void 0;
          }
        } finally {
          W ? w() : Q = !1;
        }
      }
    }
    var w;
    if (typeof Z == "function")
      w = function() {
        Z(te);
      };
    else if (typeof MessageChannel < "u") {
      var ee = new MessageChannel(), J = ee.port2;
      ee.port1.onmessage = te, w = function() {
        J.postMessage(null);
      };
    } else
      w = function() {
        H(te, 0);
      };
    function re(C, W) {
      I = H(function() {
        C(a.unstable_now());
      }, W);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, a.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : $ = 0 < C ? Math.floor(1e3 / C) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, a.unstable_next = function(C) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = _;
      }
      var se = _;
      _ = W;
      try {
        return C();
      } finally {
        _ = se;
      }
    }, a.unstable_requestPaint = function() {
      V = !0;
    }, a.unstable_runWithPriority = function(C, W) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var se = _;
      _ = C;
      try {
        return W();
      } finally {
        _ = se;
      }
    }, a.unstable_scheduleCallback = function(C, W, se) {
      var ye = a.unstable_now();
      switch (typeof se == "object" && se !== null ? (se = se.delay, se = typeof se == "number" && 0 < se ? ye + se : ye) : se = ye, C) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = se + P, C = {
        id: b++,
        callback: W,
        priorityLevel: C,
        startTime: se,
        expirationTime: P,
        sortIndex: -1
      }, se > ye ? (C.sortIndex = se, s(v, C), u(g) === null && C === u(v) && (A ? (G(I), I = -1) : A = !0, re(D, se - ye))) : (C.sortIndex = P, s(g, C), R || T || (R = !0, Q || (Q = !0, w()))), C;
    }, a.unstable_shouldYield = le, a.unstable_wrapCallback = function(C) {
      var W = _;
      return function() {
        var se = _;
        _ = W;
        try {
          return C.apply(this, arguments);
        } finally {
          _ = se;
        }
      };
    };
  })(Xo)), Xo;
}
var cg;
function Ob() {
  return cg || (cg = 1, Vo.exports = Db()), Vo.exports;
}
var Qo = { exports: {} }, Lt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var og;
function zb() {
  if (og) return Lt;
  og = 1;
  var a = dr();
  function s(g) {
    var v = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + g + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u() {
  }
  var c = {
    d: {
      f: u,
      r: function() {
        throw Error(s(522));
      },
      D: u,
      C: u,
      L: u,
      m: u,
      X: u,
      S: u,
      M: u
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function f(g, v, b) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: S == null ? null : "" + S,
      children: g,
      containerInfo: v,
      implementation: b
    };
  }
  var p = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(g, v) {
    if (g === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, Lt.createPortal = function(g, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(s(299));
    return f(g, v, null, b);
  }, Lt.flushSync = function(g) {
    var v = p.T, b = c.p;
    try {
      if (p.T = null, c.p = 2, g) return g();
    } finally {
      p.T = v, c.p = b, c.d.f();
    }
  }, Lt.preconnect = function(g, v) {
    typeof g == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, c.d.C(g, v));
  }, Lt.prefetchDNS = function(g) {
    typeof g == "string" && c.d.D(g);
  }, Lt.preinit = function(g, v) {
    if (typeof g == "string" && v && typeof v.as == "string") {
      var b = v.as, S = h(b, v.crossOrigin), _ = typeof v.integrity == "string" ? v.integrity : void 0, T = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? c.d.S(
        g,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: S,
          integrity: _,
          fetchPriority: T
        }
      ) : b === "script" && c.d.X(g, {
        crossOrigin: S,
        integrity: _,
        fetchPriority: T,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Lt.preinitModule = function(g, v) {
    if (typeof g == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = h(
            v.as,
            v.crossOrigin
          );
          c.d.M(g, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0
          });
        }
      } else v == null && c.d.M(g);
  }, Lt.preload = function(g, v) {
    if (typeof g == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, S = h(b, v.crossOrigin);
      c.d.L(g, b, {
        crossOrigin: S,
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
  }, Lt.preloadModule = function(g, v) {
    if (typeof g == "string")
      if (v) {
        var b = h(v.as, v.crossOrigin);
        c.d.m(g, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0
        });
      } else c.d.m(g);
  }, Lt.requestFormReset = function(g) {
    c.d.r(g);
  }, Lt.unstable_batchedUpdates = function(g, v) {
    return g(v);
  }, Lt.useFormState = function(g, v, b) {
    return p.H.useFormState(g, v, b);
  }, Lt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Lt.version = "19.2.6", Lt;
}
var dg;
function kb() {
  if (dg) return Qo.exports;
  dg = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (s) {
        console.error(s);
      }
  }
  return a(), Qo.exports = zb(), Qo.exports;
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
var fg;
function Ub() {
  if (fg) return ui;
  fg = 1;
  var a = Ob(), s = dr(), u = kb();
  function c(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function p(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (f(e) !== e)
      throw Error(c(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var r = n.return;
      if (r === null) break;
      var o = r.alternate;
      if (o === null) {
        if (l = r.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (r.child === o.child) {
        for (o = r.child; o; ) {
          if (o === n) return g(r), e;
          if (o === l) return g(r), t;
          o = o.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== l.return) n = r, l = o;
      else {
        for (var m = !1, x = r.child; x; ) {
          if (x === n) {
            m = !0, n = r, l = o;
            break;
          }
          if (x === l) {
            m = !0, l = r, n = o;
            break;
          }
          x = x.sibling;
        }
        if (!m) {
          for (x = o.child; x; ) {
            if (x === n) {
              m = !0, n = o, l = r;
              break;
            }
            if (x === l) {
              m = !0, l = o, n = r;
              break;
            }
            x = x.sibling;
          }
          if (!m) throw Error(c(189));
        }
      }
      if (n.alternate !== l) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
    return n.stateNode.current === n ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var S = Object.assign, _ = Symbol.for("react.element"), T = Symbol.for("react.transitional.element"), R = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), V = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), G = Symbol.for("react.consumer"), Z = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), ae = Symbol.for("react.activity"), le = Symbol.for("react.memo_cache_sentinel"), te = Symbol.iterator;
  function w(e) {
    return e === null || typeof e != "object" ? null : (e = te && e[te] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ee = Symbol.for("react.client.reference");
  function J(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case A:
        return "Fragment";
      case H:
        return "Profiler";
      case V:
        return "StrictMode";
      case D:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case ae:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case R:
          return "Portal";
        case Z:
          return e.displayName || "Context";
        case G:
          return (e._context.displayName || "Context") + ".Consumer";
        case O:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case I:
          return t = e.displayName || null, t !== null ? t : J(e.type) || "Memo";
        case $:
          t = e._payload, e = e._init;
          try {
            return J(e(t));
          } catch {
          }
      }
    return null;
  }
  var re = Array.isArray, C = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ye = [], P = -1;
  function N(e) {
    return { current: e };
  }
  function L(e) {
    0 > P || (e.current = ye[P], ye[P] = null, P--);
  }
  function ne(e, t) {
    P++, ye[P] = e.current, e.current = t;
  }
  var F = N(null), ie = N(null), ue = N(null), fe = N(null);
  function Je(e, t) {
    switch (ne(ue, t), ne(ie, e), ne(F, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Rp(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Rp(t), e = wp(t, e);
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
    L(F), ne(F, e);
  }
  function Ne() {
    L(F), L(ie), L(ue);
  }
  function et(e) {
    e.memoizedState !== null && ne(fe, e);
    var t = F.current, n = wp(t, e.type);
    t !== n && (ne(ie, e), ne(F, n));
  }
  function ze(e) {
    ie.current === e && (L(F), L(ie)), fe.current === e && (L(fe), ni._currentValue = se);
  }
  var _t, rt;
  function Rt(e) {
    if (_t === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        _t = t && t[1] || "", rt = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + _t + e + rt;
  }
  var Tn = !1;
  function Nl(e, t) {
    if (!e || Tn) return "";
    Tn = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var K = function() {
                throw Error();
              };
              if (Object.defineProperty(K.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(K, []);
                } catch (q) {
                  var U = q;
                }
                Reflect.construct(e, [], K);
              } else {
                try {
                  K.call();
                } catch (q) {
                  U = q;
                }
                e.call(K.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (q) {
                U = q;
              }
              (K = e()) && typeof K.catch == "function" && K.catch(function() {
              });
            }
          } catch (q) {
            if (q && U && typeof q.stack == "string")
              return [q.stack, U.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = l.DetermineComponentFrameRoot(), m = o[0], x = o[1];
      if (m && x) {
        var j = m.split(`
`), k = x.split(`
`);
        for (r = l = 0; l < j.length && !j[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; r < k.length && !k[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (l === j.length || r === k.length)
          for (l = j.length - 1, r = k.length - 1; 1 <= l && 0 <= r && j[l] !== k[r]; )
            r--;
        for (; 1 <= l && 0 <= r; l--, r--)
          if (j[l] !== k[r]) {
            if (l !== 1 || r !== 1)
              do
                if (l--, r--, 0 > r || j[l] !== k[r]) {
                  var Y = `
` + j[l].replace(" at new ", " at ");
                  return e.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", e.displayName)), Y;
                }
              while (1 <= l && 0 <= r);
            break;
          }
      }
    } finally {
      Tn = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Rt(n) : "";
  }
  function He(e, t) {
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
        return Nl(e.type, !1);
      case 11:
        return Nl(e.type.render, !1);
      case 1:
        return Nl(e.type, !0);
      case 31:
        return Rt("Activity");
      default:
        return "";
    }
  }
  function Xe(e) {
    try {
      var t = "", n = null;
      do
        t += He(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Qe = Object.prototype.hasOwnProperty, $e = a.unstable_scheduleCallback, wt = a.unstable_cancelCallback, Ct = a.unstable_shouldYield, at = a.unstable_requestPaint, Ke = a.unstable_now, zn = a.unstable_getCurrentPriorityLevel, en = a.unstable_ImmediatePriority, Gn = a.unstable_UserBlockingPriority, Rn = a.unstable_NormalPriority, Mt = a.unstable_LowPriority, qt = a.unstable_IdlePriority, B = a.log, ce = a.unstable_setDisableYieldValue, je = null, ke = null;
  function tn(e) {
    if (typeof B == "function" && ce(e), ke && typeof ke.setStrictMode == "function")
      try {
        ke.setStrictMode(je, e);
      } catch {
      }
  }
  var nn = Math.clz32 ? Math.clz32 : hx, fx = Math.log, mx = Math.LN2;
  function hx(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (fx(e) / mx | 0) | 0;
  }
  var Oi = 256, zi = 262144, ki = 4194304;
  function Ja(e) {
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
  function Ui(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var r = 0, o = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var x = l & 134217727;
    return x !== 0 ? (l = x & ~o, l !== 0 ? r = Ja(l) : (m &= x, m !== 0 ? r = Ja(m) : n || (n = x & ~e, n !== 0 && (r = Ja(n))))) : (x = l & ~o, x !== 0 ? r = Ja(x) : m !== 0 ? r = Ja(m) : n || (n = l & ~e, n !== 0 && (r = Ja(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & o) === 0 && (o = r & -r, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function ps(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function px(e, t) {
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
  function rf() {
    var e = ki;
    return ki <<= 1, (ki & 62914560) === 0 && (ki = 4194304), e;
  }
  function wr(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function gs(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function gx(e, t, n, l, r, o) {
    var m = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, j = e.expirationTimes, k = e.hiddenUpdates;
    for (n = m & ~n; 0 < n; ) {
      var Y = 31 - nn(n), K = 1 << Y;
      x[Y] = 0, j[Y] = -1;
      var U = k[Y];
      if (U !== null)
        for (k[Y] = null, Y = 0; Y < U.length; Y++) {
          var q = U[Y];
          q !== null && (q.lane &= -536870913);
        }
      n &= ~K;
    }
    l !== 0 && cf(e, l, 0), o !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(m & ~t));
  }
  function cf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - nn(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function of(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - nn(n), r = 1 << l;
      r & t | e[l] & t && (e[l] |= t), n &= ~r;
    }
  }
  function df(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Cr(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Cr(e) {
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
  function Mr(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ff() {
    var e = W.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Jp(e.type));
  }
  function mf(e, t) {
    var n = W.p;
    try {
      return W.p = e, t();
    } finally {
      W.p = n;
    }
  }
  var pa = Math.random().toString(36).slice(2), At = "__reactFiber$" + pa, Qt = "__reactProps$" + pa, El = "__reactContainer$" + pa, Ar = "__reactEvents$" + pa, vx = "__reactListeners$" + pa, xx = "__reactHandles$" + pa, hf = "__reactResources$" + pa, vs = "__reactMarker$" + pa;
  function Dr(e) {
    delete e[At], delete e[Qt], delete e[Ar], delete e[vx], delete e[xx];
  }
  function Tl(e) {
    var t = e[At];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[El] || n[At]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = kp(e); e !== null; ) {
            if (n = e[At]) return n;
            e = kp(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Rl(e) {
    if (e = e[At] || e[El]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function xs(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function wl(e) {
    var t = e[hf];
    return t || (t = e[hf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function St(e) {
    e[vs] = !0;
  }
  var pf = /* @__PURE__ */ new Set(), gf = {};
  function Wa(e, t) {
    Cl(e, t), Cl(e + "Capture", t);
  }
  function Cl(e, t) {
    for (gf[e] = t, e = 0; e < t.length; e++)
      pf.add(t[e]);
  }
  var yx = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vf = {}, xf = {};
  function bx(e) {
    return Qe.call(xf, e) ? !0 : Qe.call(vf, e) ? !1 : yx.test(e) ? xf[e] = !0 : (vf[e] = !0, !1);
  }
  function Bi(e, t, n) {
    if (bx(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + n);
      }
  }
  function qi(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + n);
    }
  }
  function Yn(e, t, n, l) {
    if (l === null) e.removeAttribute(n);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, "" + l);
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
  function yf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function _x(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var r = l.get, o = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(m) {
          n = "" + m, o.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(m) {
          n = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Or(e) {
    if (!e._valueTracker) {
      var t = yf(e) ? "checked" : "value";
      e._valueTracker = _x(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function bf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = yf(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Li(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Sx = /[\n"\\]/g;
  function mn(e) {
    return e.replace(
      Sx,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function zr(e, t, n, l, r, o, m, x) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + fn(t)) : e.value !== "" + fn(t) && (e.value = "" + fn(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? kr(e, m, fn(t)) : n != null ? kr(e, m, fn(n)) : l != null && e.removeAttribute("value"), r == null && o != null && (e.defaultChecked = !!o), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + fn(x) : e.removeAttribute("name");
  }
  function _f(e, t, n, l, r, o, m, x) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Or(e);
        return;
      }
      n = n != null ? "" + fn(n) : "", t = t != null ? "" + fn(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? r, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = x ? e.checked : !!l, e.defaultChecked = !!l, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), Or(e);
  }
  function kr(e, t, n) {
    t === "number" && Li(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
  }
  function Ml(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + fn(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, l && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Sf(e, t, n) {
    if (t != null && (t = "" + fn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + fn(n) : "";
  }
  function jf(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(c(92));
        if (re(l)) {
          if (1 < l.length) throw Error(c(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = fn(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), Or(e);
  }
  function Al(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var jx = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Nf(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || jx.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Ef(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var r in t)
        l = t[r], t.hasOwnProperty(r) && n[r] !== l && Nf(e, r, l);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && Nf(e, o, t[o]);
  }
  function Ur(e) {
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
  var Nx = /* @__PURE__ */ new Map([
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
  ]), Ex = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Hi(e) {
    return Ex.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Vn() {
  }
  var Br = null;
  function qr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Dl = null, Ol = null;
  function Tf(e) {
    var t = Rl(e);
    if (t && (e = t.stateNode)) {
      var n = e[Qt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (zr(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + mn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var r = l[Qt] || null;
                if (!r) throw Error(c(90));
                zr(
                  l,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && bf(l);
          }
          break e;
        case "textarea":
          Sf(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Ml(e, !!n.multiple, t, !1);
      }
    }
  }
  var Lr = !1;
  function Rf(e, t, n) {
    if (Lr) return e(t, n);
    Lr = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Lr = !1, (Dl !== null || Ol !== null) && (Ru(), Dl && (t = Dl, e = Ol, Ol = Dl = null, Tf(t), e)))
        for (t = 0; t < e.length; t++) Tf(e[t]);
    }
  }
  function ys(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[Qt] || null;
    if (l === null) return null;
    n = l[t];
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
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        c(231, t, typeof n)
      );
    return n;
  }
  var Xn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Hr = !1;
  if (Xn)
    try {
      var bs = {};
      Object.defineProperty(bs, "passive", {
        get: function() {
          Hr = !0;
        }
      }), window.addEventListener("test", bs, bs), window.removeEventListener("test", bs, bs);
    } catch {
      Hr = !1;
    }
  var ga = null, $r = null, $i = null;
  function wf() {
    if ($i) return $i;
    var e, t = $r, n = t.length, l, r = "value" in ga ? ga.value : ga.textContent, o = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var m = n - e;
    for (l = 1; l <= m && t[n - l] === r[o - l]; l++) ;
    return $i = r.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Gi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Yi() {
    return !0;
  }
  function Cf() {
    return !1;
  }
  function Kt(e) {
    function t(n, l, r, o, m) {
      this._reactName = n, this._targetInst = r, this.type = l, this.nativeEvent = o, this.target = m, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(o) : o[x]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Yi : Cf, this.isPropagationStopped = Cf, this;
    }
    return S(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Yi);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Yi);
      },
      persist: function() {
      },
      isPersistent: Yi
    }), t;
  }
  var Pa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Vi = Kt(Pa), _s = S({}, Pa, { view: 0, detail: 0 }), Tx = Kt(_s), Gr, Yr, Ss, Xi = S({}, _s, {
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
    getModifierState: Xr,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Ss && (Ss && e.type === "mousemove" ? (Gr = e.screenX - Ss.screenX, Yr = e.screenY - Ss.screenY) : Yr = Gr = 0, Ss = e), Gr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Yr;
    }
  }), Mf = Kt(Xi), Rx = S({}, Xi, { dataTransfer: 0 }), wx = Kt(Rx), Cx = S({}, _s, { relatedTarget: 0 }), Vr = Kt(Cx), Mx = S({}, Pa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ax = Kt(Mx), Dx = S({}, Pa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Ox = Kt(Dx), zx = S({}, Pa, { data: 0 }), Af = Kt(zx), kx = {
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
  }, Ux = {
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
  }, Bx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function qx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Bx[e]) ? !!t[e] : !1;
  }
  function Xr() {
    return qx;
  }
  var Lx = S({}, _s, {
    key: function(e) {
      if (e.key) {
        var t = kx[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Gi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ux[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Xr,
    charCode: function(e) {
      return e.type === "keypress" ? Gi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Gi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Hx = Kt(Lx), $x = S({}, Xi, {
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
  }), Df = Kt($x), Gx = S({}, _s, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Xr
  }), Yx = Kt(Gx), Vx = S({}, Pa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xx = Kt(Vx), Qx = S({}, Xi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Kx = Kt(Qx), Fx = S({}, Pa, {
    newState: 0,
    oldState: 0
  }), Zx = Kt(Fx), Ix = [9, 13, 27, 32], Qr = Xn && "CompositionEvent" in window, js = null;
  Xn && "documentMode" in document && (js = document.documentMode);
  var Jx = Xn && "TextEvent" in window && !js, Of = Xn && (!Qr || js && 8 < js && 11 >= js), zf = " ", kf = !1;
  function Uf(e, t) {
    switch (e) {
      case "keyup":
        return Ix.indexOf(t.keyCode) !== -1;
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
  function Bf(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var zl = !1;
  function Wx(e, t) {
    switch (e) {
      case "compositionend":
        return Bf(t);
      case "keypress":
        return t.which !== 32 ? null : (kf = !0, zf);
      case "textInput":
        return e = t.data, e === zf && kf ? null : e;
      default:
        return null;
    }
  }
  function Px(e, t) {
    if (zl)
      return e === "compositionend" || !Qr && Uf(e, t) ? (e = wf(), $i = $r = ga = null, zl = !1, e) : null;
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
        return Of && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ey = {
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
  function qf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ey[e.type] : t === "textarea";
  }
  function Lf(e, t, n, l) {
    Dl ? Ol ? Ol.push(l) : Ol = [l] : Dl = l, t = zu(t, "onChange"), 0 < t.length && (n = new Vi(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Ns = null, Es = null;
  function ty(e) {
    _p(e, 0);
  }
  function Qi(e) {
    var t = xs(e);
    if (bf(t)) return e;
  }
  function Hf(e, t) {
    if (e === "change") return t;
  }
  var $f = !1;
  if (Xn) {
    var Kr;
    if (Xn) {
      var Fr = "oninput" in document;
      if (!Fr) {
        var Gf = document.createElement("div");
        Gf.setAttribute("oninput", "return;"), Fr = typeof Gf.oninput == "function";
      }
      Kr = Fr;
    } else Kr = !1;
    $f = Kr && (!document.documentMode || 9 < document.documentMode);
  }
  function Yf() {
    Ns && (Ns.detachEvent("onpropertychange", Vf), Es = Ns = null);
  }
  function Vf(e) {
    if (e.propertyName === "value" && Qi(Es)) {
      var t = [];
      Lf(
        t,
        Es,
        e,
        qr(e)
      ), Rf(ty, t);
    }
  }
  function ny(e, t, n) {
    e === "focusin" ? (Yf(), Ns = t, Es = n, Ns.attachEvent("onpropertychange", Vf)) : e === "focusout" && Yf();
  }
  function ay(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Qi(Es);
  }
  function ly(e, t) {
    if (e === "click") return Qi(t);
  }
  function sy(e, t) {
    if (e === "input" || e === "change")
      return Qi(t);
  }
  function iy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var an = typeof Object.is == "function" ? Object.is : iy;
  function Ts(e, t) {
    if (an(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var r = n[l];
      if (!Qe.call(t, r) || !an(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function Xf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Qf(e, t) {
    var n = Xf(e);
    e = 0;
    for (var l; n; ) {
      if (n.nodeType === 3) {
        if (l = e + n.textContent.length, e <= t && l >= t)
          return { node: n, offset: t - e };
        e = l;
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
      n = Xf(n);
    }
  }
  function Kf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Kf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ff(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Li(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Li(e.document);
    }
    return t;
  }
  function Zr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var uy = Xn && "documentMode" in document && 11 >= document.documentMode, kl = null, Ir = null, Rs = null, Jr = !1;
  function Zf(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Jr || kl == null || kl !== Li(l) || (l = kl, "selectionStart" in l && Zr(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Rs && Ts(Rs, l) || (Rs = l, l = zu(Ir, "onSelect"), 0 < l.length && (t = new Vi(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = kl)));
  }
  function el(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ul = {
    animationend: el("Animation", "AnimationEnd"),
    animationiteration: el("Animation", "AnimationIteration"),
    animationstart: el("Animation", "AnimationStart"),
    transitionrun: el("Transition", "TransitionRun"),
    transitionstart: el("Transition", "TransitionStart"),
    transitioncancel: el("Transition", "TransitionCancel"),
    transitionend: el("Transition", "TransitionEnd")
  }, Wr = {}, If = {};
  Xn && (If = document.createElement("div").style, "AnimationEvent" in window || (delete Ul.animationend.animation, delete Ul.animationiteration.animation, delete Ul.animationstart.animation), "TransitionEvent" in window || delete Ul.transitionend.transition);
  function tl(e) {
    if (Wr[e]) return Wr[e];
    if (!Ul[e]) return e;
    var t = Ul[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in If)
        return Wr[e] = t[n];
    return e;
  }
  var Jf = tl("animationend"), Wf = tl("animationiteration"), Pf = tl("animationstart"), ry = tl("transitionrun"), cy = tl("transitionstart"), oy = tl("transitioncancel"), em = tl("transitionend"), tm = /* @__PURE__ */ new Map(), Pr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Pr.push("scrollEnd");
  function wn(e, t) {
    tm.set(e, t), Wa(t, [e]);
  }
  var Ki = typeof reportError == "function" ? reportError : function(e) {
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
  }, hn = [], Bl = 0, ec = 0;
  function Fi() {
    for (var e = Bl, t = ec = Bl = 0; t < e; ) {
      var n = hn[t];
      hn[t++] = null;
      var l = hn[t];
      hn[t++] = null;
      var r = hn[t];
      hn[t++] = null;
      var o = hn[t];
      if (hn[t++] = null, l !== null && r !== null) {
        var m = l.pending;
        m === null ? r.next = r : (r.next = m.next, m.next = r), l.pending = r;
      }
      o !== 0 && nm(n, r, o);
    }
  }
  function Zi(e, t, n, l) {
    hn[Bl++] = e, hn[Bl++] = t, hn[Bl++] = n, hn[Bl++] = l, ec |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function tc(e, t, n, l) {
    return Zi(e, t, n, l), Ii(e);
  }
  function nl(e, t) {
    return Zi(e, null, null, t), Ii(e);
  }
  function nm(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var r = !1, o = e.return; o !== null; )
      o.childLanes |= n, l = o.alternate, l !== null && (l.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (r = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, r && t !== null && (r = 31 - nn(n), e = o.hiddenUpdates, l = e[r], l === null ? e[r] = [t] : l.push(t), t.lane = n | 536870912), o) : null;
  }
  function Ii(e) {
    if (50 < Zs)
      throw Zs = 0, oo = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ql = {};
  function dy(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, n, l) {
    return new dy(e, t, n, l);
  }
  function nc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Qn(e, t) {
    var n = e.alternate;
    return n === null ? (n = ln(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function am(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ji(e, t, n, l, r, o) {
    var m = 0;
    if (l = e, typeof e == "function") nc(e) && (m = 1);
    else if (typeof e == "string")
      m = gb(
        e,
        n,
        F.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case ae:
          return e = ln(31, n, t, r), e.elementType = ae, e.lanes = o, e;
        case A:
          return al(n.children, r, o, t);
        case V:
          m = 8, r |= 24;
          break;
        case H:
          return e = ln(12, n, t, r | 2), e.elementType = H, e.lanes = o, e;
        case D:
          return e = ln(13, n, t, r), e.elementType = D, e.lanes = o, e;
        case Q:
          return e = ln(19, n, t, r), e.elementType = Q, e.lanes = o, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Z:
                m = 10;
                break e;
              case G:
                m = 9;
                break e;
              case O:
                m = 11;
                break e;
              case I:
                m = 14;
                break e;
              case $:
                m = 16, l = null;
                break e;
            }
          m = 29, n = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = ln(m, n, t, r), t.elementType = e, t.type = l, t.lanes = o, t;
  }
  function al(e, t, n, l) {
    return e = ln(7, e, l, t), e.lanes = n, e;
  }
  function ac(e, t, n) {
    return e = ln(6, e, null, t), e.lanes = n, e;
  }
  function lm(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function lc(e, t, n) {
    return t = ln(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var sm = /* @__PURE__ */ new WeakMap();
  function pn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = sm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Xe(t)
      }, sm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Xe(t)
    };
  }
  var Ll = [], Hl = 0, Wi = null, ws = 0, gn = [], vn = 0, va = null, kn = 1, Un = "";
  function Kn(e, t) {
    Ll[Hl++] = ws, Ll[Hl++] = Wi, Wi = e, ws = t;
  }
  function im(e, t, n) {
    gn[vn++] = kn, gn[vn++] = Un, gn[vn++] = va, va = e;
    var l = kn;
    e = Un;
    var r = 32 - nn(l) - 1;
    l &= ~(1 << r), n += 1;
    var o = 32 - nn(t) + r;
    if (30 < o) {
      var m = r - r % 5;
      o = (l & (1 << m) - 1).toString(32), l >>= m, r -= m, kn = 1 << 32 - nn(t) + r | n << r | l, Un = o + e;
    } else
      kn = 1 << o | n << r | l, Un = e;
  }
  function sc(e) {
    e.return !== null && (Kn(e, 1), im(e, 1, 0));
  }
  function ic(e) {
    for (; e === Wi; )
      Wi = Ll[--Hl], Ll[Hl] = null, ws = Ll[--Hl], Ll[Hl] = null;
    for (; e === va; )
      va = gn[--vn], gn[vn] = null, Un = gn[--vn], gn[vn] = null, kn = gn[--vn], gn[vn] = null;
  }
  function um(e, t) {
    gn[vn++] = kn, gn[vn++] = Un, gn[vn++] = va, kn = t.id, Un = t.overflow, va = e;
  }
  var Dt = null, tt = null, Ae = !1, xa = null, xn = !1, uc = Error(c(519));
  function ya(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Cs(pn(t, e)), uc;
  }
  function rm(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[At] = e, t[Qt] = l, n) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Js.length; n++)
          Te(Js[n], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), _f(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), jf(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || Ep(t.textContent, n) ? (l.popover != null && (Te("beforetoggle", t), Te("toggle", t)), l.onScroll != null && Te("scroll", t), l.onScrollEnd != null && Te("scrollend", t), l.onClick != null && (t.onclick = Vn), t = !0) : t = !1, t || ya(e, !0);
  }
  function cm(e) {
    for (Dt = e.return; Dt; )
      switch (Dt.tag) {
        case 5:
        case 31:
        case 13:
          xn = !1;
          return;
        case 27:
        case 3:
          xn = !0;
          return;
        default:
          Dt = Dt.return;
      }
  }
  function $l(e) {
    if (e !== Dt) return !1;
    if (!Ae) return cm(e), Ae = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || To(e.type, e.memoizedProps)), n = !n), n && tt && ya(e), cm(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      tt = zp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      tt = zp(e);
    } else
      t === 27 ? (t = tt, Oa(e.type) ? (e = Ao, Ao = null, tt = e) : tt = t) : tt = Dt ? bn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ll() {
    tt = Dt = null, Ae = !1;
  }
  function rc() {
    var e = xa;
    return e !== null && (Jt === null ? Jt = e : Jt.push.apply(
      Jt,
      e
    ), xa = null), e;
  }
  function Cs(e) {
    xa === null ? xa = [e] : xa.push(e);
  }
  var cc = N(null), sl = null, Fn = null;
  function ba(e, t, n) {
    ne(cc, t._currentValue), t._currentValue = n;
  }
  function Zn(e) {
    e._currentValue = cc.current, L(cc);
  }
  function oc(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function dc(e, t, n, l) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var o = r.dependencies;
      if (o !== null) {
        var m = r.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var x = o;
          o = r;
          for (var j = 0; j < t.length; j++)
            if (x.context === t[j]) {
              o.lanes |= n, x = o.alternate, x !== null && (x.lanes |= n), oc(
                o.return,
                n,
                e
              ), l || (m = null);
              break e;
            }
          o = x.next;
        }
      } else if (r.tag === 18) {
        if (m = r.return, m === null) throw Error(c(341));
        m.lanes |= n, o = m.alternate, o !== null && (o.lanes |= n), oc(m, n, e), m = null;
      } else m = r.child;
      if (m !== null) m.return = r;
      else
        for (m = r; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (r = m.sibling, r !== null) {
            r.return = m.return, m = r;
            break;
          }
          m = m.return;
        }
      r = m;
    }
  }
  function Gl(e, t, n, l) {
    e = null;
    for (var r = t, o = !1; r !== null; ) {
      if (!o) {
        if ((r.flags & 524288) !== 0) o = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var m = r.alternate;
        if (m === null) throw Error(c(387));
        if (m = m.memoizedProps, m !== null) {
          var x = r.type;
          an(r.pendingProps.value, m.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (r === fe.current) {
        if (m = r.alternate, m === null) throw Error(c(387));
        m.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(ni) : e = [ni]);
      }
      r = r.return;
    }
    e !== null && dc(
      t,
      e,
      n,
      l
    ), t.flags |= 262144;
  }
  function Pi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!an(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function il(e) {
    sl = e, Fn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ot(e) {
    return om(sl, e);
  }
  function eu(e, t) {
    return sl === null && il(e), om(e, t);
  }
  function om(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Fn === null) {
      if (e === null) throw Error(c(308));
      Fn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Fn = Fn.next = t;
    return n;
  }
  var fy = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, my = a.unstable_scheduleCallback, hy = a.unstable_NormalPriority, ht = {
    $$typeof: Z,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function fc() {
    return {
      controller: new fy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ms(e) {
    e.refCount--, e.refCount === 0 && my(hy, function() {
      e.controller.abort();
    });
  }
  var As = null, mc = 0, Yl = 0, Vl = null;
  function py(e, t) {
    if (As === null) {
      var n = As = [];
      mc = 0, Yl = vo(), Vl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return mc++, t.then(dm, dm), t;
  }
  function dm() {
    if (--mc === 0 && As !== null) {
      Vl !== null && (Vl.status = "fulfilled");
      var e = As;
      As = null, Yl = 0, Vl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function gy(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        n.push(r);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var r = 0; r < n.length; r++) (0, n[r])(t);
      },
      function(r) {
        for (l.status = "rejected", l.reason = r, r = 0; r < n.length; r++)
          (0, n[r])(void 0);
      }
    ), l;
  }
  var fm = C.S;
  C.S = function(e, t) {
    Zh = Ke(), typeof t == "object" && t !== null && typeof t.then == "function" && py(e, t), fm !== null && fm(e, t);
  };
  var ul = N(null);
  function hc() {
    var e = ul.current;
    return e !== null ? e : We.pooledCache;
  }
  function tu(e, t) {
    t === null ? ne(ul, ul.current) : ne(ul, t.pool);
  }
  function mm() {
    var e = hc();
    return e === null ? null : { parent: ht._currentValue, pool: e };
  }
  var Xl = Error(c(460)), pc = Error(c(474)), nu = Error(c(542)), au = { then: function() {
  } };
  function hm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function pm(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Vn, Vn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, vm(e), e;
      default:
        if (typeof t.status == "string") t.then(Vn, Vn);
        else {
          if (e = We, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var r = t;
                r.status = "fulfilled", r.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var r = t;
                r.status = "rejected", r.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, vm(e), e;
        }
        throw cl = t, Xl;
    }
  }
  function rl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (cl = n, Xl) : n;
    }
  }
  var cl = null;
  function gm() {
    if (cl === null) throw Error(c(459));
    var e = cl;
    return cl = null, e;
  }
  function vm(e) {
    if (e === Xl || e === nu)
      throw Error(c(483));
  }
  var Ql = null, Ds = 0;
  function lu(e) {
    var t = Ds;
    return Ds += 1, Ql === null && (Ql = []), pm(Ql, e, t);
  }
  function Os(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function su(e, t) {
    throw t.$$typeof === _ ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function xm(e) {
    function t(M, E) {
      if (e) {
        var z = M.deletions;
        z === null ? (M.deletions = [E], M.flags |= 16) : z.push(E);
      }
    }
    function n(M, E) {
      if (!e) return null;
      for (; E !== null; )
        t(M, E), E = E.sibling;
      return null;
    }
    function l(M) {
      for (var E = /* @__PURE__ */ new Map(); M !== null; )
        M.key !== null ? E.set(M.key, M) : E.set(M.index, M), M = M.sibling;
      return E;
    }
    function r(M, E) {
      return M = Qn(M, E), M.index = 0, M.sibling = null, M;
    }
    function o(M, E, z) {
      return M.index = z, e ? (z = M.alternate, z !== null ? (z = z.index, z < E ? (M.flags |= 67108866, E) : z) : (M.flags |= 67108866, E)) : (M.flags |= 1048576, E);
    }
    function m(M) {
      return e && M.alternate === null && (M.flags |= 67108866), M;
    }
    function x(M, E, z, X) {
      return E === null || E.tag !== 6 ? (E = ac(z, M.mode, X), E.return = M, E) : (E = r(E, z), E.return = M, E);
    }
    function j(M, E, z, X) {
      var he = z.type;
      return he === A ? Y(
        M,
        E,
        z.props.children,
        X,
        z.key
      ) : E !== null && (E.elementType === he || typeof he == "object" && he !== null && he.$$typeof === $ && rl(he) === E.type) ? (E = r(E, z.props), Os(E, z), E.return = M, E) : (E = Ji(
        z.type,
        z.key,
        z.props,
        null,
        M.mode,
        X
      ), Os(E, z), E.return = M, E);
    }
    function k(M, E, z, X) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== z.containerInfo || E.stateNode.implementation !== z.implementation ? (E = lc(z, M.mode, X), E.return = M, E) : (E = r(E, z.children || []), E.return = M, E);
    }
    function Y(M, E, z, X, he) {
      return E === null || E.tag !== 7 ? (E = al(
        z,
        M.mode,
        X,
        he
      ), E.return = M, E) : (E = r(E, z), E.return = M, E);
    }
    function K(M, E, z) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = ac(
          "" + E,
          M.mode,
          z
        ), E.return = M, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case T:
            return z = Ji(
              E.type,
              E.key,
              E.props,
              null,
              M.mode,
              z
            ), Os(z, E), z.return = M, z;
          case R:
            return E = lc(
              E,
              M.mode,
              z
            ), E.return = M, E;
          case $:
            return E = rl(E), K(M, E, z);
        }
        if (re(E) || w(E))
          return E = al(
            E,
            M.mode,
            z,
            null
          ), E.return = M, E;
        if (typeof E.then == "function")
          return K(M, lu(E), z);
        if (E.$$typeof === Z)
          return K(
            M,
            eu(M, E),
            z
          );
        su(M, E);
      }
      return null;
    }
    function U(M, E, z, X) {
      var he = E !== null ? E.key : null;
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return he !== null ? null : x(M, E, "" + z, X);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case T:
            return z.key === he ? j(M, E, z, X) : null;
          case R:
            return z.key === he ? k(M, E, z, X) : null;
          case $:
            return z = rl(z), U(M, E, z, X);
        }
        if (re(z) || w(z))
          return he !== null ? null : Y(M, E, z, X, null);
        if (typeof z.then == "function")
          return U(
            M,
            E,
            lu(z),
            X
          );
        if (z.$$typeof === Z)
          return U(
            M,
            E,
            eu(M, z),
            X
          );
        su(M, z);
      }
      return null;
    }
    function q(M, E, z, X, he) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return M = M.get(z) || null, x(E, M, "" + X, he);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case T:
            return M = M.get(
              X.key === null ? z : X.key
            ) || null, j(E, M, X, he);
          case R:
            return M = M.get(
              X.key === null ? z : X.key
            ) || null, k(E, M, X, he);
          case $:
            return X = rl(X), q(
              M,
              E,
              z,
              X,
              he
            );
        }
        if (re(X) || w(X))
          return M = M.get(z) || null, Y(E, M, X, he, null);
        if (typeof X.then == "function")
          return q(
            M,
            E,
            z,
            lu(X),
            he
          );
        if (X.$$typeof === Z)
          return q(
            M,
            E,
            z,
            eu(E, X),
            he
          );
        su(E, X);
      }
      return null;
    }
    function oe(M, E, z, X) {
      for (var he = null, Ue = null, de = E, Se = E = 0, Ce = null; de !== null && Se < z.length; Se++) {
        de.index > Se ? (Ce = de, de = null) : Ce = de.sibling;
        var Be = U(
          M,
          de,
          z[Se],
          X
        );
        if (Be === null) {
          de === null && (de = Ce);
          break;
        }
        e && de && Be.alternate === null && t(M, de), E = o(Be, E, Se), Ue === null ? he = Be : Ue.sibling = Be, Ue = Be, de = Ce;
      }
      if (Se === z.length)
        return n(M, de), Ae && Kn(M, Se), he;
      if (de === null) {
        for (; Se < z.length; Se++)
          de = K(M, z[Se], X), de !== null && (E = o(
            de,
            E,
            Se
          ), Ue === null ? he = de : Ue.sibling = de, Ue = de);
        return Ae && Kn(M, Se), he;
      }
      for (de = l(de); Se < z.length; Se++)
        Ce = q(
          de,
          M,
          Se,
          z[Se],
          X
        ), Ce !== null && (e && Ce.alternate !== null && de.delete(
          Ce.key === null ? Se : Ce.key
        ), E = o(
          Ce,
          E,
          Se
        ), Ue === null ? he = Ce : Ue.sibling = Ce, Ue = Ce);
      return e && de.forEach(function(qa) {
        return t(M, qa);
      }), Ae && Kn(M, Se), he;
    }
    function ge(M, E, z, X) {
      if (z == null) throw Error(c(151));
      for (var he = null, Ue = null, de = E, Se = E = 0, Ce = null, Be = z.next(); de !== null && !Be.done; Se++, Be = z.next()) {
        de.index > Se ? (Ce = de, de = null) : Ce = de.sibling;
        var qa = U(M, de, Be.value, X);
        if (qa === null) {
          de === null && (de = Ce);
          break;
        }
        e && de && qa.alternate === null && t(M, de), E = o(qa, E, Se), Ue === null ? he = qa : Ue.sibling = qa, Ue = qa, de = Ce;
      }
      if (Be.done)
        return n(M, de), Ae && Kn(M, Se), he;
      if (de === null) {
        for (; !Be.done; Se++, Be = z.next())
          Be = K(M, Be.value, X), Be !== null && (E = o(Be, E, Se), Ue === null ? he = Be : Ue.sibling = Be, Ue = Be);
        return Ae && Kn(M, Se), he;
      }
      for (de = l(de); !Be.done; Se++, Be = z.next())
        Be = q(de, M, Se, Be.value, X), Be !== null && (e && Be.alternate !== null && de.delete(Be.key === null ? Se : Be.key), E = o(Be, E, Se), Ue === null ? he = Be : Ue.sibling = Be, Ue = Be);
      return e && de.forEach(function(Rb) {
        return t(M, Rb);
      }), Ae && Kn(M, Se), he;
    }
    function Ie(M, E, z, X) {
      if (typeof z == "object" && z !== null && z.type === A && z.key === null && (z = z.props.children), typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case T:
            e: {
              for (var he = z.key; E !== null; ) {
                if (E.key === he) {
                  if (he = z.type, he === A) {
                    if (E.tag === 7) {
                      n(
                        M,
                        E.sibling
                      ), X = r(
                        E,
                        z.props.children
                      ), X.return = M, M = X;
                      break e;
                    }
                  } else if (E.elementType === he || typeof he == "object" && he !== null && he.$$typeof === $ && rl(he) === E.type) {
                    n(
                      M,
                      E.sibling
                    ), X = r(E, z.props), Os(X, z), X.return = M, M = X;
                    break e;
                  }
                  n(M, E);
                  break;
                } else t(M, E);
                E = E.sibling;
              }
              z.type === A ? (X = al(
                z.props.children,
                M.mode,
                X,
                z.key
              ), X.return = M, M = X) : (X = Ji(
                z.type,
                z.key,
                z.props,
                null,
                M.mode,
                X
              ), Os(X, z), X.return = M, M = X);
            }
            return m(M);
          case R:
            e: {
              for (he = z.key; E !== null; ) {
                if (E.key === he)
                  if (E.tag === 4 && E.stateNode.containerInfo === z.containerInfo && E.stateNode.implementation === z.implementation) {
                    n(
                      M,
                      E.sibling
                    ), X = r(E, z.children || []), X.return = M, M = X;
                    break e;
                  } else {
                    n(M, E);
                    break;
                  }
                else t(M, E);
                E = E.sibling;
              }
              X = lc(z, M.mode, X), X.return = M, M = X;
            }
            return m(M);
          case $:
            return z = rl(z), Ie(
              M,
              E,
              z,
              X
            );
        }
        if (re(z))
          return oe(
            M,
            E,
            z,
            X
          );
        if (w(z)) {
          if (he = w(z), typeof he != "function") throw Error(c(150));
          return z = he.call(z), ge(
            M,
            E,
            z,
            X
          );
        }
        if (typeof z.then == "function")
          return Ie(
            M,
            E,
            lu(z),
            X
          );
        if (z.$$typeof === Z)
          return Ie(
            M,
            E,
            eu(M, z),
            X
          );
        su(M, z);
      }
      return typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint" ? (z = "" + z, E !== null && E.tag === 6 ? (n(M, E.sibling), X = r(E, z), X.return = M, M = X) : (n(M, E), X = ac(z, M.mode, X), X.return = M, M = X), m(M)) : n(M, E);
    }
    return function(M, E, z, X) {
      try {
        Ds = 0;
        var he = Ie(
          M,
          E,
          z,
          X
        );
        return Ql = null, he;
      } catch (de) {
        if (de === Xl || de === nu) throw de;
        var Ue = ln(29, de, null, M.mode);
        return Ue.lanes = X, Ue.return = M, Ue;
      } finally {
      }
    };
  }
  var ol = xm(!0), ym = xm(!1), _a = !1;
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
  function Sa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ja(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Le & 2) !== 0) {
      var r = l.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), l.pending = t, t = Ii(e), nm(e, null, n), t;
    }
    return Zi(e, l, t, n), Ii(e);
  }
  function zs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, of(e, n);
    }
  }
  function xc(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var r = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? r = o = m : o = o.next = m, n = n.next;
        } while (n !== null);
        o === null ? r = o = t : o = o.next = t;
      } else r = o = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: o,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var yc = !1;
  function ks() {
    if (yc) {
      var e = Vl;
      if (e !== null) throw e;
    }
  }
  function Us(e, t, n, l) {
    yc = !1;
    var r = e.updateQueue;
    _a = !1;
    var o = r.firstBaseUpdate, m = r.lastBaseUpdate, x = r.shared.pending;
    if (x !== null) {
      r.shared.pending = null;
      var j = x, k = j.next;
      j.next = null, m === null ? o = k : m.next = k, m = j;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, x = Y.lastBaseUpdate, x !== m && (x === null ? Y.firstBaseUpdate = k : x.next = k, Y.lastBaseUpdate = j));
    }
    if (o !== null) {
      var K = r.baseState;
      m = 0, Y = k = j = null, x = o;
      do {
        var U = x.lane & -536870913, q = U !== x.lane;
        if (q ? (we & U) === U : (l & U) === U) {
          U !== 0 && U === Yl && (yc = !0), Y !== null && (Y = Y.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var oe = e, ge = x;
            U = t;
            var Ie = n;
            switch (ge.tag) {
              case 1:
                if (oe = ge.payload, typeof oe == "function") {
                  K = oe.call(Ie, K, U);
                  break e;
                }
                K = oe;
                break e;
              case 3:
                oe.flags = oe.flags & -65537 | 128;
              case 0:
                if (oe = ge.payload, U = typeof oe == "function" ? oe.call(Ie, K, U) : oe, U == null) break e;
                K = S({}, K, U);
                break e;
              case 2:
                _a = !0;
            }
          }
          U = x.callback, U !== null && (e.flags |= 64, q && (e.flags |= 8192), q = r.callbacks, q === null ? r.callbacks = [U] : q.push(U));
        } else
          q = {
            lane: U,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, Y === null ? (k = Y = q, j = K) : Y = Y.next = q, m |= U;
        if (x = x.next, x === null) {
          if (x = r.shared.pending, x === null)
            break;
          q = x, x = q.next, q.next = null, r.lastBaseUpdate = q, r.shared.pending = null;
        }
      } while (!0);
      Y === null && (j = K), r.baseState = j, r.firstBaseUpdate = k, r.lastBaseUpdate = Y, o === null && (r.shared.lanes = 0), wa |= m, e.lanes = m, e.memoizedState = K;
    }
  }
  function bm(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function _m(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        bm(n[e], t);
  }
  var Kl = N(null), iu = N(0);
  function Sm(e, t) {
    e = la, ne(iu, e), ne(Kl, t), la = e | t.baseLanes;
  }
  function bc() {
    ne(iu, la), ne(Kl, Kl.current);
  }
  function _c() {
    la = iu.current, L(Kl), L(iu);
  }
  var sn = N(null), yn = null;
  function Na(e) {
    var t = e.alternate;
    ne(ct, ct.current & 1), ne(sn, e), yn === null && (t === null || Kl.current !== null || t.memoizedState !== null) && (yn = e);
  }
  function Sc(e) {
    ne(ct, ct.current), ne(sn, e), yn === null && (yn = e);
  }
  function jm(e) {
    e.tag === 22 ? (ne(ct, ct.current), ne(sn, e), yn === null && (yn = e)) : Ea();
  }
  function Ea() {
    ne(ct, ct.current), ne(sn, sn.current);
  }
  function un(e) {
    L(sn), yn === e && (yn = null), L(ct);
  }
  var ct = N(0);
  function uu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Co(n) || Mo(n)))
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
  var In = 0, _e = null, Fe = null, pt = null, ru = !1, Fl = !1, dl = !1, cu = 0, Bs = 0, Zl = null, vy = 0;
  function st() {
    throw Error(c(321));
  }
  function jc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!an(e[n], t[n])) return !1;
    return !0;
  }
  function Nc(e, t, n, l, r, o) {
    return In = o, _e = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? ih : Lc, dl = !1, o = n(l, r), dl = !1, Fl && (o = Em(
      t,
      n,
      l,
      r
    )), Nm(e), o;
  }
  function Nm(e) {
    C.H = Hs;
    var t = Fe !== null && Fe.next !== null;
    if (In = 0, pt = Fe = _e = null, ru = !1, Bs = 0, Zl = null, t) throw Error(c(300));
    e === null || gt || (e = e.dependencies, e !== null && Pi(e) && (gt = !0));
  }
  function Em(e, t, n, l) {
    _e = e;
    var r = 0;
    do {
      if (Fl && (Zl = null), Bs = 0, Fl = !1, 25 <= r) throw Error(c(301));
      if (r += 1, pt = Fe = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      C.H = uh, o = t(n, l);
    } while (Fl);
    return o;
  }
  function xy() {
    var e = C.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? qs(t) : t, e = e.useState()[0], (Fe !== null ? Fe.memoizedState : null) !== e && (_e.flags |= 1024), t;
  }
  function Ec() {
    var e = cu !== 0;
    return cu = 0, e;
  }
  function Tc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Rc(e) {
    if (ru) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      ru = !1;
    }
    In = 0, pt = Fe = _e = null, Fl = !1, Bs = cu = 0, Zl = null;
  }
  function Yt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return pt === null ? _e.memoizedState = pt = e : pt = pt.next = e, pt;
  }
  function ot() {
    if (Fe === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var t = pt === null ? _e.memoizedState : pt.next;
    if (t !== null)
      pt = t, Fe = e;
    else {
      if (e === null)
        throw _e.alternate === null ? Error(c(467)) : Error(c(310));
      Fe = e, e = {
        memoizedState: Fe.memoizedState,
        baseState: Fe.baseState,
        baseQueue: Fe.baseQueue,
        queue: Fe.queue,
        next: null
      }, pt === null ? _e.memoizedState = pt = e : pt = pt.next = e;
    }
    return pt;
  }
  function ou() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qs(e) {
    var t = Bs;
    return Bs += 1, Zl === null && (Zl = []), e = pm(Zl, e, t), t = _e, (pt === null ? t.memoizedState : pt.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? ih : Lc), e;
  }
  function du(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return qs(e);
      if (e.$$typeof === Z) return Ot(e);
    }
    throw Error(c(438, String(e)));
  }
  function wc(e) {
    var t = null, n = _e.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = _e.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = ou(), _e.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = le;
    return t.index++, n;
  }
  function Jn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function fu(e) {
    var t = ot();
    return Cc(t, Fe, e);
  }
  function Cc(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = n;
    var r = e.baseQueue, o = l.pending;
    if (o !== null) {
      if (r !== null) {
        var m = r.next;
        r.next = o.next, o.next = m;
      }
      t.baseQueue = r = o, l.pending = null;
    }
    if (o = e.baseState, r === null) e.memoizedState = o;
    else {
      t = r.next;
      var x = m = null, j = null, k = t, Y = !1;
      do {
        var K = k.lane & -536870913;
        if (K !== k.lane ? (we & K) === K : (In & K) === K) {
          var U = k.revertLane;
          if (U === 0)
            j !== null && (j = j.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }), K === Yl && (Y = !0);
          else if ((In & U) === U) {
            k = k.next, U === Yl && (Y = !0);
            continue;
          } else
            K = {
              lane: 0,
              revertLane: k.revertLane,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }, j === null ? (x = j = K, m = o) : j = j.next = K, _e.lanes |= U, wa |= U;
          K = k.action, dl && n(o, K), o = k.hasEagerState ? k.eagerState : n(o, K);
        } else
          U = {
            lane: K,
            revertLane: k.revertLane,
            gesture: k.gesture,
            action: k.action,
            hasEagerState: k.hasEagerState,
            eagerState: k.eagerState,
            next: null
          }, j === null ? (x = j = U, m = o) : j = j.next = U, _e.lanes |= K, wa |= K;
        k = k.next;
      } while (k !== null && k !== t);
      if (j === null ? m = o : j.next = x, !an(o, e.memoizedState) && (gt = !0, Y && (n = Vl, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = m, e.baseQueue = j, l.lastRenderedState = o;
    }
    return r === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Mc(e) {
    var t = ot(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, r = n.pending, o = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var m = r = r.next;
      do
        o = e(o, m.action), m = m.next;
      while (m !== r);
      an(o, t.memoizedState) || (gt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, l];
  }
  function Tm(e, t, n) {
    var l = _e, r = ot(), o = Ae;
    if (o) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else n = t();
    var m = !an(
      (Fe || r).memoizedState,
      n
    );
    if (m && (r.memoizedState = n, gt = !0), r = r.queue, Oc(Cm.bind(null, l, r, e), [
      e
    ]), r.getSnapshot !== t || m || pt !== null && pt.memoizedState.tag & 1) {
      if (l.flags |= 2048, Il(
        9,
        { destroy: void 0 },
        wm.bind(
          null,
          l,
          r,
          n,
          t
        ),
        null
      ), We === null) throw Error(c(349));
      o || (In & 127) !== 0 || Rm(l, t, n);
    }
    return n;
  }
  function Rm(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = _e.updateQueue, t === null ? (t = ou(), _e.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function wm(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Mm(t) && Am(e);
  }
  function Cm(e, t, n) {
    return n(function() {
      Mm(t) && Am(e);
    });
  }
  function Mm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !an(e, n);
    } catch {
      return !0;
    }
  }
  function Am(e) {
    var t = nl(e, 2);
    t !== null && Wt(t, e, 2);
  }
  function Ac(e) {
    var t = Yt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), dl) {
        tn(!0);
        try {
          n();
        } finally {
          tn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jn,
      lastRenderedState: e
    }, t;
  }
  function Dm(e, t, n, l) {
    return e.baseState = n, Cc(
      e,
      Fe,
      typeof l == "function" ? l : Jn
    );
  }
  function yy(e, t, n, l, r) {
    if (pu(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var o = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          o.listeners.push(m);
        }
      };
      C.T !== null ? n(!0) : o.isTransition = !1, l(o), n = t.pending, n === null ? (o.next = t.pending = o, Om(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function Om(e, t) {
    var n = t.action, l = t.payload, r = e.state;
    if (t.isTransition) {
      var o = C.T, m = {};
      C.T = m;
      try {
        var x = n(r, l), j = C.S;
        j !== null && j(m, x), zm(e, t, x);
      } catch (k) {
        Dc(e, t, k);
      } finally {
        o !== null && m.types !== null && (o.types = m.types), C.T = o;
      }
    } else
      try {
        o = n(r, l), zm(e, t, o);
      } catch (k) {
        Dc(e, t, k);
      }
  }
  function zm(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        km(e, t, l);
      },
      function(l) {
        return Dc(e, t, l);
      }
    ) : km(e, t, n);
  }
  function km(e, t, n) {
    t.status = "fulfilled", t.value = n, Um(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Om(e, n)));
  }
  function Dc(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, Um(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Um(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Bm(e, t) {
    return t;
  }
  function qm(e, t) {
    if (Ae) {
      var n = We.formState;
      if (n !== null) {
        e: {
          var l = _e;
          if (Ae) {
            if (tt) {
              t: {
                for (var r = tt, o = xn; r.nodeType !== 8; ) {
                  if (!o) {
                    r = null;
                    break t;
                  }
                  if (r = bn(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                o = r.data, r = o === "F!" || o === "F" ? r : null;
              }
              if (r) {
                tt = bn(
                  r.nextSibling
                ), l = r.data === "F!";
                break e;
              }
            }
            ya(l);
          }
          l = !1;
        }
        l && (t = n[0]);
      }
    }
    return n = Yt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bm,
      lastRenderedState: t
    }, n.queue = l, n = ah.bind(
      null,
      _e,
      l
    ), l.dispatch = n, l = Ac(!1), o = qc.bind(
      null,
      _e,
      !1,
      l.queue
    ), l = Yt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = r, n = yy.bind(
      null,
      _e,
      r,
      o,
      n
    ), r.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function Lm(e) {
    var t = ot();
    return Hm(t, Fe, e);
  }
  function Hm(e, t, n) {
    if (t = Cc(
      e,
      t,
      Bm
    )[0], e = fu(Jn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = qs(t);
      } catch (m) {
        throw m === Xl ? nu : m;
      }
    else l = t;
    t = ot();
    var r = t.queue, o = r.dispatch;
    return n !== t.memoizedState && (_e.flags |= 2048, Il(
      9,
      { destroy: void 0 },
      by.bind(null, r, n),
      null
    )), [l, o, e];
  }
  function by(e, t) {
    e.action = t;
  }
  function $m(e) {
    var t = ot(), n = Fe;
    if (n !== null)
      return Hm(t, n, e);
    ot(), t = t.memoizedState, n = ot();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function Il(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = _e.updateQueue, t === null && (t = ou(), _e.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Gm() {
    return ot().memoizedState;
  }
  function mu(e, t, n, l) {
    var r = Yt();
    _e.flags |= e, r.memoizedState = Il(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function hu(e, t, n, l) {
    var r = ot();
    l = l === void 0 ? null : l;
    var o = r.memoizedState.inst;
    Fe !== null && l !== null && jc(l, Fe.memoizedState.deps) ? r.memoizedState = Il(t, o, n, l) : (_e.flags |= e, r.memoizedState = Il(
      1 | t,
      o,
      n,
      l
    ));
  }
  function Ym(e, t) {
    mu(8390656, 8, e, t);
  }
  function Oc(e, t) {
    hu(2048, 8, e, t);
  }
  function _y(e) {
    _e.flags |= 4;
    var t = _e.updateQueue;
    if (t === null)
      t = ou(), _e.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Vm(e) {
    var t = ot().memoizedState;
    return _y({ ref: t, nextImpl: e }), function() {
      if ((Le & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Xm(e, t) {
    return hu(4, 2, e, t);
  }
  function Qm(e, t) {
    return hu(4, 4, e, t);
  }
  function Km(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Fm(e, t, n) {
    n = n != null ? n.concat([e]) : null, hu(4, 4, Km.bind(null, t, e), n);
  }
  function zc() {
  }
  function Zm(e, t) {
    var n = ot();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && jc(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function Im(e, t) {
    var n = ot();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && jc(t, l[1]))
      return l[0];
    if (l = e(), dl) {
      tn(!0);
      try {
        e();
      } finally {
        tn(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function kc(e, t, n) {
    return n === void 0 || (In & 1073741824) !== 0 && (we & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Jh(), _e.lanes |= e, wa |= e, n);
  }
  function Jm(e, t, n, l) {
    return an(n, t) ? n : Kl.current !== null ? (e = kc(e, n, l), an(e, t) || (gt = !0), e) : (In & 42) === 0 || (In & 1073741824) !== 0 && (we & 261930) === 0 ? (gt = !0, e.memoizedState = n) : (e = Jh(), _e.lanes |= e, wa |= e, t);
  }
  function Wm(e, t, n, l, r) {
    var o = W.p;
    W.p = o !== 0 && 8 > o ? o : 8;
    var m = C.T, x = {};
    C.T = x, qc(e, !1, t, n);
    try {
      var j = r(), k = C.S;
      if (k !== null && k(x, j), j !== null && typeof j == "object" && typeof j.then == "function") {
        var Y = gy(
          j,
          l
        );
        Ls(
          e,
          t,
          Y,
          on(e)
        );
      } else
        Ls(
          e,
          t,
          l,
          on(e)
        );
    } catch (K) {
      Ls(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: K },
        on()
      );
    } finally {
      W.p = o, m !== null && x.types !== null && (m.types = x.types), C.T = m;
    }
  }
  function Sy() {
  }
  function Uc(e, t, n, l) {
    if (e.tag !== 5) throw Error(c(476));
    var r = Pm(e).queue;
    Wm(
      e,
      r,
      t,
      se,
      n === null ? Sy : function() {
        return eh(e), n(l);
      }
    );
  }
  function Pm(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: se,
      baseState: se,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jn,
        lastRenderedState: se
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function eh(e) {
    var t = Pm(e);
    t.next === null && (t = e.alternate.memoizedState), Ls(
      e,
      t.next.queue,
      {},
      on()
    );
  }
  function Bc() {
    return Ot(ni);
  }
  function th() {
    return ot().memoizedState;
  }
  function nh() {
    return ot().memoizedState;
  }
  function jy(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = on();
          e = Sa(n);
          var l = ja(t, e, n);
          l !== null && (Wt(l, t, n), zs(l, t, n)), t = { cache: fc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Ny(e, t, n) {
    var l = on();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e) ? lh(t, n) : (n = tc(e, t, n, l), n !== null && (Wt(n, e, l), sh(n, t, l)));
  }
  function ah(e, t, n) {
    var l = on();
    Ls(e, t, n, l);
  }
  function Ls(e, t, n, l) {
    var r = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (pu(e)) lh(t, r);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var m = t.lastRenderedState, x = o(m, n);
          if (r.hasEagerState = !0, r.eagerState = x, an(x, m))
            return Zi(e, t, r, 0), We === null && Fi(), !1;
        } catch {
        } finally {
        }
      if (n = tc(e, t, r, l), n !== null)
        return Wt(n, e, l), sh(n, t, l), !0;
    }
    return !1;
  }
  function qc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: vo(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e)) {
      if (t) throw Error(c(479));
    } else
      t = tc(
        e,
        n,
        l,
        2
      ), t !== null && Wt(t, e, 2);
  }
  function pu(e) {
    var t = e.alternate;
    return e === _e || t !== null && t === _e;
  }
  function lh(e, t) {
    Fl = ru = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function sh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, of(e, n);
    }
  }
  var Hs = {
    readContext: Ot,
    use: du,
    useCallback: st,
    useContext: st,
    useEffect: st,
    useImperativeHandle: st,
    useLayoutEffect: st,
    useInsertionEffect: st,
    useMemo: st,
    useReducer: st,
    useRef: st,
    useState: st,
    useDebugValue: st,
    useDeferredValue: st,
    useTransition: st,
    useSyncExternalStore: st,
    useId: st,
    useHostTransitionStatus: st,
    useFormState: st,
    useActionState: st,
    useOptimistic: st,
    useMemoCache: st,
    useCacheRefresh: st
  };
  Hs.useEffectEvent = st;
  var ih = {
    readContext: Ot,
    use: du,
    useCallback: function(e, t) {
      return Yt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ot,
    useEffect: Ym,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, mu(
        4194308,
        4,
        Km.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return mu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      mu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Yt();
      t = t === void 0 ? null : t;
      var l = e();
      if (dl) {
        tn(!0);
        try {
          e();
        } finally {
          tn(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = Yt();
      if (n !== void 0) {
        var r = n(t);
        if (dl) {
          tn(!0);
          try {
            n(t);
          } finally {
            tn(!1);
          }
        }
      } else r = t;
      return l.memoizedState = l.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, l.queue = e, e = e.dispatch = Ny.bind(
        null,
        _e,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Yt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ac(e);
      var t = e.queue, n = ah.bind(null, _e, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var n = Yt();
      return kc(n, e, t);
    },
    useTransition: function() {
      var e = Ac(!1);
      return e = Wm.bind(
        null,
        _e,
        e.queue,
        !0,
        !1
      ), Yt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = _e, r = Yt();
      if (Ae) {
        if (n === void 0)
          throw Error(c(407));
        n = n();
      } else {
        if (n = t(), We === null)
          throw Error(c(349));
        (we & 127) !== 0 || Rm(l, t, n);
      }
      r.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return r.queue = o, Ym(Cm.bind(null, l, o, e), [
        e
      ]), l.flags |= 2048, Il(
        9,
        { destroy: void 0 },
        wm.bind(
          null,
          l,
          o,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = Yt(), t = We.identifierPrefix;
      if (Ae) {
        var n = Un, l = kn;
        n = (l & ~(1 << 32 - nn(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = cu++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = vy++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Bc,
    useFormState: qm,
    useActionState: qm,
    useOptimistic: function(e) {
      var t = Yt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = qc.bind(
        null,
        _e,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: wc,
    useCacheRefresh: function() {
      return Yt().memoizedState = jy.bind(
        null,
        _e
      );
    },
    useEffectEvent: function(e) {
      var t = Yt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Le & 2) !== 0)
          throw Error(c(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Lc = {
    readContext: Ot,
    use: du,
    useCallback: Zm,
    useContext: Ot,
    useEffect: Oc,
    useImperativeHandle: Fm,
    useInsertionEffect: Xm,
    useLayoutEffect: Qm,
    useMemo: Im,
    useReducer: fu,
    useRef: Gm,
    useState: function() {
      return fu(Jn);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var n = ot();
      return Jm(
        n,
        Fe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = fu(Jn)[0], t = ot().memoizedState;
      return [
        typeof e == "boolean" ? e : qs(e),
        t
      ];
    },
    useSyncExternalStore: Tm,
    useId: th,
    useHostTransitionStatus: Bc,
    useFormState: Lm,
    useActionState: Lm,
    useOptimistic: function(e, t) {
      var n = ot();
      return Dm(n, Fe, e, t);
    },
    useMemoCache: wc,
    useCacheRefresh: nh
  };
  Lc.useEffectEvent = Vm;
  var uh = {
    readContext: Ot,
    use: du,
    useCallback: Zm,
    useContext: Ot,
    useEffect: Oc,
    useImperativeHandle: Fm,
    useInsertionEffect: Xm,
    useLayoutEffect: Qm,
    useMemo: Im,
    useReducer: Mc,
    useRef: Gm,
    useState: function() {
      return Mc(Jn);
    },
    useDebugValue: zc,
    useDeferredValue: function(e, t) {
      var n = ot();
      return Fe === null ? kc(n, e, t) : Jm(
        n,
        Fe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Mc(Jn)[0], t = ot().memoizedState;
      return [
        typeof e == "boolean" ? e : qs(e),
        t
      ];
    },
    useSyncExternalStore: Tm,
    useId: th,
    useHostTransitionStatus: Bc,
    useFormState: $m,
    useActionState: $m,
    useOptimistic: function(e, t) {
      var n = ot();
      return Fe !== null ? Dm(n, Fe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: wc,
    useCacheRefresh: nh
  };
  uh.useEffectEvent = Vm;
  function Hc(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : S({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var $c = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = on(), r = Sa(l);
      r.payload = t, n != null && (r.callback = n), t = ja(e, r, l), t !== null && (Wt(t, e, l), zs(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = on(), r = Sa(l);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = ja(e, r, l), t !== null && (Wt(t, e, l), zs(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = on(), l = Sa(n);
      l.tag = 2, t != null && (l.callback = t), t = ja(e, l, n), t !== null && (Wt(t, e, n), zs(t, e, n));
    }
  };
  function rh(e, t, n, l, r, o, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, o, m) : t.prototype && t.prototype.isPureReactComponent ? !Ts(n, l) || !Ts(r, o) : !0;
  }
  function ch(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && $c.enqueueReplaceState(t, t.state, null);
  }
  function fl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = S({}, n));
      for (var r in e)
        n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function oh(e) {
    Ki(e);
  }
  function dh(e) {
    console.error(e);
  }
  function fh(e) {
    Ki(e);
  }
  function gu(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function mh(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Gc(e, t, n) {
    return n = Sa(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      gu(e, t);
    }, n;
  }
  function hh(e) {
    return e = Sa(e), e.tag = 3, e;
  }
  function ph(e, t, n, l) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var o = l.value;
      e.payload = function() {
        return r(o);
      }, e.callback = function() {
        mh(t, n, l);
      };
    }
    var m = n.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      mh(t, n, l), typeof r != "function" && (Ca === null ? Ca = /* @__PURE__ */ new Set([this]) : Ca.add(this));
      var x = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function Ey(e, t, n, l, r) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && Gl(
        t,
        n,
        r,
        !0
      ), n = sn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
            return yn === null ? wu() : n.alternate === null && it === 0 && (it = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, l === au ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), ho(e, l, r)), !1;
          case 22:
            return n.flags |= 65536, l === au ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), ho(e, l, r)), !1;
        }
        throw Error(c(435, n.tag));
      }
      return ho(e, l, r), wu(), !1;
    }
    if (Ae)
      return t = sn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, l !== uc && (e = Error(c(422), { cause: l }), Cs(pn(e, n)))) : (l !== uc && (t = Error(c(423), {
        cause: l
      }), Cs(
        pn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, l = pn(l, n), r = Gc(
        e.stateNode,
        l,
        r
      ), xc(e, r), it !== 4 && (it = 2)), !1;
    var o = Error(c(520), { cause: l });
    if (o = pn(o, n), Fs === null ? Fs = [o] : Fs.push(o), it !== 4 && (it = 2), t === null) return !0;
    l = pn(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = Gc(n.stateNode, l, e), xc(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Ca === null || !Ca.has(o))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = hh(r), ph(
              r,
              e,
              n,
              l
            ), xc(n, r), !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Yc = Error(c(461)), gt = !1;
  function zt(e, t, n, l) {
    t.child = e === null ? ym(t, null, n, l) : ol(
      t,
      e.child,
      n,
      l
    );
  }
  function gh(e, t, n, l, r) {
    n = n.render;
    var o = t.ref;
    if ("ref" in l) {
      var m = {};
      for (var x in l)
        x !== "ref" && (m[x] = l[x]);
    } else m = l;
    return il(t), l = Nc(
      e,
      t,
      n,
      m,
      o,
      r
    ), x = Ec(), e !== null && !gt ? (Tc(e, t, r), Wn(e, t, r)) : (Ae && x && sc(t), t.flags |= 1, zt(e, t, l, r), t.child);
  }
  function vh(e, t, n, l, r) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !nc(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, xh(
        e,
        t,
        o,
        l,
        r
      )) : (e = Ji(
        n.type,
        null,
        l,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !Jc(e, r)) {
      var m = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ts, n(m, l) && e.ref === t.ref)
        return Wn(e, t, r);
    }
    return t.flags |= 1, e = Qn(o, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function xh(e, t, n, l, r) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Ts(o, l) && e.ref === t.ref)
        if (gt = !1, t.pendingProps = l = o, Jc(e, r))
          (e.flags & 131072) !== 0 && (gt = !0);
        else
          return t.lanes = e.lanes, Wn(e, t, r);
    }
    return Vc(
      e,
      t,
      n,
      l,
      r
    );
  }
  function yh(e, t, n, l) {
    var r = l.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, r = 0; l !== null; )
            r = r | l.lanes | l.childLanes, l = l.sibling;
          l = r & ~o;
        } else l = 0, t.child = null;
        return bh(
          e,
          t,
          o,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && tu(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? Sm(t, o) : bc(), jm(t);
      else
        return l = t.lanes = 536870912, bh(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          l
        );
    } else
      o !== null ? (tu(t, o.cachePool), Sm(t, o), Ea(), t.memoizedState = null) : (e !== null && tu(t, null), bc(), Ea());
    return zt(e, t, r, n), t.child;
  }
  function $s(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function bh(e, t, n, l, r) {
    var o = hc();
    return o = o === null ? null : { parent: ht._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && tu(t, null), bc(), jm(t), e !== null && Gl(e, t, l, !0), t.childLanes = r, null;
  }
  function vu(e, t) {
    return t = yu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function _h(e, t, n) {
    return ol(t, e.child, null, n), e = vu(t, t.pendingProps), e.flags |= 2, un(t), t.memoizedState = null, e;
  }
  function Ty(e, t, n) {
    var l = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ae) {
        if (l.mode === "hidden")
          return e = vu(t, l), t.lanes = 536870912, $s(null, e);
        if (Sc(t), (e = tt) ? (e = Op(
          e,
          xn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: va !== null ? { id: kn, overflow: Un } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = lm(e), n.return = t, t.child = n, Dt = t, tt = null)) : e = null, e === null) throw ya(t);
        return t.lanes = 536870912, null;
      }
      return vu(t, l);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var m = o.dehydrated;
      if (Sc(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = _h(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (gt || Gl(e, t, n, !1), r = (n & e.childLanes) !== 0, gt || r) {
        if (l = We, l !== null && (m = df(l, n), m !== 0 && m !== o.retryLane))
          throw o.retryLane = m, nl(e, m), Wt(l, e, m), Yc;
        wu(), t = _h(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, tt = bn(m.nextSibling), Dt = t, Ae = !0, xa = null, xn = !1, e !== null && um(t, e), t = vu(t, l), t.flags |= 4096;
      return t;
    }
    return e = Qn(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function xu(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(c(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Vc(e, t, n, l, r) {
    return il(t), n = Nc(
      e,
      t,
      n,
      l,
      void 0,
      r
    ), l = Ec(), e !== null && !gt ? (Tc(e, t, r), Wn(e, t, r)) : (Ae && l && sc(t), t.flags |= 1, zt(e, t, n, r), t.child);
  }
  function Sh(e, t, n, l, r, o) {
    return il(t), t.updateQueue = null, n = Em(
      t,
      l,
      n,
      r
    ), Nm(e), l = Ec(), e !== null && !gt ? (Tc(e, t, o), Wn(e, t, o)) : (Ae && l && sc(t), t.flags |= 1, zt(e, t, n, o), t.child);
  }
  function jh(e, t, n, l, r) {
    if (il(t), t.stateNode === null) {
      var o = ql, m = n.contextType;
      typeof m == "object" && m !== null && (o = Ot(m)), o = new n(l, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = $c, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = l, o.state = t.memoizedState, o.refs = {}, gc(t), m = n.contextType, o.context = typeof m == "object" && m !== null ? Ot(m) : ql, o.state = t.memoizedState, m = n.getDerivedStateFromProps, typeof m == "function" && (Hc(
        t,
        n,
        m,
        l
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (m = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), m !== o.state && $c.enqueueReplaceState(o, o.state, null), Us(t, l, o, r), ks(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      o = t.stateNode;
      var x = t.memoizedProps, j = fl(n, x);
      o.props = j;
      var k = o.context, Y = n.contextType;
      m = ql, typeof Y == "object" && Y !== null && (m = Ot(Y));
      var K = n.getDerivedStateFromProps;
      Y = typeof K == "function" || typeof o.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, Y || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (x || k !== m) && ch(
        t,
        o,
        l,
        m
      ), _a = !1;
      var U = t.memoizedState;
      o.state = U, Us(t, l, o, r), ks(), k = t.memoizedState, x || U !== k || _a ? (typeof K == "function" && (Hc(
        t,
        n,
        K,
        l
      ), k = t.memoizedState), (j = _a || rh(
        t,
        n,
        j,
        l,
        U,
        k,
        m
      )) ? (Y || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = k), o.props = l, o.state = k, o.context = m, l = j) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      o = t.stateNode, vc(e, t), m = t.memoizedProps, Y = fl(n, m), o.props = Y, K = t.pendingProps, U = o.context, k = n.contextType, j = ql, typeof k == "object" && k !== null && (j = Ot(k)), x = n.getDerivedStateFromProps, (k = typeof x == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (m !== K || U !== j) && ch(
        t,
        o,
        l,
        j
      ), _a = !1, U = t.memoizedState, o.state = U, Us(t, l, o, r), ks();
      var q = t.memoizedState;
      m !== K || U !== q || _a || e !== null && e.dependencies !== null && Pi(e.dependencies) ? (typeof x == "function" && (Hc(
        t,
        n,
        x,
        l
      ), q = t.memoizedState), (Y = _a || rh(
        t,
        n,
        Y,
        l,
        U,
        q,
        j
      ) || e !== null && e.dependencies !== null && Pi(e.dependencies)) ? (k || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(l, q, j), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        l,
        q,
        j
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = q), o.props = l, o.state = q, o.context = j, l = Y) : (typeof o.componentDidUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && U === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return o = l, xu(e, t), l = (t.flags & 128) !== 0, o || l ? (o = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && l ? (t.child = ol(
      t,
      e.child,
      null,
      r
    ), t.child = ol(
      t,
      null,
      n,
      r
    )) : zt(e, t, n, r), t.memoizedState = o.state, e = t.child) : e = Wn(
      e,
      t,
      r
    ), e;
  }
  function Nh(e, t, n, l) {
    return ll(), t.flags |= 256, zt(e, t, n, l), t.child;
  }
  var Xc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Qc(e) {
    return { baseLanes: e, cachePool: mm() };
  }
  function Kc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= cn), e;
  }
  function Eh(e, t, n) {
    var l = t.pendingProps, r = !1, o = (t.flags & 128) !== 0, m;
    if ((m = o) || (m = e !== null && e.memoizedState === null ? !1 : (ct.current & 2) !== 0), m && (r = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ae) {
        if (r ? Na(t) : Ea(), (e = tt) ? (e = Op(
          e,
          xn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: va !== null ? { id: kn, overflow: Un } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = lm(e), n.return = t, t.child = n, Dt = t, tt = null)) : e = null, e === null) throw ya(t);
        return Mo(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var x = l.children;
      return l = l.fallback, r ? (Ea(), r = t.mode, x = yu(
        { mode: "hidden", children: x },
        r
      ), l = al(
        l,
        r,
        n,
        null
      ), x.return = t, l.return = t, x.sibling = l, t.child = x, l = t.child, l.memoizedState = Qc(n), l.childLanes = Kc(
        e,
        m,
        n
      ), t.memoizedState = Xc, $s(null, l)) : (Na(t), Fc(t, x));
    }
    var j = e.memoizedState;
    if (j !== null && (x = j.dehydrated, x !== null)) {
      if (o)
        t.flags & 256 ? (Na(t), t.flags &= -257, t = Zc(
          e,
          t,
          n
        )) : t.memoizedState !== null ? (Ea(), t.child = e.child, t.flags |= 128, t = null) : (Ea(), x = l.fallback, r = t.mode, l = yu(
          { mode: "visible", children: l.children },
          r
        ), x = al(
          x,
          r,
          n,
          null
        ), x.flags |= 2, l.return = t, x.return = t, l.sibling = x, t.child = l, ol(
          t,
          e.child,
          null,
          n
        ), l = t.child, l.memoizedState = Qc(n), l.childLanes = Kc(
          e,
          m,
          n
        ), t.memoizedState = Xc, t = $s(null, l));
      else if (Na(t), Mo(x)) {
        if (m = x.nextSibling && x.nextSibling.dataset, m) var k = m.dgst;
        m = k, l = Error(c(419)), l.stack = "", l.digest = m, Cs({ value: l, source: null, stack: null }), t = Zc(
          e,
          t,
          n
        );
      } else if (gt || Gl(e, t, n, !1), m = (n & e.childLanes) !== 0, gt || m) {
        if (m = We, m !== null && (l = df(m, n), l !== 0 && l !== j.retryLane))
          throw j.retryLane = l, nl(e, l), Wt(m, e, l), Yc;
        Co(x) || wu(), t = Zc(
          e,
          t,
          n
        );
      } else
        Co(x) ? (t.flags |= 192, t.child = e.child, t = null) : (e = j.treeContext, tt = bn(
          x.nextSibling
        ), Dt = t, Ae = !0, xa = null, xn = !1, e !== null && um(t, e), t = Fc(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return r ? (Ea(), x = l.fallback, r = t.mode, j = e.child, k = j.sibling, l = Qn(j, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = j.subtreeFlags & 65011712, k !== null ? x = Qn(
      k,
      x
    ) : (x = al(
      x,
      r,
      n,
      null
    ), x.flags |= 2), x.return = t, l.return = t, l.sibling = x, t.child = l, $s(null, l), l = t.child, x = e.child.memoizedState, x === null ? x = Qc(n) : (r = x.cachePool, r !== null ? (j = ht._currentValue, r = r.parent !== j ? { parent: j, pool: j } : r) : r = mm(), x = {
      baseLanes: x.baseLanes | n,
      cachePool: r
    }), l.memoizedState = x, l.childLanes = Kc(
      e,
      m,
      n
    ), t.memoizedState = Xc, $s(e.child, l)) : (Na(t), n = e.child, e = n.sibling, n = Qn(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Fc(e, t) {
    return t = yu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function yu(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function Zc(e, t, n) {
    return ol(t, e.child, null, n), e = Fc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Th(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), oc(e.return, t, n);
  }
  function Ic(e, t, n, l, r, o) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: r,
      treeForkCount: o
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = l, m.tail = n, m.tailMode = r, m.treeForkCount = o);
  }
  function Rh(e, t, n) {
    var l = t.pendingProps, r = l.revealOrder, o = l.tail;
    l = l.children;
    var m = ct.current, x = (m & 2) !== 0;
    if (x ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, ne(ct, m), zt(e, t, l, n), l = Ae ? ws : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Th(e, n, t);
        else if (e.tag === 19)
          Th(e, n, t);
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
    switch (r) {
      case "forwards":
        for (n = t.child, r = null; n !== null; )
          e = n.alternate, e !== null && uu(e) === null && (r = n), n = n.sibling;
        n = r, n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), Ic(
          t,
          !1,
          r,
          n,
          o,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, r = t.child, t.child = null; r !== null; ) {
          if (e = r.alternate, e !== null && uu(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        Ic(
          t,
          !0,
          n,
          null,
          o,
          l
        );
        break;
      case "together":
        Ic(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Wn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), wa |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Gl(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, n = Qn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Qn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Pi(e)));
  }
  function Ry(e, t, n) {
    switch (t.tag) {
      case 3:
        Je(t, t.stateNode.containerInfo), ba(t, ht, e.memoizedState.cache), ll();
        break;
      case 27:
      case 5:
        et(t);
        break;
      case 4:
        Je(t, t.stateNode.containerInfo);
        break;
      case 10:
        ba(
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
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (Na(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Eh(e, t, n) : (Na(t), e = Wn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        Na(t);
        break;
      case 19:
        var r = (e.flags & 128) !== 0;
        if (l = (n & t.childLanes) !== 0, l || (Gl(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), r) {
          if (l)
            return Rh(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), ne(ct, ct.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, yh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ba(t, ht, e.memoizedState.cache);
    }
    return Wn(e, t, n);
  }
  function wh(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        gt = !0;
      else {
        if (!Jc(e, n) && (t.flags & 128) === 0)
          return gt = !1, Ry(
            e,
            t,
            n
          );
        gt = (e.flags & 131072) !== 0;
      }
    else
      gt = !1, Ae && (t.flags & 1048576) !== 0 && im(t, ws, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = rl(t.elementType), t.type = e, typeof e == "function")
            nc(e) ? (l = fl(e, l), t.tag = 1, t = jh(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = Vc(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === O) {
                t.tag = 11, t = gh(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (r === I) {
                t.tag = 14, t = vh(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              }
            }
            throw t = J(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return Vc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, r = fl(
          l,
          t.pendingProps
        ), jh(
          e,
          t,
          l,
          r,
          n
        );
      case 3:
        e: {
          if (Je(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          l = t.pendingProps;
          var o = t.memoizedState;
          r = o.element, vc(e, t), Us(t, l, null, n);
          var m = t.memoizedState;
          if (l = m.cache, ba(t, ht, l), l !== o.cache && dc(
            t,
            [ht],
            n,
            !0
          ), ks(), l = m.element, o.isDehydrated)
            if (o = {
              element: l,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = Nh(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== r) {
              r = pn(
                Error(c(424)),
                t
              ), Cs(r), t = Nh(
                e,
                t,
                l,
                n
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
              for (tt = bn(e.firstChild), Dt = t, Ae = !0, xa = null, xn = !0, n = ym(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 4096, n = n.sibling;
            }
          else {
            if (ll(), l === r) {
              t = Wn(
                e,
                t,
                n
              );
              break e;
            }
            zt(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return xu(e, t), e === null ? (n = Lp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Ae || (n = t.type, e = t.pendingProps, l = ku(
          ue.current
        ).createElement(n), l[At] = t, l[Qt] = e, kt(l, n, e), St(l), t.stateNode = l) : t.memoizedState = Lp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return et(t), e === null && Ae && (l = t.stateNode = Up(
          t.type,
          t.pendingProps,
          ue.current
        ), Dt = t, xn = !0, r = tt, Oa(t.type) ? (Ao = r, tt = bn(l.firstChild)) : tt = r), zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), xu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ae && ((r = l = tt) && (l = ab(
          l,
          t.type,
          t.pendingProps,
          xn
        ), l !== null ? (t.stateNode = l, Dt = t, tt = bn(l.firstChild), xn = !1, r = !0) : r = !1), r || ya(t)), et(t), r = t.type, o = t.pendingProps, m = e !== null ? e.memoizedProps : null, l = o.children, To(r, o) ? l = null : m !== null && To(r, m) && (t.flags |= 32), t.memoizedState !== null && (r = Nc(
          e,
          t,
          xy,
          null,
          null,
          n
        ), ni._currentValue = r), xu(e, t), zt(e, t, l, n), t.child;
      case 6:
        return e === null && Ae && ((e = n = tt) && (n = lb(
          n,
          t.pendingProps,
          xn
        ), n !== null ? (t.stateNode = n, Dt = t, tt = null, e = !0) : e = !1), e || ya(t)), null;
      case 13:
        return Eh(e, t, n);
      case 4:
        return Je(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = ol(
          t,
          null,
          l,
          n
        ) : zt(e, t, l, n), t.child;
      case 11:
        return gh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return zt(
          e,
          t,
          t.pendingProps,
          n
        ), t.child;
      case 8:
        return zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return l = t.pendingProps, ba(t, t.type, l.value), zt(e, t, l.children, n), t.child;
      case 9:
        return r = t.type._context, l = t.pendingProps.children, il(t), r = Ot(r), l = l(r), t.flags |= 1, zt(e, t, l, n), t.child;
      case 14:
        return vh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return xh(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Rh(e, t, n);
      case 31:
        return Ty(e, t, n);
      case 22:
        return yh(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return il(t), l = Ot(ht), e === null ? (r = hc(), r === null && (r = We, o = fc(), r.pooledCache = o, o.refCount++, o !== null && (r.pooledCacheLanes |= n), r = o), t.memoizedState = { parent: l, cache: r }, gc(t), ba(t, ht, r)) : ((e.lanes & n) !== 0 && (vc(e, t), Us(t, null, null, n), ks()), r = e.memoizedState, o = t.memoizedState, r.parent !== l ? (r = { parent: l, cache: l }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), ba(t, ht, l)) : (l = o.cache, ba(t, ht, l), l !== r.cache && dc(
          t,
          [ht],
          n,
          !0
        ))), zt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Pn(e) {
    e.flags |= 4;
  }
  function Wc(e, t, n, l, r) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (tp()) e.flags |= 8192;
        else
          throw cl = au, pc;
    } else e.flags &= -16777217;
  }
  function Ch(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Vp(t))
      if (tp()) e.flags |= 8192;
      else
        throw cl = au, pc;
  }
  function bu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? rf() : 536870912, e.lanes |= t, es |= t);
  }
  function Gs(e, t) {
    if (!Ae)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
        case "collapsed":
          n = e.tail;
          for (var l = null; n !== null; )
            n.alternate !== null && (l = n), n = n.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
      }
  }
  function nt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags & 65011712, l |= r.flags & 65011712, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function wy(e, t, n) {
    var l = t.pendingProps;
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
        return nt(t), null;
      case 1:
        return nt(t), null;
      case 3:
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Zn(ht), Ne(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && ($l(t) ? Pn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, rc())), nt(t), null;
      case 26:
        var r = t.type, o = t.memoizedState;
        return e === null ? (Pn(t), o !== null ? (nt(t), Ch(t, o)) : (nt(t), Wc(
          t,
          r,
          null,
          l,
          n
        ))) : o ? o !== e.memoizedState ? (Pn(t), nt(t), Ch(t, o)) : (nt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Pn(t), nt(t), Wc(
          t,
          r,
          e,
          l,
          n
        )), null;
      case 27:
        if (ze(t), n = ue.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Pn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(c(166));
            return nt(t), null;
          }
          e = F.current, $l(t) ? rm(t) : (e = Up(r, l, n), t.stateNode = e, Pn(t));
        }
        return nt(t), null;
      case 5:
        if (ze(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Pn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(c(166));
            return nt(t), null;
          }
          if (o = F.current, $l(t))
            rm(t);
          else {
            var m = ku(
              ue.current
            );
            switch (o) {
              case 1:
                o = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                o = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    o = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    o = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    o = m.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof l.is == "string" ? m.createElement("select", {
                      is: l.is
                    }) : m.createElement("select"), l.multiple ? o.multiple = !0 : l.size && (o.size = l.size);
                    break;
                  default:
                    o = typeof l.is == "string" ? m.createElement(r, { is: l.is }) : m.createElement(r);
                }
            }
            o[At] = t, o[Qt] = l;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                o.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = o;
            e: switch (kt(o, r, l), r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && Pn(t);
          }
        }
        return nt(t), Wc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Pn(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = ue.current, $l(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, r = Dt, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  l = r.memoizedProps;
              }
            e[At] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Ep(e.nodeValue, n)), e || ya(t, !0);
          } else
            e = ku(e).createTextNode(
              l
            ), e[At] = t, t.stateNode = e;
        }
        return nt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = $l(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[At] = t;
            } else
              ll(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            nt(t), e = !1;
          } else
            n = rc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (un(t), t) : (un(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return nt(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = $l(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(c(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(c(317));
              r[At] = t;
            } else
              ll(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            nt(t), r = !1;
          } else
            r = rc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (un(t), t) : (un(t), null);
        }
        return un(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), o = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (o = l.memoizedState.cachePool.pool), o !== r && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), bu(t, t.updateQueue), nt(t), null);
      case 4:
        return Ne(), e === null && _o(t.stateNode.containerInfo), nt(t), null;
      case 10:
        return Zn(t.type), nt(t), null;
      case 19:
        if (L(ct), l = t.memoizedState, l === null) return nt(t), null;
        if (r = (t.flags & 128) !== 0, o = l.rendering, o === null)
          if (r) Gs(l, !1);
          else {
            if (it !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = uu(e), o !== null) {
                  for (t.flags |= 128, Gs(l, !1), e = o.updateQueue, t.updateQueue = e, bu(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    am(n, e), n = n.sibling;
                  return ne(
                    ct,
                    ct.current & 1 | 2
                  ), Ae && Kn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Ke() > Eu && (t.flags |= 128, r = !0, Gs(l, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = uu(o), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, bu(t, e), Gs(l, !0), l.tail === null && l.tailMode === "hidden" && !o.alternate && !Ae)
                return nt(t), null;
            } else
              2 * Ke() - l.renderingStartTime > Eu && n !== 536870912 && (t.flags |= 128, r = !0, Gs(l, !1), t.lanes = 4194304);
          l.isBackwards ? (o.sibling = t.child, t.child = o) : (e = l.last, e !== null ? e.sibling = o : t.child = o, l.last = o);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Ke(), e.sibling = null, n = ct.current, ne(
          ct,
          r ? n & 1 | 2 : n & 1
        ), Ae && Kn(t, l.treeForkCount), e) : (nt(t), null);
      case 22:
      case 23:
        return un(t), _c(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (nt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : nt(t), n = t.updateQueue, n !== null && bu(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && L(ul), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Zn(ht), nt(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(c(156, t.tag));
  }
  function Cy(e, t) {
    switch (ic(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zn(ht), Ne(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ze(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (un(t), t.alternate === null)
            throw Error(c(340));
          ll();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (un(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          ll();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return L(ct), null;
      case 4:
        return Ne(), null;
      case 10:
        return Zn(t.type), null;
      case 22:
      case 23:
        return un(t), _c(), e !== null && L(ul), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Zn(ht), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Mh(e, t) {
    switch (ic(t), t.tag) {
      case 3:
        Zn(ht), Ne();
        break;
      case 26:
      case 27:
      case 5:
        ze(t);
        break;
      case 4:
        Ne();
        break;
      case 31:
        t.memoizedState !== null && un(t);
        break;
      case 13:
        un(t);
        break;
      case 19:
        L(ct);
        break;
      case 10:
        Zn(t.type);
        break;
      case 22:
      case 23:
        un(t), _c(), e !== null && L(ul);
        break;
      case 24:
        Zn(ht);
    }
  }
  function Ys(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var r = l.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var o = n.create, m = n.inst;
            l = o(), m.destroy = l;
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (x) {
      Ye(t, t.return, x);
    }
  }
  function Ta(e, t, n) {
    try {
      var l = t.updateQueue, r = l !== null ? l.lastEffect : null;
      if (r !== null) {
        var o = r.next;
        l = o;
        do {
          if ((l.tag & e) === e) {
            var m = l.inst, x = m.destroy;
            if (x !== void 0) {
              m.destroy = void 0, r = t;
              var j = n, k = x;
              try {
                k();
              } catch (Y) {
                Ye(
                  r,
                  j,
                  Y
                );
              }
            }
          }
          l = l.next;
        } while (l !== o);
      }
    } catch (Y) {
      Ye(t, t.return, Y);
    }
  }
  function Ah(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        _m(t, n);
      } catch (l) {
        Ye(e, e.return, l);
      }
    }
  }
  function Dh(e, t, n) {
    n.props = fl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Ye(e, t, l);
    }
  }
  function Vs(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(l) : n.current = l;
      }
    } catch (r) {
      Ye(e, t, r);
    }
  }
  function Bn(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (r) {
          Ye(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ye(e, t, r);
        }
      else n.current = null;
  }
  function Oh(e) {
    var t = e.type, n = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && l.focus();
          break e;
        case "img":
          n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet);
      }
    } catch (r) {
      Ye(e, e.return, r);
    }
  }
  function Pc(e, t, n) {
    try {
      var l = e.stateNode;
      Jy(l, e.type, n, t), l[Qt] = t;
    } catch (r) {
      Ye(e, e.return, r);
    }
  }
  function zh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Oa(e.type) || e.tag === 4;
  }
  function eo(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || zh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Oa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function to(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vn));
    else if (l !== 4 && (l === 27 && Oa(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
      for (to(e, t, n), e = e.sibling; e !== null; )
        to(e, t, n), e = e.sibling;
  }
  function _u(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (l !== 4 && (l === 27 && Oa(e.type) && (n = e.stateNode), e = e.child, e !== null))
      for (_u(e, t, n), e = e.sibling; e !== null; )
        _u(e, t, n), e = e.sibling;
  }
  function kh(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      kt(t, l, n), t[At] = e, t[Qt] = n;
    } catch (o) {
      Ye(e, e.return, o);
    }
  }
  var ea = !1, vt = !1, no = !1, Uh = typeof WeakSet == "function" ? WeakSet : Set, jt = null;
  function My(e, t) {
    if (e = e.containerInfo, No = Gu, e = Ff(e), Zr(e)) {
      if ("selectionStart" in e)
        var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var l = n.getSelection && n.getSelection();
          if (l && l.rangeCount !== 0) {
            n = l.anchorNode;
            var r = l.anchorOffset, o = l.focusNode;
            l = l.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break e;
            }
            var m = 0, x = -1, j = -1, k = 0, Y = 0, K = e, U = null;
            t: for (; ; ) {
              for (var q; K !== n || r !== 0 && K.nodeType !== 3 || (x = m + r), K !== o || l !== 0 && K.nodeType !== 3 || (j = m + l), K.nodeType === 3 && (m += K.nodeValue.length), (q = K.firstChild) !== null; )
                U = K, K = q;
              for (; ; ) {
                if (K === e) break t;
                if (U === n && ++k === r && (x = m), U === o && ++Y === l && (j = m), (q = K.nextSibling) !== null) break;
                K = U, U = K.parentNode;
              }
              K = q;
            }
            n = x === -1 || j === -1 ? null : { start: x, end: j };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Eo = { focusedElem: e, selectionRange: n }, Gu = !1, jt = t; jt !== null; )
      if (t = jt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, jt = e;
      else
        for (; jt !== null; ) {
          switch (t = jt, o = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (n = 0; n < e.length; n++)
                  r = e[n], r.ref.impl = r.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && o !== null) {
                e = void 0, n = t, r = o.memoizedProps, o = o.memoizedState, l = n.stateNode;
                try {
                  var oe = fl(
                    n.type,
                    r
                  );
                  e = l.getSnapshotBeforeUpdate(
                    oe,
                    o
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (ge) {
                  Ye(
                    n,
                    n.return,
                    ge
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9)
                  wo(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      wo(e);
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
              if ((e & 1024) !== 0) throw Error(c(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, jt = e;
            break;
          }
          jt = t.return;
        }
  }
  function Bh(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        na(e, n), l & 4 && Ys(5, n);
        break;
      case 1:
        if (na(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Ye(n, n.return, m);
            }
          else {
            var r = fl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                r,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              Ye(
                n,
                n.return,
                m
              );
            }
          }
        l & 64 && Ah(n), l & 512 && Vs(n, n.return);
        break;
      case 3:
        if (na(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            _m(e, t);
          } catch (m) {
            Ye(n, n.return, m);
          }
        }
        break;
      case 27:
        t === null && l & 4 && kh(n);
      case 26:
      case 5:
        na(e, n), t === null && l & 4 && Oh(n), l & 512 && Vs(n, n.return);
        break;
      case 12:
        na(e, n);
        break;
      case 31:
        na(e, n), l & 4 && Hh(e, n);
        break;
      case 13:
        na(e, n), l & 4 && $h(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ly.bind(
          null,
          n
        ), sb(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || ea, !l) {
          t = t !== null && t.memoizedState !== null || vt, r = ea;
          var o = vt;
          ea = l, (vt = t) && !o ? aa(
            e,
            n,
            (n.subtreeFlags & 8772) !== 0
          ) : na(e, n), ea = r, vt = o;
        }
        break;
      case 30:
        break;
      default:
        na(e, n);
    }
  }
  function qh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, qh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Dr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var lt = null, Ft = !1;
  function ta(e, t, n) {
    for (n = n.child; n !== null; )
      Lh(e, t, n), n = n.sibling;
  }
  function Lh(e, t, n) {
    if (ke && typeof ke.onCommitFiberUnmount == "function")
      try {
        ke.onCommitFiberUnmount(je, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        vt || Bn(n, t), ta(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        vt || Bn(n, t);
        var l = lt, r = Ft;
        Oa(n.type) && (lt = n.stateNode, Ft = !1), ta(
          e,
          t,
          n
        ), Ps(n.stateNode), lt = l, Ft = r;
        break;
      case 5:
        vt || Bn(n, t);
      case 6:
        if (l = lt, r = Ft, lt = null, ta(
          e,
          t,
          n
        ), lt = l, Ft = r, lt !== null)
          if (Ft)
            try {
              (lt.nodeType === 9 ? lt.body : lt.nodeName === "HTML" ? lt.ownerDocument.body : lt).removeChild(n.stateNode);
            } catch (o) {
              Ye(
                n,
                t,
                o
              );
            }
          else
            try {
              lt.removeChild(n.stateNode);
            } catch (o) {
              Ye(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        lt !== null && (Ft ? (e = lt, Ap(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), rs(e)) : Ap(lt, n.stateNode));
        break;
      case 4:
        l = lt, r = Ft, lt = n.stateNode.containerInfo, Ft = !0, ta(
          e,
          t,
          n
        ), lt = l, Ft = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ta(2, n, t), vt || Ta(4, n, t), ta(
          e,
          t,
          n
        );
        break;
      case 1:
        vt || (Bn(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Dh(
          n,
          t,
          l
        )), ta(
          e,
          t,
          n
        );
        break;
      case 21:
        ta(
          e,
          t,
          n
        );
        break;
      case 22:
        vt = (l = vt) || n.memoizedState !== null, ta(
          e,
          t,
          n
        ), vt = l;
        break;
      default:
        ta(
          e,
          t,
          n
        );
    }
  }
  function Hh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        rs(e);
      } catch (n) {
        Ye(t, t.return, n);
      }
    }
  }
  function $h(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        rs(e);
      } catch (n) {
        Ye(t, t.return, n);
      }
  }
  function Ay(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Uh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Uh()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function Su(e, t) {
    var n = Ay(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var r = Hy.bind(null, e, l);
        l.then(r, r);
      }
    });
  }
  function Zt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var r = n[l], o = e, m = t, x = m;
        e: for (; x !== null; ) {
          switch (x.tag) {
            case 27:
              if (Oa(x.type)) {
                lt = x.stateNode, Ft = !1;
                break e;
              }
              break;
            case 5:
              lt = x.stateNode, Ft = !1;
              break e;
            case 3:
            case 4:
              lt = x.stateNode.containerInfo, Ft = !0;
              break e;
          }
          x = x.return;
        }
        if (lt === null) throw Error(c(160));
        Lh(o, m, r), lt = null, Ft = !1, o = r.alternate, o !== null && (o.return = null), r.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Gh(t, e), t = t.sibling;
  }
  var Cn = null;
  function Gh(e, t) {
    var n = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Zt(t, e), It(e), l & 4 && (Ta(3, e, e.return), Ys(3, e), Ta(5, e, e.return));
        break;
      case 1:
        Zt(t, e), It(e), l & 512 && (vt || n === null || Bn(n, n.return)), l & 64 && ea && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
        break;
      case 26:
        var r = Cn;
        if (Zt(t, e), It(e), l & 512 && (vt || n === null || Bn(n, n.return)), l & 4) {
          var o = n !== null ? n.memoizedState : null;
          if (l = e.memoizedState, n === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, n = e.memoizedProps, r = r.ownerDocument || r;
                  t: switch (l) {
                    case "title":
                      o = r.getElementsByTagName("title")[0], (!o || o[vs] || o[At] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = r.createElement(l), r.head.insertBefore(
                        o,
                        r.querySelector("head > title")
                      )), kt(o, l, n), o[At] = e, St(o), l = o;
                      break e;
                    case "link":
                      var m = Gp(
                        "link",
                        "href",
                        r
                      ).get(l + (n.href || ""));
                      if (m) {
                        for (var x = 0; x < m.length; x++)
                          if (o = m[x], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            m.splice(x, 1);
                            break t;
                          }
                      }
                      o = r.createElement(l), kt(o, l, n), r.head.appendChild(o);
                      break;
                    case "meta":
                      if (m = Gp(
                        "meta",
                        "content",
                        r
                      ).get(l + (n.content || ""))) {
                        for (x = 0; x < m.length; x++)
                          if (o = m[x], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                            m.splice(x, 1);
                            break t;
                          }
                      }
                      o = r.createElement(l), kt(o, l, n), r.head.appendChild(o);
                      break;
                    default:
                      throw Error(c(468, l));
                  }
                  o[At] = e, St(o), l = o;
                }
                e.stateNode = l;
              } else
                Yp(
                  r,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = $p(
                r,
                l,
                e.memoizedProps
              );
          else
            o !== l ? (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, l === null ? Yp(
              r,
              e.type,
              e.stateNode
            ) : $p(
              r,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Pc(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        }
        break;
      case 27:
        Zt(t, e), It(e), l & 512 && (vt || n === null || Bn(n, n.return)), n !== null && l & 4 && Pc(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (Zt(t, e), It(e), l & 512 && (vt || n === null || Bn(n, n.return)), e.flags & 32) {
          r = e.stateNode;
          try {
            Al(r, "");
          } catch (oe) {
            Ye(e, e.return, oe);
          }
        }
        l & 4 && e.stateNode != null && (r = e.memoizedProps, Pc(
          e,
          r,
          n !== null ? n.memoizedProps : r
        )), l & 1024 && (no = !0);
        break;
      case 6:
        if (Zt(t, e), It(e), l & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          l = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = l;
          } catch (oe) {
            Ye(e, e.return, oe);
          }
        }
        break;
      case 3:
        if (qu = null, r = Cn, Cn = Uu(t.containerInfo), Zt(t, e), Cn = r, It(e), l & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            rs(t.containerInfo);
          } catch (oe) {
            Ye(e, e.return, oe);
          }
        no && (no = !1, Yh(e));
        break;
      case 4:
        l = Cn, Cn = Uu(
          e.stateNode.containerInfo
        ), Zt(t, e), It(e), Cn = l;
        break;
      case 12:
        Zt(t, e), It(e);
        break;
      case 31:
        Zt(t, e), It(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Su(e, l)));
        break;
      case 13:
        Zt(t, e), It(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Nu = Ke()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Su(e, l)));
        break;
      case 22:
        r = e.memoizedState !== null;
        var j = n !== null && n.memoizedState !== null, k = ea, Y = vt;
        if (ea = k || r, vt = Y || j, Zt(t, e), vt = Y, ea = k, It(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = r ? t._visibility & -2 : t._visibility | 1, r && (n === null || j || ea || vt || ml(e)), n = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                j = n = t;
                try {
                  if (o = j.stateNode, r)
                    m = o.style, typeof m.setProperty == "function" ? m.setProperty("display", "none", "important") : m.display = "none";
                  else {
                    x = j.stateNode;
                    var K = j.memoizedProps.style, U = K != null && K.hasOwnProperty("display") ? K.display : null;
                    x.style.display = U == null || typeof U == "boolean" ? "" : ("" + U).trim();
                  }
                } catch (oe) {
                  Ye(j, j.return, oe);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                j = t;
                try {
                  j.stateNode.nodeValue = r ? "" : j.memoizedProps;
                } catch (oe) {
                  Ye(j, j.return, oe);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                j = t;
                try {
                  var q = j.stateNode;
                  r ? Dp(q, !0) : Dp(j.stateNode, !1);
                } catch (oe) {
                  Ye(j, j.return, oe);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              n === t && (n = null), t = t.return;
            }
            n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
          }
        l & 4 && (l = e.updateQueue, l !== null && (n = l.retryQueue, n !== null && (l.retryQueue = null, Su(e, n))));
        break;
      case 19:
        Zt(t, e), It(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Su(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Zt(t, e), It(e);
    }
  }
  function It(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (zh(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        if (n == null) throw Error(c(160));
        switch (n.tag) {
          case 27:
            var r = n.stateNode, o = eo(e);
            _u(e, o, r);
            break;
          case 5:
            var m = n.stateNode;
            n.flags & 32 && (Al(m, ""), n.flags &= -33);
            var x = eo(e);
            _u(e, x, m);
            break;
          case 3:
          case 4:
            var j = n.stateNode.containerInfo, k = eo(e);
            to(
              e,
              k,
              j
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (Y) {
        Ye(e, e.return, Y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Yh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Yh(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function na(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Bh(e, t.alternate, t), t = t.sibling;
  }
  function ml(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ta(4, t, t.return), ml(t);
          break;
        case 1:
          Bn(t, t.return);
          var n = t.stateNode;
          typeof n.componentWillUnmount == "function" && Dh(
            t,
            t.return,
            n
          ), ml(t);
          break;
        case 27:
          Ps(t.stateNode);
        case 26:
        case 5:
          Bn(t, t.return), ml(t);
          break;
        case 22:
          t.memoizedState === null && ml(t);
          break;
        case 30:
          ml(t);
          break;
        default:
          ml(t);
      }
      e = e.sibling;
    }
  }
  function aa(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, r = e, o = t, m = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          aa(
            r,
            o,
            n
          ), Ys(4, o);
          break;
        case 1:
          if (aa(
            r,
            o,
            n
          ), l = o, r = l.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (k) {
              Ye(l, l.return, k);
            }
          if (l = o, r = l.updateQueue, r !== null) {
            var x = l.stateNode;
            try {
              var j = r.shared.hiddenCallbacks;
              if (j !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < j.length; r++)
                  bm(j[r], x);
            } catch (k) {
              Ye(l, l.return, k);
            }
          }
          n && m & 64 && Ah(o), Vs(o, o.return);
          break;
        case 27:
          kh(o);
        case 26:
        case 5:
          aa(
            r,
            o,
            n
          ), n && l === null && m & 4 && Oh(o), Vs(o, o.return);
          break;
        case 12:
          aa(
            r,
            o,
            n
          );
          break;
        case 31:
          aa(
            r,
            o,
            n
          ), n && m & 4 && Hh(r, o);
          break;
        case 13:
          aa(
            r,
            o,
            n
          ), n && m & 4 && $h(r, o);
          break;
        case 22:
          o.memoizedState === null && aa(
            r,
            o,
            n
          ), Vs(o, o.return);
          break;
        case 30:
          break;
        default:
          aa(
            r,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ao(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ms(n));
  }
  function lo(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ms(e));
  }
  function Mn(e, t, n, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Vh(
          e,
          t,
          n,
          l
        ), t = t.sibling;
  }
  function Vh(e, t, n, l) {
    var r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mn(
          e,
          t,
          n,
          l
        ), r & 2048 && Ys(9, t);
        break;
      case 1:
        Mn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        Mn(
          e,
          t,
          n,
          l
        ), r & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ms(e)));
        break;
      case 12:
        if (r & 2048) {
          Mn(
            e,
            t,
            n,
            l
          ), e = t.stateNode;
          try {
            var o = t.memoizedProps, m = o.id, x = o.onPostCommit;
            typeof x == "function" && x(
              m,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Ye(t, t.return, j);
          }
        } else
          Mn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        Mn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        Mn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        o = t.stateNode, m = t.alternate, t.memoizedState !== null ? o._visibility & 2 ? Mn(
          e,
          t,
          n,
          l
        ) : Xs(e, t) : o._visibility & 2 ? Mn(
          e,
          t,
          n,
          l
        ) : (o._visibility |= 2, Jl(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), r & 2048 && ao(m, t);
        break;
      case 24:
        Mn(
          e,
          t,
          n,
          l
        ), r & 2048 && lo(t.alternate, t);
        break;
      default:
        Mn(
          e,
          t,
          n,
          l
        );
    }
  }
  function Jl(e, t, n, l, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, m = t, x = n, j = l, k = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Jl(
            o,
            m,
            x,
            j,
            r
          ), Ys(8, m);
          break;
        case 23:
          break;
        case 22:
          var Y = m.stateNode;
          m.memoizedState !== null ? Y._visibility & 2 ? Jl(
            o,
            m,
            x,
            j,
            r
          ) : Xs(
            o,
            m
          ) : (Y._visibility |= 2, Jl(
            o,
            m,
            x,
            j,
            r
          )), r && k & 2048 && ao(
            m.alternate,
            m
          );
          break;
        case 24:
          Jl(
            o,
            m,
            x,
            j,
            r
          ), r && k & 2048 && lo(m.alternate, m);
          break;
        default:
          Jl(
            o,
            m,
            x,
            j,
            r
          );
      }
      t = t.sibling;
    }
  }
  function Xs(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, r = l.flags;
        switch (l.tag) {
          case 22:
            Xs(n, l), r & 2048 && ao(
              l.alternate,
              l
            );
            break;
          case 24:
            Xs(n, l), r & 2048 && lo(l.alternate, l);
            break;
          default:
            Xs(n, l);
        }
        t = t.sibling;
      }
  }
  var Qs = 8192;
  function Wl(e, t, n) {
    if (e.subtreeFlags & Qs)
      for (e = e.child; e !== null; )
        Xh(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Xh(e, t, n) {
    switch (e.tag) {
      case 26:
        Wl(
          e,
          t,
          n
        ), e.flags & Qs && e.memoizedState !== null && vb(
          n,
          Cn,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Wl(
          e,
          t,
          n
        );
        break;
      case 3:
      case 4:
        var l = Cn;
        Cn = Uu(e.stateNode.containerInfo), Wl(
          e,
          t,
          n
        ), Cn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Qs, Qs = 16777216, Wl(
          e,
          t,
          n
        ), Qs = l) : Wl(
          e,
          t,
          n
        ));
        break;
      default:
        Wl(
          e,
          t,
          n
        );
    }
  }
  function Qh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ks(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          jt = l, Fh(
            l,
            e
          );
        }
      Qh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Kh(e), e = e.sibling;
  }
  function Kh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ks(e), e.flags & 2048 && Ta(9, e, e.return);
        break;
      case 3:
        Ks(e);
        break;
      case 12:
        Ks(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ju(e)) : Ks(e);
        break;
      default:
        Ks(e);
    }
  }
  function ju(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          jt = l, Fh(
            l,
            e
          );
        }
      Qh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ta(8, t, t.return), ju(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ju(t));
          break;
        default:
          ju(t);
      }
      e = e.sibling;
    }
  }
  function Fh(e, t) {
    for (; jt !== null; ) {
      var n = jt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ta(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Ms(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, jt = l;
      else
        e: for (n = e; jt !== null; ) {
          l = jt;
          var r = l.sibling, o = l.return;
          if (qh(l), l === n) {
            jt = null;
            break e;
          }
          if (r !== null) {
            r.return = o, jt = r;
            break e;
          }
          jt = o;
        }
    }
  }
  var Dy = {
    getCacheForType: function(e) {
      var t = Ot(ht), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Ot(ht).controller.signal;
    }
  }, Oy = typeof WeakMap == "function" ? WeakMap : Map, Le = 0, We = null, Ee = null, we = 0, Ge = 0, rn = null, Ra = !1, Pl = !1, so = !1, la = 0, it = 0, wa = 0, hl = 0, io = 0, cn = 0, es = 0, Fs = null, Jt = null, uo = !1, Nu = 0, Zh = 0, Eu = 1 / 0, Tu = null, Ca = null, bt = 0, Ma = null, ts = null, sa = 0, ro = 0, co = null, Ih = null, Zs = 0, oo = null;
  function on() {
    return (Le & 2) !== 0 && we !== 0 ? we & -we : C.T !== null ? vo() : ff();
  }
  function Jh() {
    if (cn === 0)
      if ((we & 536870912) === 0 || Ae) {
        var e = zi;
        zi <<= 1, (zi & 3932160) === 0 && (zi = 262144), cn = e;
      } else cn = 536870912;
    return e = sn.current, e !== null && (e.flags |= 32), cn;
  }
  function Wt(e, t, n) {
    (e === We && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null) && (ns(e, 0), Aa(
      e,
      we,
      cn,
      !1
    )), gs(e, n), ((Le & 2) === 0 || e !== We) && (e === We && ((Le & 2) === 0 && (hl |= n), it === 4 && Aa(
      e,
      we,
      cn,
      !1
    )), qn(e));
  }
  function Wh(e, t, n) {
    if ((Le & 6) !== 0) throw Error(c(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ps(e, t), r = l ? Uy(e, t) : mo(e, t, !0), o = l;
    do {
      if (r === 0) {
        Pl && !l && Aa(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !zy(n)) {
          r = mo(e, t, !1), o = !1;
          continue;
        }
        if (r === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var x = e;
              r = Fs;
              var j = x.current.memoizedState.isDehydrated;
              if (j && (ns(x, m).flags |= 256), m = mo(
                x,
                m,
                !1
              ), m !== 2) {
                if (so && !j) {
                  x.errorRecoveryDisabledLanes |= o, hl |= o, r = 4;
                  break e;
                }
                o = Jt, Jt = r, o !== null && (Jt === null ? Jt = o : Jt.push.apply(
                  Jt,
                  o
                ));
              }
              r = m;
            }
            if (o = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          ns(e, 0), Aa(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, o = r, o) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Aa(
                l,
                t,
                cn,
                !Ra
              );
              break e;
            case 2:
              Jt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (r = Nu + 300 - Ke(), 10 < r)) {
            if (Aa(
              l,
              t,
              cn,
              !Ra
            ), Ui(l, 0, !0) !== 0) break e;
            sa = t, l.timeoutHandle = Cp(
              Ph.bind(
                null,
                l,
                n,
                Jt,
                Tu,
                uo,
                t,
                cn,
                hl,
                es,
                Ra,
                o,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          Ph(
            l,
            n,
            Jt,
            Tu,
            uo,
            t,
            cn,
            hl,
            es,
            Ra,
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
  function Ph(e, t, n, l, r, o, m, x, j, k, Y, K, U, q) {
    if (e.timeoutHandle = -1, K = t.subtreeFlags, K & 8192 || (K & 16785408) === 16785408) {
      K = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Vn
      }, Xh(
        t,
        o,
        K
      );
      var oe = (o & 62914560) === o ? Nu - Ke() : (o & 4194048) === o ? Zh - Ke() : 0;
      if (oe = xb(
        K,
        oe
      ), oe !== null) {
        sa = o, e.cancelPendingCommit = oe(
          up.bind(
            null,
            e,
            t,
            o,
            n,
            l,
            r,
            m,
            x,
            j,
            Y,
            K,
            null,
            U,
            q
          )
        ), Aa(e, o, m, !k);
        return;
      }
    }
    up(
      e,
      t,
      o,
      n,
      l,
      r,
      m,
      x,
      j
    );
  }
  function zy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var r = n[l], o = r.getSnapshot;
          r = r.value;
          try {
            if (!an(o(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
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
  function Aa(e, t, n, l) {
    t &= ~io, t &= ~hl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var o = 31 - nn(r), m = 1 << o;
      l[o] = -1, r &= ~m;
    }
    n !== 0 && cf(e, n, t);
  }
  function Ru() {
    return (Le & 6) === 0 ? (Is(0), !1) : !0;
  }
  function fo() {
    if (Ee !== null) {
      if (Ge === 0)
        var e = Ee.return;
      else
        e = Ee, Fn = sl = null, Rc(e), Ql = null, Ds = 0, e = Ee;
      for (; e !== null; )
        Mh(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function ns(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && (e.timeoutHandle = -1, eb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), sa = 0, fo(), We = e, Ee = n = Qn(e.current, null), we = t, Ge = 0, rn = null, Ra = !1, Pl = ps(e, t), so = !1, es = cn = io = hl = wa = it = 0, Jt = Fs = null, uo = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var r = 31 - nn(l), o = 1 << r;
        t |= e[r], l &= ~o;
      }
    return la = t, Fi(), n;
  }
  function ep(e, t) {
    _e = null, C.H = Hs, t === Xl || t === nu ? (t = gm(), Ge = 3) : t === pc ? (t = gm(), Ge = 4) : Ge = t === Yc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, rn = t, Ee === null && (it = 1, gu(
      e,
      pn(t, e.current)
    ));
  }
  function tp() {
    var e = sn.current;
    return e === null ? !0 : (we & 4194048) === we ? yn === null : (we & 62914560) === we || (we & 536870912) !== 0 ? e === yn : !1;
  }
  function np() {
    var e = C.H;
    return C.H = Hs, e === null ? Hs : e;
  }
  function ap() {
    var e = C.A;
    return C.A = Dy, e;
  }
  function wu() {
    it = 4, Ra || (we & 4194048) !== we && sn.current !== null || (Pl = !0), (wa & 134217727) === 0 && (hl & 134217727) === 0 || We === null || Aa(
      We,
      we,
      cn,
      !1
    );
  }
  function mo(e, t, n) {
    var l = Le;
    Le |= 2;
    var r = np(), o = ap();
    (We !== e || we !== t) && (Tu = null, ns(e, t)), t = !1;
    var m = it;
    e: do
      try {
        if (Ge !== 0 && Ee !== null) {
          var x = Ee, j = rn;
          switch (Ge) {
            case 8:
              fo(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              sn.current === null && (t = !0);
              var k = Ge;
              if (Ge = 0, rn = null, as(e, x, j, k), n && Pl) {
                m = 0;
                break e;
              }
              break;
            default:
              k = Ge, Ge = 0, rn = null, as(e, x, j, k);
          }
        }
        ky(), m = it;
        break;
      } catch (Y) {
        ep(e, Y);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Fn = sl = null, Le = l, C.H = r, C.A = o, Ee === null && (We = null, we = 0, Fi()), m;
  }
  function ky() {
    for (; Ee !== null; ) lp(Ee);
  }
  function Uy(e, t) {
    var n = Le;
    Le |= 2;
    var l = np(), r = ap();
    We !== e || we !== t ? (Tu = null, Eu = Ke() + 500, ns(e, t)) : Pl = ps(
      e,
      t
    );
    e: do
      try {
        if (Ge !== 0 && Ee !== null) {
          t = Ee;
          var o = rn;
          t: switch (Ge) {
            case 1:
              Ge = 0, rn = null, as(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (hm(o)) {
                Ge = 0, rn = null, sp(t);
                break;
              }
              t = function() {
                Ge !== 2 && Ge !== 9 || We !== e || (Ge = 7), qn(e);
              }, o.then(t, t);
              break e;
            case 3:
              Ge = 7;
              break e;
            case 4:
              Ge = 5;
              break e;
            case 7:
              hm(o) ? (Ge = 0, rn = null, sp(t)) : (Ge = 0, rn = null, as(e, t, o, 7));
              break;
            case 5:
              var m = null;
              switch (Ee.tag) {
                case 26:
                  m = Ee.memoizedState;
                case 5:
                case 27:
                  var x = Ee;
                  if (m ? Vp(m) : x.stateNode.complete) {
                    Ge = 0, rn = null;
                    var j = x.sibling;
                    if (j !== null) Ee = j;
                    else {
                      var k = x.return;
                      k !== null ? (Ee = k, Cu(k)) : Ee = null;
                    }
                    break t;
                  }
              }
              Ge = 0, rn = null, as(e, t, o, 5);
              break;
            case 6:
              Ge = 0, rn = null, as(e, t, o, 6);
              break;
            case 8:
              fo(), it = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        By();
        break;
      } catch (Y) {
        ep(e, Y);
      }
    while (!0);
    return Fn = sl = null, C.H = l, C.A = r, Le = n, Ee !== null ? 0 : (We = null, we = 0, Fi(), it);
  }
  function By() {
    for (; Ee !== null && !Ct(); )
      lp(Ee);
  }
  function lp(e) {
    var t = wh(e.alternate, e, la);
    e.memoizedProps = e.pendingProps, t === null ? Cu(e) : Ee = t;
  }
  function sp(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Sh(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          we
        );
        break;
      case 11:
        t = Sh(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          we
        );
        break;
      case 5:
        Rc(t);
      default:
        Mh(n, t), t = Ee = am(t, la), t = wh(n, t, la);
    }
    e.memoizedProps = e.pendingProps, t === null ? Cu(e) : Ee = t;
  }
  function as(e, t, n, l) {
    Fn = sl = null, Rc(t), Ql = null, Ds = 0;
    var r = t.return;
    try {
      if (Ey(
        e,
        r,
        t,
        n,
        we
      )) {
        it = 1, gu(
          e,
          pn(n, e.current)
        ), Ee = null;
        return;
      }
    } catch (o) {
      if (r !== null) throw Ee = r, o;
      it = 1, gu(
        e,
        pn(n, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Ae || l === 1 ? e = !0 : Pl || (we & 536870912) !== 0 ? e = !1 : (Ra = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = sn.current, l !== null && l.tag === 13 && (l.flags |= 16384))), ip(t, e)) : Cu(t);
  }
  function Cu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ip(
          t,
          Ra
        );
        return;
      }
      e = t.return;
      var n = wy(
        t.alternate,
        t,
        la
      );
      if (n !== null) {
        Ee = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    it === 0 && (it = 5);
  }
  function ip(e, t) {
    do {
      var n = Cy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Ee = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = n;
    } while (e !== null);
    it = 6, Ee = null;
  }
  function up(e, t, n, l, r, o, m, x, j) {
    e.cancelPendingCommit = null;
    do
      Mu();
    while (bt !== 0);
    if ((Le & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      if (o = t.lanes | t.childLanes, o |= ec, gx(
        e,
        n,
        o,
        m,
        x,
        j
      ), e === We && (Ee = We = null, we = 0), ts = t, Ma = e, sa = n, ro = o, co = r, Ih = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, $y(Rn, function() {
        return fp(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = C.T, C.T = null, r = W.p, W.p = 2, m = Le, Le |= 4;
        try {
          My(e, t, n);
        } finally {
          Le = m, W.p = r, C.T = l;
        }
      }
      bt = 1, rp(), cp(), op();
    }
  }
  function rp() {
    if (bt === 1) {
      bt = 0;
      var e = Ma, t = ts, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = C.T, C.T = null;
        var l = W.p;
        W.p = 2;
        var r = Le;
        Le |= 4;
        try {
          Gh(t, e);
          var o = Eo, m = Ff(e.containerInfo), x = o.focusedElem, j = o.selectionRange;
          if (m !== x && x && x.ownerDocument && Kf(
            x.ownerDocument.documentElement,
            x
          )) {
            if (j !== null && Zr(x)) {
              var k = j.start, Y = j.end;
              if (Y === void 0 && (Y = k), "selectionStart" in x)
                x.selectionStart = k, x.selectionEnd = Math.min(
                  Y,
                  x.value.length
                );
              else {
                var K = x.ownerDocument || document, U = K && K.defaultView || window;
                if (U.getSelection) {
                  var q = U.getSelection(), oe = x.textContent.length, ge = Math.min(j.start, oe), Ie = j.end === void 0 ? ge : Math.min(j.end, oe);
                  !q.extend && ge > Ie && (m = Ie, Ie = ge, ge = m);
                  var M = Qf(
                    x,
                    ge
                  ), E = Qf(
                    x,
                    Ie
                  );
                  if (M && E && (q.rangeCount !== 1 || q.anchorNode !== M.node || q.anchorOffset !== M.offset || q.focusNode !== E.node || q.focusOffset !== E.offset)) {
                    var z = K.createRange();
                    z.setStart(M.node, M.offset), q.removeAllRanges(), ge > Ie ? (q.addRange(z), q.extend(E.node, E.offset)) : (z.setEnd(E.node, E.offset), q.addRange(z));
                  }
                }
              }
            }
            for (K = [], q = x; q = q.parentNode; )
              q.nodeType === 1 && K.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < K.length; x++) {
              var X = K[x];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          Gu = !!No, Eo = No = null;
        } finally {
          Le = r, W.p = l, C.T = n;
        }
      }
      e.current = t, bt = 2;
    }
  }
  function cp() {
    if (bt === 2) {
      bt = 0;
      var e = Ma, t = ts, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = C.T, C.T = null;
        var l = W.p;
        W.p = 2;
        var r = Le;
        Le |= 4;
        try {
          Bh(e, t.alternate, t);
        } finally {
          Le = r, W.p = l, C.T = n;
        }
      }
      bt = 3;
    }
  }
  function op() {
    if (bt === 4 || bt === 3) {
      bt = 0, at();
      var e = Ma, t = ts, n = sa, l = Ih;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? bt = 5 : (bt = 0, ts = Ma = null, dp(e, e.pendingLanes));
      var r = e.pendingLanes;
      if (r === 0 && (Ca = null), Mr(n), t = t.stateNode, ke && typeof ke.onCommitFiberRoot == "function")
        try {
          ke.onCommitFiberRoot(
            je,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = C.T, r = W.p, W.p = 2, C.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < l.length; m++) {
            var x = l[m];
            o(x.value, {
              componentStack: x.stack
            });
          }
        } finally {
          C.T = t, W.p = r;
        }
      }
      (sa & 3) !== 0 && Mu(), qn(e), r = e.pendingLanes, (n & 261930) !== 0 && (r & 42) !== 0 ? e === oo ? Zs++ : (Zs = 0, oo = e) : Zs = 0, Is(0);
    }
  }
  function dp(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ms(t)));
  }
  function Mu() {
    return rp(), cp(), op(), fp();
  }
  function fp() {
    if (bt !== 5) return !1;
    var e = Ma, t = ro;
    ro = 0;
    var n = Mr(sa), l = C.T, r = W.p;
    try {
      W.p = 32 > n ? 32 : n, C.T = null, n = co, co = null;
      var o = Ma, m = sa;
      if (bt = 0, ts = Ma = null, sa = 0, (Le & 6) !== 0) throw Error(c(331));
      var x = Le;
      if (Le |= 4, Kh(o.current), Vh(
        o,
        o.current,
        m,
        n
      ), Le = x, Is(0, !1), ke && typeof ke.onPostCommitFiberRoot == "function")
        try {
          ke.onPostCommitFiberRoot(je, o);
        } catch {
        }
      return !0;
    } finally {
      W.p = r, C.T = l, dp(e, t);
    }
  }
  function mp(e, t, n) {
    t = pn(n, t), t = Gc(e.stateNode, t, 2), e = ja(e, t, 2), e !== null && (gs(e, 2), qn(e));
  }
  function Ye(e, t, n) {
    if (e.tag === 3)
      mp(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          mp(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ca === null || !Ca.has(l))) {
            e = pn(n, e), n = hh(2), l = ja(t, n, 2), l !== null && (ph(
              n,
              l,
              t,
              e
            ), gs(l, 2), qn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function ho(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Oy();
      var r = /* @__PURE__ */ new Set();
      l.set(t, r);
    } else
      r = l.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), l.set(t, r));
    r.has(n) || (so = !0, r.add(n), e = qy.bind(null, e, t, n), t.then(e, e));
  }
  function qy(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, We === e && (we & n) === n && (it === 4 || it === 3 && (we & 62914560) === we && 300 > Ke() - Nu ? (Le & 2) === 0 && ns(e, 0) : io |= n, es === we && (es = 0)), qn(e);
  }
  function hp(e, t) {
    t === 0 && (t = rf()), e = nl(e, t), e !== null && (gs(e, t), qn(e));
  }
  function Ly(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), hp(e, n);
  }
  function Hy(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, r = e.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    l !== null && l.delete(t), hp(e, n);
  }
  function $y(e, t) {
    return $e(e, t);
  }
  var Au = null, ls = null, po = !1, Du = !1, go = !1, Da = 0;
  function qn(e) {
    e !== ls && e.next === null && (ls === null ? Au = ls = e : ls = ls.next = e), Du = !0, po || (po = !0, Yy());
  }
  function Is(e, t) {
    if (!go && Du) {
      go = !0;
      do
        for (var n = !1, l = Au; l !== null; ) {
          if (e !== 0) {
            var r = l.pendingLanes;
            if (r === 0) var o = 0;
            else {
              var m = l.suspendedLanes, x = l.pingedLanes;
              o = (1 << 31 - nn(42 | e) + 1) - 1, o &= r & ~(m & ~x), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, xp(l, o));
          } else
            o = we, o = Ui(
              l,
              l === We ? o : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (o & 3) === 0 || ps(l, o) || (n = !0, xp(l, o));
          l = l.next;
        }
      while (n);
      go = !1;
    }
  }
  function Gy() {
    pp();
  }
  function pp() {
    Du = po = !1;
    var e = 0;
    Da !== 0 && Py() && (e = Da);
    for (var t = Ke(), n = null, l = Au; l !== null; ) {
      var r = l.next, o = gp(l, t);
      o === 0 ? (l.next = null, n === null ? Au = r : n.next = r, r === null && (ls = n)) : (n = l, (e !== 0 || (o & 3) !== 0) && (Du = !0)), l = r;
    }
    bt !== 0 && bt !== 5 || Is(e), Da !== 0 && (Da = 0);
  }
  function gp(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, r = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var m = 31 - nn(o), x = 1 << m, j = r[m];
      j === -1 ? ((x & n) === 0 || (x & l) !== 0) && (r[m] = px(x, t)) : j <= t && (e.expiredLanes |= x), o &= ~x;
    }
    if (t = We, n = we, n = Ui(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && wt(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || ps(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && wt(l), Mr(n)) {
        case 2:
        case 8:
          n = Gn;
          break;
        case 32:
          n = Rn;
          break;
        case 268435456:
          n = qt;
          break;
        default:
          n = Rn;
      }
      return l = vp.bind(null, e), n = $e(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && wt(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function vp(e, t) {
    if (bt !== 0 && bt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Mu() && e.callbackNode !== n)
      return null;
    var l = we;
    return l = Ui(
      e,
      e === We ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Wh(e, l, t), gp(e, Ke()), e.callbackNode != null && e.callbackNode === n ? vp.bind(null, e) : null);
  }
  function xp(e, t) {
    if (Mu()) return null;
    Wh(e, t, !0);
  }
  function Yy() {
    tb(function() {
      (Le & 6) !== 0 ? $e(
        en,
        Gy
      ) : pp();
    });
  }
  function vo() {
    if (Da === 0) {
      var e = Yl;
      e === 0 && (e = Oi, Oi <<= 1, (Oi & 261888) === 0 && (Oi = 256)), Da = e;
    }
    return Da;
  }
  function yp(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Hi("" + e);
  }
  function bp(e, t) {
    var n = t.ownerDocument.createElement("input");
    return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
  }
  function Vy(e, t, n, l, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var o = yp(
        (r[Qt] || null).action
      ), m = l.submitter;
      m && (t = (t = m[Qt] || null) ? yp(t.formAction) : m.getAttribute("formAction"), t !== null && (o = t, m = null));
      var x = new Vi(
        "action",
        "action",
        null,
        l,
        r
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Da !== 0) {
                  var j = m ? bp(r, m) : new FormData(r);
                  Uc(
                    n,
                    {
                      pending: !0,
                      data: j,
                      method: r.method,
                      action: o
                    },
                    null,
                    j
                  );
                }
              } else
                typeof o == "function" && (x.preventDefault(), j = m ? bp(r, m) : new FormData(r), Uc(
                  n,
                  {
                    pending: !0,
                    data: j,
                    method: r.method,
                    action: o
                  },
                  o,
                  j
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var xo = 0; xo < Pr.length; xo++) {
    var yo = Pr[xo], Xy = yo.toLowerCase(), Qy = yo[0].toUpperCase() + yo.slice(1);
    wn(
      Xy,
      "on" + Qy
    );
  }
  wn(Jf, "onAnimationEnd"), wn(Wf, "onAnimationIteration"), wn(Pf, "onAnimationStart"), wn("dblclick", "onDoubleClick"), wn("focusin", "onFocus"), wn("focusout", "onBlur"), wn(ry, "onTransitionRun"), wn(cy, "onTransitionStart"), wn(oy, "onTransitionCancel"), wn(em, "onTransitionEnd"), Cl("onMouseEnter", ["mouseout", "mouseover"]), Cl("onMouseLeave", ["mouseout", "mouseover"]), Cl("onPointerEnter", ["pointerout", "pointerover"]), Cl("onPointerLeave", ["pointerout", "pointerover"]), Wa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Wa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Wa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Wa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Wa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Wa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Js = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ky = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Js)
  );
  function _p(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], r = l.event;
      l = l.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var m = l.length - 1; 0 <= m; m--) {
            var x = l[m], j = x.instance, k = x.currentTarget;
            if (x = x.listener, j !== o && r.isPropagationStopped())
              break e;
            o = x, r.currentTarget = k;
            try {
              o(r);
            } catch (Y) {
              Ki(Y);
            }
            r.currentTarget = null, o = j;
          }
        else
          for (m = 0; m < l.length; m++) {
            if (x = l[m], j = x.instance, k = x.currentTarget, x = x.listener, j !== o && r.isPropagationStopped())
              break e;
            o = x, r.currentTarget = k;
            try {
              o(r);
            } catch (Y) {
              Ki(Y);
            }
            r.currentTarget = null, o = j;
          }
      }
    }
  }
  function Te(e, t) {
    var n = t[Ar];
    n === void 0 && (n = t[Ar] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (Sp(t, e, 2, !1), n.add(l));
  }
  function bo(e, t, n) {
    var l = 0;
    t && (l |= 4), Sp(
      n,
      e,
      l,
      t
    );
  }
  var Ou = "_reactListening" + Math.random().toString(36).slice(2);
  function _o(e) {
    if (!e[Ou]) {
      e[Ou] = !0, pf.forEach(function(n) {
        n !== "selectionchange" && (Ky.has(n) || bo(n, !1, e), bo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ou] || (t[Ou] = !0, bo("selectionchange", !1, t));
    }
  }
  function Sp(e, t, n, l) {
    switch (Jp(t)) {
      case 2:
        var r = _b;
        break;
      case 8:
        r = Sb;
        break;
      default:
        r = Uo;
    }
    n = r.bind(
      null,
      t,
      n,
      e
    ), r = void 0, !Hr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), l ? r !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
      passive: r
    }) : e.addEventListener(t, n, !1);
  }
  function So(e, t, n, l, r) {
    var o = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var m = l.tag;
        if (m === 3 || m === 4) {
          var x = l.stateNode.containerInfo;
          if (x === r) break;
          if (m === 4)
            for (m = l.return; m !== null; ) {
              var j = m.tag;
              if ((j === 3 || j === 4) && m.stateNode.containerInfo === r)
                return;
              m = m.return;
            }
          for (; x !== null; ) {
            if (m = Tl(x), m === null) return;
            if (j = m.tag, j === 5 || j === 6 || j === 26 || j === 27) {
              l = o = m;
              continue e;
            }
            x = x.parentNode;
          }
        }
        l = l.return;
      }
    Rf(function() {
      var k = o, Y = qr(n), K = [];
      e: {
        var U = tm.get(e);
        if (U !== void 0) {
          var q = Vi, oe = e;
          switch (e) {
            case "keypress":
              if (Gi(n) === 0) break e;
            case "keydown":
            case "keyup":
              q = Hx;
              break;
            case "focusin":
              oe = "focus", q = Vr;
              break;
            case "focusout":
              oe = "blur", q = Vr;
              break;
            case "beforeblur":
            case "afterblur":
              q = Vr;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              q = Mf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = wx;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = Yx;
              break;
            case Jf:
            case Wf:
            case Pf:
              q = Ax;
              break;
            case em:
              q = Xx;
              break;
            case "scroll":
            case "scrollend":
              q = Tx;
              break;
            case "wheel":
              q = Kx;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = Ox;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = Df;
              break;
            case "toggle":
            case "beforetoggle":
              q = Zx;
          }
          var ge = (t & 4) !== 0, Ie = !ge && (e === "scroll" || e === "scrollend"), M = ge ? U !== null ? U + "Capture" : null : U;
          ge = [];
          for (var E = k, z; E !== null; ) {
            var X = E;
            if (z = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || z === null || M === null || (X = ys(E, M), X != null && ge.push(
              Ws(E, X, z)
            )), Ie) break;
            E = E.return;
          }
          0 < ge.length && (U = new q(
            U,
            oe,
            null,
            n,
            Y
          ), K.push({ event: U, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (U = e === "mouseover" || e === "pointerover", q = e === "mouseout" || e === "pointerout", U && n !== Br && (oe = n.relatedTarget || n.fromElement) && (Tl(oe) || oe[El]))
            break e;
          if ((q || U) && (U = Y.window === Y ? Y : (U = Y.ownerDocument) ? U.defaultView || U.parentWindow : window, q ? (oe = n.relatedTarget || n.toElement, q = k, oe = oe ? Tl(oe) : null, oe !== null && (Ie = f(oe), ge = oe.tag, oe !== Ie || ge !== 5 && ge !== 27 && ge !== 6) && (oe = null)) : (q = null, oe = k), q !== oe)) {
            if (ge = Mf, X = "onMouseLeave", M = "onMouseEnter", E = "mouse", (e === "pointerout" || e === "pointerover") && (ge = Df, X = "onPointerLeave", M = "onPointerEnter", E = "pointer"), Ie = q == null ? U : xs(q), z = oe == null ? U : xs(oe), U = new ge(
              X,
              E + "leave",
              q,
              n,
              Y
            ), U.target = Ie, U.relatedTarget = z, X = null, Tl(Y) === k && (ge = new ge(
              M,
              E + "enter",
              oe,
              n,
              Y
            ), ge.target = z, ge.relatedTarget = Ie, X = ge), Ie = X, q && oe)
              t: {
                for (ge = Fy, M = q, E = oe, z = 0, X = M; X; X = ge(X))
                  z++;
                X = 0;
                for (var he = E; he; he = ge(he))
                  X++;
                for (; 0 < z - X; )
                  M = ge(M), z--;
                for (; 0 < X - z; )
                  E = ge(E), X--;
                for (; z--; ) {
                  if (M === E || E !== null && M === E.alternate) {
                    ge = M;
                    break t;
                  }
                  M = ge(M), E = ge(E);
                }
                ge = null;
              }
            else ge = null;
            q !== null && jp(
              K,
              U,
              q,
              ge,
              !1
            ), oe !== null && Ie !== null && jp(
              K,
              Ie,
              oe,
              ge,
              !0
            );
          }
        }
        e: {
          if (U = k ? xs(k) : window, q = U.nodeName && U.nodeName.toLowerCase(), q === "select" || q === "input" && U.type === "file")
            var Ue = Hf;
          else if (qf(U))
            if ($f)
              Ue = sy;
            else {
              Ue = ay;
              var de = ny;
            }
          else
            q = U.nodeName, !q || q.toLowerCase() !== "input" || U.type !== "checkbox" && U.type !== "radio" ? k && Ur(k.elementType) && (Ue = Hf) : Ue = ly;
          if (Ue && (Ue = Ue(e, k))) {
            Lf(
              K,
              Ue,
              n,
              Y
            );
            break e;
          }
          de && de(e, U, k), e === "focusout" && k && U.type === "number" && k.memoizedProps.value != null && kr(U, "number", U.value);
        }
        switch (de = k ? xs(k) : window, e) {
          case "focusin":
            (qf(de) || de.contentEditable === "true") && (kl = de, Ir = k, Rs = null);
            break;
          case "focusout":
            Rs = Ir = kl = null;
            break;
          case "mousedown":
            Jr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Jr = !1, Zf(K, n, Y);
            break;
          case "selectionchange":
            if (uy) break;
          case "keydown":
          case "keyup":
            Zf(K, n, Y);
        }
        var Se;
        if (Qr)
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
          zl ? Uf(e, n) && (Ce = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Of && n.locale !== "ko" && (zl || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && zl && (Se = wf()) : (ga = Y, $r = "value" in ga ? ga.value : ga.textContent, zl = !0)), de = zu(k, Ce), 0 < de.length && (Ce = new Af(
          Ce,
          e,
          null,
          n,
          Y
        ), K.push({ event: Ce, listeners: de }), Se ? Ce.data = Se : (Se = Bf(n), Se !== null && (Ce.data = Se)))), (Se = Jx ? Wx(e, n) : Px(e, n)) && (Ce = zu(k, "onBeforeInput"), 0 < Ce.length && (de = new Af(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          Y
        ), K.push({
          event: de,
          listeners: Ce
        }), de.data = Se)), Vy(
          K,
          e,
          k,
          n,
          Y
        );
      }
      _p(K, t);
    });
  }
  function Ws(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function zu(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var r = e, o = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || o === null || (r = ys(e, n), r != null && l.unshift(
        Ws(e, r, o)
      ), r = ys(e, t), r != null && l.push(
        Ws(e, r, o)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Fy(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function jp(e, t, n, l, r) {
    for (var o = t._reactName, m = []; n !== null && n !== l; ) {
      var x = n, j = x.alternate, k = x.stateNode;
      if (x = x.tag, j !== null && j === l) break;
      x !== 5 && x !== 26 && x !== 27 || k === null || (j = k, r ? (k = ys(n, o), k != null && m.unshift(
        Ws(n, k, j)
      )) : r || (k = ys(n, o), k != null && m.push(
        Ws(n, k, j)
      ))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var Zy = /\r\n?/g, Iy = /\u0000|\uFFFD/g;
  function Np(e) {
    return (typeof e == "string" ? e : "" + e).replace(Zy, `
`).replace(Iy, "");
  }
  function Ep(e, t) {
    return t = Np(t), Np(e) === t;
  }
  function Ze(e, t, n, l, r, o) {
    switch (n) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || Al(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Al(e, "" + l);
        break;
      case "className":
        qi(e, "class", l);
        break;
      case "tabIndex":
        qi(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        qi(e, n, l);
        break;
      case "style":
        Ef(e, l, o);
        break;
      case "data":
        if (t !== "object") {
          qi(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = Hi("" + l), e.setAttribute(n, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (n === "formAction" ? (t !== "input" && Ze(e, t, "name", r.name, r, null), Ze(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Ze(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Ze(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Ze(e, t, "encType", r.encType, r, null), Ze(e, t, "method", r.method, r, null), Ze(e, t, "target", r.target, r, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = Hi("" + l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = Vn);
        break;
      case "onScroll":
        l != null && Te("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Te("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (n = l.__html, n != null) {
            if (r.children != null) throw Error(c(60));
            e.innerHTML = n;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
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
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Hi("" + l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "" + l) : e.removeAttribute(n);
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), Bi(e, "popover", l);
        break;
      case "xlinkActuate":
        Yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Yn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Yn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Yn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Bi(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Nx.get(n) || n, Bi(e, n, l));
    }
  }
  function jo(e, t, n, l, r, o) {
    switch (n) {
      case "style":
        Ef(e, l, o);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (n = l.__html, n != null) {
            if (r.children != null) throw Error(c(60));
            e.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Al(e, l) : (typeof l == "number" || typeof l == "bigint") && Al(e, "" + l);
        break;
      case "onScroll":
        l != null && Te("scroll", e);
        break;
      case "onScrollEnd":
        l != null && Te("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = Vn);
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
        if (!gf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), t = n.slice(2, r ? n.length - 7 : void 0), o = e[Qt] || null, o = o != null ? o[n] : null, typeof o == "function" && e.removeEventListener(t, o, r), typeof l == "function")) {
              typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, l, r);
              break e;
            }
            n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : Bi(e, n, l);
          }
    }
  }
  function kt(e, t, n) {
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
        Te("error", e), Te("load", e);
        var l = !1, r = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var m = n[o];
            if (m != null)
              switch (o) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ze(e, t, o, m, n, null);
              }
          }
        r && Ze(e, t, "srcSet", n.srcSet, n, null), l && Ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        Te("invalid", e);
        var x = o = m = r = null, j = null, k = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var Y = n[l];
            if (Y != null)
              switch (l) {
                case "name":
                  r = Y;
                  break;
                case "type":
                  m = Y;
                  break;
                case "checked":
                  j = Y;
                  break;
                case "defaultChecked":
                  k = Y;
                  break;
                case "value":
                  o = Y;
                  break;
                case "defaultValue":
                  x = Y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Y != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Ze(e, t, l, Y, n, null);
              }
          }
        _f(
          e,
          o,
          x,
          j,
          k,
          m,
          r,
          !1
        );
        return;
      case "select":
        Te("invalid", e), l = m = o = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (x = n[r], x != null))
            switch (r) {
              case "value":
                o = x;
                break;
              case "defaultValue":
                m = x;
                break;
              case "multiple":
                l = x;
              default:
                Ze(e, t, r, x, n, null);
            }
        t = o, n = m, e.multiple = !!l, t != null ? Ml(e, !!l, t, !1) : n != null && Ml(e, !!l, n, !0);
        return;
      case "textarea":
        Te("invalid", e), o = r = l = null;
        for (m in n)
          if (n.hasOwnProperty(m) && (x = n[m], x != null))
            switch (m) {
              case "value":
                l = x;
                break;
              case "defaultValue":
                r = x;
                break;
              case "children":
                o = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(c(91));
                break;
              default:
                Ze(e, t, m, x, n, null);
            }
        jf(e, l, r, o);
        return;
      case "option":
        for (j in n)
          if (n.hasOwnProperty(j) && (l = n[j], l != null))
            switch (j) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ze(e, t, j, l, n, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Js.length; l++)
          Te(Js[l], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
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
        for (k in n)
          if (n.hasOwnProperty(k) && (l = n[k], l != null))
            switch (k) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Ze(e, t, k, l, n, null);
            }
        return;
      default:
        if (Ur(t)) {
          for (Y in n)
            n.hasOwnProperty(Y) && (l = n[Y], l !== void 0 && jo(
              e,
              t,
              Y,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (x in n)
      n.hasOwnProperty(x) && (l = n[x], l != null && Ze(e, t, x, l, n, null));
  }
  function Jy(e, t, n, l) {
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
        var r = null, o = null, m = null, x = null, j = null, k = null, Y = null;
        for (q in n) {
          var K = n[q];
          if (n.hasOwnProperty(q) && K != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                j = K;
              default:
                l.hasOwnProperty(q) || Ze(e, t, q, null, l, K);
            }
        }
        for (var U in l) {
          var q = l[U];
          if (K = n[U], l.hasOwnProperty(U) && (q != null || K != null))
            switch (U) {
              case "type":
                o = q;
                break;
              case "name":
                r = q;
                break;
              case "checked":
                k = q;
                break;
              case "defaultChecked":
                Y = q;
                break;
              case "value":
                m = q;
                break;
              case "defaultValue":
                x = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(c(137, t));
                break;
              default:
                q !== K && Ze(
                  e,
                  t,
                  U,
                  q,
                  l,
                  K
                );
            }
        }
        zr(
          e,
          m,
          x,
          j,
          k,
          Y,
          o,
          r
        );
        return;
      case "select":
        q = m = x = U = null;
        for (o in n)
          if (j = n[o], n.hasOwnProperty(o) && j != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                q = j;
              default:
                l.hasOwnProperty(o) || Ze(
                  e,
                  t,
                  o,
                  null,
                  l,
                  j
                );
            }
        for (r in l)
          if (o = l[r], j = n[r], l.hasOwnProperty(r) && (o != null || j != null))
            switch (r) {
              case "value":
                U = o;
                break;
              case "defaultValue":
                x = o;
                break;
              case "multiple":
                m = o;
              default:
                o !== j && Ze(
                  e,
                  t,
                  r,
                  o,
                  l,
                  j
                );
            }
        t = x, n = m, l = q, U != null ? Ml(e, !!n, U, !1) : !!l != !!n && (t != null ? Ml(e, !!n, t, !0) : Ml(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        q = U = null;
        for (x in n)
          if (r = n[x], n.hasOwnProperty(x) && r != null && !l.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, x, null, l, r);
            }
        for (m in l)
          if (r = l[m], o = n[m], l.hasOwnProperty(m) && (r != null || o != null))
            switch (m) {
              case "value":
                U = r;
                break;
              case "defaultValue":
                q = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(c(91));
                break;
              default:
                r !== o && Ze(e, t, m, r, l, o);
            }
        Sf(e, U, q);
        return;
      case "option":
        for (var oe in n)
          if (U = n[oe], n.hasOwnProperty(oe) && U != null && !l.hasOwnProperty(oe))
            switch (oe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  oe,
                  null,
                  l,
                  U
                );
            }
        for (j in l)
          if (U = l[j], q = n[j], l.hasOwnProperty(j) && U !== q && (U != null || q != null))
            switch (j) {
              case "selected":
                e.selected = U && typeof U != "function" && typeof U != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  j,
                  U,
                  l,
                  q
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
        for (var ge in n)
          U = n[ge], n.hasOwnProperty(ge) && U != null && !l.hasOwnProperty(ge) && Ze(e, t, ge, null, l, U);
        for (k in l)
          if (U = l[k], q = n[k], l.hasOwnProperty(k) && U !== q && (U != null || q != null))
            switch (k) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(c(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  k,
                  U,
                  l,
                  q
                );
            }
        return;
      default:
        if (Ur(t)) {
          for (var Ie in n)
            U = n[Ie], n.hasOwnProperty(Ie) && U !== void 0 && !l.hasOwnProperty(Ie) && jo(
              e,
              t,
              Ie,
              void 0,
              l,
              U
            );
          for (Y in l)
            U = l[Y], q = n[Y], !l.hasOwnProperty(Y) || U === q || U === void 0 && q === void 0 || jo(
              e,
              t,
              Y,
              U,
              l,
              q
            );
          return;
        }
    }
    for (var M in n)
      U = n[M], n.hasOwnProperty(M) && U != null && !l.hasOwnProperty(M) && Ze(e, t, M, null, l, U);
    for (K in l)
      U = l[K], q = n[K], !l.hasOwnProperty(K) || U === q || U == null && q == null || Ze(e, t, K, U, l, q);
  }
  function Tp(e) {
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
  function Wy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var r = n[l], o = r.transferSize, m = r.initiatorType, x = r.duration;
        if (o && x && Tp(m)) {
          for (m = 0, x = r.responseEnd, l += 1; l < n.length; l++) {
            var j = n[l], k = j.startTime;
            if (k > x) break;
            var Y = j.transferSize, K = j.initiatorType;
            Y && Tp(K) && (j = j.responseEnd, m += Y * (j < x ? 1 : (x - k) / (j - k)));
          }
          if (--l, t += 8 * (o + m) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var No = null, Eo = null;
  function ku(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Rp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function wp(e, t) {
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
  function To(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ro = null;
  function Py() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Ro ? !1 : (Ro = e, !0) : (Ro = null, !1);
  }
  var Cp = typeof setTimeout == "function" ? setTimeout : void 0, eb = typeof clearTimeout == "function" ? clearTimeout : void 0, Mp = typeof Promise == "function" ? Promise : void 0, tb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Mp < "u" ? function(e) {
    return Mp.resolve(null).then(e).catch(nb);
  } : Cp;
  function nb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Oa(e) {
    return e === "head";
  }
  function Ap(e, t) {
    var n = t, l = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(r), rs(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          Ps(e.ownerDocument.documentElement);
        else if (n === "head") {
          n = e.ownerDocument.head, Ps(n);
          for (var o = n.firstChild; o; ) {
            var m = o.nextSibling, x = o.nodeName;
            o[vs] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = m;
          }
        } else
          n === "body" && Ps(e.ownerDocument.body);
      n = r;
    } while (n);
    rs(t);
  }
  function Dp(e, t) {
    var n = e;
    e = 0;
    do {
      var l = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), l && l.nodeType === 8)
        if (n = l.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = l;
    } while (n);
  }
  function wo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wo(n), Dr(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function ab(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[vs])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = bn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function lb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = bn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Op(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = bn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Co(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Mo(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function sb(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), n.removeEventListener("DOMContentLoaded", l);
      };
      n.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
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
  var Ao = null;
  function zp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return bn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function kp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Up(e, t, n) {
    switch (t = ku(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(c(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(c(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(c(454));
        return e;
      default:
        throw Error(c(451));
    }
  }
  function Ps(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Dr(e);
  }
  var _n = /* @__PURE__ */ new Map(), Bp = /* @__PURE__ */ new Set();
  function Uu(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ia = W.d;
  W.d = {
    f: ib,
    r: ub,
    D: rb,
    C: cb,
    L: ob,
    m: db,
    X: mb,
    S: fb,
    M: hb
  };
  function ib() {
    var e = ia.f(), t = Ru();
    return e || t;
  }
  function ub(e) {
    var t = Rl(e);
    t !== null && t.tag === 5 && t.type === "form" ? eh(t) : ia.r(e);
  }
  var ss = typeof document > "u" ? null : document;
  function qp(e, t, n) {
    var l = ss;
    if (l && typeof t == "string" && t) {
      var r = mn(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), Bp.has(r) || (Bp.add(r), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(r) === null && (t = l.createElement("link"), kt(t, "link", e), St(t), l.head.appendChild(t)));
    }
  }
  function rb(e) {
    ia.D(e), qp("dns-prefetch", e, null);
  }
  function cb(e, t) {
    ia.C(e, t), qp("preconnect", e, t);
  }
  function ob(e, t, n) {
    ia.L(e, t, n);
    var l = ss;
    if (l && e && t) {
      var r = 'link[rel="preload"][as="' + mn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + mn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + mn(
        n.imageSizes
      ) + '"]')) : r += '[href="' + mn(e) + '"]';
      var o = r;
      switch (t) {
        case "style":
          o = is(e);
          break;
        case "script":
          o = us(e);
      }
      _n.has(o) || (e = S(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), _n.set(o, e), l.querySelector(r) !== null || t === "style" && l.querySelector(ei(o)) || t === "script" && l.querySelector(ti(o)) || (t = l.createElement("link"), kt(t, "link", e), St(t), l.head.appendChild(t)));
    }
  }
  function db(e, t) {
    ia.m(e, t);
    var n = ss;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + mn(l) + '"][href="' + mn(e) + '"]', o = r;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = us(e);
      }
      if (!_n.has(o) && (e = S({ rel: "modulepreload", href: e }, t), _n.set(o, e), n.querySelector(r) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ti(o)))
              return;
        }
        l = n.createElement("link"), kt(l, "link", e), St(l), n.head.appendChild(l);
      }
    }
  }
  function fb(e, t, n) {
    ia.S(e, t, n);
    var l = ss;
    if (l && e) {
      var r = wl(l).hoistableStyles, o = is(e);
      t = t || "default";
      var m = r.get(o);
      if (!m) {
        var x = { loading: 0, preload: null };
        if (m = l.querySelector(
          ei(o)
        ))
          x.loading = 5;
        else {
          e = S(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = _n.get(o)) && Do(e, n);
          var j = m = l.createElement("link");
          St(j), kt(j, "link", e), j._p = new Promise(function(k, Y) {
            j.onload = k, j.onerror = Y;
          }), j.addEventListener("load", function() {
            x.loading |= 1;
          }), j.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, Bu(m, t, l);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: x
        }, r.set(o, m);
      }
    }
  }
  function mb(e, t) {
    ia.X(e, t);
    var n = ss;
    if (n && e) {
      var l = wl(n).hoistableScripts, r = us(e), o = l.get(r);
      o || (o = n.querySelector(ti(r)), o || (e = S({ src: e, async: !0 }, t), (t = _n.get(r)) && Oo(e, t), o = n.createElement("script"), St(o), kt(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, l.set(r, o));
    }
  }
  function hb(e, t) {
    ia.M(e, t);
    var n = ss;
    if (n && e) {
      var l = wl(n).hoistableScripts, r = us(e), o = l.get(r);
      o || (o = n.querySelector(ti(r)), o || (e = S({ src: e, async: !0, type: "module" }, t), (t = _n.get(r)) && Oo(e, t), o = n.createElement("script"), St(o), kt(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, l.set(r, o));
    }
  }
  function Lp(e, t, n, l) {
    var r = (r = ue.current) ? Uu(r) : null;
    if (!r) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (t = is(n.href), n = wl(
          r
        ).hoistableStyles, l = n.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = is(n.href);
          var o = wl(
            r
          ).hoistableStyles, m = o.get(e);
          if (m || (r = r.ownerDocument || r, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, m), (o = r.querySelector(
            ei(e)
          )) && !o._p && (m.instance = o, m.state.loading = 5), _n.has(e) || (n = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, _n.set(e, n), o || pb(
            r,
            e,
            n,
            m.state
          ))), t && l === null)
            throw Error(c(528, ""));
          return m;
        }
        if (t && l !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = us(n), n = wl(
          r
        ).hoistableScripts, l = n.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function is(e) {
    return 'href="' + mn(e) + '"';
  }
  function ei(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Hp(e) {
    return S({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function pb(e, t, n, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), kt(t, "link", n), St(t), e.head.appendChild(t));
  }
  function us(e) {
    return '[src="' + mn(e) + '"]';
  }
  function ti(e) {
    return "script[async]" + e;
  }
  function $p(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + mn(n.href) + '"]'
          );
          if (l)
            return t.instance = l, St(l), l;
          var r = S({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), St(l), kt(l, "style", r), Bu(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          r = is(n.href);
          var o = e.querySelector(
            ei(r)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, St(o), o;
          l = Hp(n), (r = _n.get(r)) && Do(l, r), o = (e.ownerDocument || e).createElement("link"), St(o);
          var m = o;
          return m._p = new Promise(function(x, j) {
            m.onload = x, m.onerror = j;
          }), kt(o, "link", l), t.state.loading |= 4, Bu(o, n.precedence, e), t.instance = o;
        case "script":
          return o = us(n.src), (r = e.querySelector(
            ti(o)
          )) ? (t.instance = r, St(r), r) : (l = n, (r = _n.get(o)) && (l = S({}, n), Oo(l, r)), e = e.ownerDocument || e, r = e.createElement("script"), St(r), kt(r, "link", l), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, Bu(l, n.precedence, e));
    return t.instance;
  }
  function Bu(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = l.length ? l[l.length - 1] : null, o = r, m = 0; m < l.length; m++) {
      var x = l[m];
      if (x.dataset.precedence === t) o = x;
      else if (o !== r) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Do(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Oo(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var qu = null;
  function Gp(e, t, n) {
    if (qu === null) {
      var l = /* @__PURE__ */ new Map(), r = qu = /* @__PURE__ */ new Map();
      r.set(n, l);
    } else
      r = qu, l = r.get(n), l || (l = /* @__PURE__ */ new Map(), r.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var o = n[r];
      if (!(o[vs] || o[At] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = o.getAttribute(t) || "";
        m = e + m;
        var x = l.get(m);
        x ? x.push(o) : l.set(m, [o]);
      }
    }
    return l;
  }
  function Yp(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function gb(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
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
  function Vp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function vb(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = is(l.href), o = t.querySelector(
          ei(r)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Lu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, St(o);
          return;
        }
        o = t.ownerDocument || t, l = Hp(l), (r = _n.get(r)) && Do(l, r), o = o.createElement("link"), St(o);
        var m = o;
        m._p = new Promise(function(x, j) {
          m.onload = x, m.onerror = j;
        }), kt(o, "link", l), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Lu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var zo = 0;
  function xb(e, t) {
    return e.stylesheets && e.count === 0 && $u(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && $u(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && zo === 0 && (zo = 62500 * Wy());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $u(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > zo ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(r);
      };
    } : null;
  }
  function Lu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) $u(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Hu = null;
  function $u(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Hu = /* @__PURE__ */ new Map(), t.forEach(yb, e), Hu = null, Lu.call(e));
  }
  function yb(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Hu.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Hu.set(e, n);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < r.length; o++) {
          var m = r[o];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (n.set(m.dataset.precedence, m), l = m);
        }
        l && n.set(null, l);
      }
      r = t.instance, m = r.getAttribute("data-precedence"), o = n.get(m) || l, o === l && n.set(null, r), n.set(m, r), this.count++, l = Lu.bind(this), r.addEventListener("load", l), r.addEventListener("error", l), o ? o.parentNode.insertBefore(r, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ni = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: se,
    _currentValue2: se,
    _threadCount: 0
  };
  function bb(e, t, n, l, r, o, m, x, j) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wr(0), this.hiddenUpdates = wr(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = o, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = j, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xp(e, t, n, l, r, o, m, x, j, k, Y, K) {
    return e = new bb(
      e,
      t,
      n,
      m,
      j,
      k,
      Y,
      K,
      x
    ), t = 1, o === !0 && (t |= 24), o = ln(3, null, null, t), e.current = o, o.stateNode = e, t = fc(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, gc(o), e;
  }
  function Qp(e) {
    return e ? (e = ql, e) : ql;
  }
  function Kp(e, t, n, l, r, o) {
    r = Qp(r), l.context === null ? l.context = r : l.pendingContext = r, l = Sa(t), l.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (l.callback = o), n = ja(e, l, t), n !== null && (Wt(n, e, t), zs(n, e, t));
  }
  function Fp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ko(e, t) {
    Fp(e, t), (e = e.alternate) && Fp(e, t);
  }
  function Zp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = nl(e, 67108864);
      t !== null && Wt(t, e, 67108864), ko(e, 67108864);
    }
  }
  function Ip(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = on();
      t = Cr(t);
      var n = nl(e, t);
      n !== null && Wt(n, e, t), ko(e, t);
    }
  }
  var Gu = !0;
  function _b(e, t, n, l) {
    var r = C.T;
    C.T = null;
    var o = W.p;
    try {
      W.p = 2, Uo(e, t, n, l);
    } finally {
      W.p = o, C.T = r;
    }
  }
  function Sb(e, t, n, l) {
    var r = C.T;
    C.T = null;
    var o = W.p;
    try {
      W.p = 8, Uo(e, t, n, l);
    } finally {
      W.p = o, C.T = r;
    }
  }
  function Uo(e, t, n, l) {
    if (Gu) {
      var r = Bo(l);
      if (r === null)
        So(
          e,
          t,
          l,
          Yu,
          n
        ), Wp(e, l);
      else if (Nb(
        r,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Wp(e, l), t & 4 && -1 < jb.indexOf(e)) {
        for (; r !== null; ) {
          var o = Rl(r);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var m = Ja(o.pendingLanes);
                  if (m !== 0) {
                    var x = o;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; m; ) {
                      var j = 1 << 31 - nn(m);
                      x.entanglements[1] |= j, m &= ~j;
                    }
                    qn(o), (Le & 6) === 0 && (Eu = Ke() + 500, Is(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = nl(o, 2), x !== null && Wt(x, o, 2), Ru(), ko(o, 2);
            }
          if (o = Bo(l), o === null && So(
            e,
            t,
            l,
            Yu,
            n
          ), o === r) break;
          r = o;
        }
        r !== null && l.stopPropagation();
      } else
        So(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Bo(e) {
    return e = qr(e), qo(e);
  }
  var Yu = null;
  function qo(e) {
    if (Yu = null, e = Tl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Yu = e, null;
  }
  function Jp(e) {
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
          case en:
            return 2;
          case Gn:
            return 8;
          case Rn:
          case Mt:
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
  var Lo = !1, za = null, ka = null, Ua = null, ai = /* @__PURE__ */ new Map(), li = /* @__PURE__ */ new Map(), Ba = [], jb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Wp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        za = null;
        break;
      case "dragenter":
      case "dragleave":
        ka = null;
        break;
      case "mouseover":
      case "mouseout":
        Ua = null;
        break;
      case "pointerover":
      case "pointerout":
        ai.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        li.delete(t.pointerId);
    }
  }
  function si(e, t, n, l, r, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: o,
      targetContainers: [r]
    }, t !== null && (t = Rl(t), t !== null && Zp(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function Nb(e, t, n, l, r) {
    switch (t) {
      case "focusin":
        return za = si(
          za,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "dragenter":
        return ka = si(
          ka,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "mouseover":
        return Ua = si(
          Ua,
          e,
          t,
          n,
          l,
          r
        ), !0;
      case "pointerover":
        var o = r.pointerId;
        return ai.set(
          o,
          si(
            ai.get(o) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
      case "gotpointercapture":
        return o = r.pointerId, li.set(
          o,
          si(
            li.get(o) || null,
            e,
            t,
            n,
            l,
            r
          )
        ), !0;
    }
    return !1;
  }
  function Pp(e) {
    var t = Tl(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = p(n), t !== null) {
            e.blockedOn = t, mf(e.priority, function() {
              Ip(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, mf(e.priority, function() {
              Ip(n);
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
  function Vu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Bo(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        Br = l, n.target.dispatchEvent(l), Br = null;
      } else
        return t = Rl(n), t !== null && Zp(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function eg(e, t, n) {
    Vu(e) && n.delete(t);
  }
  function Eb() {
    Lo = !1, za !== null && Vu(za) && (za = null), ka !== null && Vu(ka) && (ka = null), Ua !== null && Vu(Ua) && (Ua = null), ai.forEach(eg), li.forEach(eg);
  }
  function Xu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Lo || (Lo = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      Eb
    )));
  }
  var Qu = null;
  function tg(e) {
    Qu !== e && (Qu = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        Qu === e && (Qu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], r = e[t + 2];
          if (typeof l != "function") {
            if (qo(l || n) === null)
              continue;
            break;
          }
          var o = Rl(n);
          o !== null && (e.splice(t, 3), t -= 3, Uc(
            o,
            {
              pending: !0,
              data: r,
              method: n.method,
              action: l
            },
            l,
            r
          ));
        }
      }
    ));
  }
  function rs(e) {
    function t(j) {
      return Xu(j, e);
    }
    za !== null && Xu(za, e), ka !== null && Xu(ka, e), Ua !== null && Xu(Ua, e), ai.forEach(t), li.forEach(t);
    for (var n = 0; n < Ba.length; n++) {
      var l = Ba[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ba.length && (n = Ba[0], n.blockedOn === null); )
      Pp(n), n.blockedOn === null && Ba.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var r = n[l], o = n[l + 1], m = r[Qt] || null;
        if (typeof o == "function")
          m || tg(n);
        else if (m) {
          var x = null;
          if (o && o.hasAttribute("formAction")) {
            if (r = o, m = o[Qt] || null)
              x = m.formAction;
            else if (qo(r) !== null) continue;
          } else x = m.action;
          typeof x == "function" ? n[l + 1] = x : (n.splice(l, 3), l -= 3), tg(n);
        }
      }
  }
  function ng() {
    function e(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(m) {
            return r = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      r !== null && (r(), r = null), l || setTimeout(n, 20);
    }
    function n() {
      if (!l && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, r = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), r !== null && (r(), r = null);
      };
    }
  }
  function Ho(e) {
    this._internalRoot = e;
  }
  Ku.prototype.render = Ho.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var n = t.current, l = on();
    Kp(n, l, e, t, null, null);
  }, Ku.prototype.unmount = Ho.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Kp(e.current, 2, null, e, null, null), Ru(), t[El] = null;
    }
  };
  function Ku(e) {
    this._internalRoot = e;
  }
  Ku.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ff();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ba.length && t !== 0 && t < Ba[n].priority; n++) ;
      Ba.splice(n, 0, e), n === 0 && Pp(e);
    }
  };
  var ag = s.version;
  if (ag !== "19.2.6")
    throw Error(
      c(
        527,
        ag,
        "19.2.6"
      )
    );
  W.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = v(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Tb = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.2.6"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fu.isDisabled && Fu.supportsFiber)
      try {
        je = Fu.inject(
          Tb
        ), ke = Fu;
      } catch {
      }
  }
  return ui.createRoot = function(e, t) {
    if (!d(e)) throw Error(c(299));
    var n = !1, l = "", r = oh, o = dh, m = fh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = Xp(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      r,
      o,
      m,
      ng
    ), e[El] = t.current, _o(e), new Ho(t);
  }, ui.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(c(299));
    var l = !1, r = "", o = oh, m = dh, x = fh, j = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (m = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (j = n.formState)), t = Xp(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      r,
      j,
      o,
      m,
      x,
      ng
    ), t.context = Qp(null), n = t.current, l = on(), l = Cr(l), r = Sa(l), r.callback = null, ja(n, r, l), n = l, t.current.lanes = n, gs(t, n), qn(t), e[El] = t.current, _o(e), new Ku(t);
  }, ui.version = "19.2.6", ui;
}
var mg;
function Bb() {
  if (mg) return Yo.exports;
  mg = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (s) {
        console.error(s);
      }
  }
  return a(), Yo.exports = Ub(), Yo.exports;
}
var qb = Bb(), Ko = { exports: {} }, Fo = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hg;
function Lb() {
  if (hg) return Fo;
  hg = 1;
  var a = dr();
  function s(S, _) {
    return S === _ && (S !== 0 || 1 / S === 1 / _) || S !== S && _ !== _;
  }
  var u = typeof Object.is == "function" ? Object.is : s, c = a.useState, d = a.useEffect, f = a.useLayoutEffect, p = a.useDebugValue;
  function h(S, _) {
    var T = _(), R = c({ inst: { value: T, getSnapshot: _ } }), A = R[0].inst, V = R[1];
    return f(
      function() {
        A.value = T, A.getSnapshot = _, g(A) && V({ inst: A });
      },
      [S, T, _]
    ), d(
      function() {
        return g(A) && V({ inst: A }), S(function() {
          g(A) && V({ inst: A });
        });
      },
      [S]
    ), p(T), T;
  }
  function g(S) {
    var _ = S.getSnapshot;
    S = S.value;
    try {
      var T = _();
      return !u(S, T);
    } catch {
      return !0;
    }
  }
  function v(S, _) {
    return _();
  }
  var b = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? v : h;
  return Fo.useSyncExternalStore = a.useSyncExternalStore !== void 0 ? a.useSyncExternalStore : b, Fo;
}
var pg;
function Hb() {
  return pg || (pg = 1, Ko.exports = Lb()), Ko.exports;
}
var gg = Hb();
const xv = 0, yv = 1, bv = 2, vg = 3;
var xg = Object.prototype.hasOwnProperty;
function od(a, s) {
  var u, c;
  if (a === s) return !0;
  if (a && s && (u = a.constructor) === s.constructor) {
    if (u === Date) return a.getTime() === s.getTime();
    if (u === RegExp) return a.toString() === s.toString();
    if (u === Array) {
      if ((c = a.length) === s.length)
        for (; c-- && od(a[c], s[c]); ) ;
      return c === -1;
    }
    if (!u || typeof a == "object") {
      c = 0;
      for (u in a)
        if (xg.call(a, u) && ++c && !xg.call(s, u) || !(u in s) || !od(a[u], s[u])) return !1;
      return Object.keys(s).length === c;
    }
  }
  return a !== a && s !== s;
}
const ra = /* @__PURE__ */ new WeakMap(), ca = () => {
}, $t = (
  /*#__NOINLINE__*/
  ca()
), dd = Object, Me = (a) => a === $t, Hn = (a) => typeof a == "function", Xa = (a, s) => ({
  ...a,
  ...s
}), _v = (a) => Hn(a.then), Zo = {}, Zu = {}, Hd = "undefined", Ei = typeof window != Hd, fd = typeof document != Hd, $b = Ei && "Deno" in window, Gb = () => Ei && typeof window.requestAnimationFrame != Hd, Sv = (a, s) => {
  const u = ra.get(a);
  return [
    // Getter
    () => !Me(s) && a.get(s) || Zo,
    // Setter
    (c) => {
      if (!Me(s)) {
        const d = a.get(s);
        s in Zu || (Zu[s] = d), u[5](s, Xa(d, c), d || Zo);
      }
    },
    // Subscriber
    u[6],
    // Get server cache snapshot
    () => !Me(s) && s in Zu ? Zu[s] : !Me(s) && a.get(s) || Zo
  ];
};
let md = !0;
const Yb = () => md, [hd, pd] = Ei && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  ca,
  ca
], Vb = () => {
  const a = fd && document.visibilityState;
  return Me(a) || a !== "hidden";
}, Xb = (a) => (fd && document.addEventListener("visibilitychange", a), hd("focus", a), () => {
  fd && document.removeEventListener("visibilitychange", a), pd("focus", a);
}), Qb = (a) => {
  const s = () => {
    md = !0, a();
  }, u = () => {
    md = !1;
  };
  return hd("online", s), hd("offline", u), () => {
    pd("online", s), pd("offline", u);
  };
}, Kb = {
  isOnline: Yb,
  isVisible: Vb
}, Fb = {
  initFocus: Xb,
  initReconnect: Qb
}, yg = !Ld.useId, os = !Ei || $b, Zb = (a) => Gb() ? window.requestAnimationFrame(a) : setTimeout(a, 1), Io = os ? y.useEffect : y.useLayoutEffect, Jo = typeof navigator < "u" && navigator.connection, bg = !os && Jo && ([
  "slow-2g",
  "2g"
].includes(Jo.effectiveType) || Jo.saveData), Iu = /* @__PURE__ */ new WeakMap(), Ib = (a) => dd.prototype.toString.call(a), Wo = (a, s) => a === `[object ${s}]`;
let Jb = 0;
const gd = (a) => {
  const s = typeof a, u = Ib(a), c = Wo(u, "Date"), d = Wo(u, "RegExp"), f = Wo(u, "Object");
  let p, h;
  if (dd(a) === a && !c && !d) {
    if (p = Iu.get(a), p) return p;
    if (p = ++Jb + "~", Iu.set(a, p), Array.isArray(a)) {
      for (p = "@", h = 0; h < a.length; h++)
        p += gd(a[h]) + ",";
      Iu.set(a, p);
    }
    if (f) {
      p = "#";
      const g = dd.keys(a).sort();
      for (; !Me(h = g.pop()); )
        Me(a[h]) || (p += h + ":" + gd(a[h]) + ",");
      Iu.set(a, p);
    }
  } else
    p = c ? a.toJSON() : s == "symbol" ? a.toString() : s == "string" ? JSON.stringify(a) : "" + a;
  return p;
}, $d = (a) => {
  if (Hn(a))
    try {
      a = a();
    } catch {
      a = "";
    }
  const s = a;
  return a = typeof a == "string" ? a : (Array.isArray(a) ? a.length : a) ? gd(a) : "", [
    a,
    s
  ];
};
let Wb = 0;
const vd = () => ++Wb;
async function jv(...a) {
  const [s, u, c, d] = a, f = Xa({
    populateCache: !0,
    throwOnError: !0
  }, typeof d == "boolean" ? {
    revalidate: d
  } : d || {});
  let p = f.populateCache;
  const h = f.rollbackOnError;
  let g = f.optimisticData;
  const v = (_) => typeof h == "function" ? h(_) : h !== !1, b = f.throwOnError;
  if (Hn(u)) {
    const _ = u, T = [], R = s.keys();
    for (const A of R)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(A) && _(s.get(A)._k) && T.push(A);
    return Promise.all(T.map(S));
  }
  return S(u);
  async function S(_) {
    const [T] = $d(_);
    if (!T) return;
    const [R, A] = Sv(s, T), [V, H, G, Z] = ra.get(s), O = () => {
      const J = V[T];
      return (Hn(f.revalidate) ? f.revalidate(R().data, _) : f.revalidate !== !1) && (delete G[T], delete Z[T], J && J[0]) ? J[0](bv).then(() => R().data) : R().data;
    };
    if (a.length < 3)
      return O();
    let D = c, Q, I = !1;
    const $ = vd();
    H[T] = [
      $,
      0
    ];
    const ae = !Me(g), le = R(), te = le.data, w = le._c, ee = Me(w) ? te : w;
    if (ae && (g = Hn(g) ? g(ee, te) : g, A({
      data: g,
      _c: ee
    })), Hn(D))
      try {
        D = D(ee);
      } catch (J) {
        Q = J, I = !0;
      }
    if (D && _v(D))
      if (D = await D.catch((J) => {
        Q = J, I = !0;
      }), $ !== H[T][0]) {
        if (I) throw Q;
        return D;
      } else I && ae && v(Q) && (p = !0, A({
        data: ee,
        _c: $t
      }));
    if (p && !I)
      if (Hn(p)) {
        const J = p(D, ee);
        A({
          data: J,
          error: $t,
          _c: $t
        });
      } else
        A({
          data: D,
          error: $t,
          _c: $t
        });
    if (H[T][1] = vd(), Promise.resolve(O()).then(() => {
      A({
        _c: $t
      });
    }), I) {
      if (b) throw Q;
      return;
    }
    return D;
  }
}
const _g = (a, s) => {
  for (const u in a)
    a[u][0] && a[u][0](s);
}, Pb = (a, s) => {
  if (!ra.has(a)) {
    const u = Xa(Fb, s), c = /* @__PURE__ */ Object.create(null), d = jv.bind($t, a);
    let f = ca;
    const p = /* @__PURE__ */ Object.create(null), h = (b, S) => {
      const _ = p[b] || [];
      return p[b] = _, _.push(S), () => _.splice(_.indexOf(S), 1);
    }, g = (b, S, _) => {
      a.set(b, S);
      const T = p[b];
      if (T)
        for (const R of T)
          R(S, _);
    }, v = () => {
      if (!ra.has(a) && (ra.set(a, [
        c,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        d,
        g,
        h
      ]), !os)) {
        const b = u.initFocus(setTimeout.bind($t, _g.bind($t, c, xv))), S = u.initReconnect(setTimeout.bind($t, _g.bind($t, c, yv)));
        f = () => {
          b && b(), S && S(), ra.delete(a);
        };
      }
    };
    return v(), [
      a,
      d,
      v,
      f
    ];
  }
  return [
    a,
    ra.get(a)[4]
  ];
}, e1 = (a, s, u, c, d) => {
  const f = u.errorRetryCount, p = d.retryCount, h = ~~((Math.random() + 0.5) * (1 << (p < 8 ? p : 8))) * u.errorRetryInterval;
  !Me(f) && p > f || setTimeout(c, h, d);
}, t1 = od, [Nv, n1] = Pb(/* @__PURE__ */ new Map()), a1 = Xa(
  {
    // events
    onLoadingSlow: ca,
    onSuccess: ca,
    onError: ca,
    onErrorRetry: e1,
    onDiscarded: ca,
    // switches
    revalidateOnFocus: !0,
    revalidateOnReconnect: !0,
    revalidateIfStale: !0,
    shouldRetryOnError: !0,
    // timeouts
    errorRetryInterval: bg ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: bg ? 5e3 : 3e3,
    // providers
    compare: t1,
    isPaused: () => !1,
    cache: Nv,
    mutate: n1,
    fallback: {}
  },
  // use web preset by default
  Kb
), l1 = (a, s) => {
  const u = Xa(a, s);
  if (s) {
    const { use: c, fallback: d } = a, { use: f, fallback: p } = s;
    c && f && (u.use = c.concat(f)), d && p && (u.fallback = Xa(d, p));
  }
  return u;
}, s1 = y.createContext({}), i1 = "$inf$", Ev = Ei && window.__SWR_DEVTOOLS_USE__, u1 = Ev ? window.__SWR_DEVTOOLS_USE__ : [], r1 = () => {
  Ev && (window.__SWR_DEVTOOLS_REACT__ = Ld);
}, c1 = (a) => Hn(a[1]) ? [
  a[0],
  a[1],
  a[2] || {}
] : [
  a[0],
  null,
  (a[1] === null ? a[2] : a[1]) || {}
], o1 = () => {
  const a = y.useContext(s1);
  return y.useMemo(() => Xa(a1, a), [
    a
  ]);
}, d1 = (a) => (s, u, c) => a(s, u && ((...f) => {
  const [p] = $d(s), [, , , h] = ra.get(Nv);
  if (p.startsWith(i1))
    return u(...f);
  const g = h[p];
  return Me(g) ? u(...f) : (delete h[p], g);
}), c), f1 = u1.concat(d1), m1 = (a) => function(...u) {
  const c = o1(), [d, f, p] = c1(u), h = l1(c, p);
  let g = a;
  const { use: v } = h, b = (v || []).concat(f1);
  for (let S = b.length; S--; )
    g = b[S](g);
  return g(d, f || h.fetcher || null, h);
}, h1 = (a, s, u) => {
  const c = s[a] || (s[a] = []);
  return c.push(u), () => {
    const d = c.indexOf(u);
    d >= 0 && (c[d] = c[c.length - 1], c.pop());
  };
};
r1();
const Po = Ld.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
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
}), ed = {
  dedupe: !0
}, Sg = Promise.resolve($t), p1 = () => ca, g1 = (a, s, u) => {
  const { cache: c, compare: d, suspense: f, fallbackData: p, revalidateOnMount: h, revalidateIfStale: g, refreshInterval: v, refreshWhenHidden: b, refreshWhenOffline: S, keepPreviousData: _, strictServerPrefetchWarning: T } = u, [R, A, V, H] = ra.get(c), [G, Z] = $d(a), O = y.useRef(!1), D = y.useRef(!1), Q = y.useRef(G), I = y.useRef(s), $ = y.useRef(u), ae = () => $.current, le = () => ae().isVisible() && ae().isOnline(), [te, w, ee, J] = Sv(c, G), re = y.useRef({}).current, C = Me(p) ? Me(u.fallback) ? $t : u.fallback[G] : p, W = (He, Xe) => {
    for (const Qe in re) {
      const $e = Qe;
      if ($e === "data") {
        if (!d(He[$e], Xe[$e]) && (!Me(He[$e]) || !d(ue, Xe[$e])))
          return !1;
      } else if (Xe[$e] !== He[$e])
        return !1;
    }
    return !0;
  }, se = !O.current, ye = y.useMemo(() => {
    const He = te(), Xe = J(), Qe = (at) => {
      const Ke = Xa(at);
      return delete Ke._k, (() => {
        if (!G || !s || ae().isPaused()) return !1;
        if (se && !Me(h)) return h;
        const en = Me(C) ? Ke.data : C;
        return Me(en) || g;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...Ke
      } : Ke;
    }, $e = Qe(He), wt = He === Xe ? $e : Qe(Xe);
    let Ct = $e;
    return [
      () => {
        const at = Qe(te());
        return W(at, Ct) ? (Ct.data = at.data, Ct.isLoading = at.isLoading, Ct.isValidating = at.isValidating, Ct.error = at.error, Ct) : (Ct = at, at);
      },
      () => wt
    ];
  }, [
    c,
    G
  ]), P = gg.useSyncExternalStore(y.useCallback(
    (He) => ee(G, (Xe, Qe) => {
      W(Qe, Xe) || He();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      c,
      G
    ]
  ), ye[0], ye[1]), N = R[G] && R[G].length > 0, L = P.data, ne = Me(L) ? C && _v(C) ? Po(C) : C : L, F = P.error, ie = y.useRef(ne), ue = _ ? Me(L) ? Me(ie.current) ? ne : ie.current : L : ne, fe = G && Me(ne), Je = y.useRef(null);
  !os && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  gg.useSyncExternalStore(p1, () => (Je.current = !1, Je), () => (Je.current = !0, Je));
  const Ne = Je.current;
  T && Ne && !f && fe && console.warn(`Missing pre-initiated data for serialized key "${G}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const et = !G || !s || ae().isPaused() || N && !Me(F) ? !1 : se && !Me(h) ? h : f ? Me(ne) ? !1 : g : Me(ne) || g, ze = se && et, _t = Me(P.isValidating) ? ze : P.isValidating, rt = Me(P.isLoading) ? ze : P.isLoading, Rt = y.useCallback(
    async (He) => {
      const Xe = I.current;
      if (!G || !Xe || D.current || ae().isPaused())
        return !1;
      let Qe, $e, wt = !0;
      const Ct = He || {}, at = !V[G] || !Ct.dedupe, Ke = () => yg ? !D.current && G === Q.current && O.current : G === Q.current, zn = {
        isValidating: !1,
        isLoading: !1
      }, en = () => {
        w(zn);
      }, Gn = () => {
        const Mt = V[G];
        Mt && Mt[1] === $e && delete V[G];
      }, Rn = {
        isValidating: !0
      };
      Me(te().data) && (Rn.isLoading = !0);
      try {
        if (at && (w(Rn), u.loadingTimeout && Me(te().data) && setTimeout(() => {
          wt && Ke() && ae().onLoadingSlow(G, u);
        }, u.loadingTimeout), V[G] = [
          Xe(Z),
          vd()
        ]), [Qe, $e] = V[G], Qe = await Qe, at && setTimeout(Gn, u.dedupingInterval), !V[G] || V[G][1] !== $e)
          return at && Ke() && ae().onDiscarded(G), !1;
        zn.error = $t;
        const Mt = A[G];
        if (!Me(Mt) && // case 1
        ($e <= Mt[0] || // case 2
        $e <= Mt[1] || // case 3
        Mt[1] === 0))
          return en(), at && Ke() && ae().onDiscarded(G), !1;
        const qt = te().data;
        zn.data = d(qt, Qe) ? qt : Qe, at && Ke() && ae().onSuccess(Qe, G, u);
      } catch (Mt) {
        Gn();
        const qt = ae(), { shouldRetryOnError: B } = qt;
        qt.isPaused() || (zn.error = Mt, at && Ke() && (qt.onError(Mt, G, qt), (B === !0 || Hn(B) && B(Mt)) && (!ae().revalidateOnFocus || !ae().revalidateOnReconnect || le()) && qt.onErrorRetry(Mt, G, qt, (ce) => {
          const je = R[G];
          je && je[0] && je[0](vg, ce);
        }, {
          retryCount: (Ct.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return wt = !1, en(), !0;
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
      G,
      c
    ]
  ), Tn = y.useCallback(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...He) => jv(c, Q.current, ...He),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (Io(() => {
    I.current = s, $.current = u, Me(L) || (ie.current = L);
  }), Io(() => {
    if (!G) return;
    const He = Rt.bind($t, ed);
    let Xe = 0;
    ae().revalidateOnFocus && (Xe = Date.now() + ae().focusThrottleInterval);
    const $e = h1(G, R, (wt, Ct = {}) => {
      if (wt == xv) {
        const at = Date.now();
        ae().revalidateOnFocus && at > Xe && le() && (Xe = at + ae().focusThrottleInterval, He());
      } else if (wt == yv)
        ae().revalidateOnReconnect && le() && He();
      else {
        if (wt == bv)
          return Rt();
        if (wt == vg)
          return Rt(Ct);
      }
    });
    return D.current = !1, Q.current = G, O.current = !0, w({
      _k: Z
    }), et && (V[G] || (Me(ne) || os ? He() : Zb(He))), () => {
      D.current = !0, $e();
    };
  }, [
    G
  ]), Io(() => {
    let He;
    function Xe() {
      const $e = Hn(v) ? v(te().data) : v;
      $e && He !== -1 && (He = setTimeout(Qe, $e));
    }
    function Qe() {
      !te().error && (b || ae().isVisible()) && (S || ae().isOnline()) ? Rt(ed).then(Xe) : Xe();
    }
    return Xe(), () => {
      He && (clearTimeout(He), He = -1);
    };
  }, [
    v,
    b,
    S,
    G
  ]), y.useDebugValue(ue), f) {
    if (!yg && os && fe)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    fe && (I.current = s, $.current = u, D.current = !1);
    const He = H[G], Xe = !Me(He) && fe ? Tn(He) : Sg;
    if (Po(Xe), !Me(F) && fe)
      throw F;
    const Qe = fe ? Rt(ed) : Sg;
    !Me(ue) && fe && (Qe.status = "fulfilled", Qe.value = !0), Po(Qe);
  }
  return {
    mutate: Tn,
    get data() {
      return re.data = !0, ue;
    },
    get error() {
      return re.error = !0, F;
    },
    get isValidating() {
      return re.isValidating = !0, _t;
    },
    get isLoading() {
      return re.isLoading = !0, rt;
    }
  };
}, dn = m1(g1), fr = "/api/v1/extensions/nexus.video.ltx23", hi = 8 * 1024 * 1024, mr = [
  "image/png",
  "image/jpeg",
  "image/webp"
], v1 = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", x1 = "/models", y1 = [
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
async function Ln(a, s) {
  const u = await fetch(`${fr}${a}`, {
    headers: { "Content-Type": "application/json", ...s?.headers ?? {} },
    ...s
  });
  if (!u.ok) {
    const d = await u.text();
    throw new Error(`${u.status} ${u.statusText}: ${d}`);
  }
  const c = await u.text();
  if (!(u.status === 204 || c.trim() === ""))
    try {
      return JSON.parse(c);
    } catch {
      return;
    }
}
const Nt = {
  health: () => Ln("/health"),
  listProfiles: () => Ln("/runtime-profiles"),
  listModels: async () => {
    const { installs: a } = await _1(
      `/host-models?repo=${encodeURIComponent(v1)}`
    );
    return a.length > 0 ? [...y1] : [];
  },
  plan: (a) => Ln("/recipe/plan", {
    method: "POST",
    body: JSON.stringify(a)
  }),
  createRender: (a, s) => Ln(
    "/renders",
    {
      method: "POST",
      body: JSON.stringify(s == null ? a : { ...a, deployment_id: s })
    }
  ),
  getRender: (a, s) => Ln(`/renders/${encodeURIComponent(a)}`, s ? { signal: s } : void 0),
  listRenders: (a, s) => Ln(
    `/renders?limit=${a}${s ? `&before=${encodeURIComponent(s)}` : ""}`
  ),
  cancel: (a) => Ln(`/renders/${a}/cancel`, { method: "POST" }),
  retrySegment: (a, s) => Ln(`/renders/${a}/retry-segment`, {
    method: "POST",
    body: JSON.stringify({ segment_index: s })
  }),
  uploadInputImage: async (a) => {
    const s = new FormData();
    s.append("image", a, a.name);
    const u = await fetch(`${fr}/input-images`, {
      method: "POST",
      body: s
    });
    if (!u.ok) {
      const c = await u.text();
      throw new Error(`${u.status} ${u.statusText}: ${c}`);
    }
    return await u.json();
  }
};
function Tv(a) {
  return `${fr}/artifacts/${a}`;
}
function Gd(a) {
  return `${fr}/input-images/${encodeURIComponent(a)}`;
}
const b1 = "/api/v1";
async function _1(a, s) {
  const u = await fetch(`${b1}${a}`, {
    headers: { "Content-Type": "application/json" },
    ...s
  });
  if (!u.ok) {
    const d = await u.text();
    throw new Error(`${u.status}: ${d}`);
  }
  return (await u.json()).data;
}
const lr = {
  status: (a) => Ln(`/profiles/${a}/install`),
  start: (a) => Ln(`/profiles/${a}/install`, {
    method: "POST"
  })
};
var S1 = "_1vmg9ib0", pi = "_1vmg9ib1", sr = "_1vmg9ib2", j1 = "_1vmg9ib3", De = "_1vmg9ib4", Oe = "_1vmg9ib5", Pe = "_1vmg9ib6", Rv = "_1vmg9ib7 _1vmg9ib6", jg = "_1vmg9ib8 _1vmg9ib6", gi = "_1vmg9ib9", wv = "_1vmg9iba", Cv = "_1vmg9ibb _1vmg9iba", N1 = "_1vmg9ibc _1vmg9iba", tr = "_1vmg9ibd _1vmg9iba", hr = "_1vmg9ibe", La = "_1vmg9ibf", Ha = "_1vmg9ibg", pl = "_1vmg9ibh", E1 = "_1vmg9ibj _1vmg9ibi", T1 = "_1vmg9ibk _1vmg9ibi", R1 = "_1vmg9ibl _1vmg9ibi", w1 = "_1vmg9ibm _1vmg9ibi", vi = "_1vmg9ibn", xi = "_1vmg9ibo", C1 = "_1vmg9ibp", M1 = "_1vmg9ibq", Ng = "_1vmg9ibs _1vmg9ibr", A1 = "_1vmg9ibt _1vmg9ibr", D1 = "_1vmg9ibu _1vmg9ibr", O1 = "_1vmg9ibv _1vmg9ibr", z1 = "_1vmg9ibw", k1 = "_1vmg9ibx", U1 = "_1vmg9iby", B1 = "_1vmg9ibz", q1 = "_1vmg9ib10 _1vmg9iba", xe = "_1vmg9ib11", L1 = "_1vmg9ib12", H1 = "_1vmg9ib13", pr = "_1vmg9ib14", gr = "_1vmg9ib15", Eg = "_1vmg9ib16", $1 = "_1vmg9ib17", G1 = "_1vmg9ib18", Y1 = "_1vmg9ib19", V1 = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", X1 = "_1vmg9ib1b";
function ir(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${(a / 1024).toFixed(1)} KB` : `${(a / (1024 * 1024)).toFixed(2)} MB`;
}
function Q1(a) {
  return mr.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > hi ? `Image is ${ir(a.size)} — limit is ${ir(
    hi
  )}.` : null : `Unsupported type ${a.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function K1({
  artifactId: a,
  onChange: s
}) {
  const u = y.useId(), c = y.useRef(null), [d, f] = y.useState(null), [p, h] = y.useState(!1), [g, v] = y.useState(null), [b, S] = y.useState(!1);
  y.useEffect(() => {
    a === void 0 && d !== null && (URL.revokeObjectURL(d.url), f(null), v(null));
  }, [a, d]), y.useEffect(
    () => () => {
      d !== null && URL.revokeObjectURL(d.url);
    },
    [d]
  );
  const _ = y.useCallback(
    async (O) => {
      const D = Q1(O);
      if (D !== null) {
        v(D);
        return;
      }
      const Q = URL.createObjectURL(O), I = d;
      f({
        url: Q,
        fileName: O.name,
        byteLength: O.size,
        mime: O.type
      }), h(!0), v(null);
      let $;
      try {
        $ = await Nt.uploadInputImage(O);
      } catch (ae) {
        URL.revokeObjectURL(Q), f(I), v(ae instanceof Error ? ae.message : String(ae)), h(!1);
        return;
      }
      I !== null && URL.revokeObjectURL(I.url), s($.artifact_id), h(!1);
    },
    [s, d]
  ), T = y.useCallback(
    (O) => {
      const D = O.target.files?.[0];
      O.target.value = "", D !== void 0 && _(D);
    },
    [_]
  ), R = y.useCallback(
    (O) => {
      O.preventDefault(), O.stopPropagation(), S(!1);
      const D = O.dataTransfer.files?.[0];
      D !== void 0 && _(D);
    },
    [_]
  ), A = y.useCallback((O) => {
    O.preventDefault(), O.stopPropagation(), S(!0);
  }, []), V = y.useCallback((O) => {
    O.preventDefault(), O.stopPropagation(), S(!1);
  }, []), H = y.useCallback(
    (O) => {
      (O.key === " " || O.key === "Enter") && (O.preventDefault(), c.current?.click());
    },
    []
  );
  y.useEffect(() => {
    const O = (D) => {
      if (p) return;
      const Q = D.clipboardData?.items;
      if (Q) {
        for (const I of Q)
          if (I.kind === "file" && I.type.startsWith("image/")) {
            const $ = I.getAsFile();
            if ($ !== null) {
              D.preventDefault(), _($);
              return;
            }
          }
      }
    };
    return window.addEventListener("paste", O), () => window.removeEventListener("paste", O);
  }, [_, p]);
  const G = y.useCallback(() => {
    d !== null && URL.revokeObjectURL(d.url), f(null), v(null), s(void 0);
  }, [s, d]);
  if (d !== null && a !== void 0 && !p)
    return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: u, children: "Reference image" }),
      /* @__PURE__ */ i.jsxs("div", { className: G1, children: [
        /* @__PURE__ */ i.jsx(
          "img",
          {
            className: Y1,
            src: d.url,
            alt: "Reference frame to condition the first segment of the render."
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { children: [
          /* @__PURE__ */ i.jsx("div", { style: { color: "inherit", fontSize: 13 }, children: d.fileName }),
          /* @__PURE__ */ i.jsxs("div", { className: xe, children: [
            d.mime,
            " · ",
            ir(d.byteLength)
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: xe, style: { marginTop: 2 }, children: [
            "artifact: ",
            a
          ] })
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: V1,
            onClick: G,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const Z = b ? `${Eg} ${$1}` : Eg;
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: u, children: "Reference image (optional)" }),
    /* @__PURE__ */ i.jsxs(
      "label",
      {
        className: Z,
        htmlFor: u,
        onDrop: R,
        onDragOver: A,
        onDragLeave: V,
        onKeyDown: H,
        tabIndex: 0,
        role: "button",
        "aria-label": "Upload reference image (drag, paste, or click)",
        "aria-busy": p,
        children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              ref: c,
              id: u,
              type: "file",
              accept: mr.join(","),
              style: { display: "none" },
              onChange: T,
              disabled: p
            }
          ),
          /* @__PURE__ */ i.jsx("strong", { style: { color: "inherit" }, children: p ? "Uploading…" : b ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
            "PNG · JPEG · WEBP, up to ",
            ir(hi),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    g !== null ? /* @__PURE__ */ i.jsx("div", { className: xi, role: "alert", children: g }) : null
  ] });
}
function F1(a, s) {
  let u = a < 0n ? -a : a, c = s < 0n ? -s : s;
  for (; c; ) [u, c] = [c, u % c];
  return u || 1n;
}
function ve(a, s = 1) {
  let u = BigInt(a), c = BigInt(s);
  if (!c) throw new Error("A time denominator cannot be zero.");
  c < 0n && (u = -u, c = -c);
  const d = F1(u, c);
  return { n: String(u / d), d: String(c / d) };
}
function oa(a) {
  const s = String(a).trim();
  if (s.includes("/")) {
    if (!/^-?\d+\/-?\d+$/.test(s)) throw new Error("Enter a decimal number or n/d fraction.");
    const [d = "0", f = "1"] = s.split("/");
    return ve(d, f);
  }
  if (!/^-?\d+(\.\d+)?$/.test(s)) throw new Error("Enter a decimal number or n/d fraction.");
  const [u = "0", c = ""] = s.split(".");
  return ve(`${u}${c}`, 10n ** BigInt(c.length));
}
const Pt = (a, s) => ve(BigInt(a.n) * BigInt(s.d) + BigInt(s.n) * BigInt(a.d), BigInt(a.d) * BigInt(s.d)), $n = (a, s) => Pt(a, ve(-BigInt(s.n), s.d)), Ut = (a, s) => ve(BigInt(a.n) * BigInt(s.n), BigInt(a.d) * BigInt(s.d)), ut = (a, s) => Ut(a, ve(s.d, s.n)), me = (a, s) => {
  const u = BigInt(a.n) * BigInt(s.d) - BigInt(s.n) * BigInt(a.d);
  return u < 0n ? -1 : u > 0n ? 1 : 0;
}, Ht = (a) => Number(a.n) / Number(a.d), On = (a) => {
  const s = BigInt(a.n), u = BigInt(a.d), c = s / u - (s < 0n && s % u !== 0n ? 1n : 0n);
  if (c > BigInt(Number.MAX_SAFE_INTEGER) || c < BigInt(Number.MIN_SAFE_INTEGER))
    throw new Error("Time is outside the supported range.");
  return Number(c);
}, fs = (a, s) => me(a, s) <= 0 ? a : s, Sl = (a, s) => me(a, s) >= 0 ? a : s, yl = (a) => Ht(a).toFixed(3);
function xd(a, s) {
  const u = Ht(ut(ve(a), s)), c = Math.floor(u / 60);
  return `${String(c).padStart(2, "0")}:${(u % 60).toFixed(3).padStart(6, "0")}`;
}
const En = () => crypto.randomUUID(), oi = {
  x: 0.5,
  y: 0.5,
  zoom: 1,
  exposure: 0,
  contrast: 1,
  saturation: 1,
  opacity: 1
}, Z1 = {
  x: [0, 1, 0.01],
  y: [0, 1, 0.01],
  zoom: [1, 4, 0.01],
  exposure: [-2, 2, 0.01],
  contrast: [0, 2, 0.01],
  saturation: [0, 2, 0.01],
  opacity: [0, 1, 0.01]
};
function Tg() {
  return {
    schema_version: 1,
    canvas: { width: 1280, height: 720, fps: ve(24) },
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
const ma = (a) => a.clips.reduce((s, u) => s + u.frame_count, 0), Qa = (a, s, u) => Pt(a.source_start, Ut(ut(ve(s), u), a.speed)), Nn = (a, s) => Qa(a, a.frame_count, s), yd = (a, s, u) => On(Ut(ut($n(s, a.source_start), a.speed), u));
function ur(a, s) {
  let u = 0;
  for (const c of a.clips) {
    if (s >= u && s < u + c.frame_count)
      return { clip: c, local: s - u, start: u };
    u += c.frame_count;
  }
  return null;
}
function ha(a, s, u) {
  return { ...a, clips: a.clips.map((c) => c.id === s ? u(c) : c) };
}
function I1(a, s, u = En()) {
  if (s.kind === "audio") throw new Error("Add this source as a sound clip.");
  if (s.status !== "ready")
    throw new Error("Wait for media preparation before adding this source.");
  const c = On(Ut(s.duration, a.canvas.fps));
  if (c < 1) throw new Error("This source is shorter than one project frame.");
  if (a.clips.length >= 1e3) throw new Error("A project can contain up to 1,000 clips.");
  return {
    ...a,
    clips: [
      ...a.clips,
      {
        id: u,
        asset_id: s.id,
        source_start: ve(0),
        frame_count: c,
        speed: ve(1),
        fit: "fit",
        curves: {},
        captions: []
      }
    ]
  };
}
function J1(a, s, u, c = En()) {
  const d = a.clips.find((f) => f.id === s);
  if (!d || !Number.isInteger(u) || u <= 0 || u >= d.frame_count)
    throw new Error("Split inside the selected clip, away from its edges.");
  return {
    ...a,
    clips: a.clips.flatMap(
      (f) => f.id !== s ? [f] : [
        { ...f, frame_count: u },
        {
          ...f,
          id: c,
          source_start: Qa(f, u, a.canvas.fps),
          frame_count: f.frame_count - u
        }
      ]
    )
  };
}
function W1(a, s, u, c) {
  if (me(u, ve(0)) < 0 || !Number.isInteger(c) || c < 1)
    throw new Error("Trim needs a nonnegative source start and at least one frame.");
  return ha(a, s, (d) => ({
    ...d,
    source_start: u,
    frame_count: c
  }));
}
function P1(a, s, u) {
  if (me(u, ve(1, 4)) < 0 || me(u, ve(4)) > 0)
    throw new Error("Speed must be between 0.25 and 4.");
  return ha(a, s, (c) => {
    const d = On(ut(Ut(ve(c.frame_count), c.speed), u));
    if (d < 1) throw new Error("This speed leaves no complete output frame.");
    return { ...c, speed: u, frame_count: d };
  });
}
function bd(a, s, u) {
  const c = a.clips.findIndex((h) => h.id === s), d = c + u;
  if (c < 0 || d < 0 || d >= a.clips.length) return a;
  const f = [...a.clips], [p] = f.splice(c, 1);
  return p && f.splice(d, 0, p), { ...a, clips: f };
}
function e_(a, s) {
  return {
    ...a,
    clips: a.clips.flatMap(
      (u) => u.id === s ? [u, { ...structuredClone(u), id: En() }] : [u]
    )
  };
}
function Mv(a, s, u) {
  const c = [...a.curves[s] ?? []].sort((f, p) => me(f.time, p.time));
  if (!c.length) return oi[s];
  const d = c[0];
  if (!d) return oi[s];
  if (me(u, d.time) <= 0) return d.value;
  for (let f = 0; f < c.length - 1; f++) {
    const p = c[f], h = c[f + 1];
    if (!(!p || !h) && me(u, h.time) < 0) {
      let g = Ht(ut($n(u, p.time), $n(h.time, p.time)));
      return p.interpolation === "hold" && (g = 0), p.interpolation === "ease" && (g = g * g * (3 - 2 * g)), p.value + (h.value - p.value) * g;
    }
  }
  return c[c.length - 1]?.value ?? oi[s];
}
function Av(a, s, u, c) {
  return ha(a, s, (d) => ({
    ...d,
    curves: {
      ...d.curves,
      [u]: [
        ...(d.curves[u] ?? []).filter((f) => me(f.time, c.time) !== 0),
        c
      ].sort((f, p) => me(f.time, p.time))
    }
  }));
}
function Dv(a) {
  const s = [...a].sort((c, d) => me(c.start, d.start) || me(c.end, d.end));
  let u;
  for (const c of s) {
    if (me(c.start, ve(0)) < 0 || me(c.end, c.start) <= 0)
      throw new Error("Caption timing must be nonnegative, with its end after its start.");
    if (u && me(u.end, c.start) > 0)
      throw new Error(
        "Captions overlap. Adjust the start/end times or replace existing captions before applying."
      );
    u = c;
  }
  return s;
}
function xl(a, s, u) {
  return ha(a, s, (c) => ({
    ...c,
    captions: Dv(u(c.captions))
  }));
}
function t_(a, s) {
  if (a.frame_count < 3) return [];
  const u = Math.min(
    Math.max(1, Math.round(Ht(s) / 2)),
    Math.floor((a.frame_count - 1) / 2)
  );
  return [.../* @__PURE__ */ new Map([
    [0, 0],
    [u, 1],
    [a.frame_count - 1 - u, 1],
    [a.frame_count - 1, 0]
  ])].sort(([d], [f]) => d - f).map(([d, f]) => ({
    id: En(),
    time: Qa(a, d, s),
    value: f,
    interpolation: "linear"
  }));
}
function n_(a, s, u) {
  return a.find((c) => c.id === s) ?? a.find((c) => me(c.time, u) === 0);
}
function Rg(a, s, u, c) {
  const d = [...a].sort((p, h) => me(p.time, h.time)), f = d.findIndex((p) => p.id === s);
  return f >= 0 ? d[f + c] : c === 1 ? d.find((p) => me(p.time, u) > 0) : d.filter((p) => me(p.time, u) < 0).at(-1);
}
function a_(a, s, u, c) {
  return ha(a, s, (d) => ({
    ...d,
    curves: {
      ...d.curves,
      [u]: (d.curves[u] ?? []).filter((f) => f.id !== c)
    }
  }));
}
function Ov(a, s) {
  const u = Nn(a, s);
  return a.captions.flatMap((c) => {
    const d = Sl(c.start, a.source_start), f = fs(c.end, u);
    return me(f, d) > 0 ? [{ ...c, start: d, end: f }] : [];
  }).sort((c, d) => me(c.start, d.start));
}
function l_(a, s, u, c, d) {
  const f = a.clips.find((b) => b.id === c);
  if (!f || f.asset_id !== s.target.asset_id || u.id !== f.asset_id || u.sha256 !== s.target.asset_sha256)
    throw new Error("Transcript source changed. Choose a surviving clip from the original source.");
  const p = Sl(f.source_start, s.target.source_start), h = fs(Nn(f, a.canvas.fps), s.target.source_end);
  if (me(p, h) >= 0)
    throw new Error("This clip no longer contains the transcribed source interval.");
  if (f.captions.some(
    (b) => me(b.end, p) > 0 && me(b.start, h) < 0
  ) && !d)
    throw new Error("Existing caption corrections overlap. Explicitly replace them to continue.");
  const v = s.segments.flatMap((b) => {
    const S = Sl(p, b.start), _ = fs(h, b.end);
    return me(S, _) < 0 ? [{ id: En(), start: S, end: _, text: b.text }] : [];
  });
  return xl(a, f.id, (b) => [
    ...b.flatMap((S) => {
      if (me(S.end, p) <= 0 || me(S.start, h) >= 0) return [S];
      const _ = [];
      return me(S.start, p) < 0 && _.push({ ...S, end: p }), me(S.end, h) > 0 && _.push({ ...S, id: En(), start: h }), _;
    }),
    ...v
  ]);
}
function wg(a, s) {
  return s === a.present ? a : { past: [...a.past, a.present].slice(-100), present: s, future: [] };
}
function s_(a) {
  const s = a.past.at(-1);
  return s === void 0 ? a : {
    past: a.past.slice(0, -1),
    present: s,
    future: [a.present, ...a.future]
  };
}
function i_(a) {
  const s = a.future[0];
  return s === void 0 ? a : {
    past: [...a.past, a.present].slice(-100),
    present: s,
    future: a.future.slice(1)
  };
}
function Yd(a) {
  if ((a.audio_clips?.length ?? 0) >= 32)
    throw new Error("A project can contain up to 32 sounds.");
}
function vr(a, s, u) {
  if (!s.trim() || a.clips.some((c) => c.id === s) || a.audio_clips?.some((c) => c.id === s && c.id !== u))
    throw new Error("Each video and sound needs a unique clip ID.");
}
function Ti(a, s) {
  if (!Number.isSafeInteger(s.start_frame) || s.start_frame < 0 || !Number.isSafeInteger(s.frame_count) || s.frame_count < 1 || !Number.isSafeInteger(s.start_frame + s.frame_count))
    throw new Error("Sound timing needs a nonnegative start frame and at least one whole frame.");
  if (me(ve(s.source_start.n, s.source_start.d), ve(0)) < 0)
    throw new Error("The sound source start cannot be negative.");
  const u = ve(a.canvas.fps.n, a.canvas.fps.d);
  if (me(u, ve(0)) <= 0) throw new Error("Project frame rate must be positive.");
  if (me(ut(ve(s.start_frame + s.frame_count), u), ve(3600)) > 0)
    throw new Error("A sound must end within the 60-minute project limit.");
}
function zv(a) {
  if (a.status !== "ready")
    throw new Error("Wait for media preparation before adding or trimming this sound.");
  if (!a.has_audio) throw new Error("This source has no audio stream.");
}
function xr(a, s) {
  const u = a.audio_clips?.find((c) => c.id === s);
  if (!u) throw new Error("Select a surviving sound to edit.");
  return u;
}
function u_(a, s, u, c = En()) {
  const d = ma(a) - u;
  if (!a.clips.length || d < 1)
    throw new Error("Add video first and place the sound inside the video timeline.");
  zv(s), Yd(a), vr(a, c);
  const f = Math.min(On(Ut(s.duration, a.canvas.fps)), d), p = {
    id: c,
    asset_id: s.id,
    start_frame: u,
    source_start: ve(0),
    frame_count: f,
    muted: !1
  };
  return Ti(a, p), { ...a, audio_clips: [...a.audio_clips ?? [], p] };
}
function kv(a, s, u) {
  const c = u(xr(a, s));
  return vr(a, c.id, s), Ti(a, c), {
    ...a,
    audio_clips: (a.audio_clips ?? []).map((d) => d.id === s ? c : d)
  };
}
function r_(a, s, u, c, d, f) {
  const p = xr(a, s);
  if (zv(f), f.id !== p.asset_id)
    throw new Error("The sound source changed. Select its source again.");
  const h = {
    ...p,
    start_frame: u,
    source_start: ve(c.n, c.d),
    frame_count: d
  };
  Ti(a, h);
  const g = Pt(h.source_start, ut(ve(h.frame_count), a.canvas.fps));
  if (me(g, f.duration) > 0)
    throw new Error("Trim extends beyond the registered sound source duration.");
  return kv(a, s, () => h);
}
function c_(a, s, u, c = En()) {
  const d = xr(a, s);
  if (!Number.isSafeInteger(u) || u <= 0 || u >= d.frame_count)
    throw new Error("Split inside the selected sound, away from its edges.");
  Yd(a), vr(a, c), Ti(a, d);
  const f = {
    ...d,
    id: c,
    start_frame: d.start_frame + u,
    source_start: Pt(d.source_start, ut(ve(u), a.canvas.fps)),
    frame_count: d.frame_count - u
  };
  return {
    ...a,
    audio_clips: (a.audio_clips ?? []).flatMap(
      (p) => p.id === s ? [{ ...d, frame_count: u }, f] : [p]
    )
  };
}
function o_(a, s, u = En()) {
  const c = xr(a, s);
  return Yd(a), vr(a, u), Ti(a, c), {
    ...a,
    audio_clips: (a.audio_clips ?? []).flatMap(
      (d) => d.id === s ? [d, { ...structuredClone(d), id: u }] : [d]
    )
  };
}
function d_(a, s) {
  return a.audio_clips?.some((u) => u.id === s) ? { ...a, audio_clips: a.audio_clips.filter((u) => u.id !== s) } : a;
}
var f_ = "_18wqpwo1", m_ = "_18wqpwo2", Cg = "_18wqpwo3", h_ = "_18wqpwo4", xt = "_18wqpwo5", p_ = "_18wqpwo6 _18wqpwo5", yr = "_18wqpwo7", g_ = "_18wqpwo8 _18wqpwo7", Uv = "_18wqpwo9 _18wqpwo7", v_ = "_18wqpwoa", x_ = "_18wqpwob _18wqpwo7", y_ = "_18wqpwoc", b_ = "_18wqpwod", __ = "_18wqpwoe", S_ = "_18wqpwof", j_ = "_18wqpwog", ft = "_18wqpwoh", yt = "_18wqpwoi", N_ = "_18wqpwoj _18wqpwoh", E_ = "_18wqpwok", Bv = "_18wqpwol", T_ = "_18wqpwom _18wqpwol", Et = "_18wqpwon", Vt = "_18wqpwoo", Re = "_18wqpwop", R_ = "_18wqpwoq", yi = "_18wqpwor", w_ = "_18wqpwos", qv = "_18wqpwot", bl = "_18wqpwou", Vd = "_18wqpwov", C_ = "_18wqpwow", M_ = "_18wqpwox", A_ = "_18wqpwoy", D_ = "_18wqpwoz", O_ = "_18wqpwo10 _18wqpwo5", Xd = "_18wqpwo11", z_ = "_18wqpwo12 _18wqpwol", k_ = "_18wqpwo13", U_ = "_18wqpwo14", B_ = "_18wqpwo15", td = "_18wqpwo16", q_ = "_18wqpwo17", L_ = "_18wqpwo18", H_ = "_18wqpwo19 _18wqpwo15", $_ = "_18wqpwo1a", G_ = "_18wqpwo1b _18wqpwo5", Y_ = "_18wqpwo1c", V_ = "_18wqpwo1d", nr = "_18wqpwo1e", X_ = "_18wqpwo1f", Lv = "_18wqpwo1g", jl = "_18wqpwo1h";
const Hv = [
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
], Q_ = /* @__PURE__ */ new Set([
  "stepBackward",
  "stepForward",
  "jumpBackward",
  "jumpForward",
  "first",
  "last"
]);
function K_(a, s) {
  if (s === null || a.defaultPrevented || a.isComposing || a.altKey || a.altGraph || a.ctrlKey && a.metaKey)
    return null;
  const u = a.key.toLowerCase();
  let c;
  return a.ctrlKey || a.metaKey ? a.shiftKey ? u === "z" && (c = "redo") : (u === "s" && (c = "save"), u === "z" && (c = "undo"), u === "y" && a.ctrlKey && (c = "redo"), u === "d" && (c = "duplicate")) : a.shiftKey ? (u === "arrowleft" && (c = "jumpBackward"), u === "arrowright" && (c = "jumpForward")) : ((u === " " || a.code === "Space") && s === "surface" && (c = "togglePlayback"), u === "arrowleft" && (c = "stepBackward"), u === "arrowright" && (c = "stepForward"), u === "home" && (c = "first"), u === "end" && (c = "last"), u === "s" && (c = "split"), u === "delete" && (c = "remove")), c ? { command: c, execute: !a.repeat || Q_.has(c) } : null;
}
function F_(a) {
  const { document: s, frame: u, selectedId: c, canUndo: d, canRedo: f, canSave: p, blocked: h } = a, g = ma(s), v = !h && g > 0, b = v && u > 0, S = v && u < g - 1, _ = s.audio_clips?.find((A) => A.id === c), T = !h && (!!_ || v && s.clips.some((A) => A.id === c)), R = ur(s, u);
  return {
    save: !h && p,
    undo: !h && d,
    redo: !h && f,
    togglePlayback: v,
    stepBackward: b,
    stepForward: S,
    jumpBackward: b,
    jumpForward: S,
    first: b,
    last: S,
    split: v && (_ ? (s.audio_clips?.length ?? 0) < 32 && u > _.start_frame && u < _.start_frame + _.frame_count : R?.clip.id === c && R.local > 0),
    duplicate: T && (!_ || (s.audio_clips?.length ?? 0) < 32),
    remove: T
  };
}
function Qd({ name: a }) {
  return /* @__PURE__ */ i.jsx("span", { className: j_, "aria-hidden": "true", children: a });
}
function pe({
  children: a,
  icon: s,
  onClick: u,
  disabled: c = !1,
  primary: d = !1,
  title: f,
  shortcut: p
}) {
  const h = Hv.find((v) => v.command === p), g = h ? `${f ?? h.label} (${h.keys})` : f;
  return /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      className: d ? g_ : yr,
      onClick: u,
      disabled: c,
      title: g,
      "aria-label": f,
      "aria-keyshortcuts": h?.ariaKeys,
      children: [
        s && /* @__PURE__ */ i.jsx(Qd, { name: s }),
        a
      ]
    }
  );
}
function mt({ label: a, children: s }) {
  const u = y.useId(), c = y.Children.only(s);
  return /* @__PURE__ */ i.jsxs("div", { className: R_, children: [
    /* @__PURE__ */ i.jsx("label", { htmlFor: u, children: a }),
    y.isValidElement(c) ? y.cloneElement(c, { id: u }) : s
  ] });
}
function da({
  label: a,
  value: s,
  onCommit: u,
  min: c,
  max: d,
  step: f = 1
}) {
  const [p, h] = y.useState(String(s));
  y.useEffect(() => {
    h(String(s));
  }, [s]);
  function g() {
    p !== String(s) && u(p);
  }
  return /* @__PURE__ */ i.jsx(mt, { label: a, children: /* @__PURE__ */ i.jsx(
    "input",
    {
      className: `${ft} ${yt}`,
      value: p,
      type: typeof s == "number" ? "number" : "text",
      min: c,
      max: d,
      step: f,
      onChange: (v) => h(v.target.value),
      onBlur: g,
      onKeyDown: (v) => {
        v.key === "Enter" && v.currentTarget.blur(), v.key === "Escape" && h(String(s));
      }
    }
  ) });
}
function Mg(a, s, u) {
  const c = URL.createObjectURL(new Blob([a], { type: u })), d = document.createElement("a");
  d.href = c, d.download = s, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
const gl = (a) => `${a.n}/${a.d}`, Z_ = (a, s) => Pt(a.source_start, ut(ve(a.frame_count), s));
function I_({
  document: a,
  clip: s,
  asset: u,
  frame: c,
  edit: d,
  seek: f,
  fail: p
}) {
  const [h, g] = y.useState(gl(ut(ve(s.start_frame), a.canvas.fps))), [v, b] = y.useState(gl(s.source_start)), [S, _] = y.useState(gl(Z_(s, a.canvas.fps))), [T, R] = y.useState(String(s.frame_count)), [A, V] = y.useState(!1), { start_frame: H, frame_count: G } = s, { n: Z, d: O } = s.source_start, { n: D, d: Q } = a.canvas.fps;
  y.useEffect(() => {
    const $ = ve(D, Q), ae = ve(Z, O);
    g(gl(ut(ve(H), $))), b(gl(ae)), _(gl(Pt(ae, ut(ve(G), $)))), R(String(G)), V(!1);
  }, [H, G, Z, O, D, Q]);
  function I() {
    try {
      if (!u) throw new Error("The sound source is unavailable. Restore it before trimming.");
      const $ = oa(v), ae = A ? On(Ut($n(oa(S), $), a.canvas.fps)) : Number(T), le = On(Ut(oa(h), a.canvas.fps));
      d((te) => r_(te, s.id, le, $, ae, u));
    } catch ($) {
      p($);
    }
  }
  return /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
    /* @__PURE__ */ i.jsxs("div", { children: [
      /* @__PURE__ */ i.jsx("h3", { className: Vt, children: u?.name ?? "Sound source unavailable" }),
      /* @__PURE__ */ i.jsx("p", { className: Re, children: "Times accept exact n/d fractions or decimal seconds." })
    ] }),
    /* @__PURE__ */ i.jsx(mt, { label: "Timeline start (seconds)", children: /* @__PURE__ */ i.jsx(
      "input",
      {
        className: `${ft} ${yt}`,
        value: h,
        onChange: ($) => g($.target.value)
      }
    ) }),
    /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "my_location",
          onClick: () => g(gl(ut(ve(c), a.canvas.fps))),
          children: "Use playhead"
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "skip_previous",
          disabled: !a.clips.length,
          onClick: () => f(Math.min(ma(a) - 1, s.start_frame)),
          children: "Go to sound"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: yi, children: [
      /* @__PURE__ */ i.jsx(mt, { label: "Source in (seconds)", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          className: `${ft} ${yt}`,
          value: v,
          onChange: ($) => b($.target.value)
        }
      ) }),
      /* @__PURE__ */ i.jsx(mt, { label: "Output frames", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          className: `${ft} ${yt}`,
          type: "number",
          min: 1,
          step: 1,
          value: T,
          onChange: ($) => {
            R($.target.value), V(!1);
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ i.jsx(mt, { label: "Source out (exclusive seconds)", children: /* @__PURE__ */ i.jsx(
      "input",
      {
        className: `${ft} ${yt}`,
        value: S,
        onChange: ($) => {
          _($.target.value), V(!0);
        }
      }
    ) }),
    /* @__PURE__ */ i.jsx(pe, { icon: "crop", primary: !0, disabled: !u || u.status !== "ready", onClick: I, children: "Apply trim" }),
    /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          className: jl,
          type: "checkbox",
          checked: s.muted,
          onChange: ($) => {
            const ae = $.target.checked;
            try {
              d((le) => kv(le, s.id, (te) => ({ ...te, muted: ae })));
            } catch (le) {
              p(le);
            }
          }
        }
      ),
      " ",
      "Mute sound"
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: Re, children: "Sounds stay at their timeline position when videos move and play at normal speed. Video sets the output duration; sound outside it is silent." })
  ] });
}
function Ag(a) {
  const s = /^(?:(\d+):)?(\d{2}):(\d{2})[,.](\d{3})$/.exec(a.trim());
  if (!s) throw new Error(`Invalid subtitle timestamp: ${a}`);
  const u = Number(s[1] ?? 0), c = Number(s[2]), d = Number(s[3]);
  if (c > 59 || d > 59) throw new Error(`Invalid subtitle timestamp: ${a}`);
  return ve((u * 3600 + c * 60 + d) * 1e3 + Number(s[4]), 1e3);
}
function J_(a, s, u, c = "source") {
  const f = a.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).trim().replace(/^WEBVTT[^\n]*(?:\n[^\n]+)*?\n\n/, "").split(/\n\s*\n/), p = [];
  for (const h of f) {
    if (!h.trim() || /^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/.test(h)) continue;
    const g = h.split(`
`), v = g.findIndex((O) => O.includes("-->")), b = g[v];
    if (!b) throw new Error("Every subtitle needs a timestamp range.");
    const [S = "", _ = ""] = b.split("-->"), T = _.trim().split(/\s+/)[0] ?? "", R = (O) => c === "source" ? O : Pt(s.source_start, Ut(O, s.speed)), A = R(Ag(S)), V = R(Ag(T));
    if (me(V, A) <= 0) throw new Error("Subtitle end must follow its start.");
    const H = g.slice(v + 1).join(`
`);
    if (!H.trim()) throw new Error("A subtitle cannot have empty text.");
    const G = fs(V, Nn(s, u)), Z = Sl(A, s.source_start);
    me(G, Z) > 0 && p.push({ id: crypto.randomUUID(), start: Z, end: G, text: H });
  }
  if (!p.length)
    throw new Error(
      `No captions overlap this clip using ${c === "source" ? "original source" : "clip-local output"} times. Choose the other timing mode if needed.`
    );
  if (p.length > 1e4) throw new Error("Subtitle import is limited to 10,000 cues.");
  return Dv(p);
}
function Dg(a, s) {
  const u = Math.max(0, On(Ut(a, oa(1e3))));
  return `${String(Math.floor(u / 36e5)).padStart(2, "0")}:${String(Math.floor(u / 6e4) % 60).padStart(2, "0")}:${String(Math.floor(u / 1e3) % 60).padStart(2, "0")}${s ? "." : ","}${String(u % 1e3).padStart(3, "0")}`;
}
function _d(a, s) {
  const u = [];
  let c = ve(0);
  for (const d of a.clips) {
    for (const f of d.captions) {
      const p = Sl(f.start, d.source_start), h = fs(f.end, Nn(d, a.canvas.fps));
      me(h, p) > 0 && u.push({
        start: Pt(c, ut($n(p, d.source_start), d.speed)),
        end: Pt(c, ut($n(h, d.source_start), d.speed)),
        text: f.text
      });
    }
    c = Pt(c, ut(ve(d.frame_count), a.canvas.fps));
  }
  return u.sort((d, f) => me(d.start, f.start)), `${s === "vtt" ? `WEBVTT

` : ""}${u.map((d, f) => `${f + 1}
${Dg(d.start, s === "vtt")} --> ${Dg(d.end, s === "vtt")}
${d.text}
`).join(`
`)}`;
}
function W_({
  document: a,
  clip: s,
  asset: u,
  localFrame: c,
  edit: d,
  seek: f,
  status: p,
  install: h,
  transcribe: g,
  busy: v,
  fail: b
}) {
  const [S, _] = y.useState(""), [T, R] = y.useState(!1), [A, V] = y.useState("source"), [H, G] = y.useState(null), Z = Ov(s, a.canvas.fps);
  function O(w, ee) {
    const re = { ...s.captions.find((C) => C.id === w.id) ?? w, ...ee };
    if (me(re.start, ve(0)) < 0 || me(re.start, re.end) >= 0 || u && me(re.end, u.duration) > 0) {
      b(new Error("Caption timing must be ordered and inside the source duration."));
      return;
    }
    d(
      (C) => xl(
        C,
        s.id,
        (W) => W.map((se) => se.id === w.id ? re : se)
      )
    );
  }
  function D(w) {
    return Pt(s.source_start, Ut(oa(w), s.speed));
  }
  const Q = (w) => Number(Ht(ut($n(w, s.source_start), s.speed)).toFixed(3));
  async function I(w) {
    try {
      if (w.size > 2 * 1024 * 1024) throw new Error("Subtitle import is limited to 2 MiB.");
      const ee = J_(await w.text(), s, a.canvas.fps, A);
      G({ clip: s, fps: a.canvas.fps, cues: ee, name: w.name, timing: A });
    } catch (ee) {
      b(ee);
    }
  }
  function $() {
    if (H)
      try {
        const w = H.clip;
        if (w.id !== s.id || w.asset_id !== s.asset_id || me(w.source_start, s.source_start) !== 0 || w.frame_count !== s.frame_count || me(H.fps, a.canvas.fps) !== 0 || me(w.speed, s.speed) !== 0)
          throw new Error(
            "The selected clip changed after subtitle preview. Import again to review the new timing."
          );
        const ee = xl(
          a,
          s.id,
          (J) => T ? H.cues : [...J, ...H.cues]
        );
        d(() => ee), G(null);
      } catch (w) {
        b(w);
      }
  }
  function ae() {
    const w = Qa(
      s,
      Math.max(0, Math.min(s.frame_count - 1, c)),
      a.canvas.fps
    ), ee = fs(Nn(s, a.canvas.fps), Pt(w, Ut(ve(2), s.speed)));
    d(
      (J) => xl(J, s.id, (re) => [
        ...re,
        { id: En(), start: w, end: ee, text: "New caption" }
      ])
    );
  }
  function le(w) {
    const ee = Qa(s, c, a.canvas.fps);
    if (me(ee, w.start) <= 0 || me(ee, w.end) >= 0) {
      b(new Error("Move the playhead inside this caption before splitting."));
      return;
    }
    d(
      (J) => xl(
        J,
        s.id,
        (re) => re.flatMap(
          (C) => C.id !== w.id ? [C] : [
            { ...C, end: ee },
            { ...C, id: En(), start: ee }
          ]
        )
      )
    );
  }
  function te(w, ee) {
    if (!ee) return;
    const J = s.captions.find((re) => re.id === ee.id) ?? ee;
    d(
      (re) => xl(
        re,
        s.id,
        (C) => C.flatMap(
          (W) => W.id === ee.id ? [] : W.id === w.id ? [
            {
              ...W,
              end: Sl(W.end, J.end),
              text: `${W.text}
${J.text}`
            }
          ] : [W]
        )
      )
    );
  }
  return /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
    /* @__PURE__ */ i.jsxs("section", { className: Et, "aria-label": "Automatic captions", children: [
      /* @__PURE__ */ i.jsx("h3", { className: Vt, children: "Automatic captions" }),
      /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
        p?.state.replaceAll("_", " ") ?? "Checking setup",
        " · ",
        p?.model ?? "—"
      ] }),
      p?.error && /* @__PURE__ */ i.jsx("p", { className: Re, role: "alert", children: p.error }),
      p?.state !== "ready" && /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "download",
          disabled: !p || p.state === "installing" || v,
          onClick: h,
          children: "Set up CPU captions"
        }
      ),
      p?.state !== "ready" && /* @__PURE__ */ i.jsx("p", { className: Re, children: "Setup downloads a separate CPU speech model. Manual captions and subtitle import are available now." }),
      /* @__PURE__ */ i.jsx(mt, { label: "Speech language", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          className: ft,
          placeholder: "Detect automatically, or en / bg / …",
          value: S,
          maxLength: 16,
          onChange: (w) => _(w.target.value)
        }
      ) }),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "closed_caption",
          disabled: v || p?.state !== "ready" || !u?.has_audio,
          onClick: () => g(S),
          children: "Transcribe selected clip"
        }
      ),
      !u?.has_audio && /* @__PURE__ */ i.jsx("p", { className: Re, children: "This source has no audio stream." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: `${Et} ${nr}`, children: [
      /* @__PURE__ */ i.jsx("h3", { className: Vt, children: "Subtitle files" }),
      /* @__PURE__ */ i.jsx(mt, { label: "Subtitle timing", children: /* @__PURE__ */ i.jsxs(
        "select",
        {
          className: ft,
          value: A,
          onChange: (w) => {
            V(w.target.value), G(null);
          },
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "source", children: "Original source times" }),
            /* @__PURE__ */ i.jsx("option", { value: "clip_local", children: "Clip-local output times" })
          ]
        }
      ) }),
      /* @__PURE__ */ i.jsx(mt, { label: "Import SRT or VTT", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          className: ft,
          type: "file",
          accept: ".srt,.vtt,text/vtt,application/x-subrip",
          onChange: (w) => {
            const ee = w.target.files?.[0];
            ee && I(ee), w.target.value = "";
          }
        }
      ) }),
      /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
        /* @__PURE__ */ i.jsx(
          "input",
          {
            className: jl,
            type: "checkbox",
            checked: T,
            onChange: (w) => R(w.target.checked)
          }
        ),
        " ",
        "Replace this clip's captions on import"
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: Re, children: "Source mode uses the original footage's timestamps. Clip-local mode starts at this clip's in point and accounts for playback speed. Review mapped cues before applying." }),
      H && /* @__PURE__ */ i.jsxs("div", { className: bl, children: [
        /* @__PURE__ */ i.jsxs("h3", { className: Vt, children: [
          "Review ",
          H.name
        ] }),
        /* @__PURE__ */ i.jsxs("p", { className: Re, children: [
          H.cues.length,
          " cues ·",
          " ",
          H.timing === "source" ? "Original source times" : "Clip-local output times",
          ". Values below are mapped source seconds."
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: Et, children: H.cues.map((w) => /* @__PURE__ */ i.jsxs("p", { className: Re, children: [
          /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
            yl(w.start),
            "–",
            yl(w.end)
          ] }),
          " ",
          w.text
        ] }, w.id)) }),
        /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
          /* @__PURE__ */ i.jsx(pe, { primary: !0, onClick: $, children: "Apply subtitle import" }),
          /* @__PURE__ */ i.jsx(pe, { onClick: () => G(null), children: "Cancel import" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
        /* @__PURE__ */ i.jsx(
          pe,
          {
            onClick: () => Mg(
              _d(a, "srt"),
              "captions.srt",
              "application/x-subrip;charset=utf-8"
            ),
            children: "Export SRT"
          }
        ),
        /* @__PURE__ */ i.jsx(
          pe,
          {
            onClick: () => Mg(_d(a, "vtt"), "captions.vtt", "text/vtt;charset=utf-8"),
            children: "Export VTT"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: `${Et} ${nr}`, children: [
      /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
        /* @__PURE__ */ i.jsxs("h3", { className: Vt, children: [
          "Captions · ",
          Z.length
        ] }),
        /* @__PURE__ */ i.jsx(pe, { icon: "add", primary: !0, onClick: ae, children: "Add at playhead" })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: Re, children: "Start and end below are clip-local output seconds. Enter inserts a line break. Captions must not overlap." }),
      Z.map((w, ee) => /* @__PURE__ */ i.jsxs("div", { className: V_, children: [
        /* @__PURE__ */ i.jsxs("div", { className: yi, children: [
          /* @__PURE__ */ i.jsx(
            da,
            {
              label: "Caption start",
              value: Q(w.start),
              onCommit: (J) => {
                try {
                  O(w, { start: D(J) });
                } catch (re) {
                  b(re);
                }
              }
            }
          ),
          /* @__PURE__ */ i.jsx(
            da,
            {
              label: "Caption end",
              value: Q(w.end),
              onCommit: (J) => {
                try {
                  O(w, { end: D(J) });
                } catch (re) {
                  b(re);
                }
              }
            }
          )
        ] }),
        /* @__PURE__ */ i.jsx(mt, { label: `Caption ${ee + 1} text`, children: /* @__PURE__ */ i.jsx(
          "textarea",
          {
            className: ft,
            rows: 2,
            defaultValue: w.text,
            onBlur: (J) => {
              J.target.value !== w.text && O(w, { text: J.target.value });
            }
          },
          w.text
        ) }),
        /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "my_location",
              title: "Seek to caption",
              onClick: () => f(Math.max(0, yd(s, w.start, a.canvas.fps)))
            }
          ),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "content_cut",
              title: "Split caption at playhead",
              onClick: () => le(w)
            }
          ),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "merge",
              title: "Merge with next caption",
              disabled: ee === Z.length - 1,
              onClick: () => te(w, Z[ee + 1])
            }
          ),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "delete",
              title: "Delete caption",
              onClick: () => d(
                (J) => xl(
                  J,
                  s.id,
                  (re) => re.filter((C) => C.id !== w.id)
                )
              )
            }
          )
        ] })
      ] }, w.id))
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: `${Et} ${nr}`, children: [
      /* @__PURE__ */ i.jsx("h3", { className: Vt, children: "Caption style" }),
      /* @__PURE__ */ i.jsxs("div", { className: yi, children: [
        /* @__PURE__ */ i.jsx(
          da,
          {
            label: "Size (canvas pixels)",
            value: a.caption_style.size,
            min: 12,
            max: 200,
            onCommit: (w) => {
              const ee = Number(w);
              if (!Number.isFinite(ee) || ee < 12 || ee > 200) {
                b(new Error("Caption size must be 12–200 pixels."));
                return;
              }
              d((J) => ({ ...J, caption_style: { ...J.caption_style, size: ee } }));
            }
          }
        ),
        /* @__PURE__ */ i.jsx(mt, { label: "Color", children: /* @__PURE__ */ i.jsx(
          "input",
          {
            className: ft,
            type: "color",
            value: a.caption_style.color,
            onChange: (w) => d((ee) => ({
              ...ee,
              caption_style: { ...ee.caption_style, color: w.target.value }
            }))
          }
        ) })
      ] }),
      /* @__PURE__ */ i.jsx(mt, { label: "Position", children: /* @__PURE__ */ i.jsxs(
        "select",
        {
          className: ft,
          value: a.caption_style.position,
          onChange: (w) => d((ee) => ({
            ...ee,
            caption_style: {
              ...ee.caption_style,
              position: w.target.value
            }
          })),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "bottom", children: "Bottom" }),
            /* @__PURE__ */ i.jsx("option", { value: "center", children: "Center" }),
            /* @__PURE__ */ i.jsx("option", { value: "top", children: "Top" })
          ]
        }
      ) }),
      ["outline", "background"].map((w) => /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
        /* @__PURE__ */ i.jsx(
          "input",
          {
            className: jl,
            type: "checkbox",
            checked: a.caption_style[w],
            onChange: (ee) => d((J) => ({
              ...J,
              caption_style: { ...J.caption_style, [w]: ee.target.checked }
            }))
          }
        ),
        " ",
        w === "outline" ? "Outline" : "Black background"
      ] }, w))
    ] })
  ] });
}
function P_({
  document: a,
  clip: s,
  asset: u,
  edit: c,
  fail: d
}) {
  const [f, p] = y.useState(`${s.source_start.n}/${s.source_start.d}`), [h, g] = y.useState(String(s.frame_count)), [v, b] = y.useState(
    `${Nn(s, a.canvas.fps).n}/${Nn(s, a.canvas.fps).d}`
  ), [S, _] = y.useState(!1), { n: T, d: R } = s.source_start, { n: A, d: V } = s.speed, { n: H, d: G } = a.canvas.fps, Z = s.frame_count;
  y.useEffect(() => {
    p(`${T}/${R}`), g(String(Z));
    const D = Pt(
      ve(T, R),
      Ut(ut(ve(Z), ve(H, G)), ve(A, V))
    );
    b(`${D.n}/${D.d}`), _(!1);
  }, [T, R, A, V, H, G, Z]);
  function O() {
    try {
      const D = oa(f), Q = S ? On(Ut(ut($n(oa(v), D), s.speed), a.canvas.fps)) : Number(h), I = W1(a, s.id, D, Q), $ = I.clips.find((ae) => ae.id === s.id);
      if ($ && u && me(Nn($, a.canvas.fps), u.duration) > 0)
        throw new Error("Trim extends beyond the registered source duration.");
      c(() => I);
    } catch (D) {
      d(D);
    }
  }
  return /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
    /* @__PURE__ */ i.jsxs("div", { children: [
      /* @__PURE__ */ i.jsx("h3", { className: Vt, children: u?.name ?? "Source unavailable" }),
      /* @__PURE__ */ i.jsx("p", { className: Re, children: "Source times accept exact n/d fractions or decimal seconds." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: yi, children: [
      /* @__PURE__ */ i.jsx(mt, { label: "Source in (seconds)", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          className: `${ft} ${yt}`,
          value: f,
          onChange: (D) => p(D.target.value)
        }
      ) }),
      /* @__PURE__ */ i.jsx(mt, { label: "Output frames", children: /* @__PURE__ */ i.jsx(
        "input",
        {
          className: `${ft} ${yt}`,
          type: "number",
          min: 1,
          step: 1,
          value: h,
          onChange: (D) => {
            g(D.target.value), _(!1);
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ i.jsx(mt, { label: "Source out (exclusive seconds)", children: /* @__PURE__ */ i.jsx(
      "input",
      {
        className: `${ft} ${yt}`,
        value: v,
        onChange: (D) => {
          b(D.target.value), _(!0);
        }
      }
    ) }),
    /* @__PURE__ */ i.jsx(pe, { icon: "crop", primary: !0, onClick: O, children: "Apply trim" }),
    /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          className: jl,
          type: "checkbox",
          checked: s.muted ?? !1,
          disabled: !u?.has_audio,
          onChange: (D) => {
            const Q = D.target.checked;
            c((I) => ha(I, s.id, ($) => ({ ...$, muted: Q })));
          }
        }
      ),
      " ",
      "Mute original audio"
    ] }),
    /* @__PURE__ */ i.jsx(
      da,
      {
        label: "Speed (0.25–4×)",
        value: Ht(s.speed),
        min: 0.25,
        max: 4,
        step: 0.05,
        onCommit: (D) => {
          try {
            c((Q) => P1(Q, s.id, oa(D)));
          } catch (Q) {
            d(Q);
          }
        }
      }
    ),
    /* @__PURE__ */ i.jsx(mt, { label: "Canvas fit", children: /* @__PURE__ */ i.jsxs(
      "select",
      {
        className: ft,
        value: s.fit,
        onChange: (D) => c(
          (Q) => ha(Q, s.id, (I) => ({
            ...I,
            fit: D.target.value
          }))
        ),
        children: [
          /* @__PURE__ */ i.jsx("option", { value: "fit", children: "Fit with black canvas" }),
          /* @__PURE__ */ i.jsx("option", { value: "fill", children: "Fill and crop" })
        ]
      }
    ) }),
    /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "arrow_back",
          disabled: a.clips[0]?.id === s.id,
          onClick: () => c((D) => bd(D, s.id, -1)),
          children: "Move earlier"
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "arrow_forward",
          disabled: a.clips.at(-1)?.id === s.id,
          onClick: () => c((D) => bd(D, s.id, 1)),
          children: "Move later"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: Re, children: "Original audio follows trim and speed. Server exports preserve pitch. Keys and captions retain original source timing." })
  ] });
}
function eS({
  property: a,
  clip: s,
  time: u,
  edit: c,
  interpolation: d
}) {
  const f = Mv(s, a, u), [p, h] = y.useState(f);
  y.useEffect(() => {
    h(f);
  }, [f]);
  const [g, v, b] = Z1[a], S = s.curves[a]?.find((R) => me(R.time, u) === 0), _ = {
    x: "Horizontal framing",
    y: "Vertical framing",
    zoom: "Zoom",
    exposure: "Exposure (stops)",
    contrast: "Contrast",
    saturation: "Saturation",
    opacity: "Opacity"
  }[a];
  function T(R) {
    if (!Number.isFinite(R)) return;
    const A = Math.min(v, Math.max(g, R));
    c(
      (V) => Av(V, s.id, a, {
        id: S?.id ?? En(),
        time: u,
        value: A,
        interpolation: d
      })
    );
  }
  return /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
    /* @__PURE__ */ i.jsxs("div", { className: Y_, children: [
      /* @__PURE__ */ i.jsx(
        da,
        {
          label: _,
          value: Math.round(p * 1e3) / 1e3,
          min: g,
          max: v,
          step: b,
          onCommit: (R) => T(Number(R))
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: S ? "key" : "add",
          title: `${S ? "Update" : "Add"} ${a} key`,
          onClick: () => T(p)
        }
      )
    ] }),
    /* @__PURE__ */ i.jsx(
      "input",
      {
        className: Xd,
        type: "range",
        "aria-label": _,
        min: g,
        max: v,
        step: b,
        value: p,
        onChange: (R) => h(Number(R.target.value)),
        onPointerUp: (R) => T(Number(R.currentTarget.value)),
        onKeyUp: (R) => {
          [
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "Home",
            "End",
            "PageUp",
            "PageDown"
          ].includes(R.key) && T(Number(R.currentTarget.value));
        }
      }
    ),
    /* @__PURE__ */ i.jsxs("span", { className: Re, children: [
      s.curves[a]?.length ?? 0,
      " keys · default ",
      oi[a]
    ] })
  ] });
}
function tS({
  document: a,
  clip: s,
  localFrame: u,
  edit: c,
  seek: d
}) {
  const [f, p] = y.useState("zoom"), [h, g] = y.useState("ease"), [v, b] = y.useState(null), S = Qa(
    s,
    Math.max(0, Math.min(s.frame_count - 1, u)),
    a.canvas.fps
  ), _ = s.curves[f] ?? [], T = v?.clip === s.id && v.property === f && v.frame === u ? v.keyId : null, R = n_(_, T, S), A = R?.time ?? S;
  y.useEffect(() => {
    R && g(R.interpolation);
  }, [R]);
  const V = _.filter(
    (D) => me(D.time, s.source_start) >= 0 && me(D.time, Nn(s, a.canvas.fps)) < 0
  ), H = Rg(V, R?.id ?? null, S, -1), G = Rg(V, R?.id ?? null, S, 1);
  function Z(D) {
    const Q = Math.max(
      0,
      Math.min(s.frame_count - 1, yd(s, D.time, a.canvas.fps))
    );
    b({ clip: s.id, property: f, keyId: D.id, frame: Q }), d(Q);
  }
  function O() {
    s.frame_count < 3 || c(
      (D) => ha(D, s.id, (Q) => ({
        ...Q,
        curves: {
          ...Q.curves,
          opacity: t_(Q, a.canvas.fps)
        }
      }))
    );
  }
  return /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
    /* @__PURE__ */ i.jsx("p", { className: Re, children: "Keys evaluate in source time. Trim and split keep the original eased curve, including keys outside the current window." }),
    /* @__PURE__ */ i.jsx(mt, { label: "Property", children: /* @__PURE__ */ i.jsx(
      "select",
      {
        className: ft,
        value: f,
        onChange: (D) => p(D.target.value),
        children: Object.keys(oi).map((D) => /* @__PURE__ */ i.jsx("option", { value: D, children: D === "x" ? "Horizontal framing" : D === "y" ? "Vertical framing" : D[0]?.toUpperCase() + D.slice(1) }, D))
      }
    ) }),
    /* @__PURE__ */ i.jsx(mt, { label: "Interpolation to next key", children: /* @__PURE__ */ i.jsxs(
      "select",
      {
        className: ft,
        value: h,
        onChange: (D) => {
          const Q = D.target.value;
          g(Q), R && c((I) => Av(I, s.id, f, { ...R, interpolation: Q }));
        },
        children: [
          /* @__PURE__ */ i.jsx("option", { value: "hold", children: "Hold" }),
          /* @__PURE__ */ i.jsx("option", { value: "linear", children: "Linear" }),
          /* @__PURE__ */ i.jsx("option", { value: "ease", children: "Ease in/out" })
        ]
      }
    ) }),
    /* @__PURE__ */ i.jsx(
      eS,
      {
        property: f,
        clip: s,
        time: A,
        edit: c,
        interpolation: h
      },
      f
    ),
    /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "skip_previous",
          title: "Previous key",
          disabled: !H,
          onClick: () => {
            H && Z(H);
          }
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "skip_next",
          title: "Next key",
          disabled: !G,
          onClick: () => {
            G && Z(G);
          }
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "key_off",
          disabled: !R,
          onClick: () => {
            R && (c((D) => a_(D, s.id, f, R.id)), b(null));
          },
          children: "Delete key"
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          disabled: !_.length,
          onClick: () => c(
            (D) => ha(D, s.id, (Q) => {
              const I = { ...Q.curves };
              return delete I[f], { ...Q, curves: I };
            })
          ),
          children: "Reset property"
        }
      )
    ] }),
    V.length > 0 && /* @__PURE__ */ i.jsx("div", { className: xt, children: V.map((D) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        className: D.id === R?.id ? Uv : yr,
        onClick: () => Z(D),
        title: `Source ${D.time.n}/${D.time.d} seconds`,
        children: [
          "F",
          yd(s, D.time, a.canvas.fps),
          " · ",
          D.value.toFixed(2)
        ]
      },
      D.id
    )) }),
    R && me(A, S) !== 0 && /* @__PURE__ */ i.jsxs("p", { className: Re, children: [
      "Selected key is between output frames. Editing and deletion use its exact source time",
      " ",
      R.time.n,
      "/",
      R.time.d,
      " s."
    ] }),
    /* @__PURE__ */ i.jsx(pe, { icon: "gradient", disabled: s.frame_count < 3, onClick: O, children: "Fade in and out" })
  ] });
}
function nS({
  jobs: a,
  api: s,
  project: u,
  document: c,
  assets: d,
  edit: f,
  refresh: p,
  fail: h
}) {
  const [g, v] = y.useState(null), [b, S] = y.useState(""), [_, T] = y.useState(!1), [R, A] = y.useState(null), V = g?.transcript, H = V ? c.clips.filter(
    (O) => O.asset_id === V.target.asset_id && me(O.source_start, V.target.source_end) < 0 && me(Nn(O, c.canvas.fps), V.target.source_start) > 0
  ) : [], G = V && (u?.id !== g?.project_id || u?.revision !== V.target.project_revision);
  function Z() {
    if (V)
      try {
        if (u?.id !== g?.project_id)
          throw new Error("Open the transcript's original project before applying its captions.");
        const O = d.find((Q) => Q.id === V.target.asset_id);
        if (!O) throw new Error("The original source is unavailable in this deployment.");
        const D = l_(c, V, O, b, _);
        f(() => D), v(null);
      } catch (O) {
        h(O);
      }
  }
  return /* @__PURE__ */ i.jsxs("section", { className: `${Bv} ${Et}`, "aria-label": "Media jobs", children: [
    /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
      /* @__PURE__ */ i.jsx("h2", { className: Vt, children: "Media jobs" }),
      /* @__PURE__ */ i.jsx("span", { className: Re, children: "Server jobs continue while you edit or change tabs." })
    ] }),
    !a.length && /* @__PURE__ */ i.jsx("p", { className: Re, children: "Imports, transcription, preview renders and exports appear here." }),
    a.slice(0, 12).map((O) => /* @__PURE__ */ i.jsxs("div", { className: X_, children: [
      /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
        /* @__PURE__ */ i.jsx("span", { className: Vt, children: O.kind }),
        /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
          O.status,
          " · ",
          O.phase
        ] }),
        ["queued", "running"].includes(O.status) && /* @__PURE__ */ i.jsx(
          pe,
          {
            icon: "cancel",
            onClick: () => {
              s.cancel(O.id).then(p).catch(h);
            },
            children: "Cancel"
          }
        ),
        O.status === "completed" && O.transcript && /* @__PURE__ */ i.jsx(
          pe,
          {
            icon: "subtitles",
            onClick: () => {
              v(O), S(""), T(!1);
            },
            children: "Review transcript"
          }
        )
      ] }),
      ["queued", "running", "cancelling"].includes(O.status) && /* @__PURE__ */ i.jsx(
        "progress",
        {
          className: Lv,
          "aria-label": `${O.kind} progress`,
          value: O.progress,
          max: 1
        }
      ),
      O.error && /* @__PURE__ */ i.jsx("p", { className: Re, role: "alert", children: O.error }),
      O.status === "completed" && /* @__PURE__ */ i.jsx("div", { className: xt, children: O.outputs.map((D) => {
        let Q;
        try {
          Q = s.url(
            `/jobs/${encodeURIComponent(O.id)}/outputs/${encodeURIComponent(D.id)}`
          );
        } catch {
          return null;
        }
        return /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
          D.mime.startsWith("video/") && /* @__PURE__ */ i.jsxs(
            pe,
            {
              icon: "play_circle",
              onClick: () => {
                const I = O.outputs.find(
                  ($) => $.mime === "text/vtt" || $.name.endsWith(".vtt")
                );
                A({
                  video: Q,
                  ...I ? {
                    captions: s.url(
                      `/jobs/${encodeURIComponent(O.id)}/outputs/${encodeURIComponent(I.id)}`
                    )
                  } : {}
                });
              },
              children: [
                "Watch ",
                O.kind
              ]
            }
          ),
          /* @__PURE__ */ i.jsx("a", { className: yr, href: Q, download: D.name, children: D.name })
        ] }, D.id);
      }) }),
      /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
        O.revision === null ? "Ingest" : `Saved revision ${O.revision}`,
        " ·",
        " ",
        O.id.slice(0, 12)
      ] })
    ] }, O.id)),
    R && /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
      /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
        /* @__PURE__ */ i.jsx("h3", { className: Vt, children: "Rendered result" }),
        /* @__PURE__ */ i.jsx(
          pe,
          {
            icon: "close",
            title: "Close rendered result",
            onClick: () => A(null)
          }
        )
      ] }),
      /* @__PURE__ */ i.jsx(
        "video",
        {
          controls: !0,
          playsInline: !0,
          src: R.video,
          style: { width: "100%", maxHeight: 420, background: "#000", borderRadius: 10 },
          children: /* @__PURE__ */ i.jsx(
            "track",
            {
              kind: "captions",
              src: R.captions,
              srcLang: "und",
              label: "Exported captions"
            }
          )
        }
      )
    ] }),
    V && /* @__PURE__ */ i.jsxs("div", { className: bl, children: [
      /* @__PURE__ */ i.jsx("h3", { className: Vt, children: "Review before applying" }),
      /* @__PURE__ */ i.jsxs("p", { className: Re, children: [
        V.model,
        " · ",
        V.language,
        " · revision",
        " ",
        V.target.project_revision,
        ". Raw transcript stays on the server; applying makes an editable copy."
      ] }),
      G && /* @__PURE__ */ i.jsx("p", { className: Re, children: "The project or saved revision changed. Review the surviving source interval and choose an explicit destination." }),
      /* @__PURE__ */ i.jsx(mt, { label: "Destination clip", children: /* @__PURE__ */ i.jsxs(
        "select",
        {
          className: ft,
          value: b,
          onChange: (O) => S(O.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "Choose original or surviving clip" }),
            H.map((O) => /* @__PURE__ */ i.jsxs("option", { value: O.id, children: [
              O.id.slice(0, 8),
              " · ",
              yl(O.source_start),
              "–",
              yl(Nn(O, c.canvas.fps)),
              " s"
            ] }, O.id))
          ]
        }
      ) }),
      /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
        /* @__PURE__ */ i.jsx(
          "input",
          {
            type: "checkbox",
            className: jl,
            checked: _,
            onChange: (O) => T(O.target.checked)
          }
        ),
        " ",
        "Replace existing captions in the transcribed interval"
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: Et, children: V.segments.map((O, D) => /* @__PURE__ */ i.jsxs("p", { className: Re, children: [
        /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
          yl(O.start),
          "–",
          yl(O.end)
        ] }),
        " ",
        O.text
      ] }, `${O.start.n}:${D}`)) }),
      /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
        /* @__PURE__ */ i.jsx(
          pe,
          {
            primary: !0,
            disabled: !b || u?.id !== g?.project_id,
            onClick: Z,
            children: "Apply transcript"
          }
        ),
        /* @__PURE__ */ i.jsx(pe, { onClick: () => v(null), children: "Keep draft unchanged" })
      ] })
    ] })
  ] });
}
function aS(a, s) {
  return a?.status === "ready" && a.has_audio ? s(a) : void 0;
}
function lS(a, s, u, c, d) {
  const f = Math.max(0, Math.min(a.frame_count, u - a.start_frame));
  return {
    seconds: Ht(Pt(a.source_start, ut(ve(f), s))),
    playing: d && !a.muted && u >= a.start_frame && u < a.start_frame + a.frame_count && u < c
  };
}
function sS(a, s, u) {
  return Math.abs(a - s) > (u ? 0.1 : 2e-3);
}
class iS {
  constructor(s, u) {
    this.element = s, this.onError = u, s.addEventListener("loadedmetadata", this.metadata), s.addEventListener("error", this.mediaError);
  }
  target = null;
  scope;
  generation = 0;
  pending = null;
  disposed = !1;
  failed = !1;
  metadata = () => this.synchronize(!0);
  mediaError = () => {
    const s = this.element.error;
    this.fail(s?.message || `Browser media error ${s?.code ?? "unknown"}`);
  };
  update(s, u) {
    if (this.disposed) return;
    const c = this.target, d = u !== this.scope;
    d && (this.stop(), this.failed = !1, this.scope = u), this.target = s, s.playing || ((c?.playing || this.pending !== null || !this.element.paused) && this.stop(), this.failed = !1), this.synchronize(d || !c?.playing);
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.element.removeEventListener("loadedmetadata", this.metadata), this.element.removeEventListener("error", this.mediaError), this.stop());
  }
  stop() {
    this.generation++, this.pending = null, this.element.pause();
  }
  fail(s) {
    if (this.disposed || this.failed) return;
    this.failed = !0, this.stop();
    const u = s instanceof Error ? s.message : String(s);
    this.onError(`Sound playback failed: ${u}`);
  }
  synchronize(s = !1) {
    const u = this.target;
    if (this.disposed || this.failed || !u || this.element.readyState < 1) return;
    try {
      sS(this.element.currentTime, u.seconds, u.playing && !s) && (this.element.currentTime = u.seconds), this.element.playbackRate = 1;
    } catch (d) {
      this.fail(d);
      return;
    }
    if (!u.playing) {
      this.element.pause();
      return;
    }
    if (!this.element.paused || this.pending !== null) return;
    const c = ++this.generation;
    this.pending = c;
    try {
      this.element.play().then(
        () => {
          this.pending === c && (this.pending = null), (this.disposed || this.failed || !this.target?.playing) && this.element.pause();
        },
        (d) => {
          this.pending === c && (this.pending = null), this.generation === c && this.target?.playing && this.fail(d);
        }
      );
    } catch (d) {
      this.fail(d);
    }
  }
}
function uS({
  document: a,
  clip: s,
  asset: u,
  frame: c,
  playing: d,
  url: f,
  onError: p
}) {
  const h = y.useRef(null), g = y.useRef(null), v = y.useRef(p), b = y.useRef(!1);
  v.current = p;
  const S = lS(s, a.canvas.fps, c, ma(a), d);
  return y.useEffect(() => {
    const _ = h.current;
    if (!_ || !f) return;
    const T = new iS(_, (R) => v.current(R));
    return g.current = T, () => {
      g.current = null, T.dispose();
    };
  }, [f]), y.useEffect(() => {
    g.current?.update(S, a), S.playing ? !f && !b.current && (b.current = !0, v.current(`Sound "${u?.name ?? s.asset_id}" is unavailable for playback.`)) : b.current = !1;
  }), f ? /* @__PURE__ */ i.jsx("audio", { ref: h, src: f, hidden: !0, preload: "auto", muted: s.muted }, f) : null;
}
function rS({ document: a, assets: s, frame: u, playing: c, mediaUrl: d, onError: f }) {
  return (a.audio_clips ?? []).slice(0, 32).map((p) => {
    const h = s.find((v) => v.id === p.asset_id), g = aS(h, d);
    return /* @__PURE__ */ i.jsx(
      uS,
      {
        document: a,
        clip: p,
        asset: h,
        frame: u,
        playing: c,
        url: g,
        onError: f
      },
      p.id
    );
  });
}
function cS({
  document: a,
  assets: s,
  frame: u,
  setFrame: c,
  playing: d,
  setPlaying: f,
  togglePlayback: p,
  first: h,
  previous: g,
  next: v,
  available: b,
  mediaUrl: S
}) {
  const _ = y.useRef(null), T = y.useRef(null), [R, A] = y.useState(640), [V, H] = y.useState(null), [G, Z] = y.useState(null), O = ur(a, u), D = O?.clip, Q = s.find((P) => P.id === D?.asset_id), I = D && O ? Qa(D, O.local, a.canvas.fps) : null, $ = ma(a), ae = y.useRef(u);
  ae.current = u;
  const [le, te] = y.useState();
  y.useEffect(() => {
    if (!D || !Q) {
      te(void 0);
      return;
    }
    const P = {
      ...a,
      clips: [
        {
          ...D,
          source_start: ve(0),
          speed: ve(1),
          frame_count: On(Ut(Q.duration, a.canvas.fps))
        }
      ]
    }, N = URL.createObjectURL(
      new Blob([_d(P, "vtt")], { type: "text/vtt" })
    );
    return te(N), () => URL.revokeObjectURL(N);
  }, [D, Q, a]), y.useEffect(() => {
    const P = T.current;
    if (!P) return;
    const N = new ResizeObserver(([L]) => {
      L && A(L.contentRect.width);
    });
    return N.observe(P), () => N.disconnect();
  }, []), y.useEffect(() => {
    const P = _.current;
    if (!P || !D || !Q) return;
    if (!d) {
      P.pause();
      return;
    }
    const N = ur(a, ae.current);
    if (!N || N.clip.id !== D.id) return;
    const L = N.start, ne = Ht(Nn(D, a.canvas.fps)), F = Ht(Qa(D, N.local, a.canvas.fps));
    let ie = 0, ue = !1;
    function fe() {
      if (ue) return;
      ue = !0, P?.pause();
      const et = L + (D?.frame_count ?? 0);
      et >= $ ? (c(Math.max(0, $ - 1)), f(!1)) : c(et);
    }
    function Je() {
      if (ue || !P || !D) return;
      if (P.currentTime >= ne - 1e-6 || P.ended) {
        fe();
        return;
      }
      const et = Math.floor(
        (P.currentTime - Ht(D.source_start)) / Ht(D.speed) * Ht(a.canvas.fps) + 1e-6
      );
      c(L + Math.max(0, Math.min(D.frame_count - 1, et))), ie = requestAnimationFrame(Je);
    }
    function Ne() {
      P && (Math.abs(P.currentTime - F) > 2e-3 && (P.currentTime = F), P.playbackRate = Ht(D?.speed ?? ve(1)), P.play().catch((et) => {
        ue || (f(!1), H(String(et)));
      }), ie = requestAnimationFrame(Je));
    }
    return P.readyState >= 1 ? Ne() : P.addEventListener("loadedmetadata", Ne, { once: !0 }), P.addEventListener("ended", fe), () => {
      ue = !0, cancelAnimationFrame(ie), P.removeEventListener("loadedmetadata", Ne), P.removeEventListener("ended", fe), P.pause();
    };
  }, [d, $, a, D, Q, c, f]), y.useEffect(() => {
    const P = _.current;
    if (!P || !I || !D || d) return;
    const N = Ht(I), L = () => {
      Math.abs(P.currentTime - N) > 2e-3 && (P.currentTime = N), P.playbackRate = Ht(D.speed), P.pause();
    };
    return P.readyState >= 1 && L(), P.addEventListener("loadedmetadata", L), () => P.removeEventListener("loadedmetadata", L);
  }, [I, D, d]);
  const w = (P) => D && I ? Mv(D, P, I) : 1, ee = a.canvas.width / a.canvas.height, J = R / ee;
  let re = R, C = J, W = 0, se = 0;
  if (Q && D) {
    const P = (D.fit === "fit" ? Math.min(R / Q.width, J / Q.height) : Math.max(R / Q.width, J / Q.height)) * w("zoom");
    re = Q.width * P, C = Q.height * P, W = (R - re) * (re > R ? w("x") : 0.5), se = (J - C) * (C > J ? w("y") : 0.5);
  }
  const ye = D && I ? D.captions.filter(
    (P) => me(I, P.start) >= 0 && me(I, P.end) < 0
  ) : [];
  return /* @__PURE__ */ i.jsxs("div", { className: C_, children: [
    /* @__PURE__ */ i.jsxs(
      "section",
      {
        ref: T,
        className: M_,
        style: { aspectRatio: String(ee) },
        "aria-label": "Interactive video preview",
        tabIndex: 0,
        "data-editor-shortcuts": "surface",
        onPointerDown: (P) => P.currentTarget.focus({ preventScroll: !0 }),
        children: [
          Q && D ? /* @__PURE__ */ i.jsx(
            "video",
            {
              ref: _,
              className: A_,
              src: S(Q),
              playsInline: !0,
              muted: D.muted ?? !1,
              onPlaying: () => Z(D.id),
              onWaiting: () => Z(null),
              onSeeking: () => Z(null),
              onSeeked: (P) => {
                !P.currentTarget.paused && P.currentTarget.readyState >= 3 && Z(D.id);
              },
              onPause: () => Z(null),
              onEnded: () => Z(null),
              preload: "metadata",
              style: {
                width: re,
                height: C,
                left: W,
                top: se,
                opacity: w("opacity"),
                filter: `brightness(${2 ** w("exposure")}) contrast(${w("contrast")}) saturate(${w("saturation")})`
              },
              onLoadedMetadata: () => H(null),
              onError: () => {
                f(!1), H(
                  "Browser playback failed. Use Render preview to inspect the server-rendered result."
                );
              },
              children: /* @__PURE__ */ i.jsx("track", { kind: "captions", src: le, srcLang: "und", label: "Editable captions" })
            },
            Q.id
          ) : /* @__PURE__ */ i.jsxs("div", { className: Vd, children: [
            "Your canvas is ready.",
            /* @__PURE__ */ i.jsx("br", {}),
            "Import footage, then add it to the timeline."
          ] }),
          ye.length > 0 && /* @__PURE__ */ i.jsx(
            "div",
            {
              className: D_,
              style: {
                fontSize: a.caption_style.size * R / a.canvas.width,
                color: a.caption_style.color,
                textShadow: a.caption_style.outline ? "1px 1px 2px #000, -1px -1px 2px #000, 1px -1px 2px #000, -1px 1px 2px #000" : void 0,
                background: a.caption_style.background ? "rgba(0,0,0,.65)" : "transparent",
                ...a.caption_style.position === "bottom" ? { bottom: "7%" } : a.caption_style.position === "top" ? { top: "7%" } : { top: "50%", transform: "translateY(-50%)" }
              },
              children: ye.map((P) => P.text).join(`
`)
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ i.jsx(
      rS,
      {
        document: a,
        assets: s,
        frame: u,
        playing: d && G === D?.id,
        mediaUrl: S,
        onError: (P) => {
          f(!1), H(P);
        }
      }
    ),
    V && /* @__PURE__ */ i.jsx("div", { className: bl, role: "alert", children: V }),
    /* @__PURE__ */ i.jsxs("div", { className: O_, children: [
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "first_page",
          title: "Go to first frame",
          shortcut: "first",
          disabled: !b.first,
          onClick: h
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "chevron_left",
          title: "Previous frame",
          shortcut: "stepBackward",
          disabled: !b.stepBackward,
          onClick: g
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: d ? "pause" : "play_arrow",
          title: d ? "Pause" : "Play",
          shortcut: "togglePlayback",
          disabled: !b.togglePlayback,
          onClick: p
        }
      ),
      /* @__PURE__ */ i.jsx(
        pe,
        {
          icon: "chevron_right",
          title: "Next frame",
          shortcut: "stepForward",
          disabled: !b.stepForward,
          onClick: v
        }
      ),
      /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
        xd(u, a.canvas.fps),
        " / ",
        xd($, a.canvas.fps)
      ] }),
      /* @__PURE__ */ i.jsx(
        da,
        {
          label: "Frame",
          value: u,
          min: 0,
          max: Math.max(0, $ - 1),
          onCommit: (P) => {
            f(!1), c(Math.max(0, Math.min($ - 1, Math.round(Number(P) || 0))));
          }
        }
      )
    ] }),
    /* @__PURE__ */ i.jsx(
      "input",
      {
        className: Xd,
        type: "range",
        "aria-label": "Timeline playhead",
        min: 0,
        max: Math.max(0, $ - 1),
        step: 1,
        value: u,
        onChange: (P) => {
          f(!1), c(Number(P.target.value));
        },
        disabled: !$
      }
    ),
    /* @__PURE__ */ i.jsx("p", { className: Re, children: "Interactive preview. Render preview uses the export engine for authoritative color, framing and caption review. Sounds mix within the video duration." })
  ] });
}
function oS() {
  return /* @__PURE__ */ i.jsxs("details", { className: v_, children: [
    /* @__PURE__ */ i.jsxs("summary", { className: x_, children: [
      /* @__PURE__ */ i.jsx(Qd, { name: "keyboard" }),
      "Shortcuts"
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: y_, children: [
      /* @__PURE__ */ i.jsx("p", { className: Re, children: "Focus the timeline, ruler, preview, or a timeline clip to use these commands. Space keeps native activation on clip buttons and other buttons." }),
      /* @__PURE__ */ i.jsx("dl", { className: b_, children: Hv.map(({ command: a, label: s, keys: u }) => /* @__PURE__ */ i.jsxs("div", { className: __, children: [
        /* @__PURE__ */ i.jsx("dt", { children: s }),
        /* @__PURE__ */ i.jsx("dd", { className: S_, children: /* @__PURE__ */ i.jsx("kbd", { children: u }) })
      ] }, a)) }),
      /* @__PURE__ */ i.jsx("p", { className: Re, children: "Fields and native controls keep their usual keys. Ctrl/Cmd+S saves the committed document; field edits apply normally." })
    ] })
  ] });
}
function dS(a, s) {
  const u = ma(a);
  let c = 0, d = 0;
  const f = a.clips.map((h) => {
    const g = c;
    c += h.frame_count;
    const v = d, b = Math.max(24, h.frame_count * s);
    return d += b + 3, { clip: h, start: g, left: v, width: b, unit: b / h.frame_count };
  }), p = Math.max(0, d - 3);
  return {
    positions: f,
    width: Math.max(400, p),
    toPixel(h) {
      if (!u || h <= 0) return 0;
      const g = f.find((v) => h < v.start + v.clip.frame_count);
      return g ? g.left + (h - g.start) * g.unit : p;
    },
    toFrame(h) {
      const g = f.find((b) => h < b.left + b.width + 3), v = g ? g.start + Math.round((h - g.left) / g.unit) : u - 1;
      return Math.max(0, Math.min(u - 1, v));
    }
  };
}
function fS({
  document: a,
  assets: s,
  selectedId: u,
  select: c,
  frame: d,
  seek: f,
  edit: p,
  split: h,
  duplicate: g,
  remove: v,
  undo: b,
  redo: S,
  available: _
}) {
  const [T, R] = y.useState(2), [A, V] = y.useState(!0), H = ma(a), { positions: G, width: Z, toPixel: O, toFrame: D } = dS(a, T), Q = O(d);
  function I($) {
    if ($.button !== 0) return;
    const ae = $.currentTarget;
    ae.focus({ preventScroll: !0 }), ae.setPointerCapture($.pointerId);
    function le(te) {
      const w = te - ae.getBoundingClientRect().left;
      let ee = D(w);
      if (A) {
        const re = [...G.map((C) => C.start), H - 1].find((C) => Math.abs(C - ee) * T <= 6);
        re !== void 0 && (ee = re);
      }
      f(Math.max(0, Math.min(H - 1, ee)));
    }
    le($.clientX), ae.onpointermove = (te) => le(te.clientX), ae.onpointerup = () => {
      ae.onpointermove = null, ae.onpointerup = null;
    }, ae.onpointercancel = () => {
      ae.onpointermove = null, ae.onpointerup = null;
    };
  }
  return /* @__PURE__ */ i.jsxs(
    "section",
    {
      className: z_,
      "aria-label": "Clip timeline",
      tabIndex: 0,
      "data-editor-shortcuts": "surface",
      "data-editor-timeline": "",
      onPointerDown: ($) => {
        const ae = $.target;
        ae.closest("button, input, select, textarea, a") || ae.closest("[data-editor-shortcuts]") === $.currentTarget && $.currentTarget.focus({ preventScroll: !0 });
      },
      children: [
        /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
          /* @__PURE__ */ i.jsx("h2", { className: Vt, children: "Timeline" }),
          /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
            H,
            " frames · ",
            a.clips.length,
            " video · ",
            a.audio_clips?.length ?? 0,
            " sound"
          ] }),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "undo",
              title: "Undo",
              shortcut: "undo",
              disabled: !_.undo,
              onClick: b
            }
          ),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "redo",
              title: "Redo",
              shortcut: "redo",
              disabled: !_.redo,
              onClick: S
            }
          ),
          /* @__PURE__ */ i.jsx(pe, { icon: "content_cut", shortcut: "split", disabled: !_.split, onClick: h, children: "Split at playhead" }),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "content_copy",
              title: "Duplicate selected clip",
              shortcut: "duplicate",
              disabled: !_.duplicate,
              onClick: g
            }
          ),
          /* @__PURE__ */ i.jsx(
            pe,
            {
              icon: "delete",
              title: "Delete selected clip",
              shortcut: "remove",
              disabled: !_.remove,
              onClick: v
            }
          ),
          /* @__PURE__ */ i.jsx(mt, { label: "Timeline zoom", children: /* @__PURE__ */ i.jsx(
            "input",
            {
              className: Xd,
              "aria-label": "Timeline zoom",
              type: "range",
              min: 0.5,
              max: 10,
              step: 0.5,
              value: T,
              onChange: ($) => R(Number($.target.value))
            }
          ) }),
          /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                className: jl,
                type: "checkbox",
                checked: A,
                onChange: ($) => V($.target.checked)
              }
            ),
            " ",
            "Snap"
          ] })
        ] }),
        !H && !a.audio_clips?.length ? /* @__PURE__ */ i.jsx("div", { className: Vd, children: "Add video, then place sounds from the library at the playhead." }) : /* @__PURE__ */ i.jsx("div", { className: k_, children: /* @__PURE__ */ i.jsxs("div", { style: { width: Z }, children: [
          /* @__PURE__ */ i.jsxs(
            "div",
            {
              role: "slider",
              tabIndex: 0,
              "aria-label": "Timeline ruler",
              "aria-valuemin": 0,
              "aria-valuemax": Math.max(0, H - 1),
              "aria-disabled": !H,
              "aria-valuenow": d,
              "data-editor-shortcuts": "surface",
              className: yt,
              style: { height: 26, position: "relative", touchAction: "none", cursor: "crosshair" },
              onPointerDown: I,
              children: [
                /* @__PURE__ */ i.jsx("span", { children: "00:00.000" }),
                /* @__PURE__ */ i.jsx("span", { style: { position: "absolute", right: 0 }, children: xd(H, a.canvas.fps) }),
                /* @__PURE__ */ i.jsx("span", { className: td, style: { left: Q } })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { className: U_, children: [
            G.map(({ clip: $, start: ae, width: le }) => /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                "data-editor-shortcuts": "clip",
                className: B_,
                "aria-pressed": u === $.id,
                "aria-label": `Select ${s.find((te) => te.id === $.asset_id)?.name ?? "clip"}, ${$.frame_count} frames`,
                style: { width: le },
                draggable: !0,
                onDragStart: (te) => {
                  te.dataTransfer.setData("text/x-ltx-clip", $.id), te.dataTransfer.effectAllowed = "move";
                },
                onDragOver: (te) => te.preventDefault(),
                onDrop: (te) => {
                  te.preventDefault();
                  const w = te.dataTransfer.getData("text/x-ltx-clip"), ee = a.clips.findIndex((re) => re.id === w), J = a.clips.findIndex((re) => re.id === $.id);
                  ee >= 0 && p((re) => bd(re, w, J - ee));
                },
                onClick: () => {
                  c($.id), f(ae);
                },
                children: [
                  /* @__PURE__ */ i.jsx("span", { className: qv, children: s.find((te) => te.id === $.asset_id)?.name ?? "Source unavailable" }),
                  /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
                    $.frame_count,
                    " fr"
                  ] })
                ]
              },
              $.id
            )),
            /* @__PURE__ */ i.jsx("span", { className: td, style: { left: Q } })
          ] }),
          /* @__PURE__ */ i.jsx("div", { className: q_, "aria-label": "Caption lane", children: G.flatMap(
            ({ clip: $, start: ae, left: le, unit: te }) => Ov($, a.canvas.fps).map((w) => {
              const ee = On(
                Ut(ut($n(w.start, $.source_start), $.speed), a.canvas.fps)
              ), J = On(
                Ut(ut($n(Sl(w.end, w.start), w.start), $.speed), a.canvas.fps)
              );
              return /* @__PURE__ */ i.jsx(
                "button",
                {
                  type: "button",
                  className: $_,
                  style: { left: le + ee * te, width: Math.max(8, J * te) },
                  title: w.text,
                  onClick: () => {
                    c($.id), f(ae + ee);
                  },
                  children: w.text
                },
                `${$.id}:${w.id}`
              );
            })
          ) }),
          a.audio_clips?.map(($, ae) => {
            const le = Math.min($.start_frame, Math.max(0, H - 1)), te = O(le), w = O(Math.min(H, $.start_frame + $.frame_count)), ee = s.find((J) => J.id === $.asset_id)?.name ?? "Source unavailable";
            return /* @__PURE__ */ i.jsxs("div", { className: L_, "aria-label": `Sound lane ${ae + 1}`, children: [
              /* @__PURE__ */ i.jsxs(
                "button",
                {
                  type: "button",
                  "data-editor-shortcuts": "clip",
                  className: H_,
                  "aria-pressed": u === $.id,
                  "aria-label": `Select sound ${ae + 1}: ${ee}${$.muted ? ", muted" : ""}`,
                  style: { left: te, width: Math.max(24, w - te) },
                  onClick: () => {
                    c($.id), f(le);
                  },
                  children: [
                    $.muted ? "Muted" : `Sound ${ae + 1}`,
                    " · ",
                    ee,
                    $.start_frame >= H ? " · Outside video" : ""
                  ]
                }
              ),
              /* @__PURE__ */ i.jsx("span", { className: td, style: { left: Q } })
            ] }, $.id);
          })
        ] }) }),
        /* @__PURE__ */ i.jsx("p", { className: Re, children: "Drag clips to reorder. Use clip controls for precise trim and ordering. Scrub the ruler, or use the frame field and arrow keys. Sound positions stay fixed when video clips move." })
      ]
    }
  );
}
const $v = "/api/v1/extensions/nexus.video.ltx23/editor";
class Sd extends Error {
  constructor(s, u, c) {
    super(s), this.status = u, this.code = c;
  }
}
function Gv(a, s) {
  const u = new URL(a, window.location.origin);
  if (u.origin !== window.location.origin || !u.pathname.startsWith(`${$v}/`))
    throw new Error("Invalid editor resource URL.");
  return s ? u.searchParams.set("deployment_id", s) : u.searchParams.delete("deployment_id"), `${u.pathname}${u.search}`;
}
function mS(a) {
  const s = (c) => Gv(`${$v}${c}`, a);
  async function u(c, d = "GET", f) {
    const p = await fetch(s(c), {
      method: d,
      ...f === void 0 ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }
    });
    if (!p.ok) {
      const h = await p.json().catch(() => null);
      throw new Sd(
        h?.error?.message ?? `Editor request failed (${p.status}).`,
        p.status,
        h?.error?.code ?? "request_failed"
      );
    }
    return p.json();
  }
  return {
    url: s,
    request: u,
    assets: () => u("/assets"),
    projects: () => u("/projects"),
    project: (c) => u(`/projects/${encodeURIComponent(c)}`),
    capabilities: () => u("/capabilities"),
    jobs: () => u("/jobs"),
    install: () => u("/captions/install", "POST"),
    importRun: (c) => u("/assets/from-render", "POST", { run_id: c, deployment_id: a }),
    create: (c, d) => u("/projects", "POST", { title: c, document: d, deployment_id: a }),
    save: (c, d, f) => u(`/projects/${encodeURIComponent(c.id)}`, "PUT", {
      expected_revision: c.revision,
      title: d,
      document: f
    }),
    job: (c, d) => u(`/projects/${encodeURIComponent(c.id)}/jobs`, "POST", {
      revision: c.revision,
      idempotency_key: crypto.randomUUID(),
      ...d
    }),
    cancel: (c) => u(`/jobs/${encodeURIComponent(c)}/cancel`, "POST"),
    async upload(c, d, f) {
      const p = `ltx-editor-upload:${a ?? "unassigned"}:${c.name}:${c.size}:${c.lastModified}`;
      let h = null, g = null;
      try {
        g = localStorage.getItem(p);
      } catch {
      }
      if (g)
        try {
          h = await u(`/uploads/${encodeURIComponent(g)}`), h.status === "aborted" && (h = null);
        } catch (b) {
          if (!(b instanceof Sd) || b.status !== 404) throw b;
        }
      h ??= await u("/uploads", "POST", {
        name: c.name,
        byte_length: c.size,
        deployment_id: a
      });
      try {
        localStorage.setItem(p, h.id);
      } catch {
      }
      if (h.status !== "accepting") {
        f?.throwIfAborted(), await u(`/uploads/${encodeURIComponent(h.id)}/complete`, "POST"), d(100);
        return;
      }
      const v = Math.ceil(c.size / h.chunk_bytes);
      for (let b = 0; b < v; b++) {
        if (f?.throwIfAborted(), !h.received.includes(b)) {
          const S = await fetch(
            s(`/uploads/${encodeURIComponent(h.id)}/chunks/${b}`),
            {
              method: "PUT",
              body: c.slice(b * h.chunk_bytes, (b + 1) * h.chunk_bytes),
              ...f ? { signal: f } : {},
              headers: { "Content-Type": "application/octet-stream" }
            }
          );
          if (!S.ok) {
            const _ = await S.json().catch(() => null);
            throw new Error(
              _?.error?.message ?? `Chunk ${b + 1} failed. Choose the same file to resume.`
            );
          }
        }
        d((b + 1) / v * 100);
      }
      await u(`/uploads/${encodeURIComponent(h.id)}/complete`, "POST");
    }
  };
}
const hS = (a, s) => JSON.stringify({ project: a, draft: s });
function pS(a) {
  if (!a) return null;
  try {
    const s = JSON.parse(a);
    return typeof s.draft?.title != "string" || s.draft.document?.schema_version !== 1 || !Array.isArray(s.draft.document.clips) || !s.draft.document.canvas ? null : s;
  } catch {
    return null;
  }
}
async function gS(a, s, u, c) {
  const d = await s(`${a.draft.title} copy`, a.draft.document), f = u();
  if (f.epoch !== a.epoch) return d;
  const p = f.draft === a.draft, h = p ? { title: d.title, document: d.document } : {
    title: f.draft.title === a.draft.title ? d.title : f.draft.title,
    document: f.draft.document
  };
  return c(d, h, p), d;
}
async function vS(a, s, u, c, d) {
  function f() {
    const g = s();
    return g.request !== a.request || g.epoch !== a.epoch ? "superseded" : g.draft !== a.draft ? "changed" : null;
  }
  if (d) {
    await d();
    const g = f();
    if (g) return g;
  }
  const p = await u(), h = f();
  return h || (c(p), "opened");
}
function xS(a, s) {
  const u = `ltx-editor-draft-v1:${s}`, c = y.useRef(null), d = y.useRef(!1);
  if (!d.current) {
    d.current = !0;
    try {
      c.current = pS(localStorage.getItem(u));
    } catch {
      c.current = null;
    }
  }
  const f = c.current?.draft, [p, h] = y.useState({
    past: [],
    present: f ?? { title: "Untitled edit", document: Tg() },
    future: []
  }), [g, v] = y.useState(c.current?.project ?? null), [b, S] = y.useState(
    f ? "unsaved" : "saved"
  ), [_, T] = y.useState(null), R = y.useRef(p.present);
  R.current = p.present;
  const A = y.useRef(f ? null : p.present), V = y.useRef(g);
  V.current = g;
  const H = y.useRef(null), G = y.useRef(0), Z = y.useRef(!0), O = y.useCallback(() => ({ epoch: G.current, draft: R.current }), []);
  y.useEffect(() => (Z.current = !0, () => {
    Z.current = !1;
  }), []), y.useEffect(() => {
    try {
      localStorage.setItem(u, hS(g, p.present));
    } catch {
    }
  }, [u, g, p.present]);
  const D = y.useCallback(
    async function le() {
      if (H.current)
        return await H.current, le();
      const te = R.current;
      if (A.current === te && V.current) return V.current;
      const w = G.current;
      S("saving"), T(null);
      const ee = V.current ? a.save(V.current, te.title, te.document) : a.create(te.title, te.document);
      H.current = ee;
      try {
        const J = await ee;
        return w === G.current && Z.current && (V.current = J, v(J), A.current = te, S(R.current === te ? "saved" : "unsaved")), J;
      } catch (J) {
        throw w === G.current && Z.current && (S(
          J instanceof Sd && J.status === 409 ? "conflict" : "failed"
        ), T(J instanceof Error ? J.message : String(J))), J;
      } finally {
        H.current === ee && (H.current = null);
      }
    },
    [a]
  );
  y.useEffect(() => {
    if (A.current === p.present || b === "conflict" || b === "failed") return;
    const le = setTimeout(() => {
      D().catch(() => {
      });
    }, 900);
    return () => clearTimeout(le);
  }, [p.present, D, b]);
  const Q = y.useCallback((le) => {
    const te = { ...R.current, document: le(R.current.document) };
    R.current = te, h((w) => wg(w, te)), S(
      (w) => w === "conflict" || w === "saving" ? w : "unsaved"
    );
  }, []), I = y.useCallback((le) => {
    const te = { ...R.current, title: le };
    R.current = te, h((w) => wg(w, te)), S(
      (w) => w === "conflict" || w === "saving" ? w : "unsaved"
    );
  }, []), $ = y.useCallback((le) => {
    G.current++;
    const te = {
      title: le?.title ?? "Untitled edit",
      document: le?.document ?? Tg()
    };
    R.current = te, A.current = te, V.current = le, v(le), h({ past: [], present: te, future: [] }), S("saved"), T(null);
  }, []), ae = y.useCallback(async () => {
    H.current && await H.current.catch(() => {
    });
    const le = ++G.current;
    S("saving"), T(null);
    const te = gS(
      { epoch: le, draft: R.current },
      a.create,
      () => ({ epoch: G.current, draft: R.current }),
      (w, ee, J) => {
        Z.current && (V.current = w, v(w), R.current = ee, A.current = J ? ee : { title: w.title, document: w.document }, h((re) => ({ ...re, present: ee })), S(J ? "saved" : "unsaved"));
      }
    );
    H.current = te;
    try {
      return await te;
    } catch (w) {
      throw le === G.current && Z.current && (S("failed"), T(w instanceof Error ? w.message : String(w))), w;
    } finally {
      H.current === te && (H.current = null);
    }
  }, [a]);
  return {
    project: g,
    document: p.present.document,
    title: p.present.title,
    state: b,
    error: _,
    commit: Q,
    rename: I,
    save: D,
    open: $,
    copy: ae,
    snapshot: O,
    canUndo: p.past.length > 0,
    canRedo: p.future.length > 0,
    undo: () => {
      h(s_), S((le) => le === "conflict" ? le : "unsaved");
    },
    redo: () => {
      h(i_), S((le) => le === "conflict" ? le : "unsaved");
    }
  };
}
function yS(a) {
  return /* @__PURE__ */ i.jsx(bS, { ...a }, a.deploymentId ?? "unassigned");
}
function bS({
  deploymentId: a,
  viewSwitch: s,
  importRunId: u,
  onImportedRun: c,
  active: d = !0
}) {
  const f = y.useMemo(() => mS(a), [a]), p = a ?? "unassigned", h = xS(f, p), { document: g } = h, [v, b] = y.useState(0), [S, _] = y.useState(!1);
  y.useEffect(() => {
    d || _(!1);
  }, [d]);
  const [T, R] = y.useState(g.clips[0]?.id ?? null), [A, V] = y.useState("clip"), [H, G] = y.useState(null), [Z, O] = y.useState(null), D = y.useRef(null), [Q, I] = y.useState(!1), [$, ae] = y.useState(!0), [le, te] = y.useState(""), [w, ee] = y.useState(null), [J, re] = y.useState(null), C = y.useRef(null), W = y.useRef(0), [se, ye] = y.useState(null), P = y.useRef(null), N = dn(["editor-assets", p], f.assets, { refreshInterval: 3e3 }), L = dn(["editor-projects", p], f.projects, { refreshInterval: 1e4 }), ne = dn(["editor-jobs", p], f.jobs, { refreshInterval: 2e3 }), F = dn(["editor-capabilities", p], f.capabilities, {
    refreshInterval: (B) => B?.captions.state === "installing" ? 3e3 : 15e3
  }), ie = N.data ?? [], ue = g.clips.find((B) => B.id === T), fe = g.audio_clips?.find((B) => B.id === T), Je = ie.find((B) => B.id === ue?.asset_id), Ne = ma(g), et = F_({
    document: g,
    frame: v,
    selectedId: T,
    canUndo: h.canUndo,
    canRedo: h.canRedo,
    canSave: h.state !== "saving" && h.state !== "conflict",
    blocked: J !== null
  }), ze = y.useCallback(
    (B) => G(B instanceof Error ? B.message : String(B)),
    []
  ), _t = y.useCallback((B) => {
    _(!1), b(B);
  }, []), rt = y.useCallback(
    (B) => {
      try {
        h.commit(B);
      } catch (ce) {
        ze(ce);
      }
    },
    [h.commit, ze]
  );
  y.useEffect(() => {
    b((B) => Math.max(0, Math.min(B, Ne - 1)));
  }, [Ne]), y.useEffect(() => {
    T && !g.clips.some((B) => B.id === T) && !g.audio_clips?.some((B) => B.id === T) && R(g.clips[0]?.id ?? g.audio_clips?.[0]?.id ?? null);
  }, [g.clips, g.audio_clips, T]), y.useEffect(() => {
    const B = h.state !== "saved", ce = (je) => {
      B && (je.preventDefault(), je.returnValue = "");
    };
    return window.addEventListener("beforeunload", ce), () => window.removeEventListener("beforeunload", ce);
  }, [h.state]);
  const Rt = y.useCallback(
    (B) => {
      const ce = I1(g, B);
      rt(() => ce);
      const je = ce.clips.at(-1);
      je && R(je.id), _t(Ne);
    },
    [g, rt, _t, Ne]
  ), Tn = y.useCallback(
    async (B) => {
      I(!0), G(null);
      try {
        const ce = await f.importRun(B);
        await N.mutate(), ee(ce.id), ye(null);
      } catch (ce) {
        ze(ce), ye(B);
      } finally {
        I(!1);
      }
    },
    [f, N.mutate, ze]
  );
  function Nl(B) {
    try {
      const ce = u_(g, B, v);
      rt(() => ce), R(ce.audio_clips?.at(-1)?.id ?? null), _(!1);
    } catch (ce) {
      ze(ce);
    }
  }
  y.useEffect(() => {
    !u || P.current === u || (P.current = u, Tn(u).finally(() => c?.()));
  }, [u, Tn, c]), y.useEffect(() => {
    if (!w) return;
    const B = ie.find((ce) => ce.id === w);
    B?.status === "ready" ? (ee(null), Rt(B)) : B?.status === "failed" && (ee(null), ze(new Error(B.error ?? "Generated source preparation failed.")));
  }, [w, ie, Rt, ze]);
  async function He(B) {
    const ce = new AbortController();
    D.current = ce;
    try {
      for (const je of Array.from(B)) {
        if (F.data && je.size > F.data.limits.max_source_bytes)
          throw new Error("This source exceeds the server's upload limit.");
        O({ name: je.name, percent: 0 }), await f.upload(
          je,
          (ke) => O({ name: je.name, percent: ke }),
          ce.signal
        ), await N.mutate(), await ne.mutate();
      }
    } catch (je) {
      ce.signal.aborted || ze(je);
    } finally {
      O(null), D.current = null;
    }
  }
  async function Xe(B, ce = !1) {
    const je = ++W.current;
    try {
      const ke = await vS(
        { ...h.snapshot(), request: je },
        () => ({ ...h.snapshot(), request: W.current }),
        async () => B === "new" ? null : f.project(B),
        h.open,
        ce ? h.save : void 0
      );
      if (ke === "superseded") return;
      if (ke === "changed") {
        re(B), ze(
          new Error(
            "Your draft changed while opening the project. New edits were retained. Choose how to continue."
          )
        );
        return;
      }
      re(null), G(null), R(null), _t(0);
    } catch (ke) {
      je === W.current && ze(ke);
    }
  }
  function Qe(B) {
    h.state !== "saved" ? (W.current++, re(B)) : Xe(B);
  }
  async function $e(B, ce) {
    I(!0), _(!1), G(null);
    try {
      const je = await h.save(), ke = { kind: B, burn_captions: $ };
      if (B === "transcribe") {
        if (!ue) throw new Error("Select an audio clip first.");
        ke.clip_id = ue.id, ce?.trim() && (ke.language = ce.trim());
      }
      B === "preview" && (ke.preview_start_frame = v, ke.preview_frame_count = Math.min(
        ma(je.document) - v,
        Math.round(Ht(je.document.canvas.fps) * 5)
      )), await f.job(je, ke), await ne.mutate(), await L.mutate();
    } catch (je) {
      ze(je);
    } finally {
      I(!1);
    }
  }
  function wt() {
    if (et.split)
      try {
        if (fe) {
          rt((ce) => c_(ce, fe.id, v - fe.start_frame));
          return;
        }
        const B = ur(g, v);
        if (!ue || B?.clip.id !== ue.id)
          throw new Error("Move the playhead inside the selected clip.");
        rt((ce) => J1(ce, ue.id, B.local));
      } catch (B) {
        ze(B);
      }
  }
  function Ct() {
    et.save && h.save().then(() => L.mutate()).catch(ze);
  }
  function at() {
    et.duplicate && (fe ? rt((B) => o_(B, fe.id)) : ue && rt((B) => e_(B, ue.id)));
  }
  function Ke() {
    if (!et.remove || !ue && !fe) return;
    C.current?.getRootNode()?.activeElement?.getAttribute("data-editor-shortcuts") === "clip" && C.current?.querySelector("[data-editor-timeline]")?.focus({
      preventScroll: !0
    }), fe ? rt((ce) => d_(ce, fe.id)) : ue && rt((ce) => ({ ...ce, clips: ce.clips.filter((je) => je.id !== ue.id) }));
  }
  function zn() {
    et.togglePlayback && (!S && v >= Ne - 1 && b(0), _(!S));
  }
  const en = {
    save: Ct,
    undo: h.undo,
    redo: h.redo,
    togglePlayback: zn,
    stepBackward: () => _t(Math.max(0, v - 1)),
    stepForward: () => _t(Math.min(Ne - 1, v + 1)),
    jumpBackward: () => _t(Math.max(0, v - 10)),
    jumpForward: () => _t(Math.min(Ne - 1, v + 10)),
    first: () => _t(0),
    last: () => _t(Math.max(0, Ne - 1)),
    split: wt,
    duplicate: at,
    remove: Ke
  };
  function Gn(B) {
    const ce = { ...g.canvas, ...B };
    if (!Number.isInteger(ce.width) || !Number.isInteger(ce.height) || ce.width < 2 || ce.height < 2 || ce.width % 2 || ce.height % 2 || ce.width * ce.height > 8294400) {
      ze(new Error("Canvas needs even dimensions within 8,294,400 pixels."));
      return;
    }
    if (me(ce.fps, ve(0)) <= 0 || me(ce.fps, ve(60)) > 0) {
      ze(new Error("FPS must be positive and no greater than 60."));
      return;
    }
    rt((je) => ({ ...je, canvas: ce }));
  }
  const Rn = ue ? Math.max(
    0,
    Math.min(
      ue.frame_count - 1,
      v - g.clips.slice(
        0,
        g.clips.findIndex((B) => B.id === ue.id)
      ).reduce((B, ce) => B + ce.frame_count, 0)
    )
  ) : 0, Mt = (B) => {
    if (!ue) return;
    const ce = g.clips.slice(
      0,
      g.clips.findIndex((je) => je.id === ue.id)
    ).reduce((je, ke) => je + ke.frame_count, 0);
    _t(ce + Math.max(0, Math.min(ue.frame_count - 1, B)));
  }, qt = N.error ?? L.error ?? ne.error ?? F.error;
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      ref: C,
      className: f_,
      onKeyDown: (B) => {
        const ce = B.target;
        if (ce.closest(
          'input, textarea, select, a, summary, video, audio, [contenteditable]:not([contenteditable="false"]), [role="tab"]'
        ) || ce.isContentEditable || ce.closest("button") && ce.closest("button")?.getAttribute("data-editor-shortcuts") !== "clip")
          return;
        const ke = ce.closest("[data-editor-shortcuts]")?.dataset.editorShortcuts, tn = K_(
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
          ke === "surface" || ke === "clip" ? ke : null
        );
        tn && (B.preventDefault(), tn.execute && et[tn.command] && en[tn.command]());
      },
      children: [
        /* @__PURE__ */ i.jsxs("header", { className: m_, children: [
          /* @__PURE__ */ i.jsxs("div", { children: [
            /* @__PURE__ */ i.jsx("p", { className: Cg, children: "Authoring surface · Video finishing" }),
            /* @__PURE__ */ i.jsx("h1", { className: h_, children: "Edit" })
          ] }),
          s
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: p_, children: [
          /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                className: N_,
                "aria-label": "Project title",
                value: h.title,
                maxLength: 200,
                onChange: (B) => h.rename(B.target.value)
              }
            ),
            /* @__PURE__ */ i.jsx("span", { className: yt, "aria-live": "polite", children: h.state === "saved" ? h.project ? `Saved · r${h.project.revision}` : "New project" : h.state === "saving" ? "Saving…" : h.state === "conflict" ? "Save conflict" : h.state === "failed" ? "Save failed" : "Unsaved changes" }),
            /* @__PURE__ */ i.jsx(pe, { icon: "save", shortcut: "save", disabled: !et.save, onClick: Ct, children: "Save" }),
            /* @__PURE__ */ i.jsx(
              pe,
              {
                icon: "add",
                disabled: h.state === "saving",
                onClick: () => Qe("new"),
                children: "New"
              }
            ),
            /* @__PURE__ */ i.jsxs(
              "select",
              {
                className: ft,
                style: { width: 185 },
                "aria-label": "Open saved project",
                value: "",
                disabled: h.state === "saving",
                onChange: (B) => {
                  B.target.value && Qe(B.target.value);
                },
                children: [
                  /* @__PURE__ */ i.jsx("option", { value: "", children: "Open project…" }),
                  (L.data ?? []).map((B) => /* @__PURE__ */ i.jsxs("option", { value: B.id, children: [
                    B.title,
                    " · r",
                    B.revision
                  ] }, B.id))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx(oS, {}),
          /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
            /* @__PURE__ */ i.jsxs("label", { className: Re, children: [
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "checkbox",
                  className: jl,
                  checked: $,
                  onChange: (B) => ae(B.target.checked)
                }
              ),
              " ",
              "Burn captions"
            ] }),
            /* @__PURE__ */ i.jsx(
              pe,
              {
                icon: "preview",
                disabled: Q || !Ne || !F.data?.media.ready || h.state === "conflict",
                onClick: () => void $e("preview"),
                children: "Render preview"
              }
            ),
            /* @__PURE__ */ i.jsx(
              pe,
              {
                icon: "movie",
                primary: !0,
                disabled: Q || !Ne || !F.data?.media.ready || h.state === "conflict",
                onClick: () => void $e("export"),
                children: "Export MP4"
              }
            )
          ] })
        ] }),
        (H || qt) && /* @__PURE__ */ i.jsxs("div", { className: bl, role: "alert", children: [
          /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
            /* @__PURE__ */ i.jsx(Qd, { name: "error" }),
            /* @__PURE__ */ i.jsx("span", { children: H ?? String(qt) }),
            /* @__PURE__ */ i.jsx(pe, { title: "Dismiss editor message", icon: "close", onClick: () => G(null) })
          ] }),
          se && /* @__PURE__ */ i.jsx(pe, { onClick: () => void Tn(se), children: "Retry generated clip import" }),
          qt && /* @__PURE__ */ i.jsx(
            pe,
            {
              onClick: () => {
                N.mutate(), L.mutate(), ne.mutate(), F.mutate();
              },
              children: "Retry connection"
            }
          )
        ] }),
        F.data && !F.data.media.ready && /* @__PURE__ */ i.jsxs("div", { className: bl, children: [
          "Media tools unavailable: ",
          F.data.media.missing.join(", "),
          ". Editing drafts remains available. Install the required media tools on the host before importing or rendering."
        ] }),
        h.error && /* @__PURE__ */ i.jsxs("div", { className: bl, role: "alert", children: [
          /* @__PURE__ */ i.jsxs("span", { children: [
            h.error,
            " Your local draft is retained."
          ] }),
          /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
            h.state !== "conflict" && /* @__PURE__ */ i.jsx(
              pe,
              {
                onClick: () => {
                  h.save().catch(ze);
                },
                children: "Retry save"
              }
            ),
            /* @__PURE__ */ i.jsx(
              pe,
              {
                onClick: () => {
                  h.copy().then(() => L.mutate()).catch(ze);
                },
                children: "Save as copy"
              }
            ),
            h.project && /* @__PURE__ */ i.jsx(pe, { onClick: () => re(h.project?.id ?? null), children: "Reload server revision" })
          ] })
        ] }),
        J && /* @__PURE__ */ i.jsxs("div", { className: bl, children: [
          /* @__PURE__ */ i.jsx("p", { className: Re, children: "Opening another revision replaces this local draft. Save it first, or explicitly discard it." }),
          /* @__PURE__ */ i.jsxs("div", { className: xt, children: [
            /* @__PURE__ */ i.jsx(
              pe,
              {
                primary: !0,
                disabled: h.state === "conflict",
                onClick: () => {
                  Xe(J, !0);
                },
                children: "Save and open"
              }
            ),
            /* @__PURE__ */ i.jsx(pe, { onClick: () => void Xe(J), children: "Discard local changes and open" }),
            /* @__PURE__ */ i.jsx(
              pe,
              {
                onClick: () => {
                  W.current++, re(null);
                },
                children: "Keep editing"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("main", { className: E_, children: [
          /* @__PURE__ */ i.jsxs("aside", { className: `${Bv} ${Et}`, "aria-label": "Source library", children: [
            /* @__PURE__ */ i.jsxs("div", { children: [
              /* @__PURE__ */ i.jsx("p", { className: Cg, children: "Immutable sources" }),
              /* @__PURE__ */ i.jsx("h2", { className: Vt, children: "Library" })
            ] }),
            /* @__PURE__ */ i.jsx(mt, { label: "Import video or audio", children: /* @__PURE__ */ i.jsx(
              "input",
              {
                className: ft,
                type: "file",
                accept: "video/mp4,video/quicktime,video/webm,audio/mpeg,audio/wav,audio/mp4,audio/flac,audio/ogg,.mp4,.mov,.webm,.mp3,.wav,.m4a,.flac,.ogg",
                multiple: !0,
                disabled: !!Z || !F.data?.media.ready,
                onChange: (B) => {
                  B.target.files?.length && He(B.target.files), B.target.value = "";
                }
              }
            ) }),
            Z && /* @__PURE__ */ i.jsxs("div", { className: Et, children: [
              /* @__PURE__ */ i.jsxs("span", { className: Re, children: [
                Z.name,
                " · ",
                Math.round(Z.percent),
                "%"
              ] }),
              /* @__PURE__ */ i.jsx(
                "progress",
                {
                  className: Lv,
                  "aria-label": "Upload progress",
                  value: Z.percent,
                  max: 100
                }
              ),
              /* @__PURE__ */ i.jsx(pe, { onClick: () => D.current?.abort(), children: "Pause upload" })
            ] }),
            /* @__PURE__ */ i.jsx("p", { className: Re, children: "SDR MP4/MOV/WebM video or MP3/WAV/M4A/FLAC/Ogg audio. Choose the same file to resume or retry preparation. Completed files reuse the existing source." }),
            /* @__PURE__ */ i.jsx(mt, { label: "Completed generation run", children: /* @__PURE__ */ i.jsx(
              "input",
              {
                className: ft,
                placeholder: "Run ID",
                value: le,
                onChange: (B) => te(B.target.value)
              }
            ) }),
            /* @__PURE__ */ i.jsx(
              pe,
              {
                icon: "add_to_queue",
                disabled: Q || !le.trim() || !F.data?.media.ready,
                onClick: () => void Tn(le.trim()),
                children: "Import generation"
              }
            ),
            !ie.length && /* @__PURE__ */ i.jsx("p", { className: Re, children: "Sources appear after probing. Generation history and original files stay independent of your edit." }),
            ie.map((B) => /* @__PURE__ */ i.jsxs("div", { className: w_, children: [
              /* @__PURE__ */ i.jsx("span", { className: `${Vt} ${qv}`, title: B.name, children: B.name }),
              /* @__PURE__ */ i.jsx("span", { className: yt, children: B.status === "ready" ? `${B.kind === "audio" ? "Audio" : `${B.width}×${B.height}`} · ${yl(B.duration)} s` : B.status }),
              B.error && /* @__PURE__ */ i.jsx("p", { className: Re, children: B.error }),
              B.kind !== "audio" && /* @__PURE__ */ i.jsx(
                pe,
                {
                  icon: "add",
                  disabled: B.status !== "ready",
                  onClick: () => {
                    try {
                      Rt(B);
                    } catch (ce) {
                      ze(ce);
                    }
                  },
                  children: "Add to timeline"
                }
              ),
              B.has_audio && /* @__PURE__ */ i.jsx(
                pe,
                {
                  icon: "audio_file",
                  disabled: B.status !== "ready" || !Ne || (g.audio_clips?.length ?? 0) >= 32,
                  onClick: () => Nl(B),
                  children: "Add sound at playhead"
                }
              )
            ] }, B.id)),
            /* @__PURE__ */ i.jsxs("div", { className: `${Et} ${nr}`, children: [
              /* @__PURE__ */ i.jsx("h3", { className: Vt, children: "Canvas" }),
              /* @__PURE__ */ i.jsxs("div", { className: yi, children: [
                /* @__PURE__ */ i.jsx(
                  da,
                  {
                    label: "Width",
                    value: g.canvas.width,
                    min: 2,
                    max: 7680,
                    step: 2,
                    onCommit: (B) => Gn({ width: Number(B) })
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  da,
                  {
                    label: "Height",
                    value: g.canvas.height,
                    min: 2,
                    max: 7680,
                    step: 2,
                    onCommit: (B) => Gn({ height: Number(B) })
                  }
                )
              ] }),
              /* @__PURE__ */ i.jsx(
                da,
                {
                  label: "FPS (n/d)",
                  value: `${g.canvas.fps.n}/${g.canvas.fps.d}`,
                  onCommit: (B) => {
                    try {
                      Gn({ fps: oa(B) });
                    } catch (ce) {
                      ze(ce);
                    }
                  }
                }
              ),
              /* @__PURE__ */ i.jsx("p", { className: Re, children: "Changing FPS preserves clip frame counts and changes their output duration. Save validation checks source bounds." })
            ] })
          ] }),
          /* @__PURE__ */ i.jsx(
            cS,
            {
              document: g,
              assets: ie,
              frame: v,
              setFrame: b,
              playing: S,
              setPlaying: _,
              togglePlayback: zn,
              first: en.first,
              previous: en.stepBackward,
              next: en.stepForward,
              available: et,
              mediaUrl: (B) => Gv(
                B.media_url || f.url(`/assets/${encodeURIComponent(B.id)}/media`),
                a
              )
            }
          ),
          /* @__PURE__ */ i.jsxs("aside", { className: `${T_} ${Et}`, "aria-label": "Clip inspector", children: [
            !fe && /* @__PURE__ */ i.jsx("div", { className: G_, role: "tablist", "aria-label": "Inspector section", children: ["clip", "finishing", "captions"].map((B) => /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": A === B,
                className: A === B ? Uv : yr,
                onClick: () => V(B),
                children: B.charAt(0).toUpperCase() + B.slice(1)
              },
              B
            )) }),
            fe ? /* @__PURE__ */ i.jsx(
              I_,
              {
                document: g,
                clip: fe,
                asset: ie.find((B) => B.id === fe.asset_id),
                frame: v,
                edit: rt,
                seek: _t,
                fail: ze
              },
              fe.id
            ) : ue ? /* @__PURE__ */ i.jsxs("div", { role: "tabpanel", className: Et, children: [
              /* @__PURE__ */ i.jsxs("span", { className: yt, children: [
                "Clip frame ",
                Rn,
                " / ",
                ue.frame_count - 1
              ] }),
              A === "clip" && /* @__PURE__ */ i.jsx(
                P_,
                {
                  document: g,
                  clip: ue,
                  asset: Je,
                  edit: rt,
                  fail: ze
                },
                ue.id
              ),
              A === "finishing" && /* @__PURE__ */ i.jsx(
                tS,
                {
                  document: g,
                  clip: ue,
                  localFrame: Rn,
                  edit: rt,
                  seek: Mt
                }
              ),
              A === "captions" && /* @__PURE__ */ i.jsx(
                W_,
                {
                  document: g,
                  clip: ue,
                  asset: Je,
                  localFrame: Rn,
                  edit: rt,
                  seek: Mt,
                  status: F.data?.captions,
                  install: () => {
                    I(!0), f.install().then(() => F.mutate()).catch(ze).finally(() => I(!1));
                  },
                  transcribe: (B) => void $e("transcribe", B),
                  busy: Q,
                  fail: ze
                }
              )
            ] }) : /* @__PURE__ */ i.jsx("div", { className: Vd, children: "Select a video or sound clip in the timeline to edit it." })
          ] }),
          /* @__PURE__ */ i.jsx(
            fS,
            {
              document: g,
              assets: ie,
              selectedId: T,
              select: R,
              frame: v,
              seek: _t,
              edit: rt,
              split: wt,
              duplicate: at,
              remove: Ke,
              undo: h.undo,
              redo: h.redo,
              available: et
            }
          )
        ] }),
        /* @__PURE__ */ i.jsx(
          nS,
          {
            jobs: ne.data ?? [],
            api: f,
            project: h.project,
            document: g,
            assets: ie,
            edit: rt,
            refresh: () => {
              ne.mutate();
            },
            fail: ze
          }
        )
      ]
    }
  );
}
class _S extends y.Component {
  state = { failed: !1 };
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch(s, u) {
    console.error("Editor workspace failed", s, u.componentStack);
  }
  render() {
    return this.state.failed ? /* @__PURE__ */ i.jsxs("div", { role: "alert", style: { padding: "var(--d-6, 24px)" }, children: [
      /* @__PURE__ */ i.jsx("p", { children: "The editor could not display this project. Saved projects and source videos are preserved." }),
      /* @__PURE__ */ i.jsx("button", { type: "button", onClick: () => this.setState({ failed: !1 }), children: "Reopen editor" })
    ] }) : this.props.children;
  }
}
function jd(a) {
  return a === "rtx50-ltx25-nvfp4" ? 1 : 4;
}
function SS(a) {
  const s = a.advanced?.guidance_scale ?? jd(a.runtime_profile);
  return a.runtime_profile !== "auto" && s > 1 + 1e-6;
}
const Ri = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], jS = ["standard", "draft"], Yv = 1536 * 896, Nd = "16:9", NS = 1216 * 512, Og = 64, Ju = 256, zg = 2048, nd = 999, kg = 8, Vv = { w: 4, h: 5 }, bi = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } }
}, Xv = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9
}, Ed = {
  "16:9": { w: 16, h: 9 },
  "9:16": { w: 9, h: 16 },
  "1:1": { w: 1, h: 1 },
  "4:3": { w: 4, h: 3 },
  "3:4": { w: 3, h: 4 },
  "21:9": { w: 21, h: 9 }
}, ES = 0.01, Ug = 1e-12;
function Td(a) {
  if (!a) return null;
  const { width: s, height: u } = a;
  return Number.isFinite(s) && Number.isFinite(u) && s > 0 && u > 0 ? s / u : null;
}
function br(a) {
  const s = Td(a);
  if (s === null) return Nd;
  const u = (c) => Math.abs(Math.log(s / Xv[c]));
  return Ri.reduce((c, d) => u(d) < u(c) ? d : c, Nd);
}
function TS(a) {
  return Ed[a];
}
function Qv(a) {
  return Xv[a];
}
function Kv(a, s) {
  return s === 0 ? a : Kv(s, a % s);
}
function Kd({ w: a, h: s }) {
  const u = Kv(a, s) || 1;
  return { w: a / u, h: s / u };
}
function Fv(a) {
  return Ri.find((s) => Ed[s].w * a.h === Ed[s].h * a.w) ?? null;
}
function _i(a, s) {
  return Number.isInteger(a) && Number.isInteger(s) && a >= 1 && s >= 1 ? a > nd || s > nd ? `Ratio terms go up to ${nd}.` : Math.max(a, s) / Math.min(a, s) > kg ? `Ratio can be at most ${kg}:1 either way.` : null : "Ratio needs whole numbers of at least 1.";
}
function Zv(a, s) {
  const u = Fv(a);
  if (u) return bi[u][s];
  const c = s === "draft" ? NS : Yv, d = Math.log(a.w / a.h);
  let f = { width: Ju, height: Ju, err: Number.POSITIVE_INFINITY };
  for (let p = Ju; p <= zg; p += Og)
    for (let h = Ju; h <= zg; h += Og) {
      if (p * h > c) continue;
      const g = Math.abs(Math.log(p / h) - d), v = Math.abs(g - f.err) < Ug && p * h > f.width * f.height;
      (g < f.err - Ug || v) && (f = { width: p, height: h, err: g });
    }
  return { width: f.width, height: f.height };
}
function Fd(a, s, u, c = Vv) {
  if (a === "custom") return { aspect: a, tier: s, auto: !1, ...Zv(Kd(c), s) };
  const d = a === "auto", f = d ? br(u) : a;
  return { aspect: f, tier: s, auto: d, ...bi[f][s] };
}
function RS(a, s) {
  const u = Td(s), c = Td(a);
  if (u === null || c === null) return { axis: null, percent: 0 };
  const d = u > c ? 1 - c / u : 1 - u / c;
  return d < ES ? { axis: null, percent: 0 } : { axis: u > c ? "sides" : "top-bottom", percent: Math.round(d * 100) };
}
const Rd = 256, di = 2560, wd = 1440, wS = ["1080p", "1440p"], CS = { "1080p": 1080 }, MS = 2e-3;
function Cd(a) {
  return Math.floor(a / 2 + 0.5) * 2;
}
function Iv(a) {
  return Math.floor(a / 2) * 2;
}
function Zd(a, s) {
  const u = Math.max(a, 1 / a), c = Cd(s * u) > di ? Iv(di / u) : s, d = Math.min(di, Cd(c * u));
  return a >= 1 ? { width: d, height: c } : { width: c, height: d };
}
function AS(a) {
  return Math.min(a.width, a.height) > CS["1080p"] ? "1440p" : "1080p";
}
function rr(a, s) {
  if (!Number.isInteger(a) || !Number.isInteger(s)) return "Width and height must be whole numbers.";
  if (a % 2 !== 0) return "Width must be an even number.";
  if (s % 2 !== 0) return "Height must be an even number.";
  const [u, c] = a <= s ? ["Width", a] : ["Height", s];
  return c > wd ? `Largest delivered size is ${wd} on the short side (${u}).` : Math.min(a, s) < Rd ? `Smallest delivered side is ${Rd}.` : Math.max(a, s) > di ? `Largest delivered side is ${di}.` : null;
}
function DS(a) {
  return a.upscale ? a.deliveredExact ? "exact" : a.upscaleTarget : "native";
}
function OS(a, s) {
  return a.aspect === "custom" ? a.customRatio.w / a.customRatio.h : s.aspect && s.aspect !== "custom" ? Qv(s.aspect) : null;
}
function zS(a, s) {
  const u = a.width / a.height, c = s.width / s.height, d = u > c ? 1 - c / u : 1 - u / c;
  return d >= MS ? { axis: u > c ? "sides" : "top-bottom", fraction: d } : null;
}
function kS(a, s) {
  return Math.min(s.width, s.height) > Math.min(a.width, a.height);
}
function Jv(a) {
  return `${(Math.round(a * 1e3) / 10).toFixed(1)}%`;
}
function ad(a, s) {
  return s === "trim" ? a.axis : a.axis === "sides" ? "top-bottom" : "sides";
}
const Id = [
  { id: "shorts", label: "Shorts / Reels / TikTok", aspect: "9:16", size: { width: 1080, height: 1920 } },
  { id: "youtube", label: "YouTube 1080p", aspect: "16:9", size: { width: 1920, height: 1080 } }
];
function US(a) {
  return { aspect: a.aspect, tier: "standard", upscale: !0, upscaleTarget: "1080p", deliveredExact: !1 };
}
function BS(a) {
  return a.tier === "standard" && a.upscale && !a.deliveredExact && a.upscaleTarget === "1080p" ? Id.find((u) => u.aspect === a.aspect)?.id ?? null : null;
}
function Wv(a, s) {
  const u = Math.min(s, wd);
  return Zd(a, Math.max(Rd, Iv(u)));
}
function qS(a, s, u, c) {
  const d = s === "auto" ? br(c) : s === "custom" ? LS(u) : s, f = d === null ? null : TS(d), p = { aspect: s };
  if (s === "custom" && a.aspect !== "custom" && f && (p.customRatio = f), a.deliveredExact && f) {
    const h = Wv(f.w / f.h, Math.min(a.exactWidth, a.exactHeight));
    p.exactWidth = h.width, p.exactHeight = h.height;
  }
  return p;
}
function LS(a) {
  return a.aspect === "custom" ? null : a.aspect;
}
function Bg(a, s) {
  const u = { aspect: "custom", customRatio: s };
  if (a.deliveredExact && _i(s.w, s.h) === null) {
    const c = Wv(s.w / s.h, Math.min(a.exactWidth, a.exactHeight));
    u.exactWidth = c.width, u.exactHeight = c.height;
  }
  return u;
}
function qg(a, s) {
  const u = Kd({ w: a, h: s }), c = Fv(u), d = { upscale: !0, deliveredExact: !0, exactWidth: a, exactHeight: s };
  return c ? d.aspect = c : _i(u.w, u.h) === null && Object.assign(d, { aspect: "custom", customRatio: u }), d;
}
function HS(a, s) {
  return a === "native" ? { upscale: !1, deliveredExact: !1 } : a === "exact" ? { upscale: !0, deliveredExact: !0, exactWidth: s.width, exactHeight: s.height } : { upscale: !0, deliveredExact: !1, upscaleTarget: a };
}
const fa = 5, $S = 121, Ka = 24, Lg = [3, 5, 10, 20, 30, 60], _l = 1, cs = 300, Hg = { low: 1.7, high: 2.5 }, Wu = { low: 0.15, high: 0.65 }, GS = { low: 1.17, high: 1.68 }, $g = { low: 0.14, high: 0.2 }, YS = { low: 3.6, high: 4.3 }, VS = { low: 0.01, high: 0.03 }, XS = 1.5, QS = 1.1, Gg = { low: 0.25, high: 0.5 }, KS = "2160p";
function Jd(a) {
  const s = Number.isFinite(a) ? a : _l;
  return Math.min(cs, Math.max(_l, s));
}
const Yg = 60;
function Si(a) {
  const s = Math.max(0, Math.round(a));
  return `${Math.floor(s / Yg)}:${String(s % Yg).padStart(2, "0")}`;
}
function FS(a, s) {
  return `${Si(a)}–${Si(s)}`;
}
function ZS(a) {
  const s = Math.max(1, Math.round(a * Ka));
  return 8 * Math.ceil((s - 1) / 8) + 1;
}
function Pv(a) {
  let s = 0;
  return a.map((u, c) => {
    const d = {
      index: c,
      startS: s,
      endS: s + u,
      seconds: u,
      frames: ZS(u),
      label: FS(s, s + u),
      startLabel: Si(s),
      ariaLabel: `${Math.round(s)} to ${Math.round(s + u)} seconds`
    };
    return s += u, d;
  });
}
function Za(a) {
  return Pv([...a].sort((s, u) => s.index - u.index).map((s) => s.duration_seconds));
}
function e0(a) {
  return a.reduce((s, u) => s + u.frames, 0) / $S;
}
function t0(a, s, u = 0) {
  const c = a >= s && u > 0 ? u : a * fa;
  return Si(c);
}
function Wd(a, s) {
  return Si(a.slice(0, Math.max(0, s)).reduce((u, c) => u + c, 0));
}
function wi(a) {
  return Number.isInteger(a) ? `${a} s` : `${a.toFixed(1)} s`;
}
const n0 = 4;
function IS(a, s = n0) {
  if (a.length <= s) return { visible: [...a], hidden: 0 };
  const u = a[0], c = a[a.length - 1];
  return { visible: u && c ? [u, c] : [], hidden: a.length - 2 };
}
function JS(a, s) {
  const u = a.trim(), c = Number(u);
  if (u === "" || !Number.isFinite(c))
    return { value: s, note: `Enter whole seconds, ${_l}–${cs}.` };
  const d = Math.round(c);
  return d < _l ? { value: _l, note: `Shortest length is ${_l} s.` } : d > cs ? { value: cs, note: `Longest length is ${cs} s.` } : { value: d, note: null };
}
function Ci(a) {
  const s = Math.round(Jd(a)), u = Math.floor(s / fa), c = s - u * fa, d = [...Array.from({ length: u }, () => fa), ...c > 0 ? [c] : []], f = Pv(d);
  return {
    segmentCount: f.length,
    totalFrames: s * Ka,
    actualSeconds: s,
    ranges: f,
    weightedSegments: e0(f)
  };
}
function _r(a) {
  return !a || !(a.width > 0) || !(a.height > 0) ? 1 : a.width * a.height / Yv;
}
function a0(a) {
  return {
    low: Wu.low + (Hg.low - Wu.low) * a,
    high: Wu.high + (Hg.high - Wu.high) * a
  };
}
function WS(a, s) {
  if (!a || !s) return 1;
  const u = Math.min(a.width, a.height);
  return u > 0 ? Math.min(s.width, s.height) / u : 1;
}
function Md(a, s) {
  const u = a.outputFps ?? 2 * Ka, c = a.rife ? Math.max(0, u / Ka - 1) : 0, d = a.delivered ? _r(a.delivered) : s, f = !!a.delivered && WS(a.frame, a.delivered) < XS, p = a.upscaleTarget === KS ? QS : 1, h = f ? VS : YS, g = a.upscale ? f ? 1 : d * p : 0;
  return {
    low: $g.low * c * d + h.low * g,
    high: $g.high * c * d + h.high * g
  };
}
function l0(a, s, u) {
  const c = u === "extend" ? Math.max(0, s - 1) : 0;
  return { low: a.low * Gg.low * c, high: a.high * Gg.high * c };
}
function Vg(a, s) {
  return { low: a.low + s.low, high: a.high + s.high };
}
function fi(a, s, u = { low: 0, high: 0 }) {
  const c = s > 0 ? u : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(a.low * s + c.low + 1e-9)),
    high: Math.max(0, Math.ceil(a.high * s + c.high - 1e-9))
  };
}
function s0(a, s) {
  const u = Math.max(0, a), c = u > 0 ? Math.max(0, s.weightedSegments ?? u) : 0, d = _r(s.frame), f = a0(d), p = Md(s, d), h = Vg(GS, l0(f, u, s.joinMode));
  return {
    segments: fi(f, c, h),
    finishing: fi(p, c),
    total: fi(Vg(f, p), c, h)
  };
}
function PS(a, s) {
  const u = Math.max(0, a);
  return fi(l0(a0(_r(s)), u, "extend"), 1);
}
function i0(a, s, u = {}) {
  const c = Math.max(0, a), d = c > 0 ? Math.max(0, u.weightedSegments ?? c) : 0, f = _r(u.frame), p = { ...u, rife: u.rife ?? !1, upscale: u.upscale ?? !1 }, h = Md({ ...p, [s]: !0 }, f), g = Md({ ...p, [s]: !1 }, f);
  return fi({ low: h.low - g.low, high: h.high - g.high }, d);
}
const ej = ["extend", "handoff"], Ad = "extend", Pd = "handoff", tj = ["temporal", "width"], Dd = "temporal", u0 = "width", nj = ["native", "sage_refine", "sage", "sol_refine"], aj = "sol_refine", r0 = "native", c0 = {
  x1t: { joinMode: Ad, extendContextTiling: Dd },
  x1: { joinMode: Ad, extendContextTiling: u0 },
  handoff: { joinMode: Pd, extendContextTiling: Dd }
};
function lj(a) {
  return a.joinMode === "handoff" ? "handoff" : a.extendContextTiling === c0.x1.extendContextTiling ? "x1" : "x1t";
}
const sj = {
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
}, ri = ["x1t", "x1", "handoff"];
function ij(a) {
  const { joinMode: s, extendContextTiling: u } = c0[a];
  return { joinMode: s, extendContextTiling: u };
}
const o0 = 9, d0 = 97, Od = 8, f0 = 73;
function m0(a, s = f0) {
  if (typeof a != "number" || !Number.isFinite(a)) return s;
  const u = Math.min(d0, Math.max(o0, a));
  return Math.round((u - 1) / Od) * Od + 1;
}
function h0(a, s) {
  if (a === "handoff") return "starting from the last frame of the previous range";
  const u = s / Ka;
  return `continuing from the last ~${u >= 1 ? String(Math.round(u)) : u.toFixed(1)} s of the previous range`;
}
function p0(a) {
  return a.joinMode === "extend" ? "cut" : a.seamMode;
}
const uj = 24, g0 = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, rj = 0.1, cj = bi["16:9"].standard;
function oj(a, s) {
  const u = g0[s], c = a.width >= a.height, [d, f] = c ? [a.height, a.width] : [a.width, a.height];
  if (d >= u) return { width: a.width, height: a.height };
  const p = Cd(u * f / d);
  return c ? { width: p, height: u } : { width: u, height: p };
}
const dj = { w: 1, h: 1 };
function fj(a, s) {
  if (!a.upscale) return { width: s.width, height: s.height };
  if (a.deliveredExact && a.exactWidth !== void 0 && a.exactHeight !== void 0)
    return { width: a.exactWidth, height: a.exactHeight };
  const u = OS({ aspect: a.aspect ?? "auto", customRatio: a.customRatio ?? dj }, s);
  return u === null ? oj(s, a.upscaleTarget) : Zd(u, g0[a.upscaleTarget]);
}
function v0(a, s = cj) {
  const { width: u, height: c } = fj(a, s), d = a.rife ? a.outputFps : uj, f = { width: s.width, height: s.height };
  return {
    width: u,
    height: c,
    fps: d,
    label: `${u}x${c} @ ${d} fps`,
    render: f,
    upscaled: kS(f, { width: u, height: c }),
    fit: zS(f, { width: u, height: c })
  };
}
function mj(a, s) {
  if (s <= 0) return 0;
  const u = a.width * a.height * a.fps * rj * s;
  return Math.round(u / 8 / 1e6 * 10) / 10;
}
const ji = "ltx25-i2v-official", An = {
  keyframeStrength: 1,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1
}, dt = {
  imageArtifactId: null,
  prompt: "",
  negativePrompt: "",
  durationSeconds: 10,
  aspect: "auto",
  customRatio: Vv,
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
  joinMode: Ad,
  extendContextFrames: f0,
  extendContextTiling: Dd,
  attentionBackend: aj,
  refineCompile: !1,
  colorLock: !1,
  presetId: ji,
  knobs: An
}, Sr = 2 ** 31 - 1, hj = ["keep", "new"];
function x0(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 && a <= Sr;
}
function y0(a = Math.random) {
  const s = a(), u = Number.isFinite(s) ? Math.min(Math.max(s, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(u * (Sr + 1));
}
function pj(a) {
  const s = a.trim();
  if (!/^\d+$/.test(s)) return null;
  const u = Number(s);
  return x0(u) ? u : null;
}
function gj(a, s = Math.random) {
  return a.seedMode === "new" ? y0(s) : x0(a.seed) ? a.seed : 0;
}
const Xg = ["euler", "euler_ancestral"], vj = ["1080p", "1440p"], xj = ["trim", "pad"], yj = "2160p", bj = ["cut", "rife_bridge"], _j = [48, 60], Sj = ["auto", ...Ri, "custom"];
function b0(a, s, u, c = !1) {
  return typeof a == "number" && Number.isFinite(a) && a >= s && a <= u && (!c || Number.isInteger(a));
}
function Sn(a, s, u) {
  return s.includes(a) ? a : u;
}
function ua(a, s, u, c, d = !1) {
  return b0(a, s, u, d) ? a : c;
}
function jj(a, s) {
  const u = typeof a == "object" && a !== null ? a : {};
  return typeof u.w == "number" && typeof u.h == "number" && _i(u.w, u.h) === null ? { w: u.w, h: u.h } : s;
}
function Nj(a, s) {
  return a === yj ? "1440p" : Sn(a, vj, s);
}
function _0(a) {
  return Array.isArray(a) ? a.flatMap((s) => {
    const u = s;
    return typeof u == "object" && u !== null && b0(u.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof u.action == "string" ? [{ index: u.index, action: u.action }] : [];
  }) : [];
}
function S0(a) {
  const s = dt.knobs;
  return {
    keyframeStrength: ua(a.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: ua(a.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: ua(a.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    sampler: Sn(a.sampler, Xg, s.sampler),
    stage2Sampler: Sn(a.stage2Sampler, Xg, s.stage2Sampler),
    eta: ua(a.eta, 0, 2, s.eta),
    sNoise: ua(a.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: ua(a.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: ua(a.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function j0(a) {
  const s = dt, u = (p, h) => typeof p == "string" ? p : h, c = (p, h) => typeof p == "boolean" ? p : h, d = typeof a.exactWidth == "number" && typeof a.exactHeight == "number" && rr(a.exactWidth, a.exactHeight) === null, f = typeof a.knobs == "object" && a.knobs !== null ? a.knobs : {};
  return {
    imageArtifactId: typeof a.imageArtifactId == "string" ? a.imageArtifactId : null,
    prompt: u(a.prompt, s.prompt),
    negativePrompt: u(a.negativePrompt, s.negativePrompt),
    durationSeconds: ua(a.durationSeconds, _l, cs, s.durationSeconds),
    aspect: Sn(a.aspect, Sj, s.aspect),
    customRatio: jj(a.customRatio, s.customRatio),
    tier: Sn(a.tier, jS, s.tier),
    seed: ua(a.seed, 0, Sr, s.seed, !0),
    seedMode: Sn(a.seedMode, hj, s.seedMode),
    overrides: _0(a.overrides),
    rife: c(a.rife, s.rife),
    outputFps: Sn(a.outputFps, _j, s.outputFps),
    upscale: c(a.upscale, s.upscale),
    upscaleTarget: Nj(a.upscaleTarget, s.upscaleTarget),
    deliveredExact: d && c(a.deliveredExact, s.deliveredExact),
    exactWidth: d ? a.exactWidth : s.exactWidth,
    exactHeight: d ? a.exactHeight : s.exactHeight,
    fitMode: Sn(a.fitMode, xj, s.fitMode),
    seamMode: Sn(a.seamMode, bj, s.seamMode),
    joinMode: Sn(a.joinMode, ej, s.joinMode),
    extendContextFrames: m0(a.extendContextFrames, s.extendContextFrames),
    extendContextTiling: Sn(a.extendContextTiling, tj, s.extendContextTiling),
    attentionBackend: Sn(a.attentionBackend, nj, r0),
    refineCompile: c(a.refineCompile, s.refineCompile),
    colorLock: c(a.colorLock, s.colorLock),
    presetId: u(a.presetId, s.presetId),
    knobs: S0(f)
  };
}
function vl(a, s, u, c, d = !1) {
  if (typeof a != "number" || !Number.isFinite(a)) return c;
  const f = Math.min(u, Math.max(s, a));
  return d ? Math.round(f) : f;
}
function Ej(a) {
  const s = S0(a);
  return {
    ...s,
    keyframeStrength: vl(a.keyframeStrength, 0, 1, s.keyframeStrength),
    referenceStrength: vl(a.referenceStrength, 0, 1, s.referenceStrength),
    stillSpanFrames: vl(a.stillSpanFrames, 0, 16, s.stillSpanFrames, !0),
    eta: vl(a.eta, 0, 2, s.eta),
    sNoise: vl(a.sNoise, 0, 2, s.sNoise),
    keepResidentBlocks: vl(a.keepResidentBlocks, -1, 48, s.keepResidentBlocks, !0),
    keepResidentBlocksStage2: vl(a.keepResidentBlocksStage2, -1, 48, s.keepResidentBlocksStage2, !0)
  };
}
function Tj(a, s, u) {
  const c = /* @__PURE__ */ new Map();
  for (const d of a) {
    const f = d.action.trim();
    d.index >= 0 && d.index < s && f && c.set(d.index, f);
  }
  return c.size === 0 ? [] : Array.from({ length: s }, (d, f) => ({
    prompt: c.get(f) ?? "",
    duration_seconds: u !== void 0 && f === s - 1 ? Math.min(fa, Math.max(1, u - fa * (s - 1))) : fa
  }));
}
const N0 = "rtx50-ltx25-nvfp4";
function jr(a) {
  return typeof a == "string" && a.includes("ltx25");
}
function Rj(a, s) {
  return a.upscale ? { output_width: s.width, output_height: s.height, fit_mode: a.fitMode } : {};
}
function wj(a, s) {
  const u = Ej(a.knobs);
  return {
    keyframe_strength: u.keyframeStrength,
    reference_strength: u.referenceStrength,
    still_span_frames: u.stillSpanFrames,
    sampler: u.sampler,
    stage2_sampler: u.stage2Sampler,
    eta: u.eta,
    s_noise: u.sNoise,
    keep_resident_blocks: u.keepResidentBlocks,
    keep_resident_blocks_stage2: u.keepResidentBlocksStage2,
    output_fps: s.fps,
    upscale_engine: s.upscaled ? "realesrgan" : "off",
    upscale_target: a.deliveredExact ? AS(s) : a.upscaleTarget,
    ...Rj(a, s),
    seam_mode: p0(a),
    join_mode: a.joinMode,
    extend_context_frames: m0(a.extendContextFrames),
    ...a.joinMode === "extend" ? { extend_context_tiling: a.extendContextTiling } : {},
    attention_backend: a.attentionBackend,
    refine_compile: a.refineCompile,
    color_lock: a.colorLock
  };
}
function Cj(a) {
  return a.upscaleTarget === "2160p" ? { ...a, upscaleTarget: "1440p" } : a;
}
function Mj(a, s) {
  const u = Cj(a), c = Fd(u.aspect, u.tier, s, u.customRatio), { width: d, height: f } = c, p = v0(u, c), { segmentCount: h, actualSeconds: g } = Ci(u.durationSeconds), v = Tj(_0(u.overrides), h, g), b = {
    prompt: u.prompt,
    duration_seconds: Jd(u.durationSeconds),
    runtime_profile: N0,
    quality_preset: "high",
    width: d,
    height: f,
    seed: Number.isInteger(u.seed) && u.seed >= 0 ? u.seed : 0,
    advanced: wj(u, p)
  };
  return v.length > 0 && (b.scenes = v), u.imageArtifactId && (b.input_image_artifact_id = u.imageArtifactId), b;
}
const ef = "ltx25.studio.v1";
function Aj(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Dj(a) {
  return j0(a);
}
function E0() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function Oj(a = E0()) {
  try {
    const s = a?.getItem(ef);
    if (!s) return dt;
    const u = JSON.parse(s);
    return Aj(u) ? Dj(u) : dt;
  } catch {
    return dt;
  }
}
function zj(a, s = E0()) {
  try {
    s?.setItem(ef, JSON.stringify(a));
  } catch {
    return;
  }
}
const kj = {
  presetId: ji,
  negativePrompt: dt.negativePrompt,
  seamMode: dt.seamMode,
  colorLock: dt.colorLock,
  extendContextFrames: dt.extendContextFrames,
  joinMode: dt.joinMode,
  extendContextTiling: dt.extendContextTiling,
  attentionBackend: dt.attentionBackend,
  refineCompile: dt.refineCompile,
  knobs: An
};
function Uj(a) {
  const s = Object.keys(An);
  return a.presetId === ji && a.seamMode === dt.seamMode && a.colorLock === dt.colorLock && a.extendContextFrames === dt.extendContextFrames && a.extendContextTiling === dt.extendContextTiling && a.joinMode === dt.joinMode && a.attentionBackend === dt.attentionBackend && a.refineCompile === dt.refineCompile && s.every((u) => a.knobs[u] === An[u]);
}
const Bj = ["standard", "draft"];
function qj(a) {
  const s = Kd({ w: a.width, h: a.height });
  for (const u of Bj) {
    const c = Zv(s, u);
    if (c.width === a.width && c.height === a.height) return { aspect: "custom", tier: u, customRatio: s };
  }
  return null;
}
function Lj(a) {
  for (const f of Ri)
    for (const p of ["standard", "draft"]) {
      const h = bi[f][p];
      if (h.width === a.width && h.height === a.height) return { aspect: f, tier: p };
    }
  const s = qj(a);
  if (s) return s;
  const u = br(a), c = a.width * a.height, d = (f) => {
    const p = bi[u][f];
    return Math.abs(p.width * p.height - c);
  };
  return { aspect: u, tier: d("draft") < d("standard") ? "draft" : "standard" };
}
function Hj(a) {
  return (a.scenes ?? []).flatMap((s, u) => {
    const c = typeof s?.prompt == "string" ? s.prompt.trim() : "";
    return c ? [{ index: u, action: c }] : [];
  });
}
function $j(a, s) {
  const { width: u, height: c } = a;
  return typeof u != "number" || typeof c != "number" || !(u > 0) || !(c > 0) ? { aspect: s.aspect, tier: s.tier } : Lj({ width: u, height: c });
}
function Gj(a, s) {
  if (a.aspect === "custom") {
    const { w: u, h: c } = a.customRatio ?? s.customRatio;
    return u / c;
  }
  return Qv(a.aspect === "auto" ? Nd : a.aspect);
}
function Yj(a, s, u) {
  const c = a.fit_mode === "pad" || a.fit_mode === "trim" ? a.fit_mode : u.fitMode, d = a.output_width, f = a.output_height;
  if (typeof d != "number" || typeof f != "number" || rr(d, f) !== null)
    return { upscale: a.upscale_engine === "realesrgan", deliveredExact: !1, fitMode: c };
  const p = Gj(s, u), h = wS.find((g) => {
    const v = Zd(p, g === "1440p" ? 1440 : 1080);
    return v.width === d && v.height === f;
  });
  return h ? { upscale: !0, upscaleTarget: h, deliveredExact: !1, fitMode: c } : { upscale: !0, deliveredExact: !0, exactWidth: d, exactHeight: f, fitMode: c };
}
function Vj(a, s) {
  const u = a.advanced ?? {}, c = typeof u.output_fps == "number" ? u.output_fps : Ka, d = c > Ka, f = $j(a, s);
  return j0({
    ...s,
    imageArtifactId: a.input_image_artifact_id ?? null,
    prompt: a.prompt,
    durationSeconds: Jd(a.duration_seconds),
    ...f,
    seed: a.seed ?? s.seed,
    seedMode: "keep",
    overrides: Hj(a),
    rife: d,
    outputFps: d ? c : s.outputFps,
    upscaleTarget: u.upscale_target ?? s.upscaleTarget,
    ...Yj(u, f, s),
    seamMode: u.seam_mode ?? s.seamMode,
    joinMode: u.join_mode ?? Pd,
    extendContextFrames: u.extend_context_frames ?? s.extendContextFrames,
    extendContextTiling: u.extend_context_tiling ?? (u.join_mode === "extend" ? u0 : s.extendContextTiling),
    attentionBackend: u.attention_backend ?? r0,
    refineCompile: u.refine_compile ?? !1,
    colorLock: u.color_lock ?? s.colorLock,
    knobs: {
      keyframeStrength: u.keyframe_strength,
      referenceStrength: u.reference_strength,
      stillSpanFrames: u.still_span_frames,
      sampler: u.sampler,
      stage2Sampler: u.stage2_sampler,
      eta: u.eta,
      sNoise: u.s_noise,
      keepResidentBlocks: u.keep_resident_blocks,
      keepResidentBlocksStage2: u.keep_resident_blocks_stage2
    }
  });
}
var T0 = "_18tn8m30", Xj = "_18tn8m31", Qj = "_18tn8m32", Kj = "_18tn8m33", Fj = "_18tn8m34", Zj = "_18tn8m35", Ij = "_18tn8m36", Jj = "_18tn8m37", Wj = "_18tn8m38", Mi = "_18tn8m39", Xt = "_18tn8m3a", Gt = "_18tn8m3b", Tt = "_18tn8m3c", Ya = "_18tn8m3d", Pj = "_18tn8m3e", eN = "_18tn8m3f", tN = "_18tn8m3g _18tn8m3f", R0 = "_18tn8m3h _18tn8m3f", Ve = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, nN = "_18tn8m3p", aN = "_18tn8m3q", Ni = "_18tn8m3r", Ia = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, lN = "_18tn8m3y", sN = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, w0 = "_18tn8m312", ms = "_18tn8m313", iN = "mdhfsr0", uN = "mdhfsr1", rN = "mdhfsr2", cN = "mdhfsr3", Qg = "mdhfsr7", oN = "mdhfsr8", dN = "mdhfsr9", fN = "mdhfsra", mN = "mdhfsrb", hN = "mdhfsrc", pN = "mdhfsrd", gN = "mdhfsre", vN = "mdhfsrf", xN = "mdhfsrg";
function $a({
  label: a,
  hint: s,
  value: u,
  min: c,
  max: d,
  step: f,
  profileValue: p,
  format: h = (v) => String(v),
  onChange: g
}) {
  const v = y.useId(), b = y.useId(), S = u !== p, _ = `${(u - c) / (d - c) * 100}%`;
  return /* @__PURE__ */ i.jsxs("div", { className: dN, children: [
    /* @__PURE__ */ i.jsxs("div", { className: fN, children: [
      /* @__PURE__ */ i.jsx("label", { className: Xt, htmlFor: v, children: a }),
      /* @__PURE__ */ i.jsx("output", { htmlFor: v, className: `${Tt} ${S ? hN : mN}`, children: h(u) })
    ] }),
    /* @__PURE__ */ i.jsx(
      "input",
      {
        id: v,
        className: vN,
        style: { "--fill": _ },
        type: "range",
        min: c,
        max: d,
        step: f,
        value: u,
        "aria-valuetext": h(u),
        "aria-describedby": b,
        onChange: (T) => g(Number(T.target.value))
      }
    ),
    /* @__PURE__ */ i.jsx("span", { className: gN, id: b, children: s }),
    /* @__PURE__ */ i.jsxs("span", { className: `${Tt} ${pN}`, children: [
      "recommended ",
      h(p)
    ] })
  ] });
}
var yN = "_1qvk5k60", bN = "_1qvk5k61", _N = "_1qvk5k62", SN = "_1qvk5k63", jN = "_1qvk5k64", NN = "_1qvk5k65", EN = "_1qvk5k66", TN = "_1qvk5k67", RN = "_1qvk5k68", wN = "_1qvk5k69", CN = { ready: "_1qvk5k6a", pending: "_1qvk5k6b", running: "_1qvk5k6c", done: "_1qvk5k6d" }, MN = "_1qvk5k6e", AN = { ready: "_1qvk5k6f", pending: "_1qvk5k6g", running: "_1qvk5k6h", done: "_1qvk5k6i" };
function qe({ name: a }) {
  return /* @__PURE__ */ i.jsx("span", { className: `material-symbols-outlined ${Xj}`, "aria-hidden": "true", children: a });
}
function Ai({ index: a, title: s, aside: u, children: c }) {
  const d = y.useId();
  return /* @__PURE__ */ i.jsxs("section", { className: Zj, "aria-labelledby": d, children: [
    /* @__PURE__ */ i.jsxs("header", { className: Ij, children: [
      /* @__PURE__ */ i.jsxs("h2", { className: Jj, id: d, children: [
        /* @__PURE__ */ i.jsx("span", { className: Wj, "aria-hidden": "true", children: a }),
        s
      ] }),
      u
    ] }),
    c
  ] });
}
function jn({
  label: a,
  options: s,
  value: u,
  onChange: c,
  disabled: d = !1
}) {
  const f = (h, g, v) => {
    const b = (h + g + s.length) % s.length, S = s[b];
    S !== void 0 && (c(S.value), v?.children[b]?.focus());
  }, p = Math.max(
    0,
    s.findIndex((h) => h.value === u)
  );
  return /* @__PURE__ */ i.jsx("div", { className: nN, role: "radiogroup", "aria-label": a, "aria-disabled": d, children: s.map((h, g) => /* @__PURE__ */ i.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": h.value === u,
      tabIndex: g === p ? 0 : -1,
      className: aN,
      disabled: d,
      onClick: () => c(h.value),
      onKeyDown: (v) => {
        v.key === "ArrowRight" || v.key === "ArrowDown" ? (v.preventDefault(), f(g, 1, v.currentTarget.parentElement)) : (v.key === "ArrowLeft" || v.key === "ArrowUp") && (v.preventDefault(), f(g, -1, v.currentTarget.parentElement));
      },
      children: h.label
    },
    String(h.value)
  )) });
}
function zd({ label: a, description: s, checked: u, onChange: c }) {
  const d = y.useId();
  return /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": u,
      "aria-describedby": s ? d : void 0,
      className: yN,
      onClick: () => c(!u),
      children: [
        /* @__PURE__ */ i.jsx("span", { className: bN, "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("span", { className: _N }) }),
        /* @__PURE__ */ i.jsxs("span", { className: SN, children: [
          /* @__PURE__ */ i.jsx("span", { className: jN, children: a }),
          s ? /* @__PURE__ */ i.jsx("span", { className: NN, id: d, children: s }) : null
        ] })
      ]
    }
  );
}
const DN = { warn: "warning", error: "error", info: "info" };
function Fa({ tone: a, icon: s, children: u }) {
  return /* @__PURE__ */ i.jsxs("div", { className: `${lN} ${sN[a]}`, role: a === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ i.jsx(qe, { name: s ?? DN[a] }),
    /* @__PURE__ */ i.jsx("div", { children: u })
  ] });
}
function C0({ ranges: a, states: s }) {
  const u = a.length <= n0;
  return /* @__PURE__ */ i.jsx("ol", { className: EN, "aria-hidden": u ? void 0 : !0, "aria-label": "Timeline", children: a.map((c, d) => {
    const f = s?.[d] ?? "ready";
    return /* @__PURE__ */ i.jsxs("li", { className: `${TN} ${u ? RN : ""}`, style: { flexGrow: c.seconds }, "data-state": f, children: [
      /* @__PURE__ */ i.jsx("span", { className: `${wN} ${CN[f]}` }),
      u ? /* @__PURE__ */ i.jsx("span", { className: `${MN} ${AN[f]}`, "aria-label": c.ariaLabel, children: c.label }) : null
    ] }, c.index);
  }) });
}
const Kg = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], ON = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], zN = [
  { value: "native", label: "Native (BF16)" },
  { value: "sage_refine", label: "Sage · refine only" },
  { value: "sage", label: "Sage · full" },
  { value: "sol_refine", label: "Sol · refine only (default)" }
], Pu = (a) => a.toFixed(2), Fg = (a) => a < 0 ? "all" : String(a);
function kN({ value: a, onChange: s }) {
  const u = y.useId(), [c, d] = y.useState(!1), f = Uj(a), p = a.joinMode === "extend", h = (g, v) => s({ knobs: { ...a.knobs, [g]: v } });
  return /* @__PURE__ */ i.jsxs("section", { className: iN, "aria-labelledby": `${u}-h`, children: [
    /* @__PURE__ */ i.jsx("h2", { className: w0, id: `${u}-h`, children: /* @__PURE__ */ i.jsxs("button", { type: "button", className: uN, "aria-expanded": c, "aria-controls": u, onClick: () => d((g) => !g), children: [
      /* @__PURE__ */ i.jsx("span", { className: rN, children: "Advanced" }),
      /* @__PURE__ */ i.jsxs("span", { className: Ni, title: `Preset ${ji}`, children: [
        /* @__PURE__ */ i.jsx("span", { className: Ia[f ? "ok" : "idle"], "aria-hidden": "true" }),
        f ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ i.jsx(qe, { name: c ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ i.jsxs("div", { id: u, className: cN, hidden: !c, children: [
      /* @__PURE__ */ i.jsxs("p", { className: Gt, children: [
        "The recommended recipe (preset ",
        /* @__PURE__ */ i.jsx("span", { className: Tt, children: ji }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: Qg, children: [
        /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
          /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Range seam" }),
          /* @__PURE__ */ i.jsx(
            jn,
            {
              label: "Range seam",
              options: ON,
              value: p0(a),
              disabled: p,
              onChange: (g) => s({ seamMode: g })
            }
          ),
          p ? /* @__PURE__ */ i.jsx("p", { className: Gt, children: "Best and Balanced joins always cut: the next range already continues the motion. RIFE bridge applies to Fast joins." }) : null
        ] }),
        /* @__PURE__ */ i.jsx(
          zd,
          {
            label: "Color lock",
            description: "Match each range's color to the first frame.",
            checked: a.colorLock,
            onChange: (g) => s({ colorLock: g })
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
        /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Attention" }),
        /* @__PURE__ */ i.jsx(jn, { label: "Attention", options: zN, value: a.attentionBackend, onChange: (g) => s({ attentionBackend: g }) }),
        /* @__PURE__ */ i.jsx("p", { className: Gt, children: "Sage refine and Sol apply only during refinement. Sol uses experimental sparse video attention; compare detail and motion. Unsupported attention falls back to Native." })
      ] }),
      /* @__PURE__ */ i.jsx(
        zd,
        {
          label: "Compile refinement",
          description: "Compile repeated refinement operations. The first compile can be slow; unavailable compilers use eager execution.",
          checked: a.refineCompile,
          onChange: (g) => s({ refineCompile: g })
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: Qg, children: [
        /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
          /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Stage 1 sampler" }),
          /* @__PURE__ */ i.jsx(jn, { label: "Stage 1 sampler", options: Kg, value: a.knobs.sampler, onChange: (g) => h("sampler", g) })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
          /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Stage 2 sampler" }),
          /* @__PURE__ */ i.jsx(jn, { label: "Stage 2 sampler", options: Kg, value: a.knobs.stage2Sampler, onChange: (g) => h("stage2Sampler", g) })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: oN, children: [
        p ? /* @__PURE__ */ i.jsx($a, { label: "Context frames", hint: "Frames of the previous range each join continues from. More context = steadier look, slower.", value: a.extendContextFrames, min: o0, max: d0, step: Od, profileValue: dt.extendContextFrames, onChange: (g) => s({ extendContextFrames: g }) }) : null,
        /* @__PURE__ */ i.jsx($a, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: a.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: An.keyframeStrength, format: Pu, onChange: (g) => h("keyframeStrength", g) }),
        /* @__PURE__ */ i.jsx($a, { label: "Reference strength", hint: "Extra pull toward the seed image across the video. Higher = steadier look, less motion.", value: a.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: An.referenceStrength, format: Pu, onChange: (g) => h("referenceStrength", g) }),
        /* @__PURE__ */ i.jsx($a, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: a.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: An.stillSpanFrames, onChange: (g) => h("stillSpanFrames", g) }),
        /* @__PURE__ */ i.jsx($a, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: a.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: An.eta, format: Pu, onChange: (g) => h("eta", g) }),
        /* @__PURE__ */ i.jsx($a, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: a.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: An.sNoise, format: Pu, onChange: (g) => h("sNoise", g) }),
        /* @__PURE__ */ i.jsx($a, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: a.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: An.keepResidentBlocks, format: Fg, onChange: (g) => h("keepResidentBlocks", g) }),
        /* @__PURE__ */ i.jsx($a, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: a.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: An.keepResidentBlocksStage2, format: Fg, onChange: (g) => h("keepResidentBlocksStage2", g) })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: xN, children: [
        /* @__PURE__ */ i.jsx("p", { className: Gt, children: "Reset restores every setting in this panel, and the Best recipe. Seed lives under Length and seed." }),
        /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, "aria-disabled": f, onClick: f ? void 0 : () => s(kj), children: [
          /* @__PURE__ */ i.jsx(qe, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const Zg = 5, M0 = 6e4, UN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function Dn(a) {
  const s = Math.max(1, Math.round(a));
  if (s < 60) return `${s} min`;
  const u = Math.round(s / Zg) * Zg, c = Math.floor(u / 60), d = u % 60;
  return d === 0 ? `${c} h` : `${c} h ${d} min`;
}
function ds(a) {
  return (a.low + a.high) / 2;
}
function kd(a, s) {
  return a.getFullYear() === s.getFullYear() && a.getMonth() === s.getMonth() && a.getDate() === s.getDate();
}
function Nr(a, s) {
  const u = new Date(a), c = new Date(a + Math.max(0, s) * M0), d = `${String(c.getHours()).padStart(2, "0")}:${String(c.getMinutes()).padStart(2, "0")}`;
  if (kd(u, c)) return d;
  const f = new Date(u.getFullYear(), u.getMonth(), u.getDate() + 1);
  return kd(f, c) ? `tomorrow ${d}` : `${UN[c.getDay()]} ${d}`;
}
function A0(a, s) {
  const u = s && s.high > 0 ? ` incl. ≈ ${Dn(ds(s))} finishing` : "";
  return `≈ ${Dn(ds(a))}${u}`;
}
function D0(a, s, u) {
  return `${A0(a, u)} · done ≈ ${Nr(s, ds(a))}`;
}
function O0(a, s) {
  const u = a / M0;
  return `~${Dn(u)} left · done ≈ ${Nr(s, u)}`;
}
function tf(a) {
  return a.high <= 0 ? "+0 min" : a.low <= 0 ? `+≤${Dn(a.high)}` : a.low === a.high ? `+${Dn(a.high)}` : a.high < 60 ? `+${a.low}–${a.high} min` : `+${Dn(a.low)}–${Dn(a.high)}`;
}
const BN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function qN(a, s) {
  const u = Date.parse(a);
  if (!Number.isFinite(u)) return "";
  const c = Nr(u, 0), d = new Date(u);
  return kd(d, new Date(s)) ? c : `${BN[d.getMonth()]} ${d.getDate()} ${c}`;
}
var LN = "var(--ts352b0)", HN = "ts352b1", ld = "ts352b3", z0 = "ts352b4", $N = "ts352b5", Ig = "ts352b6", Jg = "ts352b7", GN = "ts352b8", YN = "ts352b9", VN = "ts352ba _18tn8m3h _18tn8m3f", XN = "ts352bb", QN = "ts352bc", KN = "ts352be", FN = "ts352bf", ZN = "ts352bg", IN = "ts352bh", JN = "ts352bi", WN = "ts352bj", PN = "ts352bl", eE = "ts352bm", tE = "ts352bn", nE = "ts352bo", aE = "ts352bp", lE = "ts352bq", sE = "ts352br", iE = "ts352bs", uE = "ts352bt", rE = "ts352bu", cE = "ts352bv", oE = "ts352bw", k0 = "ts352bx", U0 = "ts352by", B0 = "ts352bz", q0 = "ts352b10", dE = "ts352b11", fE = "ts352b12", mE = "ts352b14", hE = "ts352b16", pE = "ts352b17";
function gE(a) {
  return a === "sides" ? "the sides" : "the top and bottom";
}
function vE(a, s) {
  return s === "pad" ? "Adds bars, nothing is cut." : `Trims ${Jv(a.fraction)} from ${gE(a.axis)}.`;
}
function xE(a, s) {
  const u = [];
  return a.upscaled && u.push({ label: "upscaled", dot: null }), a.fit && u.push(
    s === "pad" ? { label: "padded", dot: "idle" } : { label: `trims ~${Jv(a.fit.fraction)}`, dot: "warn" }
  ), u;
}
function cr(a) {
  return `${a.width}×${a.height}`;
}
function yE(a) {
  return `Renders at ${cr(a.render)} · delivered at ${cr(a)}`;
}
function bE(a) {
  const { render: s } = a;
  return a.upscaled ? null : a.width === s.width && a.height === s.height ? "Renders at this size, no upscale." : "Scaled down from the render, no upscale.";
}
function _E(a, s) {
  const u = (c, d) => ({
    value: c,
    label: `${d} · ${cr(Fd(a.aspect, c, s, a.customRatio))}`
  });
  return [u("standard", "Standard"), u("draft", "Draft")];
}
function SE(a) {
  return [
    { value: "auto", label: a ? `Match source · ${br(a)}` : "Match source" },
    ...Ri.map((u) => ({ value: u, label: u })),
    { value: "custom", label: "Custom" }
  ];
}
function er({ label: a, value: s, validate: u, onCommit: c, onError: d }) {
  const f = y.useId(), p = y.useId(), [h, g] = y.useState(String(s)), [v, b] = y.useState(null);
  y.useEffect(() => {
    g(String(s)), b(null);
  }, [s]), y.useEffect(() => d(v), [v, d]), y.useEffect(() => () => d(null), [d]);
  const S = () => {
    g(String(s)), b(null);
  }, _ = () => {
    const R = h.trim(), A = /^\d+$/.test(R) ? Number(R) : Number.NaN, V = Number.isNaN(A) ? `${a} needs a whole number.` : u(A);
    b(V), V === null && A !== s && c(A);
  }, T = h !== String(s) || v !== null;
  return /* @__PURE__ */ i.jsxs("div", { className: GN, children: [
    /* @__PURE__ */ i.jsx("label", { className: Xt, htmlFor: f, children: a }),
    /* @__PURE__ */ i.jsxs("div", { className: YN, children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          id: f,
          className: VN,
          type: "text",
          inputMode: "numeric",
          pattern: "[0-9]*",
          enterKeyHint: "done",
          autoComplete: "off",
          value: h,
          "aria-invalid": v !== null,
          "aria-describedby": v ? p : void 0,
          onChange: (R) => g(R.target.value),
          onFocus: (R) => R.currentTarget.select(),
          onBlur: _,
          onKeyDown: (R) => {
            R.key === "Enter" ? R.currentTarget.blur() : R.key === "Escape" && S();
          }
        }
      ),
      T ? /* @__PURE__ */ i.jsx("button", { type: "button", className: `${Ve.quiet} ${XN}`, onMouseDown: (R) => R.preventDefault(), onClick: S, children: "Revert" }) : null
    ] }),
    v ? /* @__PURE__ */ i.jsx("p", { className: QN, id: p, children: v }) : null
  ] });
}
function jE(a) {
  return mr.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > hi ? `Image exceeds the ${hi / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function NE(a) {
  const s = a.composedPath()[0];
  return s instanceof HTMLElement ? s.isContentEditable || s.tagName === "INPUT" || s.tagName === "TEXTAREA" : !1;
}
function EE(a, s) {
  const u = a.axis === "sides" ? "the sides" : "the top and bottom", c = s.aspect === "custom" ? "the custom shape" : s.aspect;
  return s.auto ? `Trims ${a.percent}% from ${u}. The viewfinder shows exactly what is kept.` : `Crops ${a.percent}% from ${u} to fill ${c}. Choose Match source to keep more of the image.`;
}
function TE(a, s, u) {
  return a ? "Uploading…" : s ? "Drop to use as the first frame" : u ? "Image attached · click to replace" : "Add a source image";
}
const RE = 5, L0 = 100;
function wE(a, s) {
  return { aspectRatio: `${a} / ${s}`, width: `min(100%, calc(${LN} * ${a / s}))` };
}
function Wg(a, s) {
  const u = `${s / 2 * L0}%`;
  return a === "sides" ? { top: 0, bottom: 0, left: u, right: u } : { left: 0, right: 0, top: u, bottom: u };
}
function H0({ axis: a, fraction: s, className: u, extra: c }) {
  const d = `${s / 2 * L0}%`, f = a === "sides";
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("span", { className: `${u} ${c[0]}`, style: f ? { width: d } : { height: d } }),
    /* @__PURE__ */ i.jsx("span", { className: `${u} ${c[1]}`, style: f ? { width: d } : { height: d } })
  ] });
}
function Pg({ axis: a, fraction: s }) {
  const c = a === "sides" ? [B0, q0] : [k0, U0];
  return /* @__PURE__ */ i.jsx(H0, { axis: a, fraction: s, className: oE, extra: c });
}
function CE({ axis: a, fraction: s }) {
  const u = a === "sides" ? [B0, q0] : [k0, U0];
  return /* @__PURE__ */ i.jsx(H0, { axis: a, fraction: s, className: hE, extra: u });
}
function ev(a, s, u) {
  const c = s.width / s.height, d = a.width / a.height;
  return u === "sides" ? 1 - d / c : 1 - c / d;
}
function ME({ frame: a, spec: s, fitMode: u, imageUrl: c, crop: d, source: f }) {
  const [p, h] = y.useState(null), g = c !== null && c !== p ? c : null, v = g !== null && f !== null && d?.axis ? { axis: d.axis, source: f } : null, b = s.fit !== null && u === "pad", S = v ? v.source : b ? s : a, _ = `Viewfinder ${a.width}×${a.height}${s.fit ? b ? ", bars added" : ", trimmed edges shaded" : ""}`, T = s.fit, R = T ? b ? /* @__PURE__ */ i.jsx(CE, { axis: ad(T, "pad"), fraction: T.fraction }) : /* @__PURE__ */ i.jsx(Pg, { axis: ad(T, "trim"), fraction: T.fraction }) : null;
  return /* @__PURE__ */ i.jsxs("div", { className: tE, children: [
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        className: `${nE} ${g ? "" : aE} ${b && !v ? lE : ""}`,
        style: wE(S.width, S.height),
        role: "img",
        "aria-label": _,
        children: [
          /* @__PURE__ */ i.jsx(
            "div",
            {
              className: `${sE} ${b && !v ? iE : ""}`,
              style: b && !v && T ? Wg(ad(T, "pad"), T.fraction) : void 0,
              children: g ? /* @__PURE__ */ i.jsx("img", { className: v ? pE : uE, src: g, alt: "", onError: () => h(g) }) : /* @__PURE__ */ i.jsxs("span", { className: rE, children: [
                /* @__PURE__ */ i.jsx("strong", { children: "Add a source image in 01" }),
                /* @__PURE__ */ i.jsx("span", { className: cE, children: "the frame shows here" })
              ] })
            }
          ),
          v ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
            /* @__PURE__ */ i.jsx(Pg, { axis: v.axis, fraction: ev(a, v.source, v.axis) }),
            /* @__PURE__ */ i.jsx("div", { className: mE, style: Wg(v.axis, ev(a, v.source, v.axis)), children: R })
          ] }) : R && !b && R,
          /* @__PURE__ */ i.jsx("span", { className: dE, "aria-hidden": "true" })
        ]
      }
    ),
    d?.axis ? /* @__PURE__ */ i.jsxs("div", { className: fE, children: [
      /* @__PURE__ */ i.jsxs("span", { className: Ni, children: [
        /* @__PURE__ */ i.jsx("span", { className: Ia[d.percent > RE ? "warn" : "ok"], "aria-hidden": "true" }),
        `crops ${d.percent}%`
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: Gt, children: EE(d, a) })
    ] }) : null
  ] });
}
const AE = [
  { value: "native", label: "Native" },
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "exact", label: "Exact" }
], DE = [
  { value: "trim", label: "Trim edges" },
  { value: "pad", label: "Pad" }
], OE = Id.map((a) => ({ value: a.id, label: `${a.label} · ${cr(a.size)}` }));
function zE(a) {
  const s = y.useRef({}), u = y.useCallback(
    (c) => (d) => {
      s.current = { ...s.current, [c]: d }, a(Object.values(s.current).find((f) => f) ?? null);
    },
    [a]
  );
  return {
    ratioW: y.useMemo(() => u("ratio-w"), [u]),
    ratioH: y.useMemo(() => u("ratio-h"), [u]),
    width: y.useMemo(() => u("width"), [u]),
    height: y.useMemo(() => u("height"), [u])
  };
}
function kE(a) {
  const { value: s, frame: u, spec: c, source: d, imageUrl: f, segmentCount: p, onChange: h, onInvalid: g } = a, v = zE(g), b = DS(s), S = BS(s), _ = d ? RS(u, d) : null, T = c.upscaled ? tf(i0(p, "upscale", {
    frame: u,
    delivered: c,
    outputFps: s.outputFps,
    rife: s.rife,
    upscaleTarget: s.upscaleTarget
  })) : null, R = s.upscale ? bE(c) : null;
  return /* @__PURE__ */ i.jsx(Ai, { index: "03", title: "Frame & size", children: /* @__PURE__ */ i.jsxs("div", { className: HN, children: [
    /* @__PURE__ */ i.jsx(ME, { frame: u, spec: c, fitMode: s.fitMode, imageUrl: f, crop: _, source: d }),
    /* @__PURE__ */ i.jsxs("div", { className: ld, children: [
      /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Named targets" }),
      /* @__PURE__ */ i.jsx(
        jn,
        {
          label: "Named targets",
          options: OE,
          value: S,
          onChange: (A) => {
            const V = Id.find((H) => H.id === A);
            V && h(US(V));
          }
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: ld, children: [
      /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Aspect" }),
      /* @__PURE__ */ i.jsx(
        jn,
        {
          label: "Aspect",
          options: SE(d),
          value: s.aspect,
          onChange: (A) => h(qS(s, A, u, d))
        }
      ),
      s.aspect === "auto" && !d ? /* @__PURE__ */ i.jsx("p", { className: Gt, children: "Match source uses 16:9 until you add an image." }) : null,
      s.aspect === "custom" ? /* @__PURE__ */ i.jsx("div", { className: $N, children: /* @__PURE__ */ i.jsxs("div", { className: Ig, children: [
        /* @__PURE__ */ i.jsx(
          er,
          {
            label: "Ratio width",
            value: s.customRatio.w,
            validate: (A) => _i(A, s.customRatio.h),
            onCommit: (A) => h(Bg(s, { w: A, h: s.customRatio.h })),
            onError: v.ratioW
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: Jg, "aria-hidden": "true", children: ":" }),
        /* @__PURE__ */ i.jsx(
          er,
          {
            label: "Ratio height",
            value: s.customRatio.h,
            validate: (A) => _i(s.customRatio.w, A),
            onCommit: (A) => h(Bg(s, { w: s.customRatio.w, h: A })),
            onError: v.ratioH
          }
        )
      ] }) }) : null
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: ld, children: [
      /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Render size" }),
      /* @__PURE__ */ i.jsx(
        jn,
        {
          label: "Render size",
          options: _E(s, d),
          value: s.tier,
          onChange: (A) => h({ tier: A })
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: z0, children: [
      /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Delivered size" }),
      /* @__PURE__ */ i.jsxs("div", { className: FN, children: [
        /* @__PURE__ */ i.jsx(
          jn,
          {
            label: "Delivered size",
            options: AE,
            value: b,
            onChange: (A) => h(HS(A, c))
          }
        ),
        T ? /* @__PURE__ */ i.jsxs("span", { className: KN, children: [
          T,
          /* @__PURE__ */ i.jsx("span", { className: ms, children: " of render time" })
        ] }) : null
      ] }),
      b === "exact" ? /* @__PURE__ */ i.jsxs("div", { className: Ig, children: [
        /* @__PURE__ */ i.jsx(
          er,
          {
            label: "Width",
            value: s.exactWidth,
            validate: (A) => rr(A, s.exactHeight),
            onCommit: (A) => h(qg(A, s.exactHeight)),
            onError: v.width
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: Jg, "aria-hidden": "true", children: "×" }),
        /* @__PURE__ */ i.jsx(
          er,
          {
            label: "Height",
            value: s.exactHeight,
            validate: (A) => rr(s.exactWidth, A),
            onCommit: (A) => h(qg(s.exactWidth, A)),
            onError: v.height
          }
        )
      ] }) : null,
      R ? /* @__PURE__ */ i.jsx("p", { className: Gt, children: R }) : null
    ] }),
    c.fit ? /* @__PURE__ */ i.jsx(UE, { spec: c, mode: s.fitMode, informational: S !== null, onChange: h }) : null,
    /* @__PURE__ */ i.jsx(BE, { spec: c, mode: s.fitMode })
  ] }) });
}
function UE({ spec: a, mode: s, informational: u, onChange: c }) {
  if (!a.fit) return null;
  const d = s === "trim" && !u;
  return /* @__PURE__ */ i.jsxs("div", { className: ZN, children: [
    /* @__PURE__ */ i.jsxs("p", { className: `${IN} ${d ? JN : WN}`, children: [
      d ? /* @__PURE__ */ i.jsx("span", { className: Ia.warn, "aria-hidden": "true" }) : null,
      vE(a.fit, s)
    ] }),
    /* @__PURE__ */ i.jsx(jn, { label: "Fit", options: DE, value: s, onChange: (f) => c({ fitMode: f }) })
  ] });
}
function BE({ spec: a, mode: s }) {
  const u = xE(a, s);
  return /* @__PURE__ */ i.jsxs("div", { className: z0, "aria-live": "polite", children: [
    /* @__PURE__ */ i.jsx("p", { className: PN, children: yE(a) }),
    u.length > 0 ? /* @__PURE__ */ i.jsx("div", { className: eE, children: u.map((c) => /* @__PURE__ */ i.jsxs("span", { className: Ni, children: [
      c.dot ? /* @__PURE__ */ i.jsx("span", { className: Ia[c.dot], "aria-hidden": "true" }) : null,
      c.label
    ] }, c.label)) }) : null
  ] });
}
var qE = "_1qj8d100", LE = "_1qj8d101", HE = "_1qj8d102", $E = "_1qj8d103", GE = "_1qj8d104", YE = "_1qj8d105", VE = "_1qj8d106", tv = "_1qj8d107", nv = "_1qj8d108";
const XE = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), QE = /* @__PURE__ */ new Set(["failed", "cancelled"]), KE = 1e3, FE = 2e3, nf = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), Ud = "nexus.ltx23.studio.activeRun";
function Bt(a) {
  return XE.has(a);
}
function ZE(a) {
  return a ? Bt(a.status) ? 0 : FE : KE;
}
function IE(a, s) {
  return a ? `ltx:studio:renders:${a}#${s}` : null;
}
function hs(a) {
  if (!QE.has(a.status)) return null;
  const s = [...a.segments].sort((u, c) => u.index - c.index).find((u) => u.status !== "completed");
  return s ? s.index : a.segments.length > 0 ? a.segment_count : null;
}
function Er(a, s) {
  return a >= s;
}
const $0 = "Finish video (re-stitch)";
function JE(a, s, u) {
  return Er(a, s) ? $0 : `Resume from ${u}`;
}
const WE = "Saved ranges expired; start a new render.";
function af(a) {
  return a === "completed" ? "ok" : a === "failed" ? "failed" : nf.has(a) ? "running" : "idle";
}
function Di(a) {
  return a.segments.find((s) => nf.has(s.status)) ?? a.segments.find((s) => s.status !== "completed");
}
function PE(a) {
  const s = a.started_at ? Date.parse(a.started_at) : Number.NaN, u = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(u) && u > s ? u - s : null;
}
function e2(a) {
  const s = a.segments.map((u) => u.completed_at ? Date.parse(u.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...s.filter(Number.isFinite));
}
function G0(a, s, u, c = 0) {
  if (Bt(a.status)) return null;
  const d = a.segment_count - a.completed_segments;
  if (d <= 0) {
    const b = e2(a), S = Number.isFinite(b) ? Math.max(0, s - b) : 0;
    return c > 0 ? Math.max(0, c - S) : null;
  }
  const f = a.segments.map(PE).filter((b) => b !== null), p = f.length > 0 ? f.reduce((b, S) => b + S, 0) / f.length : u, h = Di(a), g = h?.started_at ? Date.parse(h.started_at) : Number.NaN, v = Number.isFinite(g) ? Math.min(p, Math.max(0, s - g)) : 0;
  return d * p - v + c;
}
function t2(a, s) {
  if (!a?.started_at || !nf.has(a.status)) return null;
  const u = Date.parse(a.started_at);
  return Number.isFinite(u) ? Math.max(0, s - u) : null;
}
function Y0(a) {
  const s = a.post_fallbacks;
  return Array.isArray(s) ? s.filter((u) => typeof u == "string") : [];
}
function V0(a) {
  const s = a.current_step, u = a.total_steps;
  return typeof s == "number" && typeof u == "number" && u > 0 ? { step: s, total: u } : null;
}
function n2(a, s) {
  return a === "rife:unavailable" ? `RIFE unavailable — delivered at ${s.base_fps} fps` : a === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : a === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : a === "compile:eager" ? "Refinement compilation unavailable — using eager execution" : a === "attention:native" ? "Requested attention unavailable — using Native attention" : a.replace(/[:_]/g, " ");
}
function a2(a) {
  const s = a.tail_frame_url;
  return typeof s != "string" || s === "" ? null : a.completed_at ? `${s}${s.includes("?") ? "&" : "?"}v=${encodeURIComponent(a.completed_at)}` : s;
}
function l2(a) {
  const s = a ? hs(a) : null;
  return s === null ? { kind: "generate" } : { kind: "resume", index: s };
}
function s2(a, s) {
  const u = Y0(a), c = u.includes("rife:unavailable") ? a.base_fps : s?.fps ?? a.output_fps;
  return !s || u.includes("lanczos:failed") ? { width: a.width, height: a.height, fps: c } : { width: s.width, height: s.height, fps: c };
}
const i2 = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function X0(a, s) {
  const u = i2[a.status];
  if (u) return `${u} · ${s}`;
  const c = Za(a.segments ?? [])[Di(a)?.index ?? a.completed_segments]?.label;
  return c ? `[${c}] ${s}` : `Rendering · ${s}`;
}
function u2(a, s) {
  return a !== void 0 && s !== void 0 && !Bt(a) && Bt(s);
}
function r2(a) {
  const s = Date.parse(a.started_at ?? a.created_at), u = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(s) && Number.isFinite(u) && u > s ? u - s : null;
}
function c2() {
  try {
    return globalThis.localStorage?.getItem(Ud) ?? null;
  } catch {
    return null;
  }
}
function o2(a) {
  try {
    a === null ? globalThis.localStorage?.removeItem(Ud) : globalThis.localStorage?.setItem(Ud, a);
  } catch {
  }
}
function d2(a) {
  if (a.finalize) return "Every range finished; the final video did not complete. A new render starts over.";
  const s = a.finished > 0 ? `0:00–${a.from} kept` : "nothing finished yet";
  return `Stopped at ${a.range} · ${s}. A new render starts over; this one stays in Recent renders.`;
}
const av = "--generate-bar-h", f2 = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]), m2 = /* @__PURE__ */ new Set(["range", "checkbox", "radio", "file", "button", "submit", "reset", "color", "image"]);
function h2(a) {
  return !(a instanceof HTMLElement) || a instanceof HTMLInputElement && m2.has(a.type) ? !1 : f2.has(a.tagName) || a.isContentEditable;
}
function p2(a) {
  const [s, u] = y.useState(!1);
  return y.useEffect(() => {
    const c = a.current;
    if (!c || typeof ResizeObserver > "u") return;
    const d = c.getRootNode(), f = d instanceof ShadowRoot ? d.host : c.ownerDocument.documentElement, p = () => f.style.setProperty(av, `${Math.ceil(c.getBoundingClientRect().height)}px`);
    p();
    const h = new ResizeObserver(p);
    return h.observe(c), () => {
      h.disconnect(), f.style.removeProperty(av);
    };
  }, [a]), y.useEffect(() => {
    const c = a.current?.getRootNode(), d = c instanceof ShadowRoot ? c : document, f = (g) => {
      g.target instanceof Node && a.current?.contains(g.target) || u(h2(g.target));
    }, p = (g) => {
      const v = a.current;
      v && g.relatedTarget instanceof Node && v.contains(g.relatedTarget) || u(!1);
    }, h = (g) => {
      g.target instanceof Node && a.current?.contains(g.target) && u(!1);
    };
    return d.addEventListener("focusin", f), d.addEventListener("focusout", p), d.addEventListener("click", h), () => {
      d.removeEventListener("focusin", f), d.removeEventListener("focusout", p), d.removeEventListener("click", h);
    };
  }, [a]), s;
}
function g2(a, s) {
  return s ? s.blocked ?? d2(s) : a.length > 0 ? a.join(" · ") : "Ready to render";
}
function v2(a) {
  const { summary: s, eta: u, blockers: c, warning: d, submitting: f, resume: p, onGenerate: h, onResume: g } = a, v = y.useId(), b = y.useRef(null), S = p2(b), _ = c.length > 0 || f, T = (p ? p.blocked : c.length > 0) ? tv : YE;
  return /* @__PURE__ */ i.jsxs("div", { ref: b, className: `${qE} ${S ? LE : ""}`, "data-unstuck": S || void 0, children: [
    /* @__PURE__ */ i.jsxs("div", { className: HE, children: [
      /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${$E}`, children: s }),
      /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${GE}`, children: u }),
      /* @__PURE__ */ i.jsx("span", { id: v, className: T, "aria-live": "polite", children: g2(c, p) }),
      d ? /* @__PURE__ */ i.jsx("span", { className: tv, children: d }) : null
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: VE, children: p ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: Ve.ghost,
          "aria-disabled": _,
          "aria-describedby": v,
          onClick: _ ? void 0 : h,
          children: "Start new render"
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: nv,
          "aria-disabled": p.pending || p.blocked !== null,
          "aria-busy": p.pending,
          "aria-describedby": v,
          onClick: p.pending || p.blocked !== null ? void 0 : g,
          children: [
            /* @__PURE__ */ i.jsx(qe, { name: "play_arrow" }),
            p.pending ? "Resuming…" : p.finalize ? $0 : `Resume from ${p.from}`
          ]
        }
      )
    ] }) : /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        className: nv,
        "aria-disabled": _,
        "aria-describedby": v,
        "aria-busy": f,
        onClick: _ ? void 0 : h,
        children: [
          /* @__PURE__ */ i.jsx(qe, { name: "movie" }),
          f ? "Starting…" : "Generate"
        ]
      }
    ) })
  ] });
}
var x2 = "i0a4ui0", y2 = "i0a4ui1", b2 = "i0a4ui2", _2 = "i0a4ui3", S2 = "i0a4ui4", j2 = "i0a4ui5", N2 = "i0a4ui6", E2 = "i0a4ui7", T2 = "i0a4ui8", R2 = "i0a4ui9", w2 = "i0a4uia", C2 = "i0a4uib i0a4uia", M2 = "i0a4uid i0a4uia", A2 = "i0a4uie", D2 = "i0a4uif", O2 = "i0a4uig", z2 = "i0a4uih", k2 = "i0a4uii", U2 = "i0a4uij", B2 = "i0a4uik", lv = "i0a4uil", q2 = "i0a4uim";
function L2(a, s, u) {
  return a === "handoff" ? "fastest" : u ? "+0 min" : `${tf(s)} vs Fast`;
}
function H2({ recipe: a, segmentCount: s, extendCost: u, onChange: c }) {
  const d = y.useId(), f = s <= 1, p = Math.max(0, ri.indexOf(a)), h = (g, v, b) => {
    const S = (g + v + ri.length) % ri.length, _ = ri[S];
    _ !== void 0 && (c(_), b?.children[S]?.focus());
  };
  return /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
    /* @__PURE__ */ i.jsx("span", { className: Xt, id: d, children: "Recipe" }),
    /* @__PURE__ */ i.jsx("div", { className: k2, role: "radiogroup", "aria-labelledby": d, children: ri.map((g, v) => {
      const b = sj[g];
      return /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": g === a,
          tabIndex: v === p ? 0 : -1,
          className: U2,
          onClick: () => c(g),
          onKeyDown: (S) => {
            S.key === "ArrowRight" || S.key === "ArrowDown" ? (S.preventDefault(), h(v, 1, S.currentTarget.parentElement)) : (S.key === "ArrowLeft" || S.key === "ArrowUp") && (S.preventDefault(), h(v, -1, S.currentTarget.parentElement));
          },
          children: [
            /* @__PURE__ */ i.jsx("span", { className: B2, children: b.label }),
            /* @__PURE__ */ i.jsx("span", { className: lv, children: b.gloss }),
            /* @__PURE__ */ i.jsx("span", { className: q2, children: L2(g, u, f) }),
            b.hint ? /* @__PURE__ */ i.jsx("span", { className: lv, children: b.hint }) : null
          ]
        },
        g
      );
    }) }),
    f ? /* @__PURE__ */ i.jsx("p", { className: M2, children: `One range, nothing to join yet. Applies once the length passes ${fa} s.` }) : null
  ] });
}
const $2 = 45, sv = 60;
function G2({ durationSeconds: a, phases: s, now: u, onDuration: c, children: d }) {
  const f = s.total, p = y.useId(), h = y.useId(), g = y.useRef(null), [v, b] = y.useState(String(a)), [S, _] = y.useState(null);
  y.useEffect(() => b(String(a)), [a]);
  const T = Ci(a), R = Lg.includes(a) ? a : null, A = T.weightedSegments > 0 ? ds(s.segments) / T.weightedSegments : 0, V = v !== String(a), H = () => {
    const Z = JS(v, a);
    b(String(Z.value)), _(Z.note), Z.value !== a && c(Z.value);
  }, G = () => {
    b(String(a)), _(null), g.current?.focus();
  };
  return /* @__PURE__ */ i.jsxs(Ai, { index: "04", title: "Length & recipe", children: [
    /* @__PURE__ */ i.jsxs("div", { className: x2, children: [
      /* @__PURE__ */ i.jsx(
        jn,
        {
          label: "Length preset",
          options: Lg.map((Z) => ({ value: Z, label: `${Z} s` })),
          value: R,
          onChange: (Z) => {
            _(null), c(Z);
          }
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: y2, children: [
        /* @__PURE__ */ i.jsx("label", { className: Xt, htmlFor: p, children: "Custom" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: p,
            ref: g,
            className: `${R0} ${b2}`,
            type: "text",
            inputMode: "numeric",
            pattern: "[0-9]*",
            enterKeyHint: "done",
            autoComplete: "off",
            "aria-describedby": S ? h : void 0,
            "aria-invalid": S ? !0 : void 0,
            value: v,
            onChange: (Z) => {
              b(Z.target.value), _(null);
            },
            onFocus: (Z) => Z.currentTarget.select(),
            onBlur: H,
            onKeyDown: (Z) => {
              Z.key === "Enter" ? H() : Z.key === "Escape" && G();
            }
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: _2, children: "s" }),
        V ? /* @__PURE__ */ i.jsx("button", { type: "button", className: Ve.quiet, onMouseDown: (Z) => Z.preventDefault(), onClick: G, children: "Revert" }) : null
      ] })
    ] }),
    S ? /* @__PURE__ */ i.jsx("p", { className: A2, id: h, "aria-live": "polite", children: S }) : null,
    /* @__PURE__ */ i.jsx(C0, { ranges: T.ranges }),
    /* @__PURE__ */ i.jsx(Y2, { ranges: T.ranges }),
    /* @__PURE__ */ i.jsxs("dl", { className: S2, children: [
      /* @__PURE__ */ i.jsx(sd, { term: "length", value: wi(T.actualSeconds) }),
      /* @__PURE__ */ i.jsx(sd, { term: "est. render", value: `≈ ${Dn(ds(f))}`, strong: !0 }),
      s.finishing.high > 0 ? /* @__PURE__ */ i.jsx(sd, { term: "of which finishing", value: `≈ ${Dn(ds(s.finishing))}` }) : null
    ] }),
    f.high >= $2 || a > sv ? /* @__PURE__ */ i.jsxs(Fa, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ i.jsxs("strong", { children: [
        a > sv ? "Beyond the validated 60 s: " : "Long render: ",
        D0(f, u, s.finishing),
        "."
      ] }),
      " ",
      "Every 5 s of video takes about ",
      Dn(A),
      " on this frame",
      s.finishing.high > 0 ? "; RIFE and upscale then run once over the finished video" : "",
      ". The run continues on the host if you leave this page. Cancel any time; finished work is kept."
    ] }) : null,
    d
  ] });
}
function Y2({ ranges: a }) {
  const s = y.useId(), [u, c] = y.useState(!1), { visible: d, hidden: f } = IS(a);
  if (f === 0) return null;
  const p = u ? a : d;
  return /* @__PURE__ */ i.jsxs("ul", { id: s, className: D2, "aria-label": "Time ranges", children: [
    p.map((h, g) => /* @__PURE__ */ i.jsxs("li", { children: [
      /* @__PURE__ */ i.jsx("span", { "aria-label": h.ariaLabel, children: h.label }),
      !u && g === 0 ? /* @__PURE__ */ i.jsx("span", { className: O2, children: " …" }) : null
    ] }, h.index)),
    /* @__PURE__ */ i.jsx("li", { children: /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: z2,
        "aria-expanded": u,
        "aria-controls": s,
        onClick: () => c((h) => !h),
        children: u ? "show fewer" : `${f} more`
      }
    ) })
  ] });
}
function sd({ term: a, value: s, strong: u = !1 }) {
  return /* @__PURE__ */ i.jsxs("div", { className: j2, children: [
    /* @__PURE__ */ i.jsx("dt", { className: Mi, children: a }),
    /* @__PURE__ */ i.jsx("dd", { className: `${Tt} ${u ? E2 : N2}`, children: s })
  ] });
}
var V2 = "_1l01k6r0", X2 = "_1l01k6r1", iv = "_1l01k6r2", Q2 = "_1l01k6r3", K2 = "_1l01k6r4", F2 = "_1l01k6r5", id = "_1l01k6r6", lf = "_1l01k6r7", Z2 = "_1l01k6r8", ud = "_1l01k6r9", Q0 = "_1l01k6ra", I2 = "_1l01k6rb";
const K0 = "nexus.ltx23.studio.recentRuns", F0 = 8, J2 = 140, W2 = 40;
function sf(a, s = J2) {
  const u = a.trim().replace(/\s+/g, " ");
  return u.length <= s ? u : `${u.slice(0, s - 1).trimEnd()}…`;
}
function uv(a) {
  const s = a;
  return typeof s == "object" && s !== null && Number(s.width) > 0 && Number(s.height) > 0 ? { width: Number(s.width), height: Number(s.height) } : null;
}
function P2(a) {
  const s = a;
  if (typeof s != "object" || s === null || typeof s.id != "string" || s.id === "") return null;
  const u = uv(s.frame), c = uv(s.output), d = Number(s.output?.fps);
  return !u || !c || !(d > 0) ? null : {
    id: s.id,
    createdAt: typeof s.createdAt == "string" ? s.createdAt : "",
    prompt: typeof s.prompt == "string" ? sf(s.prompt) : "",
    seconds: Number(s.seconds) > 0 ? Number(s.seconds) : 0,
    frame: u,
    output: { ...c, fps: d },
    seed: Number.isInteger(s.seed) && Number(s.seed) >= 0 ? Number(s.seed) : null,
    thumb: typeof s.thumb == "string" && s.thumb.startsWith("data:image/") ? s.thumb : null
  };
}
function eT(a) {
  if (!Array.isArray(a)) return [];
  const s = /* @__PURE__ */ new Set();
  return a.flatMap((u) => {
    const c = P2(u);
    return !c || s.has(c.id) ? [] : (s.add(c.id), [c]);
  }).slice(0, F0);
}
function tT(a, s, u = F0) {
  return [s, ...a.filter((d) => d.id !== s.id)].sort((d, f) => f.createdAt.localeCompare(d.createdAt)).slice(0, u);
}
function nT(a) {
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
function aT(a, s, u) {
  return a.map((c) => c.id === s ? { ...c, ...u } : c);
}
function lT(a, s) {
  return a.filter((u) => u.id !== s);
}
function Z0() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function sT(a = Z0()) {
  try {
    const s = a?.getItem(K0);
    return s ? eT(JSON.parse(s)) : [];
  } catch {
    return [];
  }
}
function iT(a, s = Z0()) {
  try {
    s?.setItem(K0, JSON.stringify(a));
  } catch {
    return;
  }
}
function I0(a) {
  return a instanceof Error && /^404\b/.test(a.message);
}
function uT(a, s) {
  const u = (a?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, W2).replace(/^-+|-+$/g, ""), c = a?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", d = a && a.seconds > 0 ? `${Math.round(a.seconds)}s` : "", f = [u || "ltx25", /^\d{8}$/.test(c) ? c : "", d].filter(Boolean);
  return f.length > 1 ? `${f.join("-")}.mp4` : `ltx25-${s}.mp4`;
}
function rT({ notice: a, onUndo: s, onDismiss: u, undoDisabled: c = !1 }) {
  const d = a.prompt ? `“${sf(a.prompt, 60)}”` : a.runId;
  return /* @__PURE__ */ i.jsx(Fa, { tone: a.failure ? "warn" : "info", icon: a.failure ? "info" : "history", children: /* @__PURE__ */ i.jsxs("div", { className: I2, children: [
    /* @__PURE__ */ i.jsx("span", { children: a.failure ?? `Loaded the settings of ${d}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ i.jsxs("span", { className: lf, children: [
      a.previous ? /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, onClick: s, disabled: c, children: [
        /* @__PURE__ */ i.jsx(qe, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ i.jsx("button", { type: "button", className: Ve.icon, "aria-label": "Dismiss", onClick: u, children: /* @__PURE__ */ i.jsx(qe, { name: "close" }) })
    ] })
  ] }) });
}
function cT(a) {
  const s = Math.max(0, Math.round(a / 1e3)), u = Math.floor(s / 3600), c = Math.floor(s % 3600 / 60), d = s % 60;
  return u > 0 ? `${u}h ${String(c).padStart(2, "0")}m` : c > 0 ? `${c}m ${String(d).padStart(2, "0")}s` : `${d}s`;
}
function oT(a) {
  return a >= 1024 ? `${(a / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(a))} MB`;
}
function Ga(a) {
  return a instanceof Error ? a.message : String(a);
}
var dT = "kgbiw30", fT = "kgbiw31", mT = "kgbiw32", hT = "kgbiw33", pT = "kgbiw34", gT = "kgbiw35", vT = "kgbiw36";
const xT = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
];
function yT({ value: a, frame: s, spec: u, segmentCount: c, eta: d, onChange: f }) {
  const p = Ci(a.durationSeconds), h = tf(
    i0(c, "rife", {
      frame: s,
      delivered: u,
      outputFps: a.outputFps,
      upscale: u.upscaled,
      weightedSegments: p.weightedSegments
    })
  );
  return /* @__PURE__ */ i.jsxs(Ai, { index: "05", title: "Output", children: [
    /* @__PURE__ */ i.jsxs("div", { className: dT, children: [
      /* @__PURE__ */ i.jsx(
        zd,
        {
          label: "Frame interpolation",
          description: "RIFE lifts the native 24 fps to a smoother rate.",
          checked: a.rife,
          onChange: (g) => f({ rife: g })
        }
      ),
      /* @__PURE__ */ i.jsxs("span", { className: fT, children: [
        h,
        /* @__PURE__ */ i.jsx("span", { className: ms, children: " of render time" })
      ] }),
      a.rife ? /* @__PURE__ */ i.jsx(
        jn,
        {
          label: "Output frame rate",
          options: xT,
          value: a.outputFps,
          onChange: (g) => f({ outputFps: g })
        }
      ) : null
    ] }),
    /* @__PURE__ */ i.jsx(bT, { seconds: p.actualSeconds, spec: u, eta: d })
  ] });
}
function bT({ seconds: a, spec: s, eta: u }) {
  const c = mj(s, a), d = [
    ["resolution", `${s.width}×${s.height}`],
    ["frame rate", `${s.fps} fps`],
    ["length", wi(a)],
    ["est. size", `~${oT(c)}`],
    ["est. render time", u]
  ];
  return /* @__PURE__ */ i.jsxs("div", { className: mT, "aria-label": "Output specification", children: [
    /* @__PURE__ */ i.jsx("span", { className: hT, children: "final file" }),
    /* @__PURE__ */ i.jsx("dl", { className: pT, children: d.map(([f, p]) => /* @__PURE__ */ i.jsxs("div", { className: gT, children: [
      /* @__PURE__ */ i.jsx("dt", { className: ms, children: f }),
      /* @__PURE__ */ i.jsx("dd", { className: vT, children: p })
    ] }, f)) })
  ] });
}
var _T = "rkh4kr0", ST = "rkh4kr1", jT = "rkh4kr2", rv = "rkh4kr3", NT = "rkh4kr4", ET = "rkh4kr5", TT = "rkh4kr6", RT = "rkh4kr7", wT = "rkh4kr8", CT = "rkh4kr9", cv = "rkh4kra", ov = "rkh4krb";
const mi = "rtx50-ltx25-nvfp4", MT = `nexus.video.ltx23.${mi}`;
function AT(a, s, u, c) {
  return a?.in_flight || u ? "installing" : a === void 0 ? c ? "unknown" : "checking" : a.installed ? !s && c ? "unknown" : s && !s.healthy ? "degraded" : "ready" : "missing";
}
function DT() {
  const [a, s] = y.useState(!1), u = y.useRef(!1), c = y.useRef(!1), [d, f] = y.useState(!1), [p, h] = y.useState(null), { data: g, error: v, mutate: b } = dn(
    "ltx:runtime-profiles",
    () => Nt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: S, error: _, mutate: T } = dn(
    `profile-install:${mi}`,
    () => lr.status(mi),
    { refreshInterval: (H) => H?.in_flight ? 2e3 : 0 }
  ), R = y.useCallback(() => {
    u.current || S?.in_flight || c.current || (u.current = !0, s(!0), h(null), lr.start(mi).then(() => T()).catch((H) => h(H instanceof Error ? H.message : String(H))).finally(() => {
      u.current = !1, s(!1);
    }));
  }, [T, S?.in_flight]), A = y.useCallback(() => {
    c.current || u.current || S?.in_flight || (c.current = !0, f(!0), h(null), Promise.allSettled([b(), T()]).then((H) => {
      const G = H.find((Z) => Z.status === "rejected");
      G?.status === "rejected" && h(G.reason instanceof Error ? G.reason.message : String(G.reason));
    }).finally(() => {
      c.current = !1, f(!1);
    }));
  }, [b, T, S?.in_flight]), V = g?.find((H) => H.runtime_id === MT);
  return {
    state: AT(S, V, a, _ !== void 0 || v !== void 0),
    summary: V,
    install: S,
    actionError: p,
    startInstall: R,
    refreshing: d,
    refresh: A
  };
}
const OT = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, zT = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function kT({ readiness: a }) {
  const { state: s, install: u, summary: c, actionError: d, startInstall: f, refreshing: p, refresh: h } = a, g = u?.last_error ?? (s === "degraded" ? c?.status_message : null), v = u?.phase ?? null, b = u?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ i.jsxs("div", { className: TT, "aria-live": "polite", children: [
    /* @__PURE__ */ i.jsxs("div", { className: RT, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ia[zT[s]], "aria-hidden": "true" }),
      /* @__PURE__ */ i.jsx("span", { className: wT, children: OT[s] }),
      /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${CT}`, children: mi })
    ] }),
    s === "installing" && v ? /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${cv}`, children: v }) : null,
    s === "installing" && b ? /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${cv}`, children: b }) : null,
    g ? /* @__PURE__ */ i.jsx("span", { className: ov, children: g }) : null,
    d ? /* @__PURE__ */ i.jsx("span", { className: ov, children: d }) : null,
    s === "missing" ? /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, onClick: f, disabled: p, children: [
      /* @__PURE__ */ i.jsx(qe, { name: "download" }),
      "Install runtime and weights"
    ] }) : null,
    s === "unknown" || s === "degraded" || s === "missing" ? /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.quiet, onClick: h, disabled: p, "aria-busy": p, children: [
      /* @__PURE__ */ i.jsx(qe, { name: "refresh" }),
      p ? "Checking…" : "Refresh runtime status"
    ] }) : null
  ] });
}
var UT = "_10ipynx0", BT = "_10ipynx1", qT = "_10ipynx2", LT = "_10ipynx3", HT = "_10ipynx4", $T = "_10ipynx5", GT = "_10ipynx6", YT = "_10ipynx7", VT = "_10ipynx8", XT = "_10ipynx9", QT = "_10ipynxa", KT = "_10ipynxb", FT = "_10ipynxc", ZT = "_10ipynxd", IT = "_10ipynxf";
const JT = 5;
function dv(a, s, u) {
  const c = a.filter((f) => f.index !== s);
  return (u === "" ? c : [...c, { index: s, action: u }]).sort((f, p) => f.index - p.index);
}
function WT({
  overrides: a,
  segmentCount: s,
  ranges: u,
  fallbackPrompt: c,
  onChange: d
}) {
  const f = y.useId(), [p, h] = y.useState(() => a.length > 0), g = y.useRef([]), v = new Map(a.map((A) => [A.index, A.action])), b = a.filter((A) => A.index < s && A.action.trim() !== "").length, S = a.filter((A) => A.index >= s).length, _ = u ?? Ci(s * JT).ranges, T = _.map((A) => A.index), R = (A) => {
    h(!0), requestAnimationFrame(() => g.current[A]?.focus());
  };
  return /* @__PURE__ */ i.jsxs("div", { className: qT, children: [
    /* @__PURE__ */ i.jsxs("div", { className: LT, children: [
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: HT,
          "aria-expanded": p,
          "aria-controls": f,
          onClick: () => h((A) => !A),
          children: [
            /* @__PURE__ */ i.jsx(qe, { name: p ? "expand_less" : "expand_more" }),
            "Per-range prompts",
            /* @__PURE__ */ i.jsxs("span", { className: `${Tt} ${$T}`, children: [
              b,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ i.jsx("ol", { className: GT, "aria-label": "Time ranges; select one to edit its prompt", children: T.map((A) => /* @__PURE__ */ i.jsx("li", { className: YT, children: /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: `${VT} ${v.get(A)?.trim() ? XT : ""}`,
          "aria-label": `Prompt for ${_[A]?.label ?? ""}${v.get(A)?.trim() ? ", custom" : ""}`,
          onClick: () => R(A)
        }
      ) }, A)) })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { id: f, className: QT, hidden: !p, children: [
      T.map((A) => {
        const V = v.get(A) ?? "", H = _[A];
        return /* @__PURE__ */ i.jsxs("div", { className: `${KT} ${V.trim() ? FT : ""}`, children: [
          /* @__PURE__ */ i.jsx("label", { className: ZT, htmlFor: `${f}-${A}`, children: /* @__PURE__ */ i.jsx("span", { className: Tt, "aria-label": `Prompt for ${H?.ariaLabel ?? ""}`, children: H?.label }) }),
          /* @__PURE__ */ i.jsx(
            "input",
            {
              id: `${f}-${A}`,
              ref: (G) => {
                g.current[A] = G;
              },
              className: eN,
              value: V,
              placeholder: c.trim() ? "Follows the prompt" : "Prompt for this range",
              onChange: (G) => d(dv(a, A, G.target.value))
            }
          ),
          V ? /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: Ve.icon,
              "aria-label": `Clear prompt for ${H?.label ?? ""}`,
              onClick: () => d(dv(a, A, "")),
              children: /* @__PURE__ */ i.jsx(qe, { name: "backspace" })
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: IT, "aria-hidden": "true" })
        ] }, A);
      }),
      S > 0 ? /* @__PURE__ */ i.jsxs("p", { className: Gt, children: [
        S,
        " prompt",
        S === 1 ? "" : "s",
        " past the current length ",
        S === 1 ? "is" : "are",
        " kept but not rendered."
      ] }) : null
    ] })
  ] });
}
function PT({
  prompt: a,
  overrides: s,
  segmentCount: u,
  ranges: c,
  onPrompt: d,
  onOverrides: f,
  onSubmitShortcut: p,
  shortcutAction: h
}) {
  const g = y.useId(), v = y.useId();
  return /* @__PURE__ */ i.jsxs(Ai, { index: "02", title: "Direction", children: [
    /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
      /* @__PURE__ */ i.jsx("label", { className: Xt, htmlFor: g, children: "Prompt" }),
      /* @__PURE__ */ i.jsx(
        "textarea",
        {
          id: g,
          className: tN,
          value: a,
          "aria-describedby": v,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (b) => d(b.target.value),
          onKeyDown: (b) => {
            b.key === "Enter" && (b.ctrlKey || b.metaKey) && (b.preventDefault(), p());
          }
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: UT, children: [
        /* @__PURE__ */ i.jsx("p", { className: Gt, id: v, children: "Drives the whole video unless a time range below sets its own prompt." }),
        /* @__PURE__ */ i.jsxs("kbd", { className: BT, children: [
          "Ctrl/⌘ Enter · ",
          h
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i.jsx(
      WT,
      {
        overrides: s,
        segmentCount: u,
        ranges: c,
        fallbackPrompt: a,
        onChange: f
      }
    )
  ] });
}
const eR = 18e4, ar = { phase: "idle" };
function tR(a, s) {
  switch (s.type) {
    case "open":
      return a.phase === "idle" ? { phase: "confirming" } : a;
    case "keep":
      return a.phase === "confirming" || s.at !== void 0 && J0(a, s.at) ? ar : a;
    case "submit":
      return a.phase === "confirming" ? { phase: "sending", at: s.at } : a;
    case "accepted":
      return a.phase === "sending" ? { phase: "stopping", since: s.at } : a;
    case "rejected":
      return a.phase === "sending" ? { phase: "confirming", error: s.message } : a;
    case "terminal":
      return ar;
  }
}
function J0(a, s) {
  return a.phase === "stopping" && s - a.since >= eR;
}
function nR(a, s) {
  return a.phase === "sending" && s.phase === "confirming";
}
async function aR(a, s, u, c) {
  if (u.current) return !1;
  u.current = !0, s({ type: "submit", at: c() });
  try {
    const d = await a();
    return s(d === null ? { type: "accepted", at: c() } : { type: "rejected", message: d }), d === null;
  } finally {
    u.current = !1;
  }
}
function Tr(a, s = 1e3) {
  const [u, c] = y.useState(() => Date.now());
  return y.useEffect(() => {
    if (!a) return;
    c(Date.now());
    const d = window.setInterval(() => c(Date.now()), s);
    return () => window.clearInterval(d);
  }, [a, s]), u;
}
const lR = "Stopping… the current stage finishes first (up to ~1 min).", sR = "Still stopping — the worker is finishing a long stage.";
function iR(a) {
  return a === null ? "Nothing has finished yet, so nothing is kept." : `Everything up to ${a} is kept and you can resume from ${a} later.`;
}
function W0({ keptClock: a, state: s, onStop: u, onKeep: c }) {
  const d = y.useRef(null), f = y.useRef(null), p = y.useRef(s);
  y.useEffect(() => d.current?.focus(), []), y.useEffect(() => {
    nR(p.current, s) && f.current?.focus(), p.current = s;
  }, [s]);
  const h = Tr(s.phase === "stopping"), g = J0(s, h), v = s.phase === "sending" || s.phase === "stopping", b = s.phase === "confirming" ? s.error : void 0;
  return /* @__PURE__ */ i.jsxs("fieldset", { className: Z2, "aria-busy": v, children: [
    /* @__PURE__ */ i.jsx("legend", { className: ms, children: "Confirm cancel" }),
    /* @__PURE__ */ i.jsxs("p", { className: ud, children: [
      /* @__PURE__ */ i.jsx("strong", { children: "Stop this render now?" }),
      " ",
      iR(a)
    ] }),
    /* @__PURE__ */ i.jsx("output", { className: ud, "aria-live": "polite", children: s.phase === "stopping" ? lR : null }),
    g ? /* @__PURE__ */ i.jsx("p", { className: Q0, children: sR }) : null,
    b ? /* @__PURE__ */ i.jsxs("p", { className: ud, role: "alert", children: [
      "Cancel failed: ",
      b
    ] }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: lf, children: [
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          ref: f,
          type: "button",
          className: Ve.danger,
          disabled: v,
          "aria-busy": v,
          onClick: u,
          children: [
            /* @__PURE__ */ i.jsx(qe, { name: "stop_circle" }),
            v ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ i.jsx("button", { ref: d, type: "button", className: Ve.ghost, disabled: v && !g, onClick: c, children: g ? "Close" : "Keep rendering" })
    ] })
  ] });
}
function P0(a, s) {
  const [u, c] = y.useReducer(tR, ar), d = y.useRef(!1);
  y.useEffect(() => {
    s || c({ type: "terminal" });
  }, [s]);
  const f = y.useCallback(() => aR(a, c, d, Date.now), [a]), p = y.useCallback(() => c({ type: "open" }), []), h = y.useCallback(() => c({ type: "keep", at: Date.now() }), []);
  return { state: u, open: p, keep: h, stop: f };
}
const uR = 8, rR = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function cR(a, s) {
  const u = !Bt(a.status);
  return {
    id: a.id,
    prompt: a.prompt_excerpt || s?.prompt || "",
    status: a.status,
    completed: a.completed_segments,
    segments: a.segment_count,
    seconds: a.requested_duration_seconds,
    createdAt: a.created_at,
    thumb: s?.thumb ?? (a.input_image_artifact_id ? Gd(a.input_image_artifact_id) : null),
    legacy: !jr(a.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: u,
    resumable: rR.has(a.status) && a.segment_count > 0
  };
}
function oR(a, s) {
  const u = s?.kind === "ok" ? s.run : null;
  return {
    id: a.id,
    prompt: a.prompt,
    status: u?.status ?? null,
    completed: u?.completed_segments ?? 0,
    segments: u?.segment_count ?? 0,
    seconds: a.seconds,
    createdAt: a.createdAt,
    thumb: a.thumb,
    legacy: !!(u?.runtime_profile && !jr(u.runtime_profile)),
    missing: s?.kind === "missing",
    unreachable: s?.kind === "error",
    live: u ? !Bt(u.status) : !1,
    resumable: u ? hs(u) !== null : !1
  };
}
function dR(a, s) {
  return !s || s.id !== a.id ? a : {
    ...a,
    status: s.status,
    completed: s.completed_segments,
    segments: s.segment_count,
    live: !Bt(s.status),
    resumable: hs(s) !== null
  };
}
function fR(a) {
  if (a.missing) return "expired · no longer on the host";
  if (a.status === null) return a.unreachable ? "status unavailable" : "checking…";
  const s = t0(a.completed, a.segments, a.seconds), u = `${a.status.replace(/_/g, " ")}${a.resumable ? ` at ${s} · resumable` : ` · ${s}`}`;
  return a.legacy ? `${u} · view only` : u;
}
var mR = "_18llawu0", hR = "_18llawu1", pR = "_18llawu2", gR = "_18llawu3", fv = "_18llawu4", vR = "_18llawu5", xR = "_18llawu6", yR = "_18llawu7", bR = "_18llawu8";
const _R = 15e3, SR = 3e4;
async function jR(a) {
  const s = await Promise.all(
    a.map(async (u) => {
      try {
        return [u, { kind: "ok", run: await Nt.getRender(u) }];
      } catch (c) {
        return [u, I0(c) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(s);
}
function NR(a, s) {
  const u = s ? `${s.id}:${s.status}` : "", c = { revalidateOnFocus: !1, keepPreviousData: !0, shouldRetryOnError: !1 }, d = dn(`ltx:studio:history:${u}`, () => Nt.listRenders(uR), {
    ...c,
    refreshInterval: _R
  }), f = d.error !== void 0, p = f ? a.map((_) => _.id).filter((_) => _ !== s?.id) : [], h = dn(p.length > 0 ? `ltx:studio:recent:${p.join(",")}:${u}` : null, () => jR(p), {
    ...c,
    refreshInterval: SR
  }), g = new Map(a.map((_) => [_.id, _])), v = (_) => s?.id === _ ? { kind: "ok", run: s } : h.data?.[_], b = f ? a.map((_) => oR(_, v(_.id))) : (d.data?.runs ?? []).map((_) => cR(_, g.get(_.id))), S = f && !I0(d.error) ? `History unavailable (${Ga(d.error)}); showing renders started in this browser.` : null;
  return {
    rows: b.map((_) => dR(_, s)),
    source: f ? "local" : "server",
    note: S,
    refresh: () => {
      d.mutate(), h.mutate();
    }
  };
}
function ER({ studioRun: a, onOpen: s, savedRerun: u, rerunBlocker: c }) {
  const d = y.useId(), f = NR(a.recent, a.run), [p, h] = y.useState([]);
  if (f.rows.length === 0 && !f.note && !u.error && !u.pendingId) return null;
  const g = Date.now(), v = (b) => h((S) => S.filter((_) => _ !== b));
  return /* @__PURE__ */ i.jsxs("section", { className: mR, "aria-labelledby": d, children: [
    /* @__PURE__ */ i.jsx("h2", { id: d, className: `${Mi} ${w0}`, children: "Recent renders" }),
    /* @__PURE__ */ i.jsx("p", { className: Gt, children: "Rerun repeats the saved settings and seed. Your draft stays unchanged." }),
    f.note ? /* @__PURE__ */ i.jsx("p", { className: Gt, children: f.note }) : null,
    u.error ? /* @__PURE__ */ i.jsx(Fa, { tone: "error", children: u.error }) : null,
    u.pendingId ? /* @__PURE__ */ i.jsx("output", { className: Gt, children: "Starting a new render from saved settings…" }) : null,
    /* @__PURE__ */ i.jsx("ul", { className: hR, children: f.rows.map((b) => /* @__PURE__ */ i.jsxs("li", { className: bR, children: [
      /* @__PURE__ */ i.jsxs("div", { className: pR, children: [
        /* @__PURE__ */ i.jsx(RR, { row: b, current: b.id === a.runId, now: g, onOpen: () => s(b) }),
        !b.live && !b.missing && !b.legacy ? /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Rerun saved settings for ${b.prompt || b.id}`,
            title: c ?? "Rerun saved settings",
            disabled: c !== null || u.pendingId !== null,
            "aria-busy": u.pendingId === b.id,
            onClick: () => void u.rerun(b.id),
            children: /* @__PURE__ */ i.jsx(qe, { name: "replay" })
          }
        ) : null,
        b.live && b.id !== a.runId && !b.legacy ? /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Cancel ${b.prompt || b.id}`,
            onClick: () => h((S) => S.includes(b.id) ? S : [...S, b.id]),
            children: /* @__PURE__ */ i.jsx(qe, { name: "stop_circle" })
          }
        ) : null,
        f.source === "local" && b.id !== a.runId ? /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: Ve.icon,
            "aria-label": `Forget ${b.prompt || b.id}`,
            onClick: () => a.forget(b.id),
            children: /* @__PURE__ */ i.jsx(qe, { name: "close" })
          }
        ) : null
      ] }),
      p.includes(b.id) ? /* @__PURE__ */ i.jsx(TR, { row: b, refresh: f.refresh, onClose: () => v(b.id) }) : null
    ] }, b.id)) })
  ] });
}
function TR({ row: a, refresh: s, onClose: u }) {
  const { id: c } = a, d = y.useCallback(async () => {
    try {
      return await Nt.cancel(c), s(), null;
    } catch (g) {
      return Ga(g);
    }
  }, [c, s]), f = P0(d, a.live), { open: p, state: h } = f;
  return y.useEffect(() => p(), [p]), y.useEffect(() => {
    a.live || u();
  }, [a.live, u]), h.phase === "idle" ? null : /* @__PURE__ */ i.jsx(
    W0,
    {
      keptClock: a.completed > 0 ? t0(a.completed, a.segments, a.seconds) : null,
      state: h,
      onStop: () => void f.stop(),
      onKeep: () => {
        f.keep(), u();
      }
    }
  );
}
function RR({ row: a, current: s, now: u, onOpen: c }) {
  const d = s || a.missing, f = [
    s ? "watching" : null,
    fR(a),
    a.seconds > 0 ? `${Math.round(a.seconds)} s` : null,
    qN(a.createdAt, u)
  ];
  return /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      className: gR,
      "aria-current": s,
      "aria-disabled": d,
      title: a.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: d ? void 0 : c,
      children: [
        a.thumb ? /* @__PURE__ */ i.jsx("img", { className: fv, src: a.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ i.jsx("span", { className: fv, "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(qe, { name: "movie" }) }),
        /* @__PURE__ */ i.jsxs("span", { className: vR, children: [
          /* @__PURE__ */ i.jsx("span", { className: xR, children: a.prompt || "Untitled render" }),
          /* @__PURE__ */ i.jsx("span", { className: yR, children: f.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var wR = "_6rufpa0", CR = "_6rufpa1", MR = "_6rufpa2", AR = "_6rufpa3", DR = "_6rufpa4", OR = "_6rufpa5", zR = "_6rufpa6", kR = "_6rufpa7", UR = "_6rufpa8", BR = "_6rufpa9", qR = "_6rufpaa", LR = "_6rufpab", HR = "_6rufpac", $R = "_6rufpad", GR = "_6rufpae", YR = "_6rufpaf", VR = "_6rufpag", XR = "_6rufpai _6rufpah", ex = "_6rufpaj _6rufpah", QR = "_6rufpak", KR = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, FR = "_6rufpap", ZR = "_6rufpaq", IR = "_6rufpar", JR = "_6rufpas", WR = "_6rufpat", PR = "_6rufpau", ew = "_6rufpav", tw = "_6rufpaw", tx = "_6rufpax";
const nw = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function aw(a, s) {
  const u = Za(a.segments).map((c) => c.seconds);
  return JE(s, a.segment_count, Wd(u, s));
}
function lw(a) {
  const { run: s, studioRun: u, resumeIndex: c, notify: d, onToggleNotify: f, onFocusMonitor: p } = a, h = Bt(s.status), g = y.useRef(null), v = P0(u.cancel, !h);
  if (v.state.phase !== "idle" && !h)
    return /* @__PURE__ */ i.jsx(
      W0,
      {
        keptClock: s.completed_segments > 0 ? Wd(Za(s.segments).map((_) => _.seconds), s.completed_segments) : null,
        state: v.state,
        onStop: async () => {
          await v.stop() && p();
        },
        onKeep: () => {
          v.keep(), requestAnimationFrame(() => g.current?.focus());
        }
      }
    );
  const b = u.resumingIndex !== null, S = !h && d !== "unsupported";
  return c === null && h ? null : /* @__PURE__ */ i.jsxs("div", { className: lf, children: [
    c !== null ? /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        className: Ve.write,
        "aria-disabled": b,
        "aria-busy": b,
        onClick: b ? void 0 : () => void u.resume(c).then(p),
        children: [
          /* @__PURE__ */ i.jsx(qe, { name: "play_arrow" }),
          b ? "Resuming…" : aw(s, c)
        ]
      }
    ) : null,
    h ? null : /* @__PURE__ */ i.jsxs("button", { ref: g, type: "button", className: Ve.danger, onClick: v.open, children: [
      /* @__PURE__ */ i.jsx(qe, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    S ? /* @__PURE__ */ i.jsxs(
      "button",
      {
        type: "button",
        className: Ve.quiet,
        "aria-pressed": d === "on",
        "aria-disabled": d === "blocked",
        onClick: d === "blocked" ? void 0 : f,
        children: [
          /* @__PURE__ */ i.jsx(qe, { name: d === "on" ? "notifications_active" : "notifications" }),
          nw[d]
        ]
      }
    ) : null
  ] });
}
const nx = "This run did not record its settings, so it cannot be rerun.", sw = "This run uses the legacy LTX path and is view only in this studio.", iw = "The saved runtime is ambiguous. Only explicit LTX-2.5 requests can be rerun here.", uw = "The saved seed is unavailable, so this run cannot be repeated with the same settings.", rd = "The saved settings are incomplete or invalid, so this run cannot be rerun.", rw = "Wait for the original render to finish before rerunning its saved settings.";
function Bd(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Va(a) {
  return typeof a == "number" && Number.isFinite(a) && a > 0;
}
function ax(a) {
  if (!Bt(a.status)) return rw;
  if (a.runtime_profile && !jr(a.runtime_profile)) return sw;
  const s = a.request;
  if (s == null) return nx;
  if (!Bd(s)) return rd;
  if (s.runtime_profile !== N0) return iw;
  if (!Number.isSafeInteger(s.seed) || Number(s.seed) < 0) return uw;
  const u = s.advanced;
  if (u != null && !Bd(u)) return rd;
  const c = s.width ?? a.width, d = s.height ?? a.height;
  return typeof s.prompt != "string" || typeof s.quality_preset != "string" || !Va(s.duration_seconds) || !Va(c) || !Va(d) || !Va(a.output_fps) ? rd : null;
}
function cw(a, s = null) {
  const u = ax(a);
  if (u || !a.request) throw new Error(u ?? nx);
  const { deployment_id: c, ...d } = structuredClone(a.request), f = d, p = Bd(d.advanced) ? d.advanced : {}, h = { width: d.width ?? a.width, height: d.height ?? a.height };
  return {
    request: d,
    meta: {
      prompt: d.prompt,
      seconds: d.duration_seconds,
      frame: h,
      output: {
        width: Va(p.output_width) ? p.output_width : h.width,
        height: Va(p.output_height) ? p.output_height : h.height,
        fps: Va(f.output_fps) ? f.output_fps : Va(p.output_fps) ? p.output_fps : a.output_fps
      },
      seed: d.seed ?? null,
      thumbSource: s?.startsWith("data:image/") ? s : null
    }
  };
}
function ow(a) {
  let s = null;
  return {
    isPending: () => s !== null,
    cancel: () => {
      s?.abort(), s = null;
    },
    rerun: async (u) => {
      if (s) return !1;
      const c = a.blocked();
      if (c)
        return a.onState({ pendingId: null, error: c }), !1;
      const d = new AbortController();
      s = d, a.onState({ pendingId: u, error: null });
      let f = null, p = !1;
      try {
        const h = await a.getRun(u, d.signal);
        if (d.signal.aborted || s !== d) return !1;
        if (h?.id !== u) throw new Error("The host did not return the selected run's saved settings.");
        const g = cw(h, a.thumbForRun?.(u)), v = a.blocked();
        if (v) throw new Error(v);
        if (d.signal.aborted || s !== d) return !1;
        p = await a.submit(g.request, g.meta), p || (f = "Could not rerun the saved settings. Check the render monitor for details.");
      } catch (h) {
        if (d.signal.aborted || s !== d) return !1;
        f = `Could not rerun saved settings: ${Ga(h)}`;
      } finally {
        s === d && (s = null, a.onState({ pendingId: null, error: f }));
      }
      return p && !d.signal.aborted && a.onStarted?.(), p;
    }
  };
}
function dw({ run: a, recent: s, onReuseSeed: u, onLoadSettings: c, savedRerun: d, rerunBlocker: f }) {
  const p = s?.seconds || a.planned_duration_seconds || a.requested_duration_seconds, h = s?.frame ?? { width: a.width, height: a.height }, g = s?.seed ?? a.request?.seed ?? null, v = s?.prompt || a.request?.prompt || "", b = ax(a) ?? f;
  return /* @__PURE__ */ i.jsxs("div", { className: X2, children: [
    s?.thumb ? /* @__PURE__ */ i.jsx("img", { className: iv, src: s.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ i.jsx("span", { className: iv, "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(qe, { name: "image" }) }),
    /* @__PURE__ */ i.jsxs("div", { className: Q2, children: [
      /* @__PURE__ */ i.jsx("p", { className: K2, title: v || void 0, children: v || "Prompt not recorded for this run" }),
      /* @__PURE__ */ i.jsxs("span", { className: F2, children: [
        /* @__PURE__ */ i.jsx("span", { children: wi(p) }),
        /* @__PURE__ */ i.jsx("span", { children: `${h.width}×${h.height}` }),
        g !== null ? /* @__PURE__ */ i.jsx("span", { children: `seed ${g}` }) : null,
        g !== null && u ? /* @__PURE__ */ i.jsx("button", { type: "button", className: id, onClick: () => u(g), children: "Reuse this seed" }) : null,
        c ? /* @__PURE__ */ i.jsx("button", { type: "button", className: id, onClick: c, children: "Load settings" }) : null,
        Bt(a.status) ? /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: id,
            disabled: b !== null || d.pendingId !== null,
            "aria-busy": d.pendingId === a.id,
            title: b ?? "Start a new render; your draft stays unchanged",
            onClick: () => void d.rerun(a.id),
            children: d.pendingId === a.id ? "Starting rerun…" : "Rerun saved settings"
          }
        ) : null
      ] }),
      Bt(a.status) && b ? /* @__PURE__ */ i.jsx("p", { className: Gt, children: b }) : null
    ] })
  ] });
}
const mv = 8;
function fw(a, s) {
  y.useEffect(() => {
    const u = a.current;
    if (!u || s === null) return;
    const c = u.querySelector(`[data-seg="${s}"]`);
    if (!c) return;
    const d = u.getBoundingClientRect(), f = c.getBoundingClientRect();
    f.top < d.top ? u.scrollTop -= d.top - f.top + mv : f.bottom > d.bottom && (u.scrollTop += f.bottom - d.bottom + mv);
  }, [a, s]);
}
function mw({ url: a, label: s }) {
  const [u, c] = y.useState(!1);
  return u ? /* @__PURE__ */ i.jsx("span", { className: ex, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ i.jsx(
    "img",
    {
      className: XR,
      src: a,
      alt: s,
      title: s,
      width: 64,
      height: 36,
      loading: "lazy",
      decoding: "async",
      onError: () => c(!0)
    }
  );
}
function hw({ segments: a, resumeIndex: s, resumingIndex: u, focusIndex: c, onResume: d }) {
  const f = y.useRef(null);
  fw(f, c);
  const p = Za(a);
  return /* @__PURE__ */ i.jsx("ol", { ref: f, className: YR, "aria-label": "Time ranges", children: a.map((h) => {
    const g = p[h.index], v = af(h.status), b = h.index === s, S = a2(h);
    return /* @__PURE__ */ i.jsxs("li", { "data-seg": h.index, className: `${VR} ${KR[v]}`, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ia[v], "aria-hidden": "true" }),
      S ? /* @__PURE__ */ i.jsx(mw, { url: S, label: `Last frame of ${g?.label ?? "this range"}` }, S) : /* @__PURE__ */ i.jsx("span", { className: ex, "aria-hidden": "true" }),
      /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${FR}`, "aria-label": g?.ariaLabel, children: g?.label }),
      /* @__PURE__ */ i.jsx("span", { className: ZR, children: h.status.replace(/_/g, " ") }),
      b ? /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: Ve.ghost,
          "aria-disabled": u !== null,
          "aria-busy": u === h.index,
          onClick: u !== null ? void 0 : () => d(h.index),
          children: [
            /* @__PURE__ */ i.jsx(qe, { name: "play_arrow" }),
            u === h.index ? "Resuming…" : `Resume from ${g?.startLabel}`
          ]
        }
      ) : null
    ] }, h.index);
  }) });
}
function pw({ artifactId: a, fileName: s, spec: u, finished: c, notices: d = [], onEdit: f }) {
  const p = Tv(a);
  return /* @__PURE__ */ i.jsxs("figure", { className: IR, children: [
    d.length > 0 ? /* @__PURE__ */ i.jsx("div", { className: QR, children: d.map((h) => /* @__PURE__ */ i.jsx(Fa, { tone: "warn", children: h }, h)) }) : null,
    /* @__PURE__ */ i.jsx(
      "video",
      {
        className: JR,
        style: { aspectRatio: `${u.width} / ${u.height}` },
        src: p,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ i.jsxs("figcaption", { className: WR, children: [
      /* @__PURE__ */ i.jsxs("span", { className: PR, children: [
        /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${tw}`, children: s }),
        /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${ew}`, children: [`${u.width}×${u.height} · ${u.fps} fps`, c].filter(Boolean).join(" · ") })
      ] }),
      f ? /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, onClick: f, children: [
        /* @__PURE__ */ i.jsx(qe, { name: "video_settings" }),
        "Edit clip"
      ] }) : null,
      /* @__PURE__ */ i.jsxs("a", { className: Ve.accent, href: p, download: s, children: [
        /* @__PURE__ */ i.jsx(qe, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function gw(a) {
  const s = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  if (!Number.isFinite(s)) return null;
  const u = r2(a), c = `finished ${Nr(s, 0)}`;
  return u === null ? c : `${c} · took ${Dn(u / 6e4)}`;
}
function vw(a, s, u) {
  const c = s[s.length - 1]?.endS ?? 0;
  if (a.status === "completed") return { label: "length", value: `${Math.round(c)} s` };
  const d = u ?? Di(a)?.index ?? a.completed_segments, f = s[d]?.label ?? "finishing";
  return { label: Bt(a.status) ? "stopped at" : "now", value: f };
}
function xw(a, s) {
  const u = new Map(a.segments.map((c) => [c.index, af(c.status)]));
  return s.map((c) => {
    const d = u.get(c.index);
    return d === "ok" ? "done" : d === "running" ? "running" : "pending";
  });
}
function yw(a) {
  const { run: s, studioRun: u, estimate: c, signals: d, onFocusMonitor: f, onReuseSeed: p } = a, h = Bt(s.status), g = Tr(!h), v = Di(s), b = t2(v, g), S = G0(s, g, c.segmentMs, c.finishingMs), _ = V0(s), T = Y0(s).map((O) => n2(O, s)), R = s2(s, u.current?.output), A = s.status === "completed" && s.final_artifact_id ? s.final_artifact_id : null, V = hs(s), H = Math.max(0, Math.min(100, s.progress_percent)), G = Za(s.segments), Z = vw(s, G, V);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      dw,
      {
        run: s,
        recent: u.current,
        onReuseSeed: h ? p : void 0,
        onLoadSettings: a.onLoadSettings,
        savedRerun: a.savedRerun,
        rerunBlocker: a.rerunBlocker
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: kR, "aria-live": "polite", children: [
      /* @__PURE__ */ i.jsxs("span", { className: Ni, children: [
        /* @__PURE__ */ i.jsx("span", { className: Ia[bw(s.status)], "aria-hidden": "true" }),
        s.status.replace(/_/g, " ")
      ] }),
      s.restart_count > 0 ? /* @__PURE__ */ i.jsx("span", { className: Ni, children: `recovered ×${s.restart_count} (VRAM)` }) : null
    ] }),
    s.restart_count > 0 ? /* @__PURE__ */ i.jsxs("p", { className: Q0, children: [
      `The VRAM supervisor restarted the chain ${s.restart_count} of ${s.max_restart_count || s.restart_count} allowed times`,
      s.last_breach_reason ? `: ${s.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ i.jsxs("div", { className: UR, children: [
      /* @__PURE__ */ i.jsx("span", { className: BR, children: Z.label }),
      /* @__PURE__ */ i.jsx("span", { className: `${qR} ${LR}`, children: Z.value })
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: `${Tt} ${HR}`, children: [
      _ ? `step ${_.step}/${_.total}` : null,
      b !== null ? `${cT(b)} in this range` : null,
      S !== null ? O0(S, g) : null,
      `${A ? "delivered " : ""}${R.width}×${R.height} · ${R.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ i.jsx("progress", { className: ms, "aria-label": "Render progress", max: 100, value: Math.round(H) }),
    /* @__PURE__ */ i.jsx("div", { className: $R, "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("span", { className: GR, style: { width: `${Math.max(2, H)}%` } }) }),
    /* @__PURE__ */ i.jsx(C0, { ranges: G, states: xw(s, G) }),
    s.error_code ? /* @__PURE__ */ i.jsxs(Fa, { tone: "error", children: [
      /* @__PURE__ */ i.jsx("strong", { className: Tt, children: s.error_code }),
      " ",
      s.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ i.jsx(
      lw,
      {
        run: s,
        studioRun: u,
        resumeIndex: V,
        notify: d.notify,
        onToggleNotify: d.toggleNotify,
        onFocusMonitor: f
      }
    ),
    A ? /* @__PURE__ */ i.jsx(
      pw,
      {
        artifactId: A,
        fileName: uT(u.current, A),
        spec: R,
        finished: gw(s),
        notices: T,
        onEdit: a.onEditRun ? () => a.onEditRun?.(s.id) : void 0
      }
    ) : T.map((O) => /* @__PURE__ */ i.jsx(Fa, { tone: "warn", children: O }, O)),
    /* @__PURE__ */ i.jsx(
      hw,
      {
        segments: s.segments,
        resumeIndex: V,
        resumingIndex: u.resumingIndex,
        focusIndex: V ?? v?.index ?? null,
        onResume: (O) => void u.resume(O).then(f)
      }
    ),
    h ? /* @__PURE__ */ i.jsx("div", { className: tx, children: /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.quiet, onClick: u.dismiss, children: [
      /* @__PURE__ */ i.jsx(qe, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function bw(a) {
  if (a === "cancelled") return "idle";
  const s = af(a);
  return s === "idle" && !Bt(a) ? "running" : s;
}
function _w(a) {
  const { studioRun: s, plannedSegments: u, headingRef: c } = a, { run: d, runId: f, error: p } = s, h = y.useId();
  return /* @__PURE__ */ i.jsxs("aside", { className: wR, "aria-labelledby": h, children: [
    /* @__PURE__ */ i.jsxs("div", { className: CR, children: [
      /* @__PURE__ */ i.jsx("h2", { id: h, ref: c, tabIndex: -1, className: `${Mi} ${V2}`, children: "Render monitor" }),
      f ? /* @__PURE__ */ i.jsx("span", { className: `${Tt} ${MR}`, children: f }) : null
    ] }),
    d ? /* @__PURE__ */ i.jsx(
      yw,
      {
        run: d,
        studioRun: s,
        estimate: a.estimate,
        signals: a.signals,
        onFocusMonitor: a.onFocusMonitor,
        onReuseSeed: a.onReuseSeed,
        onLoadSettings: a.onLoadSettings,
        savedRerun: a.savedRerun,
        rerunBlocker: a.rerunBlocker,
        onEditRun: a.onEditRun
      }
    ) : /* @__PURE__ */ i.jsx(
      jw,
      {
        plannedSegments: u,
        plannedSeconds: a.plannedSeconds,
        carry: h0(a.joinMode, a.contextFrames),
        loading: f !== null && p === null
      }
    ),
    p ? /* @__PURE__ */ i.jsx(Fa, { tone: "error", children: p }) : null,
    f && !d && p ? /* @__PURE__ */ i.jsxs("div", { className: tx, children: [
      /* @__PURE__ */ i.jsx("button", { type: "button", className: Ve.ghost, onClick: s.refresh, disabled: s.refreshing, "aria-busy": s.refreshing, children: s.refreshing ? "Retrying…" : "Retry" }),
      /* @__PURE__ */ i.jsx("button", { type: "button", className: Ve.quiet, onClick: s.dismiss, children: "Clear" })
    ] }) : null
  ] });
}
function Sw(a, s, u) {
  return a <= 1 ? `The next run renders one ${wi(s)} range.` : `The next run renders in 5 s ranges, each ${u}.`;
}
function jw({ plannedSegments: a, plannedSeconds: s, carry: u, loading: c }) {
  return /* @__PURE__ */ i.jsxs("div", { className: AR, children: [
    /* @__PURE__ */ i.jsx("div", { className: DR, "aria-hidden": "true", children: Array.from({ length: a }, (d, f) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ i.jsx("span", { className: OR }, f)
    )) }),
    /* @__PURE__ */ i.jsx("p", { className: zR, children: c ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ i.jsx("p", { className: Gt, children: c ? "Fetching its status from the host." : Sw(a, s, u) })
  ] });
}
var Nw = "ozeyh60", Ew = "ozeyh61";
function Tw(a, s, u) {
  const c = Za(a.segments), d = hs(a);
  if (d !== null && Er(d, a.segment_count)) return `${a.status} · every range done · finish available`;
  if (d !== null) return `${a.status} at ${c[d]?.label ?? ""} · resumable`;
  const f = V0(a), p = G0(a, s, u.segmentMs, u.finishingMs);
  return [
    a.segment_count > 0 && a.completed_segments >= a.segment_count ? "finishing" : c[Di(a)?.index ?? a.completed_segments]?.label,
    f ? `step ${f.step}/${f.total}` : null,
    p !== null ? O0(p, s) : a.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function Rw({ run: a, estimate: s, onView: u }) {
  const c = a !== void 0 && !Bt(a.status), d = Tr(c);
  return !a || !(c || hs(a) !== null) ? null : /* @__PURE__ */ i.jsxs("div", { className: Nw, children: [
    /* @__PURE__ */ i.jsx("span", { className: Ia[c ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ i.jsx("span", { className: Ew, children: Tw(a, d, s) }),
    /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, onClick: u, children: [
      /* @__PURE__ */ i.jsx(qe, { name: "south" }),
      "View"
    ] })
  ] });
}
const ww = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function Cw(a, s) {
  return a === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${s}).` : "The same seed with the same settings reproduces the same shot.";
}
function Mw({ value: a, onChange: s }) {
  const u = y.useId(), c = y.useId(), [d, f] = y.useState(String(a.seed));
  y.useEffect(() => f(String(a.seed)), [a.seed]);
  const p = pj(d), h = p === null, g = a.seedMode === "new", v = () => {
    p === null ? f(String(a.seed)) : p !== a.seed && s({ seed: p });
  };
  return /* @__PURE__ */ i.jsxs("div", { className: T2, children: [
    /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
      /* @__PURE__ */ i.jsx("label", { className: Xt, htmlFor: u, children: "Seed" }),
      /* @__PURE__ */ i.jsxs("div", { className: Pj, children: [
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: u,
            className: `${R0} ${R2}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: d,
            disabled: g,
            "aria-invalid": h,
            "aria-describedby": c,
            onChange: (b) => f(b.target.value),
            onBlur: v,
            onKeyDown: (b) => {
              b.key === "Enter" && v();
            }
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: Ve.ghost,
            disabled: g,
            onClick: () => s({ seed: y0() }),
            children: [
              /* @__PURE__ */ i.jsx(qe, { name: "casino" }),
              "Randomize"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: Ya, children: [
      /* @__PURE__ */ i.jsx("span", { className: Xt, children: "Each render" }),
      /* @__PURE__ */ i.jsx(
        jn,
        {
          label: "Seed for each render",
          options: ww,
          value: a.seedMode,
          onChange: (b) => s({ seedMode: b })
        }
      )
    ] }),
    /* @__PURE__ */ i.jsx("p", { id: c, className: h && !g ? C2 : w2, children: h && !g ? `Use a whole number from 0 to ${Sr}.` : Cw(a.seedMode, a.seed) })
  ] });
}
var Aw = "_1qpxnsx0", Dw = "_1qpxnsx1", Ow = "_1qpxnsx2", zw = "_1qpxnsx3", kw = "_1qpxnsx4", Uw = "_1qpxnsx5", Bw = "_1qpxnsx6", qw = "_1qpxnsx7", Lw = "_1qpxnsx8", Hw = "_1qpxnsx9";
const lx = "nexus.ltx23.studio.source", $w = 480;
function Rr(a) {
  if (a === null) return null;
  try {
    const s = globalThis.localStorage?.getItem(lx), u = s ? JSON.parse(s) : null;
    return u?.artifactId === a && typeof u.dataUrl == "string" ? u : null;
  } catch {
    return null;
  }
}
function Gw(a) {
  try {
    globalThis.localStorage?.setItem(lx, JSON.stringify(a));
  } catch {
  }
}
async function Yw(a) {
  const s = await createImageBitmap(a), u = Math.min(1, $w / Math.max(s.width, s.height)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(s.width * u)), c.height = Math.max(1, Math.round(s.height * u)), c.getContext("2d")?.drawImage(s, 0, 0, c.width, c.height);
  const d = { dataUrl: c.toDataURL("image/jpeg", 0.82), width: s.width, height: s.height };
  return s.close(), d;
}
function Vw(a, s) {
  return new Promise((u) => {
    const c = new Image();
    c.onload = () => {
      const d = Math.min(1, s / Math.max(c.naturalWidth, c.naturalHeight, 1)), f = document.createElement("canvas");
      f.width = Math.max(1, Math.round(c.naturalWidth * d)), f.height = Math.max(1, Math.round(c.naturalHeight * d));
      const p = f.getContext("2d");
      if (!p) return u(null);
      p.drawImage(c, 0, 0, f.width, f.height), u(f.toDataURL("image/jpeg", 0.72));
    }, c.onerror = () => u(null), c.src = a;
  });
}
function Xw({ artifactId: a, onChange: s, onDims: u, onUploadingChange: c }) {
  const d = y.useId(), f = y.useRef(null), [p, h] = y.useState(() => Rr(a)), [g, v] = y.useState(!1), b = y.useRef(!1), S = y.useRef(0), [_, T] = y.useState(null), [R, A] = y.useState(!1), [V, H] = y.useState(null), G = y.useCallback(
    async (le) => {
      if (b.current) return;
      const te = jE(le);
      if (te !== null) {
        T(te);
        return;
      }
      b.current = !0;
      const w = ++S.current;
      v(!0), c?.(!0), T(null);
      try {
        const ee = await Yw(le);
        if (w !== S.current) return;
        const J = await Nt.uploadInputImage(le);
        if (w !== S.current) return;
        const re = { ...ee, artifactId: J.artifact_id, fileName: le.name };
        Gw(re), h(re), s(J.artifact_id, { width: ee.width, height: ee.height });
      } catch (ee) {
        w === S.current && T(ee instanceof Error ? ee.message : String(ee));
      } finally {
        w === S.current && (b.current = !1, v(!1), c?.(!1));
      }
    },
    [s, c]
  );
  y.useEffect(() => () => {
    S.current += 1;
  }, []), y.useEffect(() => {
    const le = (te) => {
      if (b.current || NE(te)) return;
      const ee = [...te.clipboardData?.items ?? []].find(
        (J) => J.kind === "file" && J.type.startsWith("image/")
      )?.getAsFile();
      ee && (te.preventDefault(), G(ee));
    };
    return window.addEventListener("paste", le), () => window.removeEventListener("paste", le);
  }, [G]);
  const Z = (le) => {
    le.preventDefault(), A(!1);
    const te = le.dataTransfer.files?.[0];
    te && G(te);
  }, O = p !== null && p.artifactId === a ? p : null, D = V?.artifactId === a ? V : null, Q = a && !O && !D?.failed ? Gd(a) : null, I = O?.dataUrl ?? Q, $ = O ?? D?.dims ?? null, ae = () => {
    b.current || f.current?.click();
  };
  return /* @__PURE__ */ i.jsxs(Ai, { index: "01", title: "Source", children: [
    /* @__PURE__ */ i.jsx(
      "input",
      {
        ref: f,
        id: d,
        className: ms,
        type: "file",
        tabIndex: -1,
        accept: mr.join(","),
        disabled: g,
        onChange: (le) => {
          const te = le.target.files?.[0];
          le.target.value = "", te && G(te);
        }
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: Aw, children: [
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: `${Dw} ${I ? "" : Ow} ${R ? zw : ""}`,
          onClick: ae,
          disabled: g,
          onDragOver: (le) => {
            le.preventDefault(), b.current || A(!0);
          },
          onDragLeave: () => A(!1),
          onDrop: Z,
          "aria-busy": g,
          "aria-label": a ? "Replace source image" : "Upload source image",
          children: I && a ? /* @__PURE__ */ i.jsx(
            "img",
            {
              className: kw,
              src: I,
              alt: "",
              onLoad: (le) => {
                if (O) return;
                const te = { width: le.currentTarget.naturalWidth, height: le.currentTarget.naturalHeight };
                H({ artifactId: a, dims: te, failed: !1 }), u?.(te);
              },
              onError: () => H({ artifactId: a, dims: null, failed: !0 })
            }
          ) : /* @__PURE__ */ i.jsxs("span", { className: Uw, children: [
            /* @__PURE__ */ i.jsx(qe, { name: a ? "image" : "add_photo_alternate" }),
            /* @__PURE__ */ i.jsx("strong", { children: TE(g, R, a) }),
            /* @__PURE__ */ i.jsx("span", { className: Bw, children: "PNG · JPEG · WEBP · drop, paste or click" })
          ] })
        }
      ),
      a ? /* @__PURE__ */ i.jsxs("div", { className: qw, children: [
        /* @__PURE__ */ i.jsxs("span", { className: `${Tt} ${Lw}`, title: O ? O.fileName : a, children: [
          O ? O.fileName : a,
          $ ? ` · ${$.width}×${$.height}` : ""
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: Hw, children: [
          /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, onClick: ae, disabled: g, children: [
            /* @__PURE__ */ i.jsx(qe, { name: "image" }),
            "Replace image"
          ] }),
          /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.quiet, disabled: g, onClick: () => {
            b.current || s(null, null);
          }, children: [
            /* @__PURE__ */ i.jsx(qe, { name: "close" }),
            "Remove"
          ] })
        ] })
      ] }) : null
    ] }),
    g ? /* @__PURE__ */ i.jsx("output", { className: Gt, children: "Uploading image…" }) : null,
    _ ? /* @__PURE__ */ i.jsx(Fa, { tone: "error", children: _ }) : null
  ] });
}
function Qw({ readiness: a, joinMode: s, contextFrames: u, viewSwitch: c, embedded: d = !1 }) {
  return /* @__PURE__ */ i.jsxs("header", { className: _T, children: [
    /* @__PURE__ */ i.jsxs("div", { className: ST, children: [
      /* @__PURE__ */ i.jsx("span", { className: Mi, children: d ? "LTX-2.5 · image to video" : "Image to video" }),
      c
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: jT, children: [
      d ? /* @__PURE__ */ i.jsx("h2", { className: rv, children: "Create video" }) : /* @__PURE__ */ i.jsxs("h1", { className: rv, children: [
        "LTX-2.5 ",
        /* @__PURE__ */ i.jsx("span", { className: NT, children: "Studio" })
      ] }),
      /* @__PURE__ */ i.jsxs("p", { className: ET, children: [
        "Animate one source image into a continuous shot. Render in ",
        fa,
        " s ranges, each",
        " ",
        h0(s, u),
        "."
      ] })
    ] }),
    /* @__PURE__ */ i.jsx(kT, { readiness: a })
  ] });
}
const sx = "LTX studio", ix = "nexus.ltx23.studio.notify";
function qd() {
  return typeof Notification > "u" ? null : Notification;
}
function Kw() {
  try {
    return globalThis.localStorage?.getItem(ix) === "1";
  } catch {
    return !1;
  }
}
function hv(a) {
  try {
    globalThis.localStorage?.setItem(ix, a ? "1" : "0");
  } catch {
    return;
  }
}
function pv(a) {
  const s = qd();
  return s ? s.permission === "denied" ? "blocked" : a && s.permission === "granted" ? "on" : "off" : "unsupported";
}
function Fw(a) {
  const s = y.useRef(null);
  y.useEffect(() => {
    s.current === null && (s.current = document.title), document.title = a ? X0(a, sx) : s.current;
  }, [a]), y.useEffect(
    () => () => {
      s.current !== null && (document.title = s.current);
    },
    []
  );
}
function Zw(a, s) {
  Fw(a);
  const [u, c] = y.useState(Kw), [, d] = y.useState(0), f = y.useRef(null);
  y.useEffect(() => {
    const h = f.current?.id === a?.id ? f.current?.status : void 0;
    if (f.current = a ? { id: a.id, status: a.status } : null, !a || !u2(h, a.status) || pv(u) !== "on") return;
    const g = qd();
    g && new g(`${X0(a, sx)}`, { body: s, tag: `ltx25-${a.id}` });
  }, [a, u, s]);
  const p = y.useCallback(() => {
    const h = qd();
    if (h) {
      if (u && h.permission === "granted") {
        hv(!1), c(!1);
        return;
      }
      h.requestPermission().then((g) => {
        const v = g === "granted";
        hv(v), c(v), d((b) => b + 1);
      });
    }
  }, [u]);
  return { notify: pv(u), toggleNotify: p };
}
const Iw = "Rendered by the legacy LTX-2.3 path, so it is view only here.", Jw = "This run did not record its settings, so the form was left as it was.";
function ux(a) {
  return a.runtime_profile && !jr(a.runtime_profile) ? Iw : a.request ? null : Jw;
}
function Ww(a, s, u, c) {
  const [d, f] = y.useState(null), [p, h] = y.useState(null);
  y.useEffect(() => {
    if (!d || !a || a.id !== d) return;
    f(null);
    const v = ux(a), b = a.request?.prompt ?? "";
    if (v || !a.request) {
      h({ runId: a.id, prompt: b, previous: null, failure: v });
      return;
    }
    const S = { ...a.request, width: a.request.width ?? a.width, height: a.request.height ?? a.height };
    h({ runId: a.id, prompt: b, previous: { state: s, dims: u }, failure: null }), c(Vj(S, s), null);
  }, [d, a, s, u, c]);
  const g = y.useCallback(() => {
    p?.previous && c(p.previous.state, p.previous.dims), h(null);
  }, [p, c]);
  return { notice: p, request: f, undo: g, dismiss: () => h(null) };
}
function Pw() {
  const [a, s] = y.useState(() => sT());
  y.useEffect(() => iT(a), [a]);
  const u = y.useCallback((f) => s((p) => tT(p, f)), []), c = y.useCallback(
    (f, p) => s((h) => aT(h, f, p)),
    []
  ), d = y.useCallback((f) => s((p) => lT(p, f)), []);
  return { list: a, record: u, patch: c, forget: d };
}
const eC = 15e3, tC = 96;
function nC(a = null) {
  const [s, u] = y.useState(c2), [c, d] = y.useState(!1), [f, p] = y.useState(null), h = y.useRef(!1), g = y.useRef(!1), v = y.useRef(!1), [b, S] = y.useState(!1), [_, T] = y.useState(null), [R, A] = y.useState(0), V = Pw(), { data: H, error: G, mutate: Z } = dn(
    IE(s, R),
    () => Nt.getRender(s ?? ""),
    { refreshInterval: ZE, revalidateOnFocus: !1, keepPreviousData: !0 }
  ), O = H && H.id === s ? H : void 0, D = O?.segment_count;
  y.useEffect(() => o2(s), [s]), y.useEffect(() => {
    if (f === null) return;
    if (O && !Bt(O.status)) {
      g.current = !1, p(null);
      return;
    }
    const C = window.setTimeout(() => {
      g.current = !1, p(null);
    }, eC);
    return () => window.clearTimeout(C);
  }, [O, f]);
  const { record: Q, patch: I, list: $ } = V;
  y.useEffect(() => {
    O && O.id === s && !$.some((C) => C.id === O.id) && Q(nT(O));
  }, [O, s, $, Q]);
  const ae = y.useCallback(
    async (C, W) => {
      if (h.current) return !1;
      h.current = !0, d(!0), T(null);
      try {
        const se = await Nt.createRender(C, a), { thumbSource: ye, ...P } = W;
        return Q({ ...P, prompt: sf(P.prompt), id: se.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), u(se.id), ye && Vw(ye, tC).then((N) => N && I(se.id, { thumb: N })), !0;
      } catch (se) {
        return T(`Could not start the render: ${Ga(se)}`), !1;
      } finally {
        h.current = !1, d(!1);
      }
    },
    [Q, I, a]
  ), le = y.useCallback(async () => {
    if (!s) return "No render is being watched.";
    T(null);
    try {
      return await Nt.cancel(s), Z(), null;
    } catch (C) {
      return Ga(C);
    }
  }, [s, Z]), te = y.useCallback(
    async (C) => {
      if (!(!s || g.current)) {
        g.current = !0, p(C), T(null);
        try {
          await Nt.retrySegment(s, C), A((W) => W + 1);
        } catch (W) {
          const se = D !== void 0 && Er(C, D);
          se && Ga(W).startsWith("409") ? T(WE) : T(`${se ? "Finish" : "Resume"} failed: ${Ga(W)}`), g.current = !1, p(null);
        }
      }
    },
    [s, D]
  ), w = y.useCallback((C) => {
    g.current = !1, p(null), T(null), u(C), A((W) => W + 1);
  }, []), ee = y.useCallback(() => {
    u(null), T(null);
  }, []), J = y.useCallback(() => {
    !s || v.current || (v.current = !0, S(!0), T(null), Z().catch(() => {
    }).finally(() => {
      v.current = !1, S(!1);
    }));
  }, [s, Z]), re = G && !O ? `Could not load render ${s}: ${Ga(G)}` : null;
  return {
    runId: s,
    run: O,
    current: $.find((C) => C.id === s) ?? null,
    recent: $,
    submitting: c,
    resumingIndex: f,
    error: _ ?? re,
    busy: c || s !== null && (O === void 0 ? !G : !Bt(O.status)),
    refreshing: b,
    refresh: J,
    submit: ae,
    cancel: le,
    resume: te,
    attach: w,
    forget: V.forget,
    dismiss: ee
  };
}
function aC(a) {
  const s = y.useRef(a);
  s.current = a;
  const [u, c] = y.useState({ pendingId: null, error: null }), d = y.useRef(null);
  d.current || (d.current = ow({
    getRun: (p, h) => Nt.getRender(p, h),
    submit: (p, h) => s.current.submit(p, h),
    blocked: () => s.current.blocked(),
    onStarted: () => s.current.onStarted?.(),
    thumbForRun: (p) => s.current.thumbForRun?.(p) ?? null,
    onState: c
  }));
  const f = d.current;
  return y.useEffect(() => () => f.cancel(), [f]), { ...u, rerun: f.rerun, isPending: f.isPending };
}
const lC = 6e4;
function uf(a) {
  return (a.low + a.high) / 2 * lC;
}
function rx(a, s) {
  return a > 0 ? uf(s) / a : 0;
}
function sC(a, s) {
  const u = Ci(a.durationSeconds), c = Fd(a.aspect, a.tier, s, a.customRatio), d = v0(a, c), f = d.upscaled, p = s0(u.segmentCount, {
    weightedSegments: u.weightedSegments,
    rife: a.rife,
    upscale: f,
    frame: c,
    delivered: { width: d.width, height: d.height },
    outputFps: a.outputFps,
    upscaleTarget: a.upscaleTarget,
    joinMode: a.joinMode
  }), h = [
    wi(u.actualSeconds),
    `${d.width}×${d.height} @ ${d.fps} fps${c.tier === "draft" ? " draft" : ""}`
  ].join(" · ");
  return {
    plan: u,
    frame: c,
    spec: d,
    phases: p,
    eta: p.total,
    extendCost: PS(u.segmentCount, c),
    upscaleOn: f,
    segmentMs: rx(u.segmentCount, p.segments),
    finishingMs: uf(p.finishing),
    summary: h
  };
}
const iC = 2160;
function uC(a, s) {
  const u = s?.frame ?? { width: a.width, height: a.height }, c = s?.output ?? { width: a.width, height: a.height, fps: a.output_fps }, d = c.width !== u.width || c.height !== u.height, f = Za(a.segments ?? []), p = f.length === a.segment_count ? e0(f) : a.segment_count, h = s0(a.segment_count, {
    weightedSegments: p,
    rife: c.fps > Ka,
    upscale: d,
    frame: u,
    delivered: { width: c.width, height: c.height },
    outputFps: c.fps,
    upscaleTarget: Math.min(c.width, c.height) >= iC ? "2160p" : "1080p",
    joinMode: a.request?.advanced?.join_mode ?? Pd
  });
  return { segmentMs: rx(a.segment_count, h.segments), finishingMs: uf(h.finishing) };
}
function rC(a, s, u) {
  const c = [];
  return u ? ["Rendering · edits here apply to the next render"] : (a.imageArtifactId || c.push("Add a source image to generate"), a.prompt.trim() || c.push("Write a prompt"), s === "missing" && c.push("Install the runtime"), s === "installing" && c.push("Runtime is installing"), c);
}
function cC(a, s) {
  return a === "degraded" ? `Runtime reports: ${s || "unhealthy"}. The render may fail.` : a === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function oC(a, s, u, c) {
  const d = l2(a);
  if (s || !a || d.kind !== "resume") return null;
  const f = u === "missing" ? "Install the runtime to resume" : u === "installing" ? "Runtime is installing" : null, p = Za(a.segments), h = p[d.index]?.label ?? "";
  return {
    index: d.index,
    finalize: Er(d.index, a.segment_count),
    finished: a.completed_segments,
    from: Wd(p.map((g) => g.seconds), d.index),
    range: h,
    pending: c !== null,
    blocked: f
  };
}
const dC = 3e4, gv = "Wait for the source image to finish uploading", vv = "Starting a new render from saved settings…";
function fC(a) {
  return a === null ? null : Rr(a)?.dataUrl ?? Gd(a);
}
function mC(a) {
  const s = Rr(a);
  return s ? { width: s.width, height: s.height } : null;
}
function hC({ viewSwitch: a, deploymentId: s = null, embedded: u = !1, onEditRun: c }) {
  const [d, f] = y.useState(() => Oj()), [p, h] = y.useState(() => mC(d.imageArtifactId)), g = DT(), v = nC(s), b = Zw(v.run, v.current?.prompt || "LTX-2.5 render"), S = y.useRef(null), _ = Tr(!0, dC), [T, R] = y.useState(null), [A, V] = y.useState(!1), H = y.useRef(!1), G = y.useCallback((F) => {
    H.current = F, V(F);
  }, []), Z = y.useCallback((F) => {
    const ie = S.current;
    ie && (ie.focus({ preventScroll: !0 }), F && ie.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), O = v.busy || v.resumingIndex !== null ? "Wait for the current render to finish" : g.state === "missing" ? "Install the runtime to rerun" : g.state === "installing" ? "Runtime is installing" : null, D = aC({
    submit: v.submit,
    blocked: () => O,
    onStarted: () => Z(!0),
    thumbForRun: (F) => v.recent.find((ie) => ie.id === F)?.thumb ?? null
  });
  y.useEffect(() => zj(d), [d]);
  const Q = y.useCallback((F) => f((ie) => ({ ...ie, ...F })), []), I = y.useCallback((F, ie) => {
    f(F), h(ie);
  }, []), $ = Ww(v.run, d, p, I), { attach: ae } = v, { request: le } = $, te = y.useCallback((F) => ae(F.id), [ae]), w = v.run, ee = w && !A && !ux(w) ? () => {
    H.current || le(w.id);
  } : void 0, J = sC(d, p), { frame: re, spec: C } = J, W = y.useMemo(() => fC(d.imageArtifactId), [d.imageArtifactId]), se = D.pendingId ? [vv] : [
    ...rC(d, g.state, v.busy),
    ...A ? [gv] : [],
    ...T ? [T] : []
  ], ye = oC(v.run, v.busy, g.state, v.resumingIndex), P = ye && (A || D.pendingId !== null) ? { ...ye, blocked: A ? gv : vv } : ye, N = v.run ? uC(v.run, v.current) : { segmentMs: J.segmentMs, finishingMs: J.finishingMs }, L = y.useCallback(async () => {
    if (D.isPending() || H.current || se.length > 0 || v.submitting) return;
    const F = gj(d);
    F !== d.seed && Q({ seed: F });
    const { plan: ie } = J;
    await v.submit(Mj({ ...d, seed: F }, p), {
      prompt: d.prompt,
      seconds: ie.actualSeconds,
      frame: { width: re.width, height: re.height },
      output: { width: C.width, height: C.height, fps: C.fps },
      seed: F,
      thumbSource: Rr(d.imageArtifactId)?.dataUrl ?? null
    }) && Z(!1);
  }, [se.length, J, Z, re, Q, D, p, C, d, v]), ne = y.useCallback(() => {
    D.isPending() || H.current || !P || P.pending || P.blocked || v.resume(P.index).then(() => Z(!1));
  }, [Z, P, D, v]);
  return /* @__PURE__ */ i.jsxs("div", { className: T0, children: [
    /* @__PURE__ */ i.jsx(
      Qw,
      {
        readiness: g,
        joinMode: d.joinMode,
        contextFrames: d.extendContextFrames,
        viewSwitch: a,
        embedded: u
      }
    ),
    /* @__PURE__ */ i.jsx(Rw, { run: v.run, estimate: N, onView: () => Z(!0) }),
    /* @__PURE__ */ i.jsxs("div", { className: Qj, children: [
      /* @__PURE__ */ i.jsxs("div", { className: Kj, children: [
        $.notice ? /* @__PURE__ */ i.jsx(
          rT,
          {
            notice: $.notice,
            onUndo: () => {
              H.current || $.undo();
            },
            onDismiss: $.dismiss,
            undoDisabled: A
          }
        ) : null,
        /* @__PURE__ */ i.jsx(
          Xw,
          {
            artifactId: d.imageArtifactId,
            onChange: (F, ie) => {
              h(ie), Q({ imageArtifactId: F });
            },
            onDims: h,
            onUploadingChange: G
          }
        ),
        /* @__PURE__ */ i.jsx(
          PT,
          {
            prompt: d.prompt,
            overrides: d.overrides,
            segmentCount: J.plan.segmentCount,
            ranges: J.plan.ranges,
            onPrompt: (F) => Q({ prompt: F }),
            onOverrides: (F) => Q({ overrides: F }),
            onSubmitShortcut: P ? ne : () => void L(),
            shortcutAction: P ? P.finalize ? "Finalize" : "Resume" : "Generate"
          }
        ),
        /* @__PURE__ */ i.jsx(
          kE,
          {
            value: d,
            frame: re,
            spec: C,
            source: p,
            imageUrl: W,
            segmentCount: J.plan.segmentCount,
            onChange: Q,
            onInvalid: R
          }
        ),
        /* @__PURE__ */ i.jsxs(
          G2,
          {
            durationSeconds: d.durationSeconds,
            phases: J.phases,
            now: _,
            onDuration: (F) => Q({ durationSeconds: F }),
            children: [
              /* @__PURE__ */ i.jsx(
                H2,
                {
                  recipe: lj(d),
                  segmentCount: J.plan.segmentCount,
                  extendCost: J.extendCost,
                  onChange: (F) => Q(ij(F))
                }
              ),
              /* @__PURE__ */ i.jsx(Mw, { value: d, onChange: Q })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx(
          yT,
          {
            value: d,
            frame: re,
            spec: C,
            segmentCount: J.plan.segmentCount,
            eta: A0(J.eta, J.phases.finishing),
            onChange: Q
          }
        ),
        /* @__PURE__ */ i.jsx(kN, { value: d, onChange: Q }),
        /* @__PURE__ */ i.jsx(
          v2,
          {
            summary: J.summary,
            eta: D0(J.eta, _, J.phases.finishing),
            blockers: se,
            warning: cC(g.state, g.summary?.status_message),
            submitting: v.submitting,
            resume: P,
            onGenerate: () => void L(),
            onResume: ne
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: Fj, children: [
        /* @__PURE__ */ i.jsx(
          _w,
          {
            studioRun: v,
            plannedSegments: J.plan.segmentCount,
            plannedSeconds: J.plan.actualSeconds,
            joinMode: d.joinMode,
            contextFrames: d.extendContextFrames,
            estimate: N,
            signals: b,
            headingRef: S,
            onFocusMonitor: () => Z(!1),
            onReuseSeed: (F) => Q({ seed: F, seedMode: "keep" }),
            onLoadSettings: ee,
            savedRerun: D,
            rerunBlocker: O,
            onEditRun: c
          }
        ),
        /* @__PURE__ */ i.jsx(ER, { studioRun: v, onOpen: te, savedRerun: D, rerunBlocker: O })
      ] })
    ] })
  ] });
}
var pC = "ozy5by0", gC = "ozy5by1", vC = "ozy5by2", xC = "ozy5by3", yC = "ozy5by4";
function bC() {
  try {
    return globalThis.localStorage?.removeItem(ef), !0;
  } catch {
    return !1;
  }
}
class _C extends y.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(s) {
    return { error: s instanceof Error ? s : new Error(String(s)) };
  }
  componentDidCatch(s, u) {
    console.error("LTX-2.5 studio crashed", s, u.componentStack);
  }
  reset = () => {
    bC() ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: s, resetFailed: u } = this.state;
    return s ? /* @__PURE__ */ i.jsx("div", { className: T0, children: /* @__PURE__ */ i.jsxs("section", { className: pC, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ i.jsx("span", { className: Mi, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ i.jsx("h1", { id: "ltx25-studio-crash-title", className: gC, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ i.jsx("p", { className: vC, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ i.jsx("pre", { className: xC, children: s.message || s.name }),
      u ? /* @__PURE__ */ i.jsx("p", { className: Gt, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ i.jsxs("div", { className: yC, children: [
        /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.accent, onClick: this.reset, children: [
          /* @__PURE__ */ i.jsx(qe, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ i.jsxs("button", { type: "button", className: Ve.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ i.jsx(qe, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
var SC = "ff5d600", jC = "ff5d601";
const cx = "nexus.ltx23.view";
function NC() {
  try {
    const a = globalThis.localStorage?.getItem(cx);
    return a === "legacy" || a === "editor" ? a : "studio";
  } catch {
    return "studio";
  }
}
function EC(a) {
  try {
    globalThis.localStorage?.setItem(cx, a);
  } catch {
  }
}
const ci = [
  { id: "studio", label: "Generate", icon: "movie" },
  { id: "editor", label: "Edit", icon: "video_settings" },
  { id: "legacy", label: "Legacy", icon: "history" }
];
function TC({ view: a, onChange: s, idPrefix: u }) {
  const c = (d, f) => {
    const p = d.key === "ArrowRight" ? 1 : d.key === "ArrowLeft" ? -1 : 0, h = d.key === "Home" ? 0 : d.key === "End" ? ci.length - 1 : p ? (f + p + ci.length) % ci.length : null;
    if (h === null) return;
    d.preventDefault();
    const g = ci[h];
    g && (s(g.id), d.currentTarget.parentElement?.querySelectorAll("[role=tab]")[h]?.focus());
  };
  return /* @__PURE__ */ i.jsx("div", { role: "tablist", "aria-label": "LTX workspace", className: SC, children: ci.map((d, f) => /* @__PURE__ */ i.jsxs(
    "button",
    {
      type: "button",
      role: "tab",
      id: `${u}-tab-${d.id}`,
      "aria-controls": `${u}-panel-${d.id}`,
      "aria-selected": a === d.id,
      tabIndex: a === d.id ? 0 : -1,
      className: jC,
      onClick: () => s(d.id),
      onKeyDown: (p) => c(p, f),
      children: [
        /* @__PURE__ */ i.jsx(qe, { name: d.icon }),
        d.label
      ]
    },
    d.id
  )) });
}
const RC = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function wC({ deploymentId: a = null, embedded: s = !1, onViewChange: u } = {}) {
  const [c, d] = y.useState(NC), [f, p] = y.useState(() => /* @__PURE__ */ new Set([c])), [h, g] = y.useState(null), v = y.useId();
  y.useEffect(() => u?.(c), [u, c]);
  const b = y.useCallback((_) => {
    EC(_), p((T) => /* @__PURE__ */ new Set([...T, _])), d(_);
  }, []), S = y.useCallback((_) => {
    g(_), b("editor");
  }, [b]);
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(TC, { view: c, onChange: b, idPrefix: v }),
    /* @__PURE__ */ i.jsx("div", { role: "tabpanel", id: `${v}-panel-studio`, "aria-labelledby": `${v}-tab-studio`, hidden: c !== "studio", children: f.has("studio") ? /* @__PURE__ */ i.jsx(_C, { onOpenLegacy: () => b("legacy"), children: /* @__PURE__ */ i.jsx(hC, { deploymentId: a, embedded: s, onEditRun: S }) }) : null }),
    /* @__PURE__ */ i.jsx("div", { role: "tabpanel", id: `${v}-panel-editor`, "aria-labelledby": `${v}-tab-editor`, hidden: c !== "editor", children: f.has("editor") ? /* @__PURE__ */ i.jsx(_S, { children: /* @__PURE__ */ i.jsx(yS, { deploymentId: a, embedded: s, active: c === "editor", importRunId: h, onImportedRun: () => g(null) }) }, a ?? "global") : null }),
    /* @__PURE__ */ i.jsx("div", { role: "tabpanel", id: `${v}-panel-legacy`, "aria-labelledby": `${v}-tab-legacy`, hidden: c !== "legacy", children: f.has("legacy") ? /* @__PURE__ */ i.jsx(CC, { deploymentId: a }) : null })
  ] });
}
function CC({ deploymentId: a }) {
  const [s, u] = y.useState(RC), [c, d] = y.useState(null), [f, p] = y.useState(null), [h, g] = y.useState(!1), [v, b] = y.useState(null), [S, _] = y.useState(null), [T, R] = y.useState(!1), [A, V] = y.useState(!1), [H, G] = y.useState(
    null
  ), [Z, O] = y.useState(null), { data: D } = dn(
    "ltx:runtime-profiles",
    () => Nt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: Q, mutate: I } = dn(
    v ? `ltx:renders:${v}` : null,
    () => v ? Nt.getRender(v) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (w) => w ? w.status === "completed" || w.status === "failed" || w.status === "cancelled" ? 0 : 2e3 : 1e3
    }
  ), $ = y.useCallback(async () => {
    g(!0), p(null);
    try {
      const w = await Nt.plan(s);
      d(w);
    } catch (w) {
      p(w instanceof Error ? w.message : String(w)), d(null);
    } finally {
      g(!1);
    }
  }, [s]), ae = y.useCallback(async () => {
    R(!0), _(null);
    try {
      const w = await Nt.createRender(s, a);
      b(w.id), I();
    } catch (w) {
      _(w instanceof Error ? w.message : String(w));
    } finally {
      R(!1);
    }
  }, [s, I, a]), le = y.useCallback(async () => {
    if (!(!v || A)) {
      V(!0), _(null);
      try {
        await Nt.cancel(v), I();
      } catch (w) {
        _(
          `Cancel failed: ${w instanceof Error ? w.message : String(w)}`
        );
      } finally {
        V(!1);
      }
    }
  }, [v, A, I]), te = y.useCallback(
    async (w) => {
      if (!(!v || H !== null)) {
        G(w), O(null);
        try {
          await Nt.retrySegment(v, w), I();
        } catch (ee) {
          O(
            `Retry of segment ${w + 1} failed: ${ee instanceof Error ? ee.message : String(ee)}`
          );
        } finally {
          G(null);
        }
      }
    },
    [v, H, I]
  );
  return /* @__PURE__ */ i.jsxs("div", { className: S1, children: [
    /* @__PURE__ */ i.jsx("div", { className: H1, children: /* @__PURE__ */ i.jsx(
      MC,
      {
        draft: s,
        onChange: u,
        profiles: D ?? [],
        onPlan: $,
        onSubmit: ae,
        planning: h,
        submitting: T,
        plan: c,
        planError: f,
        submitError: S
      }
    ) }),
    /* @__PURE__ */ i.jsx(
      LC,
      {
        run: Q ?? null,
        onCancel: le,
        cancelling: A,
        onRetrySegment: te,
        retryingSegmentIndex: H,
        retryError: Z
      }
    )
  ] });
}
function MC({
  draft: a,
  onChange: s,
  profiles: u,
  onPlan: c,
  onSubmit: d,
  planning: f,
  submitting: p,
  plan: h,
  planError: g,
  submitError: v
}) {
  const b = y.useCallback(
    (_, T) => s({ ...a, [_]: T }),
    [a, s]
  ), S = y.useCallback(
    (_) => {
      _.preventDefault(), !(p || a.prompt.trim().length === 0) && d();
    },
    [p, a.prompt, d]
  );
  return /* @__PURE__ */ i.jsxs("form", { className: pi, onSubmit: S, noValidate: !0, children: [
    /* @__PURE__ */ i.jsx("h2", { className: sr, children: "Legacy generator" }),
    /* @__PURE__ */ i.jsx("p", { className: j1, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ i.jsx("div", { className: De, children: /* @__PURE__ */ i.jsx(
      K1,
      {
        artifactId: a.input_image_artifact_id,
        onChange: (_) => b("input_image_artifact_id", _)
      }
    ) }),
    /* @__PURE__ */ i.jsxs("div", { className: De, children: [
      /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-prompt", children: "Prompt" }),
      /* @__PURE__ */ i.jsx(
        "textarea",
        {
          id: "ltx-prompt",
          className: Rv,
          value: a.prompt,
          onChange: (_) => b("prompt", _.target.value),
          placeholder: "describe the scene…"
        }
      )
    ] }),
    SS(a) && /* @__PURE__ */ i.jsxs("div", { className: De, children: [
      /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-neg", children: "Negative prompt (optional)" }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          id: "ltx-neg",
          className: Pe,
          value: a.negative_prompt ?? "",
          onChange: (_) => b(
            "negative_prompt",
            _.target.value.length > 0 ? _.target.value : void 0
          ),
          placeholder: "flicker, watermark, distortion…"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: De, children: [
      /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-character", children: "Character anchor (optional)" }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          id: "ltx-character",
          className: Pe,
          value: a.character_prompt ?? "",
          onChange: (_) => b(
            "character_prompt",
            _.target.value.length > 0 ? _.target.value : void 0
          ),
          placeholder: "a woman in a red coat, short black hair, brown eyes"
        }
      ),
      /* @__PURE__ */ i.jsx("span", { className: xe, children: "Prepended to every scene's prompt; combined with image conditioning to keep characters consistent across cuts." })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: De, children: [
      /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-style", children: "Style anchor (optional)" }),
      /* @__PURE__ */ i.jsx(
        "input",
        {
          id: "ltx-style",
          className: Pe,
          value: a.style_prompt ?? "",
          onChange: (_) => b(
            "style_prompt",
            _.target.value.length > 0 ? _.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ i.jsx("span", { className: xe, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ i.jsx(kC, { draft: a, update: b }),
    /* @__PURE__ */ i.jsxs("div", { className: gi, children: [
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-duration",
            className: Pe,
            type: "number",
            min: 1,
            max: 300,
            value: a.duration_seconds,
            onChange: (_) => {
              const T = Number(_.target.value);
              Number.isFinite(T) && b(
                "duration_seconds",
                Math.max(1, Math.min(300, T))
              );
            }
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-seed", children: "Seed (optional)" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-seed",
            className: Pe,
            type: "number",
            value: a.seed ?? "",
            onChange: (_) => {
              const T = _.target.value;
              if (T === "") {
                b("seed", void 0);
                return;
              }
              const R = Number(T);
              Number.isFinite(R) && b("seed", R);
            },
            placeholder: "leave blank for random"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: gi, children: [
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-runtime", children: "Runtime" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-runtime",
            className: jg,
            value: a.runtime_profile,
            onChange: (_) => b(
              "runtime_profile",
              _.target.value
            ),
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "auto", children: "Auto (recommended)" }),
              /* @__PURE__ */ i.jsx("option", { value: "rtx40-fp8", children: "RTX 40 FP8" }),
              /* @__PURE__ */ i.jsx("option", { value: "rtx50-fp8", children: "RTX 50 FP8 (Blackwell)" }),
              /* @__PURE__ */ i.jsx("option", { value: "rtx50-ltx25-nvfp4", children: "RTX 50 LTX-2.5 NVFP4 (Blackwell)" }),
              /* @__PURE__ */ i.jsx("option", { value: "rtx50-nvfp4", children: "RTX 50 NVFP4 (experimental)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-quality", children: "Quality" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-quality",
            className: jg,
            value: a.quality_preset,
            onChange: (_) => b("quality_preset", _.target.value),
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "draft", children: "Draft (fastest)" }),
              /* @__PURE__ */ i.jsx("option", { value: "balanced_16gb", children: "Balanced 16 GB" }),
              /* @__PURE__ */ i.jsx("option", { value: "quality_16gb", children: "Quality 16 GB" }),
              /* @__PURE__ */ i.jsx("option", { value: "high", children: "High (24 GB+)" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx(zC, { profiles: u, selected: a.runtime_profile }),
    /* @__PURE__ */ i.jsx(AC, { selected: a.runtime_profile }),
    /* @__PURE__ */ i.jsx(UC, { draft: a, update: b }),
    /* @__PURE__ */ i.jsxs("div", { className: hr, children: [
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: Cv,
          onClick: c,
          disabled: f || p || a.prompt.trim().length === 0,
          children: f ? "Planning…" : "Preview plan"
        }
      ),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "submit",
          className: wv,
          disabled: p || a.prompt.trim().length === 0,
          "aria-busy": p,
          children: p ? "Submitting…" : "Generate video"
        }
      )
    ] }),
    g ? /* @__PURE__ */ i.jsx("div", { className: xi, role: "alert", children: g }) : null,
    v ? /* @__PURE__ */ i.jsx("div", { className: xi, role: "alert", children: v }) : null,
    h ? /* @__PURE__ */ i.jsx(qC, { plan: h }) : null
  ] });
}
function AC({
  selected: a
}) {
  const s = OC(a), [u, c] = y.useState(!1), [d, f] = y.useState(null), { data: p, mutate: h } = dn(
    s ? `profile-install:${s}` : null,
    () => s ? lr.status(s) : Promise.resolve(null),
    {
      refreshInterval: (_) => _ && _.in_flight ? 2e3 : 0
    }
  ), g = y.useCallback(async () => {
    if (s) {
      c(!0), f(null);
      try {
        await lr.start(s), h();
      } catch (_) {
        f(_ instanceof Error ? _.message : String(_));
      } finally {
        c(!1);
      }
    }
  }, [s, h]);
  if (!s || !p) return null;
  if (p.installed)
    return /* @__PURE__ */ i.jsxs("div", { className: vi, children: [
      /* @__PURE__ */ i.jsx("strong", { children: "Runtime installed" }),
      " · ",
      p.repo
    ] });
  const v = p.in_flight || u, b = ox(p.phase), S = v ? b ?? "Installing…" : "Install runtime & download weights";
  return /* @__PURE__ */ i.jsxs("div", { className: vi, children: [
    /* @__PURE__ */ i.jsx("strong", { children: "Runtime not installed" }),
    ": ",
    p.repo ?? "unknown repo",
    /* @__PURE__ */ i.jsxs("div", { className: xe, style: { marginTop: 4 }, children: [
      "Resolves the diffusers extras (torch · diffusers · accelerate) via",
      " ",
      /* @__PURE__ */ i.jsx("code", { children: "uv sync --extra diffusers" }),
      ", then downloads weights from Hugging Face into ",
      p.dest ?? "<host_data_dir>/models/…",
      "."
    ] }),
    p.last_error ? /* @__PURE__ */ i.jsxs("div", { className: xe, style: { marginTop: 4, color: "#e57373" }, children: [
      "Last error: ",
      p.last_error
    ] }) : null,
    d ? /* @__PURE__ */ i.jsx("div", { className: xe, style: { marginTop: 4, color: "#e57373" }, children: d }) : null,
    /* @__PURE__ */ i.jsx("div", { className: hr, style: { marginTop: 8 }, children: /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: wv,
        disabled: v,
        onClick: () => void g(),
        children: S
      }
    ) }),
    /* @__PURE__ */ i.jsx(
      DC,
      {
        phase: p.phase,
        recentProgress: p.recent_progress
      }
    )
  ] });
}
function ox(a) {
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
function DC({
  phase: a,
  recentProgress: s
}) {
  if (!a && s.length === 0) return null;
  const u = ox(a);
  return /* @__PURE__ */ i.jsxs("details", { className: pr, children: [
    /* @__PURE__ */ i.jsxs("summary", { className: gr, children: [
      "Install progress",
      u ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
        " · ",
        u
      ] }) : null,
      s.length > 0 ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
        " · ",
        s.length,
        " lines"
      ] }) : null
    ] }),
    s.length === 0 ? /* @__PURE__ */ i.jsx("p", { className: xe, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ i.jsx("pre", { className: X1, children: s.join(`
`) })
  ] });
}
function OC(a) {
  return a === "auto" ? null : a;
}
function zC({
  profiles: a,
  selected: s
}) {
  if (a.length === 0) return null;
  const u = s === "auto" ? "nexus.video.ltx23.fake" : `nexus.video.ltx23.${s}`, c = a.find((f) => f.runtime_id === u);
  if (!c) return null;
  const d = c.healthy ? "ok" : "warn";
  return /* @__PURE__ */ i.jsxs("div", { className: vi, children: [
    /* @__PURE__ */ i.jsx("strong", { children: c.display_name }),
    ": ",
    c.status_message,
    c.experimental ? " (experimental)" : null
  ] });
}
function kC({
  draft: a,
  update: s
}) {
  const u = a.scenes ?? [], c = y.useRef(0), [d, f] = y.useState(
    () => u.map(() => `scene-${c.current++}`)
  );
  if (d.length !== u.length) {
    const _ = d.slice(0, u.length);
    for (; _.length < u.length; )
      _.push(`scene-${c.current++}`);
    f(_);
  }
  const p = y.useCallback(
    (_, T) => {
      s("scenes", _.length > 0 ? _ : void 0), f(T);
    },
    [s]
  ), h = y.useCallback(() => {
    const _ = u.length > 0 ? a.duration_seconds / (u.length + 1) : a.duration_seconds;
    p(
      [
        ...u,
        { prompt: "", duration_seconds: Math.max(1, Math.round(_)) }
      ],
      [...d, `scene-${c.current++}`]
    );
  }, [u, d, p, a.duration_seconds]), g = y.useCallback(
    (_, T) => {
      const R = u.map((A, V) => {
        if (V !== _) return A;
        const H = { ...A };
        return T.prompt !== void 0 && (H.prompt = T.prompt ?? ""), T.duration_seconds !== void 0 && (T.duration_seconds === null ? delete H.duration_seconds : H.duration_seconds = T.duration_seconds), T.seed !== void 0 && (T.seed === null ? delete H.seed : H.seed = T.seed), H;
      });
      p(R, d);
    },
    [u, d, p]
  ), v = y.useCallback(
    (_) => {
      p(
        u.filter((T, R) => R !== _),
        d.filter((T, R) => R !== _)
      );
    },
    [u, d, p]
  ), b = y.useCallback(
    (_, T) => {
      const R = _ + T;
      if (R < 0 || R >= u.length) return;
      const A = u[_], V = u[R], H = d[_], G = d[R];
      if (A === void 0 || V === void 0 || H === void 0 || G === void 0)
        return;
      const Z = [...u], O = [...d];
      Z[_] = V, Z[R] = A, O[_] = G, O[R] = H, p(Z, O);
    },
    [u, d, p]
  ), S = u.reduce(
    (_, T) => _ + (T.duration_seconds ?? 0),
    0
  );
  return /* @__PURE__ */ i.jsxs("details", { className: pr, children: [
    /* @__PURE__ */ i.jsxs("summary", { className: gr, children: [
      "Scenes — ",
      u.length === 0 ? "none (single prompt)" : `${u.length} scenes`,
      S > 0 ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
        " · ",
        S.toFixed(1),
        "s / ",
        a.duration_seconds,
        "s"
      ] }) : null
    ] }),
    /* @__PURE__ */ i.jsx("p", { className: xe, style: { marginTop: 8 }, children: "Split the video into named scenes. Each scene's midpoint determines which prompt the corresponding segments use; scenes run consecutively in order. Leave empty to use the global prompt for the whole video." }),
    u.map((_, T) => {
      const R = d[T] ?? `scene-fallback-${T}`, A = (V) => {
        if (V === "") return null;
        const H = Number(V);
        return Number.isFinite(H) ? H : null;
      };
      return /* @__PURE__ */ i.jsxs(
        "div",
        {
          className: pi,
          style: { background: "rgba(0,0,0,0.18)", marginTop: 10, padding: 12 },
          children: [
            /* @__PURE__ */ i.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6
                },
                children: [
                  /* @__PURE__ */ i.jsxs("strong", { className: xe, children: [
                    "Scene ",
                    T + 1
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
                    /* @__PURE__ */ i.jsx(
                      "button",
                      {
                        type: "button",
                        className: tr,
                        onClick: () => b(T, -1),
                        disabled: T === 0,
                        "aria-label": `Move scene ${T + 1} up`,
                        title: "Move up",
                        children: "↑"
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "button",
                      {
                        type: "button",
                        className: tr,
                        onClick: () => b(T, 1),
                        disabled: T === u.length - 1,
                        "aria-label": `Move scene ${T + 1} down`,
                        title: "Move down",
                        children: "↓"
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "button",
                      {
                        type: "button",
                        className: tr,
                        onClick: () => v(T),
                        "aria-label": `Remove scene ${T + 1}`,
                        title: "Remove scene",
                        children: "✕"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ i.jsxs("div", { className: De, children: [
              /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: `ltx-${R}-prompt`, children: "Scene prompt" }),
              /* @__PURE__ */ i.jsx(
                "textarea",
                {
                  id: `ltx-${R}-prompt`,
                  className: Rv,
                  value: _.prompt,
                  onChange: (V) => g(T, { prompt: V.target.value }),
                  placeholder: "what happens in this scene…",
                  rows: 2
                }
              )
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: gi, children: [
              /* @__PURE__ */ i.jsxs("div", { className: De, children: [
                /* @__PURE__ */ i.jsx(
                  "label",
                  {
                    className: Oe,
                    htmlFor: `ltx-${R}-duration`,
                    children: "Duration (s)"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    id: `ltx-${R}-duration`,
                    className: Pe,
                    type: "number",
                    min: 1,
                    step: 0.5,
                    value: _.duration_seconds ?? "",
                    onChange: (V) => {
                      g(T, {
                        duration_seconds: A(V.target.value)
                      });
                    },
                    placeholder: "auto"
                  }
                )
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: De, children: [
                /* @__PURE__ */ i.jsx(
                  "label",
                  {
                    className: Oe,
                    htmlFor: `ltx-${R}-seed`,
                    children: "Scene seed (optional)"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    id: `ltx-${R}-seed`,
                    className: Pe,
                    type: "number",
                    value: _.seed ?? "",
                    onChange: (V) => {
                      g(T, {
                        seed: A(V.target.value)
                      });
                    },
                    placeholder: "derived"
                  }
                )
              ] })
            ] })
          ]
        },
        R
      );
    }),
    /* @__PURE__ */ i.jsx("div", { className: hr, style: { marginTop: 10 }, children: /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: Cv,
        onClick: h,
        children: "+ Add scene"
      }
    ) })
  ] });
}
function UC({
  draft: a,
  update: s
}) {
  const u = a.advanced ?? {}, c = y.useCallback(
    (d, f) => {
      const p = { ...u };
      f == null ? delete p[d] : p[d] = f, s("advanced", Object.keys(p).length > 0 ? p : void 0);
    },
    [u, s]
  );
  return /* @__PURE__ */ i.jsxs("details", { className: pr, children: [
    /* @__PURE__ */ i.jsxs("summary", { className: gr, children: [
      "Advanced — guidance, steps & offload",
      u.guidance_scale !== void 0 ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
        " · cfg ",
        u.guidance_scale
      ] }) : null,
      u.num_inference_steps !== void 0 ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
        " · ",
        u.num_inference_steps,
        " steps"
      ] }) : null,
      u.offload_mode && u.offload_mode !== "auto" ? /* @__PURE__ */ i.jsx("span", { className: xe, children: ` · offload ${u.offload_mode}` }) : null
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: gi, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-cfg", children: "Guidance scale (temperature)" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-cfg",
            className: Pe,
            type: "number",
            min: 1,
            max: 15,
            step: 0.5,
            value: u.guidance_scale ?? "",
            onChange: (d) => {
              const f = d.target.value;
              c(
                "guidance_scale",
                f === "" ? void 0 : Number(f)
              );
            },
            placeholder: `${jd(a.runtime_profile).toFixed(1)} (default)`
          }
        ),
        /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
          "1–7. Higher = stricter prompt adherence; lower = more creative drift. This runtime defaults to ",
          jd(a.runtime_profile).toFixed(1),
          "."
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-steps", children: "Inference steps" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-steps",
            className: Pe,
            type: "number",
            min: 2,
            max: 50,
            step: 1,
            value: u.num_inference_steps ?? "",
            onChange: (d) => {
              const f = d.target.value;
              c(
                "num_inference_steps",
                f === "" ? void 0 : Math.round(Number(f))
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Distilled model is tuned for 8. Higher steps improve detail with ~linear wall-clock cost." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-offload-mode", children: "Offload strategy" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-offload-mode",
            className: Pe,
            value: u.offload_mode ?? "auto",
            onChange: (d) => {
              const f = d.target.value;
              c("offload_mode", f === "auto" ? void 0 : f);
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "auto", children: "Auto (profile default)" }),
              /* @__PURE__ */ i.jsx("option", { value: "none", children: "None — full GPU resident (needs 16 GB+)" }),
              /* @__PURE__ */ i.jsx("option", { value: "model", children: "Model — mid-grained offload (balanced)" }),
              /* @__PURE__ */ i.jsx("option", { value: "sequential", children: "Sequential — per-layer offload (lowest VRAM)" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "NVFP4 defaults to None; FP8 profiles default to Sequential. Pick None on a 16 GB+ card for the fastest inference." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-max-vram", children: "Max GPU VRAM (GiB)" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-max-vram",
            className: Pe,
            type: "number",
            min: 4,
            max: 128,
            step: 1,
            value: u.max_gpu_vram_gib ?? "",
            onChange: (d) => {
              const f = d.target.value, p = Math.round(Number(f));
              c(
                "max_gpu_vram_gib",
                f === "" || !Number.isFinite(p) ? void 0 : p
              );
            },
            placeholder: "No cap"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Hard ceiling for model/sequential offload. Set ~1 GiB below your card (e.g. 15 on a 16 GB GPU) to stop NVFP4 spilling into shared VRAM. Ignored under None." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-scheduler", children: "Scheduler" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-scheduler",
            className: Pe,
            value: u.scheduler ?? "flow_match_euler",
            onChange: (d) => {
              const f = d.target.value;
              c(
                "scheduler",
                f === "flow_match_euler" ? void 0 : f
              );
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "flow_match_euler", children: "Flow-match Euler — distilled-LTX default" }),
              /* @__PURE__ */ i.jsx("option", { value: "flow_match_heun", children: "Flow-match Heun — ~30% slower, marginally higher quality" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Non-flow-matching schedulers (DDIM, DPM++, UniPC) are intentionally absent — they break on LTX-2.3." })
      ] }),
      /* @__PURE__ */ i.jsx(BC, { advanced: u, setAdvanced: c })
    ] })
  ] });
}
function BC({
  advanced: a,
  setAdvanced: s
}) {
  const { data: u } = dn(
    "ltx:models",
    () => Nt.listModels(),
    { revalidateOnFocus: !1 }
  ), c = a.component_placement ?? {}, d = c.transformer && c.transformer !== "auto" || c.vae && c.vae !== "auto" || c.text_encoder && c.text_encoder !== "auto", f = (h, g) => {
    const v = { ...c };
    g === "auto" ? delete v[h] : v[h] = g;
    const b = Object.keys(v).length === 0 || Object.values(v).every((S) => S === "auto" || S === void 0);
    s("component_placement", b ? void 0 : v);
  }, p = [
    c.transformer && c.transformer !== "auto" ? `T:${c.transformer}` : null,
    c.vae && c.vae !== "auto" ? `V:${c.vae}` : null,
    c.text_encoder && c.text_encoder !== "auto" ? `E:${c.text_encoder}` : null,
    a.quantization && a.quantization !== "none" ? `quant:${a.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ i.jsxs("details", { className: pr, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ i.jsxs("summary", { className: gr, children: [
      "Pipeline tuning ",
      d ? "·" : "",
      " ",
      p ? /* @__PURE__ */ i.jsx("span", { className: xe, children: p }) : null
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: gi, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("span", { className: Oe, children: "Per-component placement" }),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Override where each pipeline component lives. Auto follows the offload preset; explicit values switch the worker away from offload hooks onto direct .to(device) placement." }),
        /* @__PURE__ */ i.jsx(
          cd,
          {
            label: "Transformer",
            value: c.transformer ?? "auto",
            onChange: (h) => f("transformer", h)
          }
        ),
        /* @__PURE__ */ i.jsx(
          cd,
          {
            label: "VAE",
            value: c.vae ?? "auto",
            onChange: (h) => f("vae", h)
          }
        ),
        /* @__PURE__ */ i.jsx(
          cd,
          {
            label: "Text encoder",
            value: c.text_encoder ?? "auto",
            onChange: (h) => f("text_encoder", h)
          }
        )
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-quantization", children: "Weight quantisation" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-quantization",
            className: Pe,
            value: a.quantization ?? "none",
            onChange: (h) => {
              const g = h.target.value;
              s("quantization", g === "none" ? void 0 : g);
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "none", children: "None — raw bf16 (~83 GB, 80 GB+ card)" }),
              /* @__PURE__ */ i.jsx("option", { value: "nf4", children: "NF4 (bnb 4-bit) — ~22 GB, 16 GB-card default" }),
              /* @__PURE__ */ i.jsx("option", { value: "int8", children: "INT8 (bnb 8-bit) — ~42 GB, higher fidelity" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
          "Quantises BOTH the LTX-2.3 transformer and the Gemma-3 text encoder at load. The shipped checkpoint is raw bf16 (~83 GB); nvfp4 defaults to NF4 so it runs on a 16 GB card. Requires",
          " ",
          /* @__PURE__ */ i.jsx("code", { children: "bitsandbytes" }),
          " in the worker venv."
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-decode-timestep", children: "Decode timestep" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-decode-timestep",
            className: Pe,
            type: "number",
            min: 0,
            max: 1,
            step: 0.01,
            value: a.decode_timestep ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "decode_timestep",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.05 (pipeline default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Flow-matching trajectory decode point. 0.0–1.0. Lower → smoother motion at the cost of extra decoder work." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-image-cond-noise", children: "Image-conditioning noise" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-image-cond-noise",
            className: Pe,
            type: "number",
            min: 0,
            max: 0.3,
            step: 5e-3,
            value: a.image_cond_noise_scale ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "image_cond_noise_scale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.025 (pipeline default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Noise injected into the segment-chaining image latent. 0.0–0.3. Lower → sharper continuity across cuts (risk of stutter); higher → more creative drift." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-guidance-rescale", children: "Guidance rescale" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-guidance-rescale",
            className: Pe,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.guidance_rescale ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "guidance_rescale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0 (off)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Rescales CFG to avoid over-saturation when guidance scale is pushed above ~7. 0.0–1.0. Leave at 0 unless you see burnt highlights." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-decode-noise-scale", children: "Decode noise scale" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-decode-noise-scale",
            className: Pe,
            type: "number",
            min: 0,
            max: 0.5,
            step: 5e-3,
            value: a.decode_noise_scale ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "decode_noise_scale",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.025 (default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "VAE-decode noise. 0.0–0.5. Higher → grainier decode." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-condition-strength", children: "Condition strength" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-condition-strength",
            className: Pe,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.condition_strength ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "condition_strength",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0.7 (default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Scene-continuation anchor. 0.0–1.0. 1.0 fully anchors to the prior tail (static); lower lets the next scene animate while keeping identity." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-condition-tail-frames", children: "Condition tail frames" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-condition-tail-frames",
            className: Pe,
            type: "number",
            min: 1,
            max: 120,
            step: 1,
            value: a.condition_tail_frames ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "condition_tail_frames",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "24 (default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Trailing frames of the previous scene fed as the next scene's video condition. 1–120. Larger = more motion context but heavier conditioned VRAM (Q6 spills >16 GB)." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-interpolation", children: "Seam interpolation" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-interpolation",
            className: Pe,
            value: a.interpolation ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "interpolation",
                g === "" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "", children: "Default (overlap_blend)" }),
              /* @__PURE__ */ i.jsx("option", { value: "overlap_blend", children: "overlap_blend — trim + colour match (no model)" }),
              /* @__PURE__ */ i.jsx("option", { value: "film", children: "film — FILM motion bridge (Apache-2.0)" }),
              /* @__PURE__ */ i.jsx("option", { value: "rife2x", children: "rife2x — Practical-RIFE bridge" }),
              /* @__PURE__ */ i.jsx("option", { value: "none", children: "none — hard concat (legacy)" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Scene-boundary treatment. overlap_blend is the proven no-model default; film/rife add a motion-aware bridge (operator-supplied weights, graceful linear fallback)." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-seam-overlap-frames", children: "Seam overlap frames" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-seam-overlap-frames",
            className: Pe,
            type: "number",
            min: 0,
            max: 48,
            step: 1,
            value: a.seam_overlap_frames ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "seam_overlap_frames",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Frames trimmed from the re-rendered conditioned overlap. 0–48." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-seam-blend-frames", children: "Seam blend frames" }),
        /* @__PURE__ */ i.jsx(
          "input",
          {
            id: "ltx-seam-blend-frames",
            className: Pe,
            type: "number",
            min: 0,
            max: 24,
            step: 1,
            value: a.seam_blend_frames ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "seam_blend_frames",
                g === "" ? void 0 : Number(g)
              );
            },
            placeholder: "0 / 6 for model bridges"
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Transition-bridge length. 0–24. A linear bridge ghosts on motion (kept 0 for overlap_blend); model bridges default 6." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-seam-color-match", children: "Seam colour match" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-seam-color-match",
            className: Pe,
            value: a.seam_color_match === void 0 ? "" : a.seam_color_match ? "on" : "off",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "seam_color_match",
                g === "" ? void 0 : g === "on"
              );
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "", children: "Default (on)" }),
              /* @__PURE__ */ i.jsx("option", { value: "on", children: "On — Reinhard match across boundary" }),
              /* @__PURE__ */ i.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Reinhard per-channel colour match removes the exposure/tone step at the cut." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-upscale", children: "720p two-pass upscale" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-upscale",
            className: Pe,
            value: a.upscale === void 0 ? "" : a.upscale ? "on" : "off",
            onChange: (h) => {
              const g = h.target.value;
              s("upscale", g === "" ? void 0 : g === "on");
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "", children: "Default (off — native 768×512)" }),
              /* @__PURE__ */ i.jsx("option", { value: "on", children: "On — render then upscale to 1280×720" }),
              /* @__PURE__ */ i.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Opt-in official two-pass: render native → spatial latent upsample → tiled decode → 720p. Verified peak ≈13.5 GiB." })
      ] }),
      a.upscale === !0 && /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-upscale-mode", children: "Upscale mode" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-upscale-mode",
            className: Pe,
            value: a.upscale_mode ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "upscale_mode",
                g === "" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "", children: "Default (two-pass — refined)" }),
              /* @__PURE__ */ i.jsx("option", { value: "two_pass", children: "Two-pass — refined (crispest; needs Q4_K_M to fit 16 GB)" }),
              /* @__PURE__ */ i.jsx("option", { value: "decoupled", children: "Decoupled — no refine (fits Q5_K_S, faster, softer)" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "Decoupled skips the transformer refine and decodes the upsampled latents directly — the only mode that fits full-frame 720p on a 16 GB card at the Q5_K_S default." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-model-id", children: "GGUF model" }),
        u && u.length === 0 ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
          "No LTX-Video GGUF model installed. Install one from the",
          " ",
          /* @__PURE__ */ i.jsx("a", { href: x1, children: "Model Foundry" }),
          " (search",
          " ",
          /* @__PURE__ */ i.jsx("code", { children: "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF" }),
          "), then reload."
        ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsxs(
            "select",
            {
              id: "ltx-model-id",
              className: Pe,
              value: a.model_id ?? "",
              onChange: (h) => {
                const g = h.target.value;
                s("model_id", g === "" ? void 0 : g);
              },
              children: [
                /* @__PURE__ */ i.jsx("option", { value: "", children: "Default (profile quant)" }),
                (u ?? []).map((h) => /* @__PURE__ */ i.jsxs("option", { value: h.basename, children: [
                  h.basename,
                  " — ",
                  h.label
                ] }, h.basename))
              ]
            }
          ),
          /* @__PURE__ */ i.jsx("span", { className: xe, children: "Per-render GGUF quant. Q5_K_S = balanced default; Q4_K_M = lighter (use for two-pass 720p); Q6_K/Q8_0 do not fit conditioned renders on a 16 GB card." })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: De, children: [
        /* @__PURE__ */ i.jsx("label", { className: Oe, htmlFor: "ltx-vae-tiling", children: "VAE tiling" }),
        /* @__PURE__ */ i.jsxs(
          "select",
          {
            id: "ltx-vae-tiling",
            className: Pe,
            value: a.vae_tiling ?? "",
            onChange: (h) => {
              const g = h.target.value;
              s(
                "vae_tiling",
                g === "" ? void 0 : g
              );
            },
            children: [
              /* @__PURE__ */ i.jsx("option", { value: "", children: "Default (mandatory 16 GB tiling)" }),
              /* @__PURE__ */ i.jsx("option", { value: "aggressive", children: "Aggressive — smaller tiles, lower VAE peak" }),
              /* @__PURE__ */ i.jsx("option", { value: "off", children: "Off — only safe on >16 GB cards" })
            ]
          }
        ),
        /* @__PURE__ */ i.jsx("span", { className: xe, children: "VRAM↔seam tradeoff for the VAE encode/decode. Not the 720p spill lever (that is the transformer — use Decoupled or Q4_K_M). Off disables the mandatory 16 GB tiling." })
      ] })
    ] })
  ] });
}
function cd({
  label: a,
  value: s,
  onChange: u
}) {
  return /* @__PURE__ */ i.jsxs(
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
        /* @__PURE__ */ i.jsx("span", { style: { minWidth: 110, fontSize: 13 }, children: a }),
        ["auto", "cuda", "cpu"].map((c) => /* @__PURE__ */ i.jsxs(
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
              /* @__PURE__ */ i.jsx(
                "input",
                {
                  type: "radio",
                  name: `placement-${a}`,
                  value: c,
                  checked: s === c,
                  onChange: () => u(c)
                }
              ),
              c === "auto" ? "Auto" : c === "cuda" ? "GPU" : "CPU"
            ]
          },
          c
        ))
      ]
    }
  );
}
function qC({ plan: a }) {
  const s = a.vram_risk === "safe" ? E1 : a.vram_risk === "moderate" ? T1 : a.vram_risk === "risky" ? R1 : w1;
  return /* @__PURE__ */ i.jsxs("div", { className: pi, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ i.jsx("h3", { className: sr, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "Mode" }),
      /* @__PURE__ */ i.jsx("span", { className: pl, children: a.mode })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "Segments" }),
      /* @__PURE__ */ i.jsx("span", { className: pl, children: a.segment_count })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "Resolution" }),
      /* @__PURE__ */ i.jsxs("span", { className: pl, children: [
        a.width,
        "×",
        a.height
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "FPS" }),
      /* @__PURE__ */ i.jsxs("span", { className: pl, children: [
        a.base_fps,
        " → ",
        a.output_fps,
        " (",
        a.interpolation,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "Duration" }),
      /* @__PURE__ */ i.jsxs("span", { className: pl, children: [
        a.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "VRAM budget" }),
      /* @__PURE__ */ i.jsxs("span", { className: pl, children: [
        a.gpu_memory_budget_mb,
        " MB"
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "VRAM risk" }),
      /* @__PURE__ */ i.jsx("span", { className: s, children: a.vram_risk })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: La, children: [
      /* @__PURE__ */ i.jsx("span", { className: Ha, children: "Runtime" }),
      /* @__PURE__ */ i.jsx("span", { className: pl, children: a.runtime_profile })
    ] }),
    a.warnings.length > 0 ? /* @__PURE__ */ i.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: a.warnings.map((u) => /* @__PURE__ */ i.jsxs("div", { className: vi, children: [
      /* @__PURE__ */ i.jsx("strong", { children: u.code }),
      ": ",
      u.message
    ] }, u.code)) }) : null
  ] });
}
function LC({
  run: a,
  onCancel: s,
  cancelling: u,
  onRetrySegment: c,
  retryingSegmentIndex: d,
  retryError: f
}) {
  if (!a)
    return /* @__PURE__ */ i.jsxs("section", { className: pi, children: [
      /* @__PURE__ */ i.jsx("h2", { className: sr, children: "Output" }),
      /* @__PURE__ */ i.jsx("p", { className: L1, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const p = a.status === "completed" || a.status === "failed" || a.status === "cancelled", h = a.status !== "completed" && a.status !== "cancelled";
  return /* @__PURE__ */ i.jsxs("section", { className: pi, children: [
    /* @__PURE__ */ i.jsxs("h2", { className: sr, children: [
      "Render ",
      KC(a.id)
    ] }),
    /* @__PURE__ */ i.jsxs("p", { className: xe, children: [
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
    /* @__PURE__ */ i.jsx(HC, { run: a }),
    a.error_code ? /* @__PURE__ */ i.jsxs("div", { className: xi, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ i.jsx("strong", { children: a.error_code }),
      ":",
      " ",
      a.error_message ?? "unknown error"
    ] }) : null,
    f ? /* @__PURE__ */ i.jsx("div", { className: xi, role: "alert", "aria-live": "polite", children: f }) : null,
    /* @__PURE__ */ i.jsx(
      $C,
      {
        segments: a.segments,
        onRetry: h ? c : null,
        retryingSegmentIndex: d
      }
    ),
    a.status === "completed" && a.final_artifact_id ? /* @__PURE__ */ i.jsx(QC, { artifactId: a.final_artifact_id }) : null,
    p ? null : /* @__PURE__ */ i.jsx("div", { className: hr, children: /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        className: N1,
        onClick: s,
        disabled: u,
        "aria-busy": u,
        children: u ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function HC({ run: a }) {
  const s = GC(a), u = VC(a);
  return /* @__PURE__ */ i.jsxs("div", { className: De, children: [
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13
        },
        children: [
          /* @__PURE__ */ i.jsxs("span", { children: [
            /* @__PURE__ */ i.jsx("strong", { children: a.status }),
            u,
            s ? /* @__PURE__ */ i.jsxs("span", { className: xe, children: [
              " · ",
              s
            ] }) : null
          ] }),
          /* @__PURE__ */ i.jsxs("span", { children: [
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
    /* @__PURE__ */ i.jsx("div", { className: z1, children: /* @__PURE__ */ i.jsx(
      "div",
      {
        className: k1,
        style: { width: `${Math.max(2, a.progress_percent)}%` }
      }
    ) })
  ] });
}
function $C({
  segments: a,
  onRetry: s,
  retryingSegmentIndex: u
}) {
  return /* @__PURE__ */ i.jsx("div", { className: C1, children: a.map((c) => {
    const d = u === c.index, f = s !== null && c.status === "failed";
    return /* @__PURE__ */ i.jsxs("div", { className: M1, children: [
      /* @__PURE__ */ i.jsx("span", { className: XC(c.status) }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        "Segment ",
        c.index + 1,
        " · ",
        c.duration_seconds.toFixed(1),
        "s"
      ] }),
      /* @__PURE__ */ i.jsx("span", { className: xe, children: c.status }),
      f ? /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: tr,
          onClick: () => s?.(c.index),
          disabled: u !== null,
          "aria-busy": d,
          "aria-label": `Retry segment ${c.index + 1}`,
          children: d ? "Retrying…" : "Retry"
        }
      ) : null
    ] }, c.index);
  }) });
}
function GC(a) {
  if (a.status === "completed" || a.status === "failed" || a.status === "cancelled" || a.segment_count <= 0)
    return null;
  const s = a.segments.filter(
    (p) => p.status === "completed" && p.started_at && p.completed_at
  );
  if (s.length === 0)
    return null;
  const u = s.reduce((p, h) => {
    const g = Date.parse(h.started_at), v = Date.parse(h.completed_at);
    return !Number.isFinite(g) || !Number.isFinite(v) || v <= g ? p : p + (v - g);
  }, 0);
  if (u === 0)
    return null;
  const c = u / s.length, d = a.segment_count - a.completed_segments;
  if (d <= 0)
    return null;
  const f = d * c;
  return `~${YC(f)} remaining`;
}
function YC(a) {
  const s = Math.round(a / 1e3);
  if (s < 60)
    return `${s}s`;
  const u = Math.floor(s / 60), c = s % 60;
  if (u < 60)
    return c === 0 ? `${u}m` : `${u}m ${c}s`;
  const d = Math.floor(u / 60), f = u % 60;
  return `${d}h ${f}m`;
}
function VC(a) {
  if (!a.restart_count || a.restart_count <= 0)
    return null;
  const s = a.max_restart_count > 0 ? a.max_restart_count : a.restart_count, u = a.last_breach_reason?.trim(), c = u ? `VRAM supervisor breach: ${u}` : "VRAM supervisor halted this chain at least once";
  return /* @__PURE__ */ i.jsxs("span", { className: xe, "aria-live": "polite", title: c, children: [
    " · ",
    "restart ",
    a.restart_count,
    "/",
    s
  ] });
}
function XC(a) {
  switch (a) {
    case "queued":
      return Ng;
    case "rendering":
      return A1;
    case "completed":
      return D1;
    case "failed":
      return O1;
    default:
      return Ng;
  }
}
function QC({ artifactId: a }) {
  const s = Tv(a);
  return /* @__PURE__ */ i.jsxs("div", { className: U1, children: [
    /* @__PURE__ */ i.jsx("video", { className: B1, src: s, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ i.jsx(
      "a",
      {
        className: q1,
        href: s,
        download: `${a}.mp4`,
        children: "Download MP4"
      }
    ),
    /* @__PURE__ */ i.jsxs("p", { className: xe, children: [
      "artifact: ",
      a
    ] })
  ] });
}
function KC(a) {
  return a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}
const or = "ltx23-video-app", FC = new URL("./ltx23-video.css", import.meta.url).href;
class dx extends HTMLElement {
  root = null;
  shadow = null;
  static get observedAttributes() {
    return ["deployment-id", "layout-sizing"];
  }
  attributeChangedCallback() {
    this.paint();
  }
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = qb.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(s) {
    const u = document.createElement("link");
    u.rel = "stylesheet", u.href = FC, s.appendChild(u);
  }
  paint() {
    this.root && this.root.render(
      /* @__PURE__ */ i.jsx(y.StrictMode, { children: /* @__PURE__ */ i.jsx(
        wC,
        {
          deploymentId: this.getAttribute("deployment-id"),
          embedded: this.getAttribute("layout-sizing") === "document",
          onViewChange: (s) => this.setAttribute("data-view", s)
        }
      ) })
    );
  }
}
customElements.get(or) || customElements.define(or, dx);
function ZC() {
  customElements.get(or) || customElements.define(or, dx);
}
export {
  ZC as register
};
//# sourceMappingURL=ltx23-video.js.map
