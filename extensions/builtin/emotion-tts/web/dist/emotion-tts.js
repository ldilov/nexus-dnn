function KE(t, a) {
  for (var s = 0; s < a.length; s++) {
    const i = a[s];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const o in i)
        if (o !== "default" && !(o in t)) {
          const u = Object.getOwnPropertyDescriptor(i, o);
          u && Object.defineProperty(t, o, u.get ? u : {
            enumerable: !0,
            get: () => i[o]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }));
}
function Zx(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var ff = { exports: {} }, Wi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hy;
function XE() {
  if (hy) return Wi;
  hy = 1;
  var t = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function s(i, o, u) {
    var f = null;
    if (u !== void 0 && (f = "" + u), o.key !== void 0 && (f = "" + o.key), "key" in o) {
      u = {};
      for (var m in o)
        m !== "key" && (u[m] = o[m]);
    } else u = o;
    return o = u.ref, {
      $$typeof: t,
      type: i,
      key: f,
      ref: o !== void 0 ? o : null,
      props: u
    };
  }
  return Wi.Fragment = a, Wi.jsx = s, Wi.jsxs = s, Wi;
}
var my;
function QE() {
  return my || (my = 1, ff.exports = XE()), ff.exports;
}
var c = QE(), hf = { exports: {} }, Ge = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var py;
function ZE() {
  if (py) return Ge;
  py = 1;
  var t = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), u = Symbol.for("react.consumer"), f = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), S = Symbol.iterator;
  function w(D) {
    return D === null || typeof D != "object" ? null : (D = S && D[S] || D["@@iterator"], typeof D == "function" ? D : null);
  }
  var j = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, C = Object.assign, M = {};
  function T(D, te, ne) {
    this.props = D, this.context = te, this.refs = M, this.updater = ne || j;
  }
  T.prototype.isReactComponent = {}, T.prototype.setState = function(D, te) {
    if (typeof D != "object" && typeof D != "function" && D != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, D, te, "setState");
  }, T.prototype.forceUpdate = function(D) {
    this.updater.enqueueForceUpdate(this, D, "forceUpdate");
  };
  function O() {
  }
  O.prototype = T.prototype;
  function R(D, te, ne) {
    this.props = D, this.context = te, this.refs = M, this.updater = ne || j;
  }
  var N = R.prototype = new O();
  N.constructor = R, C(N, T.prototype), N.isPureReactComponent = !0;
  var P = Array.isArray;
  function Q() {
  }
  var ee = { H: null, A: null, T: null, S: null }, A = Object.prototype.hasOwnProperty;
  function I(D, te, ne) {
    var G = ne.ref;
    return {
      $$typeof: t,
      type: D,
      key: te,
      ref: G !== void 0 ? G : null,
      props: ne
    };
  }
  function _(D, te) {
    return I(D.type, te, D.props);
  }
  function B(D) {
    return typeof D == "object" && D !== null && D.$$typeof === t;
  }
  function J(D) {
    var te = { "=": "=0", ":": "=2" };
    return "$" + D.replace(/[=:]/g, function(ne) {
      return te[ne];
    });
  }
  var Y = /\/+/g;
  function X(D, te) {
    return typeof D == "object" && D !== null && D.key != null ? J("" + D.key) : te.toString(36);
  }
  function ie(D) {
    switch (D.status) {
      case "fulfilled":
        return D.value;
      case "rejected":
        throw D.reason;
      default:
        switch (typeof D.status == "string" ? D.then(Q, Q) : (D.status = "pending", D.then(
          function(te) {
            D.status === "pending" && (D.status = "fulfilled", D.value = te);
          },
          function(te) {
            D.status === "pending" && (D.status = "rejected", D.reason = te);
          }
        )), D.status) {
          case "fulfilled":
            return D.value;
          case "rejected":
            throw D.reason;
        }
    }
    throw D;
  }
  function k(D, te, ne, G, U) {
    var ae = typeof D;
    (ae === "undefined" || ae === "boolean") && (D = null);
    var ce = !1;
    if (D === null) ce = !0;
    else
      switch (ae) {
        case "bigint":
        case "string":
        case "number":
          ce = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case t:
            case a:
              ce = !0;
              break;
            case b:
              return ce = D._init, k(
                ce(D._payload),
                te,
                ne,
                G,
                U
              );
          }
      }
    if (ce)
      return U = U(D), ce = G === "" ? "." + X(D, 0) : G, P(U) ? (ne = "", ce != null && (ne = ce.replace(Y, "$&/") + "/"), k(U, te, ne, "", function(ot) {
        return ot;
      })) : U != null && (B(U) && (U = _(
        U,
        ne + (U.key == null || D && D.key === U.key ? "" : ("" + U.key).replace(
          Y,
          "$&/"
        ) + "/") + ce
      )), te.push(U)), 1;
    ce = 0;
    var ye = G === "" ? "." : G + ":";
    if (P(D))
      for (var Re = 0; Re < D.length; Re++)
        G = D[Re], ae = ye + X(G, Re), ce += k(
          G,
          te,
          ne,
          ae,
          U
        );
    else if (Re = w(D), typeof Re == "function")
      for (D = Re.call(D), Re = 0; !(G = D.next()).done; )
        G = G.value, ae = ye + X(G, Re++), ce += k(
          G,
          te,
          ne,
          ae,
          U
        );
    else if (ae === "object") {
      if (typeof D.then == "function")
        return k(
          ie(D),
          te,
          ne,
          G,
          U
        );
      throw te = String(D), Error(
        "Objects are not valid as a React child (found: " + (te === "[object Object]" ? "object with keys {" + Object.keys(D).join(", ") + "}" : te) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ce;
  }
  function q(D, te, ne) {
    if (D == null) return D;
    var G = [], U = 0;
    return k(D, G, "", "", function(ae) {
      return te.call(ne, ae, U++);
    }), G;
  }
  function $(D) {
    if (D._status === -1) {
      var te = D._result;
      te = te(), te.then(
        function(ne) {
          (D._status === 0 || D._status === -1) && (D._status = 1, D._result = ne);
        },
        function(ne) {
          (D._status === 0 || D._status === -1) && (D._status = 2, D._result = ne);
        }
      ), D._status === -1 && (D._status = 0, D._result = te);
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var W = typeof reportError == "function" ? reportError : function(D) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var te = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof D == "object" && D !== null && typeof D.message == "string" ? String(D.message) : String(D),
        error: D
      });
      if (!window.dispatchEvent(te)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", D);
      return;
    }
    console.error(D);
  }, me = {
    map: q,
    forEach: function(D, te, ne) {
      q(
        D,
        function() {
          te.apply(this, arguments);
        },
        ne
      );
    },
    count: function(D) {
      var te = 0;
      return q(D, function() {
        te++;
      }), te;
    },
    toArray: function(D) {
      return q(D, function(te) {
        return te;
      }) || [];
    },
    only: function(D) {
      if (!B(D))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return D;
    }
  };
  return Ge.Activity = v, Ge.Children = me, Ge.Component = T, Ge.Fragment = s, Ge.Profiler = o, Ge.PureComponent = R, Ge.StrictMode = i, Ge.Suspense = y, Ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee, Ge.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(D) {
      return ee.H.useMemoCache(D);
    }
  }, Ge.cache = function(D) {
    return function() {
      return D.apply(null, arguments);
    };
  }, Ge.cacheSignal = function() {
    return null;
  }, Ge.cloneElement = function(D, te, ne) {
    if (D == null)
      throw Error(
        "The argument must be a React element, but you passed " + D + "."
      );
    var G = C({}, D.props), U = D.key;
    if (te != null)
      for (ae in te.key !== void 0 && (U = "" + te.key), te)
        !A.call(te, ae) || ae === "key" || ae === "__self" || ae === "__source" || ae === "ref" && te.ref === void 0 || (G[ae] = te[ae]);
    var ae = arguments.length - 2;
    if (ae === 1) G.children = ne;
    else if (1 < ae) {
      for (var ce = Array(ae), ye = 0; ye < ae; ye++)
        ce[ye] = arguments[ye + 2];
      G.children = ce;
    }
    return I(D.type, U, G);
  }, Ge.createContext = function(D) {
    return D = {
      $$typeof: f,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, D.Provider = D, D.Consumer = {
      $$typeof: u,
      _context: D
    }, D;
  }, Ge.createElement = function(D, te, ne) {
    var G, U = {}, ae = null;
    if (te != null)
      for (G in te.key !== void 0 && (ae = "" + te.key), te)
        A.call(te, G) && G !== "key" && G !== "__self" && G !== "__source" && (U[G] = te[G]);
    var ce = arguments.length - 2;
    if (ce === 1) U.children = ne;
    else if (1 < ce) {
      for (var ye = Array(ce), Re = 0; Re < ce; Re++)
        ye[Re] = arguments[Re + 2];
      U.children = ye;
    }
    if (D && D.defaultProps)
      for (G in ce = D.defaultProps, ce)
        U[G] === void 0 && (U[G] = ce[G]);
    return I(D, ae, U);
  }, Ge.createRef = function() {
    return { current: null };
  }, Ge.forwardRef = function(D) {
    return { $$typeof: m, render: D };
  }, Ge.isValidElement = B, Ge.lazy = function(D) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: D },
      _init: $
    };
  }, Ge.memo = function(D, te) {
    return {
      $$typeof: p,
      type: D,
      compare: te === void 0 ? null : te
    };
  }, Ge.startTransition = function(D) {
    var te = ee.T, ne = {};
    ee.T = ne;
    try {
      var G = D(), U = ee.S;
      U !== null && U(ne, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then(Q, W);
    } catch (ae) {
      W(ae);
    } finally {
      te !== null && ne.types !== null && (te.types = ne.types), ee.T = te;
    }
  }, Ge.unstable_useCacheRefresh = function() {
    return ee.H.useCacheRefresh();
  }, Ge.use = function(D) {
    return ee.H.use(D);
  }, Ge.useActionState = function(D, te, ne) {
    return ee.H.useActionState(D, te, ne);
  }, Ge.useCallback = function(D, te) {
    return ee.H.useCallback(D, te);
  }, Ge.useContext = function(D) {
    return ee.H.useContext(D);
  }, Ge.useDebugValue = function() {
  }, Ge.useDeferredValue = function(D, te) {
    return ee.H.useDeferredValue(D, te);
  }, Ge.useEffect = function(D, te) {
    return ee.H.useEffect(D, te);
  }, Ge.useEffectEvent = function(D) {
    return ee.H.useEffectEvent(D);
  }, Ge.useId = function() {
    return ee.H.useId();
  }, Ge.useImperativeHandle = function(D, te, ne) {
    return ee.H.useImperativeHandle(D, te, ne);
  }, Ge.useInsertionEffect = function(D, te) {
    return ee.H.useInsertionEffect(D, te);
  }, Ge.useLayoutEffect = function(D, te) {
    return ee.H.useLayoutEffect(D, te);
  }, Ge.useMemo = function(D, te) {
    return ee.H.useMemo(D, te);
  }, Ge.useOptimistic = function(D, te) {
    return ee.H.useOptimistic(D, te);
  }, Ge.useReducer = function(D, te, ne) {
    return ee.H.useReducer(D, te, ne);
  }, Ge.useRef = function(D) {
    return ee.H.useRef(D);
  }, Ge.useState = function(D) {
    return ee.H.useState(D);
  }, Ge.useSyncExternalStore = function(D, te, ne) {
    return ee.H.useSyncExternalStore(
      D,
      te,
      ne
    );
  }, Ge.useTransition = function() {
    return ee.H.useTransition();
  }, Ge.version = "19.2.5", Ge;
}
var gy;
function Uh() {
  return gy || (gy = 1, hf.exports = ZE()), hf.exports;
}
var g = Uh();
const we = /* @__PURE__ */ Zx(g), JE = /* @__PURE__ */ KE({
  __proto__: null,
  default: we
}, [g]);
var mf = { exports: {} }, el = {}, pf = { exports: {} }, gf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vy;
function WE() {
  return vy || (vy = 1, (function(t) {
    function a(k, q) {
      var $ = k.length;
      k.push(q);
      e: for (; 0 < $; ) {
        var W = $ - 1 >>> 1, me = k[W];
        if (0 < o(me, q))
          k[W] = q, k[$] = me, $ = W;
        else break e;
      }
    }
    function s(k) {
      return k.length === 0 ? null : k[0];
    }
    function i(k) {
      if (k.length === 0) return null;
      var q = k[0], $ = k.pop();
      if ($ !== q) {
        k[0] = $;
        e: for (var W = 0, me = k.length, D = me >>> 1; W < D; ) {
          var te = 2 * (W + 1) - 1, ne = k[te], G = te + 1, U = k[G];
          if (0 > o(ne, $))
            G < me && 0 > o(U, ne) ? (k[W] = U, k[G] = $, W = G) : (k[W] = ne, k[te] = $, W = te);
          else if (G < me && 0 > o(U, $))
            k[W] = U, k[G] = $, W = G;
          else break e;
        }
      }
      return q;
    }
    function o(k, q) {
      var $ = k.sortIndex - q.sortIndex;
      return $ !== 0 ? $ : k.id - q.id;
    }
    if (t.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      t.unstable_now = function() {
        return u.now();
      };
    } else {
      var f = Date, m = f.now();
      t.unstable_now = function() {
        return f.now() - m;
      };
    }
    var y = [], p = [], b = 1, v = null, S = 3, w = !1, j = !1, C = !1, M = !1, T = typeof setTimeout == "function" ? setTimeout : null, O = typeof clearTimeout == "function" ? clearTimeout : null, R = typeof setImmediate < "u" ? setImmediate : null;
    function N(k) {
      for (var q = s(p); q !== null; ) {
        if (q.callback === null) i(p);
        else if (q.startTime <= k)
          i(p), q.sortIndex = q.expirationTime, a(y, q);
        else break;
        q = s(p);
      }
    }
    function P(k) {
      if (C = !1, N(k), !j)
        if (s(y) !== null)
          j = !0, Q || (Q = !0, J());
        else {
          var q = s(p);
          q !== null && ie(P, q.startTime - k);
        }
    }
    var Q = !1, ee = -1, A = 5, I = -1;
    function _() {
      return M ? !0 : !(t.unstable_now() - I < A);
    }
    function B() {
      if (M = !1, Q) {
        var k = t.unstable_now();
        I = k;
        var q = !0;
        try {
          e: {
            j = !1, C && (C = !1, O(ee), ee = -1), w = !0;
            var $ = S;
            try {
              t: {
                for (N(k), v = s(y); v !== null && !(v.expirationTime > k && _()); ) {
                  var W = v.callback;
                  if (typeof W == "function") {
                    v.callback = null, S = v.priorityLevel;
                    var me = W(
                      v.expirationTime <= k
                    );
                    if (k = t.unstable_now(), typeof me == "function") {
                      v.callback = me, N(k), q = !0;
                      break t;
                    }
                    v === s(y) && i(y), N(k);
                  } else i(y);
                  v = s(y);
                }
                if (v !== null) q = !0;
                else {
                  var D = s(p);
                  D !== null && ie(
                    P,
                    D.startTime - k
                  ), q = !1;
                }
              }
              break e;
            } finally {
              v = null, S = $, w = !1;
            }
            q = void 0;
          }
        } finally {
          q ? J() : Q = !1;
        }
      }
    }
    var J;
    if (typeof R == "function")
      J = function() {
        R(B);
      };
    else if (typeof MessageChannel < "u") {
      var Y = new MessageChannel(), X = Y.port2;
      Y.port1.onmessage = B, J = function() {
        X.postMessage(null);
      };
    } else
      J = function() {
        T(B, 0);
      };
    function ie(k, q) {
      ee = T(function() {
        k(t.unstable_now());
      }, q);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(k) {
      k.callback = null;
    }, t.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : A = 0 < k ? Math.floor(1e3 / k) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, t.unstable_next = function(k) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = S;
      }
      var $ = S;
      S = q;
      try {
        return k();
      } finally {
        S = $;
      }
    }, t.unstable_requestPaint = function() {
      M = !0;
    }, t.unstable_runWithPriority = function(k, q) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3;
      }
      var $ = S;
      S = k;
      try {
        return q();
      } finally {
        S = $;
      }
    }, t.unstable_scheduleCallback = function(k, q, $) {
      var W = t.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? W + $ : W) : $ = W, k) {
        case 1:
          var me = -1;
          break;
        case 2:
          me = 250;
          break;
        case 5:
          me = 1073741823;
          break;
        case 4:
          me = 1e4;
          break;
        default:
          me = 5e3;
      }
      return me = $ + me, k = {
        id: b++,
        callback: q,
        priorityLevel: k,
        startTime: $,
        expirationTime: me,
        sortIndex: -1
      }, $ > W ? (k.sortIndex = $, a(p, k), s(y) === null && k === s(p) && (C ? (O(ee), ee = -1) : C = !0, ie(P, $ - W))) : (k.sortIndex = me, a(y, k), j || w || (j = !0, Q || (Q = !0, J()))), k;
    }, t.unstable_shouldYield = _, t.unstable_wrapCallback = function(k) {
      var q = S;
      return function() {
        var $ = S;
        S = q;
        try {
          return k.apply(this, arguments);
        } finally {
          S = $;
        }
      };
    };
  })(gf)), gf;
}
var yy;
function eN() {
  return yy || (yy = 1, pf.exports = WE()), pf.exports;
}
var vf = { exports: {} }, vn = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var by;
function tN() {
  if (by) return vn;
  by = 1;
  var t = Uh();
  function a(y) {
    var p = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + y + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var i = {
    d: {
      f: s,
      r: function() {
        throw Error(a(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, o = Symbol.for("react.portal");
  function u(y, p, b) {
    var v = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: v == null ? null : "" + v,
      children: y,
      containerInfo: p,
      implementation: b
    };
  }
  var f = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(y, p) {
    if (y === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return vn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, vn.createPortal = function(y, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(a(299));
    return u(y, p, null, b);
  }, vn.flushSync = function(y) {
    var p = f.T, b = i.p;
    try {
      if (f.T = null, i.p = 2, y) return y();
    } finally {
      f.T = p, i.p = b, i.d.f();
    }
  }, vn.preconnect = function(y, p) {
    typeof y == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, i.d.C(y, p));
  }, vn.prefetchDNS = function(y) {
    typeof y == "string" && i.d.D(y);
  }, vn.preinit = function(y, p) {
    if (typeof y == "string" && p && typeof p.as == "string") {
      var b = p.as, v = m(b, p.crossOrigin), S = typeof p.integrity == "string" ? p.integrity : void 0, w = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? i.d.S(
        y,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: v,
          integrity: S,
          fetchPriority: w
        }
      ) : b === "script" && i.d.X(y, {
        crossOrigin: v,
        integrity: S,
        fetchPriority: w,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, vn.preinitModule = function(y, p) {
    if (typeof y == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = m(
            p.as,
            p.crossOrigin
          );
          i.d.M(y, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0
          });
        }
      } else p == null && i.d.M(y);
  }, vn.preload = function(y, p) {
    if (typeof y == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, v = m(b, p.crossOrigin);
      i.d.L(y, b, {
        crossOrigin: v,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, vn.preloadModule = function(y, p) {
    if (typeof y == "string")
      if (p) {
        var b = m(p.as, p.crossOrigin);
        i.d.m(y, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0
        });
      } else i.d.m(y);
  }, vn.requestFormReset = function(y) {
    i.d.r(y);
  }, vn.unstable_batchedUpdates = function(y, p) {
    return y(p);
  }, vn.useFormState = function(y, p, b) {
    return f.H.useFormState(y, p, b);
  }, vn.useFormStatus = function() {
    return f.H.useHostTransitionStatus();
  }, vn.version = "19.2.5", vn;
}
var xy;
function Jx() {
  if (xy) return vf.exports;
  xy = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), vf.exports = tN(), vf.exports;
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
var Sy;
function nN() {
  if (Sy) return el;
  Sy = 1;
  var t = eN(), a = Uh(), s = Jx();
  function i(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var r = 2; r < arguments.length; r++)
        n += "&args[]=" + encodeURIComponent(arguments[r]);
    }
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function u(e) {
    var n = e, r = e;
    if (e.alternate) for (; n.return; ) n = n.return;
    else {
      e = n;
      do
        n = e, (n.flags & 4098) !== 0 && (r = n.return), e = n.return;
      while (e);
    }
    return n.tag === 3 ? r : null;
  }
  function f(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (u(e) !== e)
      throw Error(i(188));
  }
  function p(e) {
    var n = e.alternate;
    if (!n) {
      if (n = u(e), n === null) throw Error(i(188));
      return n !== e ? null : e;
    }
    for (var r = e, l = n; ; ) {
      var d = r.return;
      if (d === null) break;
      var h = d.alternate;
      if (h === null) {
        if (l = d.return, l !== null) {
          r = l;
          continue;
        }
        break;
      }
      if (d.child === h.child) {
        for (h = d.child; h; ) {
          if (h === r) return y(d), e;
          if (h === l) return y(d), n;
          h = h.sibling;
        }
        throw Error(i(188));
      }
      if (r.return !== l.return) r = d, l = h;
      else {
        for (var x = !1, E = d.child; E; ) {
          if (E === r) {
            x = !0, r = d, l = h;
            break;
          }
          if (E === l) {
            x = !0, l = d, r = h;
            break;
          }
          E = E.sibling;
        }
        if (!x) {
          for (E = h.child; E; ) {
            if (E === r) {
              x = !0, r = h, l = d;
              break;
            }
            if (E === l) {
              x = !0, l = h, r = d;
              break;
            }
            E = E.sibling;
          }
          if (!x) throw Error(i(189));
        }
      }
      if (r.alternate !== l) throw Error(i(190));
    }
    if (r.tag !== 3) throw Error(i(188));
    return r.stateNode.current === r ? e : n;
  }
  function b(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e;
    for (e = e.child; e !== null; ) {
      if (n = b(e), n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  var v = Object.assign, S = Symbol.for("react.element"), w = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), C = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), T = Symbol.for("react.profiler"), O = Symbol.for("react.consumer"), R = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), ee = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), _ = Symbol.for("react.memo_cache_sentinel"), B = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = B && e[B] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Y = Symbol.for("react.client.reference");
  function X(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Y ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case C:
        return "Fragment";
      case T:
        return "Profiler";
      case M:
        return "StrictMode";
      case P:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case I:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case j:
          return "Portal";
        case R:
          return e.displayName || "Context";
        case O:
          return (e._context.displayName || "Context") + ".Consumer";
        case N:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ee:
          return n = e.displayName || null, n !== null ? n : X(e.type) || "Memo";
        case A:
          n = e._payload, e = e._init;
          try {
            return X(e(n));
          } catch {
          }
      }
    return null;
  }
  var ie = Array.isArray, k = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, q = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, W = [], me = -1;
  function D(e) {
    return { current: e };
  }
  function te(e) {
    0 > me || (e.current = W[me], W[me] = null, me--);
  }
  function ne(e, n) {
    me++, W[me] = e.current, e.current = n;
  }
  var G = D(null), U = D(null), ae = D(null), ce = D(null);
  function ye(e, n) {
    switch (ne(ae, n), ne(U, e), ne(G, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? Lv(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = Lv(n), e = $v(n, e);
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
    te(G), ne(G, e);
  }
  function Re() {
    te(G), te(U), te(ae);
  }
  function ot(e) {
    e.memoizedState !== null && ne(ce, e);
    var n = G.current, r = $v(n, e.type);
    n !== r && (ne(U, e), ne(G, r));
  }
  function Ne(e) {
    U.current === e && (te(G), te(U)), ce.current === e && (te(ce), Xi._currentValue = $);
  }
  var We, Be;
  function Pe(e) {
    if (We === void 0)
      try {
        throw Error();
      } catch (r) {
        var n = r.stack.trim().match(/\n( *(at )?)/);
        We = n && n[1] || "", Be = -1 < r.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < r.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + We + e + Be;
  }
  var sn = !1;
  function qt(e, n) {
    if (!e || sn) return "";
    sn = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var he = function() {
                throw Error();
              };
              if (Object.defineProperty(he.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(he, []);
                } catch (oe) {
                  var le = oe;
                }
                Reflect.construct(e, [], he);
              } else {
                try {
                  he.call();
                } catch (oe) {
                  le = oe;
                }
                e.call(he.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (oe) {
                le = oe;
              }
              (he = e()) && typeof he.catch == "function" && he.catch(function() {
              });
            }
          } catch (oe) {
            if (oe && le && typeof oe.stack == "string")
              return [oe.stack, le.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var d = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      d && d.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var h = l.DetermineComponentFrameRoot(), x = h[0], E = h[1];
      if (x && E) {
        var L = x.split(`
`), se = E.split(`
`);
        for (d = l = 0; l < L.length && !L[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; d < se.length && !se[d].includes(
          "DetermineComponentFrameRoot"
        ); )
          d++;
        if (l === L.length || d === se.length)
          for (l = L.length - 1, d = se.length - 1; 1 <= l && 0 <= d && L[l] !== se[d]; )
            d--;
        for (; 1 <= l && 0 <= d; l--, d--)
          if (L[l] !== se[d]) {
            if (l !== 1 || d !== 1)
              do
                if (l--, d--, 0 > d || L[l] !== se[d]) {
                  var de = `
` + L[l].replace(" at new ", " at ");
                  return e.displayName && de.includes("<anonymous>") && (de = de.replace("<anonymous>", e.displayName)), de;
                }
              while (1 <= l && 0 <= d);
            break;
          }
      }
    } finally {
      sn = !1, Error.prepareStackTrace = r;
    }
    return (r = e ? e.displayName || e.name : "") ? Pe(r) : "";
  }
  function Mt(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Pe(e.type);
      case 16:
        return Pe("Lazy");
      case 13:
        return e.child !== n && n !== null ? Pe("Suspense Fallback") : Pe("Suspense");
      case 19:
        return Pe("SuspenseList");
      case 0:
      case 15:
        return qt(e.type, !1);
      case 11:
        return qt(e.type.render, !1);
      case 1:
        return qt(e.type, !0);
      case 31:
        return Pe("Activity");
      default:
        return "";
    }
  }
  function Ce(e) {
    try {
      var n = "", r = null;
      do
        n += Mt(e, r), r = e, e = e.return;
      while (e);
      return n;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Ve = Object.prototype.hasOwnProperty, dt = t.unstable_scheduleCallback, At = t.unstable_cancelCallback, Xe = t.unstable_shouldYield, at = t.unstable_requestPaint, vt = t.unstable_now, Se = t.unstable_getCurrentPriorityLevel, Le = t.unstable_ImmediatePriority, Fe = t.unstable_UserBlockingPriority, rt = t.unstable_NormalPriority, xt = t.unstable_LowPriority, Tt = t.unstable_IdlePriority, kn = t.log, Sn = t.unstable_setDisableYieldValue, pn = null, Pt = null;
  function zt(e) {
    if (typeof kn == "function" && Sn(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode(pn, e);
      } catch {
      }
  }
  var It = Math.clz32 ? Math.clz32 : cn, Dn = Math.log, zn = Math.LN2;
  function cn(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Dn(e) / zn | 0) | 0;
  }
  var wn = 256, ue = 262144, Me = 4194304;
  function je(e) {
    var n = e & 42;
    if (n !== 0) return n;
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
  function ge(e, n, r) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var d = 0, h = e.suspendedLanes, x = e.pingedLanes;
    e = e.warmLanes;
    var E = l & 134217727;
    return E !== 0 ? (l = E & ~h, l !== 0 ? d = je(l) : (x &= E, x !== 0 ? d = je(x) : r || (r = E & ~e, r !== 0 && (d = je(r))))) : (E = l & ~h, E !== 0 ? d = je(E) : x !== 0 ? d = je(x) : r || (r = l & ~e, r !== 0 && (d = je(r)))), d === 0 ? 0 : n !== 0 && n !== d && (n & h) === 0 && (h = d & -d, r = n & -n, h >= r || h === 32 && (r & 4194048) !== 0) ? n : d;
  }
  function Ye(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function F(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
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
        return n + 5e3;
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
  function pe() {
    var e = Me;
    return Me <<= 1, (Me & 62914560) === 0 && (Me = 4194304), e;
  }
  function $e(e) {
    for (var n = [], r = 0; 31 > r; r++) n.push(e);
    return n;
  }
  function _e(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ke(e, n, r, l, d, h) {
    var x = e.pendingLanes;
    e.pendingLanes = r, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= r, e.entangledLanes &= r, e.errorRecoveryDisabledLanes &= r, e.shellSuspendCounter = 0;
    var E = e.entanglements, L = e.expirationTimes, se = e.hiddenUpdates;
    for (r = x & ~r; 0 < r; ) {
      var de = 31 - It(r), he = 1 << de;
      E[de] = 0, L[de] = -1;
      var le = se[de];
      if (le !== null)
        for (se[de] = null, de = 0; de < le.length; de++) {
          var oe = le[de];
          oe !== null && (oe.lane &= -536870913);
        }
      r &= ~he;
    }
    l !== 0 && St(e, l, 0), h !== 0 && d === 0 && e.tag !== 0 && (e.suspendedLanes |= h & ~(x & ~n));
  }
  function St(e, n, r) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var l = 31 - It(n);
    e.entangledLanes |= n, e.entanglements[l] = e.entanglements[l] | 1073741824 | r & 261930;
  }
  function wt(e, n) {
    var r = e.entangledLanes |= n;
    for (e = e.entanglements; r; ) {
      var l = 31 - It(r), d = 1 << l;
      d & n | e[l] & n && (e[l] |= n), r &= ~d;
    }
  }
  function z(e, n) {
    var r = n & -n;
    return r = (r & 42) !== 0 ? 1 : H(r), (r & (e.suspendedLanes | n)) !== 0 ? 0 : r;
  }
  function H(e) {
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
  function Z(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ve() {
    var e = q.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : iy(e.type));
  }
  function be(e, n) {
    var r = q.p;
    try {
      return q.p = e, n();
    } finally {
      q.p = r;
    }
  }
  var Ae = Math.random().toString(36).slice(2), xe = "__reactFiber$" + Ae, Ee = "__reactProps$" + Ae, ze = "__reactContainer$" + Ae, Te = "__reactEvents$" + Ae, qe = "__reactListeners$" + Ae, Ue = "__reactHandles$" + Ae, ht = "__reactResources$" + Ae, et = "__reactMarker$" + Ae;
  function Rt(e) {
    delete e[xe], delete e[Ee], delete e[Te], delete e[qe], delete e[Ue];
  }
  function jt(e) {
    var n = e[xe];
    if (n) return n;
    for (var r = e.parentNode; r; ) {
      if (n = r[ze] || r[xe]) {
        if (r = n.alternate, n.child !== null || r !== null && r.child !== null)
          for (e = Fv(e); e !== null; ) {
            if (r = e[xe]) return r;
            e = Fv(e);
          }
        return n;
      }
      e = r, r = e.parentNode;
    }
    return null;
  }
  function Ut(e) {
    if (e = e[xe] || e[ze]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function st(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(i(33));
  }
  function Qt(e) {
    var n = e[ht];
    return n || (n = e[ht] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function kt(e) {
    e[et] = !0;
  }
  var Fa = /* @__PURE__ */ new Set(), ia = {};
  function ln(e, n) {
    ma(e, n), ma(e + "Capture", n);
  }
  function ma(e, n) {
    for (ia[e] = n, e = 0; e < n.length; e++)
      Fa.add(n[e]);
  }
  var Mr = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), pa = {}, Ar = {};
  function is(e) {
    return Ve.call(Ar, e) ? !0 : Ve.call(pa, e) ? !1 : Mr.test(e) ? Ar[e] = !0 : (pa[e] = !0, !1);
  }
  function tt(e, n, r) {
    if (is(n))
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(n);
            return;
          case "boolean":
            var l = n.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(n);
              return;
            }
        }
        e.setAttribute(n, "" + r);
      }
  }
  function Yt(e, n, r) {
    if (r === null) e.removeAttribute(n);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttribute(n, "" + r);
    }
  }
  function gn(e, n, r, l) {
    if (l === null) e.removeAttribute(r);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(r);
          return;
      }
      e.setAttributeNS(n, r, "" + l);
    }
  }
  function Zt(e) {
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
  function Ot(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function ls(e, n, r) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      n
    );
    if (!e.hasOwnProperty(n) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var d = l.get, h = l.set;
      return Object.defineProperty(e, n, {
        configurable: !0,
        get: function() {
          return d.call(this);
        },
        set: function(x) {
          r = "" + x, h.call(this, x);
        }
      }), Object.defineProperty(e, n, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return r;
        },
        setValue: function(x) {
          r = "" + x;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[n];
        }
      };
    }
  }
  function os(e) {
    if (!e._valueTracker) {
      var n = Ot(e) ? "checked" : "value";
      e._valueTracker = ls(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function zl(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var r = n.getValue(), l = "";
    return e && (l = Ot(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== r ? (n.setValue(e), !0) : !1;
  }
  function Ol(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var qw = /[\n"\\]/g;
  function Pn(e) {
    return e.replace(
      qw,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function su(e, n, r, l, d, h, x, E) {
    e.name = "", x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.type = x : e.removeAttribute("type"), n != null ? x === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + Zt(n)) : e.value !== "" + Zt(n) && (e.value = "" + Zt(n)) : x !== "submit" && x !== "reset" || e.removeAttribute("value"), n != null ? iu(e, x, Zt(n)) : r != null ? iu(e, x, Zt(r)) : l != null && e.removeAttribute("value"), d == null && h != null && (e.defaultChecked = !!h), d != null && (e.checked = d && typeof d != "function" && typeof d != "symbol"), E != null && typeof E != "function" && typeof E != "symbol" && typeof E != "boolean" ? e.name = "" + Zt(E) : e.removeAttribute("name");
  }
  function Mm(e, n, r, l, d, h, x, E) {
    if (h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.type = h), n != null || r != null) {
      if (!(h !== "submit" && h !== "reset" || n != null)) {
        os(e);
        return;
      }
      r = r != null ? "" + Zt(r) : "", n = n != null ? "" + Zt(n) : r, E || n === e.value || (e.value = n), e.defaultValue = n;
    }
    l = l ?? d, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = E ? e.checked : !!l, e.defaultChecked = !!l, x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" && (e.name = x), os(e);
  }
  function iu(e, n, r) {
    n === "number" && Ol(e.ownerDocument) === e || e.defaultValue === "" + r || (e.defaultValue = "" + r);
  }
  function cs(e, n, r, l) {
    if (e = e.options, n) {
      n = {};
      for (var d = 0; d < r.length; d++)
        n["$" + r[d]] = !0;
      for (r = 0; r < e.length; r++)
        d = n.hasOwnProperty("$" + e[r].value), e[r].selected !== d && (e[r].selected = d), d && l && (e[r].defaultSelected = !0);
    } else {
      for (r = "" + Zt(r), n = null, d = 0; d < e.length; d++) {
        if (e[d].value === r) {
          e[d].selected = !0, l && (e[d].defaultSelected = !0);
          return;
        }
        n !== null || e[d].disabled || (n = e[d]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function Am(e, n, r) {
    if (n != null && (n = "" + Zt(n), n !== e.value && (e.value = n), r == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = r != null ? "" + Zt(r) : "";
  }
  function km(e, n, r, l) {
    if (n == null) {
      if (l != null) {
        if (r != null) throw Error(i(92));
        if (ie(l)) {
          if (1 < l.length) throw Error(i(93));
          l = l[0];
        }
        r = l;
      }
      r == null && (r = ""), n = r;
    }
    r = Zt(n), e.defaultValue = r, l = e.textContent, l === r && l !== "" && l !== null && (e.value = l), os(e);
  }
  function us(e, n) {
    if (n) {
      var r = e.firstChild;
      if (r && r === e.lastChild && r.nodeType === 3) {
        r.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var Hw = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Dm(e, n, r) {
    var l = n.indexOf("--") === 0;
    r == null || typeof r == "boolean" || r === "" ? l ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : l ? e.setProperty(n, r) : typeof r != "number" || r === 0 || Hw.has(n) ? n === "float" ? e.cssFloat = r : e[n] = ("" + r).trim() : e[n] = r + "px";
  }
  function zm(e, n, r) {
    if (n != null && typeof n != "object")
      throw Error(i(62));
    if (e = e.style, r != null) {
      for (var l in r)
        !r.hasOwnProperty(l) || n != null && n.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var d in n)
        l = n[d], n.hasOwnProperty(d) && r[d] !== l && Dm(e, d, l);
    } else
      for (var h in n)
        n.hasOwnProperty(h) && Dm(e, h, n[h]);
  }
  function lu(e) {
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
  var Fw = /* @__PURE__ */ new Map([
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
  ]), Pw = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ll(e) {
    return Pw.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function wa() {
  }
  var ou = null;
  function cu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ds = null, fs = null;
  function Om(e) {
    var n = Ut(e);
    if (n && (e = n.stateNode)) {
      var r = e[Ee] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (su(
            e,
            r.value,
            r.defaultValue,
            r.defaultValue,
            r.checked,
            r.defaultChecked,
            r.type,
            r.name
          ), n = r.name, r.type === "radio" && n != null) {
            for (r = e; r.parentNode; ) r = r.parentNode;
            for (r = r.querySelectorAll(
              'input[name="' + Pn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < r.length; n++) {
              var l = r[n];
              if (l !== e && l.form === e.form) {
                var d = l[Ee] || null;
                if (!d) throw Error(i(90));
                su(
                  l,
                  d.value,
                  d.defaultValue,
                  d.defaultValue,
                  d.checked,
                  d.defaultChecked,
                  d.type,
                  d.name
                );
              }
            }
            for (n = 0; n < r.length; n++)
              l = r[n], l.form === e.form && zl(l);
          }
          break e;
        case "textarea":
          Am(e, r.value, r.defaultValue);
          break e;
        case "select":
          n = r.value, n != null && cs(e, !!r.multiple, n, !1);
      }
    }
  }
  var uu = !1;
  function Lm(e, n, r) {
    if (uu) return e(n, r);
    uu = !0;
    try {
      var l = e(n);
      return l;
    } finally {
      if (uu = !1, (ds !== null || fs !== null) && (Eo(), ds && (n = ds, e = fs, fs = ds = null, Om(n), e)))
        for (n = 0; n < e.length; n++) Om(e[n]);
    }
  }
  function fi(e, n) {
    var r = e.stateNode;
    if (r === null) return null;
    var l = r[Ee] || null;
    if (l === null) return null;
    r = l[n];
    e: switch (n) {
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
    if (r && typeof r != "function")
      throw Error(
        i(231, n, typeof r)
      );
    return r;
  }
  var ja = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), du = !1;
  if (ja)
    try {
      var hi = {};
      Object.defineProperty(hi, "passive", {
        get: function() {
          du = !0;
        }
      }), window.addEventListener("test", hi, hi), window.removeEventListener("test", hi, hi);
    } catch {
      du = !1;
    }
  var Pa = null, fu = null, $l = null;
  function $m() {
    if ($l) return $l;
    var e, n = fu, r = n.length, l, d = "value" in Pa ? Pa.value : Pa.textContent, h = d.length;
    for (e = 0; e < r && n[e] === d[e]; e++) ;
    var x = r - e;
    for (l = 1; l <= x && n[r - l] === d[h - l]; l++) ;
    return $l = d.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Ul(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bl() {
    return !0;
  }
  function Um() {
    return !1;
  }
  function En(e) {
    function n(r, l, d, h, x) {
      this._reactName = r, this._targetInst = d, this.type = l, this.nativeEvent = h, this.target = x, this.currentTarget = null;
      for (var E in e)
        e.hasOwnProperty(E) && (r = e[E], this[E] = r ? r(h) : h[E]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Bl : Um, this.isPropagationStopped = Um, this;
    }
    return v(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var r = this.nativeEvent;
        r && (r.preventDefault ? r.preventDefault() : typeof r.returnValue != "unknown" && (r.returnValue = !1), this.isDefaultPrevented = Bl);
      },
      stopPropagation: function() {
        var r = this.nativeEvent;
        r && (r.stopPropagation ? r.stopPropagation() : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0), this.isPropagationStopped = Bl);
      },
      persist: function() {
      },
      isPersistent: Bl
    }), n;
  }
  var kr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Il = En(kr), mi = v({}, kr, { view: 0, detail: 0 }), Yw = En(mi), hu, mu, pi, Vl = v({}, mi, {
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
    getModifierState: gu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== pi && (pi && e.type === "mousemove" ? (hu = e.screenX - pi.screenX, mu = e.screenY - pi.screenY) : mu = hu = 0, pi = e), hu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : mu;
    }
  }), Bm = En(Vl), Gw = v({}, Vl, { dataTransfer: 0 }), Kw = En(Gw), Xw = v({}, mi, { relatedTarget: 0 }), pu = En(Xw), Qw = v({}, kr, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zw = En(Qw), Jw = v({}, kr, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Ww = En(Jw), ej = v({}, kr, { data: 0 }), Im = En(ej), tj = {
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
  }, nj = {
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
  }, aj = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function rj(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = aj[e]) ? !!n[e] : !1;
  }
  function gu() {
    return rj;
  }
  var sj = v({}, mi, {
    key: function(e) {
      if (e.key) {
        var n = tj[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = Ul(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nj[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: gu,
    charCode: function(e) {
      return e.type === "keypress" ? Ul(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ul(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), ij = En(sj), lj = v({}, Vl, {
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
  }), Vm = En(lj), oj = v({}, mi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: gu
  }), cj = En(oj), uj = v({}, kr, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), dj = En(uj), fj = v({}, Vl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), hj = En(fj), mj = v({}, kr, {
    newState: 0,
    oldState: 0
  }), pj = En(mj), gj = [9, 13, 27, 32], vu = ja && "CompositionEvent" in window, gi = null;
  ja && "documentMode" in document && (gi = document.documentMode);
  var vj = ja && "TextEvent" in window && !gi, qm = ja && (!vu || gi && 8 < gi && 11 >= gi), Hm = " ", Fm = !1;
  function Pm(e, n) {
    switch (e) {
      case "keyup":
        return gj.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ym(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var hs = !1;
  function yj(e, n) {
    switch (e) {
      case "compositionend":
        return Ym(n);
      case "keypress":
        return n.which !== 32 ? null : (Fm = !0, Hm);
      case "textInput":
        return e = n.data, e === Hm && Fm ? null : e;
      default:
        return null;
    }
  }
  function bj(e, n) {
    if (hs)
      return e === "compositionend" || !vu && Pm(e, n) ? (e = $m(), $l = fu = Pa = null, hs = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return qm && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var xj = {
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
  function Gm(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!xj[e.type] : n === "textarea";
  }
  function Km(e, n, r, l) {
    ds ? fs ? fs.push(l) : fs = [l] : ds = l, n = Ao(n, "onChange"), 0 < n.length && (r = new Il(
      "onChange",
      "change",
      null,
      r,
      l
    ), e.push({ event: r, listeners: n }));
  }
  var vi = null, yi = null;
  function Sj(e) {
    Mv(e, 0);
  }
  function ql(e) {
    var n = st(e);
    if (zl(n)) return e;
  }
  function Xm(e, n) {
    if (e === "change") return n;
  }
  var Qm = !1;
  if (ja) {
    var yu;
    if (ja) {
      var bu = "oninput" in document;
      if (!bu) {
        var Zm = document.createElement("div");
        Zm.setAttribute("oninput", "return;"), bu = typeof Zm.oninput == "function";
      }
      yu = bu;
    } else yu = !1;
    Qm = yu && (!document.documentMode || 9 < document.documentMode);
  }
  function Jm() {
    vi && (vi.detachEvent("onpropertychange", Wm), yi = vi = null);
  }
  function Wm(e) {
    if (e.propertyName === "value" && ql(yi)) {
      var n = [];
      Km(
        n,
        yi,
        e,
        cu(e)
      ), Lm(Sj, n);
    }
  }
  function wj(e, n, r) {
    e === "focusin" ? (Jm(), vi = n, yi = r, vi.attachEvent("onpropertychange", Wm)) : e === "focusout" && Jm();
  }
  function jj(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ql(yi);
  }
  function Ej(e, n) {
    if (e === "click") return ql(n);
  }
  function Nj(e, n) {
    if (e === "input" || e === "change")
      return ql(n);
  }
  function Cj(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var On = typeof Object.is == "function" ? Object.is : Cj;
  function bi(e, n) {
    if (On(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var r = Object.keys(e), l = Object.keys(n);
    if (r.length !== l.length) return !1;
    for (l = 0; l < r.length; l++) {
      var d = r[l];
      if (!Ve.call(n, d) || !On(e[d], n[d]))
        return !1;
    }
    return !0;
  }
  function ep(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function tp(e, n) {
    var r = ep(e);
    e = 0;
    for (var l; r; ) {
      if (r.nodeType === 3) {
        if (l = e + r.textContent.length, e <= n && l >= n)
          return { node: r, offset: n - e };
        e = l;
      }
      e: {
        for (; r; ) {
          if (r.nextSibling) {
            r = r.nextSibling;
            break e;
          }
          r = r.parentNode;
        }
        r = void 0;
      }
      r = ep(r);
    }
  }
  function np(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? np(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function ap(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = Ol(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var r = typeof n.contentWindow.location.href == "string";
      } catch {
        r = !1;
      }
      if (r) e = n.contentWindow;
      else break;
      n = Ol(e.document);
    }
    return n;
  }
  function xu(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var Tj = ja && "documentMode" in document && 11 >= document.documentMode, ms = null, Su = null, xi = null, wu = !1;
  function rp(e, n, r) {
    var l = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    wu || ms == null || ms !== Ol(l) || (l = ms, "selectionStart" in l && xu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), xi && bi(xi, l) || (xi = l, l = Ao(Su, "onSelect"), 0 < l.length && (n = new Il(
      "onSelect",
      "select",
      null,
      n,
      r
    ), e.push({ event: n, listeners: l }), n.target = ms)));
  }
  function Dr(e, n) {
    var r = {};
    return r[e.toLowerCase()] = n.toLowerCase(), r["Webkit" + e] = "webkit" + n, r["Moz" + e] = "moz" + n, r;
  }
  var ps = {
    animationend: Dr("Animation", "AnimationEnd"),
    animationiteration: Dr("Animation", "AnimationIteration"),
    animationstart: Dr("Animation", "AnimationStart"),
    transitionrun: Dr("Transition", "TransitionRun"),
    transitionstart: Dr("Transition", "TransitionStart"),
    transitioncancel: Dr("Transition", "TransitionCancel"),
    transitionend: Dr("Transition", "TransitionEnd")
  }, ju = {}, sp = {};
  ja && (sp = document.createElement("div").style, "AnimationEvent" in window || (delete ps.animationend.animation, delete ps.animationiteration.animation, delete ps.animationstart.animation), "TransitionEvent" in window || delete ps.transitionend.transition);
  function zr(e) {
    if (ju[e]) return ju[e];
    if (!ps[e]) return e;
    var n = ps[e], r;
    for (r in n)
      if (n.hasOwnProperty(r) && r in sp)
        return ju[e] = n[r];
    return e;
  }
  var ip = zr("animationend"), lp = zr("animationiteration"), op = zr("animationstart"), Rj = zr("transitionrun"), _j = zr("transitionstart"), Mj = zr("transitioncancel"), cp = zr("transitionend"), up = /* @__PURE__ */ new Map(), Eu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Eu.push("scrollEnd");
  function la(e, n) {
    up.set(e, n), ln(n, [e]);
  }
  var Hl = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Yn = [], gs = 0, Nu = 0;
  function Fl() {
    for (var e = gs, n = Nu = gs = 0; n < e; ) {
      var r = Yn[n];
      Yn[n++] = null;
      var l = Yn[n];
      Yn[n++] = null;
      var d = Yn[n];
      Yn[n++] = null;
      var h = Yn[n];
      if (Yn[n++] = null, l !== null && d !== null) {
        var x = l.pending;
        x === null ? d.next = d : (d.next = x.next, x.next = d), l.pending = d;
      }
      h !== 0 && dp(r, d, h);
    }
  }
  function Pl(e, n, r, l) {
    Yn[gs++] = e, Yn[gs++] = n, Yn[gs++] = r, Yn[gs++] = l, Nu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Cu(e, n, r, l) {
    return Pl(e, n, r, l), Yl(e);
  }
  function Or(e, n) {
    return Pl(e, null, null, n), Yl(e);
  }
  function dp(e, n, r) {
    e.lanes |= r;
    var l = e.alternate;
    l !== null && (l.lanes |= r);
    for (var d = !1, h = e.return; h !== null; )
      h.childLanes |= r, l = h.alternate, l !== null && (l.childLanes |= r), h.tag === 22 && (e = h.stateNode, e === null || e._visibility & 1 || (d = !0)), e = h, h = h.return;
    return e.tag === 3 ? (h = e.stateNode, d && n !== null && (d = 31 - It(r), e = h.hiddenUpdates, l = e[d], l === null ? e[d] = [n] : l.push(n), n.lane = r | 536870912), h) : null;
  }
  function Yl(e) {
    if (50 < qi)
      throw qi = 0, Od = null, Error(i(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var vs = {};
  function Aj(e, n, r, l) {
    this.tag = e, this.key = r, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ln(e, n, r, l) {
    return new Aj(e, n, r, l);
  }
  function Tu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ea(e, n) {
    var r = e.alternate;
    return r === null ? (r = Ln(
      e.tag,
      n,
      e.key,
      e.mode
    ), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = n, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 65011712, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, n = e.dependencies, r.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
  }
  function fp(e, n) {
    e.flags &= 65011714;
    var r = e.alternate;
    return r === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = r.childLanes, e.lanes = r.lanes, e.child = r.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = r.memoizedProps, e.memoizedState = r.memoizedState, e.updateQueue = r.updateQueue, e.type = r.type, n = r.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function Gl(e, n, r, l, d, h) {
    var x = 0;
    if (l = e, typeof e == "function") Tu(e) && (x = 1);
    else if (typeof e == "string")
      x = LE(
        e,
        r,
        G.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case I:
          return e = Ln(31, r, n, d), e.elementType = I, e.lanes = h, e;
        case C:
          return Lr(r.children, d, h, n);
        case M:
          x = 8, d |= 24;
          break;
        case T:
          return e = Ln(12, r, n, d | 2), e.elementType = T, e.lanes = h, e;
        case P:
          return e = Ln(13, r, n, d), e.elementType = P, e.lanes = h, e;
        case Q:
          return e = Ln(19, r, n, d), e.elementType = Q, e.lanes = h, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case R:
                x = 10;
                break e;
              case O:
                x = 9;
                break e;
              case N:
                x = 11;
                break e;
              case ee:
                x = 14;
                break e;
              case A:
                x = 16, l = null;
                break e;
            }
          x = 29, r = Error(
            i(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return n = Ln(x, r, n, d), n.elementType = e, n.type = l, n.lanes = h, n;
  }
  function Lr(e, n, r, l) {
    return e = Ln(7, e, l, n), e.lanes = r, e;
  }
  function Ru(e, n, r) {
    return e = Ln(6, e, null, n), e.lanes = r, e;
  }
  function hp(e) {
    var n = Ln(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function _u(e, n, r) {
    return n = Ln(
      4,
      e.children !== null ? e.children : [],
      e.key,
      n
    ), n.lanes = r, n.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, n;
  }
  var mp = /* @__PURE__ */ new WeakMap();
  function Gn(e, n) {
    if (typeof e == "object" && e !== null) {
      var r = mp.get(e);
      return r !== void 0 ? r : (n = {
        value: e,
        source: n,
        stack: Ce(n)
      }, mp.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: Ce(n)
    };
  }
  var ys = [], bs = 0, Kl = null, Si = 0, Kn = [], Xn = 0, Ya = null, ga = 1, va = "";
  function Na(e, n) {
    ys[bs++] = Si, ys[bs++] = Kl, Kl = e, Si = n;
  }
  function pp(e, n, r) {
    Kn[Xn++] = ga, Kn[Xn++] = va, Kn[Xn++] = Ya, Ya = e;
    var l = ga;
    e = va;
    var d = 32 - It(l) - 1;
    l &= ~(1 << d), r += 1;
    var h = 32 - It(n) + d;
    if (30 < h) {
      var x = d - d % 5;
      h = (l & (1 << x) - 1).toString(32), l >>= x, d -= x, ga = 1 << 32 - It(n) + d | r << d | l, va = h + e;
    } else
      ga = 1 << h | r << d | l, va = e;
  }
  function Mu(e) {
    e.return !== null && (Na(e, 1), pp(e, 1, 0));
  }
  function Au(e) {
    for (; e === Kl; )
      Kl = ys[--bs], ys[bs] = null, Si = ys[--bs], ys[bs] = null;
    for (; e === Ya; )
      Ya = Kn[--Xn], Kn[Xn] = null, va = Kn[--Xn], Kn[Xn] = null, ga = Kn[--Xn], Kn[Xn] = null;
  }
  function gp(e, n) {
    Kn[Xn++] = ga, Kn[Xn++] = va, Kn[Xn++] = Ya, ga = n.id, va = n.overflow, Ya = e;
  }
  var un = null, Lt = null, ft = !1, Ga = null, Qn = !1, ku = Error(i(519));
  function Ka(e) {
    var n = Error(
      i(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw wi(Gn(n, e)), ku;
  }
  function vp(e) {
    var n = e.stateNode, r = e.type, l = e.memoizedProps;
    switch (n[xe] = e, n[Ee] = l, r) {
      case "dialog":
        lt("cancel", n), lt("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        lt("load", n);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Fi.length; r++)
          lt(Fi[r], n);
        break;
      case "source":
        lt("error", n);
        break;
      case "img":
      case "image":
      case "link":
        lt("error", n), lt("load", n);
        break;
      case "details":
        lt("toggle", n);
        break;
      case "input":
        lt("invalid", n), Mm(
          n,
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
        lt("invalid", n);
        break;
      case "textarea":
        lt("invalid", n), km(n, l.value, l.defaultValue, l.children);
    }
    r = l.children, typeof r != "string" && typeof r != "number" && typeof r != "bigint" || n.textContent === "" + r || l.suppressHydrationWarning === !0 || zv(n.textContent, r) ? (l.popover != null && (lt("beforetoggle", n), lt("toggle", n)), l.onScroll != null && lt("scroll", n), l.onScrollEnd != null && lt("scrollend", n), l.onClick != null && (n.onclick = wa), n = !0) : n = !1, n || Ka(e, !0);
  }
  function yp(e) {
    for (un = e.return; un; )
      switch (un.tag) {
        case 5:
        case 31:
        case 13:
          Qn = !1;
          return;
        case 27:
        case 3:
          Qn = !0;
          return;
        default:
          un = un.return;
      }
  }
  function xs(e) {
    if (e !== un) return !1;
    if (!ft) return yp(e), ft = !0, !1;
    var n = e.tag, r;
    if ((r = n !== 3 && n !== 27) && ((r = n === 5) && (r = e.type, r = !(r !== "form" && r !== "button") || Qd(e.type, e.memoizedProps)), r = !r), r && Lt && Ka(e), yp(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      Lt = Hv(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      Lt = Hv(e);
    } else
      n === 27 ? (n = Lt, or(e.type) ? (e = tf, tf = null, Lt = e) : Lt = n) : Lt = un ? Jn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function $r() {
    Lt = un = null, ft = !1;
  }
  function Du() {
    var e = Ga;
    return e !== null && (Rn === null ? Rn = e : Rn.push.apply(
      Rn,
      e
    ), Ga = null), e;
  }
  function wi(e) {
    Ga === null ? Ga = [e] : Ga.push(e);
  }
  var zu = D(null), Ur = null, Ca = null;
  function Xa(e, n, r) {
    ne(zu, n._currentValue), n._currentValue = r;
  }
  function Ta(e) {
    e._currentValue = zu.current, te(zu);
  }
  function Ou(e, n, r) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, l !== null && (l.childLanes |= n)) : l !== null && (l.childLanes & n) !== n && (l.childLanes |= n), e === r) break;
      e = e.return;
    }
  }
  function Lu(e, n, r, l) {
    var d = e.child;
    for (d !== null && (d.return = e); d !== null; ) {
      var h = d.dependencies;
      if (h !== null) {
        var x = d.child;
        h = h.firstContext;
        e: for (; h !== null; ) {
          var E = h;
          h = d;
          for (var L = 0; L < n.length; L++)
            if (E.context === n[L]) {
              h.lanes |= r, E = h.alternate, E !== null && (E.lanes |= r), Ou(
                h.return,
                r,
                e
              ), l || (x = null);
              break e;
            }
          h = E.next;
        }
      } else if (d.tag === 18) {
        if (x = d.return, x === null) throw Error(i(341));
        x.lanes |= r, h = x.alternate, h !== null && (h.lanes |= r), Ou(x, r, e), x = null;
      } else x = d.child;
      if (x !== null) x.return = d;
      else
        for (x = d; x !== null; ) {
          if (x === e) {
            x = null;
            break;
          }
          if (d = x.sibling, d !== null) {
            d.return = x.return, x = d;
            break;
          }
          x = x.return;
        }
      d = x;
    }
  }
  function Ss(e, n, r, l) {
    e = null;
    for (var d = n, h = !1; d !== null; ) {
      if (!h) {
        if ((d.flags & 524288) !== 0) h = !0;
        else if ((d.flags & 262144) !== 0) break;
      }
      if (d.tag === 10) {
        var x = d.alternate;
        if (x === null) throw Error(i(387));
        if (x = x.memoizedProps, x !== null) {
          var E = d.type;
          On(d.pendingProps.value, x.value) || (e !== null ? e.push(E) : e = [E]);
        }
      } else if (d === ce.current) {
        if (x = d.alternate, x === null) throw Error(i(387));
        x.memoizedState.memoizedState !== d.memoizedState.memoizedState && (e !== null ? e.push(Xi) : e = [Xi]);
      }
      d = d.return;
    }
    e !== null && Lu(
      n,
      e,
      r,
      l
    ), n.flags |= 262144;
  }
  function Xl(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!On(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Br(e) {
    Ur = e, Ca = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function dn(e) {
    return bp(Ur, e);
  }
  function Ql(e, n) {
    return Ur === null && Br(e), bp(e, n);
  }
  function bp(e, n) {
    var r = n._currentValue;
    if (n = { context: n, memoizedValue: r, next: null }, Ca === null) {
      if (e === null) throw Error(i(308));
      Ca = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else Ca = Ca.next = n;
    return r;
  }
  var kj = typeof AbortController < "u" ? AbortController : function() {
    var e = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(r, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      n.aborted = !0, e.forEach(function(r) {
        return r();
      });
    };
  }, Dj = t.unstable_scheduleCallback, zj = t.unstable_NormalPriority, Jt = {
    $$typeof: R,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function $u() {
    return {
      controller: new kj(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ji(e) {
    e.refCount--, e.refCount === 0 && Dj(zj, function() {
      e.controller.abort();
    });
  }
  var Ei = null, Uu = 0, ws = 0, js = null;
  function Oj(e, n) {
    if (Ei === null) {
      var r = Ei = [];
      Uu = 0, ws = Vd(), js = {
        status: "pending",
        value: void 0,
        then: function(l) {
          r.push(l);
        }
      };
    }
    return Uu++, n.then(xp, xp), n;
  }
  function xp() {
    if (--Uu === 0 && Ei !== null) {
      js !== null && (js.status = "fulfilled");
      var e = Ei;
      Ei = null, ws = 0, js = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function Lj(e, n) {
    var r = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(d) {
        r.push(d);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = n;
        for (var d = 0; d < r.length; d++) (0, r[d])(n);
      },
      function(d) {
        for (l.status = "rejected", l.reason = d, d = 0; d < r.length; d++)
          (0, r[d])(void 0);
      }
    ), l;
  }
  var Sp = k.S;
  k.S = function(e, n) {
    rv = vt(), typeof n == "object" && n !== null && typeof n.then == "function" && Oj(e, n), Sp !== null && Sp(e, n);
  };
  var Ir = D(null);
  function Bu() {
    var e = Ir.current;
    return e !== null ? e : _t.pooledCache;
  }
  function Zl(e, n) {
    n === null ? ne(Ir, Ir.current) : ne(Ir, n.pool);
  }
  function wp() {
    var e = Bu();
    return e === null ? null : { parent: Jt._currentValue, pool: e };
  }
  var Es = Error(i(460)), Iu = Error(i(474)), Jl = Error(i(542)), Wl = { then: function() {
  } };
  function jp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Ep(e, n, r) {
    switch (r = e[r], r === void 0 ? e.push(n) : r !== n && (n.then(wa, wa), n = r), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, Cp(e), e;
      default:
        if (typeof n.status == "string") n.then(wa, wa);
        else {
          if (e = _t, e !== null && 100 < e.shellSuspendCounter)
            throw Error(i(482));
          e = n, e.status = "pending", e.then(
            function(l) {
              if (n.status === "pending") {
                var d = n;
                d.status = "fulfilled", d.value = l;
              }
            },
            function(l) {
              if (n.status === "pending") {
                var d = n;
                d.status = "rejected", d.reason = l;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw e = n.reason, Cp(e), e;
        }
        throw qr = n, Es;
    }
  }
  function Vr(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (r) {
      throw r !== null && typeof r == "object" && typeof r.then == "function" ? (qr = r, Es) : r;
    }
  }
  var qr = null;
  function Np() {
    if (qr === null) throw Error(i(459));
    var e = qr;
    return qr = null, e;
  }
  function Cp(e) {
    if (e === Es || e === Jl)
      throw Error(i(483));
  }
  var Ns = null, Ni = 0;
  function eo(e) {
    var n = Ni;
    return Ni += 1, Ns === null && (Ns = []), Ep(Ns, e, n);
  }
  function Ci(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function to(e, n) {
    throw n.$$typeof === S ? Error(i(525)) : (e = Object.prototype.toString.call(n), Error(
      i(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function Tp(e) {
    function n(K, V) {
      if (e) {
        var re = K.deletions;
        re === null ? (K.deletions = [V], K.flags |= 16) : re.push(V);
      }
    }
    function r(K, V) {
      if (!e) return null;
      for (; V !== null; )
        n(K, V), V = V.sibling;
      return null;
    }
    function l(K) {
      for (var V = /* @__PURE__ */ new Map(); K !== null; )
        K.key !== null ? V.set(K.key, K) : V.set(K.index, K), K = K.sibling;
      return V;
    }
    function d(K, V) {
      return K = Ea(K, V), K.index = 0, K.sibling = null, K;
    }
    function h(K, V, re) {
      return K.index = re, e ? (re = K.alternate, re !== null ? (re = re.index, re < V ? (K.flags |= 67108866, V) : re) : (K.flags |= 67108866, V)) : (K.flags |= 1048576, V);
    }
    function x(K) {
      return e && K.alternate === null && (K.flags |= 67108866), K;
    }
    function E(K, V, re, fe) {
      return V === null || V.tag !== 6 ? (V = Ru(re, K.mode, fe), V.return = K, V) : (V = d(V, re), V.return = K, V);
    }
    function L(K, V, re, fe) {
      var Ie = re.type;
      return Ie === C ? de(
        K,
        V,
        re.props.children,
        fe,
        re.key
      ) : V !== null && (V.elementType === Ie || typeof Ie == "object" && Ie !== null && Ie.$$typeof === A && Vr(Ie) === V.type) ? (V = d(V, re.props), Ci(V, re), V.return = K, V) : (V = Gl(
        re.type,
        re.key,
        re.props,
        null,
        K.mode,
        fe
      ), Ci(V, re), V.return = K, V);
    }
    function se(K, V, re, fe) {
      return V === null || V.tag !== 4 || V.stateNode.containerInfo !== re.containerInfo || V.stateNode.implementation !== re.implementation ? (V = _u(re, K.mode, fe), V.return = K, V) : (V = d(V, re.children || []), V.return = K, V);
    }
    function de(K, V, re, fe, Ie) {
      return V === null || V.tag !== 7 ? (V = Lr(
        re,
        K.mode,
        fe,
        Ie
      ), V.return = K, V) : (V = d(V, re), V.return = K, V);
    }
    function he(K, V, re) {
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return V = Ru(
          "" + V,
          K.mode,
          re
        ), V.return = K, V;
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case w:
            return re = Gl(
              V.type,
              V.key,
              V.props,
              null,
              K.mode,
              re
            ), Ci(re, V), re.return = K, re;
          case j:
            return V = _u(
              V,
              K.mode,
              re
            ), V.return = K, V;
          case A:
            return V = Vr(V), he(K, V, re);
        }
        if (ie(V) || J(V))
          return V = Lr(
            V,
            K.mode,
            re,
            null
          ), V.return = K, V;
        if (typeof V.then == "function")
          return he(K, eo(V), re);
        if (V.$$typeof === R)
          return he(
            K,
            Ql(K, V),
            re
          );
        to(K, V);
      }
      return null;
    }
    function le(K, V, re, fe) {
      var Ie = V !== null ? V.key : null;
      if (typeof re == "string" && re !== "" || typeof re == "number" || typeof re == "bigint")
        return Ie !== null ? null : E(K, V, "" + re, fe);
      if (typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case w:
            return re.key === Ie ? L(K, V, re, fe) : null;
          case j:
            return re.key === Ie ? se(K, V, re, fe) : null;
          case A:
            return re = Vr(re), le(K, V, re, fe);
        }
        if (ie(re) || J(re))
          return Ie !== null ? null : de(K, V, re, fe, null);
        if (typeof re.then == "function")
          return le(
            K,
            V,
            eo(re),
            fe
          );
        if (re.$$typeof === R)
          return le(
            K,
            V,
            Ql(K, re),
            fe
          );
        to(K, re);
      }
      return null;
    }
    function oe(K, V, re, fe, Ie) {
      if (typeof fe == "string" && fe !== "" || typeof fe == "number" || typeof fe == "bigint")
        return K = K.get(re) || null, E(V, K, "" + fe, Ie);
      if (typeof fe == "object" && fe !== null) {
        switch (fe.$$typeof) {
          case w:
            return K = K.get(
              fe.key === null ? re : fe.key
            ) || null, L(V, K, fe, Ie);
          case j:
            return K = K.get(
              fe.key === null ? re : fe.key
            ) || null, se(V, K, fe, Ie);
          case A:
            return fe = Vr(fe), oe(
              K,
              V,
              re,
              fe,
              Ie
            );
        }
        if (ie(fe) || J(fe))
          return K = K.get(re) || null, de(V, K, fe, Ie, null);
        if (typeof fe.then == "function")
          return oe(
            K,
            V,
            re,
            eo(fe),
            Ie
          );
        if (fe.$$typeof === R)
          return oe(
            K,
            V,
            re,
            Ql(V, fe),
            Ie
          );
        to(V, fe);
      }
      return null;
    }
    function ke(K, V, re, fe) {
      for (var Ie = null, mt = null, Oe = V, Je = V = 0, ut = null; Oe !== null && Je < re.length; Je++) {
        Oe.index > Je ? (ut = Oe, Oe = null) : ut = Oe.sibling;
        var pt = le(
          K,
          Oe,
          re[Je],
          fe
        );
        if (pt === null) {
          Oe === null && (Oe = ut);
          break;
        }
        e && Oe && pt.alternate === null && n(K, Oe), V = h(pt, V, Je), mt === null ? Ie = pt : mt.sibling = pt, mt = pt, Oe = ut;
      }
      if (Je === re.length)
        return r(K, Oe), ft && Na(K, Je), Ie;
      if (Oe === null) {
        for (; Je < re.length; Je++)
          Oe = he(K, re[Je], fe), Oe !== null && (V = h(
            Oe,
            V,
            Je
          ), mt === null ? Ie = Oe : mt.sibling = Oe, mt = Oe);
        return ft && Na(K, Je), Ie;
      }
      for (Oe = l(Oe); Je < re.length; Je++)
        ut = oe(
          Oe,
          K,
          Je,
          re[Je],
          fe
        ), ut !== null && (e && ut.alternate !== null && Oe.delete(
          ut.key === null ? Je : ut.key
        ), V = h(
          ut,
          V,
          Je
        ), mt === null ? Ie = ut : mt.sibling = ut, mt = ut);
      return e && Oe.forEach(function(hr) {
        return n(K, hr);
      }), ft && Na(K, Je), Ie;
    }
    function He(K, V, re, fe) {
      if (re == null) throw Error(i(151));
      for (var Ie = null, mt = null, Oe = V, Je = V = 0, ut = null, pt = re.next(); Oe !== null && !pt.done; Je++, pt = re.next()) {
        Oe.index > Je ? (ut = Oe, Oe = null) : ut = Oe.sibling;
        var hr = le(K, Oe, pt.value, fe);
        if (hr === null) {
          Oe === null && (Oe = ut);
          break;
        }
        e && Oe && hr.alternate === null && n(K, Oe), V = h(hr, V, Je), mt === null ? Ie = hr : mt.sibling = hr, mt = hr, Oe = ut;
      }
      if (pt.done)
        return r(K, Oe), ft && Na(K, Je), Ie;
      if (Oe === null) {
        for (; !pt.done; Je++, pt = re.next())
          pt = he(K, pt.value, fe), pt !== null && (V = h(pt, V, Je), mt === null ? Ie = pt : mt.sibling = pt, mt = pt);
        return ft && Na(K, Je), Ie;
      }
      for (Oe = l(Oe); !pt.done; Je++, pt = re.next())
        pt = oe(Oe, K, Je, pt.value, fe), pt !== null && (e && pt.alternate !== null && Oe.delete(pt.key === null ? Je : pt.key), V = h(pt, V, Je), mt === null ? Ie = pt : mt.sibling = pt, mt = pt);
      return e && Oe.forEach(function(GE) {
        return n(K, GE);
      }), ft && Na(K, Je), Ie;
    }
    function Ct(K, V, re, fe) {
      if (typeof re == "object" && re !== null && re.type === C && re.key === null && (re = re.props.children), typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case w:
            e: {
              for (var Ie = re.key; V !== null; ) {
                if (V.key === Ie) {
                  if (Ie = re.type, Ie === C) {
                    if (V.tag === 7) {
                      r(
                        K,
                        V.sibling
                      ), fe = d(
                        V,
                        re.props.children
                      ), fe.return = K, K = fe;
                      break e;
                    }
                  } else if (V.elementType === Ie || typeof Ie == "object" && Ie !== null && Ie.$$typeof === A && Vr(Ie) === V.type) {
                    r(
                      K,
                      V.sibling
                    ), fe = d(V, re.props), Ci(fe, re), fe.return = K, K = fe;
                    break e;
                  }
                  r(K, V);
                  break;
                } else n(K, V);
                V = V.sibling;
              }
              re.type === C ? (fe = Lr(
                re.props.children,
                K.mode,
                fe,
                re.key
              ), fe.return = K, K = fe) : (fe = Gl(
                re.type,
                re.key,
                re.props,
                null,
                K.mode,
                fe
              ), Ci(fe, re), fe.return = K, K = fe);
            }
            return x(K);
          case j:
            e: {
              for (Ie = re.key; V !== null; ) {
                if (V.key === Ie)
                  if (V.tag === 4 && V.stateNode.containerInfo === re.containerInfo && V.stateNode.implementation === re.implementation) {
                    r(
                      K,
                      V.sibling
                    ), fe = d(V, re.children || []), fe.return = K, K = fe;
                    break e;
                  } else {
                    r(K, V);
                    break;
                  }
                else n(K, V);
                V = V.sibling;
              }
              fe = _u(re, K.mode, fe), fe.return = K, K = fe;
            }
            return x(K);
          case A:
            return re = Vr(re), Ct(
              K,
              V,
              re,
              fe
            );
        }
        if (ie(re))
          return ke(
            K,
            V,
            re,
            fe
          );
        if (J(re)) {
          if (Ie = J(re), typeof Ie != "function") throw Error(i(150));
          return re = Ie.call(re), He(
            K,
            V,
            re,
            fe
          );
        }
        if (typeof re.then == "function")
          return Ct(
            K,
            V,
            eo(re),
            fe
          );
        if (re.$$typeof === R)
          return Ct(
            K,
            V,
            Ql(K, re),
            fe
          );
        to(K, re);
      }
      return typeof re == "string" && re !== "" || typeof re == "number" || typeof re == "bigint" ? (re = "" + re, V !== null && V.tag === 6 ? (r(K, V.sibling), fe = d(V, re), fe.return = K, K = fe) : (r(K, V), fe = Ru(re, K.mode, fe), fe.return = K, K = fe), x(K)) : r(K, V);
    }
    return function(K, V, re, fe) {
      try {
        Ni = 0;
        var Ie = Ct(
          K,
          V,
          re,
          fe
        );
        return Ns = null, Ie;
      } catch (Oe) {
        if (Oe === Es || Oe === Jl) throw Oe;
        var mt = Ln(29, Oe, null, K.mode);
        return mt.lanes = fe, mt.return = K, mt;
      } finally {
      }
    };
  }
  var Hr = Tp(!0), Rp = Tp(!1), Qa = !1;
  function Vu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function qu(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Za(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ja(e, n, r) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (gt & 2) !== 0) {
      var d = l.pending;
      return d === null ? n.next = n : (n.next = d.next, d.next = n), l.pending = n, n = Yl(e), dp(e, null, r), n;
    }
    return Pl(e, l, n, r), Yl(e);
  }
  function Ti(e, n, r) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (r & 4194048) !== 0)) {
      var l = n.lanes;
      l &= e.pendingLanes, r |= l, n.lanes = r, wt(e, r);
    }
  }
  function Hu(e, n) {
    var r = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, r === l)) {
      var d = null, h = null;
      if (r = r.firstBaseUpdate, r !== null) {
        do {
          var x = {
            lane: r.lane,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          };
          h === null ? d = h = x : h = h.next = x, r = r.next;
        } while (r !== null);
        h === null ? d = h = n : h = h.next = n;
      } else d = h = n;
      r = {
        baseState: l.baseState,
        firstBaseUpdate: d,
        lastBaseUpdate: h,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = r;
      return;
    }
    e = r.lastBaseUpdate, e === null ? r.firstBaseUpdate = n : e.next = n, r.lastBaseUpdate = n;
  }
  var Fu = !1;
  function Ri() {
    if (Fu) {
      var e = js;
      if (e !== null) throw e;
    }
  }
  function _i(e, n, r, l) {
    Fu = !1;
    var d = e.updateQueue;
    Qa = !1;
    var h = d.firstBaseUpdate, x = d.lastBaseUpdate, E = d.shared.pending;
    if (E !== null) {
      d.shared.pending = null;
      var L = E, se = L.next;
      L.next = null, x === null ? h = se : x.next = se, x = L;
      var de = e.alternate;
      de !== null && (de = de.updateQueue, E = de.lastBaseUpdate, E !== x && (E === null ? de.firstBaseUpdate = se : E.next = se, de.lastBaseUpdate = L));
    }
    if (h !== null) {
      var he = d.baseState;
      x = 0, de = se = L = null, E = h;
      do {
        var le = E.lane & -536870913, oe = le !== E.lane;
        if (oe ? (ct & le) === le : (l & le) === le) {
          le !== 0 && le === ws && (Fu = !0), de !== null && (de = de.next = {
            lane: 0,
            tag: E.tag,
            payload: E.payload,
            callback: null,
            next: null
          });
          e: {
            var ke = e, He = E;
            le = n;
            var Ct = r;
            switch (He.tag) {
              case 1:
                if (ke = He.payload, typeof ke == "function") {
                  he = ke.call(Ct, he, le);
                  break e;
                }
                he = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = He.payload, le = typeof ke == "function" ? ke.call(Ct, he, le) : ke, le == null) break e;
                he = v({}, he, le);
                break e;
              case 2:
                Qa = !0;
            }
          }
          le = E.callback, le !== null && (e.flags |= 64, oe && (e.flags |= 8192), oe = d.callbacks, oe === null ? d.callbacks = [le] : oe.push(le));
        } else
          oe = {
            lane: le,
            tag: E.tag,
            payload: E.payload,
            callback: E.callback,
            next: null
          }, de === null ? (se = de = oe, L = he) : de = de.next = oe, x |= le;
        if (E = E.next, E === null) {
          if (E = d.shared.pending, E === null)
            break;
          oe = E, E = oe.next, oe.next = null, d.lastBaseUpdate = oe, d.shared.pending = null;
        }
      } while (!0);
      de === null && (L = he), d.baseState = L, d.firstBaseUpdate = se, d.lastBaseUpdate = de, h === null && (d.shared.lanes = 0), ar |= x, e.lanes = x, e.memoizedState = he;
    }
  }
  function _p(e, n) {
    if (typeof e != "function")
      throw Error(i(191, e));
    e.call(n);
  }
  function Mp(e, n) {
    var r = e.callbacks;
    if (r !== null)
      for (e.callbacks = null, e = 0; e < r.length; e++)
        _p(r[e], n);
  }
  var Cs = D(null), no = D(0);
  function Ap(e, n) {
    e = La, ne(no, e), ne(Cs, n), La = e | n.baseLanes;
  }
  function Pu() {
    ne(no, La), ne(Cs, Cs.current);
  }
  function Yu() {
    La = no.current, te(Cs), te(no);
  }
  var $n = D(null), Zn = null;
  function Wa(e) {
    var n = e.alternate;
    ne(Gt, Gt.current & 1), ne($n, e), Zn === null && (n === null || Cs.current !== null || n.memoizedState !== null) && (Zn = e);
  }
  function Gu(e) {
    ne(Gt, Gt.current), ne($n, e), Zn === null && (Zn = e);
  }
  function kp(e) {
    e.tag === 22 ? (ne(Gt, Gt.current), ne($n, e), Zn === null && (Zn = e)) : er();
  }
  function er() {
    ne(Gt, Gt.current), ne($n, $n.current);
  }
  function Un(e) {
    te($n), Zn === e && (Zn = null), te(Gt);
  }
  var Gt = D(0);
  function ao(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var r = n.memoizedState;
        if (r !== null && (r = r.dehydrated, r === null || Wd(r) || ef(r)))
          return n;
      } else if (n.tag === 19 && (n.memoizedProps.revealOrder === "forwards" || n.memoizedProps.revealOrder === "backwards" || n.memoizedProps.revealOrder === "unstable_legacy-backwards" || n.memoizedProps.revealOrder === "together")) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Ra = 0, Qe = null, Et = null, Wt = null, ro = !1, Ts = !1, Fr = !1, so = 0, Mi = 0, Rs = null, $j = 0;
  function Ht() {
    throw Error(i(321));
  }
  function Ku(e, n) {
    if (n === null) return !1;
    for (var r = 0; r < n.length && r < e.length; r++)
      if (!On(e[r], n[r])) return !1;
    return !0;
  }
  function Xu(e, n, r, l, d, h) {
    return Ra = h, Qe = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, k.H = e === null || e.memoizedState === null ? pg : ud, Fr = !1, h = r(l, d), Fr = !1, Ts && (h = zp(
      n,
      r,
      l,
      d
    )), Dp(e), h;
  }
  function Dp(e) {
    k.H = Di;
    var n = Et !== null && Et.next !== null;
    if (Ra = 0, Wt = Et = Qe = null, ro = !1, Mi = 0, Rs = null, n) throw Error(i(300));
    e === null || en || (e = e.dependencies, e !== null && Xl(e) && (en = !0));
  }
  function zp(e, n, r, l) {
    Qe = e;
    var d = 0;
    do {
      if (Ts && (Rs = null), Mi = 0, Ts = !1, 25 <= d) throw Error(i(301));
      if (d += 1, Wt = Et = null, e.updateQueue != null) {
        var h = e.updateQueue;
        h.lastEffect = null, h.events = null, h.stores = null, h.memoCache != null && (h.memoCache.index = 0);
      }
      k.H = gg, h = n(r, l);
    } while (Ts);
    return h;
  }
  function Uj() {
    var e = k.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? Ai(n) : n, e = e.useState()[0], (Et !== null ? Et.memoizedState : null) !== e && (Qe.flags |= 1024), n;
  }
  function Qu() {
    var e = so !== 0;
    return so = 0, e;
  }
  function Zu(e, n, r) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~r;
  }
  function Ju(e) {
    if (ro) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      ro = !1;
    }
    Ra = 0, Wt = Et = Qe = null, Ts = !1, Mi = so = 0, Rs = null;
  }
  function jn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Wt === null ? Qe.memoizedState = Wt = e : Wt = Wt.next = e, Wt;
  }
  function Kt() {
    if (Et === null) {
      var e = Qe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Et.next;
    var n = Wt === null ? Qe.memoizedState : Wt.next;
    if (n !== null)
      Wt = n, Et = e;
    else {
      if (e === null)
        throw Qe.alternate === null ? Error(i(467)) : Error(i(310));
      Et = e, e = {
        memoizedState: Et.memoizedState,
        baseState: Et.baseState,
        baseQueue: Et.baseQueue,
        queue: Et.queue,
        next: null
      }, Wt === null ? Qe.memoizedState = Wt = e : Wt = Wt.next = e;
    }
    return Wt;
  }
  function io() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ai(e) {
    var n = Mi;
    return Mi += 1, Rs === null && (Rs = []), e = Ep(Rs, e, n), n = Qe, (Wt === null ? n.memoizedState : Wt.next) === null && (n = n.alternate, k.H = n === null || n.memoizedState === null ? pg : ud), e;
  }
  function lo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ai(e);
      if (e.$$typeof === R) return dn(e);
    }
    throw Error(i(438, String(e)));
  }
  function Wu(e) {
    var n = null, r = Qe.updateQueue;
    if (r !== null && (n = r.memoCache), n == null) {
      var l = Qe.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (n = {
        data: l.data.map(function(d) {
          return d.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), r === null && (r = io(), Qe.updateQueue = r), r.memoCache = n, r = n.data[n.index], r === void 0)
      for (r = n.data[n.index] = Array(e), l = 0; l < e; l++)
        r[l] = _;
    return n.index++, r;
  }
  function _a(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function oo(e) {
    var n = Kt();
    return ed(n, Et, e);
  }
  function ed(e, n, r) {
    var l = e.queue;
    if (l === null) throw Error(i(311));
    l.lastRenderedReducer = r;
    var d = e.baseQueue, h = l.pending;
    if (h !== null) {
      if (d !== null) {
        var x = d.next;
        d.next = h.next, h.next = x;
      }
      n.baseQueue = d = h, l.pending = null;
    }
    if (h = e.baseState, d === null) e.memoizedState = h;
    else {
      n = d.next;
      var E = x = null, L = null, se = n, de = !1;
      do {
        var he = se.lane & -536870913;
        if (he !== se.lane ? (ct & he) === he : (Ra & he) === he) {
          var le = se.revertLane;
          if (le === 0)
            L !== null && (L = L.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: se.action,
              hasEagerState: se.hasEagerState,
              eagerState: se.eagerState,
              next: null
            }), he === ws && (de = !0);
          else if ((Ra & le) === le) {
            se = se.next, le === ws && (de = !0);
            continue;
          } else
            he = {
              lane: 0,
              revertLane: se.revertLane,
              gesture: null,
              action: se.action,
              hasEagerState: se.hasEagerState,
              eagerState: se.eagerState,
              next: null
            }, L === null ? (E = L = he, x = h) : L = L.next = he, Qe.lanes |= le, ar |= le;
          he = se.action, Fr && r(h, he), h = se.hasEagerState ? se.eagerState : r(h, he);
        } else
          le = {
            lane: he,
            revertLane: se.revertLane,
            gesture: se.gesture,
            action: se.action,
            hasEagerState: se.hasEagerState,
            eagerState: se.eagerState,
            next: null
          }, L === null ? (E = L = le, x = h) : L = L.next = le, Qe.lanes |= he, ar |= he;
        se = se.next;
      } while (se !== null && se !== n);
      if (L === null ? x = h : L.next = E, !On(h, e.memoizedState) && (en = !0, de && (r = js, r !== null)))
        throw r;
      e.memoizedState = h, e.baseState = x, e.baseQueue = L, l.lastRenderedState = h;
    }
    return d === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function td(e) {
    var n = Kt(), r = n.queue;
    if (r === null) throw Error(i(311));
    r.lastRenderedReducer = e;
    var l = r.dispatch, d = r.pending, h = n.memoizedState;
    if (d !== null) {
      r.pending = null;
      var x = d = d.next;
      do
        h = e(h, x.action), x = x.next;
      while (x !== d);
      On(h, n.memoizedState) || (en = !0), n.memoizedState = h, n.baseQueue === null && (n.baseState = h), r.lastRenderedState = h;
    }
    return [h, l];
  }
  function Op(e, n, r) {
    var l = Qe, d = Kt(), h = ft;
    if (h) {
      if (r === void 0) throw Error(i(407));
      r = r();
    } else r = n();
    var x = !On(
      (Et || d).memoizedState,
      r
    );
    if (x && (d.memoizedState = r, en = !0), d = d.queue, rd(Up.bind(null, l, d, e), [
      e
    ]), d.getSnapshot !== n || x || Wt !== null && Wt.memoizedState.tag & 1) {
      if (l.flags |= 2048, _s(
        9,
        { destroy: void 0 },
        $p.bind(
          null,
          l,
          d,
          r,
          n
        ),
        null
      ), _t === null) throw Error(i(349));
      h || (Ra & 127) !== 0 || Lp(l, n, r);
    }
    return r;
  }
  function Lp(e, n, r) {
    e.flags |= 16384, e = { getSnapshot: n, value: r }, n = Qe.updateQueue, n === null ? (n = io(), Qe.updateQueue = n, n.stores = [e]) : (r = n.stores, r === null ? n.stores = [e] : r.push(e));
  }
  function $p(e, n, r, l) {
    n.value = r, n.getSnapshot = l, Bp(n) && Ip(e);
  }
  function Up(e, n, r) {
    return r(function() {
      Bp(n) && Ip(e);
    });
  }
  function Bp(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var r = n();
      return !On(e, r);
    } catch {
      return !0;
    }
  }
  function Ip(e) {
    var n = Or(e, 2);
    n !== null && _n(n, e, 2);
  }
  function nd(e) {
    var n = jn();
    if (typeof e == "function") {
      var r = e;
      if (e = r(), Fr) {
        zt(!0);
        try {
          r();
        } finally {
          zt(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = e, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _a,
      lastRenderedState: e
    }, n;
  }
  function Vp(e, n, r, l) {
    return e.baseState = r, ed(
      e,
      Et,
      typeof l == "function" ? l : _a
    );
  }
  function Bj(e, n, r, l, d) {
    if (fo(e)) throw Error(i(485));
    if (e = n.action, e !== null) {
      var h = {
        payload: d,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(x) {
          h.listeners.push(x);
        }
      };
      k.T !== null ? r(!0) : h.isTransition = !1, l(h), r = n.pending, r === null ? (h.next = n.pending = h, qp(n, h)) : (h.next = r.next, n.pending = r.next = h);
    }
  }
  function qp(e, n) {
    var r = n.action, l = n.payload, d = e.state;
    if (n.isTransition) {
      var h = k.T, x = {};
      k.T = x;
      try {
        var E = r(d, l), L = k.S;
        L !== null && L(x, E), Hp(e, n, E);
      } catch (se) {
        ad(e, n, se);
      } finally {
        h !== null && x.types !== null && (h.types = x.types), k.T = h;
      }
    } else
      try {
        h = r(d, l), Hp(e, n, h);
      } catch (se) {
        ad(e, n, se);
      }
  }
  function Hp(e, n, r) {
    r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(
      function(l) {
        Fp(e, n, l);
      },
      function(l) {
        return ad(e, n, l);
      }
    ) : Fp(e, n, r);
  }
  function Fp(e, n, r) {
    n.status = "fulfilled", n.value = r, Pp(n), e.state = r, n = e.pending, n !== null && (r = n.next, r === n ? e.pending = null : (r = r.next, n.next = r, qp(e, r)));
  }
  function ad(e, n, r) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        n.status = "rejected", n.reason = r, Pp(n), n = n.next;
      while (n !== l);
    }
    e.action = null;
  }
  function Pp(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function Yp(e, n) {
    return n;
  }
  function Gp(e, n) {
    if (ft) {
      var r = _t.formState;
      if (r !== null) {
        e: {
          var l = Qe;
          if (ft) {
            if (Lt) {
              t: {
                for (var d = Lt, h = Qn; d.nodeType !== 8; ) {
                  if (!h) {
                    d = null;
                    break t;
                  }
                  if (d = Jn(
                    d.nextSibling
                  ), d === null) {
                    d = null;
                    break t;
                  }
                }
                h = d.data, d = h === "F!" || h === "F" ? d : null;
              }
              if (d) {
                Lt = Jn(
                  d.nextSibling
                ), l = d.data === "F!";
                break e;
              }
            }
            Ka(l);
          }
          l = !1;
        }
        l && (n = r[0]);
      }
    }
    return r = jn(), r.memoizedState = r.baseState = n, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Yp,
      lastRenderedState: n
    }, r.queue = l, r = fg.bind(
      null,
      Qe,
      l
    ), l.dispatch = r, l = nd(!1), h = cd.bind(
      null,
      Qe,
      !1,
      l.queue
    ), l = jn(), d = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = d, r = Bj.bind(
      null,
      Qe,
      d,
      h,
      r
    ), d.dispatch = r, l.memoizedState = e, [n, r, !1];
  }
  function Kp(e) {
    var n = Kt();
    return Xp(n, Et, e);
  }
  function Xp(e, n, r) {
    if (n = ed(
      e,
      n,
      Yp
    )[0], e = oo(_a)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var l = Ai(n);
      } catch (x) {
        throw x === Es ? Jl : x;
      }
    else l = n;
    n = Kt();
    var d = n.queue, h = d.dispatch;
    return r !== n.memoizedState && (Qe.flags |= 2048, _s(
      9,
      { destroy: void 0 },
      Ij.bind(null, d, r),
      null
    )), [l, h, e];
  }
  function Ij(e, n) {
    e.action = n;
  }
  function Qp(e) {
    var n = Kt(), r = Et;
    if (r !== null)
      return Xp(n, r, e);
    Kt(), n = n.memoizedState, r = Kt();
    var l = r.queue.dispatch;
    return r.memoizedState = e, [n, l, !1];
  }
  function _s(e, n, r, l) {
    return e = { tag: e, create: r, deps: l, inst: n, next: null }, n = Qe.updateQueue, n === null && (n = io(), Qe.updateQueue = n), r = n.lastEffect, r === null ? n.lastEffect = e.next = e : (l = r.next, r.next = e, e.next = l, n.lastEffect = e), e;
  }
  function Zp() {
    return Kt().memoizedState;
  }
  function co(e, n, r, l) {
    var d = jn();
    Qe.flags |= e, d.memoizedState = _s(
      1 | n,
      { destroy: void 0 },
      r,
      l === void 0 ? null : l
    );
  }
  function uo(e, n, r, l) {
    var d = Kt();
    l = l === void 0 ? null : l;
    var h = d.memoizedState.inst;
    Et !== null && l !== null && Ku(l, Et.memoizedState.deps) ? d.memoizedState = _s(n, h, r, l) : (Qe.flags |= e, d.memoizedState = _s(
      1 | n,
      h,
      r,
      l
    ));
  }
  function Jp(e, n) {
    co(8390656, 8, e, n);
  }
  function rd(e, n) {
    uo(2048, 8, e, n);
  }
  function Vj(e) {
    Qe.flags |= 4;
    var n = Qe.updateQueue;
    if (n === null)
      n = io(), Qe.updateQueue = n, n.events = [e];
    else {
      var r = n.events;
      r === null ? n.events = [e] : r.push(e);
    }
  }
  function Wp(e) {
    var n = Kt().memoizedState;
    return Vj({ ref: n, nextImpl: e }), function() {
      if ((gt & 2) !== 0) throw Error(i(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function eg(e, n) {
    return uo(4, 2, e, n);
  }
  function tg(e, n) {
    return uo(4, 4, e, n);
  }
  function ng(e, n) {
    if (typeof n == "function") {
      e = e();
      var r = n(e);
      return function() {
        typeof r == "function" ? r() : n(null);
      };
    }
    if (n != null)
      return e = e(), n.current = e, function() {
        n.current = null;
      };
  }
  function ag(e, n, r) {
    r = r != null ? r.concat([e]) : null, uo(4, 4, ng.bind(null, n, e), r);
  }
  function sd() {
  }
  function rg(e, n) {
    var r = Kt();
    n = n === void 0 ? null : n;
    var l = r.memoizedState;
    return n !== null && Ku(n, l[1]) ? l[0] : (r.memoizedState = [e, n], e);
  }
  function sg(e, n) {
    var r = Kt();
    n = n === void 0 ? null : n;
    var l = r.memoizedState;
    if (n !== null && Ku(n, l[1]))
      return l[0];
    if (l = e(), Fr) {
      zt(!0);
      try {
        e();
      } finally {
        zt(!1);
      }
    }
    return r.memoizedState = [l, n], l;
  }
  function id(e, n, r) {
    return r === void 0 || (Ra & 1073741824) !== 0 && (ct & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = r, e = iv(), Qe.lanes |= e, ar |= e, r);
  }
  function ig(e, n, r, l) {
    return On(r, n) ? r : Cs.current !== null ? (e = id(e, r, l), On(e, n) || (en = !0), e) : (Ra & 42) === 0 || (Ra & 1073741824) !== 0 && (ct & 261930) === 0 ? (en = !0, e.memoizedState = r) : (e = iv(), Qe.lanes |= e, ar |= e, n);
  }
  function lg(e, n, r, l, d) {
    var h = q.p;
    q.p = h !== 0 && 8 > h ? h : 8;
    var x = k.T, E = {};
    k.T = E, cd(e, !1, n, r);
    try {
      var L = d(), se = k.S;
      if (se !== null && se(E, L), L !== null && typeof L == "object" && typeof L.then == "function") {
        var de = Lj(
          L,
          l
        );
        ki(
          e,
          n,
          de,
          Vn(e)
        );
      } else
        ki(
          e,
          n,
          l,
          Vn(e)
        );
    } catch (he) {
      ki(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: he },
        Vn()
      );
    } finally {
      q.p = h, x !== null && E.types !== null && (x.types = E.types), k.T = x;
    }
  }
  function qj() {
  }
  function ld(e, n, r, l) {
    if (e.tag !== 5) throw Error(i(476));
    var d = og(e).queue;
    lg(
      e,
      d,
      n,
      $,
      r === null ? qj : function() {
        return cg(e), r(l);
      }
    );
  }
  function og(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: $,
      baseState: $,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _a,
        lastRenderedState: $
      },
      next: null
    };
    var r = {};
    return n.next = {
      memoizedState: r,
      baseState: r,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _a,
        lastRenderedState: r
      },
      next: null
    }, e.memoizedState = n, e = e.alternate, e !== null && (e.memoizedState = n), n;
  }
  function cg(e) {
    var n = og(e);
    n.next === null && (n = e.alternate.memoizedState), ki(
      e,
      n.next.queue,
      {},
      Vn()
    );
  }
  function od() {
    return dn(Xi);
  }
  function ug() {
    return Kt().memoizedState;
  }
  function dg() {
    return Kt().memoizedState;
  }
  function Hj(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var r = Vn();
          e = Za(r);
          var l = Ja(n, e, r);
          l !== null && (_n(l, n, r), Ti(l, n, r)), n = { cache: $u() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function Fj(e, n, r) {
    var l = Vn();
    r = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fo(e) ? hg(n, r) : (r = Cu(e, n, r, l), r !== null && (_n(r, e, l), mg(r, n, l)));
  }
  function fg(e, n, r) {
    var l = Vn();
    ki(e, n, r, l);
  }
  function ki(e, n, r, l) {
    var d = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fo(e)) hg(n, d);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = n.lastRenderedReducer, h !== null))
        try {
          var x = n.lastRenderedState, E = h(x, r);
          if (d.hasEagerState = !0, d.eagerState = E, On(E, x))
            return Pl(e, n, d, 0), _t === null && Fl(), !1;
        } catch {
        } finally {
        }
      if (r = Cu(e, n, d, l), r !== null)
        return _n(r, e, l), mg(r, n, l), !0;
    }
    return !1;
  }
  function cd(e, n, r, l) {
    if (l = {
      lane: 2,
      revertLane: Vd(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fo(e)) {
      if (n) throw Error(i(479));
    } else
      n = Cu(
        e,
        r,
        l,
        2
      ), n !== null && _n(n, e, 2);
  }
  function fo(e) {
    var n = e.alternate;
    return e === Qe || n !== null && n === Qe;
  }
  function hg(e, n) {
    Ts = ro = !0;
    var r = e.pending;
    r === null ? n.next = n : (n.next = r.next, r.next = n), e.pending = n;
  }
  function mg(e, n, r) {
    if ((r & 4194048) !== 0) {
      var l = n.lanes;
      l &= e.pendingLanes, r |= l, n.lanes = r, wt(e, r);
    }
  }
  var Di = {
    readContext: dn,
    use: lo,
    useCallback: Ht,
    useContext: Ht,
    useEffect: Ht,
    useImperativeHandle: Ht,
    useLayoutEffect: Ht,
    useInsertionEffect: Ht,
    useMemo: Ht,
    useReducer: Ht,
    useRef: Ht,
    useState: Ht,
    useDebugValue: Ht,
    useDeferredValue: Ht,
    useTransition: Ht,
    useSyncExternalStore: Ht,
    useId: Ht,
    useHostTransitionStatus: Ht,
    useFormState: Ht,
    useActionState: Ht,
    useOptimistic: Ht,
    useMemoCache: Ht,
    useCacheRefresh: Ht
  };
  Di.useEffectEvent = Ht;
  var pg = {
    readContext: dn,
    use: lo,
    useCallback: function(e, n) {
      return jn().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: dn,
    useEffect: Jp,
    useImperativeHandle: function(e, n, r) {
      r = r != null ? r.concat([e]) : null, co(
        4194308,
        4,
        ng.bind(null, n, e),
        r
      );
    },
    useLayoutEffect: function(e, n) {
      return co(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      co(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var r = jn();
      n = n === void 0 ? null : n;
      var l = e();
      if (Fr) {
        zt(!0);
        try {
          e();
        } finally {
          zt(!1);
        }
      }
      return r.memoizedState = [l, n], l;
    },
    useReducer: function(e, n, r) {
      var l = jn();
      if (r !== void 0) {
        var d = r(n);
        if (Fr) {
          zt(!0);
          try {
            r(n);
          } finally {
            zt(!1);
          }
        }
      } else d = n;
      return l.memoizedState = l.baseState = d, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: d
      }, l.queue = e, e = e.dispatch = Fj.bind(
        null,
        Qe,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var n = jn();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = nd(e);
      var n = e.queue, r = fg.bind(null, Qe, n);
      return n.dispatch = r, [e.memoizedState, r];
    },
    useDebugValue: sd,
    useDeferredValue: function(e, n) {
      var r = jn();
      return id(r, e, n);
    },
    useTransition: function() {
      var e = nd(!1);
      return e = lg.bind(
        null,
        Qe,
        e.queue,
        !0,
        !1
      ), jn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, r) {
      var l = Qe, d = jn();
      if (ft) {
        if (r === void 0)
          throw Error(i(407));
        r = r();
      } else {
        if (r = n(), _t === null)
          throw Error(i(349));
        (ct & 127) !== 0 || Lp(l, n, r);
      }
      d.memoizedState = r;
      var h = { value: r, getSnapshot: n };
      return d.queue = h, Jp(Up.bind(null, l, h, e), [
        e
      ]), l.flags |= 2048, _s(
        9,
        { destroy: void 0 },
        $p.bind(
          null,
          l,
          h,
          r,
          n
        ),
        null
      ), r;
    },
    useId: function() {
      var e = jn(), n = _t.identifierPrefix;
      if (ft) {
        var r = va, l = ga;
        r = (l & ~(1 << 32 - It(l) - 1)).toString(32) + r, n = "_" + n + "R_" + r, r = so++, 0 < r && (n += "H" + r.toString(32)), n += "_";
      } else
        r = $j++, n = "_" + n + "r_" + r.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: od,
    useFormState: Gp,
    useActionState: Gp,
    useOptimistic: function(e) {
      var n = jn();
      n.memoizedState = n.baseState = e;
      var r = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = r, n = cd.bind(
        null,
        Qe,
        !0,
        r
      ), r.dispatch = n, [e, n];
    },
    useMemoCache: Wu,
    useCacheRefresh: function() {
      return jn().memoizedState = Hj.bind(
        null,
        Qe
      );
    },
    useEffectEvent: function(e) {
      var n = jn(), r = { impl: e };
      return n.memoizedState = r, function() {
        if ((gt & 2) !== 0)
          throw Error(i(440));
        return r.impl.apply(void 0, arguments);
      };
    }
  }, ud = {
    readContext: dn,
    use: lo,
    useCallback: rg,
    useContext: dn,
    useEffect: rd,
    useImperativeHandle: ag,
    useInsertionEffect: eg,
    useLayoutEffect: tg,
    useMemo: sg,
    useReducer: oo,
    useRef: Zp,
    useState: function() {
      return oo(_a);
    },
    useDebugValue: sd,
    useDeferredValue: function(e, n) {
      var r = Kt();
      return ig(
        r,
        Et.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = oo(_a)[0], n = Kt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        n
      ];
    },
    useSyncExternalStore: Op,
    useId: ug,
    useHostTransitionStatus: od,
    useFormState: Kp,
    useActionState: Kp,
    useOptimistic: function(e, n) {
      var r = Kt();
      return Vp(r, Et, e, n);
    },
    useMemoCache: Wu,
    useCacheRefresh: dg
  };
  ud.useEffectEvent = Wp;
  var gg = {
    readContext: dn,
    use: lo,
    useCallback: rg,
    useContext: dn,
    useEffect: rd,
    useImperativeHandle: ag,
    useInsertionEffect: eg,
    useLayoutEffect: tg,
    useMemo: sg,
    useReducer: td,
    useRef: Zp,
    useState: function() {
      return td(_a);
    },
    useDebugValue: sd,
    useDeferredValue: function(e, n) {
      var r = Kt();
      return Et === null ? id(r, e, n) : ig(
        r,
        Et.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = td(_a)[0], n = Kt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        n
      ];
    },
    useSyncExternalStore: Op,
    useId: ug,
    useHostTransitionStatus: od,
    useFormState: Qp,
    useActionState: Qp,
    useOptimistic: function(e, n) {
      var r = Kt();
      return Et !== null ? Vp(r, Et, e, n) : (r.baseState = e, [e, r.queue.dispatch]);
    },
    useMemoCache: Wu,
    useCacheRefresh: dg
  };
  gg.useEffectEvent = Wp;
  function dd(e, n, r, l) {
    n = e.memoizedState, r = r(l, n), r = r == null ? n : v({}, n, r), e.memoizedState = r, e.lanes === 0 && (e.updateQueue.baseState = r);
  }
  var fd = {
    enqueueSetState: function(e, n, r) {
      e = e._reactInternals;
      var l = Vn(), d = Za(l);
      d.payload = n, r != null && (d.callback = r), n = Ja(e, d, l), n !== null && (_n(n, e, l), Ti(n, e, l));
    },
    enqueueReplaceState: function(e, n, r) {
      e = e._reactInternals;
      var l = Vn(), d = Za(l);
      d.tag = 1, d.payload = n, r != null && (d.callback = r), n = Ja(e, d, l), n !== null && (_n(n, e, l), Ti(n, e, l));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var r = Vn(), l = Za(r);
      l.tag = 2, n != null && (l.callback = n), n = Ja(e, l, r), n !== null && (_n(n, e, r), Ti(n, e, r));
    }
  };
  function vg(e, n, r, l, d, h, x) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, h, x) : n.prototype && n.prototype.isPureReactComponent ? !bi(r, l) || !bi(d, h) : !0;
  }
  function yg(e, n, r, l) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(r, l), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(r, l), n.state !== e && fd.enqueueReplaceState(n, n.state, null);
  }
  function Pr(e, n) {
    var r = n;
    if ("ref" in n) {
      r = {};
      for (var l in n)
        l !== "ref" && (r[l] = n[l]);
    }
    if (e = e.defaultProps) {
      r === n && (r = v({}, r));
      for (var d in e)
        r[d] === void 0 && (r[d] = e[d]);
    }
    return r;
  }
  function bg(e) {
    Hl(e);
  }
  function xg(e) {
    console.error(e);
  }
  function Sg(e) {
    Hl(e);
  }
  function ho(e, n) {
    try {
      var r = e.onUncaughtError;
      r(n.value, { componentStack: n.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function wg(e, n, r) {
    try {
      var l = e.onCaughtError;
      l(r.value, {
        componentStack: r.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (d) {
      setTimeout(function() {
        throw d;
      });
    }
  }
  function hd(e, n, r) {
    return r = Za(r), r.tag = 3, r.payload = { element: null }, r.callback = function() {
      ho(e, n);
    }, r;
  }
  function jg(e) {
    return e = Za(e), e.tag = 3, e;
  }
  function Eg(e, n, r, l) {
    var d = r.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var h = l.value;
      e.payload = function() {
        return d(h);
      }, e.callback = function() {
        wg(n, r, l);
      };
    }
    var x = r.stateNode;
    x !== null && typeof x.componentDidCatch == "function" && (e.callback = function() {
      wg(n, r, l), typeof d != "function" && (rr === null ? rr = /* @__PURE__ */ new Set([this]) : rr.add(this));
      var E = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: E !== null ? E : ""
      });
    });
  }
  function Pj(e, n, r, l, d) {
    if (r.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (n = r.alternate, n !== null && Ss(
        n,
        r,
        d,
        !0
      ), r = $n.current, r !== null) {
        switch (r.tag) {
          case 31:
          case 13:
            return Zn === null ? No() : r.alternate === null && Ft === 0 && (Ft = 3), r.flags &= -257, r.flags |= 65536, r.lanes = d, l === Wl ? r.flags |= 16384 : (n = r.updateQueue, n === null ? r.updateQueue = /* @__PURE__ */ new Set([l]) : n.add(l), Ud(e, l, d)), !1;
          case 22:
            return r.flags |= 65536, l === Wl ? r.flags |= 16384 : (n = r.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, r.updateQueue = n) : (r = n.retryQueue, r === null ? n.retryQueue = /* @__PURE__ */ new Set([l]) : r.add(l)), Ud(e, l, d)), !1;
        }
        throw Error(i(435, r.tag));
      }
      return Ud(e, l, d), No(), !1;
    }
    if (ft)
      return n = $n.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = d, l !== ku && (e = Error(i(422), { cause: l }), wi(Gn(e, r)))) : (l !== ku && (n = Error(i(423), {
        cause: l
      }), wi(
        Gn(n, r)
      )), e = e.current.alternate, e.flags |= 65536, d &= -d, e.lanes |= d, l = Gn(l, r), d = hd(
        e.stateNode,
        l,
        d
      ), Hu(e, d), Ft !== 4 && (Ft = 2)), !1;
    var h = Error(i(520), { cause: l });
    if (h = Gn(h, r), Vi === null ? Vi = [h] : Vi.push(h), Ft !== 4 && (Ft = 2), n === null) return !0;
    l = Gn(l, r), r = n;
    do {
      switch (r.tag) {
        case 3:
          return r.flags |= 65536, e = d & -d, r.lanes |= e, e = hd(r.stateNode, l, e), Hu(r, e), !1;
        case 1:
          if (n = r.type, h = r.stateNode, (r.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (rr === null || !rr.has(h))))
            return r.flags |= 65536, d &= -d, r.lanes |= d, d = jg(d), Eg(
              d,
              e,
              r,
              l
            ), Hu(r, d), !1;
      }
      r = r.return;
    } while (r !== null);
    return !1;
  }
  var md = Error(i(461)), en = !1;
  function fn(e, n, r, l) {
    n.child = e === null ? Rp(n, null, r, l) : Hr(
      n,
      e.child,
      r,
      l
    );
  }
  function Ng(e, n, r, l, d) {
    r = r.render;
    var h = n.ref;
    if ("ref" in l) {
      var x = {};
      for (var E in l)
        E !== "ref" && (x[E] = l[E]);
    } else x = l;
    return Br(n), l = Xu(
      e,
      n,
      r,
      x,
      h,
      d
    ), E = Qu(), e !== null && !en ? (Zu(e, n, d), Ma(e, n, d)) : (ft && E && Mu(n), n.flags |= 1, fn(e, n, l, d), n.child);
  }
  function Cg(e, n, r, l, d) {
    if (e === null) {
      var h = r.type;
      return typeof h == "function" && !Tu(h) && h.defaultProps === void 0 && r.compare === null ? (n.tag = 15, n.type = h, Tg(
        e,
        n,
        h,
        l,
        d
      )) : (e = Gl(
        r.type,
        null,
        l,
        n,
        n.mode,
        d
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (h = e.child, !wd(e, d)) {
      var x = h.memoizedProps;
      if (r = r.compare, r = r !== null ? r : bi, r(x, l) && e.ref === n.ref)
        return Ma(e, n, d);
    }
    return n.flags |= 1, e = Ea(h, l), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Tg(e, n, r, l, d) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (bi(h, l) && e.ref === n.ref)
        if (en = !1, n.pendingProps = l = h, wd(e, d))
          (e.flags & 131072) !== 0 && (en = !0);
        else
          return n.lanes = e.lanes, Ma(e, n, d);
    }
    return pd(
      e,
      n,
      r,
      l,
      d
    );
  }
  function Rg(e, n, r, l) {
    var d = l.children, h = e !== null ? e.memoizedState : null;
    if (e === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (h = h !== null ? h.baseLanes | r : r, e !== null) {
          for (l = n.child = e.child, d = 0; l !== null; )
            d = d | l.lanes | l.childLanes, l = l.sibling;
          l = d & ~h;
        } else l = 0, n.child = null;
        return _g(
          e,
          n,
          h,
          r,
          l
        );
      }
      if ((r & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Zl(
          n,
          h !== null ? h.cachePool : null
        ), h !== null ? Ap(n, h) : Pu(), kp(n);
      else
        return l = n.lanes = 536870912, _g(
          e,
          n,
          h !== null ? h.baseLanes | r : r,
          r,
          l
        );
    } else
      h !== null ? (Zl(n, h.cachePool), Ap(n, h), er(), n.memoizedState = null) : (e !== null && Zl(n, null), Pu(), er());
    return fn(e, n, d, r), n.child;
  }
  function zi(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function _g(e, n, r, l, d) {
    var h = Bu();
    return h = h === null ? null : { parent: Jt._currentValue, pool: h }, n.memoizedState = {
      baseLanes: r,
      cachePool: h
    }, e !== null && Zl(n, null), Pu(), kp(n), e !== null && Ss(e, n, l, !0), n.childLanes = d, null;
  }
  function mo(e, n) {
    return n = go(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function Mg(e, n, r) {
    return Hr(n, e.child, null, r), e = mo(n, n.pendingProps), e.flags |= 2, Un(n), n.memoizedState = null, e;
  }
  function Yj(e, n, r) {
    var l = n.pendingProps, d = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (ft) {
        if (l.mode === "hidden")
          return e = mo(n, l), n.lanes = 536870912, zi(null, e);
        if (Gu(n), (e = Lt) ? (e = qv(
          e,
          Qn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Ya !== null ? { id: ga, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, r = hp(e), r.return = n, n.child = r, un = n, Lt = null)) : e = null, e === null) throw Ka(n);
        return n.lanes = 536870912, null;
      }
      return mo(n, l);
    }
    var h = e.memoizedState;
    if (h !== null) {
      var x = h.dehydrated;
      if (Gu(n), d)
        if (n.flags & 256)
          n.flags &= -257, n = Mg(
            e,
            n,
            r
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(i(558));
      else if (en || Ss(e, n, r, !1), d = (r & e.childLanes) !== 0, en || d) {
        if (l = _t, l !== null && (x = z(l, r), x !== 0 && x !== h.retryLane))
          throw h.retryLane = x, Or(e, x), _n(l, e, x), md;
        No(), n = Mg(
          e,
          n,
          r
        );
      } else
        e = h.treeContext, Lt = Jn(x.nextSibling), un = n, ft = !0, Ga = null, Qn = !1, e !== null && gp(n, e), n = mo(n, l), n.flags |= 4096;
      return n;
    }
    return e = Ea(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function po(e, n) {
    var r = n.ref;
    if (r === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof r != "function" && typeof r != "object")
        throw Error(i(284));
      (e === null || e.ref !== r) && (n.flags |= 4194816);
    }
  }
  function pd(e, n, r, l, d) {
    return Br(n), r = Xu(
      e,
      n,
      r,
      l,
      void 0,
      d
    ), l = Qu(), e !== null && !en ? (Zu(e, n, d), Ma(e, n, d)) : (ft && l && Mu(n), n.flags |= 1, fn(e, n, r, d), n.child);
  }
  function Ag(e, n, r, l, d, h) {
    return Br(n), n.updateQueue = null, r = zp(
      n,
      l,
      r,
      d
    ), Dp(e), l = Qu(), e !== null && !en ? (Zu(e, n, h), Ma(e, n, h)) : (ft && l && Mu(n), n.flags |= 1, fn(e, n, r, h), n.child);
  }
  function kg(e, n, r, l, d) {
    if (Br(n), n.stateNode === null) {
      var h = vs, x = r.contextType;
      typeof x == "object" && x !== null && (h = dn(x)), h = new r(l, h), n.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null, h.updater = fd, n.stateNode = h, h._reactInternals = n, h = n.stateNode, h.props = l, h.state = n.memoizedState, h.refs = {}, Vu(n), x = r.contextType, h.context = typeof x == "object" && x !== null ? dn(x) : vs, h.state = n.memoizedState, x = r.getDerivedStateFromProps, typeof x == "function" && (dd(
        n,
        r,
        x,
        l
      ), h.state = n.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (x = h.state, typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(), x !== h.state && fd.enqueueReplaceState(h, h.state, null), _i(n, l, h, d), Ri(), h.state = n.memoizedState), typeof h.componentDidMount == "function" && (n.flags |= 4194308), l = !0;
    } else if (e === null) {
      h = n.stateNode;
      var E = n.memoizedProps, L = Pr(r, E);
      h.props = L;
      var se = h.context, de = r.contextType;
      x = vs, typeof de == "object" && de !== null && (x = dn(de));
      var he = r.getDerivedStateFromProps;
      de = typeof he == "function" || typeof h.getSnapshotBeforeUpdate == "function", E = n.pendingProps !== E, de || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (E || se !== x) && yg(
        n,
        h,
        l,
        x
      ), Qa = !1;
      var le = n.memoizedState;
      h.state = le, _i(n, l, h, d), Ri(), se = n.memoizedState, E || le !== se || Qa ? (typeof he == "function" && (dd(
        n,
        r,
        he,
        l
      ), se = n.memoizedState), (L = Qa || vg(
        n,
        r,
        L,
        l,
        le,
        se,
        x
      )) ? (de || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = l, n.memoizedState = se), h.props = l, h.state = se, h.context = x, l = L) : (typeof h.componentDidMount == "function" && (n.flags |= 4194308), l = !1);
    } else {
      h = n.stateNode, qu(e, n), x = n.memoizedProps, de = Pr(r, x), h.props = de, he = n.pendingProps, le = h.context, se = r.contextType, L = vs, typeof se == "object" && se !== null && (L = dn(se)), E = r.getDerivedStateFromProps, (se = typeof E == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (x !== he || le !== L) && yg(
        n,
        h,
        l,
        L
      ), Qa = !1, le = n.memoizedState, h.state = le, _i(n, l, h, d), Ri();
      var oe = n.memoizedState;
      x !== he || le !== oe || Qa || e !== null && e.dependencies !== null && Xl(e.dependencies) ? (typeof E == "function" && (dd(
        n,
        r,
        E,
        l
      ), oe = n.memoizedState), (de = Qa || vg(
        n,
        r,
        de,
        l,
        le,
        oe,
        L
      ) || e !== null && e.dependencies !== null && Xl(e.dependencies)) ? (se || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(l, oe, L), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(
        l,
        oe,
        L
      )), typeof h.componentDidUpdate == "function" && (n.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 1024), n.memoizedProps = l, n.memoizedState = oe), h.props = l, h.state = oe, h.context = L, l = de) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 1024), l = !1);
    }
    return h = l, po(e, n), l = (n.flags & 128) !== 0, h || l ? (h = n.stateNode, r = l && typeof r.getDerivedStateFromError != "function" ? null : h.render(), n.flags |= 1, e !== null && l ? (n.child = Hr(
      n,
      e.child,
      null,
      d
    ), n.child = Hr(
      n,
      null,
      r,
      d
    )) : fn(e, n, r, d), n.memoizedState = h.state, e = n.child) : e = Ma(
      e,
      n,
      d
    ), e;
  }
  function Dg(e, n, r, l) {
    return $r(), n.flags |= 256, fn(e, n, r, l), n.child;
  }
  var gd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function vd(e) {
    return { baseLanes: e, cachePool: wp() };
  }
  function yd(e, n, r) {
    return e = e !== null ? e.childLanes & ~r : 0, n && (e |= In), e;
  }
  function zg(e, n, r) {
    var l = n.pendingProps, d = !1, h = (n.flags & 128) !== 0, x;
    if ((x = h) || (x = e !== null && e.memoizedState === null ? !1 : (Gt.current & 2) !== 0), x && (d = !0, n.flags &= -129), x = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (ft) {
        if (d ? Wa(n) : er(), (e = Lt) ? (e = qv(
          e,
          Qn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Ya !== null ? { id: ga, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, r = hp(e), r.return = n, n.child = r, un = n, Lt = null)) : e = null, e === null) throw Ka(n);
        return ef(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      var E = l.children;
      return l = l.fallback, d ? (er(), d = n.mode, E = go(
        { mode: "hidden", children: E },
        d
      ), l = Lr(
        l,
        d,
        r,
        null
      ), E.return = n, l.return = n, E.sibling = l, n.child = E, l = n.child, l.memoizedState = vd(r), l.childLanes = yd(
        e,
        x,
        r
      ), n.memoizedState = gd, zi(null, l)) : (Wa(n), bd(n, E));
    }
    var L = e.memoizedState;
    if (L !== null && (E = L.dehydrated, E !== null)) {
      if (h)
        n.flags & 256 ? (Wa(n), n.flags &= -257, n = xd(
          e,
          n,
          r
        )) : n.memoizedState !== null ? (er(), n.child = e.child, n.flags |= 128, n = null) : (er(), E = l.fallback, d = n.mode, l = go(
          { mode: "visible", children: l.children },
          d
        ), E = Lr(
          E,
          d,
          r,
          null
        ), E.flags |= 2, l.return = n, E.return = n, l.sibling = E, n.child = l, Hr(
          n,
          e.child,
          null,
          r
        ), l = n.child, l.memoizedState = vd(r), l.childLanes = yd(
          e,
          x,
          r
        ), n.memoizedState = gd, n = zi(null, l));
      else if (Wa(n), ef(E)) {
        if (x = E.nextSibling && E.nextSibling.dataset, x) var se = x.dgst;
        x = se, l = Error(i(419)), l.stack = "", l.digest = x, wi({ value: l, source: null, stack: null }), n = xd(
          e,
          n,
          r
        );
      } else if (en || Ss(e, n, r, !1), x = (r & e.childLanes) !== 0, en || x) {
        if (x = _t, x !== null && (l = z(x, r), l !== 0 && l !== L.retryLane))
          throw L.retryLane = l, Or(e, l), _n(x, e, l), md;
        Wd(E) || No(), n = xd(
          e,
          n,
          r
        );
      } else
        Wd(E) ? (n.flags |= 192, n.child = e.child, n = null) : (e = L.treeContext, Lt = Jn(
          E.nextSibling
        ), un = n, ft = !0, Ga = null, Qn = !1, e !== null && gp(n, e), n = bd(
          n,
          l.children
        ), n.flags |= 4096);
      return n;
    }
    return d ? (er(), E = l.fallback, d = n.mode, L = e.child, se = L.sibling, l = Ea(L, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = L.subtreeFlags & 65011712, se !== null ? E = Ea(
      se,
      E
    ) : (E = Lr(
      E,
      d,
      r,
      null
    ), E.flags |= 2), E.return = n, l.return = n, l.sibling = E, n.child = l, zi(null, l), l = n.child, E = e.child.memoizedState, E === null ? E = vd(r) : (d = E.cachePool, d !== null ? (L = Jt._currentValue, d = d.parent !== L ? { parent: L, pool: L } : d) : d = wp(), E = {
      baseLanes: E.baseLanes | r,
      cachePool: d
    }), l.memoizedState = E, l.childLanes = yd(
      e,
      x,
      r
    ), n.memoizedState = gd, zi(e.child, l)) : (Wa(n), r = e.child, e = r.sibling, r = Ea(r, {
      mode: "visible",
      children: l.children
    }), r.return = n, r.sibling = null, e !== null && (x = n.deletions, x === null ? (n.deletions = [e], n.flags |= 16) : x.push(e)), n.child = r, n.memoizedState = null, r);
  }
  function bd(e, n) {
    return n = go(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function go(e, n) {
    return e = Ln(22, e, null, n), e.lanes = 0, e;
  }
  function xd(e, n, r) {
    return Hr(n, e.child, null, r), e = bd(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function Og(e, n, r) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n), Ou(e.return, n, r);
  }
  function Sd(e, n, r, l, d, h) {
    var x = e.memoizedState;
    x === null ? e.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: r,
      tailMode: d,
      treeForkCount: h
    } : (x.isBackwards = n, x.rendering = null, x.renderingStartTime = 0, x.last = l, x.tail = r, x.tailMode = d, x.treeForkCount = h);
  }
  function Lg(e, n, r) {
    var l = n.pendingProps, d = l.revealOrder, h = l.tail;
    l = l.children;
    var x = Gt.current, E = (x & 2) !== 0;
    if (E ? (x = x & 1 | 2, n.flags |= 128) : x &= 1, ne(Gt, x), fn(e, n, l, r), l = ft ? Si : 0, !E && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Og(e, r, n);
        else if (e.tag === 19)
          Og(e, r, n);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (d) {
      case "forwards":
        for (r = n.child, d = null; r !== null; )
          e = r.alternate, e !== null && ao(e) === null && (d = r), r = r.sibling;
        r = d, r === null ? (d = n.child, n.child = null) : (d = r.sibling, r.sibling = null), Sd(
          n,
          !1,
          d,
          r,
          h,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (r = null, d = n.child, n.child = null; d !== null; ) {
          if (e = d.alternate, e !== null && ao(e) === null) {
            n.child = d;
            break;
          }
          e = d.sibling, d.sibling = r, r = d, d = e;
        }
        Sd(
          n,
          !0,
          r,
          null,
          h,
          l
        );
        break;
      case "together":
        Sd(
          n,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function Ma(e, n, r) {
    if (e !== null && (n.dependencies = e.dependencies), ar |= n.lanes, (r & n.childLanes) === 0)
      if (e !== null) {
        if (Ss(
          e,
          n,
          r,
          !1
        ), (r & n.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && n.child !== e.child)
      throw Error(i(153));
    if (n.child !== null) {
      for (e = n.child, r = Ea(e, e.pendingProps), n.child = r, r.return = n; e.sibling !== null; )
        e = e.sibling, r = r.sibling = Ea(e, e.pendingProps), r.return = n;
      r.sibling = null;
    }
    return n.child;
  }
  function wd(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Xl(e)));
  }
  function Gj(e, n, r) {
    switch (n.tag) {
      case 3:
        ye(n, n.stateNode.containerInfo), Xa(n, Jt, e.memoizedState.cache), $r();
        break;
      case 27:
      case 5:
        ot(n);
        break;
      case 4:
        ye(n, n.stateNode.containerInfo);
        break;
      case 10:
        Xa(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, Gu(n), null;
        break;
      case 13:
        var l = n.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (Wa(n), n.flags |= 128, null) : (r & n.child.childLanes) !== 0 ? zg(e, n, r) : (Wa(n), e = Ma(
            e,
            n,
            r
          ), e !== null ? e.sibling : null);
        Wa(n);
        break;
      case 19:
        var d = (e.flags & 128) !== 0;
        if (l = (r & n.childLanes) !== 0, l || (Ss(
          e,
          n,
          r,
          !1
        ), l = (r & n.childLanes) !== 0), d) {
          if (l)
            return Lg(
              e,
              n,
              r
            );
          n.flags |= 128;
        }
        if (d = n.memoizedState, d !== null && (d.rendering = null, d.tail = null, d.lastEffect = null), ne(Gt, Gt.current), l) break;
        return null;
      case 22:
        return n.lanes = 0, Rg(
          e,
          n,
          r,
          n.pendingProps
        );
      case 24:
        Xa(n, Jt, e.memoizedState.cache);
    }
    return Ma(e, n, r);
  }
  function $g(e, n, r) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        en = !0;
      else {
        if (!wd(e, r) && (n.flags & 128) === 0)
          return en = !1, Gj(
            e,
            n,
            r
          );
        en = (e.flags & 131072) !== 0;
      }
    else
      en = !1, ft && (n.flags & 1048576) !== 0 && pp(n, Si, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var l = n.pendingProps;
          if (e = Vr(n.elementType), n.type = e, typeof e == "function")
            Tu(e) ? (l = Pr(e, l), n.tag = 1, n = kg(
              null,
              n,
              e,
              l,
              r
            )) : (n.tag = 0, n = pd(
              null,
              n,
              e,
              l,
              r
            ));
          else {
            if (e != null) {
              var d = e.$$typeof;
              if (d === N) {
                n.tag = 11, n = Ng(
                  null,
                  n,
                  e,
                  l,
                  r
                );
                break e;
              } else if (d === ee) {
                n.tag = 14, n = Cg(
                  null,
                  n,
                  e,
                  l,
                  r
                );
                break e;
              }
            }
            throw n = X(e) || e, Error(i(306, n, ""));
          }
        }
        return n;
      case 0:
        return pd(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 1:
        return l = n.type, d = Pr(
          l,
          n.pendingProps
        ), kg(
          e,
          n,
          l,
          d,
          r
        );
      case 3:
        e: {
          if (ye(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(i(387));
          l = n.pendingProps;
          var h = n.memoizedState;
          d = h.element, qu(e, n), _i(n, l, null, r);
          var x = n.memoizedState;
          if (l = x.cache, Xa(n, Jt, l), l !== h.cache && Lu(
            n,
            [Jt],
            r,
            !0
          ), Ri(), l = x.element, h.isDehydrated)
            if (h = {
              element: l,
              isDehydrated: !1,
              cache: x.cache
            }, n.updateQueue.baseState = h, n.memoizedState = h, n.flags & 256) {
              n = Dg(
                e,
                n,
                l,
                r
              );
              break e;
            } else if (l !== d) {
              d = Gn(
                Error(i(424)),
                n
              ), wi(d), n = Dg(
                e,
                n,
                l,
                r
              );
              break e;
            } else {
              switch (e = n.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Lt = Jn(e.firstChild), un = n, ft = !0, Ga = null, Qn = !0, r = Rp(
                n,
                null,
                l,
                r
              ), n.child = r; r; )
                r.flags = r.flags & -3 | 4096, r = r.sibling;
            }
          else {
            if ($r(), l === d) {
              n = Ma(
                e,
                n,
                r
              );
              break e;
            }
            fn(e, n, l, r);
          }
          n = n.child;
        }
        return n;
      case 26:
        return po(e, n), e === null ? (r = Kv(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = r : ft || (r = n.type, e = n.pendingProps, l = ko(
          ae.current
        ).createElement(r), l[xe] = n, l[Ee] = e, hn(l, r, e), kt(l), n.stateNode = l) : n.memoizedState = Kv(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ot(n), e === null && ft && (l = n.stateNode = Pv(
          n.type,
          n.pendingProps,
          ae.current
        ), un = n, Qn = !0, d = Lt, or(n.type) ? (tf = d, Lt = Jn(l.firstChild)) : Lt = d), fn(
          e,
          n,
          n.pendingProps.children,
          r
        ), po(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && ft && ((d = l = Lt) && (l = jE(
          l,
          n.type,
          n.pendingProps,
          Qn
        ), l !== null ? (n.stateNode = l, un = n, Lt = Jn(l.firstChild), Qn = !1, d = !0) : d = !1), d || Ka(n)), ot(n), d = n.type, h = n.pendingProps, x = e !== null ? e.memoizedProps : null, l = h.children, Qd(d, h) ? l = null : x !== null && Qd(d, x) && (n.flags |= 32), n.memoizedState !== null && (d = Xu(
          e,
          n,
          Uj,
          null,
          null,
          r
        ), Xi._currentValue = d), po(e, n), fn(e, n, l, r), n.child;
      case 6:
        return e === null && ft && ((e = r = Lt) && (r = EE(
          r,
          n.pendingProps,
          Qn
        ), r !== null ? (n.stateNode = r, un = n, Lt = null, e = !0) : e = !1), e || Ka(n)), null;
      case 13:
        return zg(e, n, r);
      case 4:
        return ye(
          n,
          n.stateNode.containerInfo
        ), l = n.pendingProps, e === null ? n.child = Hr(
          n,
          null,
          l,
          r
        ) : fn(e, n, l, r), n.child;
      case 11:
        return Ng(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 7:
        return fn(
          e,
          n,
          n.pendingProps,
          r
        ), n.child;
      case 8:
        return fn(
          e,
          n,
          n.pendingProps.children,
          r
        ), n.child;
      case 12:
        return fn(
          e,
          n,
          n.pendingProps.children,
          r
        ), n.child;
      case 10:
        return l = n.pendingProps, Xa(n, n.type, l.value), fn(e, n, l.children, r), n.child;
      case 9:
        return d = n.type._context, l = n.pendingProps.children, Br(n), d = dn(d), l = l(d), n.flags |= 1, fn(e, n, l, r), n.child;
      case 14:
        return Cg(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 15:
        return Tg(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 19:
        return Lg(e, n, r);
      case 31:
        return Yj(e, n, r);
      case 22:
        return Rg(
          e,
          n,
          r,
          n.pendingProps
        );
      case 24:
        return Br(n), l = dn(Jt), e === null ? (d = Bu(), d === null && (d = _t, h = $u(), d.pooledCache = h, h.refCount++, h !== null && (d.pooledCacheLanes |= r), d = h), n.memoizedState = { parent: l, cache: d }, Vu(n), Xa(n, Jt, d)) : ((e.lanes & r) !== 0 && (qu(e, n), _i(n, null, null, r), Ri()), d = e.memoizedState, h = n.memoizedState, d.parent !== l ? (d = { parent: l, cache: l }, n.memoizedState = d, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = d), Xa(n, Jt, l)) : (l = h.cache, Xa(n, Jt, l), l !== d.cache && Lu(
          n,
          [Jt],
          r,
          !0
        ))), fn(
          e,
          n,
          n.pendingProps.children,
          r
        ), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(i(156, n.tag));
  }
  function Aa(e) {
    e.flags |= 4;
  }
  function jd(e, n, r, l, d) {
    if ((n = (e.mode & 32) !== 0) && (n = !1), n) {
      if (e.flags |= 16777216, (d & 335544128) === d)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (uv()) e.flags |= 8192;
        else
          throw qr = Wl, Iu;
    } else e.flags &= -16777217;
  }
  function Ug(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Wv(n))
      if (uv()) e.flags |= 8192;
      else
        throw qr = Wl, Iu;
  }
  function vo(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? pe() : 536870912, e.lanes |= n, Ds |= n);
  }
  function Oi(e, n) {
    if (!ft)
      switch (e.tailMode) {
        case "hidden":
          n = e.tail;
          for (var r = null; n !== null; )
            n.alternate !== null && (r = n), n = n.sibling;
          r === null ? e.tail = null : r.sibling = null;
          break;
        case "collapsed":
          r = e.tail;
          for (var l = null; r !== null; )
            r.alternate !== null && (l = r), r = r.sibling;
          l === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
      }
  }
  function $t(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, r = 0, l = 0;
    if (n)
      for (var d = e.child; d !== null; )
        r |= d.lanes | d.childLanes, l |= d.subtreeFlags & 65011712, l |= d.flags & 65011712, d.return = e, d = d.sibling;
    else
      for (d = e.child; d !== null; )
        r |= d.lanes | d.childLanes, l |= d.subtreeFlags, l |= d.flags, d.return = e, d = d.sibling;
    return e.subtreeFlags |= l, e.childLanes = r, n;
  }
  function Kj(e, n, r) {
    var l = n.pendingProps;
    switch (Au(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return $t(n), null;
      case 1:
        return $t(n), null;
      case 3:
        return r = n.stateNode, l = null, e !== null && (l = e.memoizedState.cache), n.memoizedState.cache !== l && (n.flags |= 2048), Ta(Jt), Re(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (xs(n) ? Aa(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, Du())), $t(n), null;
      case 26:
        var d = n.type, h = n.memoizedState;
        return e === null ? (Aa(n), h !== null ? ($t(n), Ug(n, h)) : ($t(n), jd(
          n,
          d,
          null,
          l,
          r
        ))) : h ? h !== e.memoizedState ? (Aa(n), $t(n), Ug(n, h)) : ($t(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== l && Aa(n), $t(n), jd(
          n,
          d,
          e,
          l,
          r
        )), null;
      case 27:
        if (Ne(n), r = ae.current, d = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== l && Aa(n);
        else {
          if (!l) {
            if (n.stateNode === null)
              throw Error(i(166));
            return $t(n), null;
          }
          e = G.current, xs(n) ? vp(n) : (e = Pv(d, l, r), n.stateNode = e, Aa(n));
        }
        return $t(n), null;
      case 5:
        if (Ne(n), d = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== l && Aa(n);
        else {
          if (!l) {
            if (n.stateNode === null)
              throw Error(i(166));
            return $t(n), null;
          }
          if (h = G.current, xs(n))
            vp(n);
          else {
            var x = ko(
              ae.current
            );
            switch (h) {
              case 1:
                h = x.createElementNS(
                  "http://www.w3.org/2000/svg",
                  d
                );
                break;
              case 2:
                h = x.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  d
                );
                break;
              default:
                switch (d) {
                  case "svg":
                    h = x.createElementNS(
                      "http://www.w3.org/2000/svg",
                      d
                    );
                    break;
                  case "math":
                    h = x.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      d
                    );
                    break;
                  case "script":
                    h = x.createElement("div"), h.innerHTML = "<script><\/script>", h = h.removeChild(
                      h.firstChild
                    );
                    break;
                  case "select":
                    h = typeof l.is == "string" ? x.createElement("select", {
                      is: l.is
                    }) : x.createElement("select"), l.multiple ? h.multiple = !0 : l.size && (h.size = l.size);
                    break;
                  default:
                    h = typeof l.is == "string" ? x.createElement(d, { is: l.is }) : x.createElement(d);
                }
            }
            h[xe] = n, h[Ee] = l;
            e: for (x = n.child; x !== null; ) {
              if (x.tag === 5 || x.tag === 6)
                h.appendChild(x.stateNode);
              else if (x.tag !== 4 && x.tag !== 27 && x.child !== null) {
                x.child.return = x, x = x.child;
                continue;
              }
              if (x === n) break e;
              for (; x.sibling === null; ) {
                if (x.return === null || x.return === n)
                  break e;
                x = x.return;
              }
              x.sibling.return = x.return, x = x.sibling;
            }
            n.stateNode = h;
            e: switch (hn(h, d, l), d) {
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
            l && Aa(n);
          }
        }
        return $t(n), jd(
          n,
          n.type,
          e === null ? null : e.memoizedProps,
          n.pendingProps,
          r
        ), null;
      case 6:
        if (e && n.stateNode != null)
          e.memoizedProps !== l && Aa(n);
        else {
          if (typeof l != "string" && n.stateNode === null)
            throw Error(i(166));
          if (e = ae.current, xs(n)) {
            if (e = n.stateNode, r = n.memoizedProps, l = null, d = un, d !== null)
              switch (d.tag) {
                case 27:
                case 5:
                  l = d.memoizedProps;
              }
            e[xe] = n, e = !!(e.nodeValue === r || l !== null && l.suppressHydrationWarning === !0 || zv(e.nodeValue, r)), e || Ka(n, !0);
          } else
            e = ko(e).createTextNode(
              l
            ), e[xe] = n, n.stateNode = e;
        }
        return $t(n), null;
      case 31:
        if (r = n.memoizedState, e === null || e.memoizedState !== null) {
          if (l = xs(n), r !== null) {
            if (e === null) {
              if (!l) throw Error(i(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(557));
              e[xe] = n;
            } else
              $r(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            $t(n), e = !1;
          } else
            r = Du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), e = !0;
          if (!e)
            return n.flags & 256 ? (Un(n), n) : (Un(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(i(558));
        }
        return $t(n), null;
      case 13:
        if (l = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (d = xs(n), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(i(318));
              if (d = n.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(i(317));
              d[xe] = n;
            } else
              $r(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            $t(n), d = !1;
          } else
            d = Du(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = d), d = !0;
          if (!d)
            return n.flags & 256 ? (Un(n), n) : (Un(n), null);
        }
        return Un(n), (n.flags & 128) !== 0 ? (n.lanes = r, n) : (r = l !== null, e = e !== null && e.memoizedState !== null, r && (l = n.child, d = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (d = l.alternate.memoizedState.cachePool.pool), h = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (h = l.memoizedState.cachePool.pool), h !== d && (l.flags |= 2048)), r !== e && r && (n.child.flags |= 8192), vo(n, n.updateQueue), $t(n), null);
      case 4:
        return Re(), e === null && Pd(n.stateNode.containerInfo), $t(n), null;
      case 10:
        return Ta(n.type), $t(n), null;
      case 19:
        if (te(Gt), l = n.memoizedState, l === null) return $t(n), null;
        if (d = (n.flags & 128) !== 0, h = l.rendering, h === null)
          if (d) Oi(l, !1);
          else {
            if (Ft !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (h = ao(e), h !== null) {
                  for (n.flags |= 128, Oi(l, !1), e = h.updateQueue, n.updateQueue = e, vo(n, e), n.subtreeFlags = 0, e = r, r = n.child; r !== null; )
                    fp(r, e), r = r.sibling;
                  return ne(
                    Gt,
                    Gt.current & 1 | 2
                  ), ft && Na(n, l.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            l.tail !== null && vt() > wo && (n.flags |= 128, d = !0, Oi(l, !1), n.lanes = 4194304);
          }
        else {
          if (!d)
            if (e = ao(h), e !== null) {
              if (n.flags |= 128, d = !0, e = e.updateQueue, n.updateQueue = e, vo(n, e), Oi(l, !0), l.tail === null && l.tailMode === "hidden" && !h.alternate && !ft)
                return $t(n), null;
            } else
              2 * vt() - l.renderingStartTime > wo && r !== 536870912 && (n.flags |= 128, d = !0, Oi(l, !1), n.lanes = 4194304);
          l.isBackwards ? (h.sibling = n.child, n.child = h) : (e = l.last, e !== null ? e.sibling = h : n.child = h, l.last = h);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = vt(), e.sibling = null, r = Gt.current, ne(
          Gt,
          d ? r & 1 | 2 : r & 1
        ), ft && Na(n, l.treeForkCount), e) : ($t(n), null);
      case 22:
      case 23:
        return Un(n), Yu(), l = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (n.flags |= 8192) : l && (n.flags |= 8192), l ? (r & 536870912) !== 0 && (n.flags & 128) === 0 && ($t(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : $t(n), r = n.updateQueue, r !== null && vo(n, r.retryQueue), r = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (r = e.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== r && (n.flags |= 2048), e !== null && te(Ir), null;
      case 24:
        return r = null, e !== null && (r = e.memoizedState.cache), n.memoizedState.cache !== r && (n.flags |= 2048), Ta(Jt), $t(n), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i(156, n.tag));
  }
  function Xj(e, n) {
    switch (Au(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return Ta(Jt), Re(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return Ne(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (Un(n), n.alternate === null)
            throw Error(i(340));
          $r();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if (Un(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(i(340));
          $r();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return te(Gt), null;
      case 4:
        return Re(), null;
      case 10:
        return Ta(n.type), null;
      case 22:
      case 23:
        return Un(n), Yu(), e !== null && te(Ir), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return Ta(Jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Bg(e, n) {
    switch (Au(n), n.tag) {
      case 3:
        Ta(Jt), Re();
        break;
      case 26:
      case 27:
      case 5:
        Ne(n);
        break;
      case 4:
        Re();
        break;
      case 31:
        n.memoizedState !== null && Un(n);
        break;
      case 13:
        Un(n);
        break;
      case 19:
        te(Gt);
        break;
      case 10:
        Ta(n.type);
        break;
      case 22:
      case 23:
        Un(n), Yu(), e !== null && te(Ir);
        break;
      case 24:
        Ta(Jt);
    }
  }
  function Li(e, n) {
    try {
      var r = n.updateQueue, l = r !== null ? r.lastEffect : null;
      if (l !== null) {
        var d = l.next;
        r = d;
        do {
          if ((r.tag & e) === e) {
            l = void 0;
            var h = r.create, x = r.inst;
            l = h(), x.destroy = l;
          }
          r = r.next;
        } while (r !== d);
      }
    } catch (E) {
      bt(n, n.return, E);
    }
  }
  function tr(e, n, r) {
    try {
      var l = n.updateQueue, d = l !== null ? l.lastEffect : null;
      if (d !== null) {
        var h = d.next;
        l = h;
        do {
          if ((l.tag & e) === e) {
            var x = l.inst, E = x.destroy;
            if (E !== void 0) {
              x.destroy = void 0, d = n;
              var L = r, se = E;
              try {
                se();
              } catch (de) {
                bt(
                  d,
                  L,
                  de
                );
              }
            }
          }
          l = l.next;
        } while (l !== h);
      }
    } catch (de) {
      bt(n, n.return, de);
    }
  }
  function Ig(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var r = e.stateNode;
      try {
        Mp(n, r);
      } catch (l) {
        bt(e, e.return, l);
      }
    }
  }
  function Vg(e, n, r) {
    r.props = Pr(
      e.type,
      e.memoizedProps
    ), r.state = e.memoizedState;
    try {
      r.componentWillUnmount();
    } catch (l) {
      bt(e, n, l);
    }
  }
  function $i(e, n) {
    try {
      var r = e.ref;
      if (r !== null) {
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
        typeof r == "function" ? e.refCleanup = r(l) : r.current = l;
      }
    } catch (d) {
      bt(e, n, d);
    }
  }
  function ya(e, n) {
    var r = e.ref, l = e.refCleanup;
    if (r !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (d) {
          bt(e, n, d);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof r == "function")
        try {
          r(null);
        } catch (d) {
          bt(e, n, d);
        }
      else r.current = null;
  }
  function qg(e) {
    var n = e.type, r = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          r.autoFocus && l.focus();
          break e;
        case "img":
          r.src ? l.src = r.src : r.srcSet && (l.srcset = r.srcSet);
      }
    } catch (d) {
      bt(e, e.return, d);
    }
  }
  function Ed(e, n, r) {
    try {
      var l = e.stateNode;
      vE(l, e.type, r, n), l[Ee] = n;
    } catch (d) {
      bt(e, e.return, d);
    }
  }
  function Hg(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && or(e.type) || e.tag === 4;
  }
  function Nd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hg(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && or(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Cd(e, n, r) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, n ? (r.nodeType === 9 ? r.body : r.nodeName === "HTML" ? r.ownerDocument.body : r).insertBefore(e, n) : (n = r.nodeType === 9 ? r.body : r.nodeName === "HTML" ? r.ownerDocument.body : r, n.appendChild(e), r = r._reactRootContainer, r != null || n.onclick !== null || (n.onclick = wa));
    else if (l !== 4 && (l === 27 && or(e.type) && (r = e.stateNode, n = null), e = e.child, e !== null))
      for (Cd(e, n, r), e = e.sibling; e !== null; )
        Cd(e, n, r), e = e.sibling;
  }
  function yo(e, n, r) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, n ? r.insertBefore(e, n) : r.appendChild(e);
    else if (l !== 4 && (l === 27 && or(e.type) && (r = e.stateNode), e = e.child, e !== null))
      for (yo(e, n, r), e = e.sibling; e !== null; )
        yo(e, n, r), e = e.sibling;
  }
  function Fg(e) {
    var n = e.stateNode, r = e.memoizedProps;
    try {
      for (var l = e.type, d = n.attributes; d.length; )
        n.removeAttributeNode(d[0]);
      hn(n, l, r), n[xe] = e, n[Ee] = r;
    } catch (h) {
      bt(e, e.return, h);
    }
  }
  var ka = !1, tn = !1, Td = !1, Pg = typeof WeakSet == "function" ? WeakSet : Set, on = null;
  function Qj(e, n) {
    if (e = e.containerInfo, Kd = Bo, e = ap(e), xu(e)) {
      if ("selectionStart" in e)
        var r = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          r = (r = e.ownerDocument) && r.defaultView || window;
          var l = r.getSelection && r.getSelection();
          if (l && l.rangeCount !== 0) {
            r = l.anchorNode;
            var d = l.anchorOffset, h = l.focusNode;
            l = l.focusOffset;
            try {
              r.nodeType, h.nodeType;
            } catch {
              r = null;
              break e;
            }
            var x = 0, E = -1, L = -1, se = 0, de = 0, he = e, le = null;
            t: for (; ; ) {
              for (var oe; he !== r || d !== 0 && he.nodeType !== 3 || (E = x + d), he !== h || l !== 0 && he.nodeType !== 3 || (L = x + l), he.nodeType === 3 && (x += he.nodeValue.length), (oe = he.firstChild) !== null; )
                le = he, he = oe;
              for (; ; ) {
                if (he === e) break t;
                if (le === r && ++se === d && (E = x), le === h && ++de === l && (L = x), (oe = he.nextSibling) !== null) break;
                he = le, le = he.parentNode;
              }
              he = oe;
            }
            r = E === -1 || L === -1 ? null : { start: E, end: L };
          } else r = null;
        }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (Xd = { focusedElem: e, selectionRange: r }, Bo = !1, on = n; on !== null; )
      if (n = on, e = n.child, (n.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = n, on = e;
      else
        for (; on !== null; ) {
          switch (n = on, h = n.alternate, e = n.flags, n.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = n.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (r = 0; r < e.length; r++)
                  d = e[r], d.ref.impl = d.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && h !== null) {
                e = void 0, r = n, d = h.memoizedProps, h = h.memoizedState, l = r.stateNode;
                try {
                  var ke = Pr(
                    r.type,
                    d
                  );
                  e = l.getSnapshotBeforeUpdate(
                    ke,
                    h
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (He) {
                  bt(
                    r,
                    r.return,
                    He
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = n.stateNode.containerInfo, r = e.nodeType, r === 9)
                  Jd(e);
                else if (r === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Jd(e);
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
              if ((e & 1024) !== 0) throw Error(i(163));
          }
          if (e = n.sibling, e !== null) {
            e.return = n.return, on = e;
            break;
          }
          on = n.return;
        }
  }
  function Yg(e, n, r) {
    var l = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        za(e, r), l & 4 && Li(5, r);
        break;
      case 1:
        if (za(e, r), l & 4)
          if (e = r.stateNode, n === null)
            try {
              e.componentDidMount();
            } catch (x) {
              bt(r, r.return, x);
            }
          else {
            var d = Pr(
              r.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              e.componentDidUpdate(
                d,
                n,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (x) {
              bt(
                r,
                r.return,
                x
              );
            }
          }
        l & 64 && Ig(r), l & 512 && $i(r, r.return);
        break;
      case 3:
        if (za(e, r), l & 64 && (e = r.updateQueue, e !== null)) {
          if (n = null, r.child !== null)
            switch (r.child.tag) {
              case 27:
              case 5:
                n = r.child.stateNode;
                break;
              case 1:
                n = r.child.stateNode;
            }
          try {
            Mp(e, n);
          } catch (x) {
            bt(r, r.return, x);
          }
        }
        break;
      case 27:
        n === null && l & 4 && Fg(r);
      case 26:
      case 5:
        za(e, r), n === null && l & 4 && qg(r), l & 512 && $i(r, r.return);
        break;
      case 12:
        za(e, r);
        break;
      case 31:
        za(e, r), l & 4 && Xg(e, r);
        break;
      case 13:
        za(e, r), l & 4 && Qg(e, r), l & 64 && (e = r.memoizedState, e !== null && (e = e.dehydrated, e !== null && (r = sE.bind(
          null,
          r
        ), NE(e, r))));
        break;
      case 22:
        if (l = r.memoizedState !== null || ka, !l) {
          n = n !== null && n.memoizedState !== null || tn, d = ka;
          var h = tn;
          ka = l, (tn = n) && !h ? Oa(
            e,
            r,
            (r.subtreeFlags & 8772) !== 0
          ) : za(e, r), ka = d, tn = h;
        }
        break;
      case 30:
        break;
      default:
        za(e, r);
    }
  }
  function Gg(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Gg(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Rt(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Bt = null, Nn = !1;
  function Da(e, n, r) {
    for (r = r.child; r !== null; )
      Kg(e, n, r), r = r.sibling;
  }
  function Kg(e, n, r) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount(pn, r);
      } catch {
      }
    switch (r.tag) {
      case 26:
        tn || ya(r, n), Da(
          e,
          n,
          r
        ), r.memoizedState ? r.memoizedState.count-- : r.stateNode && (r = r.stateNode, r.parentNode.removeChild(r));
        break;
      case 27:
        tn || ya(r, n);
        var l = Bt, d = Nn;
        or(r.type) && (Bt = r.stateNode, Nn = !1), Da(
          e,
          n,
          r
        ), Yi(r.stateNode), Bt = l, Nn = d;
        break;
      case 5:
        tn || ya(r, n);
      case 6:
        if (l = Bt, d = Nn, Bt = null, Da(
          e,
          n,
          r
        ), Bt = l, Nn = d, Bt !== null)
          if (Nn)
            try {
              (Bt.nodeType === 9 ? Bt.body : Bt.nodeName === "HTML" ? Bt.ownerDocument.body : Bt).removeChild(r.stateNode);
            } catch (h) {
              bt(
                r,
                n,
                h
              );
            }
          else
            try {
              Bt.removeChild(r.stateNode);
            } catch (h) {
              bt(
                r,
                n,
                h
              );
            }
        break;
      case 18:
        Bt !== null && (Nn ? (e = Bt, Iv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          r.stateNode
        ), Vs(e)) : Iv(Bt, r.stateNode));
        break;
      case 4:
        l = Bt, d = Nn, Bt = r.stateNode.containerInfo, Nn = !0, Da(
          e,
          n,
          r
        ), Bt = l, Nn = d;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        tr(2, r, n), tn || tr(4, r, n), Da(
          e,
          n,
          r
        );
        break;
      case 1:
        tn || (ya(r, n), l = r.stateNode, typeof l.componentWillUnmount == "function" && Vg(
          r,
          n,
          l
        )), Da(
          e,
          n,
          r
        );
        break;
      case 21:
        Da(
          e,
          n,
          r
        );
        break;
      case 22:
        tn = (l = tn) || r.memoizedState !== null, Da(
          e,
          n,
          r
        ), tn = l;
        break;
      default:
        Da(
          e,
          n,
          r
        );
    }
  }
  function Xg(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Vs(e);
      } catch (r) {
        bt(n, n.return, r);
      }
    }
  }
  function Qg(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Vs(e);
      } catch (r) {
        bt(n, n.return, r);
      }
  }
  function Zj(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new Pg()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new Pg()), n;
      default:
        throw Error(i(435, e.tag));
    }
  }
  function bo(e, n) {
    var r = Zj(e);
    n.forEach(function(l) {
      if (!r.has(l)) {
        r.add(l);
        var d = iE.bind(null, e, l);
        l.then(d, d);
      }
    });
  }
  function Cn(e, n) {
    var r = n.deletions;
    if (r !== null)
      for (var l = 0; l < r.length; l++) {
        var d = r[l], h = e, x = n, E = x;
        e: for (; E !== null; ) {
          switch (E.tag) {
            case 27:
              if (or(E.type)) {
                Bt = E.stateNode, Nn = !1;
                break e;
              }
              break;
            case 5:
              Bt = E.stateNode, Nn = !1;
              break e;
            case 3:
            case 4:
              Bt = E.stateNode.containerInfo, Nn = !0;
              break e;
          }
          E = E.return;
        }
        if (Bt === null) throw Error(i(160));
        Kg(h, x, d), Bt = null, Nn = !1, h = d.alternate, h !== null && (h.return = null), d.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Zg(n, e), n = n.sibling;
  }
  var oa = null;
  function Zg(e, n) {
    var r = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Cn(n, e), Tn(e), l & 4 && (tr(3, e, e.return), Li(3, e), tr(5, e, e.return));
        break;
      case 1:
        Cn(n, e), Tn(e), l & 512 && (tn || r === null || ya(r, r.return)), l & 64 && ka && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (r = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = r === null ? l : r.concat(l))));
        break;
      case 26:
        var d = oa;
        if (Cn(n, e), Tn(e), l & 512 && (tn || r === null || ya(r, r.return)), l & 4) {
          var h = r !== null ? r.memoizedState : null;
          if (l = e.memoizedState, r === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, r = e.memoizedProps, d = d.ownerDocument || d;
                  t: switch (l) {
                    case "title":
                      h = d.getElementsByTagName("title")[0], (!h || h[et] || h[xe] || h.namespaceURI === "http://www.w3.org/2000/svg" || h.hasAttribute("itemprop")) && (h = d.createElement(l), d.head.insertBefore(
                        h,
                        d.querySelector("head > title")
                      )), hn(h, l, r), h[xe] = e, kt(h), l = h;
                      break e;
                    case "link":
                      var x = Zv(
                        "link",
                        "href",
                        d
                      ).get(l + (r.href || ""));
                      if (x) {
                        for (var E = 0; E < x.length; E++)
                          if (h = x[E], h.getAttribute("href") === (r.href == null || r.href === "" ? null : r.href) && h.getAttribute("rel") === (r.rel == null ? null : r.rel) && h.getAttribute("title") === (r.title == null ? null : r.title) && h.getAttribute("crossorigin") === (r.crossOrigin == null ? null : r.crossOrigin)) {
                            x.splice(E, 1);
                            break t;
                          }
                      }
                      h = d.createElement(l), hn(h, l, r), d.head.appendChild(h);
                      break;
                    case "meta":
                      if (x = Zv(
                        "meta",
                        "content",
                        d
                      ).get(l + (r.content || ""))) {
                        for (E = 0; E < x.length; E++)
                          if (h = x[E], h.getAttribute("content") === (r.content == null ? null : "" + r.content) && h.getAttribute("name") === (r.name == null ? null : r.name) && h.getAttribute("property") === (r.property == null ? null : r.property) && h.getAttribute("http-equiv") === (r.httpEquiv == null ? null : r.httpEquiv) && h.getAttribute("charset") === (r.charSet == null ? null : r.charSet)) {
                            x.splice(E, 1);
                            break t;
                          }
                      }
                      h = d.createElement(l), hn(h, l, r), d.head.appendChild(h);
                      break;
                    default:
                      throw Error(i(468, l));
                  }
                  h[xe] = e, kt(h), l = h;
                }
                e.stateNode = l;
              } else
                Jv(
                  d,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Qv(
                d,
                l,
                e.memoizedProps
              );
          else
            h !== l ? (h === null ? r.stateNode !== null && (r = r.stateNode, r.parentNode.removeChild(r)) : h.count--, l === null ? Jv(
              d,
              e.type,
              e.stateNode
            ) : Qv(
              d,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Ed(
              e,
              e.memoizedProps,
              r.memoizedProps
            );
        }
        break;
      case 27:
        Cn(n, e), Tn(e), l & 512 && (tn || r === null || ya(r, r.return)), r !== null && l & 4 && Ed(
          e,
          e.memoizedProps,
          r.memoizedProps
        );
        break;
      case 5:
        if (Cn(n, e), Tn(e), l & 512 && (tn || r === null || ya(r, r.return)), e.flags & 32) {
          d = e.stateNode;
          try {
            us(d, "");
          } catch (ke) {
            bt(e, e.return, ke);
          }
        }
        l & 4 && e.stateNode != null && (d = e.memoizedProps, Ed(
          e,
          d,
          r !== null ? r.memoizedProps : d
        )), l & 1024 && (Td = !0);
        break;
      case 6:
        if (Cn(n, e), Tn(e), l & 4) {
          if (e.stateNode === null)
            throw Error(i(162));
          l = e.memoizedProps, r = e.stateNode;
          try {
            r.nodeValue = l;
          } catch (ke) {
            bt(e, e.return, ke);
          }
        }
        break;
      case 3:
        if (Oo = null, d = oa, oa = Do(n.containerInfo), Cn(n, e), oa = d, Tn(e), l & 4 && r !== null && r.memoizedState.isDehydrated)
          try {
            Vs(n.containerInfo);
          } catch (ke) {
            bt(e, e.return, ke);
          }
        Td && (Td = !1, Jg(e));
        break;
      case 4:
        l = oa, oa = Do(
          e.stateNode.containerInfo
        ), Cn(n, e), Tn(e), oa = l;
        break;
      case 12:
        Cn(n, e), Tn(e);
        break;
      case 31:
        Cn(n, e), Tn(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, bo(e, l)));
        break;
      case 13:
        Cn(n, e), Tn(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (So = vt()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, bo(e, l)));
        break;
      case 22:
        d = e.memoizedState !== null;
        var L = r !== null && r.memoizedState !== null, se = ka, de = tn;
        if (ka = se || d, tn = de || L, Cn(n, e), tn = de, ka = se, Tn(e), l & 8192)
          e: for (n = e.stateNode, n._visibility = d ? n._visibility & -2 : n._visibility | 1, d && (r === null || L || ka || tn || Yr(e)), r = null, n = e; ; ) {
            if (n.tag === 5 || n.tag === 26) {
              if (r === null) {
                L = r = n;
                try {
                  if (h = L.stateNode, d)
                    x = h.style, typeof x.setProperty == "function" ? x.setProperty("display", "none", "important") : x.display = "none";
                  else {
                    E = L.stateNode;
                    var he = L.memoizedProps.style, le = he != null && he.hasOwnProperty("display") ? he.display : null;
                    E.style.display = le == null || typeof le == "boolean" ? "" : ("" + le).trim();
                  }
                } catch (ke) {
                  bt(L, L.return, ke);
                }
              }
            } else if (n.tag === 6) {
              if (r === null) {
                L = n;
                try {
                  L.stateNode.nodeValue = d ? "" : L.memoizedProps;
                } catch (ke) {
                  bt(L, L.return, ke);
                }
              }
            } else if (n.tag === 18) {
              if (r === null) {
                L = n;
                try {
                  var oe = L.stateNode;
                  d ? Vv(oe, !0) : Vv(L.stateNode, !1);
                } catch (ke) {
                  bt(L, L.return, ke);
                }
              }
            } else if ((n.tag !== 22 && n.tag !== 23 || n.memoizedState === null || n === e) && n.child !== null) {
              n.child.return = n, n = n.child;
              continue;
            }
            if (n === e) break e;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === e) break e;
              r === n && (r = null), n = n.return;
            }
            r === n && (r = null), n.sibling.return = n.return, n = n.sibling;
          }
        l & 4 && (l = e.updateQueue, l !== null && (r = l.retryQueue, r !== null && (l.retryQueue = null, bo(e, r))));
        break;
      case 19:
        Cn(n, e), Tn(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, bo(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Cn(n, e), Tn(e);
    }
  }
  function Tn(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var r, l = e.return; l !== null; ) {
          if (Hg(l)) {
            r = l;
            break;
          }
          l = l.return;
        }
        if (r == null) throw Error(i(160));
        switch (r.tag) {
          case 27:
            var d = r.stateNode, h = Nd(e);
            yo(e, h, d);
            break;
          case 5:
            var x = r.stateNode;
            r.flags & 32 && (us(x, ""), r.flags &= -33);
            var E = Nd(e);
            yo(e, E, x);
            break;
          case 3:
          case 4:
            var L = r.stateNode.containerInfo, se = Nd(e);
            Cd(
              e,
              se,
              L
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (de) {
        bt(e, e.return, de);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function Jg(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        Jg(n), n.tag === 5 && n.flags & 1024 && n.stateNode.reset(), e = e.sibling;
      }
  }
  function za(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        Yg(e, n.alternate, n), n = n.sibling;
  }
  function Yr(e) {
    for (e = e.child; e !== null; ) {
      var n = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          tr(4, n, n.return), Yr(n);
          break;
        case 1:
          ya(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && Vg(
            n,
            n.return,
            r
          ), Yr(n);
          break;
        case 27:
          Yi(n.stateNode);
        case 26:
        case 5:
          ya(n, n.return), Yr(n);
          break;
        case 22:
          n.memoizedState === null && Yr(n);
          break;
        case 30:
          Yr(n);
          break;
        default:
          Yr(n);
      }
      e = e.sibling;
    }
  }
  function Oa(e, n, r) {
    for (r = r && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var l = n.alternate, d = e, h = n, x = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          Oa(
            d,
            h,
            r
          ), Li(4, h);
          break;
        case 1:
          if (Oa(
            d,
            h,
            r
          ), l = h, d = l.stateNode, typeof d.componentDidMount == "function")
            try {
              d.componentDidMount();
            } catch (se) {
              bt(l, l.return, se);
            }
          if (l = h, d = l.updateQueue, d !== null) {
            var E = l.stateNode;
            try {
              var L = d.shared.hiddenCallbacks;
              if (L !== null)
                for (d.shared.hiddenCallbacks = null, d = 0; d < L.length; d++)
                  _p(L[d], E);
            } catch (se) {
              bt(l, l.return, se);
            }
          }
          r && x & 64 && Ig(h), $i(h, h.return);
          break;
        case 27:
          Fg(h);
        case 26:
        case 5:
          Oa(
            d,
            h,
            r
          ), r && l === null && x & 4 && qg(h), $i(h, h.return);
          break;
        case 12:
          Oa(
            d,
            h,
            r
          );
          break;
        case 31:
          Oa(
            d,
            h,
            r
          ), r && x & 4 && Xg(d, h);
          break;
        case 13:
          Oa(
            d,
            h,
            r
          ), r && x & 4 && Qg(d, h);
          break;
        case 22:
          h.memoizedState === null && Oa(
            d,
            h,
            r
          ), $i(h, h.return);
          break;
        case 30:
          break;
        default:
          Oa(
            d,
            h,
            r
          );
      }
      n = n.sibling;
    }
  }
  function Rd(e, n) {
    var r = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (r = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== r && (e != null && e.refCount++, r != null && ji(r));
  }
  function _d(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && ji(e));
  }
  function ca(e, n, r, l) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; )
        Wg(
          e,
          n,
          r,
          l
        ), n = n.sibling;
  }
  function Wg(e, n, r, l) {
    var d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ca(
          e,
          n,
          r,
          l
        ), d & 2048 && Li(9, n);
        break;
      case 1:
        ca(
          e,
          n,
          r,
          l
        );
        break;
      case 3:
        ca(
          e,
          n,
          r,
          l
        ), d & 2048 && (e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && ji(e)));
        break;
      case 12:
        if (d & 2048) {
          ca(
            e,
            n,
            r,
            l
          ), e = n.stateNode;
          try {
            var h = n.memoizedProps, x = h.id, E = h.onPostCommit;
            typeof E == "function" && E(
              x,
              n.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (L) {
            bt(n, n.return, L);
          }
        } else
          ca(
            e,
            n,
            r,
            l
          );
        break;
      case 31:
        ca(
          e,
          n,
          r,
          l
        );
        break;
      case 13:
        ca(
          e,
          n,
          r,
          l
        );
        break;
      case 23:
        break;
      case 22:
        h = n.stateNode, x = n.alternate, n.memoizedState !== null ? h._visibility & 2 ? ca(
          e,
          n,
          r,
          l
        ) : Ui(e, n) : h._visibility & 2 ? ca(
          e,
          n,
          r,
          l
        ) : (h._visibility |= 2, Ms(
          e,
          n,
          r,
          l,
          (n.subtreeFlags & 10256) !== 0 || !1
        )), d & 2048 && Rd(x, n);
        break;
      case 24:
        ca(
          e,
          n,
          r,
          l
        ), d & 2048 && _d(n.alternate, n);
        break;
      default:
        ca(
          e,
          n,
          r,
          l
        );
    }
  }
  function Ms(e, n, r, l, d) {
    for (d = d && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var h = e, x = n, E = r, L = l, se = x.flags;
      switch (x.tag) {
        case 0:
        case 11:
        case 15:
          Ms(
            h,
            x,
            E,
            L,
            d
          ), Li(8, x);
          break;
        case 23:
          break;
        case 22:
          var de = x.stateNode;
          x.memoizedState !== null ? de._visibility & 2 ? Ms(
            h,
            x,
            E,
            L,
            d
          ) : Ui(
            h,
            x
          ) : (de._visibility |= 2, Ms(
            h,
            x,
            E,
            L,
            d
          )), d && se & 2048 && Rd(
            x.alternate,
            x
          );
          break;
        case 24:
          Ms(
            h,
            x,
            E,
            L,
            d
          ), d && se & 2048 && _d(x.alternate, x);
          break;
        default:
          Ms(
            h,
            x,
            E,
            L,
            d
          );
      }
      n = n.sibling;
    }
  }
  function Ui(e, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var r = e, l = n, d = l.flags;
        switch (l.tag) {
          case 22:
            Ui(r, l), d & 2048 && Rd(
              l.alternate,
              l
            );
            break;
          case 24:
            Ui(r, l), d & 2048 && _d(l.alternate, l);
            break;
          default:
            Ui(r, l);
        }
        n = n.sibling;
      }
  }
  var Bi = 8192;
  function As(e, n, r) {
    if (e.subtreeFlags & Bi)
      for (e = e.child; e !== null; )
        ev(
          e,
          n,
          r
        ), e = e.sibling;
  }
  function ev(e, n, r) {
    switch (e.tag) {
      case 26:
        As(
          e,
          n,
          r
        ), e.flags & Bi && e.memoizedState !== null && $E(
          r,
          oa,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        As(
          e,
          n,
          r
        );
        break;
      case 3:
      case 4:
        var l = oa;
        oa = Do(e.stateNode.containerInfo), As(
          e,
          n,
          r
        ), oa = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Bi, Bi = 16777216, As(
          e,
          n,
          r
        ), Bi = l) : As(
          e,
          n,
          r
        ));
        break;
      default:
        As(
          e,
          n,
          r
        );
    }
  }
  function tv(e) {
    var n = e.alternate;
    if (n !== null && (e = n.child, e !== null)) {
      n.child = null;
      do
        n = e.sibling, e.sibling = null, e = n;
      while (e !== null);
    }
  }
  function Ii(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var l = n[r];
          on = l, av(
            l,
            e
          );
        }
      tv(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        nv(e), e = e.sibling;
  }
  function nv(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ii(e), e.flags & 2048 && tr(9, e, e.return);
        break;
      case 3:
        Ii(e);
        break;
      case 12:
        Ii(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, xo(e)) : Ii(e);
        break;
      default:
        Ii(e);
    }
  }
  function xo(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var l = n[r];
          on = l, av(
            l,
            e
          );
        }
      tv(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          tr(8, n, n.return), xo(n);
          break;
        case 22:
          r = n.stateNode, r._visibility & 2 && (r._visibility &= -3, xo(n));
          break;
        default:
          xo(n);
      }
      e = e.sibling;
    }
  }
  function av(e, n) {
    for (; on !== null; ) {
      var r = on;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          tr(8, r, n);
          break;
        case 23:
        case 22:
          if (r.memoizedState !== null && r.memoizedState.cachePool !== null) {
            var l = r.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          ji(r.memoizedState.cache);
      }
      if (l = r.child, l !== null) l.return = r, on = l;
      else
        e: for (r = e; on !== null; ) {
          l = on;
          var d = l.sibling, h = l.return;
          if (Gg(l), l === r) {
            on = null;
            break e;
          }
          if (d !== null) {
            d.return = h, on = d;
            break e;
          }
          on = h;
        }
    }
  }
  var Jj = {
    getCacheForType: function(e) {
      var n = dn(Jt), r = n.data.get(e);
      return r === void 0 && (r = e(), n.data.set(e, r)), r;
    },
    cacheSignal: function() {
      return dn(Jt).controller.signal;
    }
  }, Wj = typeof WeakMap == "function" ? WeakMap : Map, gt = 0, _t = null, it = null, ct = 0, yt = 0, Bn = null, nr = !1, ks = !1, Md = !1, La = 0, Ft = 0, ar = 0, Gr = 0, Ad = 0, In = 0, Ds = 0, Vi = null, Rn = null, kd = !1, So = 0, rv = 0, wo = 1 / 0, jo = null, rr = null, rn = 0, sr = null, zs = null, $a = 0, Dd = 0, zd = null, sv = null, qi = 0, Od = null;
  function Vn() {
    return (gt & 2) !== 0 && ct !== 0 ? ct & -ct : k.T !== null ? Vd() : ve();
  }
  function iv() {
    if (In === 0)
      if ((ct & 536870912) === 0 || ft) {
        var e = ue;
        ue <<= 1, (ue & 3932160) === 0 && (ue = 262144), In = e;
      } else In = 536870912;
    return e = $n.current, e !== null && (e.flags |= 32), In;
  }
  function _n(e, n, r) {
    (e === _t && (yt === 2 || yt === 9) || e.cancelPendingCommit !== null) && (Os(e, 0), ir(
      e,
      ct,
      In,
      !1
    )), _e(e, r), ((gt & 2) === 0 || e !== _t) && (e === _t && ((gt & 2) === 0 && (Gr |= r), Ft === 4 && ir(
      e,
      ct,
      In,
      !1
    )), ba(e));
  }
  function lv(e, n, r) {
    if ((gt & 6) !== 0) throw Error(i(327));
    var l = !r && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Ye(e, n), d = l ? nE(e, n) : $d(e, n, !0), h = l;
    do {
      if (d === 0) {
        ks && !l && ir(e, n, 0, !1);
        break;
      } else {
        if (r = e.current.alternate, h && !eE(r)) {
          d = $d(e, n, !1), h = !1;
          continue;
        }
        if (d === 2) {
          if (h = n, e.errorRecoveryDisabledLanes & h)
            var x = 0;
          else
            x = e.pendingLanes & -536870913, x = x !== 0 ? x : x & 536870912 ? 536870912 : 0;
          if (x !== 0) {
            n = x;
            e: {
              var E = e;
              d = Vi;
              var L = E.current.memoizedState.isDehydrated;
              if (L && (Os(E, x).flags |= 256), x = $d(
                E,
                x,
                !1
              ), x !== 2) {
                if (Md && !L) {
                  E.errorRecoveryDisabledLanes |= h, Gr |= h, d = 4;
                  break e;
                }
                h = Rn, Rn = d, h !== null && (Rn === null ? Rn = h : Rn.push.apply(
                  Rn,
                  h
                ));
              }
              d = x;
            }
            if (h = !1, d !== 2) continue;
          }
        }
        if (d === 1) {
          Os(e, 0), ir(e, n, 0, !0);
          break;
        }
        e: {
          switch (l = e, h = d, h) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((n & 4194048) !== n) break;
            case 6:
              ir(
                l,
                n,
                In,
                !nr
              );
              break e;
            case 2:
              Rn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((n & 62914560) === n && (d = So + 300 - vt(), 10 < d)) {
            if (ir(
              l,
              n,
              In,
              !nr
            ), ge(l, 0, !0) !== 0) break e;
            $a = n, l.timeoutHandle = Uv(
              ov.bind(
                null,
                l,
                r,
                Rn,
                jo,
                kd,
                n,
                In,
                Gr,
                Ds,
                nr,
                h,
                "Throttled",
                -0,
                0
              ),
              d
            );
            break e;
          }
          ov(
            l,
            r,
            Rn,
            jo,
            kd,
            n,
            In,
            Gr,
            Ds,
            nr,
            h,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ba(e);
  }
  function ov(e, n, r, l, d, h, x, E, L, se, de, he, le, oe) {
    if (e.timeoutHandle = -1, he = n.subtreeFlags, he & 8192 || (he & 16785408) === 16785408) {
      he = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: wa
      }, ev(
        n,
        h,
        he
      );
      var ke = (h & 62914560) === h ? So - vt() : (h & 4194048) === h ? rv - vt() : 0;
      if (ke = UE(
        he,
        ke
      ), ke !== null) {
        $a = h, e.cancelPendingCommit = ke(
          gv.bind(
            null,
            e,
            n,
            h,
            r,
            l,
            d,
            x,
            E,
            L,
            de,
            he,
            null,
            le,
            oe
          )
        ), ir(e, h, x, !se);
        return;
      }
    }
    gv(
      e,
      n,
      h,
      r,
      l,
      d,
      x,
      E,
      L
    );
  }
  function eE(e) {
    for (var n = e; ; ) {
      var r = n.tag;
      if ((r === 0 || r === 11 || r === 15) && n.flags & 16384 && (r = n.updateQueue, r !== null && (r = r.stores, r !== null)))
        for (var l = 0; l < r.length; l++) {
          var d = r[l], h = d.getSnapshot;
          d = d.value;
          try {
            if (!On(h(), d)) return !1;
          } catch {
            return !1;
          }
        }
      if (r = n.child, n.subtreeFlags & 16384 && r !== null)
        r.return = n, n = r;
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function ir(e, n, r, l) {
    n &= ~Ad, n &= ~Gr, e.suspendedLanes |= n, e.pingedLanes &= ~n, l && (e.warmLanes |= n), l = e.expirationTimes;
    for (var d = n; 0 < d; ) {
      var h = 31 - It(d), x = 1 << h;
      l[h] = -1, d &= ~x;
    }
    r !== 0 && St(e, r, n);
  }
  function Eo() {
    return (gt & 6) === 0 ? (Hi(0), !1) : !0;
  }
  function Ld() {
    if (it !== null) {
      if (yt === 0)
        var e = it.return;
      else
        e = it, Ca = Ur = null, Ju(e), Ns = null, Ni = 0, e = it;
      for (; e !== null; )
        Bg(e.alternate, e), e = e.return;
      it = null;
    }
  }
  function Os(e, n) {
    var r = e.timeoutHandle;
    r !== -1 && (e.timeoutHandle = -1, xE(r)), r = e.cancelPendingCommit, r !== null && (e.cancelPendingCommit = null, r()), $a = 0, Ld(), _t = e, it = r = Ea(e.current, null), ct = n, yt = 0, Bn = null, nr = !1, ks = Ye(e, n), Md = !1, Ds = In = Ad = Gr = ar = Ft = 0, Rn = Vi = null, kd = !1, (n & 8) !== 0 && (n |= n & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= n; 0 < l; ) {
        var d = 31 - It(l), h = 1 << d;
        n |= e[d], l &= ~h;
      }
    return La = n, Fl(), r;
  }
  function cv(e, n) {
    Qe = null, k.H = Di, n === Es || n === Jl ? (n = Np(), yt = 3) : n === Iu ? (n = Np(), yt = 4) : yt = n === md ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Bn = n, it === null && (Ft = 1, ho(
      e,
      Gn(n, e.current)
    ));
  }
  function uv() {
    var e = $n.current;
    return e === null ? !0 : (ct & 4194048) === ct ? Zn === null : (ct & 62914560) === ct || (ct & 536870912) !== 0 ? e === Zn : !1;
  }
  function dv() {
    var e = k.H;
    return k.H = Di, e === null ? Di : e;
  }
  function fv() {
    var e = k.A;
    return k.A = Jj, e;
  }
  function No() {
    Ft = 4, nr || (ct & 4194048) !== ct && $n.current !== null || (ks = !0), (ar & 134217727) === 0 && (Gr & 134217727) === 0 || _t === null || ir(
      _t,
      ct,
      In,
      !1
    );
  }
  function $d(e, n, r) {
    var l = gt;
    gt |= 2;
    var d = dv(), h = fv();
    (_t !== e || ct !== n) && (jo = null, Os(e, n)), n = !1;
    var x = Ft;
    e: do
      try {
        if (yt !== 0 && it !== null) {
          var E = it, L = Bn;
          switch (yt) {
            case 8:
              Ld(), x = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              $n.current === null && (n = !0);
              var se = yt;
              if (yt = 0, Bn = null, Ls(e, E, L, se), r && ks) {
                x = 0;
                break e;
              }
              break;
            default:
              se = yt, yt = 0, Bn = null, Ls(e, E, L, se);
          }
        }
        tE(), x = Ft;
        break;
      } catch (de) {
        cv(e, de);
      }
    while (!0);
    return n && e.shellSuspendCounter++, Ca = Ur = null, gt = l, k.H = d, k.A = h, it === null && (_t = null, ct = 0, Fl()), x;
  }
  function tE() {
    for (; it !== null; ) hv(it);
  }
  function nE(e, n) {
    var r = gt;
    gt |= 2;
    var l = dv(), d = fv();
    _t !== e || ct !== n ? (jo = null, wo = vt() + 500, Os(e, n)) : ks = Ye(
      e,
      n
    );
    e: do
      try {
        if (yt !== 0 && it !== null) {
          n = it;
          var h = Bn;
          t: switch (yt) {
            case 1:
              yt = 0, Bn = null, Ls(e, n, h, 1);
              break;
            case 2:
            case 9:
              if (jp(h)) {
                yt = 0, Bn = null, mv(n);
                break;
              }
              n = function() {
                yt !== 2 && yt !== 9 || _t !== e || (yt = 7), ba(e);
              }, h.then(n, n);
              break e;
            case 3:
              yt = 7;
              break e;
            case 4:
              yt = 5;
              break e;
            case 7:
              jp(h) ? (yt = 0, Bn = null, mv(n)) : (yt = 0, Bn = null, Ls(e, n, h, 7));
              break;
            case 5:
              var x = null;
              switch (it.tag) {
                case 26:
                  x = it.memoizedState;
                case 5:
                case 27:
                  var E = it;
                  if (x ? Wv(x) : E.stateNode.complete) {
                    yt = 0, Bn = null;
                    var L = E.sibling;
                    if (L !== null) it = L;
                    else {
                      var se = E.return;
                      se !== null ? (it = se, Co(se)) : it = null;
                    }
                    break t;
                  }
              }
              yt = 0, Bn = null, Ls(e, n, h, 5);
              break;
            case 6:
              yt = 0, Bn = null, Ls(e, n, h, 6);
              break;
            case 8:
              Ld(), Ft = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        aE();
        break;
      } catch (de) {
        cv(e, de);
      }
    while (!0);
    return Ca = Ur = null, k.H = l, k.A = d, gt = r, it !== null ? 0 : (_t = null, ct = 0, Fl(), Ft);
  }
  function aE() {
    for (; it !== null && !Xe(); )
      hv(it);
  }
  function hv(e) {
    var n = $g(e.alternate, e, La);
    e.memoizedProps = e.pendingProps, n === null ? Co(e) : it = n;
  }
  function mv(e) {
    var n = e, r = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = Ag(
          r,
          n,
          n.pendingProps,
          n.type,
          void 0,
          ct
        );
        break;
      case 11:
        n = Ag(
          r,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          ct
        );
        break;
      case 5:
        Ju(n);
      default:
        Bg(r, n), n = it = fp(n, La), n = $g(r, n, La);
    }
    e.memoizedProps = e.pendingProps, n === null ? Co(e) : it = n;
  }
  function Ls(e, n, r, l) {
    Ca = Ur = null, Ju(n), Ns = null, Ni = 0;
    var d = n.return;
    try {
      if (Pj(
        e,
        d,
        n,
        r,
        ct
      )) {
        Ft = 1, ho(
          e,
          Gn(r, e.current)
        ), it = null;
        return;
      }
    } catch (h) {
      if (d !== null) throw it = d, h;
      Ft = 1, ho(
        e,
        Gn(r, e.current)
      ), it = null;
      return;
    }
    n.flags & 32768 ? (ft || l === 1 ? e = !0 : ks || (ct & 536870912) !== 0 ? e = !1 : (nr = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = $n.current, l !== null && l.tag === 13 && (l.flags |= 16384))), pv(n, e)) : Co(n);
  }
  function Co(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        pv(
          n,
          nr
        );
        return;
      }
      e = n.return;
      var r = Kj(
        n.alternate,
        n,
        La
      );
      if (r !== null) {
        it = r;
        return;
      }
      if (n = n.sibling, n !== null) {
        it = n;
        return;
      }
      it = n = e;
    } while (n !== null);
    Ft === 0 && (Ft = 5);
  }
  function pv(e, n) {
    do {
      var r = Xj(e.alternate, e);
      if (r !== null) {
        r.flags &= 32767, it = r;
        return;
      }
      if (r = e.return, r !== null && (r.flags |= 32768, r.subtreeFlags = 0, r.deletions = null), !n && (e = e.sibling, e !== null)) {
        it = e;
        return;
      }
      it = e = r;
    } while (e !== null);
    Ft = 6, it = null;
  }
  function gv(e, n, r, l, d, h, x, E, L) {
    e.cancelPendingCommit = null;
    do
      To();
    while (rn !== 0);
    if ((gt & 6) !== 0) throw Error(i(327));
    if (n !== null) {
      if (n === e.current) throw Error(i(177));
      if (h = n.lanes | n.childLanes, h |= Nu, Ke(
        e,
        r,
        h,
        x,
        E,
        L
      ), e === _t && (it = _t = null, ct = 0), zs = n, sr = e, $a = r, Dd = h, zd = d, sv = l, (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, lE(rt, function() {
        return Sv(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || l) {
        l = k.T, k.T = null, d = q.p, q.p = 2, x = gt, gt |= 4;
        try {
          Qj(e, n, r);
        } finally {
          gt = x, q.p = d, k.T = l;
        }
      }
      rn = 1, vv(), yv(), bv();
    }
  }
  function vv() {
    if (rn === 1) {
      rn = 0;
      var e = sr, n = zs, r = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || r) {
        r = k.T, k.T = null;
        var l = q.p;
        q.p = 2;
        var d = gt;
        gt |= 4;
        try {
          Zg(n, e);
          var h = Xd, x = ap(e.containerInfo), E = h.focusedElem, L = h.selectionRange;
          if (x !== E && E && E.ownerDocument && np(
            E.ownerDocument.documentElement,
            E
          )) {
            if (L !== null && xu(E)) {
              var se = L.start, de = L.end;
              if (de === void 0 && (de = se), "selectionStart" in E)
                E.selectionStart = se, E.selectionEnd = Math.min(
                  de,
                  E.value.length
                );
              else {
                var he = E.ownerDocument || document, le = he && he.defaultView || window;
                if (le.getSelection) {
                  var oe = le.getSelection(), ke = E.textContent.length, He = Math.min(L.start, ke), Ct = L.end === void 0 ? He : Math.min(L.end, ke);
                  !oe.extend && He > Ct && (x = Ct, Ct = He, He = x);
                  var K = tp(
                    E,
                    He
                  ), V = tp(
                    E,
                    Ct
                  );
                  if (K && V && (oe.rangeCount !== 1 || oe.anchorNode !== K.node || oe.anchorOffset !== K.offset || oe.focusNode !== V.node || oe.focusOffset !== V.offset)) {
                    var re = he.createRange();
                    re.setStart(K.node, K.offset), oe.removeAllRanges(), He > Ct ? (oe.addRange(re), oe.extend(V.node, V.offset)) : (re.setEnd(V.node, V.offset), oe.addRange(re));
                  }
                }
              }
            }
            for (he = [], oe = E; oe = oe.parentNode; )
              oe.nodeType === 1 && he.push({
                element: oe,
                left: oe.scrollLeft,
                top: oe.scrollTop
              });
            for (typeof E.focus == "function" && E.focus(), E = 0; E < he.length; E++) {
              var fe = he[E];
              fe.element.scrollLeft = fe.left, fe.element.scrollTop = fe.top;
            }
          }
          Bo = !!Kd, Xd = Kd = null;
        } finally {
          gt = d, q.p = l, k.T = r;
        }
      }
      e.current = n, rn = 2;
    }
  }
  function yv() {
    if (rn === 2) {
      rn = 0;
      var e = sr, n = zs, r = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || r) {
        r = k.T, k.T = null;
        var l = q.p;
        q.p = 2;
        var d = gt;
        gt |= 4;
        try {
          Yg(e, n.alternate, n);
        } finally {
          gt = d, q.p = l, k.T = r;
        }
      }
      rn = 3;
    }
  }
  function bv() {
    if (rn === 4 || rn === 3) {
      rn = 0, at();
      var e = sr, n = zs, r = $a, l = sv;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? rn = 5 : (rn = 0, zs = sr = null, xv(e, e.pendingLanes));
      var d = e.pendingLanes;
      if (d === 0 && (rr = null), Z(r), n = n.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            pn,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = k.T, d = q.p, q.p = 2, k.T = null;
        try {
          for (var h = e.onRecoverableError, x = 0; x < l.length; x++) {
            var E = l[x];
            h(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          k.T = n, q.p = d;
        }
      }
      ($a & 3) !== 0 && To(), ba(e), d = e.pendingLanes, (r & 261930) !== 0 && (d & 42) !== 0 ? e === Od ? qi++ : (qi = 0, Od = e) : qi = 0, Hi(0);
    }
  }
  function xv(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, ji(n)));
  }
  function To() {
    return vv(), yv(), bv(), Sv();
  }
  function Sv() {
    if (rn !== 5) return !1;
    var e = sr, n = Dd;
    Dd = 0;
    var r = Z($a), l = k.T, d = q.p;
    try {
      q.p = 32 > r ? 32 : r, k.T = null, r = zd, zd = null;
      var h = sr, x = $a;
      if (rn = 0, zs = sr = null, $a = 0, (gt & 6) !== 0) throw Error(i(331));
      var E = gt;
      if (gt |= 4, nv(h.current), Wg(
        h,
        h.current,
        x,
        r
      ), gt = E, Hi(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot(pn, h);
        } catch {
        }
      return !0;
    } finally {
      q.p = d, k.T = l, xv(e, n);
    }
  }
  function wv(e, n, r) {
    n = Gn(r, n), n = hd(e.stateNode, n, 2), e = Ja(e, n, 2), e !== null && (_e(e, 2), ba(e));
  }
  function bt(e, n, r) {
    if (e.tag === 3)
      wv(e, e, r);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          wv(
            n,
            e,
            r
          );
          break;
        } else if (n.tag === 1) {
          var l = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (rr === null || !rr.has(l))) {
            e = Gn(r, e), r = jg(2), l = Ja(n, r, 2), l !== null && (Eg(
              r,
              l,
              n,
              e
            ), _e(l, 2), ba(l));
            break;
          }
        }
        n = n.return;
      }
  }
  function Ud(e, n, r) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Wj();
      var d = /* @__PURE__ */ new Set();
      l.set(n, d);
    } else
      d = l.get(n), d === void 0 && (d = /* @__PURE__ */ new Set(), l.set(n, d));
    d.has(r) || (Md = !0, d.add(r), e = rE.bind(null, e, n, r), n.then(e, e));
  }
  function rE(e, n, r) {
    var l = e.pingCache;
    l !== null && l.delete(n), e.pingedLanes |= e.suspendedLanes & r, e.warmLanes &= ~r, _t === e && (ct & r) === r && (Ft === 4 || Ft === 3 && (ct & 62914560) === ct && 300 > vt() - So ? (gt & 2) === 0 && Os(e, 0) : Ad |= r, Ds === ct && (Ds = 0)), ba(e);
  }
  function jv(e, n) {
    n === 0 && (n = pe()), e = Or(e, n), e !== null && (_e(e, n), ba(e));
  }
  function sE(e) {
    var n = e.memoizedState, r = 0;
    n !== null && (r = n.retryLane), jv(e, r);
  }
  function iE(e, n) {
    var r = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, d = e.memoizedState;
        d !== null && (r = d.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    l !== null && l.delete(n), jv(e, r);
  }
  function lE(e, n) {
    return dt(e, n);
  }
  var Ro = null, $s = null, Bd = !1, _o = !1, Id = !1, lr = 0;
  function ba(e) {
    e !== $s && e.next === null && ($s === null ? Ro = $s = e : $s = $s.next = e), _o = !0, Bd || (Bd = !0, cE());
  }
  function Hi(e, n) {
    if (!Id && _o) {
      Id = !0;
      do
        for (var r = !1, l = Ro; l !== null; ) {
          if (e !== 0) {
            var d = l.pendingLanes;
            if (d === 0) var h = 0;
            else {
              var x = l.suspendedLanes, E = l.pingedLanes;
              h = (1 << 31 - It(42 | e) + 1) - 1, h &= d & ~(x & ~E), h = h & 201326741 ? h & 201326741 | 1 : h ? h | 2 : 0;
            }
            h !== 0 && (r = !0, Tv(l, h));
          } else
            h = ct, h = ge(
              l,
              l === _t ? h : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (h & 3) === 0 || Ye(l, h) || (r = !0, Tv(l, h));
          l = l.next;
        }
      while (r);
      Id = !1;
    }
  }
  function oE() {
    Ev();
  }
  function Ev() {
    _o = Bd = !1;
    var e = 0;
    lr !== 0 && bE() && (e = lr);
    for (var n = vt(), r = null, l = Ro; l !== null; ) {
      var d = l.next, h = Nv(l, n);
      h === 0 ? (l.next = null, r === null ? Ro = d : r.next = d, d === null && ($s = r)) : (r = l, (e !== 0 || (h & 3) !== 0) && (_o = !0)), l = d;
    }
    rn !== 0 && rn !== 5 || Hi(e), lr !== 0 && (lr = 0);
  }
  function Nv(e, n) {
    for (var r = e.suspendedLanes, l = e.pingedLanes, d = e.expirationTimes, h = e.pendingLanes & -62914561; 0 < h; ) {
      var x = 31 - It(h), E = 1 << x, L = d[x];
      L === -1 ? ((E & r) === 0 || (E & l) !== 0) && (d[x] = F(E, n)) : L <= n && (e.expiredLanes |= E), h &= ~E;
    }
    if (n = _t, r = ct, r = ge(
      e,
      e === n ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, r === 0 || e === n && (yt === 2 || yt === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && At(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((r & 3) === 0 || Ye(e, r)) {
      if (n = r & -r, n === e.callbackPriority) return n;
      switch (l !== null && At(l), Z(r)) {
        case 2:
        case 8:
          r = Fe;
          break;
        case 32:
          r = rt;
          break;
        case 268435456:
          r = Tt;
          break;
        default:
          r = rt;
      }
      return l = Cv.bind(null, e), r = dt(r, l), e.callbackPriority = n, e.callbackNode = r, n;
    }
    return l !== null && l !== null && At(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Cv(e, n) {
    if (rn !== 0 && rn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var r = e.callbackNode;
    if (To() && e.callbackNode !== r)
      return null;
    var l = ct;
    return l = ge(
      e,
      e === _t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (lv(e, l, n), Nv(e, vt()), e.callbackNode != null && e.callbackNode === r ? Cv.bind(null, e) : null);
  }
  function Tv(e, n) {
    if (To()) return null;
    lv(e, n, !0);
  }
  function cE() {
    SE(function() {
      (gt & 6) !== 0 ? dt(
        Le,
        oE
      ) : Ev();
    });
  }
  function Vd() {
    if (lr === 0) {
      var e = ws;
      e === 0 && (e = wn, wn <<= 1, (wn & 261888) === 0 && (wn = 256)), lr = e;
    }
    return lr;
  }
  function Rv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ll("" + e);
  }
  function _v(e, n) {
    var r = n.ownerDocument.createElement("input");
    return r.name = n.name, r.value = n.value, e.id && r.setAttribute("form", e.id), n.parentNode.insertBefore(r, n), e = new FormData(e), r.parentNode.removeChild(r), e;
  }
  function uE(e, n, r, l, d) {
    if (n === "submit" && r && r.stateNode === d) {
      var h = Rv(
        (d[Ee] || null).action
      ), x = l.submitter;
      x && (n = (n = x[Ee] || null) ? Rv(n.formAction) : x.getAttribute("formAction"), n !== null && (h = n, x = null));
      var E = new Il(
        "action",
        "action",
        null,
        l,
        d
      );
      e.push({
        event: E,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (lr !== 0) {
                  var L = x ? _v(d, x) : new FormData(d);
                  ld(
                    r,
                    {
                      pending: !0,
                      data: L,
                      method: d.method,
                      action: h
                    },
                    null,
                    L
                  );
                }
              } else
                typeof h == "function" && (E.preventDefault(), L = x ? _v(d, x) : new FormData(d), ld(
                  r,
                  {
                    pending: !0,
                    data: L,
                    method: d.method,
                    action: h
                  },
                  h,
                  L
                ));
            },
            currentTarget: d
          }
        ]
      });
    }
  }
  for (var qd = 0; qd < Eu.length; qd++) {
    var Hd = Eu[qd], dE = Hd.toLowerCase(), fE = Hd[0].toUpperCase() + Hd.slice(1);
    la(
      dE,
      "on" + fE
    );
  }
  la(ip, "onAnimationEnd"), la(lp, "onAnimationIteration"), la(op, "onAnimationStart"), la("dblclick", "onDoubleClick"), la("focusin", "onFocus"), la("focusout", "onBlur"), la(Rj, "onTransitionRun"), la(_j, "onTransitionStart"), la(Mj, "onTransitionCancel"), la(cp, "onTransitionEnd"), ma("onMouseEnter", ["mouseout", "mouseover"]), ma("onMouseLeave", ["mouseout", "mouseover"]), ma("onPointerEnter", ["pointerout", "pointerover"]), ma("onPointerLeave", ["pointerout", "pointerover"]), ln(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ln(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ln("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ln(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ln(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ln(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Fi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), hE = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fi)
  );
  function Mv(e, n) {
    n = (n & 4) !== 0;
    for (var r = 0; r < e.length; r++) {
      var l = e[r], d = l.event;
      l = l.listeners;
      e: {
        var h = void 0;
        if (n)
          for (var x = l.length - 1; 0 <= x; x--) {
            var E = l[x], L = E.instance, se = E.currentTarget;
            if (E = E.listener, L !== h && d.isPropagationStopped())
              break e;
            h = E, d.currentTarget = se;
            try {
              h(d);
            } catch (de) {
              Hl(de);
            }
            d.currentTarget = null, h = L;
          }
        else
          for (x = 0; x < l.length; x++) {
            if (E = l[x], L = E.instance, se = E.currentTarget, E = E.listener, L !== h && d.isPropagationStopped())
              break e;
            h = E, d.currentTarget = se;
            try {
              h(d);
            } catch (de) {
              Hl(de);
            }
            d.currentTarget = null, h = L;
          }
      }
    }
  }
  function lt(e, n) {
    var r = n[Te];
    r === void 0 && (r = n[Te] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    r.has(l) || (Av(n, e, 2, !1), r.add(l));
  }
  function Fd(e, n, r) {
    var l = 0;
    n && (l |= 4), Av(
      r,
      e,
      l,
      n
    );
  }
  var Mo = "_reactListening" + Math.random().toString(36).slice(2);
  function Pd(e) {
    if (!e[Mo]) {
      e[Mo] = !0, Fa.forEach(function(r) {
        r !== "selectionchange" && (hE.has(r) || Fd(r, !1, e), Fd(r, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[Mo] || (n[Mo] = !0, Fd("selectionchange", !1, n));
    }
  }
  function Av(e, n, r, l) {
    switch (iy(n)) {
      case 2:
        var d = VE;
        break;
      case 8:
        d = qE;
        break;
      default:
        d = lf;
    }
    r = d.bind(
      null,
      n,
      r,
      e
    ), d = void 0, !du || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (d = !0), l ? d !== void 0 ? e.addEventListener(n, r, {
      capture: !0,
      passive: d
    }) : e.addEventListener(n, r, !0) : d !== void 0 ? e.addEventListener(n, r, {
      passive: d
    }) : e.addEventListener(n, r, !1);
  }
  function Yd(e, n, r, l, d) {
    var h = l;
    if ((n & 1) === 0 && (n & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var x = l.tag;
        if (x === 3 || x === 4) {
          var E = l.stateNode.containerInfo;
          if (E === d) break;
          if (x === 4)
            for (x = l.return; x !== null; ) {
              var L = x.tag;
              if ((L === 3 || L === 4) && x.stateNode.containerInfo === d)
                return;
              x = x.return;
            }
          for (; E !== null; ) {
            if (x = jt(E), x === null) return;
            if (L = x.tag, L === 5 || L === 6 || L === 26 || L === 27) {
              l = h = x;
              continue e;
            }
            E = E.parentNode;
          }
        }
        l = l.return;
      }
    Lm(function() {
      var se = h, de = cu(r), he = [];
      e: {
        var le = up.get(e);
        if (le !== void 0) {
          var oe = Il, ke = e;
          switch (e) {
            case "keypress":
              if (Ul(r) === 0) break e;
            case "keydown":
            case "keyup":
              oe = ij;
              break;
            case "focusin":
              ke = "focus", oe = pu;
              break;
            case "focusout":
              ke = "blur", oe = pu;
              break;
            case "beforeblur":
            case "afterblur":
              oe = pu;
              break;
            case "click":
              if (r.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              oe = Bm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              oe = Kw;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              oe = cj;
              break;
            case ip:
            case lp:
            case op:
              oe = Zw;
              break;
            case cp:
              oe = dj;
              break;
            case "scroll":
            case "scrollend":
              oe = Yw;
              break;
            case "wheel":
              oe = hj;
              break;
            case "copy":
            case "cut":
            case "paste":
              oe = Ww;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              oe = Vm;
              break;
            case "toggle":
            case "beforetoggle":
              oe = pj;
          }
          var He = (n & 4) !== 0, Ct = !He && (e === "scroll" || e === "scrollend"), K = He ? le !== null ? le + "Capture" : null : le;
          He = [];
          for (var V = se, re; V !== null; ) {
            var fe = V;
            if (re = fe.stateNode, fe = fe.tag, fe !== 5 && fe !== 26 && fe !== 27 || re === null || K === null || (fe = fi(V, K), fe != null && He.push(
              Pi(V, fe, re)
            )), Ct) break;
            V = V.return;
          }
          0 < He.length && (le = new oe(
            le,
            ke,
            null,
            r,
            de
          ), he.push({ event: le, listeners: He }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (le = e === "mouseover" || e === "pointerover", oe = e === "mouseout" || e === "pointerout", le && r !== ou && (ke = r.relatedTarget || r.fromElement) && (jt(ke) || ke[ze]))
            break e;
          if ((oe || le) && (le = de.window === de ? de : (le = de.ownerDocument) ? le.defaultView || le.parentWindow : window, oe ? (ke = r.relatedTarget || r.toElement, oe = se, ke = ke ? jt(ke) : null, ke !== null && (Ct = u(ke), He = ke.tag, ke !== Ct || He !== 5 && He !== 27 && He !== 6) && (ke = null)) : (oe = null, ke = se), oe !== ke)) {
            if (He = Bm, fe = "onMouseLeave", K = "onMouseEnter", V = "mouse", (e === "pointerout" || e === "pointerover") && (He = Vm, fe = "onPointerLeave", K = "onPointerEnter", V = "pointer"), Ct = oe == null ? le : st(oe), re = ke == null ? le : st(ke), le = new He(
              fe,
              V + "leave",
              oe,
              r,
              de
            ), le.target = Ct, le.relatedTarget = re, fe = null, jt(de) === se && (He = new He(
              K,
              V + "enter",
              ke,
              r,
              de
            ), He.target = re, He.relatedTarget = Ct, fe = He), Ct = fe, oe && ke)
              t: {
                for (He = mE, K = oe, V = ke, re = 0, fe = K; fe; fe = He(fe))
                  re++;
                fe = 0;
                for (var Ie = V; Ie; Ie = He(Ie))
                  fe++;
                for (; 0 < re - fe; )
                  K = He(K), re--;
                for (; 0 < fe - re; )
                  V = He(V), fe--;
                for (; re--; ) {
                  if (K === V || V !== null && K === V.alternate) {
                    He = K;
                    break t;
                  }
                  K = He(K), V = He(V);
                }
                He = null;
              }
            else He = null;
            oe !== null && kv(
              he,
              le,
              oe,
              He,
              !1
            ), ke !== null && Ct !== null && kv(
              he,
              Ct,
              ke,
              He,
              !0
            );
          }
        }
        e: {
          if (le = se ? st(se) : window, oe = le.nodeName && le.nodeName.toLowerCase(), oe === "select" || oe === "input" && le.type === "file")
            var mt = Xm;
          else if (Gm(le))
            if (Qm)
              mt = Nj;
            else {
              mt = jj;
              var Oe = wj;
            }
          else
            oe = le.nodeName, !oe || oe.toLowerCase() !== "input" || le.type !== "checkbox" && le.type !== "radio" ? se && lu(se.elementType) && (mt = Xm) : mt = Ej;
          if (mt && (mt = mt(e, se))) {
            Km(
              he,
              mt,
              r,
              de
            );
            break e;
          }
          Oe && Oe(e, le, se), e === "focusout" && se && le.type === "number" && se.memoizedProps.value != null && iu(le, "number", le.value);
        }
        switch (Oe = se ? st(se) : window, e) {
          case "focusin":
            (Gm(Oe) || Oe.contentEditable === "true") && (ms = Oe, Su = se, xi = null);
            break;
          case "focusout":
            xi = Su = ms = null;
            break;
          case "mousedown":
            wu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            wu = !1, rp(he, r, de);
            break;
          case "selectionchange":
            if (Tj) break;
          case "keydown":
          case "keyup":
            rp(he, r, de);
        }
        var Je;
        if (vu)
          e: {
            switch (e) {
              case "compositionstart":
                var ut = "onCompositionStart";
                break e;
              case "compositionend":
                ut = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ut = "onCompositionUpdate";
                break e;
            }
            ut = void 0;
          }
        else
          hs ? Pm(e, r) && (ut = "onCompositionEnd") : e === "keydown" && r.keyCode === 229 && (ut = "onCompositionStart");
        ut && (qm && r.locale !== "ko" && (hs || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && hs && (Je = $m()) : (Pa = de, fu = "value" in Pa ? Pa.value : Pa.textContent, hs = !0)), Oe = Ao(se, ut), 0 < Oe.length && (ut = new Im(
          ut,
          e,
          null,
          r,
          de
        ), he.push({ event: ut, listeners: Oe }), Je ? ut.data = Je : (Je = Ym(r), Je !== null && (ut.data = Je)))), (Je = vj ? yj(e, r) : bj(e, r)) && (ut = Ao(se, "onBeforeInput"), 0 < ut.length && (Oe = new Im(
          "onBeforeInput",
          "beforeinput",
          null,
          r,
          de
        ), he.push({
          event: Oe,
          listeners: ut
        }), Oe.data = Je)), uE(
          he,
          e,
          se,
          r,
          de
        );
      }
      Mv(he, n);
    });
  }
  function Pi(e, n, r) {
    return {
      instance: e,
      listener: n,
      currentTarget: r
    };
  }
  function Ao(e, n) {
    for (var r = n + "Capture", l = []; e !== null; ) {
      var d = e, h = d.stateNode;
      if (d = d.tag, d !== 5 && d !== 26 && d !== 27 || h === null || (d = fi(e, r), d != null && l.unshift(
        Pi(e, d, h)
      ), d = fi(e, n), d != null && l.push(
        Pi(e, d, h)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function mE(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function kv(e, n, r, l, d) {
    for (var h = n._reactName, x = []; r !== null && r !== l; ) {
      var E = r, L = E.alternate, se = E.stateNode;
      if (E = E.tag, L !== null && L === l) break;
      E !== 5 && E !== 26 && E !== 27 || se === null || (L = se, d ? (se = fi(r, h), se != null && x.unshift(
        Pi(r, se, L)
      )) : d || (se = fi(r, h), se != null && x.push(
        Pi(r, se, L)
      ))), r = r.return;
    }
    x.length !== 0 && e.push({ event: n, listeners: x });
  }
  var pE = /\r\n?/g, gE = /\u0000|\uFFFD/g;
  function Dv(e) {
    return (typeof e == "string" ? e : "" + e).replace(pE, `
`).replace(gE, "");
  }
  function zv(e, n) {
    return n = Dv(n), Dv(e) === n;
  }
  function Nt(e, n, r, l, d, h) {
    switch (r) {
      case "children":
        typeof l == "string" ? n === "body" || n === "textarea" && l === "" || us(e, l) : (typeof l == "number" || typeof l == "bigint") && n !== "body" && us(e, "" + l);
        break;
      case "className":
        Yt(e, "class", l);
        break;
      case "tabIndex":
        Yt(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Yt(e, r, l);
        break;
      case "style":
        zm(e, l, h);
        break;
      case "data":
        if (n !== "object") {
          Yt(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (n !== "a" || r !== "href")) {
          e.removeAttribute(r);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(r);
          break;
        }
        l = Ll("" + l), e.setAttribute(r, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            r,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof h == "function" && (r === "formAction" ? (n !== "input" && Nt(e, n, "name", d.name, d, null), Nt(
            e,
            n,
            "formEncType",
            d.formEncType,
            d,
            null
          ), Nt(
            e,
            n,
            "formMethod",
            d.formMethod,
            d,
            null
          ), Nt(
            e,
            n,
            "formTarget",
            d.formTarget,
            d,
            null
          )) : (Nt(e, n, "encType", d.encType, d, null), Nt(e, n, "method", d.method, d, null), Nt(e, n, "target", d.target, d, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(r);
          break;
        }
        l = Ll("" + l), e.setAttribute(r, l);
        break;
      case "onClick":
        l != null && (e.onclick = wa);
        break;
      case "onScroll":
        l != null && lt("scroll", e);
        break;
      case "onScrollEnd":
        l != null && lt("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(i(61));
          if (r = l.__html, r != null) {
            if (d.children != null) throw Error(i(60));
            e.innerHTML = r;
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
        r = Ll("" + l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          r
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
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(r, "" + l) : e.removeAttribute(r);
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(r, "") : e.removeAttribute(r);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(r, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(r, l) : e.removeAttribute(r);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(r, l) : e.removeAttribute(r);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(r) : e.setAttribute(r, l);
        break;
      case "popover":
        lt("beforetoggle", e), lt("toggle", e), tt(e, "popover", l);
        break;
      case "xlinkActuate":
        gn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        gn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        gn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        gn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        gn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        gn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        gn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        gn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        gn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        tt(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (r = Fw.get(r) || r, tt(e, r, l));
    }
  }
  function Gd(e, n, r, l, d, h) {
    switch (r) {
      case "style":
        zm(e, l, h);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(i(61));
          if (r = l.__html, r != null) {
            if (d.children != null) throw Error(i(60));
            e.innerHTML = r;
          }
        }
        break;
      case "children":
        typeof l == "string" ? us(e, l) : (typeof l == "number" || typeof l == "bigint") && us(e, "" + l);
        break;
      case "onScroll":
        l != null && lt("scroll", e);
        break;
      case "onScrollEnd":
        l != null && lt("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = wa);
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
        if (!ia.hasOwnProperty(r))
          e: {
            if (r[0] === "o" && r[1] === "n" && (d = r.endsWith("Capture"), n = r.slice(2, d ? r.length - 7 : void 0), h = e[Ee] || null, h = h != null ? h[r] : null, typeof h == "function" && e.removeEventListener(n, h, d), typeof l == "function")) {
              typeof h != "function" && h !== null && (r in e ? e[r] = null : e.hasAttribute(r) && e.removeAttribute(r)), e.addEventListener(n, l, d);
              break e;
            }
            r in e ? e[r] = l : l === !0 ? e.setAttribute(r, "") : tt(e, r, l);
          }
    }
  }
  function hn(e, n, r) {
    switch (n) {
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
        lt("error", e), lt("load", e);
        var l = !1, d = !1, h;
        for (h in r)
          if (r.hasOwnProperty(h)) {
            var x = r[h];
            if (x != null)
              switch (h) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  d = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(i(137, n));
                default:
                  Nt(e, n, h, x, r, null);
              }
          }
        d && Nt(e, n, "srcSet", r.srcSet, r, null), l && Nt(e, n, "src", r.src, r, null);
        return;
      case "input":
        lt("invalid", e);
        var E = h = x = d = null, L = null, se = null;
        for (l in r)
          if (r.hasOwnProperty(l)) {
            var de = r[l];
            if (de != null)
              switch (l) {
                case "name":
                  d = de;
                  break;
                case "type":
                  x = de;
                  break;
                case "checked":
                  L = de;
                  break;
                case "defaultChecked":
                  se = de;
                  break;
                case "value":
                  h = de;
                  break;
                case "defaultValue":
                  E = de;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (de != null)
                    throw Error(i(137, n));
                  break;
                default:
                  Nt(e, n, l, de, r, null);
              }
          }
        Mm(
          e,
          h,
          E,
          L,
          se,
          x,
          d,
          !1
        );
        return;
      case "select":
        lt("invalid", e), l = x = h = null;
        for (d in r)
          if (r.hasOwnProperty(d) && (E = r[d], E != null))
            switch (d) {
              case "value":
                h = E;
                break;
              case "defaultValue":
                x = E;
                break;
              case "multiple":
                l = E;
              default:
                Nt(e, n, d, E, r, null);
            }
        n = h, r = x, e.multiple = !!l, n != null ? cs(e, !!l, n, !1) : r != null && cs(e, !!l, r, !0);
        return;
      case "textarea":
        lt("invalid", e), h = d = l = null;
        for (x in r)
          if (r.hasOwnProperty(x) && (E = r[x], E != null))
            switch (x) {
              case "value":
                l = E;
                break;
              case "defaultValue":
                d = E;
                break;
              case "children":
                h = E;
                break;
              case "dangerouslySetInnerHTML":
                if (E != null) throw Error(i(91));
                break;
              default:
                Nt(e, n, x, E, r, null);
            }
        km(e, l, d, h);
        return;
      case "option":
        for (L in r)
          if (r.hasOwnProperty(L) && (l = r[L], l != null))
            switch (L) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Nt(e, n, L, l, r, null);
            }
        return;
      case "dialog":
        lt("beforetoggle", e), lt("toggle", e), lt("cancel", e), lt("close", e);
        break;
      case "iframe":
      case "object":
        lt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Fi.length; l++)
          lt(Fi[l], e);
        break;
      case "image":
        lt("error", e), lt("load", e);
        break;
      case "details":
        lt("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        lt("error", e), lt("load", e);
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
        for (se in r)
          if (r.hasOwnProperty(se) && (l = r[se], l != null))
            switch (se) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, n));
              default:
                Nt(e, n, se, l, r, null);
            }
        return;
      default:
        if (lu(n)) {
          for (de in r)
            r.hasOwnProperty(de) && (l = r[de], l !== void 0 && Gd(
              e,
              n,
              de,
              l,
              r,
              void 0
            ));
          return;
        }
    }
    for (E in r)
      r.hasOwnProperty(E) && (l = r[E], l != null && Nt(e, n, E, l, r, null));
  }
  function vE(e, n, r, l) {
    switch (n) {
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
        var d = null, h = null, x = null, E = null, L = null, se = null, de = null;
        for (oe in r) {
          var he = r[oe];
          if (r.hasOwnProperty(oe) && he != null)
            switch (oe) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                L = he;
              default:
                l.hasOwnProperty(oe) || Nt(e, n, oe, null, l, he);
            }
        }
        for (var le in l) {
          var oe = l[le];
          if (he = r[le], l.hasOwnProperty(le) && (oe != null || he != null))
            switch (le) {
              case "type":
                h = oe;
                break;
              case "name":
                d = oe;
                break;
              case "checked":
                se = oe;
                break;
              case "defaultChecked":
                de = oe;
                break;
              case "value":
                x = oe;
                break;
              case "defaultValue":
                E = oe;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (oe != null)
                  throw Error(i(137, n));
                break;
              default:
                oe !== he && Nt(
                  e,
                  n,
                  le,
                  oe,
                  l,
                  he
                );
            }
        }
        su(
          e,
          x,
          E,
          L,
          se,
          de,
          h,
          d
        );
        return;
      case "select":
        oe = x = E = le = null;
        for (h in r)
          if (L = r[h], r.hasOwnProperty(h) && L != null)
            switch (h) {
              case "value":
                break;
              case "multiple":
                oe = L;
              default:
                l.hasOwnProperty(h) || Nt(
                  e,
                  n,
                  h,
                  null,
                  l,
                  L
                );
            }
        for (d in l)
          if (h = l[d], L = r[d], l.hasOwnProperty(d) && (h != null || L != null))
            switch (d) {
              case "value":
                le = h;
                break;
              case "defaultValue":
                E = h;
                break;
              case "multiple":
                x = h;
              default:
                h !== L && Nt(
                  e,
                  n,
                  d,
                  h,
                  l,
                  L
                );
            }
        n = E, r = x, l = oe, le != null ? cs(e, !!r, le, !1) : !!l != !!r && (n != null ? cs(e, !!r, n, !0) : cs(e, !!r, r ? [] : "", !1));
        return;
      case "textarea":
        oe = le = null;
        for (E in r)
          if (d = r[E], r.hasOwnProperty(E) && d != null && !l.hasOwnProperty(E))
            switch (E) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(e, n, E, null, l, d);
            }
        for (x in l)
          if (d = l[x], h = r[x], l.hasOwnProperty(x) && (d != null || h != null))
            switch (x) {
              case "value":
                le = d;
                break;
              case "defaultValue":
                oe = d;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(i(91));
                break;
              default:
                d !== h && Nt(e, n, x, d, l, h);
            }
        Am(e, le, oe);
        return;
      case "option":
        for (var ke in r)
          if (le = r[ke], r.hasOwnProperty(ke) && le != null && !l.hasOwnProperty(ke))
            switch (ke) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Nt(
                  e,
                  n,
                  ke,
                  null,
                  l,
                  le
                );
            }
        for (L in l)
          if (le = l[L], oe = r[L], l.hasOwnProperty(L) && le !== oe && (le != null || oe != null))
            switch (L) {
              case "selected":
                e.selected = le && typeof le != "function" && typeof le != "symbol";
                break;
              default:
                Nt(
                  e,
                  n,
                  L,
                  le,
                  l,
                  oe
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
        for (var He in r)
          le = r[He], r.hasOwnProperty(He) && le != null && !l.hasOwnProperty(He) && Nt(e, n, He, null, l, le);
        for (se in l)
          if (le = l[se], oe = r[se], l.hasOwnProperty(se) && le !== oe && (le != null || oe != null))
            switch (se) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (le != null)
                  throw Error(i(137, n));
                break;
              default:
                Nt(
                  e,
                  n,
                  se,
                  le,
                  l,
                  oe
                );
            }
        return;
      default:
        if (lu(n)) {
          for (var Ct in r)
            le = r[Ct], r.hasOwnProperty(Ct) && le !== void 0 && !l.hasOwnProperty(Ct) && Gd(
              e,
              n,
              Ct,
              void 0,
              l,
              le
            );
          for (de in l)
            le = l[de], oe = r[de], !l.hasOwnProperty(de) || le === oe || le === void 0 && oe === void 0 || Gd(
              e,
              n,
              de,
              le,
              l,
              oe
            );
          return;
        }
    }
    for (var K in r)
      le = r[K], r.hasOwnProperty(K) && le != null && !l.hasOwnProperty(K) && Nt(e, n, K, null, l, le);
    for (he in l)
      le = l[he], oe = r[he], !l.hasOwnProperty(he) || le === oe || le == null && oe == null || Nt(e, n, he, le, l, oe);
  }
  function Ov(e) {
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
  function yE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, r = performance.getEntriesByType("resource"), l = 0; l < r.length; l++) {
        var d = r[l], h = d.transferSize, x = d.initiatorType, E = d.duration;
        if (h && E && Ov(x)) {
          for (x = 0, E = d.responseEnd, l += 1; l < r.length; l++) {
            var L = r[l], se = L.startTime;
            if (se > E) break;
            var de = L.transferSize, he = L.initiatorType;
            de && Ov(he) && (L = L.responseEnd, x += de * (L < E ? 1 : (E - se) / (L - se)));
          }
          if (--l, n += 8 * (h + x) / (d.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Kd = null, Xd = null;
  function ko(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Lv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function $v(e, n) {
    if (e === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && n === "foreignObject" ? 0 : e;
  }
  function Qd(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Zd = null;
  function bE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Zd ? !1 : (Zd = e, !0) : (Zd = null, !1);
  }
  var Uv = typeof setTimeout == "function" ? setTimeout : void 0, xE = typeof clearTimeout == "function" ? clearTimeout : void 0, Bv = typeof Promise == "function" ? Promise : void 0, SE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bv < "u" ? function(e) {
    return Bv.resolve(null).then(e).catch(wE);
  } : Uv;
  function wE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function or(e) {
    return e === "head";
  }
  function Iv(e, n) {
    var r = n, l = 0;
    do {
      var d = r.nextSibling;
      if (e.removeChild(r), d && d.nodeType === 8)
        if (r = d.data, r === "/$" || r === "/&") {
          if (l === 0) {
            e.removeChild(d), Vs(n);
            return;
          }
          l--;
        } else if (r === "$" || r === "$?" || r === "$~" || r === "$!" || r === "&")
          l++;
        else if (r === "html")
          Yi(e.ownerDocument.documentElement);
        else if (r === "head") {
          r = e.ownerDocument.head, Yi(r);
          for (var h = r.firstChild; h; ) {
            var x = h.nextSibling, E = h.nodeName;
            h[et] || E === "SCRIPT" || E === "STYLE" || E === "LINK" && h.rel.toLowerCase() === "stylesheet" || r.removeChild(h), h = x;
          }
        } else
          r === "body" && Yi(e.ownerDocument.body);
      r = d;
    } while (r);
    Vs(n);
  }
  function Vv(e, n) {
    var r = e;
    e = 0;
    do {
      var l = r.nextSibling;
      if (r.nodeType === 1 ? n ? (r._stashedDisplay = r.style.display, r.style.display = "none") : (r.style.display = r._stashedDisplay || "", r.getAttribute("style") === "" && r.removeAttribute("style")) : r.nodeType === 3 && (n ? (r._stashedText = r.nodeValue, r.nodeValue = "") : r.nodeValue = r._stashedText || ""), l && l.nodeType === 8)
        if (r = l.data, r === "/$") {
          if (e === 0) break;
          e--;
        } else
          r !== "$" && r !== "$?" && r !== "$~" && r !== "$!" || e++;
      r = l;
    } while (r);
  }
  function Jd(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var r = n;
      switch (n = n.nextSibling, r.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Jd(r), Rt(r);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (r.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(r);
    }
  }
  function jE(e, n, r, l) {
    for (; e.nodeType === 1; ) {
      var d = r;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[et])
          switch (n) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (h = e.getAttribute("rel"), h === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (h !== d.rel || e.getAttribute("href") !== (d.href == null || d.href === "" ? null : d.href) || e.getAttribute("crossorigin") !== (d.crossOrigin == null ? null : d.crossOrigin) || e.getAttribute("title") !== (d.title == null ? null : d.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (h = e.getAttribute("src"), (h !== (d.src == null ? null : d.src) || e.getAttribute("type") !== (d.type == null ? null : d.type) || e.getAttribute("crossorigin") !== (d.crossOrigin == null ? null : d.crossOrigin)) && h && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (n === "input" && e.type === "hidden") {
        var h = d.name == null ? null : "" + d.name;
        if (d.type === "hidden" && e.getAttribute("name") === h)
          return e;
      } else return e;
      if (e = Jn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function EE(e, n, r) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !r || (e = Jn(e.nextSibling), e === null)) return null;
    return e;
  }
  function qv(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Jn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Wd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function ef(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function NE(e, n) {
    var r = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = n;
    else if (e.data !== "$?" || r.readyState !== "loading")
      n();
    else {
      var l = function() {
        n(), r.removeEventListener("DOMContentLoaded", l);
      };
      r.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function Jn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = e.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F")
          break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return e;
  }
  var tf = null;
  function Hv(e) {
    e = e.nextSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var r = e.data;
        if (r === "/$" || r === "/&") {
          if (n === 0)
            return Jn(e.nextSibling);
          n--;
        } else
          r !== "$" && r !== "$!" && r !== "$?" && r !== "$~" && r !== "&" || n++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Fv(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var r = e.data;
        if (r === "$" || r === "$!" || r === "$?" || r === "$~" || r === "&") {
          if (n === 0) return e;
          n--;
        } else r !== "/$" && r !== "/&" || n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Pv(e, n, r) {
    switch (n = ko(r), e) {
      case "html":
        if (e = n.documentElement, !e) throw Error(i(452));
        return e;
      case "head":
        if (e = n.head, !e) throw Error(i(453));
        return e;
      case "body":
        if (e = n.body, !e) throw Error(i(454));
        return e;
      default:
        throw Error(i(451));
    }
  }
  function Yi(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Rt(e);
  }
  var Wn = /* @__PURE__ */ new Map(), Yv = /* @__PURE__ */ new Set();
  function Do(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ua = q.d;
  q.d = {
    f: CE,
    r: TE,
    D: RE,
    C: _E,
    L: ME,
    m: AE,
    X: DE,
    S: kE,
    M: zE
  };
  function CE() {
    var e = Ua.f(), n = Eo();
    return e || n;
  }
  function TE(e) {
    var n = Ut(e);
    n !== null && n.tag === 5 && n.type === "form" ? cg(n) : Ua.r(e);
  }
  var Us = typeof document > "u" ? null : document;
  function Gv(e, n, r) {
    var l = Us;
    if (l && typeof n == "string" && n) {
      var d = Pn(n);
      d = 'link[rel="' + e + '"][href="' + d + '"]', typeof r == "string" && (d += '[crossorigin="' + r + '"]'), Yv.has(d) || (Yv.add(d), e = { rel: e, crossOrigin: r, href: n }, l.querySelector(d) === null && (n = l.createElement("link"), hn(n, "link", e), kt(n), l.head.appendChild(n)));
    }
  }
  function RE(e) {
    Ua.D(e), Gv("dns-prefetch", e, null);
  }
  function _E(e, n) {
    Ua.C(e, n), Gv("preconnect", e, n);
  }
  function ME(e, n, r) {
    Ua.L(e, n, r);
    var l = Us;
    if (l && e && n) {
      var d = 'link[rel="preload"][as="' + Pn(n) + '"]';
      n === "image" && r && r.imageSrcSet ? (d += '[imagesrcset="' + Pn(
        r.imageSrcSet
      ) + '"]', typeof r.imageSizes == "string" && (d += '[imagesizes="' + Pn(
        r.imageSizes
      ) + '"]')) : d += '[href="' + Pn(e) + '"]';
      var h = d;
      switch (n) {
        case "style":
          h = Bs(e);
          break;
        case "script":
          h = Is(e);
      }
      Wn.has(h) || (e = v(
        {
          rel: "preload",
          href: n === "image" && r && r.imageSrcSet ? void 0 : e,
          as: n
        },
        r
      ), Wn.set(h, e), l.querySelector(d) !== null || n === "style" && l.querySelector(Gi(h)) || n === "script" && l.querySelector(Ki(h)) || (n = l.createElement("link"), hn(n, "link", e), kt(n), l.head.appendChild(n)));
    }
  }
  function AE(e, n) {
    Ua.m(e, n);
    var r = Us;
    if (r && e) {
      var l = n && typeof n.as == "string" ? n.as : "script", d = 'link[rel="modulepreload"][as="' + Pn(l) + '"][href="' + Pn(e) + '"]', h = d;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          h = Is(e);
      }
      if (!Wn.has(h) && (e = v({ rel: "modulepreload", href: e }, n), Wn.set(h, e), r.querySelector(d) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (r.querySelector(Ki(h)))
              return;
        }
        l = r.createElement("link"), hn(l, "link", e), kt(l), r.head.appendChild(l);
      }
    }
  }
  function kE(e, n, r) {
    Ua.S(e, n, r);
    var l = Us;
    if (l && e) {
      var d = Qt(l).hoistableStyles, h = Bs(e);
      n = n || "default";
      var x = d.get(h);
      if (!x) {
        var E = { loading: 0, preload: null };
        if (x = l.querySelector(
          Gi(h)
        ))
          E.loading = 5;
        else {
          e = v(
            { rel: "stylesheet", href: e, "data-precedence": n },
            r
          ), (r = Wn.get(h)) && nf(e, r);
          var L = x = l.createElement("link");
          kt(L), hn(L, "link", e), L._p = new Promise(function(se, de) {
            L.onload = se, L.onerror = de;
          }), L.addEventListener("load", function() {
            E.loading |= 1;
          }), L.addEventListener("error", function() {
            E.loading |= 2;
          }), E.loading |= 4, zo(x, n, l);
        }
        x = {
          type: "stylesheet",
          instance: x,
          count: 1,
          state: E
        }, d.set(h, x);
      }
    }
  }
  function DE(e, n) {
    Ua.X(e, n);
    var r = Us;
    if (r && e) {
      var l = Qt(r).hoistableScripts, d = Is(e), h = l.get(d);
      h || (h = r.querySelector(Ki(d)), h || (e = v({ src: e, async: !0 }, n), (n = Wn.get(d)) && af(e, n), h = r.createElement("script"), kt(h), hn(h, "link", e), r.head.appendChild(h)), h = {
        type: "script",
        instance: h,
        count: 1,
        state: null
      }, l.set(d, h));
    }
  }
  function zE(e, n) {
    Ua.M(e, n);
    var r = Us;
    if (r && e) {
      var l = Qt(r).hoistableScripts, d = Is(e), h = l.get(d);
      h || (h = r.querySelector(Ki(d)), h || (e = v({ src: e, async: !0, type: "module" }, n), (n = Wn.get(d)) && af(e, n), h = r.createElement("script"), kt(h), hn(h, "link", e), r.head.appendChild(h)), h = {
        type: "script",
        instance: h,
        count: 1,
        state: null
      }, l.set(d, h));
    }
  }
  function Kv(e, n, r, l) {
    var d = (d = ae.current) ? Do(d) : null;
    if (!d) throw Error(i(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof r.precedence == "string" && typeof r.href == "string" ? (n = Bs(r.href), r = Qt(
          d
        ).hoistableStyles, l = r.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, r.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (r.rel === "stylesheet" && typeof r.href == "string" && typeof r.precedence == "string") {
          e = Bs(r.href);
          var h = Qt(
            d
          ).hoistableStyles, x = h.get(e);
          if (x || (d = d.ownerDocument || d, x = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, h.set(e, x), (h = d.querySelector(
            Gi(e)
          )) && !h._p && (x.instance = h, x.state.loading = 5), Wn.has(e) || (r = {
            rel: "preload",
            as: "style",
            href: r.href,
            crossOrigin: r.crossOrigin,
            integrity: r.integrity,
            media: r.media,
            hrefLang: r.hrefLang,
            referrerPolicy: r.referrerPolicy
          }, Wn.set(e, r), h || OE(
            d,
            e,
            r,
            x.state
          ))), n && l === null)
            throw Error(i(528, ""));
          return x;
        }
        if (n && l !== null)
          throw Error(i(529, ""));
        return null;
      case "script":
        return n = r.async, r = r.src, typeof r == "string" && n && typeof n != "function" && typeof n != "symbol" ? (n = Is(r), r = Qt(
          d
        ).hoistableScripts, l = r.get(n), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, r.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, e));
    }
  }
  function Bs(e) {
    return 'href="' + Pn(e) + '"';
  }
  function Gi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Xv(e) {
    return v({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function OE(e, n, r, l) {
    e.querySelector('link[rel="preload"][as="style"][' + n + "]") ? l.loading = 1 : (n = e.createElement("link"), l.preload = n, n.addEventListener("load", function() {
      return l.loading |= 1;
    }), n.addEventListener("error", function() {
      return l.loading |= 2;
    }), hn(n, "link", r), kt(n), e.head.appendChild(n));
  }
  function Is(e) {
    return '[src="' + Pn(e) + '"]';
  }
  function Ki(e) {
    return "script[async]" + e;
  }
  function Qv(e, n, r) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Pn(r.href) + '"]'
          );
          if (l)
            return n.instance = l, kt(l), l;
          var d = v({}, r, {
            "data-href": r.href,
            "data-precedence": r.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), kt(l), hn(l, "style", d), zo(l, r.precedence, e), n.instance = l;
        case "stylesheet":
          d = Bs(r.href);
          var h = e.querySelector(
            Gi(d)
          );
          if (h)
            return n.state.loading |= 4, n.instance = h, kt(h), h;
          l = Xv(r), (d = Wn.get(d)) && nf(l, d), h = (e.ownerDocument || e).createElement("link"), kt(h);
          var x = h;
          return x._p = new Promise(function(E, L) {
            x.onload = E, x.onerror = L;
          }), hn(h, "link", l), n.state.loading |= 4, zo(h, r.precedence, e), n.instance = h;
        case "script":
          return h = Is(r.src), (d = e.querySelector(
            Ki(h)
          )) ? (n.instance = d, kt(d), d) : (l = r, (d = Wn.get(h)) && (l = v({}, r), af(l, d)), e = e.ownerDocument || e, d = e.createElement("script"), kt(d), hn(d, "link", l), e.head.appendChild(d), n.instance = d);
        case "void":
          return null;
        default:
          throw Error(i(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (l = n.instance, n.state.loading |= 4, zo(l, r.precedence, e));
    return n.instance;
  }
  function zo(e, n, r) {
    for (var l = r.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), d = l.length ? l[l.length - 1] : null, h = d, x = 0; x < l.length; x++) {
      var E = l[x];
      if (E.dataset.precedence === n) h = E;
      else if (h !== d) break;
    }
    h ? h.parentNode.insertBefore(e, h.nextSibling) : (n = r.nodeType === 9 ? r.head : r, n.insertBefore(e, n.firstChild));
  }
  function nf(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function af(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var Oo = null;
  function Zv(e, n, r) {
    if (Oo === null) {
      var l = /* @__PURE__ */ new Map(), d = Oo = /* @__PURE__ */ new Map();
      d.set(r, l);
    } else
      d = Oo, l = d.get(r), l || (l = /* @__PURE__ */ new Map(), d.set(r, l));
    if (l.has(e)) return l;
    for (l.set(e, null), r = r.getElementsByTagName(e), d = 0; d < r.length; d++) {
      var h = r[d];
      if (!(h[et] || h[xe] || e === "link" && h.getAttribute("rel") === "stylesheet") && h.namespaceURI !== "http://www.w3.org/2000/svg") {
        var x = h.getAttribute(n) || "";
        x = e + x;
        var E = l.get(x);
        E ? E.push(h) : l.set(x, [h]);
      }
    }
    return l;
  }
  function Jv(e, n, r) {
    e = e.ownerDocument || e, e.head.insertBefore(
      r,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function LE(e, n, r) {
    if (r === 1 || n.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        switch (n.rel) {
          case "stylesheet":
            return e = n.disabled, typeof n.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function Wv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function $E(e, n, r, l) {
    if (r.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (r.state.loading & 4) === 0) {
      if (r.instance === null) {
        var d = Bs(l.href), h = n.querySelector(
          Gi(d)
        );
        if (h) {
          n = h._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = Lo.bind(e), n.then(e, e)), r.state.loading |= 4, r.instance = h, kt(h);
          return;
        }
        h = n.ownerDocument || n, l = Xv(l), (d = Wn.get(d)) && nf(l, d), h = h.createElement("link"), kt(h);
        var x = h;
        x._p = new Promise(function(E, L) {
          x.onload = E, x.onerror = L;
        }), hn(h, "link", l), r.instance = h;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(r, n), (n = r.state.preload) && (r.state.loading & 3) === 0 && (e.count++, r = Lo.bind(e), n.addEventListener("load", r), n.addEventListener("error", r));
    }
  }
  var rf = 0;
  function UE(e, n) {
    return e.stylesheets && e.count === 0 && Uo(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(r) {
      var l = setTimeout(function() {
        if (e.stylesheets && Uo(e, e.stylesheets), e.unsuspend) {
          var h = e.unsuspend;
          e.unsuspend = null, h();
        }
      }, 6e4 + n);
      0 < e.imgBytes && rf === 0 && (rf = 62500 * yE());
      var d = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Uo(e, e.stylesheets), e.unsuspend)) {
            var h = e.unsuspend;
            e.unsuspend = null, h();
          }
        },
        (e.imgBytes > rf ? 50 : 800) + n
      );
      return e.unsuspend = r, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(d);
      };
    } : null;
  }
  function Lo() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Uo(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var $o = null;
  function Uo(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, $o = /* @__PURE__ */ new Map(), n.forEach(BE, e), $o = null, Lo.call(e));
  }
  function BE(e, n) {
    if (!(n.state.loading & 4)) {
      var r = $o.get(e);
      if (r) var l = r.get(null);
      else {
        r = /* @__PURE__ */ new Map(), $o.set(e, r);
        for (var d = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), h = 0; h < d.length; h++) {
          var x = d[h];
          (x.nodeName === "LINK" || x.getAttribute("media") !== "not all") && (r.set(x.dataset.precedence, x), l = x);
        }
        l && r.set(null, l);
      }
      d = n.instance, x = d.getAttribute("data-precedence"), h = r.get(x) || l, h === l && r.set(null, d), r.set(x, d), this.count++, l = Lo.bind(this), d.addEventListener("load", l), d.addEventListener("error", l), h ? h.parentNode.insertBefore(d, h.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(d, e.firstChild)), n.state.loading |= 4;
    }
  }
  var Xi = {
    $$typeof: R,
    Provider: null,
    Consumer: null,
    _currentValue: $,
    _currentValue2: $,
    _threadCount: 0
  };
  function IE(e, n, r, l, d, h, x, E, L) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $e(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $e(0), this.hiddenUpdates = $e(null), this.identifierPrefix = l, this.onUncaughtError = d, this.onCaughtError = h, this.onRecoverableError = x, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = L, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ey(e, n, r, l, d, h, x, E, L, se, de, he) {
    return e = new IE(
      e,
      n,
      r,
      x,
      L,
      se,
      de,
      he,
      E
    ), n = 1, h === !0 && (n |= 24), h = Ln(3, null, null, n), e.current = h, h.stateNode = e, n = $u(), n.refCount++, e.pooledCache = n, n.refCount++, h.memoizedState = {
      element: l,
      isDehydrated: r,
      cache: n
    }, Vu(h), e;
  }
  function ty(e) {
    return e ? (e = vs, e) : vs;
  }
  function ny(e, n, r, l, d, h) {
    d = ty(d), l.context === null ? l.context = d : l.pendingContext = d, l = Za(n), l.payload = { element: r }, h = h === void 0 ? null : h, h !== null && (l.callback = h), r = Ja(e, l, n), r !== null && (_n(r, e, n), Ti(r, e, n));
  }
  function ay(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var r = e.retryLane;
      e.retryLane = r !== 0 && r < n ? r : n;
    }
  }
  function sf(e, n) {
    ay(e, n), (e = e.alternate) && ay(e, n);
  }
  function ry(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Or(e, 67108864);
      n !== null && _n(n, e, 67108864), sf(e, 67108864);
    }
  }
  function sy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Vn();
      n = H(n);
      var r = Or(e, n);
      r !== null && _n(r, e, n), sf(e, n);
    }
  }
  var Bo = !0;
  function VE(e, n, r, l) {
    var d = k.T;
    k.T = null;
    var h = q.p;
    try {
      q.p = 2, lf(e, n, r, l);
    } finally {
      q.p = h, k.T = d;
    }
  }
  function qE(e, n, r, l) {
    var d = k.T;
    k.T = null;
    var h = q.p;
    try {
      q.p = 8, lf(e, n, r, l);
    } finally {
      q.p = h, k.T = d;
    }
  }
  function lf(e, n, r, l) {
    if (Bo) {
      var d = of(l);
      if (d === null)
        Yd(
          e,
          n,
          l,
          Io,
          r
        ), ly(e, l);
      else if (FE(
        d,
        e,
        n,
        r,
        l
      ))
        l.stopPropagation();
      else if (ly(e, l), n & 4 && -1 < HE.indexOf(e)) {
        for (; d !== null; ) {
          var h = Ut(d);
          if (h !== null)
            switch (h.tag) {
              case 3:
                if (h = h.stateNode, h.current.memoizedState.isDehydrated) {
                  var x = je(h.pendingLanes);
                  if (x !== 0) {
                    var E = h;
                    for (E.pendingLanes |= 2, E.entangledLanes |= 2; x; ) {
                      var L = 1 << 31 - It(x);
                      E.entanglements[1] |= L, x &= ~L;
                    }
                    ba(h), (gt & 6) === 0 && (wo = vt() + 500, Hi(0));
                  }
                }
                break;
              case 31:
              case 13:
                E = Or(h, 2), E !== null && _n(E, h, 2), Eo(), sf(h, 2);
            }
          if (h = of(l), h === null && Yd(
            e,
            n,
            l,
            Io,
            r
          ), h === d) break;
          d = h;
        }
        d !== null && l.stopPropagation();
      } else
        Yd(
          e,
          n,
          l,
          null,
          r
        );
    }
  }
  function of(e) {
    return e = cu(e), cf(e);
  }
  var Io = null;
  function cf(e) {
    if (Io = null, e = jt(e), e !== null) {
      var n = u(e);
      if (n === null) e = null;
      else {
        var r = n.tag;
        if (r === 13) {
          if (e = f(n), e !== null) return e;
          e = null;
        } else if (r === 31) {
          if (e = m(n), e !== null) return e;
          e = null;
        } else if (r === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return Io = e, null;
  }
  function iy(e) {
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
        switch (Se()) {
          case Le:
            return 2;
          case Fe:
            return 8;
          case rt:
          case xt:
            return 32;
          case Tt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var uf = !1, cr = null, ur = null, dr = null, Qi = /* @__PURE__ */ new Map(), Zi = /* @__PURE__ */ new Map(), fr = [], HE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function ly(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        cr = null;
        break;
      case "dragenter":
      case "dragleave":
        ur = null;
        break;
      case "mouseover":
      case "mouseout":
        dr = null;
        break;
      case "pointerover":
      case "pointerout":
        Qi.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Zi.delete(n.pointerId);
    }
  }
  function Ji(e, n, r, l, d, h) {
    return e === null || e.nativeEvent !== h ? (e = {
      blockedOn: n,
      domEventName: r,
      eventSystemFlags: l,
      nativeEvent: h,
      targetContainers: [d]
    }, n !== null && (n = Ut(n), n !== null && ry(n)), e) : (e.eventSystemFlags |= l, n = e.targetContainers, d !== null && n.indexOf(d) === -1 && n.push(d), e);
  }
  function FE(e, n, r, l, d) {
    switch (n) {
      case "focusin":
        return cr = Ji(
          cr,
          e,
          n,
          r,
          l,
          d
        ), !0;
      case "dragenter":
        return ur = Ji(
          ur,
          e,
          n,
          r,
          l,
          d
        ), !0;
      case "mouseover":
        return dr = Ji(
          dr,
          e,
          n,
          r,
          l,
          d
        ), !0;
      case "pointerover":
        var h = d.pointerId;
        return Qi.set(
          h,
          Ji(
            Qi.get(h) || null,
            e,
            n,
            r,
            l,
            d
          )
        ), !0;
      case "gotpointercapture":
        return h = d.pointerId, Zi.set(
          h,
          Ji(
            Zi.get(h) || null,
            e,
            n,
            r,
            l,
            d
          )
        ), !0;
    }
    return !1;
  }
  function oy(e) {
    var n = jt(e.target);
    if (n !== null) {
      var r = u(n);
      if (r !== null) {
        if (n = r.tag, n === 13) {
          if (n = f(r), n !== null) {
            e.blockedOn = n, be(e.priority, function() {
              sy(r);
            });
            return;
          }
        } else if (n === 31) {
          if (n = m(r), n !== null) {
            e.blockedOn = n, be(e.priority, function() {
              sy(r);
            });
            return;
          }
        } else if (n === 3 && r.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Vo(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var r = of(e.nativeEvent);
      if (r === null) {
        r = e.nativeEvent;
        var l = new r.constructor(
          r.type,
          r
        );
        ou = l, r.target.dispatchEvent(l), ou = null;
      } else
        return n = Ut(r), n !== null && ry(n), e.blockedOn = r, !1;
      n.shift();
    }
    return !0;
  }
  function cy(e, n, r) {
    Vo(e) && r.delete(n);
  }
  function PE() {
    uf = !1, cr !== null && Vo(cr) && (cr = null), ur !== null && Vo(ur) && (ur = null), dr !== null && Vo(dr) && (dr = null), Qi.forEach(cy), Zi.forEach(cy);
  }
  function qo(e, n) {
    e.blockedOn === n && (e.blockedOn = null, uf || (uf = !0, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      PE
    )));
  }
  var Ho = null;
  function uy(e) {
    Ho !== e && (Ho = e, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      function() {
        Ho === e && (Ho = null);
        for (var n = 0; n < e.length; n += 3) {
          var r = e[n], l = e[n + 1], d = e[n + 2];
          if (typeof l != "function") {
            if (cf(l || r) === null)
              continue;
            break;
          }
          var h = Ut(r);
          h !== null && (e.splice(n, 3), n -= 3, ld(
            h,
            {
              pending: !0,
              data: d,
              method: r.method,
              action: l
            },
            l,
            d
          ));
        }
      }
    ));
  }
  function Vs(e) {
    function n(L) {
      return qo(L, e);
    }
    cr !== null && qo(cr, e), ur !== null && qo(ur, e), dr !== null && qo(dr, e), Qi.forEach(n), Zi.forEach(n);
    for (var r = 0; r < fr.length; r++) {
      var l = fr[r];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < fr.length && (r = fr[0], r.blockedOn === null); )
      oy(r), r.blockedOn === null && fr.shift();
    if (r = (e.ownerDocument || e).$$reactFormReplay, r != null)
      for (l = 0; l < r.length; l += 3) {
        var d = r[l], h = r[l + 1], x = d[Ee] || null;
        if (typeof h == "function")
          x || uy(r);
        else if (x) {
          var E = null;
          if (h && h.hasAttribute("formAction")) {
            if (d = h, x = h[Ee] || null)
              E = x.formAction;
            else if (cf(d) !== null) continue;
          } else E = x.action;
          typeof E == "function" ? r[l + 1] = E : (r.splice(l, 3), l -= 3), uy(r);
        }
      }
  }
  function dy() {
    function e(h) {
      h.canIntercept && h.info === "react-transition" && h.intercept({
        handler: function() {
          return new Promise(function(x) {
            return d = x;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function n() {
      d !== null && (d(), d = null), l || setTimeout(r, 20);
    }
    function r() {
      if (!l && !navigation.transition) {
        var h = navigation.currentEntry;
        h && h.url != null && navigation.navigate(h.url, {
          state: h.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, d = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(r, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), d !== null && (d(), d = null);
      };
    }
  }
  function df(e) {
    this._internalRoot = e;
  }
  Fo.prototype.render = df.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(i(409));
    var r = n.current, l = Vn();
    ny(r, l, e, n, null, null);
  }, Fo.prototype.unmount = df.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      ny(e.current, 2, null, e, null, null), Eo(), n[ze] = null;
    }
  };
  function Fo(e) {
    this._internalRoot = e;
  }
  Fo.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = ve();
      e = { blockedOn: null, target: e, priority: n };
      for (var r = 0; r < fr.length && n !== 0 && n < fr[r].priority; r++) ;
      fr.splice(r, 0, e), r === 0 && oy(e);
    }
  };
  var fy = a.version;
  if (fy !== "19.2.5")
    throw Error(
      i(
        527,
        fy,
        "19.2.5"
      )
    );
  q.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
    return e = p(n), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var YE = {
    bundleType: 0,
    version: "19.2.5",
    rendererPackageName: "react-dom",
    currentDispatcherRef: k,
    reconcilerVersion: "19.2.5"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Po = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Po.isDisabled && Po.supportsFiber)
      try {
        pn = Po.inject(
          YE
        ), Pt = Po;
      } catch {
      }
  }
  return el.createRoot = function(e, n) {
    if (!o(e)) throw Error(i(299));
    var r = !1, l = "", d = bg, h = xg, x = Sg;
    return n != null && (n.unstable_strictMode === !0 && (r = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (d = n.onUncaughtError), n.onCaughtError !== void 0 && (h = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError)), n = ey(
      e,
      1,
      !1,
      null,
      null,
      r,
      l,
      null,
      d,
      h,
      x,
      dy
    ), e[ze] = n.current, Pd(e), new df(n);
  }, el.hydrateRoot = function(e, n, r) {
    if (!o(e)) throw Error(i(299));
    var l = !1, d = "", h = bg, x = xg, E = Sg, L = null;
    return r != null && (r.unstable_strictMode === !0 && (l = !0), r.identifierPrefix !== void 0 && (d = r.identifierPrefix), r.onUncaughtError !== void 0 && (h = r.onUncaughtError), r.onCaughtError !== void 0 && (x = r.onCaughtError), r.onRecoverableError !== void 0 && (E = r.onRecoverableError), r.formState !== void 0 && (L = r.formState)), n = ey(
      e,
      1,
      !0,
      n,
      r ?? null,
      l,
      d,
      L,
      h,
      x,
      E,
      dy
    ), n.context = ty(null), r = n.current, l = Vn(), l = H(l), d = Za(l), d.callback = null, Ja(r, d, l), r = l, n.current.lanes = r, _e(n, r), ba(n), e[ze] = n.current, Pd(e), new Fo(n);
  }, el.version = "19.2.5", el;
}
var wy;
function aN() {
  if (wy) return mf.exports;
  wy = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), mf.exports = nN(), mf.exports;
}
var rN = aN();
/**
 * react-router v7.14.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Wx = (t) => {
  throw TypeError(t);
}, sN = (t, a, s) => a.has(t) || Wx("Cannot " + s), yf = (t, a, s) => (sN(t, a, "read from private field"), s ? s.call(t) : a.get(t)), iN = (t, a, s) => a.has(t) ? Wx("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(t) : a.set(t, s);
function jy(t) {
  return typeof t == "object" && t != null && "pathname" in t && "search" in t && "hash" in t && "state" in t && "key" in t;
}
function lN(t = {}) {
  let { initialEntries: a = ["/"], initialIndex: s, v5Compat: i = !1 } = t, o;
  o = a.map(
    (w, j) => b(
      w,
      typeof w == "string" ? null : w.state,
      j === 0 ? "default" : void 0,
      typeof w == "string" ? void 0 : w.unstable_mask
    )
  );
  let u = y(
    s ?? o.length - 1
  ), f = "POP", m = null;
  function y(w) {
    return Math.min(Math.max(w, 0), o.length - 1);
  }
  function p() {
    return o[u];
  }
  function b(w, j = null, C, M) {
    let T = rh(
      o ? p().pathname : "/",
      w,
      j,
      C,
      M
    );
    return Xt(
      T.pathname.charAt(0) === "/",
      `relative pathnames are not supported in memory history: ${JSON.stringify(
        w
      )}`
    ), T;
  }
  function v(w) {
    return typeof w == "string" ? w : Sa(w);
  }
  return {
    get index() {
      return u;
    },
    get action() {
      return f;
    },
    get location() {
      return p();
    },
    createHref: v,
    createURL(w) {
      return new URL(v(w), "http://localhost");
    },
    encodeLocation(w) {
      let j = typeof w == "string" ? fa(w) : w;
      return {
        pathname: j.pathname || "",
        search: j.search || "",
        hash: j.hash || ""
      };
    },
    push(w, j) {
      f = "PUSH";
      let C = jy(w) ? w : b(w, j);
      u += 1, o.splice(u, o.length, C), i && m && m({ action: f, location: C, delta: 1 });
    },
    replace(w, j) {
      f = "REPLACE";
      let C = jy(w) ? w : b(w, j);
      o[u] = C, i && m && m({ action: f, location: C, delta: 0 });
    },
    go(w) {
      f = "POP";
      let j = y(u + w), C = o[j];
      u = j, m && m({ action: f, location: C, delta: w });
    },
    listen(w) {
      return m = w, () => {
        m = null;
      };
    }
  };
}
function nt(t, a) {
  if (t === !1 || t === null || typeof t > "u")
    throw new Error(a);
}
function Xt(t, a) {
  if (!t) {
    typeof console < "u" && console.warn(a);
    try {
      throw new Error(a);
    } catch {
    }
  }
}
function oN() {
  return Math.random().toString(36).substring(2, 10);
}
function rh(t, a, s = null, i, o) {
  return {
    pathname: typeof t == "string" ? t : t.pathname,
    search: "",
    hash: "",
    ...typeof a == "string" ? fa(a) : a,
    state: s,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: a && a.key || i || oN(),
    unstable_mask: o
  };
}
function Sa({
  pathname: t = "/",
  search: a = "",
  hash: s = ""
}) {
  return a && a !== "?" && (t += a.charAt(0) === "?" ? a : "?" + a), s && s !== "#" && (t += s.charAt(0) === "#" ? s : "#" + s), t;
}
function fa(t) {
  let a = {};
  if (t) {
    let s = t.indexOf("#");
    s >= 0 && (a.hash = t.substring(s), t = t.substring(0, s));
    let i = t.indexOf("?");
    i >= 0 && (a.search = t.substring(i), t = t.substring(0, i)), t && (a.pathname = t);
  }
  return a;
}
function cN(t, a = !1) {
  let s = "http://localhost";
  typeof window < "u" && (s = window.location.origin !== "null" ? window.location.origin : window.location.href), nt(s, "No window.location.(origin|href) available to create URL");
  let i = typeof t == "string" ? t : Sa(t);
  return i = i.replace(/ $/, "%20"), !a && i.startsWith("//") && (i = s + i), new URL(i, s);
}
var ul, Ey = class {
  /**
   * Create a new `RouterContextProvider` instance
   * @param init An optional initial context map to populate the provider with
   */
  constructor(t) {
    if (iN(this, ul, /* @__PURE__ */ new Map()), t)
      for (let [a, s] of t)
        this.set(a, s);
  }
  /**
   * Access a value from the context. If no value has been set for the context,
   * it will return the context's `defaultValue` if provided, or throw an error
   * if no `defaultValue` was set.
   * @param context The context to get the value for
   * @returns The value for the context, or the context's `defaultValue` if no
   * value was set
   */
  get(t) {
    if (yf(this, ul).has(t))
      return yf(this, ul).get(t);
    if (t.defaultValue !== void 0)
      return t.defaultValue;
    throw new Error("No value found for context");
  }
  /**
   * Set a value for the context. If the context already has a value set, this
   * will overwrite it.
   *
   * @param context The context to set the value for
   * @param value The value to set for the context
   * @returns {void}
   */
  set(t, a) {
    yf(this, ul).set(t, a);
  }
};
ul = /* @__PURE__ */ new WeakMap();
var uN = /* @__PURE__ */ new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "children"
]);
function dN(t) {
  return uN.has(
    t
  );
}
var fN = /* @__PURE__ */ new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "middleware",
  "children"
]);
function hN(t) {
  return fN.has(
    t
  );
}
function mN(t) {
  return t.index === !0;
}
function vl(t, a, s = [], i = {}, o = !1) {
  return t.map((u, f) => {
    let m = [...s, String(f)], y = typeof u.id == "string" ? u.id : m.join("-");
    if (nt(
      u.index !== !0 || !u.children,
      "Cannot specify children on an index route"
    ), nt(
      o || !i[y],
      `Found a route id collision on id "${y}".  Route id's must be globally unique within Data Router usages`
    ), mN(u)) {
      let p = {
        ...u,
        id: y
      };
      return i[y] = Ny(
        p,
        a(p)
      ), p;
    } else {
      let p = {
        ...u,
        id: y,
        children: void 0
      };
      return i[y] = Ny(
        p,
        a(p)
      ), u.children && (p.children = vl(
        u.children,
        a,
        m,
        i,
        o
      )), p;
    }
  });
}
function Ny(t, a) {
  return Object.assign(t, {
    ...a,
    ...typeof a.lazy == "object" && a.lazy != null ? {
      lazy: {
        ...t.lazy,
        ...a.lazy
      }
    } : {}
  });
}
function Sr(t, a, s = "/") {
  return dl(t, a, s, !1);
}
function dl(t, a, s, i) {
  let o = typeof a == "string" ? fa(a) : a, u = ra(o.pathname || "/", s);
  if (u == null)
    return null;
  let f = e1(t);
  gN(f);
  let m = null;
  for (let y = 0; m == null && y < f.length; ++y) {
    let p = TN(u);
    m = NN(
      f[y],
      p,
      i
    );
  }
  return m;
}
function pN(t, a) {
  let { route: s, pathname: i, params: o } = t;
  return {
    id: s.id,
    pathname: i,
    params: o,
    data: a[s.id],
    loaderData: a[s.id],
    handle: s.handle
  };
}
function e1(t, a = [], s = [], i = "", o = !1) {
  let u = (f, m, y = o, p) => {
    let b = {
      relativePath: p === void 0 ? f.path || "" : p,
      caseSensitive: f.caseSensitive === !0,
      childrenIndex: m,
      route: f
    };
    if (b.relativePath.startsWith("/")) {
      if (!b.relativePath.startsWith(i) && y)
        return;
      nt(
        b.relativePath.startsWith(i),
        `Absolute route path "${b.relativePath}" nested under path "${i}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), b.relativePath = b.relativePath.slice(i.length);
    }
    let v = ta([i, b.relativePath]), S = s.concat(b);
    f.children && f.children.length > 0 && (nt(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      f.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${v}".`
    ), e1(
      f.children,
      a,
      S,
      v,
      y
    )), !(f.path == null && !f.index) && a.push({
      path: v,
      score: jN(v, f.index),
      routesMeta: S
    });
  };
  return t.forEach((f, m) => {
    if (f.path === "" || !f.path?.includes("?"))
      u(f, m);
    else
      for (let y of t1(f.path))
        u(f, m, !0, y);
  }), a;
}
function t1(t) {
  let a = t.split("/");
  if (a.length === 0) return [];
  let [s, ...i] = a, o = s.endsWith("?"), u = s.replace(/\?$/, "");
  if (i.length === 0)
    return o ? [u, ""] : [u];
  let f = t1(i.join("/")), m = [];
  return m.push(
    ...f.map(
      (y) => y === "" ? u : [u, y].join("/")
    )
  ), o && m.push(...f), m.map(
    (y) => t.startsWith("/") && y === "" ? "/" : y
  );
}
function gN(t) {
  t.sort(
    (a, s) => a.score !== s.score ? s.score - a.score : EN(
      a.routesMeta.map((i) => i.childrenIndex),
      s.routesMeta.map((i) => i.childrenIndex)
    )
  );
}
var vN = /^:[\w-]+$/, yN = 3, bN = 2, xN = 1, SN = 10, wN = -2, Cy = (t) => t === "*";
function jN(t, a) {
  let s = t.split("/"), i = s.length;
  return s.some(Cy) && (i += wN), a && (i += bN), s.filter((o) => !Cy(o)).reduce(
    (o, u) => o + (vN.test(u) ? yN : u === "" ? xN : SN),
    i
  );
}
function EN(t, a) {
  return t.length === a.length && t.slice(0, -1).every((i, o) => i === a[o]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    t[t.length - 1] - a[a.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function NN(t, a, s = !1) {
  let { routesMeta: i } = t, o = {}, u = "/", f = [];
  for (let m = 0; m < i.length; ++m) {
    let y = i[m], p = m === i.length - 1, b = u === "/" ? a : a.slice(u.length) || "/", v = Rc(
      { path: y.relativePath, caseSensitive: y.caseSensitive, end: p },
      b
    ), S = y.route;
    if (!v && p && s && !i[i.length - 1].route.index && (v = Rc(
      {
        path: y.relativePath,
        caseSensitive: y.caseSensitive,
        end: !1
      },
      b
    )), !v)
      return null;
    Object.assign(o, v.params), f.push({
      // TODO: Can this as be avoided?
      params: o,
      pathname: ta([u, v.pathname]),
      pathnameBase: MN(
        ta([u, v.pathnameBase])
      ),
      route: S
    }), v.pathnameBase !== "/" && (u = ta([u, v.pathnameBase]));
  }
  return f;
}
function Rc(t, a) {
  typeof t == "string" && (t = { path: t, caseSensitive: !1, end: !0 });
  let [s, i] = CN(
    t.path,
    t.caseSensitive,
    t.end
  ), o = a.match(s);
  if (!o) return null;
  let u = o[0], f = u.replace(/(.)\/+$/, "$1"), m = o.slice(1);
  return {
    params: i.reduce(
      (p, { paramName: b, isOptional: v }, S) => {
        if (b === "*") {
          let j = m[S] || "";
          f = u.slice(0, u.length - j.length).replace(/(.)\/+$/, "$1");
        }
        const w = m[S];
        return v && !w ? p[b] = void 0 : p[b] = (w || "").replace(/%2F/g, "/"), p;
      },
      {}
    ),
    pathname: u,
    pathnameBase: f,
    pattern: t
  };
}
function CN(t, a = !1, s = !0) {
  Xt(
    t === "*" || !t.endsWith("*") || t.endsWith("/*"),
    `Route path "${t}" will be treated as if it were "${t.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${t.replace(/\*$/, "/*")}".`
  );
  let i = [], o = "^" + t.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (f, m, y, p, b) => {
      if (i.push({ paramName: m, isOptional: y != null }), y) {
        let v = b.charAt(p + f.length);
        return v && v !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return t.endsWith("*") ? (i.push({ paramName: "*" }), o += t === "*" || t === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : s ? o += "\\/*$" : t !== "" && t !== "/" && (o += "(?:(?=\\/|$))"), [new RegExp(o, a ? void 0 : "i"), i];
}
function TN(t) {
  try {
    return t.split("/").map((a) => decodeURIComponent(a).replace(/\//g, "%2F")).join("/");
  } catch (a) {
    return Xt(
      !1,
      `The URL path "${t}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`
    ), t;
  }
}
function ra(t, a) {
  if (a === "/") return t;
  if (!t.toLowerCase().startsWith(a.toLowerCase()))
    return null;
  let s = a.endsWith("/") ? a.length - 1 : a.length, i = t.charAt(s);
  return i && i !== "/" ? null : t.slice(s) || "/";
}
function RN({
  basename: t,
  pathname: a
}) {
  return a === "/" ? t : ta([t, a]);
}
var n1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, Bh = (t) => n1.test(t);
function _N(t, a = "/") {
  let {
    pathname: s,
    search: i = "",
    hash: o = ""
  } = typeof t == "string" ? fa(t) : t, u;
  return s ? (s = Vh(s), s.startsWith("/") ? u = Ty(s.substring(1), "/") : u = Ty(s, a)) : u = a, {
    pathname: u,
    search: AN(i),
    hash: kN(o)
  };
}
function Ty(t, a) {
  let s = _c(a).split("/");
  return t.split("/").forEach((o) => {
    o === ".." ? s.length > 1 && s.pop() : o !== "." && s.push(o);
  }), s.length > 1 ? s.join("/") : "/";
}
function bf(t, a, s, i) {
  return `Cannot include a '${t}' character in a manually specified \`to.${a}\` field [${JSON.stringify(
    i
  )}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function a1(t) {
  return t.filter(
    (a, s) => s === 0 || a.route.path && a.route.path.length > 0
  );
}
function Ih(t) {
  let a = a1(t);
  return a.map(
    (s, i) => i === a.length - 1 ? s.pathname : s.pathnameBase
  );
}
function Fc(t, a, s, i = !1) {
  let o;
  typeof t == "string" ? o = fa(t) : (o = { ...t }, nt(
    !o.pathname || !o.pathname.includes("?"),
    bf("?", "pathname", "search", o)
  ), nt(
    !o.pathname || !o.pathname.includes("#"),
    bf("#", "pathname", "hash", o)
  ), nt(
    !o.search || !o.search.includes("#"),
    bf("#", "search", "hash", o)
  ));
  let u = t === "" || o.pathname === "", f = u ? "/" : o.pathname, m;
  if (f == null)
    m = s;
  else {
    let v = a.length - 1;
    if (!i && f.startsWith("..")) {
      let S = f.split("/");
      for (; S[0] === ".."; )
        S.shift(), v -= 1;
      o.pathname = S.join("/");
    }
    m = v >= 0 ? a[v] : "/";
  }
  let y = _N(o, m), p = f && f !== "/" && f.endsWith("/"), b = (u || f === ".") && s.endsWith("/");
  return !y.pathname.endsWith("/") && (p || b) && (y.pathname += "/"), y;
}
var Vh = (t) => t.replace(/\/\/+/g, "/"), ta = (t) => Vh(t.join("/")), _c = (t) => t.replace(/\/+$/, ""), MN = (t) => _c(t).replace(/^\/*/, "/"), AN = (t) => !t || t === "?" ? "" : t.startsWith("?") ? t : "?" + t, kN = (t) => !t || t === "#" ? "" : t.startsWith("#") ? t : "#" + t, DN = (t, a = 302) => {
  let s = a;
  typeof s == "number" ? s = { status: s } : typeof s.status > "u" && (s.status = 302);
  let i = new Headers(s.headers);
  return i.set("Location", t), new Response(null, { ...s, headers: i });
}, Pc = class {
  constructor(t, a, s, i = !1) {
    this.status = t, this.statusText = a || "", this.internal = i, s instanceof Error ? (this.data = s.toString(), this.error = s) : this.data = s;
  }
};
function yl(t) {
  return t != null && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.internal == "boolean" && "data" in t;
}
function Nl(t) {
  let a = t.map((s) => s.route.path).filter(Boolean);
  return ta(a) || "/";
}
var r1 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function s1(t, a) {
  let s = t;
  if (typeof s != "string" || !n1.test(s))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: s
    };
  let i = s, o = !1;
  if (r1)
    try {
      let u = new URL(window.location.href), f = s.startsWith("//") ? new URL(u.protocol + s) : new URL(s), m = ra(f.pathname, a);
      f.origin === u.origin && m != null ? s = m + f.search + f.hash : o = !0;
    } catch {
      Xt(
        !1,
        `<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: i,
    isExternal: o,
    to: s
  };
}
var jr = Symbol("Uninstrumented");
function zN(t, a) {
  let s = {
    lazy: [],
    "lazy.loader": [],
    "lazy.action": [],
    "lazy.middleware": [],
    middleware: [],
    loader: [],
    action: []
  };
  t.forEach(
    (o) => o({
      id: a.id,
      index: a.index,
      path: a.path,
      instrument(u) {
        let f = Object.keys(s);
        for (let m of f)
          u[m] && s[m].push(u[m]);
      }
    })
  );
  let i = {};
  if (typeof a.lazy == "function" && s.lazy.length > 0) {
    let o = Xs(s.lazy, a.lazy, () => {
    });
    o && (i.lazy = o);
  }
  if (typeof a.lazy == "object") {
    let o = a.lazy;
    ["middleware", "loader", "action"].forEach((u) => {
      let f = o[u], m = s[`lazy.${u}`];
      if (typeof f == "function" && m.length > 0) {
        let y = Xs(m, f, () => {
        });
        y && (i.lazy = Object.assign(i.lazy || {}, {
          [u]: y
        }));
      }
    });
  }
  return ["loader", "action"].forEach((o) => {
    let u = a[o];
    if (typeof u == "function" && s[o].length > 0) {
      let f = u[jr] ?? u, m = Xs(
        s[o],
        f,
        (...y) => Ry(y[0])
      );
      m && (o === "loader" && f.hydrate === !0 && (m.hydrate = !0), m[jr] = f, i[o] = m);
    }
  }), a.middleware && a.middleware.length > 0 && s.middleware.length > 0 && (i.middleware = a.middleware.map((o) => {
    let u = o[jr] ?? o, f = Xs(
      s.middleware,
      u,
      (...m) => Ry(m[0])
    );
    return f ? (f[jr] = u, f) : o;
  })), i;
}
function ON(t, a) {
  let s = {
    navigate: [],
    fetch: []
  };
  if (a.forEach(
    (i) => i({
      instrument(o) {
        let u = Object.keys(o);
        for (let f of u)
          o[f] && s[f].push(o[f]);
      }
    })
  ), s.navigate.length > 0) {
    let i = t.navigate[jr] ?? t.navigate, o = Xs(
      s.navigate,
      i,
      (...u) => {
        let [f, m] = u;
        return {
          to: typeof f == "number" || typeof f == "string" ? f : f ? Sa(f) : ".",
          ..._y(t, m ?? {})
        };
      }
    );
    o && (o[jr] = i, t.navigate = o);
  }
  if (s.fetch.length > 0) {
    let i = t.fetch[jr] ?? t.fetch, o = Xs(s.fetch, i, (...u) => {
      let [f, , m, y] = u;
      return {
        href: m ?? ".",
        fetcherKey: f,
        ..._y(t, y ?? {})
      };
    });
    o && (o[jr] = i, t.fetch = o);
  }
  return t;
}
function Xs(t, a, s) {
  return t.length === 0 ? null : async (...i) => {
    let o = await i1(
      t,
      s(...i),
      () => a(...i),
      t.length - 1
    );
    if (o.type === "error")
      throw o.value;
    return o.value;
  };
}
async function i1(t, a, s, i) {
  let o = t[i], u;
  if (o) {
    let f, m = async () => (f ? console.error("You cannot call instrumented handlers more than once") : f = i1(t, a, s, i - 1), u = await f, nt(u, "Expected a result"), u.type === "error" && u.value instanceof Error ? { status: "error", error: u.value } : { status: "success", error: void 0 });
    try {
      await o(m, a);
    } catch (y) {
      console.error("An instrumentation function threw an error:", y);
    }
    f || await m(), await f;
  } else
    try {
      u = { type: "success", value: await s() };
    } catch (f) {
      u = { type: "error", value: f };
    }
  return u || {
    type: "error",
    value: new Error("No result assigned in instrumentation chain.")
  };
}
function Ry(t) {
  let { request: a, context: s, params: i, unstable_pattern: o } = t;
  return {
    request: LN(a),
    params: { ...i },
    unstable_pattern: o,
    context: $N(s)
  };
}
function _y(t, a) {
  return {
    currentUrl: Sa(t.state.location),
    ..."formMethod" in a ? { formMethod: a.formMethod } : {},
    ..."formEncType" in a ? { formEncType: a.formEncType } : {},
    ..."formData" in a ? { formData: a.formData } : {},
    ..."body" in a ? { body: a.body } : {}
  };
}
function LN(t) {
  return {
    method: t.method,
    url: t.url,
    headers: {
      get: (...a) => t.headers.get(...a)
    }
  };
}
function $N(t) {
  if (BN(t)) {
    let a = { ...t };
    return Object.freeze(a), a;
  } else
    return {
      get: (a) => t.get(a)
    };
}
var UN = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function BN(t) {
  if (t === null || typeof t != "object")
    return !1;
  const a = Object.getPrototypeOf(t);
  return a === Object.prototype || a === null || Object.getOwnPropertyNames(a).sort().join("\0") === UN;
}
var l1 = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
], IN = new Set(
  l1
), VN = [
  "GET",
  ...l1
], qN = new Set(VN), o1 = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]), HN = /* @__PURE__ */ new Set([307, 308]), xf = {
  state: "idle",
  location: void 0,
  formMethod: void 0,
  formAction: void 0,
  formEncType: void 0,
  formData: void 0,
  json: void 0,
  text: void 0
}, FN = {
  state: "idle",
  data: void 0,
  formMethod: void 0,
  formAction: void 0,
  formEncType: void 0,
  formData: void 0,
  json: void 0,
  text: void 0
}, tl = {
  state: "unblocked",
  proceed: void 0,
  reset: void 0,
  location: void 0
}, PN = (t) => ({
  hasErrorBoundary: !!t.hasErrorBoundary
}), c1 = "remix-router-transitions", u1 = Symbol("ResetLoaderData");
function YN(t) {
  const a = t.window ? t.window : typeof window < "u" ? window : void 0, s = typeof a < "u" && typeof a.document < "u" && typeof a.document.createElement < "u";
  nt(
    t.routes.length > 0,
    "You must provide a non-empty routes array to createRouter"
  );
  let i = t.hydrationRouteProperties || [], o = t.mapRouteProperties || PN, u = o;
  if (t.unstable_instrumentations) {
    let z = t.unstable_instrumentations;
    u = (H) => ({
      ...o(H),
      ...zN(
        z.map((Z) => Z.route).filter(Boolean),
        H
      )
    });
  }
  let f = {}, m = vl(
    t.routes,
    u,
    void 0,
    f
  ), y, p = t.basename || "/";
  p.startsWith("/") || (p = `/${p}`);
  let b = t.dataStrategy || ZN, v = {
    unstable_passThroughRequests: !1,
    ...t.future
  }, S = null, w = /* @__PURE__ */ new Set(), j = null, C = null, M = null, T = t.hydrationData != null, O = Sr(m, t.history.location, p), R = !1, N = null, P, Q;
  if (O == null && !t.patchRoutesOnNavigation) {
    let z = ea(404, {
      pathname: t.history.location.pathname
    }), { matches: H, route: Z } = Yo(m);
    P = !0, Q = !P, O = H, N = { [Z.id]: z };
  } else if (O && !t.hydrationData && $e(
    O,
    m,
    t.history.location.pathname
  ).active && (O = null), O)
    if (O.some((z) => z.route.lazy))
      P = !1, Q = !P;
    else if (!O.some((z) => qh(z.route)))
      P = !0, Q = !P;
    else {
      let z = t.hydrationData ? t.hydrationData.loaderData : null, H = t.hydrationData ? t.hydrationData.errors : null, Z = O;
      if (H) {
        let ve = O.findIndex(
          (be) => H[be.route.id] !== void 0
        );
        Z = Z.slice(0, ve + 1);
      }
      Q = !1, P = !0, Z.forEach((ve) => {
        let be = d1(ve.route, z, H);
        Q = Q || be.renderFallback, P = P && !be.shouldLoad;
      });
    }
  else {
    P = !1, Q = !P, O = [];
    let z = $e(
      null,
      m,
      t.history.location.pathname
    );
    z.active && z.matches && (R = !0, O = z.matches);
  }
  let ee, A = {
    historyAction: t.history.action,
    location: t.history.location,
    matches: O,
    initialized: P,
    renderFallback: Q,
    navigation: xf,
    // Don't restore on initial updateState() if we were SSR'd
    restoreScrollPosition: t.hydrationData != null ? !1 : null,
    preventScrollReset: !1,
    revalidation: "idle",
    loaderData: t.hydrationData && t.hydrationData.loaderData || {},
    actionData: t.hydrationData && t.hydrationData.actionData || null,
    errors: t.hydrationData && t.hydrationData.errors || N,
    fetchers: /* @__PURE__ */ new Map(),
    blockers: /* @__PURE__ */ new Map()
  }, I = "POP", _ = null, B = !1, J, Y = !1, X = /* @__PURE__ */ new Map(), ie = null, k = !1, q = !1, $ = /* @__PURE__ */ new Set(), W = /* @__PURE__ */ new Map(), me = 0, D = -1, te = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Set(), G = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), ae = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Map(), ye, Re = null;
  function ot() {
    if (S = t.history.listen(
      ({ action: z, location: H, delta: Z }) => {
        if (ye) {
          ye(), ye = void 0;
          return;
        }
        Xt(
          ce.size === 0 || Z != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL."
        );
        let ve = Me({
          currentLocation: A.location,
          nextLocation: H,
          historyAction: z
        });
        if (ve && Z != null) {
          let be = new Promise((Ae) => {
            ye = Ae;
          });
          t.history.go(Z * -1), ue(ve, {
            state: "blocked",
            location: H,
            proceed() {
              ue(ve, {
                state: "proceeding",
                proceed: void 0,
                reset: void 0,
                location: H
              }), be.then(() => t.history.go(Z));
            },
            reset() {
              let Ae = new Map(A.blockers);
              Ae.set(ve, tl), Be({ blockers: Ae });
            }
          }), _?.resolve(), _ = null;
          return;
        }
        return Mt(z, H);
      }
    ), s) {
      pC(a, X);
      let z = () => gC(a, X);
      a.addEventListener("pagehide", z), ie = () => a.removeEventListener("pagehide", z);
    }
    return A.initialized || Mt("POP", A.location, {
      initialHydration: !0
    }), ee;
  }
  function Ne() {
    S && S(), ie && ie(), w.clear(), J && J.abort(), A.fetchers.forEach((z, H) => pn(H)), A.blockers.forEach((z, H) => wn(H));
  }
  function We(z) {
    return w.add(z), () => w.delete(z);
  }
  function Be(z, H = {}) {
    z.matches && (z.matches = z.matches.map((be) => {
      let Ae = f[be.route.id], xe = be.route;
      return xe.element !== Ae.element || xe.errorElement !== Ae.errorElement || xe.hydrateFallbackElement !== Ae.hydrateFallbackElement ? {
        ...be,
        route: Ae
      } : be;
    })), A = {
      ...A,
      ...z
    };
    let Z = [], ve = [];
    A.fetchers.forEach((be, Ae) => {
      be.state === "idle" && (ae.has(Ae) ? Z.push(Ae) : ve.push(Ae));
    }), ae.forEach((be) => {
      !A.fetchers.has(be) && !W.has(be) && Z.push(be);
    }), [...w].forEach(
      (be) => be(A, {
        deletedFetchers: Z,
        newErrors: z.errors ?? null,
        viewTransitionOpts: H.viewTransitionOpts,
        flushSync: H.flushSync === !0
      })
    ), Z.forEach((be) => pn(be)), ve.forEach((be) => A.fetchers.delete(be));
  }
  function Pe(z, H, { flushSync: Z } = {}) {
    let ve = A.actionData != null && A.navigation.formMethod != null && bn(A.navigation.formMethod) && A.navigation.state === "loading" && z.state?._isRedirect !== !0, be;
    H.actionData ? Object.keys(H.actionData).length > 0 ? be = H.actionData : be = null : ve ? be = A.actionData : be = null;
    let Ae = H.loaderData ? Iy(
      A.loaderData,
      H.loaderData,
      H.matches || [],
      H.errors
    ) : A.loaderData, xe = A.blockers;
    xe.size > 0 && (xe = new Map(xe), xe.forEach((qe, Ue) => xe.set(Ue, tl)));
    let Ee = k ? !1 : pe(z, H.matches || A.matches), ze = B === !0 || A.navigation.formMethod != null && bn(A.navigation.formMethod) && z.state?._isRedirect !== !0;
    y && (m = y, y = void 0), k || I === "POP" || (I === "PUSH" ? t.history.push(z, z.state) : I === "REPLACE" && t.history.replace(z, z.state));
    let Te;
    if (I === "POP") {
      let qe = X.get(A.location.pathname);
      qe && qe.has(z.pathname) ? Te = {
        currentLocation: A.location,
        nextLocation: z
      } : X.has(z.pathname) && (Te = {
        currentLocation: z,
        nextLocation: A.location
      });
    } else if (Y) {
      let qe = X.get(A.location.pathname);
      qe ? qe.add(z.pathname) : (qe = /* @__PURE__ */ new Set([z.pathname]), X.set(A.location.pathname, qe)), Te = {
        currentLocation: A.location,
        nextLocation: z
      };
    }
    Be(
      {
        ...H,
        // matches, errors, fetchers go through as-is
        actionData: be,
        loaderData: Ae,
        historyAction: I,
        location: z,
        initialized: !0,
        renderFallback: !1,
        navigation: xf,
        revalidation: "idle",
        restoreScrollPosition: Ee,
        preventScrollReset: ze,
        blockers: xe
      },
      {
        viewTransitionOpts: Te,
        flushSync: Z === !0
      }
    ), I = "POP", B = !1, Y = !1, k = !1, q = !1, _?.resolve(), _ = null, Re?.resolve(), Re = null;
  }
  async function sn(z, H) {
    if (_?.resolve(), _ = null, typeof z == "number") {
      _ || (_ = Fy());
      let Rt = _.promise;
      return t.history.go(z), Rt;
    }
    let Z = sh(
      A.location,
      A.matches,
      p,
      z,
      H?.fromRouteId,
      H?.relative
    ), { path: ve, submission: be, error: Ae } = My(
      !1,
      Z,
      H
    ), xe;
    H?.unstable_mask && (xe = {
      pathname: "",
      search: "",
      hash: "",
      ...typeof H.unstable_mask == "string" ? fa(H.unstable_mask) : {
        ...A.location.unstable_mask,
        ...H.unstable_mask
      }
    });
    let Ee = A.location, ze = rh(
      Ee,
      ve,
      H && H.state,
      void 0,
      xe
    );
    ze = {
      ...ze,
      ...t.history.encodeLocation(ze)
    };
    let Te = H && H.replace != null ? H.replace : void 0, qe = "PUSH";
    Te === !0 ? qe = "REPLACE" : Te === !1 || be != null && bn(be.formMethod) && be.formAction === A.location.pathname + A.location.search && (qe = "REPLACE");
    let Ue = H && "preventScrollReset" in H ? H.preventScrollReset === !0 : void 0, ht = (H && H.flushSync) === !0, et = Me({
      currentLocation: Ee,
      nextLocation: ze,
      historyAction: qe
    });
    if (et) {
      ue(et, {
        state: "blocked",
        location: ze,
        proceed() {
          ue(et, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: ze
          }), sn(z, H);
        },
        reset() {
          let Rt = new Map(A.blockers);
          Rt.set(et, tl), Be({ blockers: Rt });
        }
      });
      return;
    }
    await Mt(qe, ze, {
      submission: be,
      // Send through the formData serialization error if we have one so we can
      // render at the right error boundary after we match routes
      pendingError: Ae,
      preventScrollReset: Ue,
      replace: H && H.replace,
      enableViewTransition: H && H.viewTransition,
      flushSync: ht,
      callSiteDefaultShouldRevalidate: H && H.unstable_defaultShouldRevalidate
    });
  }
  function qt() {
    Re || (Re = Fy()), rt(), Be({ revalidation: "loading" });
    let z = Re.promise;
    return A.navigation.state === "submitting" ? z : A.navigation.state === "idle" ? (Mt(A.historyAction, A.location, {
      startUninterruptedRevalidation: !0
    }), z) : (Mt(
      I || A.historyAction,
      A.navigation.location,
      {
        overrideNavigation: A.navigation,
        // Proxy through any rending view transition
        enableViewTransition: Y === !0
      }
    ), z);
  }
  async function Mt(z, H, Z) {
    J && J.abort(), J = null, I = z, k = (Z && Z.startUninterruptedRevalidation) === !0, F(A.location, A.matches), B = (Z && Z.preventScrollReset) === !0, Y = (Z && Z.enableViewTransition) === !0;
    let ve = y || m, be = Z && Z.overrideNavigation, Ae = Z?.initialHydration && A.matches && A.matches.length > 0 && !R ? (
      // `matchRoutes()` has already been called if we're in here via `router.initialize()`
      A.matches
    ) : Sr(ve, H, p), xe = (Z && Z.flushSync) === !0;
    if (Ae && A.initialized && !q && sC(A.location, H) && !(Z && Z.submission && bn(Z.submission.formMethod))) {
      Pe(H, { matches: Ae }, { flushSync: xe });
      return;
    }
    let Ee = $e(Ae, ve, H.pathname);
    if (Ee.active && Ee.matches && (Ae = Ee.matches), !Ae) {
      let { error: jt, notFoundMatches: Ut, route: st } = je(
        H.pathname
      );
      Pe(
        H,
        {
          matches: Ut,
          loaderData: {},
          errors: {
            [st.id]: jt
          }
        },
        { flushSync: xe }
      );
      return;
    }
    J = new AbortController();
    let ze = Ys(
      t.history,
      H,
      J.signal,
      Z && Z.submission
    ), Te = t.getContext ? await t.getContext() : new Ey(), qe;
    if (Z && Z.pendingError)
      qe = [
        wr(Ae).route.id,
        { type: "error", error: Z.pendingError }
      ];
    else if (Z && Z.submission && bn(Z.submission.formMethod)) {
      let jt = await Ce(
        ze,
        H,
        Z.submission,
        Ae,
        Te,
        Ee.active,
        Z && Z.initialHydration === !0,
        { replace: Z.replace, flushSync: xe }
      );
      if (jt.shortCircuited)
        return;
      if (jt.pendingActionResult) {
        let [Ut, st] = jt.pendingActionResult;
        if (qn(st) && yl(st.error) && st.error.status === 404) {
          J = null, Pe(H, {
            matches: jt.matches,
            loaderData: {},
            errors: {
              [Ut]: st.error
            }
          });
          return;
        }
      }
      Ae = jt.matches || Ae, qe = jt.pendingActionResult, be = Sf(H, Z.submission), xe = !1, Ee.active = !1, ze = Ys(
        t.history,
        ze.url,
        ze.signal
      );
    }
    let {
      shortCircuited: Ue,
      matches: ht,
      loaderData: et,
      errors: Rt
    } = await Ve(
      ze,
      H,
      Ae,
      Te,
      Ee.active,
      be,
      Z && Z.submission,
      Z && Z.fetcherSubmission,
      Z && Z.replace,
      Z && Z.initialHydration === !0,
      xe,
      qe,
      Z && Z.callSiteDefaultShouldRevalidate
    );
    Ue || (J = null, Pe(H, {
      matches: ht || Ae,
      ...Vy(qe),
      loaderData: et,
      errors: Rt
    }));
  }
  async function Ce(z, H, Z, ve, be, Ae, xe, Ee = {}) {
    rt();
    let ze = hC(H, Z);
    if (Be({ navigation: ze }, { flushSync: Ee.flushSync === !0 }), Ae) {
      let Ue = await _e(
        ve,
        H.pathname,
        z.signal
      );
      if (Ue.type === "aborted")
        return { shortCircuited: !0 };
      if (Ue.type === "error") {
        if (Ue.partialMatches.length === 0) {
          let { matches: et, route: Rt } = Yo(m);
          return {
            matches: et,
            pendingActionResult: [
              Rt.id,
              {
                type: "error",
                error: Ue.error
              }
            ]
          };
        }
        let ht = wr(Ue.partialMatches).route.id;
        return {
          matches: Ue.partialMatches,
          pendingActionResult: [
            ht,
            {
              type: "error",
              error: Ue.error
            }
          ]
        };
      } else if (Ue.matches)
        ve = Ue.matches;
      else {
        let { notFoundMatches: ht, error: et, route: Rt } = je(
          H.pathname
        );
        return {
          matches: ht,
          pendingActionResult: [
            Rt.id,
            {
              type: "error",
              error: et
            }
          ]
        };
      }
    }
    let Te, qe = bc(ve, H);
    if (!qe.route.action && !qe.route.lazy)
      Te = {
        type: "error",
        error: ea(405, {
          method: z.method,
          pathname: H.pathname,
          routeId: qe.route.id
        })
      };
    else {
      let Ue = Js(
        u,
        f,
        z,
        H,
        ve,
        qe,
        xe ? [] : i,
        be
      ), ht = await Le(
        z,
        H,
        Ue,
        be,
        null
      );
      if (Te = ht[qe.route.id], !Te) {
        for (let et of ve)
          if (ht[et.route.id]) {
            Te = ht[et.route.id];
            break;
          }
      }
      if (z.signal.aborted)
        return { shortCircuited: !0 };
    }
    if (Jr(Te)) {
      let Ue;
      return Ee && Ee.replace != null ? Ue = Ee.replace : Ue = $y(
        Te.response.headers.get("Location"),
        new URL(z.url),
        p,
        t.history
      ) === A.location.pathname + A.location.search, await Se(z, Te, !0, {
        submission: Z,
        replace: Ue
      }), { shortCircuited: !0 };
    }
    if (qn(Te)) {
      let Ue = wr(ve, qe.route.id);
      return (Ee && Ee.replace) !== !0 && (I = "PUSH"), {
        matches: ve,
        pendingActionResult: [
          Ue.route.id,
          Te,
          qe.route.id
        ]
      };
    }
    return {
      matches: ve,
      pendingActionResult: [qe.route.id, Te]
    };
  }
  async function Ve(z, H, Z, ve, be, Ae, xe, Ee, ze, Te, qe, Ue, ht) {
    let et = Ae || Sf(H, xe), Rt = xe || Ee || Hy(et), jt = !k && !Te;
    if (be) {
      if (jt) {
        let Yt = dt(Ue);
        Be(
          {
            navigation: et,
            ...Yt !== void 0 ? { actionData: Yt } : {}
          },
          {
            flushSync: qe
          }
        );
      }
      let tt = await _e(
        Z,
        H.pathname,
        z.signal
      );
      if (tt.type === "aborted")
        return { shortCircuited: !0 };
      if (tt.type === "error") {
        if (tt.partialMatches.length === 0) {
          let { matches: gn, route: Zt } = Yo(m);
          return {
            matches: gn,
            loaderData: {},
            errors: {
              [Zt.id]: tt.error
            }
          };
        }
        let Yt = wr(tt.partialMatches).route.id;
        return {
          matches: tt.partialMatches,
          loaderData: {},
          errors: {
            [Yt]: tt.error
          }
        };
      } else if (tt.matches)
        Z = tt.matches;
      else {
        let { error: Yt, notFoundMatches: gn, route: Zt } = je(
          H.pathname
        );
        return {
          matches: gn,
          loaderData: {},
          errors: {
            [Zt.id]: Yt
          }
        };
      }
    }
    let Ut = y || m, { dsMatches: st, revalidatingFetchers: Qt } = Ay(
      z,
      ve,
      u,
      f,
      t.history,
      A,
      Z,
      Rt,
      H,
      Te ? [] : i,
      Te === !0,
      q,
      $,
      ae,
      G,
      ne,
      Ut,
      p,
      t.patchRoutesOnNavigation != null,
      Ue,
      ht
    );
    if (D = ++me, !t.dataStrategy && !st.some((tt) => tt.shouldLoad) && !st.some(
      (tt) => tt.route.middleware && tt.route.middleware.length > 0
    ) && Qt.length === 0) {
      let tt = Dn();
      return Pe(
        H,
        {
          matches: Z,
          loaderData: {},
          // Commit pending error if we're short circuiting
          errors: Ue && qn(Ue[1]) ? { [Ue[0]]: Ue[1].error } : null,
          ...Vy(Ue),
          ...tt ? { fetchers: new Map(A.fetchers) } : {}
        },
        { flushSync: qe }
      ), { shortCircuited: !0 };
    }
    if (jt) {
      let tt = {};
      if (!be) {
        tt.navigation = et;
        let Yt = dt(Ue);
        Yt !== void 0 && (tt.actionData = Yt);
      }
      Qt.length > 0 && (tt.fetchers = At(Qt)), Be(tt, { flushSync: qe });
    }
    Qt.forEach((tt) => {
      zt(tt.key), tt.controller && W.set(tt.key, tt.controller);
    });
    let kt = () => Qt.forEach((tt) => zt(tt.key));
    J && J.signal.addEventListener(
      "abort",
      kt
    );
    let { loaderResults: Fa, fetcherResults: ia } = await Fe(
      st,
      Qt,
      z,
      H,
      ve
    );
    if (z.signal.aborted)
      return { shortCircuited: !0 };
    J && J.signal.removeEventListener(
      "abort",
      kt
    ), Qt.forEach((tt) => W.delete(tt.key));
    let ln = Go(Fa);
    if (ln)
      return await Se(z, ln.result, !0, {
        replace: ze
      }), { shortCircuited: !0 };
    if (ln = Go(ia), ln)
      return ne.add(ln.key), await Se(z, ln.result, !0, {
        replace: ze
      }), { shortCircuited: !0 };
    let { loaderData: ma, errors: Mr } = By(
      A,
      Z,
      Fa,
      Ue,
      Qt,
      ia
    );
    Te && A.errors && (Mr = { ...A.errors, ...Mr });
    let pa = Dn(), Ar = zn(D), is = pa || Ar || Qt.length > 0;
    return {
      matches: Z,
      loaderData: ma,
      errors: Mr,
      ...is ? { fetchers: new Map(A.fetchers) } : {}
    };
  }
  function dt(z) {
    if (z && !qn(z[1]))
      return {
        [z[0]]: z[1].data
      };
    if (A.actionData)
      return Object.keys(A.actionData).length === 0 ? null : A.actionData;
  }
  function At(z) {
    return z.forEach((H) => {
      let Z = A.fetchers.get(H.key), ve = nl(
        void 0,
        Z ? Z.data : void 0
      );
      A.fetchers.set(H.key, ve);
    }), new Map(A.fetchers);
  }
  async function Xe(z, H, Z, ve) {
    zt(z);
    let be = (ve && ve.flushSync) === !0, Ae = y || m, xe = sh(
      A.location,
      A.matches,
      p,
      Z,
      H,
      ve?.relative
    ), Ee = Sr(Ae, xe, p), ze = $e(Ee, Ae, xe);
    if (ze.active && ze.matches && (Ee = ze.matches), !Ee) {
      Tt(
        z,
        H,
        ea(404, { pathname: xe }),
        { flushSync: be }
      );
      return;
    }
    let { path: Te, submission: qe, error: Ue } = My(
      !0,
      xe,
      ve
    );
    if (Ue) {
      Tt(z, H, Ue, { flushSync: be });
      return;
    }
    let ht = t.getContext ? await t.getContext() : new Ey(), et = (ve && ve.preventScrollReset) === !0;
    if (qe && bn(qe.formMethod)) {
      await at(
        z,
        H,
        Te,
        Ee,
        ht,
        ze.active,
        be,
        et,
        qe,
        ve && ve.unstable_defaultShouldRevalidate
      );
      return;
    }
    G.set(z, { routeId: H, path: Te }), await vt(
      z,
      H,
      Te,
      Ee,
      ht,
      ze.active,
      be,
      et,
      qe
    );
  }
  async function at(z, H, Z, ve, be, Ae, xe, Ee, ze, Te) {
    rt(), G.delete(z);
    let qe = A.fetchers.get(z);
    xt(z, mC(ze, qe), {
      flushSync: xe
    });
    let Ue = new AbortController(), ht = Ys(
      t.history,
      Z,
      Ue.signal,
      ze
    );
    if (Ae) {
      let Ot = await _e(
        ve,
        new URL(ht.url).pathname,
        ht.signal,
        z
      );
      if (Ot.type === "aborted")
        return;
      if (Ot.type === "error") {
        Tt(z, H, Ot.error, { flushSync: xe });
        return;
      } else if (Ot.matches)
        ve = Ot.matches;
      else {
        Tt(
          z,
          H,
          ea(404, { pathname: Z }),
          { flushSync: xe }
        );
        return;
      }
    }
    let et = bc(ve, Z);
    if (!et.route.action && !et.route.lazy) {
      let Ot = ea(405, {
        method: ze.formMethod,
        pathname: Z,
        routeId: H
      });
      Tt(z, H, Ot, { flushSync: xe });
      return;
    }
    W.set(z, Ue);
    let Rt = me, jt = Js(
      u,
      f,
      ht,
      Z,
      ve,
      et,
      i,
      be
    ), Ut = await Le(
      ht,
      Z,
      jt,
      be,
      z
    ), st = Ut[et.route.id];
    if (!st) {
      for (let Ot of jt)
        if (Ut[Ot.route.id]) {
          st = Ut[Ot.route.id];
          break;
        }
    }
    if (ht.signal.aborted) {
      W.get(z) === Ue && W.delete(z);
      return;
    }
    if (ae.has(z)) {
      if (Jr(st) || qn(st)) {
        xt(z, Ba(void 0));
        return;
      }
    } else {
      if (Jr(st))
        if (W.delete(z), D > Rt) {
          xt(z, Ba(void 0));
          return;
        } else
          return ne.add(z), xt(z, nl(ze)), Se(ht, st, !1, {
            fetcherSubmission: ze,
            preventScrollReset: Ee
          });
      if (qn(st)) {
        Tt(z, H, st.error);
        return;
      }
    }
    let Qt = A.navigation.location || A.location, kt = Ys(
      t.history,
      Qt,
      Ue.signal
    ), Fa = y || m, ia = A.navigation.state !== "idle" ? Sr(Fa, A.navigation.location, p) : A.matches;
    nt(ia, "Didn't find any matches after fetcher action");
    let ln = ++me;
    te.set(z, ln);
    let ma = nl(ze, st.data);
    A.fetchers.set(z, ma);
    let { dsMatches: Mr, revalidatingFetchers: pa } = Ay(
      kt,
      be,
      u,
      f,
      t.history,
      A,
      ia,
      ze,
      Qt,
      i,
      !1,
      q,
      $,
      ae,
      G,
      ne,
      Fa,
      p,
      t.patchRoutesOnNavigation != null,
      [et.route.id, st],
      Te
    );
    pa.filter((Ot) => Ot.key !== z).forEach((Ot) => {
      let ls = Ot.key, os = A.fetchers.get(ls), zl = nl(
        void 0,
        os ? os.data : void 0
      );
      A.fetchers.set(ls, zl), zt(ls), Ot.controller && W.set(ls, Ot.controller);
    }), Be({ fetchers: new Map(A.fetchers) });
    let Ar = () => pa.forEach((Ot) => zt(Ot.key));
    Ue.signal.addEventListener(
      "abort",
      Ar
    );
    let { loaderResults: is, fetcherResults: tt } = await Fe(
      Mr,
      pa,
      kt,
      Qt,
      be
    );
    if (Ue.signal.aborted)
      return;
    if (Ue.signal.removeEventListener(
      "abort",
      Ar
    ), te.delete(z), W.delete(z), pa.forEach((Ot) => W.delete(Ot.key)), A.fetchers.has(z)) {
      let Ot = Ba(st.data);
      A.fetchers.set(z, Ot);
    }
    let Yt = Go(is);
    if (Yt)
      return Se(
        kt,
        Yt.result,
        !1,
        { preventScrollReset: Ee }
      );
    if (Yt = Go(tt), Yt)
      return ne.add(Yt.key), Se(
        kt,
        Yt.result,
        !1,
        { preventScrollReset: Ee }
      );
    let { loaderData: gn, errors: Zt } = By(
      A,
      ia,
      is,
      void 0,
      pa,
      tt
    );
    zn(ln), A.navigation.state === "loading" && ln > D ? (nt(I, "Expected pending action"), J && J.abort(), Pe(A.navigation.location, {
      matches: ia,
      loaderData: gn,
      errors: Zt,
      fetchers: new Map(A.fetchers)
    })) : (Be({
      errors: Zt,
      loaderData: Iy(
        A.loaderData,
        gn,
        ia,
        Zt
      ),
      fetchers: new Map(A.fetchers)
    }), q = !1);
  }
  async function vt(z, H, Z, ve, be, Ae, xe, Ee, ze) {
    let Te = A.fetchers.get(z);
    xt(
      z,
      nl(
        ze,
        Te ? Te.data : void 0
      ),
      { flushSync: xe }
    );
    let qe = new AbortController(), Ue = Ys(
      t.history,
      Z,
      qe.signal
    );
    if (Ae) {
      let st = await _e(
        ve,
        new URL(Ue.url).pathname,
        Ue.signal,
        z
      );
      if (st.type === "aborted")
        return;
      if (st.type === "error") {
        Tt(z, H, st.error, { flushSync: xe });
        return;
      } else if (st.matches)
        ve = st.matches;
      else {
        Tt(
          z,
          H,
          ea(404, { pathname: Z }),
          { flushSync: xe }
        );
        return;
      }
    }
    let ht = bc(ve, Z);
    W.set(z, qe);
    let et = me, Rt = Js(
      u,
      f,
      Ue,
      Z,
      ve,
      ht,
      i,
      be
    ), jt = await Le(
      Ue,
      Z,
      Rt,
      be,
      z
    ), Ut = jt[ht.route.id];
    if (!Ut) {
      for (let st of ve)
        if (jt[st.route.id]) {
          Ut = jt[st.route.id];
          break;
        }
    }
    if (W.get(z) === qe && W.delete(z), !Ue.signal.aborted) {
      if (ae.has(z)) {
        xt(z, Ba(void 0));
        return;
      }
      if (Jr(Ut))
        if (D > et) {
          xt(z, Ba(void 0));
          return;
        } else {
          ne.add(z), await Se(Ue, Ut, !1, {
            preventScrollReset: Ee
          });
          return;
        }
      if (qn(Ut)) {
        Tt(z, H, Ut.error);
        return;
      }
      xt(z, Ba(Ut.data));
    }
  }
  async function Se(z, H, Z, {
    submission: ve,
    fetcherSubmission: be,
    preventScrollReset: Ae,
    replace: xe
  } = {}) {
    Z || (_?.resolve(), _ = null), H.response.headers.has("X-Remix-Revalidate") && (q = !0);
    let Ee = H.response.headers.get("Location");
    nt(Ee, "Expected a Location header on the redirect Response"), Ee = $y(
      Ee,
      new URL(z.url),
      p,
      t.history
    );
    let ze = rh(A.location, Ee, {
      _isRedirect: !0
    });
    if (s) {
      let Rt = !1;
      if (H.response.headers.has("X-Remix-Reload-Document"))
        Rt = !0;
      else if (Bh(Ee)) {
        const jt = cN(Ee, !0);
        Rt = // Hard reload if it's an absolute URL to a new origin
        jt.origin !== a.location.origin || // Hard reload if it's an absolute URL that does not match our basename
        ra(jt.pathname, p) == null;
      }
      if (Rt) {
        xe ? a.location.replace(Ee) : a.location.assign(Ee);
        return;
      }
    }
    J = null;
    let Te = xe === !0 || H.response.headers.has("X-Remix-Replace") ? "REPLACE" : "PUSH", { formMethod: qe, formAction: Ue, formEncType: ht } = A.navigation;
    !ve && !be && qe && Ue && ht && (ve = Hy(A.navigation));
    let et = ve || be;
    if (HN.has(H.response.status) && et && bn(et.formMethod))
      await Mt(Te, ze, {
        submission: {
          ...et,
          formAction: Ee
        },
        // Preserve these flags across redirects
        preventScrollReset: Ae || B,
        enableViewTransition: Z ? Y : void 0
      });
    else {
      let Rt = Sf(
        ze,
        ve
      );
      await Mt(Te, ze, {
        overrideNavigation: Rt,
        // Send fetcher submissions through for shouldRevalidate
        fetcherSubmission: be,
        // Preserve these flags across redirects
        preventScrollReset: Ae || B,
        enableViewTransition: Z ? Y : void 0
      });
    }
  }
  async function Le(z, H, Z, ve, be) {
    let Ae, xe = {};
    try {
      Ae = await WN(
        b,
        z,
        H,
        Z,
        be,
        ve,
        !1
      );
    } catch (Ee) {
      return Z.filter((ze) => ze.shouldLoad).forEach((ze) => {
        xe[ze.route.id] = {
          type: "error",
          error: Ee
        };
      }), xe;
    }
    if (z.signal.aborted)
      return xe;
    if (!bn(z.method))
      for (let Ee of Z) {
        if (Ae[Ee.route.id]?.type === "error")
          break;
        !Ae.hasOwnProperty(Ee.route.id) && !A.loaderData.hasOwnProperty(Ee.route.id) && (!A.errors || !A.errors.hasOwnProperty(Ee.route.id)) && Ee.shouldCallHandler() && (Ae[Ee.route.id] = {
          type: "error",
          result: new Error(
            `No result returned from dataStrategy for route ${Ee.route.id}`
          )
        });
      }
    for (let [Ee, ze] of Object.entries(Ae))
      if (cC(ze)) {
        let Te = ze.result;
        xe[Ee] = {
          type: "redirect",
          response: aC(
            Te,
            z,
            Ee,
            Z,
            p
          )
        };
      } else
        xe[Ee] = await nC(ze);
    return xe;
  }
  async function Fe(z, H, Z, ve, be) {
    let Ae = Le(
      Z,
      ve,
      z,
      be,
      null
    ), xe = Promise.all(
      H.map(async (Te) => {
        if (Te.matches && Te.match && Te.request && Te.controller) {
          let Ue = (await Le(
            Te.request,
            Te.path,
            Te.matches,
            be,
            Te.key
          ))[Te.match.route.id];
          return { [Te.key]: Ue };
        } else
          return Promise.resolve({
            [Te.key]: {
              type: "error",
              error: ea(404, {
                pathname: Te.path
              })
            }
          });
      })
    ), Ee = await Ae, ze = (await xe).reduce(
      (Te, qe) => Object.assign(Te, qe),
      {}
    );
    return {
      loaderResults: Ee,
      fetcherResults: ze
    };
  }
  function rt() {
    q = !0, G.forEach((z, H) => {
      W.has(H) && $.add(H), zt(H);
    });
  }
  function xt(z, H, Z = {}) {
    A.fetchers.set(z, H), Be(
      { fetchers: new Map(A.fetchers) },
      { flushSync: (Z && Z.flushSync) === !0 }
    );
  }
  function Tt(z, H, Z, ve = {}) {
    let be = wr(A.matches, H);
    pn(z), Be(
      {
        errors: {
          [be.route.id]: Z
        },
        fetchers: new Map(A.fetchers)
      },
      { flushSync: (ve && ve.flushSync) === !0 }
    );
  }
  function kn(z) {
    return U.set(z, (U.get(z) || 0) + 1), ae.has(z) && ae.delete(z), A.fetchers.get(z) || FN;
  }
  function Sn(z, H) {
    zt(z, H?.reason), xt(z, Ba(null));
  }
  function pn(z) {
    let H = A.fetchers.get(z);
    W.has(z) && !(H && H.state === "loading" && te.has(z)) && zt(z), G.delete(z), te.delete(z), ne.delete(z), ae.delete(z), $.delete(z), A.fetchers.delete(z);
  }
  function Pt(z) {
    let H = (U.get(z) || 0) - 1;
    H <= 0 ? (U.delete(z), ae.add(z)) : U.set(z, H), Be({ fetchers: new Map(A.fetchers) });
  }
  function zt(z, H) {
    let Z = W.get(z);
    Z && (Z.abort(H), W.delete(z));
  }
  function It(z) {
    for (let H of z) {
      let Z = kn(H), ve = Ba(Z.data);
      A.fetchers.set(H, ve);
    }
  }
  function Dn() {
    let z = [], H = !1;
    for (let Z of ne) {
      let ve = A.fetchers.get(Z);
      nt(ve, `Expected fetcher: ${Z}`), ve.state === "loading" && (ne.delete(Z), z.push(Z), H = !0);
    }
    return It(z), H;
  }
  function zn(z) {
    let H = [];
    for (let [Z, ve] of te)
      if (ve < z) {
        let be = A.fetchers.get(Z);
        nt(be, `Expected fetcher: ${Z}`), be.state === "loading" && (zt(Z), te.delete(Z), H.push(Z));
      }
    return It(H), H.length > 0;
  }
  function cn(z, H) {
    let Z = A.blockers.get(z) || tl;
    return ce.get(z) !== H && ce.set(z, H), Z;
  }
  function wn(z) {
    A.blockers.delete(z), ce.delete(z);
  }
  function ue(z, H) {
    let Z = A.blockers.get(z) || tl;
    nt(
      Z.state === "unblocked" && H.state === "blocked" || Z.state === "blocked" && H.state === "blocked" || Z.state === "blocked" && H.state === "proceeding" || Z.state === "blocked" && H.state === "unblocked" || Z.state === "proceeding" && H.state === "unblocked",
      `Invalid blocker state transition: ${Z.state} -> ${H.state}`
    );
    let ve = new Map(A.blockers);
    ve.set(z, H), Be({ blockers: ve });
  }
  function Me({
    currentLocation: z,
    nextLocation: H,
    historyAction: Z
  }) {
    if (ce.size === 0)
      return;
    ce.size > 1 && Xt(!1, "A router only supports one blocker at a time");
    let ve = Array.from(ce.entries()), [be, Ae] = ve[ve.length - 1], xe = A.blockers.get(be);
    if (!(xe && xe.state === "proceeding") && Ae({ currentLocation: z, nextLocation: H, historyAction: Z }))
      return be;
  }
  function je(z) {
    let H = ea(404, { pathname: z }), Z = y || m, { matches: ve, route: be } = Yo(Z);
    return { notFoundMatches: ve, route: be, error: H };
  }
  function ge(z, H, Z) {
    if (j = z, M = H, C = Z || null, !T && A.navigation === xf) {
      T = !0;
      let ve = pe(A.location, A.matches);
      ve != null && Be({ restoreScrollPosition: ve });
    }
    return () => {
      j = null, M = null, C = null;
    };
  }
  function Ye(z, H) {
    return C && C(
      z,
      H.map((ve) => pN(ve, A.loaderData))
    ) || z.key;
  }
  function F(z, H) {
    if (j && M) {
      let Z = Ye(z, H);
      j[Z] = M();
    }
  }
  function pe(z, H) {
    if (j) {
      let Z = Ye(z, H), ve = j[Z];
      if (typeof ve == "number")
        return ve;
    }
    return null;
  }
  function $e(z, H, Z) {
    if (t.patchRoutesOnNavigation)
      if (z) {
        if (Object.keys(z[0].params).length > 0)
          return { active: !0, matches: dl(
            H,
            Z,
            p,
            !0
          ) };
      } else
        return { active: !0, matches: dl(
          H,
          Z,
          p,
          !0
        ) || [] };
    return { active: !1, matches: null };
  }
  async function _e(z, H, Z, ve) {
    if (!t.patchRoutesOnNavigation)
      return { type: "success", matches: z };
    let be = z;
    for (; ; ) {
      let Ae = y == null, xe = y || m, Ee = f;
      try {
        await t.patchRoutesOnNavigation({
          signal: Z,
          path: H,
          matches: be,
          fetcherKey: ve,
          patch: (qe, Ue) => {
            Z.aborted || ky(
              qe,
              Ue,
              xe,
              Ee,
              u,
              !1
            );
          }
        });
      } catch (qe) {
        return { type: "error", error: qe, partialMatches: be };
      } finally {
        Ae && !Z.aborted && (m = [...m]);
      }
      if (Z.aborted)
        return { type: "aborted" };
      let ze = Sr(xe, H, p), Te = null;
      if (ze) {
        if (Object.keys(ze[0].params).length === 0)
          return { type: "success", matches: ze };
        if (Te = dl(
          xe,
          H,
          p,
          !0
        ), !(Te && be.length < Te.length && Ke(
          be,
          Te.slice(0, be.length)
        )))
          return { type: "success", matches: ze };
      }
      if (Te || (Te = dl(
        xe,
        H,
        p,
        !0
      )), !Te || Ke(be, Te))
        return { type: "success", matches: null };
      be = Te;
    }
  }
  function Ke(z, H) {
    return z.length === H.length && z.every((Z, ve) => Z.route.id === H[ve].route.id);
  }
  function St(z) {
    f = {}, y = vl(
      z,
      u,
      void 0,
      f
    );
  }
  function wt(z, H, Z = !1) {
    let ve = y == null;
    ky(
      z,
      H,
      y || m,
      f,
      u,
      Z
    ), ve && (m = [...m], Be({}));
  }
  return ee = {
    get basename() {
      return p;
    },
    get future() {
      return v;
    },
    get state() {
      return A;
    },
    get routes() {
      return m;
    },
    get window() {
      return a;
    },
    initialize: ot,
    subscribe: We,
    enableScrollRestoration: ge,
    navigate: sn,
    fetch: Xe,
    revalidate: qt,
    // Passthrough to history-aware createHref used by useHref so we get proper
    // hash-aware URLs in DOM paths
    createHref: (z) => t.history.createHref(z),
    encodeLocation: (z) => t.history.encodeLocation(z),
    getFetcher: kn,
    resetFetcher: Sn,
    deleteFetcher: Pt,
    dispose: Ne,
    getBlocker: cn,
    deleteBlocker: wn,
    patchRoutes: wt,
    _internalFetchControllers: W,
    // TODO: Remove setRoutes, it's temporary to avoid dealing with
    // updating the tree while validating the update algorithm.
    _internalSetRoutes: St,
    _internalSetStateDoNotUseOrYouWillBreakYourApp(z) {
      Be(z);
    }
  }, t.unstable_instrumentations && (ee = ON(
    ee,
    t.unstable_instrumentations.map((z) => z.router).filter(Boolean)
  )), ee;
}
function GN(t) {
  return t != null && ("formData" in t && t.formData != null || "body" in t && t.body !== void 0);
}
function sh(t, a, s, i, o, u) {
  let f, m;
  if (o) {
    f = [];
    for (let p of a)
      if (f.push(p), p.route.id === o) {
        m = p;
        break;
      }
  } else
    f = a, m = a[a.length - 1];
  let y = Fc(
    i || ".",
    Ih(f),
    ra(t.pathname, s) || t.pathname,
    u === "path"
  );
  if (i == null && (y.search = t.search, y.hash = t.hash), (i == null || i === "" || i === ".") && m) {
    let p = Fh(y.search);
    if (m.route.index && !p)
      y.search = y.search ? y.search.replace(/^\?/, "?index&") : "?index";
    else if (!m.route.index && p) {
      let b = new URLSearchParams(y.search), v = b.getAll("index");
      b.delete("index"), v.filter((w) => w).forEach((w) => b.append("index", w));
      let S = b.toString();
      y.search = S ? `?${S}` : "";
    }
  }
  return s !== "/" && (y.pathname = RN({ basename: s, pathname: y.pathname })), Sa(y);
}
function My(t, a, s) {
  if (!s || !GN(s))
    return { path: a };
  if (s.formMethod && !fC(s.formMethod))
    return {
      path: a,
      error: ea(405, { method: s.formMethod })
    };
  let i = () => ({
    path: a,
    error: ea(400, { type: "invalid-body" })
  }), u = (s.formMethod || "get").toUpperCase(), f = y1(a);
  if (s.body !== void 0) {
    if (s.formEncType === "text/plain") {
      if (!bn(u))
        return i();
      let v = typeof s.body == "string" ? s.body : s.body instanceof FormData || s.body instanceof URLSearchParams ? (
        // https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#plain-text-form-data
        Array.from(s.body.entries()).reduce(
          (S, [w, j]) => `${S}${w}=${j}
`,
          ""
        )
      ) : String(s.body);
      return {
        path: a,
        submission: {
          formMethod: u,
          formAction: f,
          formEncType: s.formEncType,
          formData: void 0,
          json: void 0,
          text: v
        }
      };
    } else if (s.formEncType === "application/json") {
      if (!bn(u))
        return i();
      try {
        let v = typeof s.body == "string" ? JSON.parse(s.body) : s.body;
        return {
          path: a,
          submission: {
            formMethod: u,
            formAction: f,
            formEncType: s.formEncType,
            formData: void 0,
            json: v,
            text: void 0
          }
        };
      } catch {
        return i();
      }
    }
  }
  nt(
    typeof FormData == "function",
    "FormData is not available in this environment"
  );
  let m, y;
  if (s.formData)
    m = lh(s.formData), y = s.formData;
  else if (s.body instanceof FormData)
    m = lh(s.body), y = s.body;
  else if (s.body instanceof URLSearchParams)
    m = s.body, y = Uy(m);
  else if (s.body == null)
    m = new URLSearchParams(), y = new FormData();
  else
    try {
      m = new URLSearchParams(s.body), y = Uy(m);
    } catch {
      return i();
    }
  let p = {
    formMethod: u,
    formAction: f,
    formEncType: s && s.formEncType || "application/x-www-form-urlencoded",
    formData: y,
    json: void 0,
    text: void 0
  };
  if (bn(p.formMethod))
    return { path: a, submission: p };
  let b = fa(a);
  return t && b.search && Fh(b.search) && m.append("index", ""), b.search = `?${m}`, { path: Sa(b), submission: p };
}
function Ay(t, a, s, i, o, u, f, m, y, p, b, v, S, w, j, C, M, T, O, R, N) {
  let P = R ? qn(R[1]) ? R[1].error : R[1].data : void 0, Q = o.createURL(u.location), ee = o.createURL(y), A;
  if (b && u.errors) {
    let ie = Object.keys(u.errors)[0];
    A = f.findIndex((k) => k.route.id === ie);
  } else if (R && qn(R[1])) {
    let ie = R[0];
    A = f.findIndex((k) => k.route.id === ie) - 1;
  }
  let I = R ? R[1].statusCode : void 0, _ = I && I >= 400, B = {
    currentUrl: Q,
    currentParams: u.matches[0]?.params || {},
    nextUrl: ee,
    nextParams: f[0].params,
    ...m,
    actionResult: P,
    actionStatus: I
  }, J = Nl(f), Y = f.map((ie, k) => {
    let { route: q } = ie, $ = null;
    if (A != null && k > A)
      $ = !1;
    else if (q.lazy)
      $ = !0;
    else if (!qh(q))
      $ = !1;
    else if (b) {
      let { shouldLoad: te } = d1(
        q,
        u.loaderData,
        u.errors
      );
      $ = te;
    } else KN(u.loaderData, u.matches[k], ie) && ($ = !0);
    if ($ !== null)
      return ih(
        s,
        i,
        t,
        y,
        J,
        ie,
        p,
        a,
        $
      );
    let W = !1;
    typeof N == "boolean" ? W = N : _ ? W = !1 : (v || Q.pathname + Q.search === ee.pathname + ee.search || Q.search !== ee.search || XN(u.matches[k], ie)) && (W = !0);
    let me = {
      ...B,
      defaultShouldRevalidate: W
    }, D = ml(ie, me);
    return ih(
      s,
      i,
      t,
      y,
      J,
      ie,
      p,
      a,
      D,
      me,
      N
    );
  }), X = [];
  return j.forEach((ie, k) => {
    if (b || !f.some((G) => G.route.id === ie.routeId) || w.has(k))
      return;
    let q = u.fetchers.get(k), $ = q && q.state !== "idle" && q.data === void 0, W = Sr(M, ie.path, T);
    if (!W) {
      if (O && $)
        return;
      X.push({
        key: k,
        routeId: ie.routeId,
        path: ie.path,
        matches: null,
        match: null,
        request: null,
        controller: null
      });
      return;
    }
    if (C.has(k))
      return;
    let me = bc(W, ie.path), D = new AbortController(), te = Ys(
      o,
      ie.path,
      D.signal
    ), ne = null;
    if (S.has(k))
      S.delete(k), ne = Js(
        s,
        i,
        te,
        ie.path,
        W,
        me,
        p,
        a
      );
    else if ($)
      v && (ne = Js(
        s,
        i,
        te,
        ie.path,
        W,
        me,
        p,
        a
      ));
    else {
      let G;
      typeof N == "boolean" ? G = N : _ ? G = !1 : G = v;
      let U = {
        ...B,
        defaultShouldRevalidate: G
      };
      ml(me, U) && (ne = Js(
        s,
        i,
        te,
        ie.path,
        W,
        me,
        p,
        a,
        U
      ));
    }
    ne && X.push({
      key: k,
      routeId: ie.routeId,
      path: ie.path,
      matches: ne,
      match: me,
      request: te,
      controller: D
    });
  }), { dsMatches: Y, revalidatingFetchers: X };
}
function qh(t) {
  return t.loader != null || t.middleware != null && t.middleware.length > 0;
}
function d1(t, a, s) {
  if (t.lazy)
    return { shouldLoad: !0, renderFallback: !0 };
  if (!qh(t))
    return { shouldLoad: !1, renderFallback: !1 };
  let i = a != null && t.id in a, o = s != null && s[t.id] !== void 0;
  if (!i && o)
    return { shouldLoad: !1, renderFallback: !1 };
  if (typeof t.loader == "function" && t.loader.hydrate === !0)
    return { shouldLoad: !0, renderFallback: !i };
  let u = !i && !o;
  return { shouldLoad: u, renderFallback: u };
}
function KN(t, a, s) {
  let i = (
    // [a] -> [a, b]
    !a || // [a, b] -> [a, c]
    s.route.id !== a.route.id
  ), o = !t.hasOwnProperty(s.route.id);
  return i || o;
}
function XN(t, a) {
  let s = t.route.path;
  return (
    // param change for this match, /users/123 -> /users/456
    t.pathname !== a.pathname || // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    s != null && s.endsWith("*") && t.params["*"] !== a.params["*"]
  );
}
function ml(t, a) {
  if (t.route.shouldRevalidate) {
    let s = t.route.shouldRevalidate(a);
    if (typeof s == "boolean")
      return s;
  }
  return a.defaultShouldRevalidate;
}
function ky(t, a, s, i, o, u) {
  let f;
  if (t) {
    let p = i[t];
    nt(
      p,
      `No route found to patch children into: routeId = ${t}`
    ), p.children || (p.children = []), f = p.children;
  } else
    f = s;
  let m = [], y = [];
  if (a.forEach((p) => {
    let b = f.find(
      (v) => f1(p, v)
    );
    b ? y.push({ existingRoute: b, newRoute: p }) : m.push(p);
  }), m.length > 0) {
    let p = vl(
      m,
      o,
      [t || "_", "patch", String(f?.length || "0")],
      i
    );
    f.push(...p);
  }
  if (u && y.length > 0)
    for (let p = 0; p < y.length; p++) {
      let { existingRoute: b, newRoute: v } = y[p], S = b, [w] = vl(
        [v],
        o,
        [],
        // Doesn't matter for mutated routes since they already have an id
        {},
        // Don't touch the manifest here since we're updating in place
        !0
      );
      Object.assign(S, {
        element: w.element ? w.element : S.element,
        errorElement: w.errorElement ? w.errorElement : S.errorElement,
        hydrateFallbackElement: w.hydrateFallbackElement ? w.hydrateFallbackElement : S.hydrateFallbackElement
      });
    }
}
function f1(t, a) {
  return "id" in t && "id" in a && t.id === a.id ? !0 : t.index === a.index && t.path === a.path && t.caseSensitive === a.caseSensitive ? (!t.children || t.children.length === 0) && (!a.children || a.children.length === 0) ? !0 : t.children?.every(
    (s, i) => a.children?.some((o) => f1(s, o))
  ) ?? !1 : !1;
}
var Dy = /* @__PURE__ */ new WeakMap(), h1 = ({
  key: t,
  route: a,
  manifest: s,
  mapRouteProperties: i
}) => {
  let o = s[a.id];
  if (nt(o, "No route found in manifest"), !o.lazy || typeof o.lazy != "object")
    return;
  let u = o.lazy[t];
  if (!u)
    return;
  let f = Dy.get(o);
  f || (f = {}, Dy.set(o, f));
  let m = f[t];
  if (m)
    return m;
  let y = (async () => {
    let p = dN(t), v = o[t] !== void 0 && t !== "hasErrorBoundary";
    if (p)
      Xt(
        !p,
        "Route property " + t + " is not a supported lazy route property. This property will be ignored."
      ), f[t] = Promise.resolve();
    else if (v)
      Xt(
        !1,
        `Route "${o.id}" has a static property "${t}" defined. The lazy property will be ignored.`
      );
    else {
      let S = await u();
      S != null && (Object.assign(o, { [t]: S }), Object.assign(o, i(o)));
    }
    typeof o.lazy == "object" && (o.lazy[t] = void 0, Object.values(o.lazy).every((S) => S === void 0) && (o.lazy = void 0));
  })();
  return f[t] = y, y;
}, zy = /* @__PURE__ */ new WeakMap();
function QN(t, a, s, i, o) {
  let u = s[t.id];
  if (nt(u, "No route found in manifest"), !t.lazy)
    return {
      lazyRoutePromise: void 0,
      lazyHandlerPromise: void 0
    };
  if (typeof t.lazy == "function") {
    let b = zy.get(u);
    if (b)
      return {
        lazyRoutePromise: b,
        lazyHandlerPromise: b
      };
    let v = (async () => {
      nt(
        typeof t.lazy == "function",
        "No lazy route function found"
      );
      let S = await t.lazy(), w = {};
      for (let j in S) {
        let C = S[j];
        if (C === void 0)
          continue;
        let M = hN(j), O = u[j] !== void 0 && // This property isn't static since it should always be updated based
        // on the route updates
        j !== "hasErrorBoundary";
        M ? Xt(
          !M,
          "Route property " + j + " is not a supported property to be returned from a lazy route function. This property will be ignored."
        ) : O ? Xt(
          !O,
          `Route "${u.id}" has a static property "${j}" defined but its lazy function is also returning a value for this property. The lazy route property "${j}" will be ignored.`
        ) : w[j] = C;
      }
      Object.assign(u, w), Object.assign(u, {
        // To keep things framework agnostic, we use the provided `mapRouteProperties`
        // function to set the framework-aware properties (`element`/`hasErrorBoundary`)
        // since the logic will differ between frameworks.
        ...i(u),
        lazy: void 0
      });
    })();
    return zy.set(u, v), v.catch(() => {
    }), {
      lazyRoutePromise: v,
      lazyHandlerPromise: v
    };
  }
  let f = Object.keys(t.lazy), m = [], y;
  for (let b of f) {
    if (o && o.includes(b))
      continue;
    let v = h1({
      key: b,
      route: t,
      manifest: s,
      mapRouteProperties: i
    });
    v && (m.push(v), b === a && (y = v));
  }
  let p = m.length > 0 ? Promise.all(m).then(() => {
  }) : void 0;
  return p?.catch(() => {
  }), y?.catch(() => {
  }), {
    lazyRoutePromise: p,
    lazyHandlerPromise: y
  };
}
async function Oy(t) {
  let a = t.matches.filter((o) => o.shouldLoad), s = {};
  return (await Promise.all(a.map((o) => o.resolve()))).forEach((o, u) => {
    s[a[u].route.id] = o;
  }), s;
}
async function ZN(t) {
  return t.matches.some((a) => a.route.middleware) ? m1(t, () => Oy(t)) : Oy(t);
}
function m1(t, a) {
  return JN(
    t,
    a,
    (i) => {
      if (dC(i))
        throw i;
      return i;
    },
    lC,
    s
  );
  function s(i, o, u) {
    if (u)
      return Promise.resolve(
        Object.assign(u.value, {
          [o]: { type: "error", result: i }
        })
      );
    {
      let { matches: f } = t, m = Math.min(
        // Throwing route
        Math.max(
          f.findIndex((p) => p.route.id === o),
          0
        ),
        // or the shallowest route that needs to load data
        Math.max(
          f.findIndex((p) => p.shouldCallHandler()),
          0
        )
      ), y = wr(
        f,
        f[m].route.id
      ).route.id;
      return Promise.resolve({
        [y]: { type: "error", result: i }
      });
    }
  }
}
async function JN(t, a, s, i, o) {
  let { matches: u, ...f } = t, m = u.flatMap(
    (p) => p.route.middleware ? p.route.middleware.map((b) => [p.route.id, b]) : []
  );
  return await p1(
    f,
    m,
    a,
    s,
    i,
    o
  );
}
async function p1(t, a, s, i, o, u, f = 0) {
  let { request: m } = t;
  if (m.signal.aborted)
    throw m.signal.reason ?? new Error(`Request aborted: ${m.method} ${m.url}`);
  let y = a[f];
  if (!y)
    return await s();
  let [p, b] = y, v, S = async () => {
    if (v)
      throw new Error("You may only call `next()` once per middleware");
    try {
      return v = { value: await p1(
        t,
        a,
        s,
        i,
        o,
        u,
        f + 1
      ) }, v.value;
    } catch (w) {
      return v = { value: await u(w, p, v) }, v.value;
    }
  };
  try {
    let w = await b(t, S), j = w != null ? i(w) : void 0;
    return o(j) ? j : v ? j ?? v.value : (v = { value: await S() }, v.value);
  } catch (w) {
    return await u(w, p, v);
  }
}
function g1(t, a, s, i, o) {
  let u = h1({
    key: "middleware",
    route: i.route,
    manifest: a,
    mapRouteProperties: t
  }), f = QN(
    i.route,
    bn(s.method) ? "action" : "loader",
    a,
    t,
    o
  );
  return {
    middleware: u,
    route: f.lazyRoutePromise,
    handler: f.lazyHandlerPromise
  };
}
function ih(t, a, s, i, o, u, f, m, y, p = null, b) {
  let v = !1, S = g1(
    t,
    a,
    s,
    u,
    f
  );
  return {
    ...u,
    _lazyPromises: S,
    shouldLoad: y,
    shouldRevalidateArgs: p,
    shouldCallHandler(w) {
      return v = !0, p ? typeof b == "boolean" ? ml(u, {
        ...p,
        defaultShouldRevalidate: b
      }) : typeof w == "boolean" ? ml(u, {
        ...p,
        defaultShouldRevalidate: w
      }) : ml(u, p) : y;
    },
    resolve(w) {
      let { lazy: j, loader: C, middleware: M } = u.route, T = v || y || w && !bn(s.method) && (j || C), O = M && M.length > 0 && !C && !j;
      return T && (bn(s.method) || !O) ? eC({
        request: s,
        path: i,
        unstable_pattern: o,
        match: u,
        lazyHandlerPromise: S?.handler,
        lazyRoutePromise: S?.route,
        handlerOverride: w,
        scopedContext: m
      }) : Promise.resolve({ type: "data", result: void 0 });
    }
  };
}
function Js(t, a, s, i, o, u, f, m, y = null) {
  return o.map((p) => p.route.id !== u.route.id ? {
    ...p,
    shouldLoad: !1,
    shouldRevalidateArgs: y,
    shouldCallHandler: () => !1,
    _lazyPromises: g1(
      t,
      a,
      s,
      p,
      f
    ),
    resolve: () => Promise.resolve({ type: "data", result: void 0 })
  } : ih(
    t,
    a,
    s,
    i,
    Nl(o),
    p,
    f,
    m,
    !0,
    y
  ));
}
async function WN(t, a, s, i, o, u, f) {
  i.some((b) => b._lazyPromises?.middleware) && await Promise.all(i.map((b) => b._lazyPromises?.middleware));
  let m = {
    request: a,
    unstable_url: v1(a, s),
    unstable_pattern: Nl(i),
    params: i[0].params,
    context: u,
    matches: i
  }, p = await t({
    ...m,
    fetcherKey: o,
    runClientMiddleware: (b) => {
      let v = m;
      return m1(v, () => b({
        ...v,
        fetcherKey: o,
        runClientMiddleware: () => {
          throw new Error(
            "Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler"
          );
        }
      }));
    }
  });
  try {
    await Promise.all(
      i.flatMap((b) => [
        b._lazyPromises?.handler,
        b._lazyPromises?.route
      ])
    );
  } catch {
  }
  return p;
}
async function eC({
  request: t,
  path: a,
  unstable_pattern: s,
  match: i,
  lazyHandlerPromise: o,
  lazyRoutePromise: u,
  handlerOverride: f,
  scopedContext: m
}) {
  let y, p, b = bn(t.method), v = b ? "action" : "loader", S = (w) => {
    let j, C = new Promise((O, R) => j = R);
    p = () => j(), t.signal.addEventListener("abort", p);
    let M = (O) => typeof w != "function" ? Promise.reject(
      new Error(
        `You cannot call the handler for a route which defines a boolean "${v}" [routeId: ${i.route.id}]`
      )
    ) : w(
      {
        request: t,
        unstable_url: v1(t, a),
        unstable_pattern: s,
        params: i.params,
        context: m
      },
      ...O !== void 0 ? [O] : []
    ), T = (async () => {
      try {
        return { type: "data", result: await (f ? f((R) => M(R)) : M()) };
      } catch (O) {
        return { type: "error", result: O };
      }
    })();
    return Promise.race([T, C]);
  };
  try {
    let w = b ? i.route.action : i.route.loader;
    if (o || u)
      if (w) {
        let j, [C] = await Promise.all([
          // If the handler throws, don't let it immediately bubble out,
          // since we need to let the lazy() execution finish so we know if this
          // route has a boundary that can handle the error
          S(w).catch((M) => {
            j = M;
          }),
          // Ensure all lazy route promises are resolved before continuing
          o,
          u
        ]);
        if (j !== void 0)
          throw j;
        y = C;
      } else {
        await o;
        let j = b ? i.route.action : i.route.loader;
        if (j)
          [y] = await Promise.all([S(j), u]);
        else if (v === "action") {
          let C = new URL(t.url), M = C.pathname + C.search;
          throw ea(405, {
            method: t.method,
            pathname: M,
            routeId: i.route.id
          });
        } else
          return { type: "data", result: void 0 };
      }
    else if (w)
      y = await S(w);
    else {
      let j = new URL(t.url), C = j.pathname + j.search;
      throw ea(404, {
        pathname: C
      });
    }
  } catch (w) {
    return { type: "error", result: w };
  } finally {
    p && t.signal.removeEventListener("abort", p);
  }
  return y;
}
async function tC(t) {
  let a = t.headers.get("Content-Type");
  return a && /\bapplication\/json\b/.test(a) ? t.body == null ? null : t.json() : t.text();
}
async function nC(t) {
  let { result: a, type: s } = t;
  if (Hh(a)) {
    let i;
    try {
      i = await tC(a);
    } catch (o) {
      return { type: "error", error: o };
    }
    return s === "error" ? {
      type: "error",
      error: new Pc(a.status, a.statusText, i),
      statusCode: a.status,
      headers: a.headers
    } : {
      type: "data",
      data: i,
      statusCode: a.status,
      headers: a.headers
    };
  }
  return s === "error" ? qy(a) ? a.data instanceof Error ? {
    type: "error",
    error: a.data,
    statusCode: a.init?.status,
    headers: a.init?.headers ? new Headers(a.init.headers) : void 0
  } : {
    type: "error",
    error: iC(a),
    statusCode: yl(a) ? a.status : void 0,
    headers: a.init?.headers ? new Headers(a.init.headers) : void 0
  } : {
    type: "error",
    error: a,
    statusCode: yl(a) ? a.status : void 0
  } : qy(a) ? {
    type: "data",
    data: a.data,
    statusCode: a.init?.status,
    headers: a.init?.headers ? new Headers(a.init.headers) : void 0
  } : { type: "data", data: a };
}
function aC(t, a, s, i, o) {
  let u = t.headers.get("Location");
  if (nt(
    u,
    "Redirects returned/thrown from loaders/actions must have a Location header"
  ), !Bh(u)) {
    let f = i.slice(
      0,
      i.findIndex((m) => m.route.id === s) + 1
    );
    u = sh(
      new URL(a.url),
      f,
      o,
      u
    ), t.headers.set("Location", u);
  }
  return t;
}
var Ly = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function $y(t, a, s, i) {
  if (Bh(t)) {
    let o = t, u = o.startsWith("//") ? new URL(a.protocol + o) : new URL(o);
    if (Ly.includes(u.protocol))
      throw new Error("Invalid redirect location");
    let f = ra(u.pathname, s) != null;
    if (u.origin === a.origin && f)
      return Vh(u.pathname) + u.search + u.hash;
  }
  try {
    let o = i.createURL(t);
    if (Ly.includes(o.protocol))
      throw new Error("Invalid redirect location");
  } catch {
  }
  return t;
}
function Ys(t, a, s, i) {
  let o = t.createURL(y1(a)).toString(), u = { signal: s };
  if (i && bn(i.formMethod)) {
    let { formMethod: f, formEncType: m } = i;
    u.method = f.toUpperCase(), m === "application/json" ? (u.headers = new Headers({ "Content-Type": m }), u.body = JSON.stringify(i.json)) : m === "text/plain" ? u.body = i.text : m === "application/x-www-form-urlencoded" && i.formData ? u.body = lh(i.formData) : u.body = i.formData;
  }
  return new Request(o, u);
}
function v1(t, a) {
  let s = new URL(t.url), i = typeof a == "string" ? fa(a) : a;
  if (s.pathname = i.pathname || "/", i.search) {
    let o = new URLSearchParams(i.search), u = o.getAll("index");
    o.delete("index");
    for (let f of u.filter(Boolean))
      o.append("index", f);
    s.search = o.size ? `?${o.toString()}` : "";
  } else
    s.search = "";
  return s.hash = i.hash || "", s;
}
function lh(t) {
  let a = new URLSearchParams();
  for (let [s, i] of t.entries())
    a.append(s, typeof i == "string" ? i : i.name);
  return a;
}
function Uy(t) {
  let a = new FormData();
  for (let [s, i] of t.entries())
    a.append(s, i);
  return a;
}
function rC(t, a, s, i = !1, o = !1) {
  let u = {}, f = null, m, y = !1, p = {}, b = s && qn(s[1]) ? s[1].error : void 0;
  return t.forEach((v) => {
    if (!(v.route.id in a))
      return;
    let S = v.route.id, w = a[S];
    if (nt(
      !Jr(w),
      "Cannot handle redirect results in processLoaderData"
    ), qn(w)) {
      let j = w.error;
      if (b !== void 0 && (j = b, b = void 0), f = f || {}, o)
        f[S] = j;
      else {
        let C = wr(t, S);
        f[C.route.id] == null && (f[C.route.id] = j);
      }
      i || (u[S] = u1), y || (y = !0, m = yl(w.error) ? w.error.status : 500), w.headers && (p[S] = w.headers);
    } else
      u[S] = w.data, w.statusCode && w.statusCode !== 200 && !y && (m = w.statusCode), w.headers && (p[S] = w.headers);
  }), b !== void 0 && s && (f = { [s[0]]: b }, s[2] && (u[s[2]] = void 0)), {
    loaderData: u,
    errors: f,
    statusCode: m || 200,
    loaderHeaders: p
  };
}
function By(t, a, s, i, o, u) {
  let { loaderData: f, errors: m } = rC(
    a,
    s,
    i
  );
  return o.filter((y) => !y.matches || y.matches.some((p) => p.shouldLoad)).forEach((y) => {
    let { key: p, match: b, controller: v } = y;
    if (v && v.signal.aborted)
      return;
    let S = u[p];
    if (nt(S, "Did not find corresponding fetcher result"), qn(S)) {
      let w = wr(t.matches, b?.route.id);
      m && m[w.route.id] || (m = {
        ...m,
        [w.route.id]: S.error
      }), t.fetchers.delete(p);
    } else if (Jr(S))
      nt(!1, "Unhandled fetcher revalidation redirect");
    else {
      let w = Ba(S.data);
      t.fetchers.set(p, w);
    }
  }), { loaderData: f, errors: m };
}
function Iy(t, a, s, i) {
  let o = Object.entries(a).filter(([, u]) => u !== u1).reduce((u, [f, m]) => (u[f] = m, u), {});
  for (let u of s) {
    let f = u.route.id;
    if (!a.hasOwnProperty(f) && t.hasOwnProperty(f) && u.route.loader && (o[f] = t[f]), i && i.hasOwnProperty(f))
      break;
  }
  return o;
}
function Vy(t) {
  return t ? qn(t[1]) ? {
    // Clear out prior actionData on errors
    actionData: {}
  } : {
    actionData: {
      [t[0]]: t[1].data
    }
  } : {};
}
function wr(t, a) {
  return (a ? t.slice(0, t.findIndex((i) => i.route.id === a) + 1) : [...t]).reverse().find((i) => i.route.hasErrorBoundary === !0) || t[0];
}
function Yo(t) {
  let a = t.length === 1 ? t[0] : t.find((s) => s.index || !s.path || s.path === "/") || {
    id: "__shim-error-route__"
  };
  return {
    matches: [
      {
        params: {},
        pathname: "",
        pathnameBase: "",
        route: a
      }
    ],
    route: a
  };
}
function ea(t, {
  pathname: a,
  routeId: s,
  method: i,
  type: o,
  message: u
} = {}) {
  let f = "Unknown Server Error", m = "Unknown @remix-run/router error";
  return t === 400 ? (f = "Bad Request", i && a && s ? m = `You made a ${i} request to "${a}" but did not provide a \`loader\` for route "${s}", so there is no way to handle the request.` : o === "invalid-body" && (m = "Unable to encode submission body")) : t === 403 ? (f = "Forbidden", m = `Route "${s}" does not match URL "${a}"`) : t === 404 ? (f = "Not Found", m = `No route matches URL "${a}"`) : t === 405 && (f = "Method Not Allowed", i && a && s ? m = `You made a ${i.toUpperCase()} request to "${a}" but did not provide an \`action\` for route "${s}", so there is no way to handle the request.` : i && (m = `Invalid request method "${i.toUpperCase()}"`)), new Pc(
    t || 500,
    f,
    new Error(m),
    !0
  );
}
function Go(t) {
  let a = Object.entries(t);
  for (let s = a.length - 1; s >= 0; s--) {
    let [i, o] = a[s];
    if (Jr(o))
      return { key: i, result: o };
  }
}
function y1(t) {
  let a = typeof t == "string" ? fa(t) : t;
  return Sa({ ...a, hash: "" });
}
function sC(t, a) {
  return t.pathname !== a.pathname || t.search !== a.search ? !1 : t.hash === "" ? a.hash !== "" : t.hash === a.hash ? !0 : a.hash !== "";
}
function iC(t) {
  return new Pc(
    t.init?.status ?? 500,
    t.init?.statusText ?? "Internal Server Error",
    t.data
  );
}
function lC(t) {
  return t != null && typeof t == "object" && Object.entries(t).every(
    ([a, s]) => typeof a == "string" && oC(s)
  );
}
function oC(t) {
  return t != null && typeof t == "object" && "type" in t && "result" in t && (t.type === "data" || t.type === "error");
}
function cC(t) {
  return Hh(t.result) && o1.has(t.result.status);
}
function qn(t) {
  return t.type === "error";
}
function Jr(t) {
  return (t && t.type) === "redirect";
}
function qy(t) {
  return typeof t == "object" && t != null && "type" in t && "data" in t && "init" in t && t.type === "DataWithResponseInit";
}
function Hh(t) {
  return t != null && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.headers == "object" && typeof t.body < "u";
}
function uC(t) {
  return o1.has(t);
}
function dC(t) {
  return Hh(t) && uC(t.status) && t.headers.has("Location");
}
function fC(t) {
  return qN.has(t.toUpperCase());
}
function bn(t) {
  return IN.has(t.toUpperCase());
}
function Fh(t) {
  return new URLSearchParams(t).getAll("index").some((a) => a === "");
}
function bc(t, a) {
  let s = typeof a == "string" ? fa(a).search : a.search;
  if (t[t.length - 1].route.index && Fh(s || ""))
    return t[t.length - 1];
  let i = a1(t);
  return i[i.length - 1];
}
function Hy(t) {
  let { formMethod: a, formAction: s, formEncType: i, text: o, formData: u, json: f } = t;
  if (!(!a || !s || !i)) {
    if (o != null)
      return {
        formMethod: a,
        formAction: s,
        formEncType: i,
        formData: void 0,
        json: void 0,
        text: o
      };
    if (u != null)
      return {
        formMethod: a,
        formAction: s,
        formEncType: i,
        formData: u,
        json: void 0,
        text: void 0
      };
    if (f !== void 0)
      return {
        formMethod: a,
        formAction: s,
        formEncType: i,
        formData: void 0,
        json: f,
        text: void 0
      };
  }
}
function Sf(t, a) {
  return a ? {
    state: "loading",
    location: t,
    formMethod: a.formMethod,
    formAction: a.formAction,
    formEncType: a.formEncType,
    formData: a.formData,
    json: a.json,
    text: a.text
  } : {
    state: "loading",
    location: t,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0
  };
}
function hC(t, a) {
  return {
    state: "submitting",
    location: t,
    formMethod: a.formMethod,
    formAction: a.formAction,
    formEncType: a.formEncType,
    formData: a.formData,
    json: a.json,
    text: a.text
  };
}
function nl(t, a) {
  return t ? {
    state: "loading",
    formMethod: t.formMethod,
    formAction: t.formAction,
    formEncType: t.formEncType,
    formData: t.formData,
    json: t.json,
    text: t.text,
    data: a
  } : {
    state: "loading",
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: a
  };
}
function mC(t, a) {
  return {
    state: "submitting",
    formMethod: t.formMethod,
    formAction: t.formAction,
    formEncType: t.formEncType,
    formData: t.formData,
    json: t.json,
    text: t.text,
    data: a ? a.data : void 0
  };
}
function Ba(t) {
  return {
    state: "idle",
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: t
  };
}
function pC(t, a) {
  try {
    let s = t.sessionStorage.getItem(
      c1
    );
    if (s) {
      let i = JSON.parse(s);
      for (let [o, u] of Object.entries(i || {}))
        u && Array.isArray(u) && a.set(o, new Set(u || []));
    }
  } catch {
  }
}
function gC(t, a) {
  if (a.size > 0) {
    let s = {};
    for (let [i, o] of a)
      s[i] = [...o];
    try {
      t.sessionStorage.setItem(
        c1,
        JSON.stringify(s)
      );
    } catch (i) {
      Xt(
        !1,
        `Failed to save applied view transitions in sessionStorage (${i}).`
      );
    }
  }
}
function Fy() {
  let t, a, s = new Promise((i, o) => {
    t = async (u) => {
      i(u);
      try {
        await s;
      } catch {
      }
    }, a = async (u) => {
      o(u);
      try {
        await s;
      } catch {
      }
    };
  });
  return {
    promise: s,
    //@ts-ignore
    resolve: t,
    //@ts-ignore
    reject: a
  };
}
var ss = g.createContext(null);
ss.displayName = "DataRouter";
var Cl = g.createContext(null);
Cl.displayName = "DataRouterState";
var b1 = g.createContext(!1);
function x1() {
  return g.useContext(b1);
}
var Ph = g.createContext({
  isTransitioning: !1
});
Ph.displayName = "ViewTransition";
var S1 = g.createContext(
  /* @__PURE__ */ new Map()
);
S1.displayName = "Fetchers";
var vC = g.createContext(null);
vC.displayName = "Await";
var sa = g.createContext(
  null
);
sa.displayName = "Navigation";
var Yc = g.createContext(
  null
);
Yc.displayName = "Location";
var qa = g.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
qa.displayName = "Route";
var Yh = g.createContext(null);
Yh.displayName = "RouteError";
var w1 = "REACT_ROUTER_ERROR", yC = "REDIRECT", bC = "ROUTE_ERROR_RESPONSE";
function xC(t) {
  if (t.startsWith(`${w1}:${yC}:{`))
    try {
      let a = JSON.parse(t.slice(28));
      if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.location == "string" && typeof a.reloadDocument == "boolean" && typeof a.replace == "boolean")
        return a;
    } catch {
    }
}
function SC(t) {
  if (t.startsWith(
    `${w1}:${bC}:{`
  ))
    try {
      let a = JSON.parse(t.slice(40));
      if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string")
        return new Pc(
          a.status,
          a.statusText,
          a.data
        );
    } catch {
    }
}
function wC(t, { relative: a } = {}) {
  nt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: s, navigator: i } = g.useContext(sa), { hash: o, pathname: u, search: f } = Rl(t, { relative: a }), m = u;
  return s !== "/" && (m = u === "/" ? s : ta([s, u])), i.createHref({ pathname: m, search: f, hash: o });
}
function Tl() {
  return g.useContext(Yc) != null;
}
function Ha() {
  return nt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), g.useContext(Yc).location;
}
var j1 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function E1(t) {
  g.useContext(sa).static || g.useLayoutEffect(t);
}
function si() {
  let { isDataRoute: t } = g.useContext(qa);
  return t ? zC() : jC();
}
function jC() {
  nt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let t = g.useContext(ss), { basename: a, navigator: s } = g.useContext(sa), { matches: i } = g.useContext(qa), { pathname: o } = Ha(), u = JSON.stringify(Ih(i)), f = g.useRef(!1);
  return E1(() => {
    f.current = !0;
  }), g.useCallback(
    (y, p = {}) => {
      if (Xt(f.current, j1), !f.current) return;
      if (typeof y == "number") {
        s.go(y);
        return;
      }
      let b = Fc(
        y,
        JSON.parse(u),
        o,
        p.relative === "path"
      );
      t == null && a !== "/" && (b.pathname = b.pathname === "/" ? a : ta([a, b.pathname])), (p.replace ? s.replace : s.push)(
        b,
        p.state,
        p
      );
    },
    [
      a,
      s,
      u,
      o,
      t
    ]
  );
}
g.createContext(null);
function Rl(t, { relative: a } = {}) {
  let { matches: s } = g.useContext(qa), { pathname: i } = Ha(), o = JSON.stringify(Ih(s));
  return g.useMemo(
    () => Fc(
      t,
      JSON.parse(o),
      i,
      a === "path"
    ),
    [t, o, i, a]
  );
}
function EC(t, a, s) {
  nt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: i } = g.useContext(sa), { matches: o } = g.useContext(qa), u = o[o.length - 1], f = u ? u.params : {}, m = u ? u.pathname : "/", y = u ? u.pathnameBase : "/", p = u && u.route;
  {
    let M = p && p.path || "";
    T1(
      m,
      !p || M.endsWith("*") || M.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M === "/" ? "*" : `${M}/*`}">.`
    );
  }
  let b = Ha(), v;
  v = b;
  let S = v.pathname || "/", w = S;
  if (y !== "/") {
    let M = y.replace(/^\//, "").split("/");
    w = "/" + S.replace(/^\//, "").split("/").slice(M.length).join("/");
  }
  let j = Sr(t, { pathname: w });
  return Xt(
    p || j != null,
    `No routes matched location "${v.pathname}${v.search}${v.hash}" `
  ), Xt(
    j == null || j[j.length - 1].route.element !== void 0 || j[j.length - 1].route.Component !== void 0 || j[j.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${v.pathname}${v.search}${v.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  ), _C(
    j && j.map(
      (M) => Object.assign({}, M, {
        params: Object.assign({}, f, M.params),
        pathname: ta([
          y,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          i.encodeLocation ? i.encodeLocation(
            M.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : M.pathname
        ]),
        pathnameBase: M.pathnameBase === "/" ? y : ta([
          y,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          i.encodeLocation ? i.encodeLocation(
            M.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : M.pathnameBase
        ])
      })
    ),
    o,
    s
  );
}
function NC() {
  let t = DC(), a = yl(t) ? `${t.status} ${t.statusText}` : t instanceof Error ? t.message : JSON.stringify(t), s = t instanceof Error ? t.stack : null, i = "rgba(200,200,200, 0.5)", o = { padding: "0.5rem", backgroundColor: i }, u = { padding: "2px 4px", backgroundColor: i }, f = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    t
  ), f = /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ g.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ g.createElement("code", { style: u }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ g.createElement("code", { style: u }, "errorElement"), " prop on your route.")), /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ g.createElement("h3", { style: { fontStyle: "italic" } }, a), s ? /* @__PURE__ */ g.createElement("pre", { style: o }, s) : null, f);
}
var CC = /* @__PURE__ */ g.createElement(NC, null), N1 = class extends g.Component {
  constructor(t) {
    super(t), this.state = {
      location: t.location,
      revalidation: t.revalidation,
      error: t.error
    };
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, a) {
    return a.location !== t.location || a.revalidation !== "idle" && t.revalidation === "idle" ? {
      error: t.error,
      location: t.location,
      revalidation: t.revalidation
    } : {
      error: t.error !== void 0 ? t.error : a.error,
      location: a.location,
      revalidation: t.revalidation || a.revalidation
    };
  }
  componentDidCatch(t, a) {
    this.props.onError ? this.props.onError(t, a) : console.error(
      "React Router caught the following error during render",
      t
    );
  }
  render() {
    let t = this.state.error;
    if (this.context && typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
      const s = SC(t.digest);
      s && (t = s);
    }
    let a = t !== void 0 ? /* @__PURE__ */ g.createElement(qa.Provider, { value: this.props.routeContext }, /* @__PURE__ */ g.createElement(
      Yh.Provider,
      {
        value: t,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ g.createElement(TC, { error: t }, a) : a;
  }
};
N1.contextType = b1;
var wf = /* @__PURE__ */ new WeakMap();
function TC({
  children: t,
  error: a
}) {
  let { basename: s } = g.useContext(sa);
  if (typeof a == "object" && a && "digest" in a && typeof a.digest == "string") {
    let i = xC(a.digest);
    if (i) {
      let o = wf.get(a);
      if (o) throw o;
      let u = s1(i.location, s);
      if (r1 && !wf.get(a))
        if (u.isExternal || i.reloadDocument)
          window.location.href = u.absoluteURL || u.to;
        else {
          const f = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(u.to, {
              replace: i.replace
            })
          );
          throw wf.set(a, f), f;
        }
      return /* @__PURE__ */ g.createElement(
        "meta",
        {
          httpEquiv: "refresh",
          content: `0;url=${u.absoluteURL || u.to}`
        }
      );
    }
  }
  return t;
}
function RC({ routeContext: t, match: a, children: s }) {
  let i = g.useContext(ss);
  return i && i.static && i.staticContext && (a.route.errorElement || a.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = a.route.id), /* @__PURE__ */ g.createElement(qa.Provider, { value: t }, s);
}
function _C(t, a = [], s) {
  let i = s?.state;
  if (t == null) {
    if (!i)
      return null;
    if (i.errors)
      t = i.matches;
    else if (a.length === 0 && !i.initialized && i.matches.length > 0)
      t = i.matches;
    else
      return null;
  }
  let o = t, u = i?.errors;
  if (u != null) {
    let b = o.findIndex(
      (v) => v.route.id && u?.[v.route.id] !== void 0
    );
    nt(
      b >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        u
      ).join(",")}`
    ), o = o.slice(
      0,
      Math.min(o.length, b + 1)
    );
  }
  let f = !1, m = -1;
  if (s && i) {
    f = i.renderFallback;
    for (let b = 0; b < o.length; b++) {
      let v = o[b];
      if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (m = b), v.route.id) {
        let { loaderData: S, errors: w } = i, j = v.route.loader && !S.hasOwnProperty(v.route.id) && (!w || w[v.route.id] === void 0);
        if (v.route.lazy || j) {
          s.isStatic && (f = !0), m >= 0 ? o = o.slice(0, m + 1) : o = [o[0]];
          break;
        }
      }
    }
  }
  let y = s?.onError, p = i && y ? (b, v) => {
    y(b, {
      location: i.location,
      params: i.matches?.[0]?.params ?? {},
      unstable_pattern: Nl(i.matches),
      errorInfo: v
    });
  } : void 0;
  return o.reduceRight(
    (b, v, S) => {
      let w, j = !1, C = null, M = null;
      i && (w = u && v.route.id ? u[v.route.id] : void 0, C = v.route.errorElement || CC, f && (m < 0 && S === 0 ? (T1(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), j = !0, M = null) : m === S && (j = !0, M = v.route.hydrateFallbackElement || null)));
      let T = a.concat(o.slice(0, S + 1)), O = () => {
        let R;
        return w ? R = C : j ? R = M : v.route.Component ? R = /* @__PURE__ */ g.createElement(v.route.Component, null) : v.route.element ? R = v.route.element : R = b, /* @__PURE__ */ g.createElement(
          RC,
          {
            match: v,
            routeContext: {
              outlet: b,
              matches: T,
              isDataRoute: i != null
            },
            children: R
          }
        );
      };
      return i && (v.route.ErrorBoundary || v.route.errorElement || S === 0) ? /* @__PURE__ */ g.createElement(
        N1,
        {
          location: i.location,
          revalidation: i.revalidation,
          component: C,
          error: w,
          children: O(),
          routeContext: { outlet: null, matches: T, isDataRoute: !0 },
          onError: p
        }
      ) : O();
    },
    null
  );
}
function Gh(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function MC(t) {
  let a = g.useContext(ss);
  return nt(a, Gh(t)), a;
}
function C1(t) {
  let a = g.useContext(Cl);
  return nt(a, Gh(t)), a;
}
function AC(t) {
  let a = g.useContext(qa);
  return nt(a, Gh(t)), a;
}
function Gc(t) {
  let a = AC(t), s = a.matches[a.matches.length - 1];
  return nt(
    s.route.id,
    `${t} can only be used on routes that contain a unique "id"`
  ), s.route.id;
}
function kC() {
  return Gc(
    "useRouteId"
    /* UseRouteId */
  );
}
function _l() {
  let t = C1(
    "useLoaderData"
    /* UseLoaderData */
  ), a = Gc(
    "useLoaderData"
    /* UseLoaderData */
  );
  return t.loaderData[a];
}
function DC() {
  let t = g.useContext(Yh), a = C1(
    "useRouteError"
    /* UseRouteError */
  ), s = Gc(
    "useRouteError"
    /* UseRouteError */
  );
  return t !== void 0 ? t : a.errors?.[s];
}
function zC() {
  let { router: t } = MC(
    "useNavigate"
    /* UseNavigateStable */
  ), a = Gc(
    "useNavigate"
    /* UseNavigateStable */
  ), s = g.useRef(!1);
  return E1(() => {
    s.current = !0;
  }), g.useCallback(
    async (o, u = {}) => {
      Xt(s.current, j1), s.current && (typeof o == "number" ? await t.navigate(o) : await t.navigate(o, { fromRouteId: a, ...u }));
    },
    [t, a]
  );
}
var Py = {};
function T1(t, a, s) {
  !a && !Py[t] && (Py[t] = !0, Xt(!1, s));
}
var Yy = {};
function Gy(t, a) {
  !t && !Yy[a] && (Yy[a] = !0, console.warn(a));
}
var OC = "useOptimistic", Ky = JE[OC], LC = () => {
};
function $C(t) {
  return Ky ? Ky(t) : [t, LC];
}
function UC(t) {
  let a = {
    // Note: this check also occurs in createRoutesFromChildren so update
    // there if you change this -- please and thank you!
    hasErrorBoundary: t.hasErrorBoundary || t.ErrorBoundary != null || t.errorElement != null
  };
  return t.Component && (t.element && Xt(
    !1,
    "You should not include both `Component` and `element` on your route - `Component` will be used."
  ), Object.assign(a, {
    element: g.createElement(t.Component),
    Component: void 0
  })), t.HydrateFallback && (t.hydrateFallbackElement && Xt(
    !1,
    "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."
  ), Object.assign(a, {
    hydrateFallbackElement: g.createElement(t.HydrateFallback),
    HydrateFallback: void 0
  })), t.ErrorBoundary && (t.errorElement && Xt(
    !1,
    "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."
  ), Object.assign(a, {
    errorElement: g.createElement(t.ErrorBoundary),
    ErrorBoundary: void 0
  })), a;
}
var BC = [
  "HydrateFallback",
  "hydrateFallbackElement"
];
function IC(t, a) {
  return YN({
    basename: a?.basename,
    getContext: a?.getContext,
    future: a?.future,
    history: lN({
      initialEntries: a?.initialEntries,
      initialIndex: a?.initialIndex
    }),
    hydrationData: a?.hydrationData,
    routes: t,
    hydrationRouteProperties: BC,
    mapRouteProperties: UC,
    dataStrategy: a?.dataStrategy,
    patchRoutesOnNavigation: a?.patchRoutesOnNavigation,
    unstable_instrumentations: a?.unstable_instrumentations
  }).initialize();
}
var VC = class {
  constructor() {
    this.status = "pending", this.promise = new Promise((t, a) => {
      this.resolve = (s) => {
        this.status === "pending" && (this.status = "resolved", t(s));
      }, this.reject = (s) => {
        this.status === "pending" && (this.status = "rejected", a(s));
      };
    });
  }
};
function qC({
  router: t,
  flushSync: a,
  onError: s,
  unstable_useTransitions: i
}) {
  i = x1() || i;
  let [u, f] = g.useState(t.state), [m, y] = $C(u), [p, b] = g.useState(), [v, S] = g.useState({
    isTransitioning: !1
  }), [w, j] = g.useState(), [C, M] = g.useState(), [T, O] = g.useState(), R = g.useRef(/* @__PURE__ */ new Map()), N = g.useCallback(
    (I, { deletedFetchers: _, newErrors: B, flushSync: J, viewTransitionOpts: Y }) => {
      B && s && Object.values(B).forEach(
        (ie) => s(ie, {
          location: I.location,
          params: I.matches[0]?.params ?? {},
          unstable_pattern: Nl(I.matches)
        })
      ), I.fetchers.forEach((ie, k) => {
        ie.data !== void 0 && R.current.set(k, ie.data);
      }), _.forEach((ie) => R.current.delete(ie)), Gy(
        J === !1 || a != null,
        'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.'
      );
      let X = t.window != null && t.window.document != null && typeof t.window.document.startViewTransition == "function";
      if (Gy(
        Y == null || X,
        "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."
      ), !Y || !X) {
        a && J ? a(() => f(I)) : i === !1 ? f(I) : g.startTransition(() => {
          i === !0 && y((ie) => Xy(ie, I)), f(I);
        });
        return;
      }
      if (a && J) {
        a(() => {
          C && (w?.resolve(), C.skipTransition()), S({
            isTransitioning: !0,
            flushSync: !0,
            currentLocation: Y.currentLocation,
            nextLocation: Y.nextLocation
          });
        });
        let ie = t.window.document.startViewTransition(() => {
          a(() => f(I));
        });
        ie.finished.finally(() => {
          a(() => {
            j(void 0), M(void 0), b(void 0), S({ isTransitioning: !1 });
          });
        }), a(() => M(ie));
        return;
      }
      C ? (w?.resolve(), C.skipTransition(), O({
        state: I,
        currentLocation: Y.currentLocation,
        nextLocation: Y.nextLocation
      })) : (b(I), S({
        isTransitioning: !0,
        flushSync: !1,
        currentLocation: Y.currentLocation,
        nextLocation: Y.nextLocation
      }));
    },
    [
      t.window,
      a,
      C,
      w,
      i,
      y,
      s
    ]
  );
  g.useLayoutEffect(() => t.subscribe(N), [t, N]);
  let P = m.initialized;
  g.useLayoutEffect(() => {
    !P && t.state.initialized && N(t.state, {
      deletedFetchers: [],
      flushSync: !1,
      newErrors: null
    });
  }, [P, N, t.state]), g.useEffect(() => {
    v.isTransitioning && !v.flushSync && j(new VC());
  }, [v]), g.useEffect(() => {
    if (w && p && t.window) {
      let I = p, _ = w.promise, B = t.window.document.startViewTransition(async () => {
        i === !1 ? f(I) : g.startTransition(() => {
          i === !0 && y((J) => Xy(J, I)), f(I);
        }), await _;
      });
      B.finished.finally(() => {
        j(void 0), M(void 0), b(void 0), S({ isTransitioning: !1 });
      }), M(B);
    }
  }, [
    p,
    w,
    t.window,
    i,
    y
  ]), g.useEffect(() => {
    w && p && m.location.key === p.location.key && w.resolve();
  }, [w, C, m.location, p]), g.useEffect(() => {
    !v.isTransitioning && T && (b(T.state), S({
      isTransitioning: !0,
      flushSync: !1,
      currentLocation: T.currentLocation,
      nextLocation: T.nextLocation
    }), O(void 0));
  }, [v.isTransitioning, T]);
  let Q = g.useMemo(() => ({
    createHref: t.createHref,
    encodeLocation: t.encodeLocation,
    go: (I) => t.navigate(I),
    push: (I, _, B) => t.navigate(I, {
      state: _,
      preventScrollReset: B?.preventScrollReset
    }),
    replace: (I, _, B) => t.navigate(I, {
      replace: !0,
      state: _,
      preventScrollReset: B?.preventScrollReset
    })
  }), [t]), ee = t.basename || "/", A = g.useMemo(
    () => ({
      router: t,
      navigator: Q,
      static: !1,
      basename: ee,
      onError: s
    }),
    [t, Q, ee, s]
  );
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(ss.Provider, { value: A }, /* @__PURE__ */ g.createElement(Cl.Provider, { value: m }, /* @__PURE__ */ g.createElement(S1.Provider, { value: R.current }, /* @__PURE__ */ g.createElement(Ph.Provider, { value: v }, /* @__PURE__ */ g.createElement(
    PC,
    {
      basename: ee,
      location: m.location,
      navigationType: m.historyAction,
      navigator: Q,
      unstable_useTransitions: i
    },
    /* @__PURE__ */ g.createElement(
      HC,
      {
        routes: t.routes,
        future: t.future,
        state: m,
        isStatic: !1,
        onError: s
      }
    )
  ))))), null);
}
function Xy(t, a) {
  return {
    // Don't surface "current location specific" stuff mid-navigation
    // (historyAction, location, matches, loaderData, errors, initialized,
    // restoreScroll, preventScrollReset, blockers, etc.)
    ...t,
    // Only surface "pending/in-flight stuff"
    // (navigation, revalidation, actionData, fetchers, )
    navigation: a.navigation.state !== "idle" ? a.navigation : t.navigation,
    revalidation: a.revalidation !== "idle" ? a.revalidation : t.revalidation,
    actionData: a.navigation.state !== "submitting" ? a.actionData : t.actionData,
    fetchers: a.fetchers
  };
}
var HC = g.memo(FC);
function FC({
  routes: t,
  future: a,
  state: s,
  isStatic: i,
  onError: o
}) {
  return EC(t, void 0, { state: s, isStatic: i, onError: o });
}
function PC({
  basename: t = "/",
  children: a = null,
  location: s,
  navigationType: i = "POP",
  navigator: o,
  static: u = !1,
  unstable_useTransitions: f
}) {
  nt(
    !Tl(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let m = t.replace(/^\/*/, "/"), y = g.useMemo(
    () => ({
      basename: m,
      navigator: o,
      static: u,
      unstable_useTransitions: f,
      future: {}
    }),
    [m, o, u, f]
  );
  typeof s == "string" && (s = fa(s));
  let {
    pathname: p = "/",
    search: b = "",
    hash: v = "",
    state: S = null,
    key: w = "default",
    unstable_mask: j
  } = s, C = g.useMemo(() => {
    let M = ra(p, m);
    return M == null ? null : {
      location: {
        pathname: M,
        search: b,
        hash: v,
        state: S,
        key: w,
        unstable_mask: j
      },
      navigationType: i
    };
  }, [
    m,
    p,
    b,
    v,
    S,
    w,
    i,
    j
  ]);
  return Xt(
    C != null,
    `<Router basename="${m}"> is not able to match the URL "${p}${b}${v}" because it does not start with the basename, so the <Router> won't render anything.`
  ), C == null ? null : /* @__PURE__ */ g.createElement(sa.Provider, { value: y }, /* @__PURE__ */ g.createElement(Yc.Provider, { children: a, value: C }));
}
var xc = "get", Sc = "application/x-www-form-urlencoded";
function Kc(t) {
  return typeof HTMLElement < "u" && t instanceof HTMLElement;
}
function YC(t) {
  return Kc(t) && t.tagName.toLowerCase() === "button";
}
function GC(t) {
  return Kc(t) && t.tagName.toLowerCase() === "form";
}
function KC(t) {
  return Kc(t) && t.tagName.toLowerCase() === "input";
}
function XC(t) {
  return !!(t.metaKey || t.altKey || t.ctrlKey || t.shiftKey);
}
function QC(t, a) {
  return t.button === 0 && // Ignore everything but left clicks
  (!a || a === "_self") && // Let browser handle "target=_blank" etc.
  !XC(t);
}
var Ko = null;
function ZC() {
  if (Ko === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), Ko = !1;
    } catch {
      Ko = !0;
    }
  return Ko;
}
var JC = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function jf(t) {
  return t != null && !JC.has(t) ? (Xt(
    !1,
    `"${t}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Sc}"`
  ), null) : t;
}
function WC(t, a) {
  let s, i, o, u, f;
  if (GC(t)) {
    let m = t.getAttribute("action");
    i = m ? ra(m, a) : null, s = t.getAttribute("method") || xc, o = jf(t.getAttribute("enctype")) || Sc, u = new FormData(t);
  } else if (YC(t) || KC(t) && (t.type === "submit" || t.type === "image")) {
    let m = t.form;
    if (m == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let y = t.getAttribute("formaction") || m.getAttribute("action");
    if (i = y ? ra(y, a) : null, s = t.getAttribute("formmethod") || m.getAttribute("method") || xc, o = jf(t.getAttribute("formenctype")) || jf(m.getAttribute("enctype")) || Sc, u = new FormData(m, t), !ZC()) {
      let { name: p, type: b, value: v } = t;
      if (b === "image") {
        let S = p ? `${p}.` : "";
        u.append(`${S}x`, "0"), u.append(`${S}y`, "0");
      } else p && u.append(p, v);
    }
  } else {
    if (Kc(t))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    s = xc, i = null, o = Sc, f = t;
  }
  return u && o === "text/plain" && (f = u, u = void 0), { action: i, method: s.toLowerCase(), encType: o, formData: u, body: f };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Kh(t, a) {
  if (t === !1 || t === null || typeof t > "u")
    throw new Error(a);
}
function R1(t, a, s, i) {
  let o = typeof t == "string" ? new URL(
    t,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : t;
  return s ? o.pathname.endsWith("/") ? o.pathname = `${o.pathname}_.${i}` : o.pathname = `${o.pathname}.${i}` : o.pathname === "/" ? o.pathname = `_root.${i}` : a && ra(o.pathname, a) === "/" ? o.pathname = `${_c(a)}/_root.${i}` : o.pathname = `${_c(o.pathname)}.${i}`, o;
}
async function eT(t, a) {
  if (t.id in a)
    return a[t.id];
  try {
    let s = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      t.module
    );
    return a[t.id] = s, s;
  } catch (s) {
    return console.error(
      `Error loading route module \`${t.module}\`, reloading page...`
    ), console.error(s), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function tT(t) {
  return t == null ? !1 : t.href == null ? t.rel === "preload" && typeof t.imageSrcSet == "string" && typeof t.imageSizes == "string" : typeof t.rel == "string" && typeof t.href == "string";
}
async function nT(t, a, s) {
  let i = await Promise.all(
    t.map(async (o) => {
      let u = a.routes[o.route.id];
      if (u) {
        let f = await eT(u, s);
        return f.links ? f.links() : [];
      }
      return [];
    })
  );
  return iT(
    i.flat(1).filter(tT).filter((o) => o.rel === "stylesheet" || o.rel === "preload").map(
      (o) => o.rel === "stylesheet" ? { ...o, rel: "prefetch", as: "style" } : { ...o, rel: "prefetch" }
    )
  );
}
function Qy(t, a, s, i, o, u) {
  let f = (y, p) => s[p] ? y.route.id !== s[p].route.id : !0, m = (y, p) => (
    // param change, /users/123 -> /users/456
    s[p].pathname !== y.pathname || // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    s[p].route.path?.endsWith("*") && s[p].params["*"] !== y.params["*"]
  );
  return u === "assets" ? a.filter(
    (y, p) => f(y, p) || m(y, p)
  ) : u === "data" ? a.filter((y, p) => {
    let b = i.routes[y.route.id];
    if (!b || !b.hasLoader)
      return !1;
    if (f(y, p) || m(y, p))
      return !0;
    if (y.route.shouldRevalidate) {
      let v = y.route.shouldRevalidate({
        currentUrl: new URL(
          o.pathname + o.search + o.hash,
          window.origin
        ),
        currentParams: s[0]?.params || {},
        nextUrl: new URL(t, window.origin),
        nextParams: y.params,
        defaultShouldRevalidate: !0
      });
      if (typeof v == "boolean")
        return v;
    }
    return !0;
  }) : [];
}
function aT(t, a, { includeHydrateFallback: s } = {}) {
  return rT(
    t.map((i) => {
      let o = a.routes[i.route.id];
      if (!o) return [];
      let u = [o.module];
      return o.clientActionModule && (u = u.concat(o.clientActionModule)), o.clientLoaderModule && (u = u.concat(o.clientLoaderModule)), s && o.hydrateFallbackModule && (u = u.concat(o.hydrateFallbackModule)), o.imports && (u = u.concat(o.imports)), u;
    }).flat(1)
  );
}
function rT(t) {
  return [...new Set(t)];
}
function sT(t) {
  let a = {}, s = Object.keys(t).sort();
  for (let i of s)
    a[i] = t[i];
  return a;
}
function iT(t, a) {
  let s = /* @__PURE__ */ new Set();
  return new Set(a), t.reduce((i, o) => {
    let u = JSON.stringify(sT(o));
    return s.has(u) || (s.add(u), i.push({ key: u, link: o })), i;
  }, []);
}
function Xh() {
  let t = g.useContext(ss);
  return Kh(
    t,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), t;
}
function lT() {
  let t = g.useContext(Cl);
  return Kh(
    t,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), t;
}
var Qh = g.createContext(void 0);
Qh.displayName = "FrameworkContext";
function Zh() {
  let t = g.useContext(Qh);
  return Kh(
    t,
    "You must render this element inside a <HydratedRouter> element"
  ), t;
}
function oT(t, a) {
  let s = g.useContext(Qh), [i, o] = g.useState(!1), [u, f] = g.useState(!1), { onFocus: m, onBlur: y, onMouseEnter: p, onMouseLeave: b, onTouchStart: v } = a, S = g.useRef(null);
  g.useEffect(() => {
    if (t === "render" && f(!0), t === "viewport") {
      let C = (T) => {
        T.forEach((O) => {
          f(O.isIntersecting);
        });
      }, M = new IntersectionObserver(C, { threshold: 0.5 });
      return S.current && M.observe(S.current), () => {
        M.disconnect();
      };
    }
  }, [t]), g.useEffect(() => {
    if (i) {
      let C = setTimeout(() => {
        f(!0);
      }, 100);
      return () => {
        clearTimeout(C);
      };
    }
  }, [i]);
  let w = () => {
    o(!0);
  }, j = () => {
    o(!1), f(!1);
  };
  return s ? t !== "intent" ? [u, S, {}] : [
    u,
    S,
    {
      onFocus: al(m, w),
      onBlur: al(y, j),
      onMouseEnter: al(p, w),
      onMouseLeave: al(b, j),
      onTouchStart: al(v, w)
    }
  ] : [!1, S, {}];
}
function al(t, a) {
  return (s) => {
    t && t(s), s.defaultPrevented || a(s);
  };
}
function cT({ page: t, ...a }) {
  let s = x1(), { router: i } = Xh(), o = g.useMemo(
    () => Sr(i.routes, t, i.basename),
    [i.routes, t, i.basename]
  );
  return o ? s ? /* @__PURE__ */ g.createElement(dT, { page: t, matches: o, ...a }) : /* @__PURE__ */ g.createElement(fT, { page: t, matches: o, ...a }) : null;
}
function uT(t) {
  let { manifest: a, routeModules: s } = Zh(), [i, o] = g.useState([]);
  return g.useEffect(() => {
    let u = !1;
    return nT(t, a, s).then(
      (f) => {
        u || o(f);
      }
    ), () => {
      u = !0;
    };
  }, [t, a, s]), i;
}
function dT({
  page: t,
  matches: a,
  ...s
}) {
  let i = Ha(), { future: o } = Zh(), { basename: u } = Xh(), f = g.useMemo(() => {
    if (t === i.pathname + i.search + i.hash)
      return [];
    let m = R1(
      t,
      u,
      o.unstable_trailingSlashAwareDataRequests,
      "rsc"
    ), y = !1, p = [];
    for (let b of a)
      typeof b.route.shouldRevalidate == "function" ? y = !0 : p.push(b.route.id);
    return y && p.length > 0 && m.searchParams.set("_routes", p.join(",")), [m.pathname + m.search];
  }, [
    u,
    o.unstable_trailingSlashAwareDataRequests,
    t,
    i,
    a
  ]);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, f.map((m) => /* @__PURE__ */ g.createElement("link", { key: m, rel: "prefetch", as: "fetch", href: m, ...s })));
}
function fT({
  page: t,
  matches: a,
  ...s
}) {
  let i = Ha(), { future: o, manifest: u, routeModules: f } = Zh(), { basename: m } = Xh(), { loaderData: y, matches: p } = lT(), b = g.useMemo(
    () => Qy(
      t,
      a,
      p,
      u,
      i,
      "data"
    ),
    [t, a, p, u, i]
  ), v = g.useMemo(
    () => Qy(
      t,
      a,
      p,
      u,
      i,
      "assets"
    ),
    [t, a, p, u, i]
  ), S = g.useMemo(() => {
    if (t === i.pathname + i.search + i.hash)
      return [];
    let C = /* @__PURE__ */ new Set(), M = !1;
    if (a.forEach((O) => {
      let R = u.routes[O.route.id];
      !R || !R.hasLoader || (!b.some((N) => N.route.id === O.route.id) && O.route.id in y && f[O.route.id]?.shouldRevalidate || R.hasClientLoader ? M = !0 : C.add(O.route.id));
    }), C.size === 0)
      return [];
    let T = R1(
      t,
      m,
      o.unstable_trailingSlashAwareDataRequests,
      "data"
    );
    return M && C.size > 0 && T.searchParams.set(
      "_routes",
      a.filter((O) => C.has(O.route.id)).map((O) => O.route.id).join(",")
    ), [T.pathname + T.search];
  }, [
    m,
    o.unstable_trailingSlashAwareDataRequests,
    y,
    i,
    u,
    b,
    a,
    t,
    f
  ]), w = g.useMemo(
    () => aT(v, u),
    [v, u]
  ), j = uT(v);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, S.map((C) => /* @__PURE__ */ g.createElement("link", { key: C, rel: "prefetch", as: "fetch", href: C, ...s })), w.map((C) => /* @__PURE__ */ g.createElement("link", { key: C, rel: "modulepreload", href: C, ...s })), j.map(({ key: C, link: M }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ g.createElement(
      "link",
      {
        key: C,
        nonce: s.nonce,
        ...M,
        crossOrigin: M.crossOrigin ?? s.crossOrigin
      }
    )
  )));
}
function hT(...t) {
  return (a) => {
    t.forEach((s) => {
      typeof s == "function" ? s(a) : s != null && (s.current = a);
    });
  };
}
var mT = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  mT && (window.__reactRouterVersion = // @ts-expect-error
  "7.14.2");
} catch {
}
var _1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, Jh = g.forwardRef(
  function({
    onClick: a,
    discover: s = "render",
    prefetch: i = "none",
    relative: o,
    reloadDocument: u,
    replace: f,
    unstable_mask: m,
    state: y,
    target: p,
    to: b,
    preventScrollReset: v,
    viewTransition: S,
    unstable_defaultShouldRevalidate: w,
    ...j
  }, C) {
    let { basename: M, navigator: T, unstable_useTransitions: O } = g.useContext(sa), R = typeof b == "string" && _1.test(b), N = s1(b, M);
    b = N.to;
    let P = wC(b, { relative: o }), Q = Ha(), ee = null;
    if (m) {
      let ie = Fc(
        m,
        [],
        Q.unstable_mask ? Q.unstable_mask.pathname : "/",
        !0
      );
      M !== "/" && (ie.pathname = ie.pathname === "/" ? M : ta([M, ie.pathname])), ee = T.createHref(ie);
    }
    let [A, I, _] = oT(
      i,
      j
    ), B = yT(b, {
      replace: f,
      unstable_mask: m,
      state: y,
      target: p,
      preventScrollReset: v,
      relative: o,
      viewTransition: S,
      unstable_defaultShouldRevalidate: w,
      unstable_useTransitions: O
    });
    function J(ie) {
      a && a(ie), ie.defaultPrevented || B(ie);
    }
    let Y = !(N.isExternal || u), X = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ g.createElement(
        "a",
        {
          ...j,
          ..._,
          href: (Y ? ee : void 0) || N.absoluteURL || P,
          onClick: Y ? J : a,
          ref: hT(C, I),
          target: p,
          "data-discover": !R && s === "render" ? "true" : void 0
        }
      )
    );
    return A && !R ? /* @__PURE__ */ g.createElement(g.Fragment, null, X, /* @__PURE__ */ g.createElement(cT, { page: P })) : X;
  }
);
Jh.displayName = "Link";
var pT = g.forwardRef(
  function({
    "aria-current": a = "page",
    caseSensitive: s = !1,
    className: i = "",
    end: o = !1,
    style: u,
    to: f,
    viewTransition: m,
    children: y,
    ...p
  }, b) {
    let v = Rl(f, { relative: p.relative }), S = Ha(), w = g.useContext(Cl), { navigator: j, basename: C } = g.useContext(sa), M = w != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    jT(v) && m === !0, T = j.encodeLocation ? j.encodeLocation(v).pathname : v.pathname, O = S.pathname, R = w && w.navigation && w.navigation.location ? w.navigation.location.pathname : null;
    s || (O = O.toLowerCase(), R = R ? R.toLowerCase() : null, T = T.toLowerCase()), R && C && (R = ra(R, C) || R);
    const N = T !== "/" && T.endsWith("/") ? T.length - 1 : T.length;
    let P = O === T || !o && O.startsWith(T) && O.charAt(N) === "/", Q = R != null && (R === T || !o && R.startsWith(T) && R.charAt(T.length) === "/"), ee = {
      isActive: P,
      isPending: Q,
      isTransitioning: M
    }, A = P ? a : void 0, I;
    typeof i == "function" ? I = i(ee) : I = [
      i,
      P ? "active" : null,
      Q ? "pending" : null,
      M ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let _ = typeof u == "function" ? u(ee) : u;
    return /* @__PURE__ */ g.createElement(
      Jh,
      {
        ...p,
        "aria-current": A,
        className: I,
        ref: b,
        style: _,
        to: f,
        viewTransition: m
      },
      typeof y == "function" ? y(ee) : y
    );
  }
);
pT.displayName = "NavLink";
var gT = g.forwardRef(
  ({
    discover: t = "render",
    fetcherKey: a,
    navigate: s,
    reloadDocument: i,
    replace: o,
    state: u,
    method: f = xc,
    action: m,
    onSubmit: y,
    relative: p,
    preventScrollReset: b,
    viewTransition: v,
    unstable_defaultShouldRevalidate: S,
    ...w
  }, j) => {
    let { unstable_useTransitions: C } = g.useContext(sa), M = ST(), T = wT(m, { relative: p }), O = f.toLowerCase() === "get" ? "get" : "post", R = typeof m == "string" && _1.test(m), N = (P) => {
      if (y && y(P), P.defaultPrevented) return;
      P.preventDefault();
      let Q = P.nativeEvent.submitter, ee = Q?.getAttribute("formmethod") || f, A = () => M(Q || P.currentTarget, {
        fetcherKey: a,
        method: ee,
        navigate: s,
        replace: o,
        state: u,
        relative: p,
        preventScrollReset: b,
        viewTransition: v,
        unstable_defaultShouldRevalidate: S
      });
      C && s !== !1 ? g.startTransition(() => A()) : A();
    };
    return /* @__PURE__ */ g.createElement(
      "form",
      {
        ref: j,
        method: O,
        action: T,
        onSubmit: i ? y : N,
        ...w,
        "data-discover": !R && t === "render" ? "true" : void 0
      }
    );
  }
);
gT.displayName = "Form";
function vT(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function M1(t) {
  let a = g.useContext(ss);
  return nt(a, vT(t)), a;
}
function yT(t, {
  target: a,
  replace: s,
  unstable_mask: i,
  state: o,
  preventScrollReset: u,
  relative: f,
  viewTransition: m,
  unstable_defaultShouldRevalidate: y,
  unstable_useTransitions: p
} = {}) {
  let b = si(), v = Ha(), S = Rl(t, { relative: f });
  return g.useCallback(
    (w) => {
      if (QC(w, a)) {
        w.preventDefault();
        let j = s !== void 0 ? s : Sa(v) === Sa(S), C = () => b(t, {
          replace: j,
          unstable_mask: i,
          state: o,
          preventScrollReset: u,
          relative: f,
          viewTransition: m,
          unstable_defaultShouldRevalidate: y
        });
        p ? g.startTransition(() => C()) : C();
      }
    },
    [
      v,
      b,
      S,
      s,
      i,
      o,
      a,
      t,
      u,
      f,
      m,
      y,
      p
    ]
  );
}
var bT = 0, xT = () => `__${String(++bT)}__`;
function ST() {
  let { router: t } = M1(
    "useSubmit"
    /* UseSubmit */
  ), { basename: a } = g.useContext(sa), s = kC(), i = t.fetch, o = t.navigate;
  return g.useCallback(
    async (u, f = {}) => {
      let { action: m, method: y, encType: p, formData: b, body: v } = WC(
        u,
        a
      );
      if (f.navigate === !1) {
        let S = f.fetcherKey || xT();
        await i(S, s, f.action || m, {
          unstable_defaultShouldRevalidate: f.unstable_defaultShouldRevalidate,
          preventScrollReset: f.preventScrollReset,
          formData: b,
          body: v,
          formMethod: f.method || y,
          formEncType: f.encType || p,
          flushSync: f.flushSync
        });
      } else
        await o(f.action || m, {
          unstable_defaultShouldRevalidate: f.unstable_defaultShouldRevalidate,
          preventScrollReset: f.preventScrollReset,
          formData: b,
          body: v,
          formMethod: f.method || y,
          formEncType: f.encType || p,
          replace: f.replace,
          state: f.state,
          fromRouteId: s,
          flushSync: f.flushSync,
          viewTransition: f.viewTransition
        });
    },
    [i, o, a, s]
  );
}
function wT(t, { relative: a } = {}) {
  let { basename: s } = g.useContext(sa), i = g.useContext(qa);
  nt(i, "useFormAction must be used inside a RouteContext");
  let [o] = i.matches.slice(-1), u = { ...Rl(t || ".", { relative: a }) }, f = Ha();
  if (t == null) {
    u.search = f.search;
    let m = new URLSearchParams(u.search), y = m.getAll("index");
    if (y.some((b) => b === "")) {
      m.delete("index"), y.filter((v) => v).forEach((v) => m.append("index", v));
      let b = m.toString();
      u.search = b ? `?${b}` : "";
    }
  }
  return (!t || t === ".") && o.route.index && (u.search = u.search ? u.search.replace(/^\?/, "?index&") : "?index"), s !== "/" && (u.pathname = u.pathname === "/" ? s : ta([s, u.pathname])), Sa(u);
}
function jT(t, { relative: a } = {}) {
  let s = g.useContext(Ph);
  nt(
    s != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: i } = M1(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), o = Rl(t, { relative: a });
  if (!s.isTransitioning)
    return !1;
  let u = ra(s.currentLocation.pathname, i) || s.currentLocation.pathname, f = ra(s.nextLocation.pathname, i) || s.nextLocation.pathname;
  return Rc(o.pathname, f) != null || Rc(o.pathname, u) != null;
}
class ii extends Error {
  constructor(a, s, i, o) {
    super(i), this.status = a, this.category = s, this.requestId = o, this.name = "ExtensionApiError";
  }
}
const ha = "/api/v1/extensions/nexus.audio.emotiontts";
async function Dt(t, a) {
  const s = t.startsWith("http") ? t : `${ha}${t}`, i = await fetch(s, {
    ...a,
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      ...a?.headers ?? {}
    }
  });
  if (!i.ok) {
    let o = null;
    try {
      o = await i.json();
    } catch {
      o = null;
    }
    throw new ii(
      i.status,
      o?.category ?? "unknown",
      o?.message ?? i.statusText,
      o?.requestId
    );
  }
  if (i.status !== 204)
    return await i.json();
}
const ET = [
  "segment_started",
  "segment_completed",
  "segment_failed",
  "run_terminal"
];
function NT(t, a, s, i = ET, o = (u) => u) {
  const u = t.startsWith("http") ? t : `${ha}${t}`, f = new EventSource(u), m = (y) => {
    if (y.data)
      try {
        const p = o(JSON.parse(y.data));
        p !== null && a(p);
      } catch {
      }
  };
  f.onmessage = m;
  for (const y of i)
    f.addEventListener(y, m);
  return f.onerror = (y) => {
    s?.(y);
  }, () => f.close();
}
async function CT() {
  return Dt("/deployments");
}
async function Zy(t) {
  return Dt(`/deployments/${t}`);
}
async function TT(t, a) {
  return Dt(`/deployments/${t}/default-voice`, {
    method: "PATCH",
    body: JSON.stringify({ voiceAssetId: a })
  });
}
async function Jy(t) {
  return Dt(`/mappings?deploymentId=${encodeURIComponent(t)}`);
}
async function Wh(t, a) {
  return Dt("/mappings", {
    method: "POST",
    body: JSON.stringify({ ...a, deploymentId: t })
  });
}
async function Qs(t, a, s) {
  return Dt(
    `/mappings/${a}?deploymentId=${encodeURIComponent(t)}`,
    {
      method: "PATCH",
      body: JSON.stringify(s)
    }
  );
}
async function A1(t, a) {
  await Dt(
    `/mappings/${a}?deploymentId=${encodeURIComponent(t)}`,
    { method: "DELETE" }
  );
}
async function RT(t) {
  return Dt(`/mappings/export?deploymentId=${encodeURIComponent(t)}`);
}
async function _T(t, a, s = "error") {
  return Dt("/mappings/import", {
    method: "POST",
    body: JSON.stringify({ targetDeploymentId: t, mappings: a, conflictStrategy: s })
  });
}
function MT(t) {
  return typeof t == "object" && t !== null ? t : null;
}
function mr(t, ...a) {
  for (const s of a) {
    const i = t[s];
    if (typeof i == "string") return i;
  }
}
function Wy(t, ...a) {
  for (const s of a) {
    const i = t[s];
    if (typeof i == "number") return i;
  }
}
function AT(t, ...a) {
  for (const s of a) {
    const i = t[s];
    if (typeof i == "boolean") return i;
  }
}
function kT(t) {
  const a = MT(t);
  if (!a) return null;
  const s = mr(a, "type");
  if (!s) return null;
  const i = mr(a, "runId", "run_id"), o = Wy(a, "globalIndex", "global_index"), u = mr(a, "utteranceId", "utterance_id");
  switch (s) {
    case "segment_started":
      return i === void 0 || o === void 0 ? null : { type: s, runId: i, globalIndex: o, utteranceId: u };
    case "segment_completed":
      return i === void 0 || o === void 0 ? null : {
        type: s,
        runId: i,
        globalIndex: o,
        utteranceId: u,
        durationMs: Wy(a, "durationMs", "duration_ms") ?? 0,
        cacheHit: AT(a, "cacheHit", "cache_hit") ?? !1,
        audioArtifactRef: mr(a, "audioArtifactRef", "audio_artifact_ref")
      };
    case "segment_failed":
      return i === void 0 || o === void 0 ? null : {
        type: s,
        runId: i,
        globalIndex: o,
        utteranceId: u,
        failureCategory: mr(a, "failureCategory", "failure_category") ?? "error",
        failureDetail: mr(a, "failureDetail", "failure_detail") ?? ""
      };
    case "run_terminal": {
      if (i === void 0) return null;
      const f = mr(a, "status") ?? "completed", m = mr(a, "exportArtifactRef", "export_artifact_ref") ?? null;
      return { type: s, runId: i, status: f, exportArtifactRef: m };
    }
    default:
      return null;
  }
}
async function DT(t, a = {}) {
  const s = new URLSearchParams();
  a.limit && s.set("limit", String(a.limit)), a.status && s.set("status", a.status);
  const i = s.toString(), o = i ? `?${i}` : "";
  return Dt(`/deployments/${t}/runs${o}`);
}
async function k1(t, a) {
  return Dt(`/deployments/${t}/runs`, {
    method: "POST",
    body: JSON.stringify(a)
  });
}
async function zT(t, a) {
  return Promise.all(a.map((s) => k1(t, s)));
}
function OT(t, a) {
  if (t.length === 0) return [];
  const s = Math.min(Math.max(Math.floor(a), 1), t.length), i = Math.floor(t.length / s), o = t.length % s, u = [];
  let f = 0;
  for (let m = 0; m < s; m += 1) {
    const y = i + (m < o ? 1 : 0);
    u.push(t.slice(f, f + y)), f += y;
  }
  return u;
}
async function em(t, a) {
  return Dt(`/deployments/${t}/runs/${a}`);
}
async function e0(t, a) {
  return Dt(`/deployments/${t}/runs/${a}/cancel`, { method: "POST" });
}
async function D1(t, a) {
  return Dt(`/deployments/${t}/runs/${a}/resume`, {
    method: "POST",
    body: "{}"
  });
}
async function LT(t, a) {
  return Dt(`/deployments/${t}/runs/test-line`, {
    method: "POST",
    body: JSON.stringify(a)
  });
}
function Ef(t, a, s, i) {
  let o = () => {
  }, u = !1;
  return o = NT(
    `/deployments/${t}/runs/${a}/progress`,
    (f) => {
      s(f), f.type === "run_terminal" && !u && (u = !0, o());
    },
    i,
    void 0,
    kT
  ), o;
}
async function ei(t) {
  return Dt(`/voice-assets?deploymentId=${encodeURIComponent(t)}`);
}
async function Mc(t, a, s, i, o) {
  const u = new FormData();
  u.append("deploymentId", t), u.append("displayName", s), u.append("kind", i), u.append("audio", a);
  const f = await fetch(`${ha}/voice-assets`, {
    method: "POST",
    body: u
  });
  if (!f.ok)
    throw new Error(`upload failed: ${f.status}`);
  return await f.json();
}
async function $T(t, a) {
  await Dt(
    `/voice-assets/${a}?deploymentId=${encodeURIComponent(t)}`,
    { method: "DELETE" }
  );
}
async function UT(t, a, s) {
  return Dt(
    `/voice-assets/${a}?deploymentId=${encodeURIComponent(t)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ displayName: s })
    }
  );
}
function BT(t) {
  if (!t.audioArtifactRef) return null;
  const a = new URLSearchParams({ deploymentId: t.deploymentId });
  return `${ha}/voice-assets/${encodeURIComponent(t.voiceAssetId)}/audio?${a.toString()}`;
}
var IT = "mux0i60", VT = "mux0i61", qT = "mux0i62", HT = "mux0i63";
function Xc({ count: t = "0", title: a, hint: s }) {
  return /* @__PURE__ */ c.jsxs("div", { className: IT, children: [
    /* @__PURE__ */ c.jsx("span", { className: VT, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ c.jsx("h3", { className: qT, children: a }),
    s ? /* @__PURE__ */ c.jsx("p", { className: HT, children: s }) : null
  ] });
}
var FT = { raised: "zwn3011 zwn3010", muted: "zwn3012 zwn3010" }, PT = { none: "zwn3013", subtle: "zwn3014", raised: "zwn3015" }, YT = { compact: "zwn3016", comfortable: "zwn3017", airy: "zwn3018" }, GT = "zwn3019";
function Ia({
  tone: t = "raised",
  density: a = "comfortable",
  elevation: s = "subtle",
  as: i = "section",
  children: o,
  className: u,
  style: f,
  ...m
}) {
  const y = [FT[t], YT[a], PT[s], u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx(i, { className: y, style: f, "data-elevation": s, ...m, children: o });
}
function KT({ children: t, className: a }) {
  const s = [GT, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: s, children: t });
}
var ts = "vrkn5p0", XT = "_93p6291", QT = "_93p6292", ZT = "_93p6293", JT = "_93p6294", WT = "_93p6295", eR = "_93p6296", tR = "_93p6297", nR = "_93p6298", aR = "_93p6299", rR = "_93p629a", sR = "_93p629b", iR = "_93p629c", lR = "_93p629d", oR = "_93p629e";
const cR = "nexus-host-navigate";
function uR(t) {
  return `#/deployments/${encodeURIComponent(t)}`;
}
function dR(t, a) {
  if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey)
    return;
  t.preventDefault();
  const s = {
    kind: "deployment-detail",
    deploymentId: a
  };
  window.dispatchEvent(
    new CustomEvent(cR, {
      detail: s
    })
  );
}
function fR() {
  const { deployments: t } = _l(), a = t.length === 1 ? "deployment" : "deployments";
  return /* @__PURE__ */ c.jsxs("main", { className: XT, children: [
    /* @__PURE__ */ c.jsxs("header", { className: QT, children: [
      /* @__PURE__ */ c.jsx("p", { className: ZT, children: "EmotionTTS · Dialogue synthesis" }),
      /* @__PURE__ */ c.jsxs("h1", { className: JT, children: [
        "Direct your characters.",
        /* @__PURE__ */ c.jsx("br", {}),
        "Hear them perform."
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: WT, children: "Paste a script, map each speaker to a voice, tune emotion per line. The DAG handles synthesis, caching, and export — you focus on the take." }),
      /* @__PURE__ */ c.jsxs("p", { className: eR, children: [
        /* @__PURE__ */ c.jsx("span", { className: tR, children: t.length }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          a,
          " ready"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs(
      Ia,
      {
        density: "airy",
        elevation: "raised",
        className: nR,
        "aria-labelledby": "deployments-section-list",
        children: [
          /* @__PURE__ */ c.jsx("h2", { id: "deployments-section-list", className: ts, children: "01 / Deployments" }),
          t.length === 0 ? /* @__PURE__ */ c.jsx(
            Xc,
            {
              title: "No deployments yet.",
              hint: "Host shell → Extensions → EmotionTTS → New"
            }
          ) : /* @__PURE__ */ c.jsx("ul", { className: aR, children: t.map((s) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs(
            "a",
            {
              href: uR(s.deploymentId),
              onClick: (i) => dR(i, s.deploymentId),
              className: rR,
              children: [
                /* @__PURE__ */ c.jsx("span", { className: sR, "aria-hidden": "true", children: hR(s.displayName) }),
                /* @__PURE__ */ c.jsxs("span", { children: [
                  /* @__PURE__ */ c.jsx("span", { className: iR, children: s.displayName }),
                  /* @__PURE__ */ c.jsx("span", { className: lR, children: s.deploymentId })
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: oR, "aria-hidden": "true", children: "→" })
              ]
            }
          ) }, s.deploymentId)) })
        ]
      }
    )
  ] });
}
function hR(t) {
  const a = t.trim();
  return a ? a.slice(0, 1).toUpperCase() : "·";
}
var tm = Jx();
const mR = /* @__PURE__ */ Zx(tm);
function pR(t) {
  if (typeof document > "u") return;
  let a = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
  s.type = "text/css", a.appendChild(s), s.styleSheet ? s.styleSheet.cssText = t : s.appendChild(document.createTextNode(t));
}
const gR = (t) => {
  switch (t) {
    case "success":
      return bR;
    case "info":
      return SR;
    case "warning":
      return xR;
    case "error":
      return wR;
    default:
      return null;
  }
}, vR = Array(12).fill(0), yR = ({ visible: t, className: a }) => /* @__PURE__ */ we.createElement("div", {
  className: [
    "sonner-loading-wrapper",
    a
  ].filter(Boolean).join(" "),
  "data-visible": t
}, /* @__PURE__ */ we.createElement("div", {
  className: "sonner-spinner"
}, vR.map((s, i) => /* @__PURE__ */ we.createElement("div", {
  className: "sonner-loading-bar",
  key: `spinner-bar-${i}`
})))), bR = /* @__PURE__ */ we.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ we.createElement("path", {
  fillRule: "evenodd",
  d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
  clipRule: "evenodd"
})), xR = /* @__PURE__ */ we.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ we.createElement("path", {
  fillRule: "evenodd",
  d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
  clipRule: "evenodd"
})), SR = /* @__PURE__ */ we.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ we.createElement("path", {
  fillRule: "evenodd",
  d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
  clipRule: "evenodd"
})), wR = /* @__PURE__ */ we.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ we.createElement("path", {
  fillRule: "evenodd",
  d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
  clipRule: "evenodd"
})), jR = /* @__PURE__ */ we.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: "12",
  height: "12",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /* @__PURE__ */ we.createElement("line", {
  x1: "18",
  y1: "6",
  x2: "6",
  y2: "18"
}), /* @__PURE__ */ we.createElement("line", {
  x1: "6",
  y1: "6",
  x2: "18",
  y2: "18"
})), ER = () => {
  const [t, a] = we.useState(document.hidden);
  return we.useEffect(() => {
    const s = () => {
      a(document.hidden);
    };
    return document.addEventListener("visibilitychange", s), () => window.removeEventListener("visibilitychange", s);
  }, []), t;
};
let oh = 1;
class NR {
  constructor() {
    this.subscribe = (a) => (this.subscribers.push(a), () => {
      const s = this.subscribers.indexOf(a);
      this.subscribers.splice(s, 1);
    }), this.publish = (a) => {
      this.subscribers.forEach((s) => s(a));
    }, this.addToast = (a) => {
      this.publish(a), this.toasts = [
        ...this.toasts,
        a
      ];
    }, this.create = (a) => {
      var s;
      const { message: i, ...o } = a, u = typeof a?.id == "number" || ((s = a.id) == null ? void 0 : s.length) > 0 ? a.id : oh++, f = this.toasts.find((y) => y.id === u), m = a.dismissible === void 0 ? !0 : a.dismissible;
      return this.dismissedToasts.has(u) && this.dismissedToasts.delete(u), f ? this.toasts = this.toasts.map((y) => y.id === u ? (this.publish({
        ...y,
        ...a,
        id: u,
        title: i
      }), {
        ...y,
        ...a,
        id: u,
        dismissible: m,
        title: i
      }) : y) : this.addToast({
        title: i,
        ...o,
        dismissible: m,
        id: u
      }), u;
    }, this.dismiss = (a) => (a ? (this.dismissedToasts.add(a), requestAnimationFrame(() => this.subscribers.forEach((s) => s({
      id: a,
      dismiss: !0
    })))) : this.toasts.forEach((s) => {
      this.subscribers.forEach((i) => i({
        id: s.id,
        dismiss: !0
      }));
    }), a), this.message = (a, s) => this.create({
      ...s,
      message: a
    }), this.error = (a, s) => this.create({
      ...s,
      message: a,
      type: "error"
    }), this.success = (a, s) => this.create({
      ...s,
      type: "success",
      message: a
    }), this.info = (a, s) => this.create({
      ...s,
      type: "info",
      message: a
    }), this.warning = (a, s) => this.create({
      ...s,
      type: "warning",
      message: a
    }), this.loading = (a, s) => this.create({
      ...s,
      type: "loading",
      message: a
    }), this.promise = (a, s) => {
      if (!s)
        return;
      let i;
      s.loading !== void 0 && (i = this.create({
        ...s,
        promise: a,
        type: "loading",
        message: s.loading,
        description: typeof s.description != "function" ? s.description : void 0
      }));
      const o = Promise.resolve(a instanceof Function ? a() : a);
      let u = i !== void 0, f;
      const m = o.then(async (p) => {
        if (f = [
          "resolve",
          p
        ], we.isValidElement(p))
          u = !1, this.create({
            id: i,
            type: "default",
            message: p
          });
        else if (TR(p) && !p.ok) {
          u = !1;
          const v = typeof s.error == "function" ? await s.error(`HTTP error! status: ${p.status}`) : s.error, S = typeof s.description == "function" ? await s.description(`HTTP error! status: ${p.status}`) : s.description, j = typeof v == "object" && !we.isValidElement(v) ? v : {
            message: v
          };
          this.create({
            id: i,
            type: "error",
            description: S,
            ...j
          });
        } else if (p instanceof Error) {
          u = !1;
          const v = typeof s.error == "function" ? await s.error(p) : s.error, S = typeof s.description == "function" ? await s.description(p) : s.description, j = typeof v == "object" && !we.isValidElement(v) ? v : {
            message: v
          };
          this.create({
            id: i,
            type: "error",
            description: S,
            ...j
          });
        } else if (s.success !== void 0) {
          u = !1;
          const v = typeof s.success == "function" ? await s.success(p) : s.success, S = typeof s.description == "function" ? await s.description(p) : s.description, j = typeof v == "object" && !we.isValidElement(v) ? v : {
            message: v
          };
          this.create({
            id: i,
            type: "success",
            description: S,
            ...j
          });
        }
      }).catch(async (p) => {
        if (f = [
          "reject",
          p
        ], s.error !== void 0) {
          u = !1;
          const b = typeof s.error == "function" ? await s.error(p) : s.error, v = typeof s.description == "function" ? await s.description(p) : s.description, w = typeof b == "object" && !we.isValidElement(b) ? b : {
            message: b
          };
          this.create({
            id: i,
            type: "error",
            description: v,
            ...w
          });
        }
      }).finally(() => {
        u && (this.dismiss(i), i = void 0), s.finally == null || s.finally.call(s);
      }), y = () => new Promise((p, b) => m.then(() => f[0] === "reject" ? b(f[1]) : p(f[1])).catch(b));
      return typeof i != "string" && typeof i != "number" ? {
        unwrap: y
      } : Object.assign(i, {
        unwrap: y
      });
    }, this.custom = (a, s) => {
      const i = s?.id || oh++;
      return this.create({
        jsx: a(i),
        id: i,
        ...s
      }), i;
    }, this.getActiveToasts = () => this.toasts.filter((a) => !this.dismissedToasts.has(a.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}
const Mn = new NR(), CR = (t, a) => {
  const s = a?.id || oh++;
  return Mn.addToast({
    title: t,
    ...a,
    id: s
  }), s;
}, TR = (t) => t && typeof t == "object" && "ok" in t && typeof t.ok == "boolean" && "status" in t && typeof t.status == "number", RR = CR, _R = () => Mn.toasts, MR = () => Mn.getActiveToasts(), mn = Object.assign(RR, {
  success: Mn.success,
  info: Mn.info,
  warning: Mn.warning,
  error: Mn.error,
  custom: Mn.custom,
  message: Mn.message,
  promise: Mn.promise,
  dismiss: Mn.dismiss,
  loading: Mn.loading
}, {
  getHistory: _R,
  getToasts: MR
});
pR("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Xo(t) {
  return t.label !== void 0;
}
const AR = 3, kR = "24px", DR = "16px", t0 = 4e3, zR = 356, OR = 14, LR = 45, $R = 200;
function xa(...t) {
  return t.filter(Boolean).join(" ");
}
function UR(t) {
  const [a, s] = t.split("-"), i = [];
  return a && i.push(a), s && i.push(s), i;
}
const BR = (t) => {
  var a, s, i, o, u, f, m, y, p;
  const { invert: b, toast: v, unstyled: S, interacting: w, setHeights: j, visibleToasts: C, heights: M, index: T, toasts: O, expanded: R, removeToast: N, defaultRichColors: P, closeButton: Q, style: ee, cancelButtonStyle: A, actionButtonStyle: I, className: _ = "", descriptionClassName: B = "", duration: J, position: Y, gap: X, expandByDefault: ie, classNames: k, icons: q, closeButtonAriaLabel: $ = "Close toast" } = t, [W, me] = we.useState(null), [D, te] = we.useState(null), [ne, G] = we.useState(!1), [U, ae] = we.useState(!1), [ce, ye] = we.useState(!1), [Re, ot] = we.useState(!1), [Ne, We] = we.useState(!1), [Be, Pe] = we.useState(0), [sn, qt] = we.useState(0), Mt = we.useRef(v.duration || J || t0), Ce = we.useRef(null), Ve = we.useRef(null), dt = T === 0, At = T + 1 <= C, Xe = v.type, at = v.dismissible !== !1, vt = v.className || "", Se = v.descriptionClassName || "", Le = we.useMemo(() => M.findIndex((ge) => ge.toastId === v.id) || 0, [
    M,
    v.id
  ]), Fe = we.useMemo(() => {
    var ge;
    return (ge = v.closeButton) != null ? ge : Q;
  }, [
    v.closeButton,
    Q
  ]), rt = we.useMemo(() => v.duration || J || t0, [
    v.duration,
    J
  ]), xt = we.useRef(0), Tt = we.useRef(0), kn = we.useRef(0), Sn = we.useRef(null), [pn, Pt] = Y.split("-"), zt = we.useMemo(() => M.reduce((ge, Ye, F) => F >= Le ? ge : ge + Ye.height, 0), [
    M,
    Le
  ]), It = ER(), Dn = v.invert || b, zn = Xe === "loading";
  Tt.current = we.useMemo(() => Le * X + zt, [
    Le,
    zt
  ]), we.useEffect(() => {
    Mt.current = rt;
  }, [
    rt
  ]), we.useEffect(() => {
    G(!0);
  }, []), we.useEffect(() => {
    const ge = Ve.current;
    if (ge) {
      const Ye = ge.getBoundingClientRect().height;
      return qt(Ye), j((F) => [
        {
          toastId: v.id,
          height: Ye,
          position: v.position
        },
        ...F
      ]), () => j((F) => F.filter((pe) => pe.toastId !== v.id));
    }
  }, [
    j,
    v.id
  ]), we.useLayoutEffect(() => {
    if (!ne) return;
    const ge = Ve.current, Ye = ge.style.height;
    ge.style.height = "auto";
    const F = ge.getBoundingClientRect().height;
    ge.style.height = Ye, qt(F), j((pe) => pe.find((_e) => _e.toastId === v.id) ? pe.map((_e) => _e.toastId === v.id ? {
      ..._e,
      height: F
    } : _e) : [
      {
        toastId: v.id,
        height: F,
        position: v.position
      },
      ...pe
    ]);
  }, [
    ne,
    v.title,
    v.description,
    j,
    v.id,
    v.jsx,
    v.action,
    v.cancel
  ]);
  const cn = we.useCallback(() => {
    ae(!0), Pe(Tt.current), j((ge) => ge.filter((Ye) => Ye.toastId !== v.id)), setTimeout(() => {
      N(v);
    }, $R);
  }, [
    v,
    N,
    j,
    Tt
  ]);
  we.useEffect(() => {
    if (v.promise && Xe === "loading" || v.duration === 1 / 0 || v.type === "loading") return;
    let ge;
    return R || w || It ? (() => {
      if (kn.current < xt.current) {
        const pe = (/* @__PURE__ */ new Date()).getTime() - xt.current;
        Mt.current = Mt.current - pe;
      }
      kn.current = (/* @__PURE__ */ new Date()).getTime();
    })() : (() => {
      Mt.current !== 1 / 0 && (xt.current = (/* @__PURE__ */ new Date()).getTime(), ge = setTimeout(() => {
        v.onAutoClose == null || v.onAutoClose.call(v, v), cn();
      }, Mt.current));
    })(), () => clearTimeout(ge);
  }, [
    R,
    w,
    v,
    Xe,
    It,
    cn
  ]), we.useEffect(() => {
    v.delete && (cn(), v.onDismiss == null || v.onDismiss.call(v, v));
  }, [
    cn,
    v.delete
  ]);
  function wn() {
    var ge;
    if (q?.loading) {
      var Ye;
      return /* @__PURE__ */ we.createElement("div", {
        className: xa(k?.loader, v == null || (Ye = v.classNames) == null ? void 0 : Ye.loader, "sonner-loader"),
        "data-visible": Xe === "loading"
      }, q.loading);
    }
    return /* @__PURE__ */ we.createElement(yR, {
      className: xa(k?.loader, v == null || (ge = v.classNames) == null ? void 0 : ge.loader),
      visible: Xe === "loading"
    });
  }
  const ue = v.icon || q?.[Xe] || gR(Xe);
  var Me, je;
  return /* @__PURE__ */ we.createElement("li", {
    tabIndex: 0,
    ref: Ve,
    className: xa(_, vt, k?.toast, v == null || (a = v.classNames) == null ? void 0 : a.toast, k?.default, k?.[Xe], v == null || (s = v.classNames) == null ? void 0 : s[Xe]),
    "data-sonner-toast": "",
    "data-rich-colors": (Me = v.richColors) != null ? Me : P,
    "data-styled": !(v.jsx || v.unstyled || S),
    "data-mounted": ne,
    "data-promise": !!v.promise,
    "data-swiped": Ne,
    "data-removed": U,
    "data-visible": At,
    "data-y-position": pn,
    "data-x-position": Pt,
    "data-index": T,
    "data-front": dt,
    "data-swiping": ce,
    "data-dismissible": at,
    "data-type": Xe,
    "data-invert": Dn,
    "data-swipe-out": Re,
    "data-swipe-direction": D,
    "data-expanded": !!(R || ie && ne),
    "data-testid": v.testId,
    style: {
      "--index": T,
      "--toasts-before": T,
      "--z-index": O.length - T,
      "--offset": `${U ? Be : Tt.current}px`,
      "--initial-height": ie ? "auto" : `${sn}px`,
      ...ee,
      ...v.style
    },
    onDragEnd: () => {
      ye(!1), me(null), Sn.current = null;
    },
    onPointerDown: (ge) => {
      ge.button !== 2 && (zn || !at || (Ce.current = /* @__PURE__ */ new Date(), Pe(Tt.current), ge.target.setPointerCapture(ge.pointerId), ge.target.tagName !== "BUTTON" && (ye(!0), Sn.current = {
        x: ge.clientX,
        y: ge.clientY
      })));
    },
    onPointerUp: () => {
      var ge, Ye, F;
      if (Re || !at) return;
      Sn.current = null;
      const pe = Number(((ge = Ve.current) == null ? void 0 : ge.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0), $e = Number(((Ye = Ve.current) == null ? void 0 : Ye.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0), _e = (/* @__PURE__ */ new Date()).getTime() - ((F = Ce.current) == null ? void 0 : F.getTime()), Ke = W === "x" ? pe : $e, St = Math.abs(Ke) / _e;
      if (Math.abs(Ke) >= LR || St > 0.11) {
        Pe(Tt.current), v.onDismiss == null || v.onDismiss.call(v, v), te(W === "x" ? pe > 0 ? "right" : "left" : $e > 0 ? "down" : "up"), cn(), ot(!0);
        return;
      } else {
        var wt, z;
        (wt = Ve.current) == null || wt.style.setProperty("--swipe-amount-x", "0px"), (z = Ve.current) == null || z.style.setProperty("--swipe-amount-y", "0px");
      }
      We(!1), ye(!1), me(null);
    },
    onPointerMove: (ge) => {
      var Ye, F, pe;
      if (!Sn.current || !at || ((Ye = window.getSelection()) == null ? void 0 : Ye.toString().length) > 0) return;
      const _e = ge.clientY - Sn.current.y, Ke = ge.clientX - Sn.current.x;
      var St;
      const wt = (St = t.swipeDirections) != null ? St : UR(Y);
      !W && (Math.abs(Ke) > 1 || Math.abs(_e) > 1) && me(Math.abs(Ke) > Math.abs(_e) ? "x" : "y");
      let z = {
        x: 0,
        y: 0
      };
      const H = (Z) => 1 / (1.5 + Math.abs(Z) / 20);
      if (W === "y") {
        if (wt.includes("top") || wt.includes("bottom"))
          if (wt.includes("top") && _e < 0 || wt.includes("bottom") && _e > 0)
            z.y = _e;
          else {
            const Z = _e * H(_e);
            z.y = Math.abs(Z) < Math.abs(_e) ? Z : _e;
          }
      } else if (W === "x" && (wt.includes("left") || wt.includes("right")))
        if (wt.includes("left") && Ke < 0 || wt.includes("right") && Ke > 0)
          z.x = Ke;
        else {
          const Z = Ke * H(Ke);
          z.x = Math.abs(Z) < Math.abs(Ke) ? Z : Ke;
        }
      (Math.abs(z.x) > 0 || Math.abs(z.y) > 0) && We(!0), (F = Ve.current) == null || F.style.setProperty("--swipe-amount-x", `${z.x}px`), (pe = Ve.current) == null || pe.style.setProperty("--swipe-amount-y", `${z.y}px`);
    }
  }, Fe && !v.jsx && Xe !== "loading" ? /* @__PURE__ */ we.createElement("button", {
    "aria-label": $,
    "data-disabled": zn,
    "data-close-button": !0,
    onClick: zn || !at ? () => {
    } : () => {
      cn(), v.onDismiss == null || v.onDismiss.call(v, v);
    },
    className: xa(k?.closeButton, v == null || (i = v.classNames) == null ? void 0 : i.closeButton)
  }, (je = q?.close) != null ? je : jR) : null, (Xe || v.icon || v.promise) && v.icon !== null && (q?.[Xe] !== null || v.icon) ? /* @__PURE__ */ we.createElement("div", {
    "data-icon": "",
    className: xa(k?.icon, v == null || (o = v.classNames) == null ? void 0 : o.icon)
  }, v.promise || v.type === "loading" && !v.icon ? v.icon || wn() : null, v.type !== "loading" ? ue : null) : null, /* @__PURE__ */ we.createElement("div", {
    "data-content": "",
    className: xa(k?.content, v == null || (u = v.classNames) == null ? void 0 : u.content)
  }, /* @__PURE__ */ we.createElement("div", {
    "data-title": "",
    className: xa(k?.title, v == null || (f = v.classNames) == null ? void 0 : f.title)
  }, v.jsx ? v.jsx : typeof v.title == "function" ? v.title() : v.title), v.description ? /* @__PURE__ */ we.createElement("div", {
    "data-description": "",
    className: xa(B, Se, k?.description, v == null || (m = v.classNames) == null ? void 0 : m.description)
  }, typeof v.description == "function" ? v.description() : v.description) : null), /* @__PURE__ */ we.isValidElement(v.cancel) ? v.cancel : v.cancel && Xo(v.cancel) ? /* @__PURE__ */ we.createElement("button", {
    "data-button": !0,
    "data-cancel": !0,
    style: v.cancelButtonStyle || A,
    onClick: (ge) => {
      Xo(v.cancel) && at && (v.cancel.onClick == null || v.cancel.onClick.call(v.cancel, ge), cn());
    },
    className: xa(k?.cancelButton, v == null || (y = v.classNames) == null ? void 0 : y.cancelButton)
  }, v.cancel.label) : null, /* @__PURE__ */ we.isValidElement(v.action) ? v.action : v.action && Xo(v.action) ? /* @__PURE__ */ we.createElement("button", {
    "data-button": !0,
    "data-action": !0,
    style: v.actionButtonStyle || I,
    onClick: (ge) => {
      Xo(v.action) && (v.action.onClick == null || v.action.onClick.call(v.action, ge), !ge.defaultPrevented && cn());
    },
    className: xa(k?.actionButton, v == null || (p = v.classNames) == null ? void 0 : p.actionButton)
  }, v.action.label) : null);
};
function n0() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const t = document.documentElement.getAttribute("dir");
  return t === "auto" || !t ? window.getComputedStyle(document.documentElement).direction : t;
}
function IR(t, a) {
  const s = {};
  return [
    t,
    a
  ].forEach((i, o) => {
    const u = o === 1, f = u ? "--mobile-offset" : "--offset", m = u ? DR : kR;
    function y(p) {
      [
        "top",
        "right",
        "bottom",
        "left"
      ].forEach((b) => {
        s[`${f}-${b}`] = typeof p == "number" ? `${p}px` : p;
      });
    }
    typeof i == "number" || typeof i == "string" ? y(i) : typeof i == "object" ? [
      "top",
      "right",
      "bottom",
      "left"
    ].forEach((p) => {
      i[p] === void 0 ? s[`${f}-${p}`] = m : s[`${f}-${p}`] = typeof i[p] == "number" ? `${i[p]}px` : i[p];
    }) : y(m);
  }), s;
}
const VR = /* @__PURE__ */ we.forwardRef(function(a, s) {
  const { id: i, invert: o, position: u = "bottom-right", hotkey: f = [
    "altKey",
    "KeyT"
  ], expand: m, closeButton: y, className: p, offset: b, mobileOffset: v, theme: S = "light", richColors: w, duration: j, style: C, visibleToasts: M = AR, toastOptions: T, dir: O = n0(), gap: R = OR, icons: N, containerAriaLabel: P = "Notifications" } = a, [Q, ee] = we.useState([]), A = we.useMemo(() => i ? Q.filter((ne) => ne.toasterId === i) : Q.filter((ne) => !ne.toasterId), [
    Q,
    i
  ]), I = we.useMemo(() => Array.from(new Set([
    u
  ].concat(A.filter((ne) => ne.position).map((ne) => ne.position)))), [
    A,
    u
  ]), [_, B] = we.useState([]), [J, Y] = we.useState(!1), [X, ie] = we.useState(!1), [k, q] = we.useState(S !== "system" ? S : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), $ = we.useRef(null), W = f.join("+").replace(/Key/g, "").replace(/Digit/g, ""), me = we.useRef(null), D = we.useRef(!1), te = we.useCallback((ne) => {
    ee((G) => {
      var U;
      return (U = G.find((ae) => ae.id === ne.id)) != null && U.delete || Mn.dismiss(ne.id), G.filter(({ id: ae }) => ae !== ne.id);
    });
  }, []);
  return we.useEffect(() => Mn.subscribe((ne) => {
    if (ne.dismiss) {
      requestAnimationFrame(() => {
        ee((G) => G.map((U) => U.id === ne.id ? {
          ...U,
          delete: !0
        } : U));
      });
      return;
    }
    setTimeout(() => {
      mR.flushSync(() => {
        ee((G) => {
          const U = G.findIndex((ae) => ae.id === ne.id);
          return U !== -1 ? [
            ...G.slice(0, U),
            {
              ...G[U],
              ...ne
            },
            ...G.slice(U + 1)
          ] : [
            ne,
            ...G
          ];
        });
      });
    });
  }), [
    Q
  ]), we.useEffect(() => {
    if (S !== "system") {
      q(S);
      return;
    }
    if (S === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? q("dark") : q("light")), typeof window > "u") return;
    const ne = window.matchMedia("(prefers-color-scheme: dark)");
    try {
      ne.addEventListener("change", ({ matches: G }) => {
        q(G ? "dark" : "light");
      });
    } catch {
      ne.addListener(({ matches: U }) => {
        try {
          q(U ? "dark" : "light");
        } catch (ae) {
          console.error(ae);
        }
      });
    }
  }, [
    S
  ]), we.useEffect(() => {
    Q.length <= 1 && Y(!1);
  }, [
    Q
  ]), we.useEffect(() => {
    const ne = (G) => {
      var U;
      if (f.every((ye) => G[ye] || G.code === ye)) {
        var ce;
        Y(!0), (ce = $.current) == null || ce.focus();
      }
      G.code === "Escape" && (document.activeElement === $.current || (U = $.current) != null && U.contains(document.activeElement)) && Y(!1);
    };
    return document.addEventListener("keydown", ne), () => document.removeEventListener("keydown", ne);
  }, [
    f
  ]), we.useEffect(() => {
    if ($.current)
      return () => {
        me.current && (me.current.focus({
          preventScroll: !0
        }), me.current = null, D.current = !1);
      };
  }, [
    $.current
  ]), // Remove item from normal navigation flow, only available via hotkey
  /* @__PURE__ */ we.createElement("section", {
    ref: s,
    "aria-label": `${P} ${W}`,
    tabIndex: -1,
    "aria-live": "polite",
    "aria-relevant": "additions text",
    "aria-atomic": "false",
    suppressHydrationWarning: !0
  }, I.map((ne, G) => {
    var U;
    const [ae, ce] = ne.split("-");
    return A.length ? /* @__PURE__ */ we.createElement("ol", {
      key: ne,
      dir: O === "auto" ? n0() : O,
      tabIndex: -1,
      ref: $,
      className: p,
      "data-sonner-toaster": !0,
      "data-sonner-theme": k,
      "data-y-position": ae,
      "data-x-position": ce,
      style: {
        "--front-toast-height": `${((U = _[0]) == null ? void 0 : U.height) || 0}px`,
        "--width": `${zR}px`,
        "--gap": `${R}px`,
        ...C,
        ...IR(b, v)
      },
      onBlur: (ye) => {
        D.current && !ye.currentTarget.contains(ye.relatedTarget) && (D.current = !1, me.current && (me.current.focus({
          preventScroll: !0
        }), me.current = null));
      },
      onFocus: (ye) => {
        ye.target instanceof HTMLElement && ye.target.dataset.dismissible === "false" || D.current || (D.current = !0, me.current = ye.relatedTarget);
      },
      onMouseEnter: () => Y(!0),
      onMouseMove: () => Y(!0),
      onMouseLeave: () => {
        X || Y(!1);
      },
      onDragEnd: () => Y(!1),
      onPointerDown: (ye) => {
        ye.target instanceof HTMLElement && ye.target.dataset.dismissible === "false" || ie(!0);
      },
      onPointerUp: () => ie(!1)
    }, A.filter((ye) => !ye.position && G === 0 || ye.position === ne).map((ye, Re) => {
      var ot, Ne;
      return /* @__PURE__ */ we.createElement(BR, {
        key: ye.id,
        icons: N,
        index: Re,
        toast: ye,
        defaultRichColors: w,
        duration: (ot = T?.duration) != null ? ot : j,
        className: T?.className,
        descriptionClassName: T?.descriptionClassName,
        invert: o,
        visibleToasts: M,
        closeButton: (Ne = T?.closeButton) != null ? Ne : y,
        interacting: X,
        position: ne,
        style: T?.style,
        unstyled: T?.unstyled,
        classNames: T?.classNames,
        cancelButtonStyle: T?.cancelButtonStyle,
        actionButtonStyle: T?.actionButtonStyle,
        closeButtonAriaLabel: T?.closeButtonAriaLabel,
        removeToast: te,
        toasts: A.filter((We) => We.position == ye.position),
        heights: _.filter((We) => We.position == ye.position),
        setHeights: B,
        expandByDefault: m,
        gap: R,
        expanded: J,
        swipeDirections: a.swipeDirections
      });
    })) : null;
  }));
}), a0 = 32, r0 = -30, s0 = -6, i0 = 0.5, l0 = 2, o0 = -24, c0 = 24, u0 = -12, d0 = 12, f0 = -12, h0 = 12, m0 = -60, p0 = -20;
class ti extends Error {
  constructor(a, s) {
    super(s), this.currentDigest = a, this.name = "StaleDigestError";
  }
}
async function z1(t, a, s, i = {}) {
  const o = `/voice-assets/${encodeURIComponent(t)}/edit?deploymentId=${encodeURIComponent(a)}`, u = `${ha}${o}`, f = await fetch(u, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(s),
    ...i.signal ? { signal: i.signal } : {}
  });
  if (f.status === 409) {
    const m = await f.json().catch(() => null), y = m?.error?.current_digest ?? "", p = m?.error?.message ?? "Edit chain has changed in another tab. Reload to continue.";
    throw new ti(y, p);
  }
  if (!f.ok)
    throw new Error(await Qc(f, "apply"));
  return await f.json();
}
async function qR(t, a, s, i, o = {}) {
  const u = `/deployments/${encodeURIComponent(t)}/runs/${encodeURIComponent(a)}/utterances/${encodeURIComponent(s)}/edit`, f = `${ha}${u}`, m = await fetch(f, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(i),
    ...o.signal ? { signal: o.signal } : {}
  });
  if (m.status === 409) {
    const y = await m.json().catch(() => null), p = y?.error?.current_digest ?? "", b = y?.error?.message ?? "Edit chain has changed in another tab. Reload to continue.";
    throw new ti(p, b);
  }
  if (!m.ok)
    throw new Error(await Qc(m, "apply"));
  return await m.json();
}
async function HR(t, a, s = {}) {
  const i = `${ha}/voice-assets/${encodeURIComponent(t)}/edit?deploymentId=${encodeURIComponent(a)}`, o = await fetch(i, {
    method: "DELETE",
    ...s.signal ? { signal: s.signal } : {}
  });
  if (!o.ok && o.status !== 204)
    throw new Error(`clear edit failed: ${o.status}`);
}
async function FR(t, a, s, i = {}) {
  const o = `${ha}/voice-assets/${encodeURIComponent(t)}/edit/preview?deploymentId=${encodeURIComponent(a)}`, u = await fetch(o, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "audio/wav, audio/mpeg" },
    body: JSON.stringify({ chain: s }),
    ...i.signal ? { signal: i.signal } : {}
  });
  if (!u.ok)
    throw new Error(await Qc(u, "preview"));
  return u.blob();
}
async function wc(t, a, s, i = 50, o = {}) {
  const u = `${ha}/audit/${encodeURIComponent(a)}/${encodeURIComponent(s)}?deploymentId=${encodeURIComponent(t)}&limit=${encodeURIComponent(String(i))}`, f = await fetch(u, {
    method: "GET",
    headers: { accept: "application/json" },
    ...o.signal ? { signal: o.signal } : {}
  });
  if (!f.ok)
    throw new Error(await Qc(f, "audit fetch"));
  return await f.json();
}
function An() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 26).toUpperCase();
}
function O1(t, a) {
  if (t.version !== 1)
    return { message: "Unsupported chain version." };
  if (t.ops.length > a0)
    return {
      message: `Chain exceeds the maximum of ${a0} operations.`
    };
  for (const s of t.ops) {
    const i = PR(s, a);
    if (i) return i;
  }
  return null;
}
function PR(t, a) {
  switch (t.mode) {
    case "trim":
    case "crop":
    case "mute":
      return YR(t.id, t.start_ms, t.end_ms, a);
    case "normalize":
      return t.target_lufs < r0 || t.target_lufs > s0 ? {
        opId: t.id,
        message: `Normalize target must be between ${r0} and ${s0} LUFS.`
      } : null;
    case "speed":
      return t.factor < i0 || t.factor > l0 ? {
        opId: t.id,
        message: `Speed factor must be between ${i0}× and ${l0}×.`
      } : null;
    case "fade_in":
    case "fade_out":
      return t.duration_ms < 1 ? { opId: t.id, message: "Fade duration must be at least 1 ms." } : null;
    case "gain":
      return t.gain_db < o0 || t.gain_db > c0 ? {
        opId: t.id,
        message: `Volume must be between ${o0} and ${c0} dB.`
      } : null;
    case "eq3":
      for (const [s, i] of [
        ["low_db", t.low_db],
        ["mid_db", t.mid_db],
        ["high_db", t.high_db]
      ])
        if (i < u0 || i > d0)
          return {
            opId: t.id,
            message: `EQ ${s} must be between ${u0} and ${d0} dB.`
          };
      return null;
    case "pitch_shift":
      return t.semitones < f0 || t.semitones > h0 ? {
        opId: t.id,
        message: `Pitch must be between ${f0} and ${h0} semitones.`
      } : null;
    case "silence_strip":
      return t.threshold_db < m0 || t.threshold_db > p0 ? {
        opId: t.id,
        message: `Silence threshold must be between ${m0} and ${p0} dB.`
      } : null;
    default:
      return {
        message: "Unknown edit op mode in chain — refusing to apply."
      };
  }
}
function YR(t, a, s, i) {
  return a < 0 ? { opId: t, message: "Start must be ≥ 0 ms." } : s <= a ? { opId: t, message: "End must be greater than start." } : i > 0 && s > i ? { opId: t, message: "End extends past source duration." } : null;
}
async function Qc(t, a) {
  const s = await t.json().catch(() => null);
  return s?.error?.message ?? s?.message ?? `${a} failed: ${t.status}`;
}
var GR = "g5r6d10", KR = "g5r6d11", XR = "g5r6d12", QR = "g5r6d13", ZR = "g5r6d14", JR = "g5r6d15", WR = "g5r6d1a", e_ = "g5r6d1b", t_ = "g5r6d1c", n_ = "g5r6d1d", a_ = "g5r6d1e", r_ = "g5r6d1g", s_ = "g5r6d1h", i_ = "g5r6d1i", l_ = "g5r6d1j", o_ = "g5r6d1k", c_ = "g5r6d1l", u_ = "g5r6d1m", d_ = "g5r6d1n", f_ = "g5r6d1o", g0 = "g5r6d1p", h_ = "g5r6d1q", m_ = "g5r6d1r", p_ = "g5r6d1s", g_ = "g5r6d1t", v_ = "g5r6d1u", v0 = "g5r6d1v", y0 = "g5r6d1w", y_ = "g5r6d1x", b_ = "g5r6d1y", xr = "g5r6d1z", x_ = "g5r6d110", b0 = "g5r6d111", S_ = "g5r6d112", w_ = "g5r6d113", pr = "g5r6d114", j_ = "g5r6d119", E_ = "a6ki8u0", N_ = "a6ki8u1", C_ = "a6ki8u2", T_ = "a6ki8u3", R_ = "a6ki8u4", __ = "a6ki8u5", M_ = "a6ki8u6", Nf = "a6ki8u7", A_ = "a6ki8u8", k_ = "a6ki8u9", D_ = "a6ki8ua", z_ = "a6ki8ub", O_ = "a6ki8uc", L_ = "a6ki8ud", $_ = "a6ki8ue", U_ = "a6ki8uf", B_ = "a6ki8ug", I_ = "a6ki8uh", V_ = "_1lguv7x0", q_ = "_1lguv7x1", H_ = "_1lguv7x2", F_ = "_1lguv7x3", P_ = "_1lguv7x4", x0 = "_1lguv7x5", Y_ = "_1lguv7x6", G_ = "_1lguv7x7", K_ = "_1lguv7x8", X_ = "_1lguv7x9", Q_ = "_1lguv7xa", Z_ = "_1lguv7xb", J_ = "_1lguv7xc", S0 = "_1lguv7xd", W_ = "_1lguv7xe", eM = "_1lguv7xf", tM = "_1lguv7xg", nM = "_1lguv7xh", L1 = { primary: "_4ydn541 _4ydn540", secondary: "_4ydn542 _4ydn540", ghost: "_4ydn543 _4ydn540", danger: "_4ydn544 _4ydn540", warning: "_4ydn545 _4ydn540" }, $1 = { xs: "_4ydn546", sm: "_4ydn547", md: "_4ydn548", lg: "_4ydn549" }, aM = { xs: "_4ydn54a", sm: "_4ydn54b", md: "_4ydn54c", lg: "_4ydn54d" }, rM = "_4ydn54f";
function Ze({
  variant: t = "primary",
  size: a = "md",
  type: s = "button",
  loading: i = !1,
  iconOnly: o = !1,
  disabled: u,
  children: f,
  className: m,
  style: y,
  ...p
}) {
  const b = [
    L1[t],
    $1[a],
    o ? aM[a] : null,
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: s,
      className: b,
      style: y,
      disabled: i || u,
      "aria-busy": i || void 0,
      ...p,
      children: [
        i ? /* @__PURE__ */ c.jsx("span", { className: rM, "aria-hidden": "true" }) : null,
        f
      ]
    }
  );
}
const sM = 28;
function iM(t) {
  if (!t) return 1;
  let a = 0;
  for (let s = 0; s < Math.min(t.length, 12); s++)
    a = a * 33 + t.charCodeAt(s) >>> 0;
  return a || 1;
}
function lM(t, a) {
  const s = new Array(a);
  let i = t;
  for (let o = 0; o < a; o++) {
    i = (i * 9301 + 49297) % 233280;
    const u = i / 233280, f = Math.min(1, o / 6, (a - o) / 6);
    s[o] = Math.max(0.18, f * (0.32 + u * 0.68));
  }
  return s;
}
function oM(t) {
  if (t == null) return "—";
  const a = Math.max(0, Math.round(t / 1e3)), s = Math.floor(a / 60), i = a % 60;
  return `${s}:${i.toString().padStart(2, "0")}`;
}
function cM(t) {
  return t ? `${(t / 1e3).toFixed(t % 1e3 === 0 ? 0 : 1)} kHz` : "—";
}
function uM({
  asset: t,
  presentation: a,
  usedBy: s,
  isPlaying: i,
  onTogglePlay: o,
  onRename: u,
  onCopyName: f,
  onDelete: m,
  onCreateCharacter: y,
  onPlaybackEnded: p
}) {
  const [b, v] = g.useState(!1), [S, w] = g.useState(t.displayName), [j, C] = g.useState(!1), [M, T] = g.useState(t.displayName), O = g.useRef(null), R = g.useRef(null), N = g.useMemo(() => iM(t.contentSha256), [t.contentSha256]), P = g.useMemo(() => lM(N, sM), [N]), Q = g.useMemo(() => BT(t), [t]);
  g.useEffect(() => {
    w(t.displayName);
  }, [t.displayName]), g.useEffect(() => {
    const Y = O.current;
    Y && (i && Q ? Y.play().catch(() => {
    }) : (Y.pause(), Y.currentTime = 0));
  }, [i, Q]);
  const ee = async () => {
    const Y = S.trim();
    if (!Y || Y === t.displayName) {
      v(!1), w(t.displayName);
      return;
    }
    try {
      await u(Y);
    } finally {
      v(!1);
    }
  }, A = () => {
    T(t.displayName), C(!0);
  }, I = () => {
    const Y = M.trim();
    if (!Y) {
      R.current?.focus();
      return;
    }
    C(!1), y?.(Y);
  }, _ = () => {
    C(!1);
  }, B = () => {
    M.trim() ? I() : _();
  }, J = `${oM(t.durationMs)} · ${cM(t.sampleRate)}`;
  return /* @__PURE__ */ c.jsxs("article", { className: V_, "data-playing": i ? "true" : "false", children: [
    /* @__PURE__ */ c.jsxs("header", { className: q_, children: [
      /* @__PURE__ */ c.jsx("span", { className: H_, "data-kind": a, "aria-hidden": "true", children: a === "upload" ? "▣" : "★" }),
      /* @__PURE__ */ c.jsxs("div", { className: F_, children: [
        b ? /* @__PURE__ */ c.jsx(
          "input",
          {
            className: x0,
            value: S,
            autoFocus: !0,
            onChange: (Y) => w(Y.target.value),
            onBlur: () => {
              ee();
            },
            onKeyDown: (Y) => {
              Y.key === "Enter" ? (Y.preventDefault(), Y.currentTarget.blur()) : Y.key === "Escape" && (v(!1), w(t.displayName));
            },
            "aria-label": `Rename ${t.displayName}`
          }
        ) : /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: P_,
            onDoubleClick: () => v(!0),
            title: "Double-click to rename",
            children: t.displayName
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: Y_, children: J })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: G_, "data-kind": a, children: a === "upload" ? "UPLOADED" : "PRESET" })
    ] }),
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: K_,
        "data-playing": i ? "true" : "false",
        disabled: Q == null,
        title: Q ? "Preview" : "Preview unavailable",
        onClick: o,
        "aria-label": i ? "Pause preview" : "Play preview",
        children: [
          /* @__PURE__ */ c.jsx("span", { className: X_, "aria-hidden": "true", children: i ? "❚❚" : "▶" }),
          /* @__PURE__ */ c.jsx("span", { className: Q_, "aria-hidden": "true", children: P.map((Y, X) => /* @__PURE__ */ c.jsx("span", { className: Z_, style: { height: `${Math.round(Y * 100)}%` } }, X)) })
        ]
      }
    ),
    /* @__PURE__ */ c.jsx("footer", { className: J_, children: j ? /* @__PURE__ */ c.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, width: "100%" }, children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          ref: R,
          className: x0,
          style: { flex: 1, minWidth: 0 },
          value: M,
          autoFocus: !0,
          placeholder: "Character name",
          onChange: (Y) => T(Y.target.value),
          onFocus: (Y) => Y.currentTarget.select(),
          onBlur: B,
          onKeyDown: (Y) => {
            Y.key === "Enter" ? (Y.preventDefault(), I()) : Y.key === "Escape" && _();
          },
          "aria-label": "New character name"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "ghost",
          size: "xs",
          iconOnly: !0,
          title: "Add character",
          "aria-label": "Confirm add character",
          onMouseDown: (Y) => Y.preventDefault(),
          onClick: I,
          children: "✓"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "ghost",
          size: "xs",
          iconOnly: !0,
          title: "Cancel",
          "aria-label": "Cancel add character",
          onMouseDown: (Y) => Y.preventDefault(),
          onClick: _,
          children: "✕"
        }
      )
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      s.length > 0 ? /* @__PURE__ */ c.jsxs("span", { className: S0, children: [
        /* @__PURE__ */ c.jsx("span", { children: "used by" }),
        s.map((Y) => /* @__PURE__ */ c.jsx(
          "span",
          {
            className: W_,
            style: { color: Y.color, borderColor: Y.color },
            children: Y.characterName
          },
          Y.characterName
        ))
      ] }) : /* @__PURE__ */ c.jsx("span", { className: S0, children: "unassigned" }),
      /* @__PURE__ */ c.jsxs("span", { className: eM, children: [
        y && /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "xs",
            iconOnly: !0,
            title: "Create character from this voice",
            "aria-label": "Create character from this voice",
            onClick: A,
            children: "＋"
          }
        ),
        /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "xs",
            iconOnly: !0,
            title: "Rename",
            "aria-label": "Rename voice",
            onClick: () => v(!0),
            children: "✎"
          }
        ),
        /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "xs",
            iconOnly: !0,
            title: "Copy name",
            "aria-label": "Copy voice name",
            onClick: f,
            children: "⧉"
          }
        ),
        m && /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "xs",
            iconOnly: !0,
            className: tM,
            title: "Delete",
            "aria-label": "Delete voice",
            onClick: m,
            children: "✕"
          }
        )
      ] })
    ] }) }),
    Q && /* @__PURE__ */ c.jsx(
      "audio",
      {
        ref: O,
        src: Q,
        preload: "none",
        className: nM,
        onEnded: p
      }
    )
  ] });
}
var dM = "_17eol302", fM = "_17eol303", hM = "_17eol304", mM = "_17eol305", pM = "_17eol306", gM = "_17eol307", Qo = "_17eol308", vM = "_17eol309", yM = "_17eol30a", bM = "_17eol30b", xM = "_17eol30c", SM = "_17eol30d", w0 = "_17eol30e", wM = "_17eol30g";
function jM() {
  if (typeof MediaRecorder > "u")
    return { mime: "audio/webm", ext: "webm" };
  const t = [
    { mime: "audio/webm;codecs=opus", ext: "webm" },
    { mime: "audio/webm", ext: "webm" },
    { mime: "audio/ogg;codecs=opus", ext: "ogg" },
    { mime: "audio/mp4", ext: "m4a" }
  ];
  for (const a of t)
    if (MediaRecorder.isTypeSupported(a.mime)) return a;
  return { mime: "", ext: "webm" };
}
function EM(t) {
  const a = Math.max(0, Math.floor(t / 1e3)), s = Math.floor(a / 60), i = a % 60;
  return `${s}:${i.toString().padStart(2, "0")}`;
}
function NM({
  open: t,
  defaultName: a,
  onClose: s,
  onSubmit: i
}) {
  const [o, u] = g.useState("idle"), [f, m] = g.useState(null), [y, p] = g.useState(0), [b, v] = g.useState(null), [S, w] = g.useState(a), [j, C] = g.useState(!1), M = g.useRef(null), T = g.useRef(null), O = g.useRef([]), R = g.useRef(0), N = g.useRef(null), P = g.useRef(null), Q = g.useRef({ mime: "audio/webm", ext: "webm" }), ee = g.useRef(null), A = g.useRef(null), I = g.useRef(null);
  g.useEffect(() => {
    if (t)
      return I.current = document.activeElement ?? null, requestAnimationFrame(() => {
        ee.current?.scrollIntoView({ behavior: "smooth", block: "center" }), A.current?.focus();
      }), () => {
        I.current?.focus?.();
      };
  }, [t]), g.useEffect(() => {
    if (!t) return;
    const q = ($) => {
      $.key === "Escape" && s();
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [t, s]);
  const _ = g.useCallback(
    (q) => {
      if (q.key !== "Tab") return;
      const $ = ee.current;
      if (!$) return;
      const W = $.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (W.length === 0) return;
      const me = W[0], D = W[W.length - 1], te = document.activeElement;
      q.shiftKey ? (te === me || te === $) && (q.preventDefault(), D.focus()) : te === D && (q.preventDefault(), me.focus());
    },
    []
  ), B = g.useCallback(() => {
    if (T.current) {
      for (const q of T.current.getTracks()) q.stop();
      T.current = null;
    }
    N.current != null && (window.clearInterval(N.current), N.current = null);
  }, []), J = g.useCallback(() => {
    B(), b && URL.revokeObjectURL(b), v(null), O.current = [], P.current = null, p(0), m(null), u("idle");
  }, [b, B]);
  if (g.useEffect(() => {
    t || (J(), w(a));
  }, [t, a, J]), g.useEffect(() => () => {
    B(), b && URL.revokeObjectURL(b);
  }, [b, B]), !t) return null;
  const Y = async () => {
    m(null), u("preparing");
    try {
      const q = await navigator.mediaDevices.getUserMedia({ audio: !0 });
      T.current = q;
      const $ = jM();
      Q.current = $;
      const W = $.mime ? new MediaRecorder(q, { mimeType: $.mime }) : new MediaRecorder(q);
      M.current = W, O.current = [], W.ondataavailable = (me) => {
        me.data && me.data.size > 0 && O.current.push(me.data);
      }, W.onstop = () => {
        const me = $.mime || "audio/webm", D = new Blob(O.current, { type: me }), te = new File([D], `${S || a || "recording"}.${$.ext}`, {
          type: me
        });
        P.current = te;
        const ne = URL.createObjectURL(D);
        v(ne), u("ready"), B();
      }, W.start(), R.current = Date.now(), p(0), N.current = window.setInterval(() => {
        p(Date.now() - R.current);
      }, 200), u("recording");
    } catch (q) {
      const $ = q instanceof Error ? q.message : "could not access microphone";
      m($), u($.toLowerCase().includes("denied") ? "denied" : "error"), B();
    }
  }, X = () => {
    const q = M.current;
    q && q.state !== "inactive" && q.stop(), N.current != null && (window.clearInterval(N.current), N.current = null);
  }, ie = async () => {
    const q = P.current;
    if (!q) return;
    const $ = (S || a).trim();
    if (!$) {
      m("Name cannot be empty");
      return;
    }
    C(!0);
    try {
      await i(q, $), s();
    } catch (W) {
      m(W instanceof Error ? W.message : "upload failed");
    } finally {
      C(!1);
    }
  }, k = o === "recording" ? "REC" : o === "ready" ? "OK" : o === "preparing" ? "..." : "MIC";
  return /* @__PURE__ */ c.jsx("div", { className: dM, role: "presentation", onClick: s, children: /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: ee,
      className: fM,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "mic-recorder-heading",
      onClick: (q) => q.stopPropagation(),
      onKeyDown: _,
      tabIndex: -1,
      children: [
        /* @__PURE__ */ c.jsx("h2", { id: "mic-recorder-heading", className: hM, children: "Record reference audio" }),
        /* @__PURE__ */ c.jsx("p", { className: mM, children: "Speak the reference line into your microphone. 4–30 seconds is recommended for clean conditioning." }),
        /* @__PURE__ */ c.jsx(
          "span",
          {
            className: pM,
            "data-state": o === "recording" ? "recording" : o === "ready" ? "ready" : "idle",
            "aria-hidden": "true",
            children: k
          }
        ),
        /* @__PURE__ */ c.jsx("div", { className: xM, "aria-live": "polite", children: EM(y) }),
        /* @__PURE__ */ c.jsxs("div", { className: gM, children: [
          (o === "idle" || o === "denied" || o === "error") && /* @__PURE__ */ c.jsxs(
            "button",
            {
              ref: A,
              type: "button",
              className: Qo,
              "data-tone": "danger",
              onClick: () => {
                Y();
              },
              children: [
                /* @__PURE__ */ c.jsx("span", { className: w0, "aria-hidden": "true" }),
                "Record"
              ]
            }
          ),
          o === "preparing" && /* @__PURE__ */ c.jsx("button", { type: "button", className: Qo, disabled: !0, children: "Starting…" }),
          o === "recording" && /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "button",
              className: Qo,
              "data-tone": "danger",
              "data-active": "true",
              onClick: X,
              children: [
                /* @__PURE__ */ c.jsx("span", { className: w0, "aria-hidden": "true" }),
                "Stop"
              ]
            }
          ),
          o === "ready" && /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: Qo,
              onClick: () => {
                J();
              },
              children: "↺ Re-record"
            }
          )
        ] }),
        b && /* @__PURE__ */ c.jsx("audio", { className: SM, src: b, controls: !0, preload: "auto" }),
        /* @__PURE__ */ c.jsxs("label", { className: vM, children: [
          /* @__PURE__ */ c.jsx("span", { children: "Voice name" }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              className: yM,
              value: S,
              onChange: (q) => w(q.target.value),
              placeholder: a
            }
          )
        ] }),
        f && /* @__PURE__ */ c.jsx("div", { className: bM, children: f }),
        /* @__PURE__ */ c.jsxs("div", { className: wM, children: [
          /* @__PURE__ */ c.jsx(Ze, { variant: "ghost", size: "md", onClick: s, disabled: j, children: "Cancel" }),
          /* @__PURE__ */ c.jsx(
            Ze,
            {
              variant: "primary",
              size: "md",
              onClick: () => {
                ie();
              },
              disabled: o !== "ready" || j,
              loading: j,
              children: j ? "Saving…" : "Save voice"
            }
          )
        ] })
      ]
    }
  ) });
}
function CM({
  deploymentId: t,
  voiceAssets: a,
  mappings: s,
  characterColors: i,
  onVoiceAssetsChange: o,
  onCreateCharacterFromVoice: u
}) {
  const [f, m] = g.useState(""), [y, p] = g.useState("all"), [b, v] = g.useState(!1), [S, w] = g.useState(null), [j, C] = g.useState(!1), [M, T] = g.useState(!1), O = g.useRef(null), R = g.useCallback(
    (X) => "upload",
    []
  ), N = g.useMemo(() => {
    const X = f.trim().toLowerCase();
    return a.filter((ie) => {
      const k = R(ie);
      return !(y === "uploaded" && k !== "upload" || y === "preset" && k !== "preset" || X && !ie.displayName.toLowerCase().includes(X));
    });
  }, [a, f, y, R]), P = g.useMemo(
    () => a.filter((X) => R(X) === "upload").length,
    [a, R]
  ), Q = g.useCallback(
    (X) => {
      const ie = [], k = /* @__PURE__ */ new Set();
      for (const q of s)
        q.speakerVoiceAssetId === X && (k.has(q.characterName) || (k.add(q.characterName), ie.push({
          characterName: q.characterName,
          // audit-allow: hex — neon decorative palette per design lang
          color: i[q.characterName] ?? "#ba9eff"
        })));
      return ie;
    },
    [s, i]
  ), ee = g.useCallback(
    async (X) => {
      const ie = Array.from(X).slice(0, 8);
      if (ie.length !== 0) {
        T(!0);
        try {
          const k = [];
          for (const q of ie) {
            if (!q.type.startsWith("audio/") && !/\.(wav|mp3|flac|ogg|m4a|webm)$/i.test(q.name)) {
              mn.error(`${q.name}: not an audio file`);
              continue;
            }
            const $ = q.name.replace(/\.[^.]+$/, "");
            try {
              const W = await Mc(t, q, $, "speaker");
              k.push(W), mn.success(`Added ${W.displayName}`);
            } catch (W) {
              mn.error(W instanceof Error ? W.message : `${q.name}: upload failed`);
            }
          }
          k.length > 0 && o([...k, ...a]);
        } finally {
          T(!1);
        }
      }
    },
    [t, a, o]
  ), A = (X) => {
    X.preventDefault(), v(!1), X.dataTransfer?.files && ee(X.dataTransfer.files);
  }, I = g.useCallback(async () => {
    const X = window.prompt("Paste an audio URL (https://…)");
    if (X)
      try {
        const ie = await fetch(X);
        if (!ie.ok) throw new Error(`fetch failed: ${ie.status}`);
        const k = await ie.blob(), q = X.split("/").pop()?.split("?")[0] ?? "voice.wav", $ = new File([k], q, { type: k.type || "audio/wav" });
        await ee([$]);
      } catch (ie) {
        mn.error(ie instanceof Error ? ie.message : "could not fetch URL");
      }
  }, [ee]), _ = g.useCallback(
    async (X, ie) => {
      try {
        const k = await UT(t, X, ie);
        o(
          a.map((q) => q.voiceAssetId === X ? k : q)
        ), mn.success(`Renamed to ${k.displayName}`);
      } catch (k) {
        mn.error(k instanceof Error ? k.message : "rename failed");
      }
    },
    [t, a, o]
  ), B = g.useCallback((X) => {
    navigator.clipboard?.writeText ? (navigator.clipboard.writeText(X), mn.success("Copied name")) : mn.error("Clipboard unavailable");
  }, []), J = g.useCallback(
    async (X) => {
      if (window.confirm(`Delete "${X.displayName}"? Mappings using it will reset.`))
        try {
          await $T(t, X.voiceAssetId), o(a.filter((k) => k.voiceAssetId !== X.voiceAssetId)), mn.success(`Deleted ${X.displayName}`);
        } catch (k) {
          mn.error(k instanceof Error ? k.message : "delete failed");
        }
    },
    [t, a, o]
  );
  return /* @__PURE__ */ c.jsxs("div", { className: E_, children: [
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: N_,
        "data-over": b ? "true" : "false",
        onDragOver: (X) => {
          X.preventDefault(), v(!0);
        },
        onDragLeave: () => v(!1),
        onDrop: A,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: C_, "aria-hidden": "true", children: "⇪" }),
          /* @__PURE__ */ c.jsxs("div", { className: T_, children: [
            /* @__PURE__ */ c.jsxs("div", { className: R_, children: [
              "Drop reference audio to add a voice",
              /* @__PURE__ */ c.jsx("span", { className: __, children: ".wav · .mp3 · .flac · .ogg · 4–30s recommended" })
            ] }),
            /* @__PURE__ */ c.jsxs("div", { className: M_, children: [
              "or",
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: Nf,
                  onClick: () => O.current?.click(),
                  children: "browse files"
                }
              ),
              "·",
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: Nf,
                  onClick: () => {
                    I();
                  },
                  children: "paste URL"
                }
              ),
              "·",
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: Nf,
                  onClick: () => C(!0),
                  children: "record from mic"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            Ze,
            {
              variant: "primary",
              size: "md",
              disabled: M,
              loading: M,
              onClick: () => O.current?.click(),
              children: "+ Upload"
            }
          ),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              ref: O,
              type: "file",
              accept: "audio/*,.wav,.mp3,.flac,.ogg,.m4a,.webm",
              multiple: !0,
              className: I_,
              onChange: (X) => {
                X.target.files && (ee(X.target.files), X.target.value = "");
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: A_, children: [
      /* @__PURE__ */ c.jsxs("label", { className: k_, children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "⌕" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            className: D_,
            value: f,
            onChange: (X) => m(X.target.value),
            placeholder: "Search voices…",
            "aria-label": "Search voices"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: z_, role: "group", "aria-label": "Filter voices", children: [
        ["all", "All"],
        ["uploaded", "Uploaded"],
        ["preset", "Built-in"]
      ].map(([X, ie]) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: O_,
          "data-active": y === X ? "true" : "false",
          onClick: () => p(X),
          children: ie
        },
        X
      )) }),
      /* @__PURE__ */ c.jsxs("span", { className: U_, children: [
        /* @__PURE__ */ c.jsx("span", { className: B_, children: a.length }),
        " voices",
        /* @__PURE__ */ c.jsx("span", { children: "·" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          P,
          " uploaded"
        ] })
      ] })
    ] }),
    N.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: $_, children: a.length === 0 ? "No voices yet. Drop audio above or record from your microphone." : "No voices match this filter." }) : /* @__PURE__ */ c.jsx("div", { className: L_, children: N.map((X) => {
      const ie = R(X);
      return /* @__PURE__ */ c.jsx(
        uM,
        {
          asset: X,
          presentation: ie,
          usedBy: Q(X.voiceAssetId),
          isPlaying: S === X.voiceAssetId,
          onTogglePlay: () => w((k) => k === X.voiceAssetId ? null : X.voiceAssetId),
          onPlaybackEnded: () => w(null),
          onRename: (k) => _(X.voiceAssetId, k),
          onCopyName: () => B(X.displayName),
          onDelete: ie === "upload" ? () => void J(X) : void 0,
          onCreateCharacter: u ? (k) => u(X, k) : void 0
        },
        X.voiceAssetId
      );
    }) }),
    /* @__PURE__ */ c.jsx(
      NM,
      {
        open: j,
        defaultName: `Take ${a.length + 1}`,
        onClose: () => C(!1),
        onSubmit: async (X, ie) => {
          await Y(X, ie);
        }
      }
    )
  ] });
  async function Y(X, ie) {
    T(!0);
    try {
      const k = await Mc(t, X, ie, "speaker");
      o([k, ...a]), mn.success(`Recorded ${k.displayName}`);
    } catch (k) {
      throw mn.error(k instanceof Error ? k.message : "upload failed"), k;
    } finally {
      T(!1);
    }
  }
}
async function TM(t) {
  return Dt(`/presets?deploymentId=${encodeURIComponent(t)}`);
}
async function RM(t, a, s) {
  return Dt("/presets", {
    method: "POST",
    body: JSON.stringify({ deploymentId: t, presetName: a, vector: s })
  });
}
async function _M(t, a) {
  await Dt(
    `/presets/${a}?deploymentId=${encodeURIComponent(t)}`,
    { method: "DELETE" }
  );
}
var j0 = "_190jlds0", MM = "_190jlds1", AM = "_190jlds2", kM = "_190jlds3", DM = "_190jlds4", zM = "_190jlds5", OM = "_190jlds6", LM = "_190jlds7", $M = "_190jlds8", UM = "_190jlds9", E0 = "_190jldsa", BM = "_190jldsb", N0 = "_190jldsc", IM = "_190jldsd", VM = "_190jldse", qM = "_190jldsf";
function HM({
  deploymentId: t,
  targets: a,
  onRevertToIdentity: s,
  onRevertToChain: i,
  emptyHint: o
}) {
  const [u, f] = g.useState(() => qs(a[0])), [m, y] = g.useState([]), [p, b] = g.useState(!1), [v, S] = g.useState(null), [w, j] = g.useState(!1), [C, M] = g.useState(null), T = g.useMemo(
    () => a.find((N) => qs(N) === u) ?? a[0],
    [a, u]
  );
  g.useEffect(() => {
    a.length && (a.some((N) => qs(N) === u) || f(qs(a[0])));
  }, [a, u]), g.useEffect(() => {
    if (!T) {
      y([]);
      return;
    }
    let N = !1;
    return b(!0), S(null), wc(t, T.kind, T.id, 50).then((P) => {
      N || y(P.entries);
    }).catch((P) => {
      N || S(P instanceof Error ? P.message : "audit fetch failed");
    }).finally(() => {
      N || b(!1);
    }), () => {
      N = !0;
    };
  }, [t, T]);
  const O = g.useCallback(() => {
    if (!T) return;
    const N = {
      deploymentId: t,
      targetKind: T.kind,
      targetId: T.id,
      targetLabel: T.label,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      entries: m
    }, P = new Blob([JSON.stringify(N, null, 2)], {
      type: "application/json"
    }), Q = URL.createObjectURL(P), ee = document.createElement("a");
    ee.href = Q, ee.download = `audit-${T.kind}-${T.id}-${Date.now()}.json`, document.body.appendChild(ee), ee.click(), document.body.removeChild(ee), URL.revokeObjectURL(Q);
  }, [t, m, T]), R = g.useCallback(async () => {
    if (!(!T || !s) && window.confirm(
      `Revert "${T.label}" to identity (no edits)? This will write a new audit entry.`
    )) {
      j(!0);
      try {
        await s(T);
        const N = await wc(t, T.kind, T.id, 50);
        y(N.entries);
      } catch (N) {
        S(N instanceof Error ? N.message : "revert failed");
      } finally {
        j(!1);
      }
    }
  }, [t, s, T]);
  return a.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: j0, children: /* @__PURE__ */ c.jsx("p", { className: N0, children: o ?? "Audit history surfaces here once a script is parsed and at least one cast member is mapped." }) }) : /* @__PURE__ */ c.jsxs("div", { className: j0, children: [
    /* @__PURE__ */ c.jsxs("header", { className: MM, children: [
      /* @__PURE__ */ c.jsxs("div", { className: AM, children: [
        /* @__PURE__ */ c.jsx("label", { htmlFor: "audit-target-select", className: E0, children: "Target" }),
        /* @__PURE__ */ c.jsx(
          "select",
          {
            id: "audit-target-select",
            className: kM,
            value: u,
            onChange: (N) => f(N.target.value),
            children: a.map((N) => /* @__PURE__ */ c.jsxs("option", { value: qs(N), children: [
              N.kind === "voice_asset" ? "Voice asset" : "Utterance",
              " · ",
              N.label
            ] }, qs(N)))
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: DM, children: [
        /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "sm",
            onClick: O,
            disabled: m.length === 0 || p,
            children: "Export JSON"
          }
        ),
        s && /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => void R(),
            disabled: w || !T,
            children: w ? "Reverting…" : "Revert to identity"
          }
        )
      ] })
    ] }),
    v && /* @__PURE__ */ c.jsx("div", { className: VM, children: v }),
    p && !v && /* @__PURE__ */ c.jsx("div", { className: qM, "aria-live": "polite", children: "Loading edit history…" }),
    !p && !v && m.length === 0 && /* @__PURE__ */ c.jsxs("p", { className: N0, children: [
      "No edits recorded for this target yet.",
      /* @__PURE__ */ c.jsx("br", {}),
      /* @__PURE__ */ c.jsx("span", { className: IM, children: "Apply a chain in the editor to populate the history." })
    ] }),
    !p && !v && m.length > 0 && /* @__PURE__ */ c.jsx("ul", { className: zM, children: m.map((N) => {
      const P = i && T && !!N.chain_snapshot_json && N.operation_count > 0;
      return /* @__PURE__ */ c.jsxs("li", { className: OM, children: [
        /* @__PURE__ */ c.jsx("span", { className: LM, children: FM(N.recorded_at) }),
        /* @__PURE__ */ c.jsx("span", { className: $M, children: N.operation_count === 0 ? "cleared" : `${N.operation_count} ops` }),
        /* @__PURE__ */ c.jsxs("span", { className: UM, title: N.digest_after, children: [
          N.digest_after.slice(0, 12),
          "…"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: E0, children: N.actor || "—" }),
        /* @__PURE__ */ c.jsx(
          "span",
          {
            className: BM,
            style: {
              background: `color-mix(in oklab, ${N.operation_count === 0 ? "var(--error)" : "var(--accent)"} 14%, transparent)`,
              color: N.operation_count === 0 ? "var(--error)" : "var(--accent)"
            },
            children: N.digest_before === "" || !N.digest_before ? "create" : N.operation_count === 0 ? "clear" : "update"
          }
        ),
        P && /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "xs",
            disabled: w || C !== null,
            onClick: async () => {
              if (!(!T || !N.chain_snapshot_json) && !(C !== null || w) && window.confirm(
                `Replay this ${N.operation_count}-op chain on "${T.label}"? A new audit entry will be written.`
              )) {
                M(N.entry_id);
                try {
                  await i(T, N.chain_snapshot_json, N);
                  const Q = await wc(
                    t,
                    T.kind,
                    T.id,
                    50
                  );
                  y(Q.entries);
                } catch (Q) {
                  S(Q instanceof Error ? Q.message : "revert failed");
                } finally {
                  M(null);
                }
              }
            },
            children: C === N.entry_id ? "Reverting…" : "Revert →"
          }
        )
      ] }, N.entry_id);
    }) })
  ] });
}
function qs(t) {
  return t ? `${t.kind}:${t.id}` : "";
}
function FM(t) {
  const a = new Date(t);
  return Number.isNaN(a.getTime()) ? t : a.toLocaleString();
}
var PM = "_1uzgubz0", YM = "_1uzgubz1", GM = "_1uzgubz2", KM = "_1uzgubz3", XM = "_1uzgubz4", QM = "_1uzgubz5", ZM = "_1uzgubz6", JM = "_1uzgubz7", C0 = "_1uzgubz8", WM = "_1uzgubz9", U1 = "_1uzgubza", B1 = "_1uzgubzb", e2 = "_1uzgubzc", t2 = "_1uzgubzd", Zo = "_1uzgubze", Jo = "_1uzgubzf", n2 = "_1uzgubzg", a2 = "_1uzgubzh", T0 = "_1uzgubzi", R0 = "_1uzgubzj", _0 = "_1uzgubzk", M0 = "_1uzgubzl", A0 = "_1uzgubzm", r2 = "_1uzgubzn", s2 = "_1uzgubzo", i2 = "_1uzgubzp", l2 = "_1uzgubzq";
function o2({
  characterName: t,
  color: a,
  lineCount: s,
  mapping: i,
  voiceAssets: o,
  presets: u,
  active: f,
  onToggle: m,
  onAssignVoiceAsset: y,
  onAssignPreset: p,
  onUploadFile: b,
  onClearMapping: v,
  onRename: S
}) {
  const [w, j] = g.useState(!1), C = i ? o.find((R) => R.voiceAssetId === i.speakerVoiceAssetId) : null, M = i?.defaultVectorPresetId ? u.find((R) => R.presetId === i.defaultVectorPresetId) ?? null : null, T = (t[0] ?? "?").toUpperCase(), O = i !== null;
  return /* @__PURE__ */ c.jsxs("div", { className: `${PM}${f ? ` ${YM}` : ""}`, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: GM,
        onClick: m,
        "aria-expanded": f,
        children: [
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: KM,
              style: {
                background: `color-mix(in oklab, ${a} 22%, transparent)`,
                color: a
              },
              children: T
            }
          ),
          /* @__PURE__ */ c.jsxs("span", { className: XM, children: [
            /* @__PURE__ */ c.jsx("span", { className: QM, style: { color: a }, children: t }),
            /* @__PURE__ */ c.jsxs("span", { className: ZM, children: [
              s,
              " lines"
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("span", { className: JM, children: [
            C ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("span", { className: C0, children: C.displayName }),
              C.durationMs != null && /* @__PURE__ */ c.jsxs("span", { children: [
                k0(C.durationMs),
                " ·",
                " ",
                C.sampleRate ? `${C.sampleRate} Hz` : "—"
              ] })
            ] }) : M ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("span", { className: C0, children: M.presetName }),
              /* @__PURE__ */ c.jsx("span", { children: "preset" })
            ] }) : /* @__PURE__ */ c.jsx("span", { children: "no voice assigned" }),
            i?.voiceAssetChainDigest && /* @__PURE__ */ c.jsxs("span", { className: e2, children: [
              "chain · ",
              i.voiceAssetChainDigest.slice(0, 8)
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: `${WM} ${O ? U1 : B1}`,
              children: O ? "Mapped" : "Unmapped"
            }
          )
        ]
      }
    ),
    f && /* @__PURE__ */ c.jsxs("div", { className: t2, children: [
      O && s === 0 && S && /* @__PURE__ */ c.jsxs("div", { className: Zo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Jo, children: "Character name" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            defaultValue: t,
            placeholder: "Character name",
            "aria-label": "Rename character",
            style: {
              flex: 1,
              minWidth: 0,
              background: "var(--surface-floor, #0c0e10)",
              border: "1px solid rgba(70,72,74,0.4)",
              borderRadius: 8,
              color: "var(--on-surface)",
              padding: "6px 10px",
              fontFamily: "var(--font-ui)",
              fontSize: 13,
              outline: "none"
            },
            onKeyDown: (R) => {
              R.key === "Enter" && (R.preventDefault(), R.currentTarget.blur());
            },
            onBlur: (R) => {
              const N = R.target.value.trim();
              N && N !== t && S(N);
            }
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: Zo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Jo, children: "Drop new audio" }),
        /* @__PURE__ */ c.jsxs(
          "label",
          {
            className: `${n2}${w ? ` ${a2}` : ""}`,
            onDragEnter: (R) => {
              R.preventDefault(), j(!0);
            },
            onDragOver: (R) => R.preventDefault(),
            onDragLeave: () => j(!1),
            onDrop: (R) => {
              R.preventDefault(), j(!1);
              const N = R.dataTransfer.files?.[0];
              N && b && b(N);
            },
            children: [
              /* @__PURE__ */ c.jsx("span", { children: "Drop a WAV / MP3 / FLAC here, or click to browse" }),
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "file",
                  accept: "audio/*",
                  style: { display: "none" },
                  onChange: (R) => {
                    const N = R.target.files?.[0];
                    N && b && b(N);
                  }
                }
              )
            ]
          }
        )
      ] }),
      o.length > 0 && /* @__PURE__ */ c.jsxs("div", { className: Zo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Jo, children: "Reference library" }),
        /* @__PURE__ */ c.jsx("div", { className: T0, children: o.map((R) => /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: `${R0}${i?.speakerVoiceAssetId === R.voiceAssetId ? ` ${_0}` : ""}`,
            onClick: () => y(R.voiceAssetId),
            children: [
              /* @__PURE__ */ c.jsx("span", { className: M0, children: R.displayName }),
              /* @__PURE__ */ c.jsxs("span", { className: A0, children: [
                R.durationMs != null ? k0(R.durationMs) : "—",
                " ",
                "·",
                " ",
                R.sampleRate ? `${R.sampleRate} Hz` : "—"
              ] })
            ]
          },
          R.voiceAssetId
        )) })
      ] }),
      u.length > 0 && p && /* @__PURE__ */ c.jsxs("div", { className: Zo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Jo, children: "Preset voices" }),
        /* @__PURE__ */ c.jsx("div", { className: T0, children: u.map((R) => /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: `${R0}${i?.defaultVectorPresetId === R.presetId ? ` ${_0}` : ""}`,
            onClick: () => p(R.presetId),
            children: [
              /* @__PURE__ */ c.jsx("span", { className: M0, children: R.presetName }),
              /* @__PURE__ */ c.jsx("span", { className: A0, children: "preset · vector" })
            ]
          },
          R.presetId
        )) })
      ] }),
      O && v && /* @__PURE__ */ c.jsx(Ze, { variant: "ghost", size: "sm", onClick: v, children: "Clear mapping →" })
    ] })
  ] });
}
function k0(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const a = Math.round(t / 1e3), s = Math.floor(a / 60), i = a % 60;
  return `${s}:${i.toString().padStart(2, "0")}`;
}
function c2({
  unmappedCount: t,
  totalCount: a,
  children: s,
  emptyHint: i
}) {
  if (a === 0)
    return /* @__PURE__ */ c.jsx("p", { className: l2, children: i ?? "Add at least one tagged dialogue line to populate the cast." });
  const o = t === 0;
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsx("header", { className: r2, children: /* @__PURE__ */ c.jsx(
      "span",
      {
        className: `${s2} ${o ? U1 : B1}`,
        children: o ? `All ${a} mapped` : `${t} of ${a} unmapped`
      }
    ) }),
    /* @__PURE__ */ c.jsx("ul", { className: i2, children: s })
  ] });
}
async function bl() {
  return Dt("/runtime/health");
}
async function u2(t, a) {
  const s = {};
  t != null && (s.numWorkers = t), a != null && (s.warmup = a), await Dt("/runtime/start", {
    method: "POST",
    ...Object.keys(s).length > 0 ? { body: JSON.stringify(s) } : {}
  });
}
async function d2() {
  return Dt("/runtime/stop", { method: "POST" });
}
function I1(t) {
  switch (t) {
    case "not_installed":
      return "Not installed";
    case "installing":
      return "Installing";
    case "starting":
      return "Starting";
    case "ready":
      return "Ready";
    case "running":
      return "Running";
    case "stopping":
      return "Stopping";
    case "failed":
      return "Failed";
    case "stopped":
      return "Stopped";
  }
}
//! Desired concurrent-worker count for the next runtime start.
//!
let V1 = 1;
function f2() {
  return V1;
}
function D0(t) {
  V1 = Number.isFinite(t) ? Math.max(1, Math.floor(t)) : 1;
}
//! Whether the next runtime start should warm (preload models on) all active
//! workers. Default on; the header's "Preload models on start" toggle and the
let q1 = !0;
function H1() {
  return q1;
}
function h2(t) {
  q1 = t;
}
var m2 = { warning: "_1kkikih1 _1kkikih0", error: "_1kkikih2 _1kkikih0", success: "_1kkikih3 _1kkikih0" };
function Fn({
  severity: t,
  children: a,
  role: s,
  ariaLive: i,
  className: o,
  style: u
}) {
  const f = [m2[t], o].filter(Boolean).join(" "), m = s ?? (t === "error" ? "alert" : "status"), y = i ?? (t === "error" ? "assertive" : "polite");
  return /* @__PURE__ */ c.jsx("div", { className: f, role: m, "aria-live": y, style: u, children: a });
}
var F1 = { sm: "_13bb4nj2 _13bb4nj1", md: "_13bb4nj3 _13bb4nj1" }, P1 = { neutral: "_13bb4nj4", accent: "_13bb4nj5", success: "_13bb4nj6", danger: "_13bb4nj7", warning: "_13bb4nj8", secondary: "_13bb4nj9", faint: "_13bb4nja" }, p2 = "_13bb4njb";
function Nr({
  tone: t,
  size: a = "sm",
  pulse: s = !1,
  children: i,
  className: o,
  style: u,
  title: f
}) {
  const m = s && t !== "faint", y = [F1[a], P1[t], m ? p2 : null, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx("span", { className: y, style: u, title: f, children: i });
}
const g2 = 4e3;
function v2({ deployment: t }) {
  const [a, s] = g.useState(null), [i, o] = g.useState(null), [u, f] = g.useState(1), m = g.useState({ done: !1 })[0], [y, p] = g.useState(H1());
  g.useEffect(() => {
    let T = !1;
    const O = async () => {
      try {
        const N = await bl();
        T || (s(N), o(null));
      } catch (N) {
        T || o(N2(N));
      }
    };
    O();
    const R = setInterval(O, g2);
    return () => {
      T = !0, clearInterval(R);
    };
  }, []), g.useEffect(() => {
    const T = a?.workersActive;
    T != null && !m.done && (m.done = !0, f(T), D0(T));
  }, [a?.workersActive, m]);
  const b = a?.badge ?? "not_installed", v = i?.includes("model_missing") ?? !1, S = a?.workersCeiling ?? 1, w = a?.workersActive ?? 1, j = b === "ready" || b === "running" || b === "starting", C = a?.workersWarming ?? 0, M = a?.workersWarm ?? 0;
  return /* @__PURE__ */ c.jsxs("output", { className: x_, "aria-live": "polite", children: [
    /* @__PURE__ */ c.jsx("span", { className: xr, children: "Runtime" }),
    /* @__PURE__ */ c.jsx("span", { children: t.backendRuntimePreference ?? "indextts.python" }),
    /* @__PURE__ */ c.jsx("span", { className: xr, children: "Badge" }),
    /* @__PURE__ */ c.jsx(Nr, { tone: j2(b), pulse: b === "starting" || b === "installing", children: I1(b) }),
    C > 0 && /* @__PURE__ */ c.jsxs("span", { style: w2, children: [
      "Warming ",
      M,
      "/",
      w,
      "…"
    ] }),
    a && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("span", { className: xr, children: "Uptime" }),
      /* @__PURE__ */ c.jsx("span", { children: E2(a.uptimeSeconds) }),
      /* @__PURE__ */ c.jsx("span", { className: xr, children: "VRAM" }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        a.vramUsedMb,
        " / ",
        a.vramTotalMb,
        " MB"
      ] })
    ] }),
    S > 1 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("span", { className: xr, children: "Workers" }),
      /* @__PURE__ */ c.jsxs("span", { style: y2, children: [
        /* @__PURE__ */ c.jsx(
          "select",
          {
            value: u,
            "aria-label": "Concurrent workers for the next runtime start",
            onChange: (T) => {
              const O = Number(T.target.value);
              f(O), D0(O);
            },
            style: b2,
            children: Array.from({ length: S }, (T, O) => O + 1).map((T) => /* @__PURE__ */ c.jsx("option", { value: T, children: T }, T))
          }
        ),
        /* @__PURE__ */ c.jsx("span", { style: z0, children: j && u !== w ? `restart to apply · active ${w}` : `~${u}× model VRAM` })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: xr, children: "Preload" }),
      /* @__PURE__ */ c.jsxs("label", { style: x2, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "checkbox",
            checked: y,
            "aria-label": "Preload models on start",
            onChange: (T) => {
              const O = T.target.checked;
              p(O), h2(O);
            },
            style: S2
          }
        ),
        /* @__PURE__ */ c.jsx("span", { style: z0, children: "Preload models on start" })
      ] })
    ] }),
    v && /* @__PURE__ */ c.jsxs(Fn, { severity: "warning", children: [
      /* @__PURE__ */ c.jsx("strong", { children: "IndexTTS-2 model is not installed." }),
      " ",
      "Open ",
      /* @__PURE__ */ c.jsx("em", { children: "Settings → Dependencies → Install all" }),
      " to download the required artifacts, then retry."
    ] }),
    i && !v && /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: i })
  ] });
}
const y2 = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8
}, b2 = {
  height: 24,
  padding: "0 6px",
  background: "var(--surface-floor, #0c0e10)",
  border: "1px solid rgba(70,72,74,0.4)",
  borderRadius: 6,
  color: "var(--on-surface)",
  fontFamily: "var(--font-mono)",
  fontSize: 12,
  outline: "none",
  cursor: "pointer"
}, z0 = {
  fontSize: 11,
  color: "var(--on-surface-variant, #c4c7c5)"
}, x2 = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  cursor: "pointer"
}, S2 = {
  width: 14,
  height: 14,
  margin: 0,
  cursor: "pointer",
  accentColor: "var(--accent, #ba9eff)"
}, w2 = {
  fontSize: 11,
  color: "var(--on-surface-variant, #c4c7c5)",
  fontFamily: "var(--font-mono)"
};
function j2(t) {
  switch (t) {
    case "ready":
    case "running":
      return "success";
    case "starting":
    case "stopping":
    case "installing":
      return "accent";
    case "failed":
      return "danger";
    default:
      return "neutral";
  }
}
function E2(t) {
  if (t < 60) return `${t}s`;
  const a = Math.floor(t / 60);
  return a < 60 ? `${a}m ${t % 60}s` : `${Math.floor(a / 60)}h ${a % 60}m`;
}
function N2(t) {
  return t instanceof ii || t instanceof Error ? t.message : "unknown error";
}
const Ac = {
  flat: { low: 0, mid: 0, high: 0 },
  warm: { low: 3, mid: 0, high: -2 },
  bright: { low: -1, mid: 0, high: 4 },
  voice: { low: -2, mid: 3, high: 2 },
  telephone: { low: -8, mid: 6, high: -8 }
}, Zc = {
  volumeDb: 0,
  eq3: { low: 0, mid: 0, high: 0, preset: "flat" },
  speed: { mode: "audio", value: 1 },
  pitchSt: 0,
  normalize: { mode: "off", targetDbOrLufs: -16 },
  fade: { inS: 0, outS: 0, inCurve: "equal_power", outCurve: "equal_power" },
  silence: { enabled: !1, thresholdDb: -45 }
}, Va = 1e-3;
function C2(t, a, s) {
  for (const i of Object.keys(Ac)) {
    const o = Ac[i];
    if (Math.abs(o.low - t) < Va && Math.abs(o.mid - a) < Va && Math.abs(o.high - s) < Va)
      return i;
  }
  return "custom";
}
function T2(t) {
  let a = _2();
  for (const s of t.ops)
    a = R2(a, s);
  return a;
}
function R2(t, a) {
  switch (a.mode) {
    case "gain":
      return { ...t, volumeDb: a.gain_db };
    case "eq3":
      return {
        ...t,
        eq3: {
          low: a.low_db,
          mid: a.mid_db,
          high: a.high_db,
          preset: C2(a.low_db, a.mid_db, a.high_db)
        }
      };
    case "speed":
      return { ...t, speed: { mode: "audio", value: a.factor } };
    case "pitch_shift":
      return { ...t, pitchSt: a.semitones };
    case "normalize":
      return {
        ...t,
        normalize: { mode: "loudness", targetDbOrLufs: a.target_lufs }
      };
    case "fade_in":
      return {
        ...t,
        fade: { ...t.fade, inS: a.duration_ms / 1e3 }
      };
    case "fade_out":
      return {
        ...t,
        fade: { ...t.fade, outS: a.duration_ms / 1e3 }
      };
    case "silence_strip":
      return {
        ...t,
        silence: { enabled: !0, thresholdDb: a.threshold_db }
      };
    default:
      return t;
  }
}
function _2() {
  return {
    volumeDb: 0,
    eq3: { low: 0, mid: 0, high: 0, preset: "flat" },
    speed: { mode: "audio", value: 1 },
    pitchSt: 0,
    normalize: { mode: "off", targetDbOrLufs: -16 },
    fade: {
      inS: 0,
      outS: 0,
      inCurve: "equal_power",
      outCurve: "equal_power"
    },
    silence: { enabled: !1, thresholdDb: -45 }
  };
}
function Rr(t, a) {
  return t.ops.filter((s) => s.mode !== a);
}
function _r(t, a) {
  return [...t, a];
}
function M2(t, a) {
  const s = Rr(t, "gain");
  if (Math.abs(a) < Va) return { ...t, ops: s };
  const i = { id: An(), mode: "gain", gain_db: a };
  return { ...t, ops: _r(s, i) };
}
function A2(t, a, s, i) {
  const o = Rr(t, "eq3");
  if (Math.abs(a) < Va && Math.abs(s) < Va && Math.abs(i) < Va)
    return { ...t, ops: o };
  const u = {
    id: An(),
    mode: "eq3",
    low_db: a,
    mid_db: s,
    high_db: i
  };
  return { ...t, ops: _r(o, u) };
}
function k2(t, a) {
  const s = Rr(t, "speed");
  if (Math.abs(a - 1) < Va) return { ...t, ops: s };
  const i = { id: An(), mode: "speed", factor: a };
  return { ...t, ops: _r(s, i) };
}
function D2(t, a) {
  const s = Rr(t, "pitch_shift");
  if (Math.abs(a) < Va) return { ...t, ops: s };
  const i = {
    id: An(),
    mode: "pitch_shift",
    semitones: a
  };
  return { ...t, ops: _r(s, i) };
}
function z2(t, a, s) {
  const i = Rr(t, "normalize");
  if (a === "off") return { ...t, ops: i };
  const o = {
    id: An(),
    mode: "normalize",
    target_lufs: s
  };
  return { ...t, ops: _r(i, o) };
}
function O2(t, a) {
  const s = Rr(t, "fade_in");
  if (a <= 0) return { ...t, ops: s };
  const i = {
    id: An(),
    mode: "fade_in",
    duration_ms: Math.round(a * 1e3)
  };
  return { ...t, ops: _r(s, i) };
}
function L2(t, a) {
  const s = Rr(t, "fade_out");
  if (a <= 0) return { ...t, ops: s };
  const i = {
    id: An(),
    mode: "fade_out",
    duration_ms: Math.round(a * 1e3)
  };
  return { ...t, ops: _r(s, i) };
}
function $2(t, a, s) {
  const i = Rr(t, "silence_strip");
  if (!a) return { ...t, ops: i };
  const o = {
    id: An(),
    mode: "silence_strip",
    threshold_db: s
  };
  return { ...t, ops: _r(i, o) };
}
const Y1 = /* @__PURE__ */ new Set([
  "gain",
  "eq3",
  "speed",
  "pitch_shift",
  "normalize",
  "fade_in",
  "fade_out",
  "silence_strip"
]);
function G1(t, a) {
  const s = {
    ...t,
    ops: t.ops.filter((u) => !Y1.has(u.mode))
  };
  let o = M2({ version: 1, ops: [] }, a.volumeDb);
  return o = A2(
    o,
    a.eq3.low,
    a.eq3.mid,
    a.eq3.high
  ), a.speed.mode === "audio" && (o = k2(o, a.speed.value)), o = D2(o, a.pitchSt), o = z2(
    o,
    a.normalize.mode === "off" ? "off" : "loudness",
    a.normalize.targetDbOrLufs
  ), o = O2(o, a.fade.inS), o = L2(o, a.fade.outS), o = $2(
    o,
    a.silence.enabled,
    a.silence.thresholdDb
  ), { ...s, ops: [...s.ops, ...o.ops] };
}
function K1(t) {
  const a = {
    ...t,
    ops: t.ops.filter((s) => Y1.has(s.mode))
  };
  return T2(a);
}
var U2 = "_1rsa80i0", B2 = "_1rsa80i1", I2 = "_1rsa80i2", V2 = "_1rsa80i3", q2 = "_1rsa80i4", H2 = "_1rsa80i5", F2 = "_1rsa80i6", P2 = "_1rsa80i7", Y2 = "_1rsa80i8", G2 = "_1rsa80i9";
const X1 = ["flat", "warm", "bright", "voice", "telephone"], rl = -12, Wo = 12, K2 = 0.5;
function X2(t) {
  const { low: a, mid: s, high: i, preset: o, onChange: u, disabled: f } = t, m = (p) => {
    const b = Ac[p];
    u(b.low, b.mid, b.high, p);
  }, y = (p, b) => {
    const v = { low: a, mid: s, high: i, [p]: b }, S = Z2(v.low, v.mid, v.high);
    u(v.low, v.mid, v.high, S);
  };
  return /* @__PURE__ */ c.jsxs("div", { className: U2, children: [
    /* @__PURE__ */ c.jsxs("div", { className: B2, role: "group", "aria-label": "EQ presets", children: [
      X1.map((p) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: I2,
          "data-active": o === p,
          onClick: () => m(p),
          disabled: f,
          children: p
        },
        p
      )),
      o === "custom" ? /* @__PURE__ */ c.jsx("span", { className: V2, children: "custom" }) : null
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: q2, children: [
      /* @__PURE__ */ c.jsx(
        Cf,
        {
          label: "Low",
          value: a,
          onChange: (p) => y("low", p),
          disabled: f
        }
      ),
      /* @__PURE__ */ c.jsx(
        Cf,
        {
          label: "Mid",
          value: s,
          onChange: (p) => y("mid", p),
          disabled: f
        }
      ),
      /* @__PURE__ */ c.jsx(
        Cf,
        {
          label: "High",
          value: i,
          onChange: (p) => y("high", p),
          disabled: f
        }
      )
    ] })
  ] });
}
function Cf({ label: t, value: a, onChange: s, disabled: i }) {
  const o = (a - rl) / (Wo - rl) * 100, u = g.useId();
  return /* @__PURE__ */ c.jsxs("div", { className: H2, children: [
    /* @__PURE__ */ c.jsx("label", { htmlFor: u, className: F2, children: t }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: u,
        type: "range",
        min: rl,
        max: Wo,
        step: K2,
        value: a,
        disabled: i,
        className: Y2,
        style: { "--fill": `${o}%` },
        onChange: (f) => s(Number(f.target.value)),
        "aria-valuemin": rl,
        "aria-valuemax": Wo,
        "aria-valuenow": a
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: P2, children: Q2(a) }),
    /* @__PURE__ */ c.jsxs("span", { className: G2, "aria-hidden": "true", children: [
      /* @__PURE__ */ c.jsx("span", { children: rl }),
      /* @__PURE__ */ c.jsx("span", { children: "0" }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        "+",
        Wo
      ] })
    ] })
  ] });
}
function Q2(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(1)} dB`;
}
const Tf = 1e-3;
function Z2(t, a, s) {
  for (const i of X1) {
    const o = Ac[i];
    if (Math.abs(o.low - t) < Tf && Math.abs(o.mid - a) < Tf && Math.abs(o.high - s) < Tf)
      return i;
  }
  return "custom";
}
var J2 = "_85bhwb0", W2 = "_85bhwb1", O0 = "_85bhwb2", eA = "_85bhwb3", tA = "_85bhwb4", nA = "_85bhwb5", aA = "_85bhwb6", rA = "_85bhwb7";
const ec = 0.5, Rf = 2, sA = 0.05;
function iA(t) {
  const { mode: a, value: s, supportsSynthSpeed: i, onChange: o, onReRenderAtSynthTime: u, disabled: f } = t, m = (s - ec) / (Rf - ec) * 100, y = g.useId(), p = (v) => o(v, s), b = (v) => o(a, v);
  return /* @__PURE__ */ c.jsxs("div", { className: J2, children: [
    i ? /* @__PURE__ */ c.jsxs("div", { className: W2, role: "group", "aria-label": "Speed mode", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: O0,
          "data-active": a === "audio",
          onClick: () => p("audio"),
          disabled: f,
          children: "Audio"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: O0,
          "data-active": a === "synth",
          onClick: () => p("synth"),
          disabled: f,
          children: "Synth"
        }
      )
    ] }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: eA, children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: y,
          type: "range",
          min: ec,
          max: Rf,
          step: sA,
          value: s,
          disabled: f,
          className: tA,
          style: { "--fill": `${m}%` },
          onChange: (v) => b(Number(v.target.value)),
          "aria-valuemin": ec,
          "aria-valuemax": Rf,
          "aria-valuenow": s,
          "aria-label": "Speed factor"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: nA, children: `${s.toFixed(2)}×` })
    ] }),
    a === "synth" && i ? /* @__PURE__ */ c.jsxs("div", { className: aA, children: [
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "primary",
          size: "sm",
          onClick: u,
          disabled: f || !u,
          children: "Re-render at synth-time"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: rA, children: "Synth-time speed re-runs the worker for new utterances." })
    ] }) : null
  ] });
}
var lA = "kgszk50", oA = "kgszk51", L0 = "kgszk52", cA = "kgszk53", uA = "kgszk54", Q1 = "kgszk55", dA = "kgszk56", fA = "kgszk58", nm = "kgszk59", Z1 = "kgszk5a", am = "kgszk5b", hA = "kgszk5c", mA = "kgszk5d", pA = "kgszk5e", $0 = "kgszk5f", U0 = "kgszk5g", B0 = "kgszk5h", gA = "kgszk5i", vA = "kgszk5j", yA = "kgszk5l", xl = "kgszk5m", Sl = "kgszk5n";
const bA = -24, xA = 24, SA = 0.5, wA = -12, jA = 12, EA = 0.5, NA = -30, CA = -6, TA = -12, RA = 0, tc = -60, _f = -20;
function rm(t) {
  const {
    state: a,
    onChange: s,
    supportsSynthSpeed: i,
    onReRenderAtSynthTime: o,
    onSliderFlush: u,
    pendingExecution: f = !1,
    disabled: m = !1,
    onApply: y,
    applyLabel: p = "Apply edit"
  } = t, b = (w) => {
    s({ ...a, ...w });
  }, v = kA(a), S = (w) => {
    const j = w.target;
    j && (j.tagName === "INPUT" || j.tagName === "BUTTON" || j.closest("input, button")) && u?.();
  };
  return /* @__PURE__ */ c.jsxs("div", { className: lA, onPointerDownCapture: S, children: [
    /* @__PURE__ */ c.jsxs("div", { className: oA, children: [
      v.length === 0 ? /* @__PURE__ */ c.jsx("span", { className: cA, children: "No active edits" }) : /* @__PURE__ */ c.jsxs("span", { className: L0, children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "Active:" }),
        /* @__PURE__ */ c.jsx("span", { children: v.join(" · ") })
      ] }),
      f ? /* @__PURE__ */ c.jsxs("span", { className: L0, "aria-live": "polite", children: [
        /* @__PURE__ */ c.jsx("span", { className: uA, "aria-hidden": "true" }),
        "Re-rendering"
      ] }) : null
    ] }),
    /* @__PURE__ */ c.jsx(
      I0,
      {
        label: "Volume",
        sub: "Pre-mix gain in dB",
        min: bA,
        max: xA,
        step: SA,
        format: DA,
        value: a.volumeDb,
        onChange: (w) => b({ volumeDb: w }),
        disabled: m
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sl, children: "3-band EQ" }),
      /* @__PURE__ */ c.jsx(
        X2,
        {
          low: a.eq3.low,
          mid: a.eq3.mid,
          high: a.eq3.high,
          preset: a.eq3.preset,
          disabled: m,
          onChange: (w, j, C, M) => b({ eq3: { low: w, mid: j, high: C, preset: M } })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Speed" }),
      /* @__PURE__ */ c.jsx(
        iA,
        {
          mode: a.speed.mode,
          value: a.speed.value,
          supportsSynthSpeed: i,
          ...o ? { onReRenderAtSynthTime: o } : {},
          disabled: m,
          onChange: (w, j) => b({ speed: { mode: w, value: j } })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx(
      I0,
      {
        label: "Pitch",
        sub: "Semitone shift, duration-preserving",
        min: wA,
        max: jA,
        step: EA,
        format: zA,
        value: a.pitchSt,
        onChange: (w) => b({ pitchSt: w }),
        disabled: m
      }
    ),
    /* @__PURE__ */ c.jsx(
      _A,
      {
        normalize: a.normalize,
        disabled: m,
        onChange: (w) => b({ normalize: w })
      }
    ),
    /* @__PURE__ */ c.jsx(
      MA,
      {
        inS: a.fade.inS,
        outS: a.fade.outS,
        disabled: m,
        onChange: (w, j) => b({ fade: { ...a.fade, inS: w, outS: j } })
      }
    ),
    /* @__PURE__ */ c.jsx(
      AA,
      {
        enabled: a.silence.enabled,
        thresholdDb: a.silence.thresholdDb,
        disabled: m,
        onChange: (w, j) => b({ silence: { enabled: w, thresholdDb: j } })
      }
    ),
    y ? /* @__PURE__ */ c.jsxs("div", { className: yA, children: [
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => s(Zc),
          disabled: m,
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(Ze, { variant: "primary", size: "md", onClick: y, disabled: m, children: p })
    ] }) : null
  ] });
}
function I0(t) {
  const { label: a, sub: s, min: i, max: o, step: u, format: f, value: m, onChange: y, disabled: p } = t, b = (m - i) / (o - i) * 100, v = g.useId();
  return /* @__PURE__ */ c.jsxs("div", { className: Q1, children: [
    /* @__PURE__ */ c.jsxs("div", { className: dA, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: v, className: fA, children: a }),
      /* @__PURE__ */ c.jsx("span", { className: Z1, children: s })
    ] }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: v,
        type: "range",
        min: i,
        max: o,
        step: u,
        value: m,
        disabled: p,
        className: am,
        style: { "--fill": `${b}%` },
        onChange: (S) => y(Number(S.target.value)),
        "aria-valuemin": i,
        "aria-valuemax": o,
        "aria-valuenow": m
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: nm, children: f(m) })
  ] });
}
function _A({ normalize: t, onChange: a, disabled: s }) {
  const o = t.mode === "loudness" ? { min: NA, max: CA, step: 0.5, suffix: "LUFS" } : { min: TA, max: RA, step: 0.5, suffix: "dB" }, u = OA(t.targetDbOrLufs, o.min, o.max), f = (u - o.min) / (o.max - o.min) * 100, m = (y) => {
    if (y === "off") {
      a({ mode: y, targetDbOrLufs: t.targetDbOrLufs });
      return;
    }
    if (y === "peak") {
      a({ mode: y, targetDbOrLufs: -1 });
      return;
    }
    a({ mode: y, targetDbOrLufs: -16 });
  };
  return /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
    /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Normalize" }),
    /* @__PURE__ */ c.jsx("div", { className: hA, role: "group", "aria-label": "Normalize mode", children: ["off", "peak", "loudness"].map((y) => {
      const p = y === "peak";
      return /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: mA,
          "data-active": t.mode === y,
          disabled: s || p,
          onClick: () => m(y),
          title: p ? "Peak normalize is not yet supported by the worker. Use Loudness (LUFS) instead." : void 0,
          children: [
            y,
            p ? " (soon)" : ""
          ]
        },
        y
      );
    }) }),
    t.mode !== "off" ? /* @__PURE__ */ c.jsxs("div", { className: Q1, children: [
      /* @__PURE__ */ c.jsx("span", { className: Z1, children: "Target" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: o.min,
          max: o.max,
          step: o.step,
          value: u,
          disabled: s,
          className: am,
          style: { "--fill": `${f}%` },
          onChange: (y) => a({ mode: t.mode, targetDbOrLufs: Number(y.target.value) }),
          "aria-valuemin": o.min,
          "aria-valuemax": o.max,
          "aria-valuenow": u,
          "aria-label": `Normalize target ${o.suffix}`
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { className: nm, children: [
        u.toFixed(1),
        " ",
        o.suffix
      ] })
    ] }) : null
  ] });
}
function MA({ inS: t, outS: a, onChange: s, disabled: i }) {
  const o = g.useId(), u = g.useId();
  return /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
    /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Fade" }),
    /* @__PURE__ */ c.jsxs("div", { className: pA, children: [
      /* @__PURE__ */ c.jsxs("div", { className: $0, children: [
        /* @__PURE__ */ c.jsx("label", { className: U0, htmlFor: o, children: "Fade in (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: o,
            type: "number",
            min: 0,
            step: 0.05,
            value: t,
            disabled: i,
            className: B0,
            onChange: (f) => s(Math.max(0, Number(f.target.value)), a)
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: $0, children: [
        /* @__PURE__ */ c.jsx("label", { className: U0, htmlFor: u, children: "Fade out (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: u,
            type: "number",
            min: 0,
            step: 0.05,
            value: a,
            disabled: i,
            className: B0,
            onChange: (f) => s(t, Math.max(0, Number(f.target.value)))
          }
        )
      ] })
    ] })
  ] });
}
function AA({ enabled: t, thresholdDb: a, onChange: s, disabled: i }) {
  const o = (a - tc) / (_f - tc) * 100;
  return /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
    /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Silence trim" }),
    /* @__PURE__ */ c.jsxs("div", { className: gA, children: [
      /* @__PURE__ */ c.jsxs("label", { className: vA, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "checkbox",
            checked: t,
            disabled: i,
            onChange: (u) => s(u.target.checked, a)
          }
        ),
        "Enabled"
      ] }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: tc,
          max: _f,
          step: 1,
          value: a,
          disabled: i || !t,
          className: am,
          style: { "--fill": `${o}%`, flex: 1 },
          onChange: (u) => s(t, Number(u.target.value)),
          "aria-valuemin": tc,
          "aria-valuemax": _f,
          "aria-valuenow": a,
          "aria-label": "Silence threshold dB"
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { className: nm, children: [
        a.toFixed(0),
        " dB"
      ] })
    ] })
  ] });
}
const Hs = 1e-3;
function kA(t) {
  const a = [];
  return Math.abs(t.volumeDb) >= Hs && a.push("gain"), (Math.abs(t.eq3.low) >= Hs || Math.abs(t.eq3.mid) >= Hs || Math.abs(t.eq3.high) >= Hs) && a.push("eq3"), t.speed.mode === "audio" && Math.abs(t.speed.value - 1) >= Hs && a.push("speed"), Math.abs(t.pitchSt) >= Hs && a.push("pitch"), t.normalize.mode !== "off" && a.push("normalize"), t.fade.inS > 0 && a.push("fade-in"), t.fade.outS > 0 && a.push("fade-out"), t.silence.enabled && a.push("silence"), a;
}
function DA(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(1)} dB`;
}
function zA(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(1)} st`;
}
function OA(t, a, s) {
  return Number.isFinite(t) ? Math.max(a, Math.min(s, t)) : a;
}
var LA = "skdk4g0", $A = "skdk4g1", V0 = "skdk4g2", UA = "skdk4g3", BA = "skdk4g4", IA = "skdk4g5", VA = "skdk4g6", qA = "skdk4g7", HA = "skdk4g8", FA = "skdk4g9", PA = "skdk4ga", YA = "skdk4gb", GA = "skdk4gc", KA = "skdk4gd", q0 = "skdk4ge", H0 = "skdk4gf", XA = "skdk4gg", F0 = "skdk4gh", P0 = "skdk4gi", QA = "skdk4gj", ZA = "skdk4gk", JA = "skdk4gl", Y0 = "skdk4gm", WA = "skdk4gn", e3 = "skdk4gp", t3 = "skdk4gq", n3 = "skdk4gr", a3 = "skdk4gs", r3 = "skdk4gt", s3 = "skdk4gu", i3 = "skdk4gv", G0 = "skdk4gw", l3 = "skdk4gx", o3 = "skdk4gy", c3 = "skdk4gz", u3 = "skdk4g10", d3 = "cgsfgh1", f3 = "cgsfgh2", h3 = "cgsfgh3", m3 = "cgsfgh4", p3 = "cgsfgh5", g3 = "cgsfgh6", v3 = "cgsfgh7", y3 = "cgsfgh8", b3 = "cgsfgh9", x3 = "cgsfgha", S3 = "cgsfghb", w3 = "cgsfghc", j3 = "cgsfghd", E3 = "cgsfghe", N3 = "cgsfghm", C3 = "cgsfghn", T3 = "cgsfgho", R3 = "cgsfghp";
const an = [
  "happy",
  "angry",
  "sad",
  "afraid",
  "disgusted",
  "melancholic",
  "surprised",
  "calm"
], wl = {
  happy: "Happy",
  angry: "Angry",
  sad: "Sad",
  afraid: "Afraid",
  disgusted: "Disgusted",
  melancholic: "Melancholic",
  surprised: "Surprised",
  calm: "Calm"
}, ni = {
  happy: 0,
  angry: 0,
  sad: 0,
  afraid: 0,
  disgusted: 0,
  melancholic: 0,
  surprised: 0,
  calm: 0
}, J1 = 0.05;
function _3(t) {
  let a = null, s = -1 / 0;
  for (const i of an) {
    const o = t[i];
    o > s && (s = o, a = i);
  }
  return !a || s <= J1 ? null : a;
}
function W1(t, a = 3) {
  return an.map((s) => ({ key: s, label: wl[s], value: t[s] })).filter((s) => s.value > J1).sort((s, i) => i.value - s.value).slice(0, a);
}
function M3(t) {
  let a = 0;
  for (const s of an) a += t[s] * t[s];
  return Math.sqrt(a);
}
function K0(t) {
  const a = W1(t, 2), s = a[0];
  if (!s) return "";
  const i = a[1];
  return !i || s.value - i.value > 0.25 ? Mf(s.label) : `${Mf(s.label)} + ${i.label.toLowerCase()}`;
}
function Mf(t) {
  if (!t) return t;
  const a = t[0];
  return a ? a.toUpperCase() + t.slice(1) : t;
}
function rs(t) {
  const a = { ...ni };
  for (const s of an) {
    const i = t[s];
    a[s] = Number.isFinite(i) ? Math.max(0, Math.min(1, i)) : 0;
  }
  return a;
}
const X0 = 0.05, Q0 = 0.2, A3 = 22, k3 = 320, Af = 0.78;
function kf(t, a, s, i) {
  const o = Math.cos(s), u = Math.sin(s), f = t * o + a * u;
  return Math.max(0, Math.min(1, f / i));
}
function D3(t) {
  const { vec: a, onChange: s, size: i, reduceMotion: o = !1 } = t, [u, f] = g.useState(a), [m, y] = g.useState(null), [p, b] = g.useState(null), v = g.useRef(null), S = g.useRef(a), w = g.useRef(o), j = g.useRef(null), C = g.useRef(0);
  w.current = o, g.useEffect(() => {
    f(a), S.current = a;
  }, [a]);
  const M = g.useCallback(
    (I) => {
      const _ = rs(I);
      f(_), S.current = _, s(_);
    },
    [s]
  ), T = g.useCallback((I) => {
    const _ = rs(I);
    f(_), S.current = _;
  }, []), O = g.useCallback(
    (I) => {
      const _ = v.current;
      if (!_ || w.current) return;
      const B = I.clientX - _.centerX, J = I.clientY - _.centerY, Y = i / 2 * Af, X = kf(B, J, _.angle, Y), ie = { ...S.current, [_.axis]: X };
      T(ie);
    },
    [i, T]
  ), R = g.useCallback(
    (I) => {
      const _ = v.current;
      if (_) {
        if (window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), w.current) {
          const B = I.clientX - _.centerX, J = I.clientY - _.centerY, Y = i / 2 * Af, X = kf(B, J, _.angle, Y), ie = { ...S.current, [_.axis]: X };
          v.current = null, M(ie);
          return;
        }
        v.current = null, M(S.current);
      }
    },
    [M, O, i]
  );
  g.useEffect(() => () => {
    window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), v.current = null, j.current !== null && (window.clearTimeout(j.current), j.current = null);
  }, [O, R]);
  const N = g.useCallback((I, _) => {
    w.current || (C.current += 1, b({ x: I, y: _, key: C.current }), j.current !== null && window.clearTimeout(j.current), j.current = window.setTimeout(() => {
      b(null), j.current = null;
    }, k3));
  }, []), P = g.useCallback(
    (I, _, B, J, Y) => {
      const X = B.getBoundingClientRect(), ie = X.left + X.width / 2, k = X.top + X.height / 2, $ = an.indexOf(I) / an.length * Math.PI * 2 - Math.PI / 2;
      if (v.current = {
        axis: I,
        pointerId: _,
        centerX: ie,
        centerY: k,
        angle: $
      }, y(I), J !== void 0 && Y !== void 0) {
        const W = J - ie, me = Y - k, D = i / 2 * Af, te = kf(W, me, $, D), ne = { ...S.current, [I]: te };
        w.current ? M(ne) : T(ne);
      }
      window.addEventListener("pointermove", O), window.addEventListener("pointerup", R), window.addEventListener("pointercancel", R);
    },
    [M, O, R, i, T]
  ), Q = g.useCallback(
    (I, _) => {
      _.preventDefault();
      const B = _.currentTarget, J = B.ownerSVGElement ?? B;
      P(I, _.pointerId, J);
    },
    [P]
  ), ee = g.useCallback(
    (I) => {
      const _ = I.currentTarget, B = _ instanceof SVGSVGElement ? _ : _.ownerSVGElement ?? _, J = B.getBoundingClientRect(), Y = J.left + J.width / 2, X = J.top + J.height / 2, ie = I.clientX - Y, k = I.clientY - X;
      if (Math.sqrt(ie * ie + k * k) < 8) return;
      let $ = Math.atan2(k, ie) * 180 / Math.PI;
      $ = (($ + 90) % 360 + 360) % 360;
      let W = null, me = 999;
      for (let ne = 0; ne < an.length; ne++) {
        const G = an[ne];
        if (!G) continue;
        const U = ne / an.length * 360, ae = Math.abs((U - $ + 540) % 360 - 180);
        ae < me && (me = ae, W = G);
      }
      if (!W || me > A3) return;
      I.preventDefault();
      const D = (I.clientX - J.left) / J.width * i, te = (I.clientY - J.top) / J.height * i;
      N(D, te), P(W, I.pointerId, B, I.clientX, I.clientY);
    },
    [P, i, N]
  ), A = g.useCallback(
    (I, _) => {
      const B = S.current[I];
      let J = B;
      switch (_.key) {
        case "ArrowUp":
        case "ArrowRight":
          J = B + X0;
          break;
        case "ArrowDown":
        case "ArrowLeft":
          J = B - X0;
          break;
        case "PageUp":
          J = B + Q0;
          break;
        case "PageDown":
          J = B - Q0;
          break;
        case "Home":
          J = 0;
          break;
        case "End":
          J = 1;
          break;
        default:
          return;
      }
      _.preventDefault(), y(I), M({ ...S.current, [I]: J });
    },
    [M]
  );
  return {
    liveVec: u,
    activeAxis: m,
    setActiveAxis: y,
    onPointerDown: Q,
    onKeyDown: A,
    onSurfacePointerDown: ee,
    surfacePing: p
  };
}
const z3 = [0.25, 0.5, 0.75, 1];
function O3({
  vec: t,
  onChange: a,
  size: s = 360,
  readOnly: i = !1,
  reduceMotion: o = !1
}) {
  const u = D3({ vec: t, onChange: a, size: s, reduceMotion: o }), f = s / 2, m = s / 2, y = s / 2 * 0.78, p = g.useMemo(() => L3(f, m, y), [f, m, y]), b = g.useMemo(() => an.map((v, S) => {
    const w = jc(u.liveVec[v]), j = p[S];
    return j ? `${f + j.dx * w},${m + j.dy * w}` : "0,0";
  }).join(" "), [p, f, m, u.liveVec]);
  return /* @__PURE__ */ c.jsx("div", { className: d3, children: /* @__PURE__ */ c.jsx("div", { className: f3, style: { width: s, height: s }, children: /* @__PURE__ */ c.jsxs(
    "svg",
    {
      className: h3,
      viewBox: `0 0 ${s} ${s}`,
      role: "img",
      "aria-label": "8-axis emotion radar",
      onPointerDown: i ? void 0 : u.onSurfacePointerDown,
      style: i ? void 0 : { cursor: "crosshair", touchAction: "none" },
      children: [
        z3.map((v) => /* @__PURE__ */ c.jsx(
          "circle",
          {
            className: m3,
            cx: f,
            cy: m,
            r: y * v
          },
          v
        )),
        an.map((v, S) => {
          const w = p[S];
          if (!w) return null;
          const j = f + w.dx * 1.18, C = m + w.dy * 1.18, M = u.activeAxis === v;
          return /* @__PURE__ */ c.jsxs("g", { children: [
            /* @__PURE__ */ c.jsx(
              "line",
              {
                className: p3,
                x1: f,
                y1: m,
                x2: f + w.dx,
                y2: m + w.dy
              }
            ),
            /* @__PURE__ */ c.jsx(
              "text",
              {
                className: `${j3}${M ? ` ${E3}` : ""}`,
                x: j,
                y: C,
                textAnchor: "middle",
                dominantBaseline: "middle",
                children: wl[v]
              }
            )
          ] }, v);
        }),
        an.map((v, S) => {
          const w = jc(u.liveVec[v]);
          if (w <= 0.01) return null;
          const j = p[S];
          if (!j) return null;
          const C = u.activeAxis === v;
          return /* @__PURE__ */ c.jsx(
            "line",
            {
              className: `${v3}${C ? ` ${y3}` : ""}`,
              x1: f,
              y1: m,
              x2: f + j.dx * w,
              y2: m + j.dy * w
            },
            `petal-${v}`
          );
        }),
        /* @__PURE__ */ c.jsx("polygon", { className: g3, points: b }),
        u.surfacePing && /* @__PURE__ */ c.jsx(
          "circle",
          {
            className: w3,
            cx: u.surfacePing.x,
            cy: u.surfacePing.y,
            r: 10
          },
          u.surfacePing.key
        ),
        !i && an.map((v, S) => {
          const w = jc(u.liveVec[v]), j = p[S];
          if (!j) return null;
          const C = f + j.dx * w, M = m + j.dy * w, T = u.activeAxis === v;
          return /* @__PURE__ */ c.jsxs("g", { children: [
            /* @__PURE__ */ c.jsx(
              "circle",
              {
                className: b3,
                cx: C,
                cy: M,
                r: 14,
                tabIndex: 0,
                role: "slider",
                "aria-label": `${wl[v]} axis`,
                "aria-valuemin": 0,
                "aria-valuemax": 1,
                "aria-valuenow": w,
                onPointerDown: (O) => u.onPointerDown(v, O),
                onKeyDown: (O) => u.onKeyDown(v, O),
                onFocus: () => u.setActiveAxis(v),
                onBlur: () => u.setActiveAxis(null)
              }
            ),
            /* @__PURE__ */ c.jsx(
              "circle",
              {
                className: `${x3}${T ? ` ${S3}` : ""}`,
                cx: C,
                cy: M,
                r: 6
              }
            )
          ] }, v);
        })
      ]
    }
  ) }) });
}
function L3(t, a, s) {
  return an.map((i, o) => {
    const u = o / an.length * Math.PI * 2 - Math.PI / 2;
    return {
      dx: Math.cos(u) * s,
      dy: Math.sin(u) * s
    };
  });
}
function jc(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function $3({ vec: t, size: a = 36 }) {
  const s = a / 2, i = a / 2, o = a / 2 * 0.86, u = g.useMemo(() => an.map((f, m) => {
    const y = jc(t[f]), p = m / an.length * Math.PI * 2 - Math.PI / 2, b = s + Math.cos(p) * o * y, v = i + Math.sin(p) * o * y;
    return `${b},${v}`;
  }).join(" "), [s, i, o, t]);
  return /* @__PURE__ */ c.jsx("span", { className: N3, "aria-hidden": "true", children: /* @__PURE__ */ c.jsxs(
    "svg",
    {
      className: C3,
      width: a,
      height: a,
      viewBox: `0 0 ${a} ${a}`,
      children: [
        /* @__PURE__ */ c.jsx("circle", { className: T3, cx: s, cy: i, r: o }),
        /* @__PURE__ */ c.jsx("polygon", { className: R3, points: u })
      ]
    }
  ) });
}
var U3 = "_1jqr3aj0", B3 = "_1jqr3aj1", I3 = "_1jqr3aj2", V3 = "_1jqr3aj3", q3 = "_1jqr3aj4", H3 = "_1jqr3aj5", F3 = "_1jqr3aj6", P3 = "_1jqr3aj7";
const Z0 = 0.05, J0 = 0.2;
function Y3({
  vec: t,
  onChange: a,
  readOnly: s = !1,
  reduceMotion: i = !1
}) {
  const [o, u] = g.useState(null), f = g.useRef(null), m = g.useRef(/* @__PURE__ */ new Map()), y = g.useCallback(
    (j, C) => {
      const M = Math.max(0, Math.min(1, C));
      a(rs({ ...t, [j]: M }));
    },
    [a, t]
  ), p = g.useCallback((j, C) => {
    const M = m.current.get(j);
    return !M || M.width <= 0 ? 0 : (C - M.left) / M.width;
  }, []), b = g.useCallback(
    (j, C) => {
      if (s) return;
      C.preventDefault();
      const M = C.currentTarget.querySelector("[data-track]");
      M instanceof HTMLElement && m.current.set(j, M.getBoundingClientRect()), C.currentTarget.setPointerCapture(C.pointerId), f.current = j, u(j), y(j, p(j, C.clientX));
    },
    [s, y, p]
  ), v = g.useCallback(
    (j, C) => {
      s || i || f.current === j && y(j, p(j, C.clientX));
    },
    [s, i, y, p]
  ), S = g.useCallback(
    (j, C) => {
      if (f.current === j) {
        try {
          C.currentTarget.releasePointerCapture(C.pointerId);
        } catch {
        }
        f.current = null, m.current.delete(j);
      }
    },
    []
  ), w = g.useCallback(
    (j, C) => {
      if (s) return;
      const M = t[j] ?? 0;
      let T = M;
      switch (C.key) {
        case "ArrowRight":
        case "ArrowUp":
          T = M + Z0;
          break;
        case "ArrowLeft":
        case "ArrowDown":
          T = M - Z0;
          break;
        case "PageUp":
          T = M + J0;
          break;
        case "PageDown":
          T = M - J0;
          break;
        case "Home":
          T = 0;
          break;
        case "End":
          T = 1;
          break;
        default:
          return;
      }
      C.preventDefault(), u(j), y(j, T);
    },
    [s, y, t]
  );
  return /* @__PURE__ */ c.jsx("div", { className: U3, role: "group", "aria-label": "Emotion axis sliders", children: an.map((j) => {
    const C = G3(t[j] ?? 0), M = C > 0.05, T = o === j, O = wl[j];
    return /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: `${B3}${M ? ` ${I3}` : ""}${T ? ` ${V3}` : ""}`,
        role: "slider",
        "aria-label": `${O} intensity`,
        "aria-valuemin": 0,
        "aria-valuemax": 1,
        "aria-valuenow": Number(C.toFixed(2)),
        "aria-readonly": s,
        disabled: s,
        onPointerDown: (R) => b(j, R),
        onPointerMove: (R) => v(j, R),
        onPointerUp: (R) => S(j, R),
        onPointerCancel: (R) => S(j, R),
        onKeyDown: (R) => w(j, R),
        onFocus: () => u(j),
        onBlur: () => u(null),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: q3, children: O }),
          /* @__PURE__ */ c.jsx("span", { className: H3, "data-track": "true", children: /* @__PURE__ */ c.jsx(
            "span",
            {
              className: F3,
              style: { width: `${C * 100}%` },
              "aria-hidden": "true"
            }
          ) }),
          /* @__PURE__ */ c.jsx("span", { className: P3, children: C.toFixed(2) })
        ]
      },
      j
    );
  }) });
}
function G3(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
var W0 = "gvwvwg0", K3 = "gvwvwg2", X3 = "gvwvwg3", Q3 = "gvwvwg8", Z3 = "gvwvwg9", J3 = "gvwvwga", W3 = "gvwvwgb", ek = "gvwvwgc", tk = "gvwvwgd", nk = "gvwvwge";
function ak({
  presets: t,
  activePresetId: a,
  onSelect: s,
  onDelete: i
}) {
  return t.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: W0, children: [
    /* @__PURE__ */ c.jsx("span", { className: K3, children: "Preset library" }),
    /* @__PURE__ */ c.jsx("span", { className: X3, children: "No presets yet. Save your current vector to build the library." })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: W0, children: [
    /* @__PURE__ */ c.jsx("span", { className: nk, children: "Preset library" }),
    /* @__PURE__ */ c.jsx("div", { className: Q3, children: t.map((o) => {
      const u = rk(o), f = o.presetId === a;
      return /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${Z3}${f ? ` ${W3}` : ""}`,
          children: [
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                className: J3,
                onClick: () => s(o),
                "aria-pressed": f,
                children: [
                  /* @__PURE__ */ c.jsx($3, { vec: u, size: 28 }),
                  /* @__PURE__ */ c.jsx("span", { className: ek, children: o.presetName })
                ]
              }
            ),
            i && /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: tk,
                onClick: () => {
                  window.confirm(`Delete preset "${o.presetName}"? This cannot be undone.`) && i(o.presetId);
                },
                "aria-label": `Delete ${o.presetName}`,
                children: "×"
              }
            )
          ]
        },
        o.presetId
      );
    }) })
  ] });
}
const ch = [
  "happy",
  "angry",
  "sad",
  "afraid",
  "disgusted",
  "melancholic",
  "surprised",
  "calm"
];
function rk(t) {
  const a = ch.reduce(
    (i, o) => ({ ...i, [o]: 0 }),
    {}
  );
  if (!Array.isArray(t.vector)) return a;
  const s = ch.reduce(
    (i, o, u) => ({ ...i, [o]: t.vector[u] ?? 0 }),
    a
  );
  return rs(s);
}
function Df(t) {
  return ch.map((a) => t[a] ?? 0);
}
const sk = [
  {
    axis: "happy",
    weight: 0.8,
    keywords: [
      "happy",
      "joyful",
      "cheerful",
      "upbeat",
      "smiling",
      "giggle",
      "delighted",
      "thrilled",
      "warm",
      "friendly",
      "sunny",
      "glad"
    ]
  },
  {
    axis: "angry",
    weight: 0.8,
    keywords: [
      "angry",
      "furious",
      "rage",
      "irritated",
      "pissed",
      "annoyed",
      "snarl",
      "hostile",
      "aggressive",
      "snap",
      "scold"
    ]
  },
  {
    axis: "sad",
    weight: 0.8,
    keywords: [
      "sad",
      "tearful",
      "sorrow",
      "grief",
      "mourning",
      "weep",
      "crying",
      "hurt",
      "broken",
      "down",
      "depressed"
    ]
  },
  {
    axis: "afraid",
    weight: 0.8,
    keywords: [
      "afraid",
      "fearful",
      "scared",
      "terrified",
      "panic",
      "anxious",
      "worried",
      "nervous",
      "shaky",
      "trembling",
      "frightened"
    ]
  },
  {
    axis: "disgusted",
    weight: 0.7,
    keywords: [
      "disgusted",
      "repulsed",
      "sick",
      "revolted",
      "grossed",
      "appalled",
      "loathing",
      "contempt",
      "sneer"
    ]
  },
  {
    axis: "melancholic",
    weight: 0.7,
    keywords: [
      "melancholic",
      "wistful",
      "bittersweet",
      "yearning",
      "longing",
      "pensive",
      "nostalgic",
      "dreamy",
      "hazy",
      "soft sad"
    ]
  },
  {
    axis: "surprised",
    weight: 0.7,
    keywords: [
      "surprised",
      "shocked",
      "astonished",
      "stunned",
      "amazed",
      "bewildered",
      "wonder",
      "wow",
      "gasp",
      "startled"
    ]
  },
  {
    axis: "calm",
    weight: 0.7,
    keywords: [
      "calm",
      "relaxed",
      "serene",
      "peaceful",
      "neutral",
      "steady",
      "even",
      "measured",
      "quiet",
      "composed",
      "settled"
    ]
  }
], ik = [
  "very",
  "extremely",
  "deeply",
  "intensely",
  "absolutely",
  "totally",
  "really",
  "so"
], lk = [
  "slightly",
  "a bit",
  "a little",
  "kinda",
  "kind of",
  "somewhat",
  "barely"
], ok = ["not", "no", "never", "without", "lack", "lacking", "free of"];
function ck(t) {
  const a = t.toLowerCase().trim();
  if (!a) return { ...ni };
  const i = a.split(/\s+/).some((f) => ik.includes(f)) ? 1.2 : 1, o = lk.some((f) => a.includes(f)) ? 0.55 : 1, u = { ...ni };
  for (const f of sk) {
    let m = 0;
    for (const y of f.keywords) {
      const p = y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"), v = new RegExp(`\\b${p}\\b`).exec(a);
      if (!v) continue;
      const S = v.index, w = a.slice(0, S), j = Math.max(
        w.lastIndexOf(","),
        w.lastIndexOf(";"),
        w.lastIndexOf(" but "),
        w.lastIndexOf(" yet ")
      ), M = w.slice(j >= 0 ? j : 0).slice(-30);
      ok.some((T) => new RegExp(`\\b${T}\\b`).test(M)) || (m += 1);
    }
    if (m > 0) {
      const y = f.weight * Math.min(1, 0.55 + 0.2 * (m - 1)) * i * o;
      u[f.axis] = Math.min(1, y);
    }
  }
  return an.every((f) => u[f] === 0) && (u.calm = 0.4), rs(u);
}
const uk = [
  { id: "emotion_vector", label: "Vector" },
  { id: "qwen_template", label: "Qwen" }
];
function dk({
  value: t,
  onChange: a,
  deploymentId: s,
  presets: i,
  onPresetsChange: o
}) {
  const u = t.mode ?? "emotion_vector", f = u === "none" || u === "audio_ref" ? "emotion_vector" : u, m = g.useMemo(() => fk(t.vector), [t.vector]), y = t.emotionAlpha ?? 1, [p, b] = g.useState(null), [v, S] = g.useState(!1), [w, j] = g.useState(null), [C, M] = g.useState(""), [T, O] = g.useState(!1), R = g.useRef(!0);
  g.useEffect(() => (R.current = !0, () => {
    R.current = !1;
  }), []), g.useEffect(() => {
    T || M(K0(m));
  }, [m, T]);
  const N = ($) => {
    a({ ...t, mode: $ });
  }, P = ($) => {
    a({
      ...t,
      mode: "emotion_vector",
      vector: Df($)
    }), w && j(null);
  }, Q = () => {
    P(rs(ni));
  }, ee = ($) => {
    const W = Math.max(0, Math.min(10, Number.isFinite($) ? $ : 1));
    a({ ...t, emotionAlpha: W });
  }, A = async () => {
    const $ = C.trim();
    if ($) {
      S(!0), b(null);
      try {
        const W = await RM(s, $, Df(m));
        if (!R.current) return;
        o(
          hk([W, ...i.filter((me) => me.presetId !== W.presetId)])
        ), j(W.presetId), O(!1);
      } catch (W) {
        R.current && b(eb(W));
      } finally {
        R.current && S(!1);
      }
    }
  }, I = async ($) => {
    const W = [...i];
    o(i.filter((me) => me.presetId !== $)), w === $ && j(null);
    try {
      await _M(s, $);
    } catch (me) {
      R.current && (o(W), b(eb(me)));
    }
  }, _ = ($) => {
    j($.presetId), a({
      ...t,
      mode: "emotion_vector",
      vector: $.vector
    });
  }, B = ($) => {
    a({ ...t, mode: "qwen_template", qwenTemplate: $ });
  }, J = _3(m), Y = M3(m), X = W1(m, 3), ie = X.length > 0 && C.trim().length > 0 && !v, k = K0(m) || "name your preset…", q = f !== "emotion_vector";
  return /* @__PURE__ */ c.jsxs("div", { className: LA, children: [
    /* @__PURE__ */ c.jsxs("div", { className: $A, children: [
      /* @__PURE__ */ c.jsx("span", { className: V0, children: "Emotion mode" }),
      /* @__PURE__ */ c.jsx("div", { className: UA, role: "radiogroup", "aria-label": "Emotion mode", children: uk.map(($) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": f === $.id,
          className: `${BA}${f === $.id ? ` ${IA}` : ""}`,
          onClick: () => N($.id),
          children: $.label
        },
        $.id
      )) })
    ] }),
    f === "qwen_template" && /* @__PURE__ */ c.jsxs("div", { className: QA, children: [
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          className: ZA,
          placeholder: 'e.g. "Friendly teen, slightly skeptical"',
          value: t.qwenTemplate ?? "",
          onChange: ($) => B($.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: JA, children: [
        /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "secondary",
            onClick: () => {
              const $ = (t.qwenTemplate ?? "").trim();
              if (!$) return;
              const W = ck($);
              a({
                ...t,
                mode: "emotion_vector",
                vector: Df(W)
              });
            },
            disabled: !(t.qwenTemplate ?? "").trim(),
            children: "Map to vector →"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: Y0, children: "Heuristic v1: keyword-based mapping. Switches to vector mode on success." })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Y0, children: [
        "The Qwen prompt is mapped to a vector at synth time. Per-line",
        " ",
        /* @__PURE__ */ c.jsx("code", { children: "[Char|qwen:…]" }),
        " overrides take precedence."
      ] })
    ] }),
    f === "emotion_vector" && /* @__PURE__ */ c.jsxs("div", { className: KA, children: [
      /* @__PURE__ */ c.jsx("div", { className: `${g0} ${VA}`, children: /* @__PURE__ */ c.jsx(
        O3,
        {
          vec: m,
          onChange: P,
          readOnly: q
        }
      ) }),
      /* @__PURE__ */ c.jsxs("div", { className: `${g0} ${qA}`, children: [
        /* @__PURE__ */ c.jsxs("div", { className: HA, children: [
          /* @__PURE__ */ c.jsx("span", { className: V0, children: "Dominant" }),
          /* @__PURE__ */ c.jsx("span", { className: FA, children: J ? wl[J].toLowerCase() : "neutral" }),
          /* @__PURE__ */ c.jsxs("span", { className: PA, children: [
            "‖v‖ = ",
            Y.toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(Y3, { vec: m, onChange: P, readOnly: q }),
        /* @__PURE__ */ c.jsx("div", { className: YA, children: /* @__PURE__ */ c.jsxs(
          Ze,
          {
            variant: "ghost",
            size: "sm",
            onClick: Q,
            disabled: q || Y < 1e-3,
            "aria-label": "Reset emotion vector",
            children: [
              /* @__PURE__ */ c.jsxs(
                "svg",
                {
                  className: GA,
                  viewBox: "0 0 24 24",
                  width: "14",
                  height: "14",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ c.jsx(
                      "path",
                      {
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        d: "M3 12a9 9 0 1 0 3-6.7L3 8"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "polyline",
                      {
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        points: "3 3 3 8 8 8"
                      }
                    )
                  ]
                }
              ),
              "Reset"
            ]
          }
        ) })
      ] })
    ] }),
    f === "emotion_vector" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("div", { className: q0, children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          /* @__PURE__ */ c.jsx("span", { className: H0, children: "Alpha" }),
          /* @__PURE__ */ c.jsx("br", {}),
          /* @__PURE__ */ c.jsx("span", { className: XA, children: "Global mix · per-line overrides bypass it" })
        ] }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 10,
            step: 0.01,
            value: y,
            className: F0,
            style: { "--fill": `${y * 10}%` },
            onChange: ($) => ee(Number($.target.value)),
            "aria-label": "Emotion alpha"
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: P0, children: [
          (y * 100).toFixed(0),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${e3}${X.length === 0 ? ` ${t3}` : ""}`,
          children: [
            /* @__PURE__ */ c.jsxs("div", { className: n3, children: [
              /* @__PURE__ */ c.jsx("span", { className: a3, children: "Save current as preset" }),
              X.length === 0 && /* @__PURE__ */ c.jsx("span", { className: r3, children: "adjust the radar to enable" })
            ] }),
            /* @__PURE__ */ c.jsxs("div", { className: s3, children: [
              /* @__PURE__ */ c.jsx("div", { className: i3, children: X.length === 0 ? /* @__PURE__ */ c.jsx("span", { className: `${G0} ${o3}`, children: "no axes set" }) : X.map(($) => /* @__PURE__ */ c.jsxs("span", { className: G0, children: [
                $.label.toLowerCase(),
                /* @__PURE__ */ c.jsx("b", { className: l3, children: $.value.toFixed(2) })
              ] }, $.key)) }),
              /* @__PURE__ */ c.jsxs("div", { className: c3, children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "text",
                    className: u3,
                    placeholder: k,
                    value: C,
                    disabled: X.length === 0 || v,
                    onChange: ($) => {
                      M($.target.value), O(!0);
                    },
                    onKeyDown: ($) => {
                      $.key === "Enter" && ie && A();
                    },
                    "aria-label": "Preset name"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  Ze,
                  {
                    variant: "primary",
                    disabled: !ie,
                    onClick: A,
                    children: v ? "Saving…" : "+ Save"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx(
        ak,
        {
          presets: i,
          activePresetId: w,
          onSelect: _,
          onDelete: I
        }
      )
    ] }),
    f === "qwen_template" && /* @__PURE__ */ c.jsxs("div", { className: q0, children: [
      /* @__PURE__ */ c.jsx("span", { className: H0, children: "Alpha" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: 0,
          max: 10,
          step: 0.01,
          value: y,
          className: F0,
          style: { "--fill": `${y * 10}%` },
          onChange: ($) => ee(Number($.target.value)),
          "aria-label": "Emotion alpha"
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { className: P0, children: [
        (y * 100).toFixed(0),
        "%"
      ] })
    ] }),
    p && /* @__PURE__ */ c.jsx("div", { className: WA, children: p })
  ] });
}
function fk(t) {
  if (!t || !Array.isArray(t)) return rs(ni);
  const a = { ...ni };
  return an.forEach((s, i) => {
    const o = t[i];
    a[s] = Number.isFinite(o) ? Math.max(0, Math.min(1, o)) : 0;
  }), a;
}
function hk(t) {
  return [...t].sort((a, s) => s.updatedAt - a.updatedAt);
}
function eb(t) {
  return t instanceof ii || t instanceof Error ? t.message : "Unknown error";
}
var mk = "_5u1uau0", Kr = "_5u1uau1", pk = "_5u1uau2", gr = "_5u1uau3", Xr = "_5u1uau4", gk = "_5u1uau5", nc = "_5u1uau6", vk = "_5u1uau7", yk = "_5u1uau8", bk = "_5u1uau9", xk = "_5u1uaua", Sk = "_5u1uaub", wk = "_5u1uauc", jk = "_5u1uaud", tb = "_5u1uaue", ac = "_5u1uauf", rc = "_5u1uaug", Ek = "_5u1uauh";
const zf = [
  {
    id: "use_cache",
    label: "Use cache",
    help: "Read hits, write misses. Fastest on re-runs."
  },
  {
    id: "force_regenerate",
    label: "Force regenerate",
    help: "Always synthesize; still writes to cache."
  },
  {
    id: "read_only_cache",
    label: "Read-only cache",
    help: "Read hits, synthesize misses without writing back."
  }
], Nk = ["mp3", "wav", "flac"], sc = 0.5, Of = 2, Ck = 0.05, Tk = 0.8, Rk = 0.8, nb = 42, _k = 600, ab = 100, rb = 800, Mk = 25, sb = "Max text tokens synthesized per chunk. Larger chunks mean fewer splits and smoother prosody, but very long chunks can hit the per-chunk audio cap.", ib = "The voice is mono. Stereo writes a dual-mono file (identical L/R) — twice the size, no extra audio — only for tools that reject mono input.";
function Fs(t, a, s) {
  const i = t[a];
  if (typeof i == "number" && Number.isFinite(i)) return i;
  if (typeof i == "string") {
    const o = Number(i);
    if (Number.isFinite(o)) return o;
  }
  return s;
}
function Ak({
  outputFormat: t,
  onOutputFormatChange: a,
  speedFactor: s,
  onSpeedFactorChange: i,
  cachePolicy: o,
  onCachePolicyChange: u,
  generation: f,
  onGenerationChange: m
}) {
  const y = g.useId(), p = g.useId(), b = g.useId(), v = g.useId(), S = g.useId(), w = g.useId(), j = g.useId(), C = (_, B) => {
    m({ ...f, [_]: B });
  }, M = f.seed === void 0 || f.seed === null ? "random" : "fixed", T = (_) => {
    if (_ !== M)
      if (_ === "random") {
        const B = { ...f };
        delete B.seed, m(B);
      } else {
        const B = Fs(f, "seed", nb);
        m({ ...f, seed: B });
      }
  }, O = zf.find((_) => _.id === o) ?? zf[0], R = (s - sc) / (Of - sc) * 100, N = Fs(f, "temperature", Tk), P = Fs(f, "top_p", Rk), Q = Fs(f, "seed", nb), ee = Fs(
    f,
    "max_text_tokens_per_segment",
    _k
  ), A = Fs(f, "output_channels", 1) >= 2, I = (_) => {
    if (_ !== A)
      if (_)
        m({ ...f, output_channels: 2 });
      else {
        const B = { ...f };
        delete B.output_channels, m(B);
      }
  };
  return /* @__PURE__ */ c.jsxs("div", { className: mk, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: y, className: gr, children: "Format" }),
      /* @__PURE__ */ c.jsx("div", { className: Xr, children: /* @__PURE__ */ c.jsx(
        "select",
        {
          id: y,
          className: gk,
          value: t,
          onChange: (_) => a(_.currentTarget.value),
          children: Nk.map((_) => /* @__PURE__ */ c.jsx("option", { value: _, children: _ }, _))
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: p, className: gr, children: "Speed" }),
      /* @__PURE__ */ c.jsxs("div", { className: `${Xr} ${vk}`, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: p,
            type: "range",
            className: yk,
            min: sc,
            max: Of,
            step: Ck,
            value: s,
            style: { "--range-pct": `${R}%` },
            onChange: (_) => i(Number(_.currentTarget.value)),
            "aria-valuemin": sc,
            "aria-valuemax": Of,
            "aria-valuenow": s
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: bk, children: [
          s.toFixed(2),
          "×"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: pk, role: "radiogroup", "aria-label": "Cache policy", children: [
      /* @__PURE__ */ c.jsx("span", { className: gr, children: "Cache" }),
      /* @__PURE__ */ c.jsx("div", { className: xk, children: zf.map((_) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": o === _.id,
          className: Sk,
          onClick: () => u(_.id),
          title: _.help,
          children: _.label
        },
        _.id
      )) }),
      /* @__PURE__ */ c.jsx("p", { className: wk, "aria-live": "polite", children: O.help })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: jk, "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: b, className: gr, children: "Temperature" }),
      /* @__PURE__ */ c.jsx("div", { className: Xr, children: /* @__PURE__ */ c.jsx(
        "input",
        {
          id: b,
          type: "number",
          className: nc,
          min: 0,
          max: 2,
          step: 0.05,
          value: N,
          onChange: (_) => C("temperature", Number(_.currentTarget.value))
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: v, className: gr, children: "Top-p" }),
      /* @__PURE__ */ c.jsx("div", { className: Xr, children: /* @__PURE__ */ c.jsx(
        "input",
        {
          id: v,
          type: "number",
          className: nc,
          min: 0,
          max: 1,
          step: 0.05,
          value: P,
          onChange: (_) => C("top_p", Number(_.currentTarget.value))
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: w, className: gr, title: sb, children: "Chunk size" }),
      /* @__PURE__ */ c.jsx("div", { className: Xr, children: /* @__PURE__ */ c.jsx(
        "input",
        {
          id: w,
          type: "number",
          className: nc,
          min: ab,
          max: rb,
          step: Mk,
          value: ee,
          title: sb,
          onChange: (_) => {
            const B = Number(_.currentTarget.value);
            Number.isFinite(B) && C(
              "max_text_tokens_per_segment",
              Math.min(rb, Math.max(ab, Math.trunc(B)))
            );
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("span", { className: gr, id: `${j}-label`, title: ib, children: "Channels" }),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${Xr} ${tb}`,
          role: "radiogroup",
          "aria-labelledby": `${j}-label`,
          children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": !A,
                className: `${ac} ${A ? "" : rc}`,
                onClick: () => I(!1),
                children: "Mono"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": A,
                className: `${ac} ${A ? rc : ""}`,
                onClick: () => I(!0),
                title: ib,
                children: "Stereo"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Kr, children: [
      /* @__PURE__ */ c.jsx("span", { className: gr, id: `${S}-label`, children: "Seed" }),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${Xr} ${tb}`,
          role: "radiogroup",
          "aria-labelledby": `${S}-label`,
          children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": M === "fixed",
                className: `${ac} ${M === "fixed" ? rc : ""}`,
                onClick: () => T("fixed"),
                children: "Fixed"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": M === "random",
                className: `${ac} ${M === "random" ? rc : ""}`,
                onClick: () => T("random"),
                title: "A fresh seed is rolled for every run — output varies",
                children: "Random"
              }
            ),
            M === "fixed" ? /* @__PURE__ */ c.jsx(
              "input",
              {
                id: S,
                type: "number",
                className: nc,
                step: 1,
                value: Q,
                onChange: (_) => C("seed", Math.trunc(Number(_.currentTarget.value))),
                "aria-label": "Fixed seed value"
              }
            ) : /* @__PURE__ */ c.jsx("span", { className: Ek, "aria-live": "polite", children: "auto · rolls each run" })
          ]
        }
      )
    ] })
  ] });
}
var kk = "iv43qk0", lb = "iv43qk1", Dk = "iv43qk2", ob = "iv43qk3", zk = "iv43qk4", Ok = "iv43qk5", Lk = "iv43qk6", $k = "iv43qk7", Uk = { vector: "iv43qk8", qwen: "iv43qk9", preset: "iv43qka", audio: "iv43qkb", raw: "iv43qkc" }, Bk = "iv43qkd", Ik = "iv43qke", Lf = "iv43qkf", $f = "iv43qkg";
function Vk({
  lines: t,
  characterColors: a,
  onLineClick: s
}) {
  if (t.length === 0)
    return /* @__PURE__ */ c.jsx("p", { className: Bk, children: "Paste dialogue above to see character-tagged lines, override badges, and per-line previews here." });
  const i = t.length, o = t.filter((f) => f.character !== null).length, u = i - o;
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { className: Ik, children: [
      /* @__PURE__ */ c.jsxs("span", { className: Lf, children: [
        /* @__PURE__ */ c.jsx("span", { className: $f, children: i }),
        "lines"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Lf, children: [
        /* @__PURE__ */ c.jsx("span", { className: $f, children: o }),
        "spoken"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Lf, children: [
        /* @__PURE__ */ c.jsx("span", { className: $f, children: u }),
        "narration"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("ol", { className: kk, children: t.map((f) => /* @__PURE__ */ c.jsx(
      qk,
      {
        line: f,
        ...f.character && a[f.character] ? { color: a[f.character] } : {},
        ...s ? { onClick: () => s(f.idx) } : {}
      },
      f.idx
    )) })
  ] });
}
function qk({ line: t, color: a, onClick: s }) {
  return t.character === null ? /* @__PURE__ */ c.jsxs("li", { className: `${lb} ${Dk}`, children: [
    /* @__PURE__ */ c.jsx("span", { className: ob, children: String(t.idx + 1).padStart(2, "0") }),
    /* @__PURE__ */ c.jsx("span", { className: Lk, children: t.text })
  ] }) : /* @__PURE__ */ c.jsxs(
    "li",
    {
      className: lb,
      onClick: s,
      style: s ? { cursor: "pointer" } : void 0,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: ob, children: String(t.idx + 1).padStart(2, "0") }),
        /* @__PURE__ */ c.jsx("span", { className: zk, style: a ? { color: a } : void 0, children: t.character }),
        /* @__PURE__ */ c.jsxs("span", { className: Ok, children: [
          t.text,
          t.override && /* @__PURE__ */ c.jsxs("span", { className: `${$k} ${Uk[t.override.kind]}`, children: [
            t.override.kind,
            t.override.label ? ` · ${t.override.label}` : ""
          ] })
        ] })
      ]
    }
  );
}
var Hk = "_46z95i0", Fk = "_46z95i1", Pk = "_46z95i2", Yk = "_46z95i3", Gk = "_46z95i4", Kk = "_46z95i5", Xk = "_46z95i6";
const Qk = {
  intensity: 0.6,
  pace: 1,
  pitchSt: 0
};
function Zk({ value: t, onChange: a }) {
  return /* @__PURE__ */ c.jsxs("div", { className: Hk, children: [
    /* @__PURE__ */ c.jsx(
      Uf,
      {
        label: "Intensity",
        sub: "How emotionally amplified each line reads",
        min: 0,
        max: 1,
        step: 0.01,
        format: (s) => `${Math.round(s * 100)}%`,
        value: t.intensity,
        onChange: (s) => a({ ...t, intensity: s })
      }
    ),
    /* @__PURE__ */ c.jsx(
      Uf,
      {
        label: "Pace",
        sub: "Time-stretched playback per line",
        min: 0.5,
        max: 2,
        step: 0.01,
        format: (s) => `${s.toFixed(2)}×`,
        value: t.pace,
        onChange: (s) => a({ ...t, pace: s })
      }
    ),
    /* @__PURE__ */ c.jsx(
      Uf,
      {
        label: "Pitch",
        sub: "Semitone shift, duration-preserving",
        min: -12,
        max: 12,
        step: 0.5,
        format: (s) => `${s >= 0 ? "+" : ""}${s.toFixed(1)} st`,
        value: t.pitchSt,
        onChange: (s) => a({ ...t, pitchSt: s })
      }
    )
  ] });
}
function Uf({ label: t, sub: a, min: s, max: i, step: o, format: u, value: f, onChange: m }) {
  const y = (f - s) / (i - s) * 100, p = `perf-${t.toLowerCase()}`;
  return /* @__PURE__ */ c.jsxs("div", { className: Fk, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Pk, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: p, className: Yk, children: t }),
      /* @__PURE__ */ c.jsx("span", { className: Gk, children: a })
    ] }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: p,
        type: "range",
        min: s,
        max: i,
        step: o,
        value: f,
        className: Kk,
        style: { "--fill": `${y}%` },
        onChange: (b) => m(Number(b.target.value))
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: Xk, children: u(f) })
  ] });
}
var Jk = "qe93dj0", Wk = "qe93dj1", e5 = "qe93dj2", t5 = "qe93dj3", n5 = "qe93dj4", a5 = "qe93dj5", r5 = "qe93dj6", s5 = { ok: "qe93dj7", warn: "qe93dj8", info: "qe93dj9" }, i5 = "qe93dja", l5 = "qe93djb";
function o5({ checks: t }) {
  const a = t.filter((s) => s.status === "ok").length;
  return /* @__PURE__ */ c.jsxs("div", { className: Jk, children: [
    /* @__PURE__ */ c.jsxs("header", { className: Wk, children: [
      /* @__PURE__ */ c.jsx("span", { className: e5, children: "Pre-flight" }),
      /* @__PURE__ */ c.jsxs("span", { className: t5, children: [
        a,
        "/",
        t.length,
        " OK"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("ul", { className: n5, children: t.map((s) => /* @__PURE__ */ c.jsxs("li", { className: a5, children: [
      /* @__PURE__ */ c.jsx(
        "span",
        {
          "aria-hidden": "true",
          className: `${r5} ${s5[s.status]}`
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: i5, children: s.label }),
      s.detail && /* @__PURE__ */ c.jsx("span", { className: l5, children: s.detail })
    ] }, s.id)) })
  ] });
}
var cb = "_17fbpt30", ub = "_17fbpt31", db = "_17fbpt32", c5 = "_17fbpt33", u5 = "_17fbpt34", d5 = "_17fbpt35", fb = "_17fbpt36", f5 = "_17fbpt37", h5 = "_17fbpt38";
const m5 = {
  completed: "success",
  running: "accent",
  queued: "neutral",
  failed: "danger",
  cancelled: "faint",
  partial: "warning"
};
function p5({
  runs: t,
  deploymentId: a,
  onOpenQueue: s,
  onOpenRun: i,
  emptyHint: o
}) {
  return t.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: cb, children: [
    /* @__PURE__ */ c.jsx("header", { className: ub, children: /* @__PURE__ */ c.jsx(
      "a",
      {
        className: db,
        href: `/#/extensions/nexus.audio.emotiontts/${encodeURIComponent(a)}/queue`,
        onClick: s ? (u) => {
          u.preventDefault(), s();
        } : void 0,
        children: "Open queue →"
      }
    ) }),
    /* @__PURE__ */ c.jsx("p", { className: f5, children: "No runs yet." }),
    /* @__PURE__ */ c.jsx("p", { className: h5, children: o ?? "Hit Generate to enqueue a batch." })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: cb, children: [
    /* @__PURE__ */ c.jsxs("header", { className: ub, children: [
      /* @__PURE__ */ c.jsx("span", {}),
      /* @__PURE__ */ c.jsx(
        "a",
        {
          className: db,
          href: `/#/extensions/nexus.audio.emotiontts/${encodeURIComponent(a)}/queue`,
          onClick: s ? (u) => {
            u.preventDefault(), s();
          } : void 0,
          children: "Open queue →"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx("ul", { className: c5, children: t.slice(0, 5).map((u) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: u5,
        onClick: i ? () => i(u.runId) : void 0,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: d5, children: u.runId }),
          /* @__PURE__ */ c.jsx("span", { className: `${F1.sm} ${P1[m5[u.status] ?? "neutral"]}`, children: u.status }),
          /* @__PURE__ */ c.jsx("span", { className: fb, children: g5(u.startedAt ?? u.queuedAt) }),
          /* @__PURE__ */ c.jsx("span", { className: fb, children: u.kind })
        ]
      }
    ) }, u.runId)) })
  ] });
}
function g5(t) {
  if (!t) return "—";
  const a = t > 1e12 ? Math.floor(t / 1e3) : t, s = new Date(a * 1e3);
  if (Number.isNaN(s.getTime())) return "—";
  const o = Date.now() - s.getTime();
  return o < 6e4 ? "just now" : o < 36e5 ? `${Math.floor(o / 6e4)}m ago` : o < 864e5 ? `${Math.floor(o / 36e5)}h ago` : s.toISOString().slice(0, 16).replace("T", " ");
}
const eS = g.createContext({});
function sm(t) {
  const a = g.useRef(null);
  return a.current === null && (a.current = t()), a.current;
}
const v5 = typeof window < "u", tS = v5 ? g.useLayoutEffect : g.useEffect, Jc = /* @__PURE__ */ g.createContext(null);
function y5(t, a) {
  t.indexOf(a) === -1 && t.push(a);
}
function b5(t, a) {
  const s = t.indexOf(a);
  s > -1 && t.splice(s, 1);
}
const Cr = (t, a, s) => s > a ? a : s < t ? t : s;
function hb(t, a) {
  return a ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${a}` : t;
}
let Ml = () => {
}, ai = () => {
};
typeof process < "u" && process.env?.NODE_ENV !== "production" && (Ml = (t, a, s) => {
  !t && typeof console < "u" && console.warn(hb(a, s));
}, ai = (t, a, s) => {
  if (!t)
    throw new Error(hb(a, s));
});
const Tr = {}, nS = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
function x5(t) {
  return typeof t == "object" && t !== null;
}
const aS = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function rS(t) {
  let a;
  return () => (a === void 0 && (a = t()), a);
}
const li = /* @__NO_SIDE_EFFECTS__ */ (t) => t, S5 = (t, a) => (s) => a(t(s)), Wc = (...t) => t.reduce(S5), sS = /* @__NO_SIDE_EFFECTS__ */ (t, a, s) => {
  const i = a - t;
  return i === 0 ? 1 : (s - t) / i;
};
class iS {
  constructor() {
    this.subscriptions = [];
  }
  add(a) {
    return y5(this.subscriptions, a), () => b5(this.subscriptions, a);
  }
  notify(a, s, i) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1)
        this.subscriptions[0](a, s, i);
      else
        for (let u = 0; u < o; u++) {
          const f = this.subscriptions[u];
          f && f(a, s, i);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const na = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, ua = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3;
function lS(t, a) {
  return a ? t * (1e3 / a) : 0;
}
const oS = (t, a, s) => (((1 - 3 * s + 3 * a) * t + (3 * s - 6 * a)) * t + 3 * a) * t, w5 = 1e-7, j5 = 12;
function E5(t, a, s, i, o) {
  let u, f, m = 0;
  do
    f = a + (s - a) / 2, u = oS(f, i, o) - t, u > 0 ? s = f : a = f;
  while (Math.abs(u) > w5 && ++m < j5);
  return f;
}
function Al(t, a, s, i) {
  if (t === a && s === i)
    return li;
  const o = (u) => E5(u, 0, 1, t, s);
  return (u) => u === 0 || u === 1 ? u : oS(o(u), a, i);
}
const cS = (t) => (a) => a <= 0.5 ? t(2 * a) / 2 : (2 - t(2 * (1 - a))) / 2, uS = (t) => (a) => 1 - t(1 - a), dS = /* @__PURE__ */ Al(0.33, 1.53, 0.69, 0.99), im = /* @__PURE__ */ uS(dS), fS = /* @__PURE__ */ cS(im), hS = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * im(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), lm = (t) => 1 - Math.sin(Math.acos(t)), N5 = uS(lm), mS = cS(lm), C5 = /* @__PURE__ */ Al(0.42, 0, 1, 1), T5 = /* @__PURE__ */ Al(0, 0, 0.58, 1), pS = /* @__PURE__ */ Al(0.42, 0, 0.58, 1), R5 = (t) => Array.isArray(t) && typeof t[0] != "number", gS = (t) => Array.isArray(t) && typeof t[0] == "number", mb = {
  linear: li,
  easeIn: C5,
  easeInOut: pS,
  easeOut: T5,
  circIn: lm,
  circInOut: mS,
  circOut: N5,
  backIn: im,
  backInOut: fS,
  backOut: dS,
  anticipate: hS
}, _5 = (t) => typeof t == "string", pb = (t) => {
  if (gS(t)) {
    ai(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [a, s, i, o] = t;
    return Al(a, s, i, o);
  } else if (_5(t))
    return ai(mb[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), mb[t];
  return t;
}, ic = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function M5(t, a) {
  let s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = !1, u = !1;
  const f = /* @__PURE__ */ new WeakSet();
  let m = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function y(b) {
    f.has(b) && (p.schedule(b), t()), b(m);
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (b, v = !1, S = !1) => {
      const j = S && o ? s : i;
      return v && f.add(b), j.add(b), b;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (b) => {
      i.delete(b), f.delete(b);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (b) => {
      if (m = b, o) {
        u = !0;
        return;
      }
      o = !0;
      const v = s;
      s = i, i = v, s.forEach(y), s.clear(), o = !1, u && (u = !1, p.process(b));
    }
  };
  return p;
}
const A5 = 40;
function vS(t, a) {
  let s = !1, i = !0;
  const o = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, u = () => s = !0, f = ic.reduce((R, N) => (R[N] = M5(u), R), {}), { setup: m, read: y, resolveKeyframes: p, preUpdate: b, update: v, preRender: S, render: w, postRender: j } = f, C = () => {
    const R = Tr.useManualTiming, N = R ? o.timestamp : performance.now();
    s = !1, R || (o.delta = i ? 1e3 / 60 : Math.max(Math.min(N - o.timestamp, A5), 1)), o.timestamp = N, o.isProcessing = !0, m.process(o), y.process(o), p.process(o), b.process(o), v.process(o), S.process(o), w.process(o), j.process(o), o.isProcessing = !1, s && a && (i = !1, t(C));
  }, M = () => {
    s = !0, i = !0, o.isProcessing || t(C);
  };
  return { schedule: ic.reduce((R, N) => {
    const P = f[N];
    return R[N] = (Q, ee = !1, A = !1) => (s || M(), P.schedule(Q, ee, A)), R;
  }, {}), cancel: (R) => {
    for (let N = 0; N < ic.length; N++)
      f[ic[N]].cancel(R);
  }, state: o, steps: f };
}
const { schedule: aa, cancel: uh, state: kc } = /* @__PURE__ */ vS(typeof requestAnimationFrame < "u" ? requestAnimationFrame : li, !0);
let Ec;
function k5() {
  Ec = void 0;
}
const Hn = {
  now: () => (Ec === void 0 && Hn.set(kc.isProcessing || Tr.useManualTiming ? kc.timestamp : performance.now()), Ec),
  set: (t) => {
    Ec = t, queueMicrotask(k5);
  }
}, yS = (t) => (a) => typeof a == "string" && a.startsWith(t), bS = /* @__PURE__ */ yS("--"), D5 = /* @__PURE__ */ yS("var(--"), om = (t) => D5(t) ? z5.test(t.split("/*")[0].trim()) : !1, z5 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function gb(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const oi = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, jl = {
  ...oi,
  transform: (t) => Cr(0, 1, t)
}, lc = {
  ...oi,
  default: 1
}, pl = (t) => Math.round(t * 1e5) / 1e5, cm = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function O5(t) {
  return t == null;
}
const L5 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, um = (t, a) => (s) => !!(typeof s == "string" && L5.test(s) && s.startsWith(t) || a && !O5(s) && Object.prototype.hasOwnProperty.call(s, a)), xS = (t, a, s) => (i) => {
  if (typeof i != "string")
    return i;
  const [o, u, f, m] = i.match(cm);
  return {
    [t]: parseFloat(o),
    [a]: parseFloat(u),
    [s]: parseFloat(f),
    alpha: m !== void 0 ? parseFloat(m) : 1
  };
}, $5 = (t) => Cr(0, 255, t), Bf = {
  ...oi,
  transform: (t) => Math.round($5(t))
}, Wr = {
  test: /* @__PURE__ */ um("rgb", "red"),
  parse: /* @__PURE__ */ xS("red", "green", "blue"),
  transform: ({ red: t, green: a, blue: s, alpha: i = 1 }) => "rgba(" + Bf.transform(t) + ", " + Bf.transform(a) + ", " + Bf.transform(s) + ", " + pl(jl.transform(i)) + ")"
};
function U5(t) {
  let a = "", s = "", i = "", o = "";
  return t.length > 5 ? (a = t.substring(1, 3), s = t.substring(3, 5), i = t.substring(5, 7), o = t.substring(7, 9)) : (a = t.substring(1, 2), s = t.substring(2, 3), i = t.substring(3, 4), o = t.substring(4, 5), a += a, s += s, i += i, o += o), {
    red: parseInt(a, 16),
    green: parseInt(s, 16),
    blue: parseInt(i, 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const dh = {
  test: /* @__PURE__ */ um("#"),
  parse: U5,
  transform: Wr.transform
}, kl = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (a) => typeof a == "string" && a.endsWith(t) && a.split(" ").length === 1,
  parse: parseFloat,
  transform: (a) => `${a}${t}`
}), br = /* @__PURE__ */ kl("deg"), Ws = /* @__PURE__ */ kl("%"), De = /* @__PURE__ */ kl("px"), B5 = /* @__PURE__ */ kl("vh"), I5 = /* @__PURE__ */ kl("vw"), vb = {
  ...Ws,
  parse: (t) => Ws.parse(t) / 100,
  transform: (t) => Ws.transform(t * 100)
}, Zs = {
  test: /* @__PURE__ */ um("hsl", "hue"),
  parse: /* @__PURE__ */ xS("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: a, lightness: s, alpha: i = 1 }) => "hsla(" + Math.round(t) + ", " + Ws.transform(pl(a)) + ", " + Ws.transform(pl(s)) + ", " + pl(jl.transform(i)) + ")"
}, nn = {
  test: (t) => Wr.test(t) || dh.test(t) || Zs.test(t),
  parse: (t) => Wr.test(t) ? Wr.parse(t) : Zs.test(t) ? Zs.parse(t) : dh.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Wr.transform(t) : Zs.transform(t),
  getAnimatableNone: (t) => {
    const a = nn.parse(t);
    return a.alpha = 0, nn.transform(a);
  }
}, V5 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function q5(t) {
  return isNaN(t) && typeof t == "string" && (t.match(cm)?.length || 0) + (t.match(V5)?.length || 0) > 0;
}
const SS = "number", wS = "color", H5 = "var", F5 = "var(", yb = "${}", P5 = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ri(t) {
  const a = t.toString(), s = [], i = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let u = 0;
  const m = a.replace(P5, (y) => (nn.test(y) ? (i.color.push(u), o.push(wS), s.push(nn.parse(y))) : y.startsWith(F5) ? (i.var.push(u), o.push(H5), s.push(y)) : (i.number.push(u), o.push(SS), s.push(parseFloat(y))), ++u, yb)).split(yb);
  return { values: s, split: m, indexes: i, types: o };
}
function Y5(t) {
  return ri(t).values;
}
function jS({ split: t, types: a }) {
  const s = t.length;
  return (i) => {
    let o = "";
    for (let u = 0; u < s; u++)
      if (o += t[u], i[u] !== void 0) {
        const f = a[u];
        f === SS ? o += pl(i[u]) : f === wS ? o += nn.transform(i[u]) : o += i[u];
      }
    return o;
  };
}
function G5(t) {
  return jS(ri(t));
}
const K5 = (t) => typeof t == "number" ? 0 : nn.test(t) ? nn.getAnimatableNone(t) : t, X5 = (t, a) => typeof t == "number" ? a?.trim().endsWith("/") ? t : 0 : K5(t);
function Q5(t) {
  const a = ri(t);
  return jS(a)(a.values.map((i, o) => X5(i, a.split[o])));
}
const da = {
  test: q5,
  parse: Y5,
  createTransformer: G5,
  getAnimatableNone: Q5
};
function If(t, a, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? t + (a - t) * 6 * s : s < 1 / 2 ? a : s < 2 / 3 ? t + (a - t) * (2 / 3 - s) * 6 : t;
}
function Z5({ hue: t, saturation: a, lightness: s, alpha: i }) {
  t /= 360, a /= 100, s /= 100;
  let o = 0, u = 0, f = 0;
  if (!a)
    o = u = f = s;
  else {
    const m = s < 0.5 ? s * (1 + a) : s + a - s * a, y = 2 * s - m;
    o = If(y, m, t + 1 / 3), u = If(y, m, t), f = If(y, m, t - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(u * 255),
    blue: Math.round(f * 255),
    alpha: i
  };
}
function Dc(t, a) {
  return (s) => s > 0 ? a : t;
}
const Dl = (t, a, s) => t + (a - t) * s, Vf = (t, a, s) => {
  const i = t * t, o = s * (a * a - i) + i;
  return o < 0 ? 0 : Math.sqrt(o);
}, J5 = [dh, Wr, Zs], W5 = (t) => J5.find((a) => a.test(t));
function bb(t) {
  const a = W5(t);
  if (Ml(!!a, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !a)
    return !1;
  let s = a.parse(t);
  return a === Zs && (s = Z5(s)), s;
}
const xb = (t, a) => {
  const s = bb(t), i = bb(a);
  if (!s || !i)
    return Dc(t, a);
  const o = { ...s };
  return (u) => (o.red = Vf(s.red, i.red, u), o.green = Vf(s.green, i.green, u), o.blue = Vf(s.blue, i.blue, u), o.alpha = Dl(s.alpha, i.alpha, u), Wr.transform(o));
}, fh = /* @__PURE__ */ new Set(["none", "hidden"]);
function eD(t, a) {
  return fh.has(t) ? (s) => s <= 0 ? t : a : (s) => s >= 1 ? a : t;
}
function tD(t, a) {
  return (s) => Dl(t, a, s);
}
function dm(t) {
  return typeof t == "number" ? tD : typeof t == "string" ? om(t) ? Dc : nn.test(t) ? xb : rD : Array.isArray(t) ? ES : typeof t == "object" ? nn.test(t) ? xb : nD : Dc;
}
function ES(t, a) {
  const s = [...t], i = s.length, o = t.map((u, f) => dm(u)(u, a[f]));
  return (u) => {
    for (let f = 0; f < i; f++)
      s[f] = o[f](u);
    return s;
  };
}
function nD(t, a) {
  const s = { ...t, ...a }, i = {};
  for (const o in s)
    t[o] !== void 0 && a[o] !== void 0 && (i[o] = dm(t[o])(t[o], a[o]));
  return (o) => {
    for (const u in i)
      s[u] = i[u](o);
    return s;
  };
}
function aD(t, a) {
  const s = [], i = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < a.values.length; o++) {
    const u = a.types[o], f = t.indexes[u][i[u]], m = t.values[f] ?? 0;
    s[o] = m, i[u]++;
  }
  return s;
}
const rD = (t, a) => {
  const s = da.createTransformer(a), i = ri(t), o = ri(a);
  return i.indexes.var.length === o.indexes.var.length && i.indexes.color.length === o.indexes.color.length && i.indexes.number.length >= o.indexes.number.length ? fh.has(t) && !o.values.length || fh.has(a) && !i.values.length ? eD(t, a) : Wc(ES(aD(i, o), o.values), s) : (Ml(!0, `Complex values '${t}' and '${a}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Dc(t, a));
};
function NS(t, a, s) {
  return typeof t == "number" && typeof a == "number" && typeof s == "number" ? Dl(t, a, s) : dm(t)(t, a);
}
const sD = (t) => {
  const a = ({ timestamp: s }) => t(s);
  return {
    start: (s = !0) => aa.update(a, s),
    stop: () => uh(a),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => kc.isProcessing ? kc.timestamp : Hn.now()
  };
}, CS = (t, a, s = 10) => {
  let i = "";
  const o = Math.max(Math.round(a / s), 2);
  for (let u = 0; u < o; u++)
    i += Math.round(t(u / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${i.substring(0, i.length - 2)})`;
}, zc = 2e4;
function fm(t) {
  let a = 0;
  const s = 50;
  let i = t.next(a);
  for (; !i.done && a < zc; )
    a += s, i = t.next(a);
  return a >= zc ? 1 / 0 : a;
}
function iD(t, a = 100, s) {
  const i = s({ ...t, keyframes: [0, a] }), o = Math.min(fm(i), zc);
  return {
    type: "keyframes",
    ease: (u) => i.next(o * u).value / a,
    duration: /* @__PURE__ */ ua(o)
  };
}
const Vt = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function hh(t, a) {
  return t * Math.sqrt(1 - a * a);
}
const lD = 12;
function oD(t, a, s) {
  let i = s;
  for (let o = 1; o < lD; o++)
    i = i - t(i) / a(i);
  return i;
}
const qf = 1e-3;
function cD({ duration: t = Vt.duration, bounce: a = Vt.bounce, velocity: s = Vt.velocity, mass: i = Vt.mass }) {
  let o, u;
  Ml(t <= /* @__PURE__ */ na(Vt.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let f = 1 - a;
  f = Cr(Vt.minDamping, Vt.maxDamping, f), t = Cr(Vt.minDuration, Vt.maxDuration, /* @__PURE__ */ ua(t)), f < 1 ? (o = (p) => {
    const b = p * f, v = b * t, S = b - s, w = hh(p, f), j = Math.exp(-v);
    return qf - S / w * j;
  }, u = (p) => {
    const v = p * f * t, S = v * s + s, w = Math.pow(f, 2) * Math.pow(p, 2) * t, j = Math.exp(-v), C = hh(Math.pow(p, 2), f);
    return (-o(p) + qf > 0 ? -1 : 1) * ((S - w) * j) / C;
  }) : (o = (p) => {
    const b = Math.exp(-p * t), v = (p - s) * t + 1;
    return -qf + b * v;
  }, u = (p) => {
    const b = Math.exp(-p * t), v = (s - p) * (t * t);
    return b * v;
  });
  const m = 5 / t, y = oD(o, u, m);
  if (t = /* @__PURE__ */ na(t), isNaN(y))
    return {
      stiffness: Vt.stiffness,
      damping: Vt.damping,
      duration: t
    };
  {
    const p = Math.pow(y, 2) * i;
    return {
      stiffness: p,
      damping: f * 2 * Math.sqrt(i * p),
      duration: t
    };
  }
}
const uD = ["duration", "bounce"], dD = ["stiffness", "damping", "mass"];
function Sb(t, a) {
  return a.some((s) => t[s] !== void 0);
}
function fD(t) {
  let a = {
    velocity: Vt.velocity,
    stiffness: Vt.stiffness,
    damping: Vt.damping,
    mass: Vt.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!Sb(t, dD) && Sb(t, uD))
    if (a.velocity = 0, t.visualDuration) {
      const s = t.visualDuration, i = 2 * Math.PI / (s * 1.2), o = i * i, u = 2 * Cr(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(o);
      a = {
        ...a,
        mass: Vt.mass,
        stiffness: o,
        damping: u
      };
    } else {
      const s = cD({ ...t, velocity: 0 });
      a = {
        ...a,
        ...s,
        mass: Vt.mass
      }, a.isResolvedFromDuration = !0;
    }
  return a;
}
function Oc(t = Vt.visualDuration, a = Vt.bounce) {
  const s = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: a
  } : t;
  let { restSpeed: i, restDelta: o } = s;
  const u = s.keyframes[0], f = s.keyframes[s.keyframes.length - 1], m = { done: !1, value: u }, { stiffness: y, damping: p, mass: b, duration: v, velocity: S, isResolvedFromDuration: w } = fD({
    ...s,
    velocity: -/* @__PURE__ */ ua(s.velocity || 0)
  }), j = S || 0, C = p / (2 * Math.sqrt(y * b)), M = f - u, T = /* @__PURE__ */ ua(Math.sqrt(y / b)), O = Math.abs(M) < 5;
  i || (i = O ? Vt.restSpeed.granular : Vt.restSpeed.default), o || (o = O ? Vt.restDelta.granular : Vt.restDelta.default);
  let R, N, P, Q, ee, A;
  if (C < 1)
    P = hh(T, C), Q = (j + C * T * M) / P, R = (_) => {
      const B = Math.exp(-C * T * _);
      return f - B * (Q * Math.sin(P * _) + M * Math.cos(P * _));
    }, ee = C * T * Q + M * P, A = C * T * M - Q * P, N = (_) => Math.exp(-C * T * _) * (ee * Math.sin(P * _) + A * Math.cos(P * _));
  else if (C === 1) {
    R = (B) => f - Math.exp(-T * B) * (M + (j + T * M) * B);
    const _ = j + T * M;
    N = (B) => Math.exp(-T * B) * (T * _ * B - j);
  } else {
    const _ = T * Math.sqrt(C * C - 1);
    R = (X) => {
      const ie = Math.exp(-C * T * X), k = Math.min(_ * X, 300);
      return f - ie * ((j + C * T * M) * Math.sinh(k) + _ * M * Math.cosh(k)) / _;
    };
    const B = (j + C * T * M) / _, J = C * T * B - M * _, Y = C * T * M - B * _;
    N = (X) => {
      const ie = Math.exp(-C * T * X), k = Math.min(_ * X, 300);
      return ie * (J * Math.sinh(k) + Y * Math.cosh(k));
    };
  }
  const I = {
    calculatedDuration: w && v || null,
    velocity: (_) => /* @__PURE__ */ na(N(_)),
    next: (_) => {
      if (!w && C < 1) {
        const J = Math.exp(-C * T * _), Y = Math.sin(P * _), X = Math.cos(P * _), ie = f - J * (Q * Y + M * X), k = /* @__PURE__ */ na(J * (ee * Y + A * X));
        return m.done = Math.abs(k) <= i && Math.abs(f - ie) <= o, m.value = m.done ? f : ie, m;
      }
      const B = R(_);
      if (w)
        m.done = _ >= v;
      else {
        const J = /* @__PURE__ */ na(N(_));
        m.done = Math.abs(J) <= i && Math.abs(f - B) <= o;
      }
      return m.value = m.done ? f : B, m;
    },
    toString: () => {
      const _ = Math.min(fm(I), zc), B = CS((J) => I.next(_ * J).value, _, 30);
      return _ + "ms " + B;
    },
    toTransition: () => {
    }
  };
  return I;
}
Oc.applyToOptions = (t) => {
  const a = iD(t, 100, Oc);
  return t.ease = a.ease, t.duration = /* @__PURE__ */ na(a.duration), t.type = "keyframes", t;
};
const hD = 5;
function TS(t, a, s) {
  const i = Math.max(a - hD, 0);
  return lS(s - t(i), a - i);
}
function mh({ keyframes: t, velocity: a = 0, power: s = 0.8, timeConstant: i = 325, bounceDamping: o = 10, bounceStiffness: u = 500, modifyTarget: f, min: m, max: y, restDelta: p = 0.5, restSpeed: b }) {
  const v = t[0], S = {
    done: !1,
    value: v
  }, w = (A) => m !== void 0 && A < m || y !== void 0 && A > y, j = (A) => m === void 0 ? y : y === void 0 || Math.abs(m - A) < Math.abs(y - A) ? m : y;
  let C = s * a;
  const M = v + C, T = f === void 0 ? M : f(M);
  T !== M && (C = T - v);
  const O = (A) => -C * Math.exp(-A / i), R = (A) => T + O(A), N = (A) => {
    const I = O(A), _ = R(A);
    S.done = Math.abs(I) <= p, S.value = S.done ? T : _;
  };
  let P, Q;
  const ee = (A) => {
    w(S.value) && (P = A, Q = Oc({
      keyframes: [S.value, j(S.value)],
      velocity: TS(R, A, S.value),
      // TODO: This should be passing * 1000
      damping: o,
      stiffness: u,
      restDelta: p,
      restSpeed: b
    }));
  };
  return ee(0), {
    calculatedDuration: null,
    next: (A) => {
      let I = !1;
      return !Q && P === void 0 && (I = !0, N(A), ee(A)), P !== void 0 && A >= P ? Q.next(A - P) : (!I && N(A), S);
    }
  };
}
function mD(t, a, s) {
  const i = [], o = s || Tr.mix || NS, u = t.length - 1;
  for (let f = 0; f < u; f++) {
    let m = o(t[f], t[f + 1]);
    if (a) {
      const y = Array.isArray(a) ? a[f] || li : a;
      m = Wc(y, m);
    }
    i.push(m);
  }
  return i;
}
function pD(t, a, { clamp: s = !0, ease: i, mixer: o } = {}) {
  const u = t.length;
  if (ai(u === a.length, "Both input and output ranges must be the same length", "range-length"), u === 1)
    return () => a[0];
  if (u === 2 && a[0] === a[1])
    return () => a[1];
  const f = t[0] === t[1];
  t[0] > t[u - 1] && (t = [...t].reverse(), a = [...a].reverse());
  const m = mD(a, i, o), y = m.length, p = (b) => {
    if (f && b < t[0])
      return a[0];
    let v = 0;
    if (y > 1)
      for (; v < t.length - 2 && !(b < t[v + 1]); v++)
        ;
    const S = /* @__PURE__ */ sS(t[v], t[v + 1], b);
    return m[v](S);
  };
  return s ? (b) => p(Cr(t[0], t[u - 1], b)) : p;
}
function gD(t, a) {
  const s = t[t.length - 1];
  for (let i = 1; i <= a; i++) {
    const o = /* @__PURE__ */ sS(0, a, i);
    t.push(Dl(s, 1, o));
  }
}
function vD(t) {
  const a = [0];
  return gD(a, t.length - 1), a;
}
function yD(t, a) {
  return t.map((s) => s * a);
}
function bD(t, a) {
  return t.map(() => a || pS).splice(0, t.length - 1);
}
function gl({ duration: t = 300, keyframes: a, times: s, ease: i = "easeInOut" }) {
  const o = R5(i) ? i.map(pb) : pb(i), u = {
    done: !1,
    value: a[0]
  }, f = yD(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    s && s.length === a.length ? s : vD(a),
    t
  ), m = pD(f, a, {
    ease: Array.isArray(o) ? o : bD(a, o)
  });
  return {
    calculatedDuration: t,
    next: (y) => (u.value = m(y), u.done = y >= t, u)
  };
}
const xD = (t) => t !== null;
function eu(t, { repeat: a, repeatType: s = "loop" }, i, o = 1) {
  const u = t.filter(xD), m = o < 0 || a && s !== "loop" && a % 2 === 1 ? 0 : u.length - 1;
  return !m || i === void 0 ? u[m] : i;
}
const SD = {
  decay: mh,
  inertia: mh,
  tween: gl,
  keyframes: gl,
  spring: Oc
};
function RS(t) {
  typeof t.type == "string" && (t.type = SD[t.type]);
}
class hm {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((a) => {
      this.resolve = a;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(a, s) {
    return this.finished.then(a, s);
  }
}
const wD = (t) => t / 100;
class Lc extends hm {
  constructor(a) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: s } = this.options;
      s && s.updatedAt !== Hn.now() && this.tick(Hn.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = a, this.initAnimation(), this.play(), a.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: a } = this;
    RS(a);
    const { type: s = gl, repeat: i = 0, repeatDelay: o = 0, repeatType: u, velocity: f = 0 } = a;
    let { keyframes: m } = a;
    const y = s || gl;
    y !== gl && typeof m[0] != "number" && (this.mixKeyframes = Wc(wD, NS(m[0], m[1])), m = [0, 100]);
    const p = y({ ...a, keyframes: m });
    u === "mirror" && (this.mirroredGenerator = y({
      ...a,
      keyframes: [...m].reverse(),
      velocity: -f
    })), p.calculatedDuration === null && (p.calculatedDuration = fm(p));
    const { calculatedDuration: b } = p;
    this.calculatedDuration = b, this.resolvedDuration = b + o, this.totalDuration = this.resolvedDuration * (i + 1) - o, this.generator = p;
  }
  updateTime(a) {
    const s = Math.round(a - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = s;
  }
  tick(a, s = !1) {
    const { generator: i, totalDuration: o, mixKeyframes: u, mirroredGenerator: f, resolvedDuration: m, calculatedDuration: y } = this;
    if (this.startTime === null)
      return i.next(0);
    const { delay: p = 0, keyframes: b, repeat: v, repeatType: S, repeatDelay: w, type: j, onUpdate: C, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, a) : this.speed < 0 && (this.startTime = Math.min(a - o / this.speed, this.startTime)), s ? this.currentTime = a : this.updateTime(a);
    const T = this.currentTime - p * (this.playbackSpeed >= 0 ? 1 : -1), O = this.playbackSpeed >= 0 ? T < 0 : T > o;
    this.currentTime = Math.max(T, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
    let R = this.currentTime, N = i;
    if (v) {
      const A = Math.min(this.currentTime, o) / m;
      let I = Math.floor(A), _ = A % 1;
      !_ && A >= 1 && (_ = 1), _ === 1 && I--, I = Math.min(I, v + 1), !!(I % 2) && (S === "reverse" ? (_ = 1 - _, w && (_ -= w / m)) : S === "mirror" && (N = f)), R = Cr(0, 1, _) * m;
    }
    let P;
    O ? (this.delayState.value = b[0], P = this.delayState) : P = N.next(R), u && !O && (P.value = u(P.value));
    let { done: Q } = P;
    !O && y !== null && (Q = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const ee = this.holdTime === null && (this.state === "finished" || this.state === "running" && Q);
    return ee && j !== mh && (P.value = eu(b, this.options, M, this.speed)), C && C(P.value), ee && this.finish(), P;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(a, s) {
    return this.finished.then(a, s);
  }
  get duration() {
    return /* @__PURE__ */ ua(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ua(a);
  }
  get time() {
    return /* @__PURE__ */ ua(this.currentTime);
  }
  set time(a) {
    a = /* @__PURE__ */ na(a), this.currentTime = a, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = a : this.driver && (this.startTime = this.driver.now() - a / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = a, this.tick(a));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const a = this.currentTime;
    if (a <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(a);
    const s = this.generator.next(a).value;
    return TS((i) => this.generator.next(i).value, a, s);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(a) {
    const s = this.playbackSpeed !== a;
    s && this.driver && this.updateTime(Hn.now()), this.playbackSpeed = a, s && this.driver && (this.time = /* @__PURE__ */ ua(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: a = sD, startTime: s } = this.options;
    this.driver || (this.driver = a((o) => this.tick(o))), this.options.onPlay?.();
    const i = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = i) : this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = s ?? i), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Hn.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(a) {
    return this.startTime = 0, this.tick(a, !0);
  }
  attachTimeline(a) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), a.observe(this);
  }
}
function jD(t) {
  for (let a = 1; a < t.length; a++)
    t[a] ?? (t[a] = t[a - 1]);
}
const es = (t) => t * 180 / Math.PI, ph = (t) => {
  const a = es(Math.atan2(t[1], t[0]));
  return gh(a);
}, ED = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: ph,
  rotateZ: ph,
  skewX: (t) => es(Math.atan(t[1])),
  skewY: (t) => es(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, gh = (t) => (t = t % 360, t < 0 && (t += 360), t), wb = ph, jb = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), Eb = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), ND = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: jb,
  scaleY: Eb,
  scale: (t) => (jb(t) + Eb(t)) / 2,
  rotateX: (t) => gh(es(Math.atan2(t[6], t[5]))),
  rotateY: (t) => gh(es(Math.atan2(-t[2], t[0]))),
  rotateZ: wb,
  rotate: wb,
  skewX: (t) => es(Math.atan(t[4])),
  skewY: (t) => es(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function vh(t) {
  return t.includes("scale") ? 1 : 0;
}
function yh(t, a) {
  if (!t || t === "none")
    return vh(a);
  const s = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let i, o;
  if (s)
    i = ND, o = s;
  else {
    const m = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    i = ED, o = m;
  }
  if (!o)
    return vh(a);
  const u = i[a], f = o[1].split(",").map(TD);
  return typeof u == "function" ? u(f) : f[u];
}
const CD = (t, a) => {
  const { transform: s = "none" } = getComputedStyle(t);
  return yh(s, a);
};
function TD(t) {
  return parseFloat(t.trim());
}
const ci = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], ui = new Set(ci), Nb = (t) => t === oi || t === De, RD = /* @__PURE__ */ new Set(["x", "y", "z"]), _D = ci.filter((t) => !RD.has(t));
function MD(t) {
  const a = [];
  return _D.forEach((s) => {
    const i = t.getValue(s);
    i !== void 0 && (a.push([s, i.get()]), i.set(s.startsWith("scale") ? 1 : 0));
  }), a;
}
const Er = {
  // Dimensions
  width: ({ x: t }, { paddingLeft: a = "0", paddingRight: s = "0", boxSizing: i }) => {
    const o = t.max - t.min;
    return i === "border-box" ? o : o - parseFloat(a) - parseFloat(s);
  },
  height: ({ y: t }, { paddingTop: a = "0", paddingBottom: s = "0", boxSizing: i }) => {
    const o = t.max - t.min;
    return i === "border-box" ? o : o - parseFloat(a) - parseFloat(s);
  },
  top: (t, { top: a }) => parseFloat(a),
  left: (t, { left: a }) => parseFloat(a),
  bottom: ({ y: t }, { top: a }) => parseFloat(a) + (t.max - t.min),
  right: ({ x: t }, { left: a }) => parseFloat(a) + (t.max - t.min),
  // Transform
  x: (t, { transform: a }) => yh(a, "x"),
  y: (t, { transform: a }) => yh(a, "y")
};
Er.translateX = Er.x;
Er.translateY = Er.y;
const ns = /* @__PURE__ */ new Set();
let bh = !1, xh = !1, Sh = !1;
function _S() {
  if (xh) {
    const t = Array.from(ns).filter((i) => i.needsMeasurement), a = new Set(t.map((i) => i.element)), s = /* @__PURE__ */ new Map();
    a.forEach((i) => {
      const o = MD(i);
      o.length && (s.set(i, o), i.render());
    }), t.forEach((i) => i.measureInitialState()), a.forEach((i) => {
      i.render();
      const o = s.get(i);
      o && o.forEach(([u, f]) => {
        i.getValue(u)?.set(f);
      });
    }), t.forEach((i) => i.measureEndState()), t.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  xh = !1, bh = !1, ns.forEach((t) => t.complete(Sh)), ns.clear();
}
function MS() {
  ns.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (xh = !0);
  });
}
function AD() {
  Sh = !0, MS(), _S(), Sh = !1;
}
class mm {
  constructor(a, s, i, o, u, f = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...a], this.onComplete = s, this.name = i, this.motionValue = o, this.element = u, this.isAsync = f;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (ns.add(this), bh || (bh = !0, aa.read(MS), aa.resolveKeyframes(_S))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, name: s, element: i, motionValue: o } = this;
    if (a[0] === null) {
      const u = o?.get(), f = a[a.length - 1];
      if (u !== void 0)
        a[0] = u;
      else if (i && s) {
        const m = i.readValue(s, f);
        m != null && (a[0] = m);
      }
      a[0] === void 0 && (a[0] = f), o && u === void 0 && o.set(a[0]);
    }
    jD(a);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(a = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, a), ns.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (ns.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const kD = (t) => t.startsWith("--");
function AS(t, a, s) {
  kD(a) ? t.style.setProperty(a, s) : t.style[a] = s;
}
const DD = {};
function kS(t, a) {
  const s = /* @__PURE__ */ rS(t);
  return () => DD[a] ?? s();
}
const zD = /* @__PURE__ */ kS(() => window.ScrollTimeline !== void 0, "scrollTimeline"), DS = /* @__PURE__ */ kS(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), fl = ([t, a, s, i]) => `cubic-bezier(${t}, ${a}, ${s}, ${i})`, Cb = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ fl([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ fl([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ fl([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ fl([0.33, 1.53, 0.69, 0.99])
};
function zS(t, a) {
  if (t)
    return typeof t == "function" ? DS() ? CS(t, a) : "ease-out" : gS(t) ? fl(t) : Array.isArray(t) ? t.map((s) => zS(s, a) || Cb.easeOut) : Cb[t];
}
function OD(t, a, s, { delay: i = 0, duration: o = 300, repeat: u = 0, repeatType: f = "loop", ease: m = "easeOut", times: y } = {}, p = void 0) {
  const b = {
    [a]: s
  };
  y && (b.offset = y);
  const v = zS(m, o);
  Array.isArray(v) && (b.easing = v);
  const S = {
    delay: i,
    duration: o,
    easing: Array.isArray(v) ? "linear" : v,
    fill: "both",
    iterations: u + 1,
    direction: f === "reverse" ? "alternate" : "normal"
  };
  return p && (S.pseudoElement = p), t.animate(b, S);
}
function OS(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function LD({ type: t, ...a }) {
  return OS(t) && DS() ? t.applyToOptions(a) : (a.duration ?? (a.duration = 300), a.ease ?? (a.ease = "easeOut"), a);
}
class LS extends hm {
  constructor(a) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !a)
      return;
    const { element: s, name: i, keyframes: o, pseudoElement: u, allowFlatten: f = !1, finalKeyframe: m, onComplete: y } = a;
    this.isPseudoElement = !!u, this.allowFlatten = f, this.options = a, ai(typeof a.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const p = LD(a);
    this.animation = OD(s, i, o, p, u), p.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !u) {
        const b = eu(o, this.options, m, this.speed);
        this.updateMotionValue && this.updateMotionValue(b), AS(s, i, b), this.animation.cancel();
      }
      y?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: a } = this;
    a === "idle" || a === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    const a = this.options?.element;
    !this.isPseudoElement && a?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const a = this.animation.effect?.getComputedTiming?.().duration || 0;
    return /* @__PURE__ */ ua(Number(a));
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ ua(a);
  }
  get time() {
    return /* @__PURE__ */ ua(Number(this.animation.currentTime) || 0);
  }
  set time(a) {
    const s = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ na(a), s && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(a) {
    a < 0 && (this.finishedTime = null), this.animation.playbackRate = a;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(a) {
    this.manualStartTime = this.animation.startTime = a;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: a, rangeStart: s, rangeEnd: i, observe: o }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, a && zD() ? (this.animation.timeline = a, s && (this.animation.rangeStart = s), i && (this.animation.rangeEnd = i), li) : o(this);
  }
}
const $S = {
  anticipate: hS,
  backInOut: fS,
  circInOut: mS
};
function $D(t) {
  return t in $S;
}
function UD(t) {
  typeof t.ease == "string" && $D(t.ease) && (t.ease = $S[t.ease]);
}
const Hf = 10;
class BD extends LS {
  constructor(a) {
    UD(a), RS(a), super(a), a.startTime !== void 0 && a.autoplay !== !1 && (this.startTime = a.startTime), this.options = a;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(a) {
    const { motionValue: s, onUpdate: i, onComplete: o, element: u, ...f } = this.options;
    if (!s)
      return;
    if (a !== void 0) {
      s.set(a);
      return;
    }
    const m = new Lc({
      ...f,
      autoplay: !1
    }), y = Math.max(Hf, Hn.now() - this.startTime), p = Cr(0, Hf, y - Hf), b = m.sample(y).value, { name: v } = this.options;
    u && v && AS(u, v, b), s.setWithVelocity(m.sample(Math.max(0, y - p)).value, b, p), m.stop();
  }
}
const Tb = (t, a) => a === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(da.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function ID(t) {
  const a = t[0];
  if (t.length === 1)
    return !0;
  for (let s = 0; s < t.length; s++)
    if (t[s] !== a)
      return !0;
}
function VD(t, a, s, i) {
  const o = t[0];
  if (o === null)
    return !1;
  if (a === "display" || a === "visibility")
    return !0;
  const u = t[t.length - 1], f = Tb(o, a), m = Tb(u, a);
  return Ml(f === m, `You are trying to animate ${a} from "${o}" to "${u}". "${f ? u : o}" is not an animatable value.`, "value-not-animatable"), !f || !m ? !1 : ID(t) || (s === "spring" || OS(s)) && i;
}
function wh(t) {
  t.duration = 0, t.type = "keyframes";
}
const US = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]), qD = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function HD(t) {
  for (let a = 0; a < t.length; a++)
    if (typeof t[a] == "string" && qD.test(t[a]))
      return !0;
  return !1;
}
const FD = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), PD = /* @__PURE__ */ rS(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function YD(t) {
  const { motionValue: a, name: s, repeatDelay: i, repeatType: o, damping: u, type: f, keyframes: m } = t;
  if (!(a?.owner?.current instanceof HTMLElement))
    return !1;
  const { onUpdate: p, transformTemplate: b } = a.owner.getProps();
  return PD() && s && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (US.has(s) || FD.has(s) && HD(m)) && (s !== "transform" || !b) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !p && !i && o !== "mirror" && u !== 0 && f !== "inertia";
}
const GD = 40;
class KD extends hm {
  constructor({ autoplay: a = !0, delay: s = 0, type: i = "keyframes", repeat: o = 0, repeatDelay: u = 0, repeatType: f = "loop", keyframes: m, name: y, motionValue: p, element: b, ...v }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Hn.now();
    const S = {
      autoplay: a,
      delay: s,
      type: i,
      repeat: o,
      repeatDelay: u,
      repeatType: f,
      name: y,
      motionValue: p,
      element: b,
      ...v
    }, w = b?.KeyframeResolver || mm;
    this.keyframeResolver = new w(m, (j, C, M) => this.onKeyframesResolved(j, C, S, !M), y, p, b), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(a, s, i, o) {
    this.keyframeResolver = void 0;
    const { name: u, type: f, velocity: m, delay: y, isHandoff: p, onUpdate: b } = i;
    this.resolvedAt = Hn.now();
    let v = !0;
    VD(a, u, f, m) || (v = !1, (Tr.instantAnimations || !y) && b?.(eu(a, i, s)), a[0] = a[a.length - 1], wh(i), i.repeat = 0);
    const w = {
      startTime: o ? this.resolvedAt ? this.resolvedAt - this.createdAt > GD ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: s,
      ...i,
      keyframes: a
    }, j = v && !p && YD(w), C = w.motionValue?.owner?.current;
    let M;
    if (j)
      try {
        M = new BD({
          ...w,
          element: C
        });
      } catch {
        M = new Lc(w);
      }
    else
      M = new Lc(w);
    M.finished.then(() => {
      this.notifyFinished();
    }).catch(li), this.pendingTimeline && (this.stopTimeline = M.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = M;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(a, s) {
    return this.finished.finally(a).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), AD()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(a) {
    this.animation.time = a;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(a) {
    this.animation.speed = a;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(a) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(a) : this.pendingTimeline = a, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function BS(t, a, s, i = 0, o = 1) {
  const u = Array.from(t).sort((p, b) => p.sortNodePosition(b)).indexOf(a), f = t.size, m = (f - 1) * i;
  return typeof s == "function" ? s(u, f) : o === 1 ? u * i : m - u * i;
}
const XD = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function QD(t) {
  const a = XD.exec(t);
  if (!a)
    return [,];
  const [, s, i, o] = a;
  return [`--${s ?? i}`, o];
}
const ZD = 4;
function IS(t, a, s = 1) {
  ai(s <= ZD, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [i, o] = QD(t);
  if (!i)
    return;
  const u = window.getComputedStyle(a).getPropertyValue(i);
  if (u) {
    const f = u.trim();
    return nS(f) ? parseFloat(f) : f;
  }
  return om(o) ? IS(o, a, s + 1) : o;
}
const JD = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, WD = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), ez = {
  type: "keyframes",
  duration: 0.8
}, tz = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, nz = (t, { keyframes: a }) => a.length > 2 ? ez : ui.has(t) ? t.startsWith("scale") ? WD(a[1]) : JD : tz;
function VS(t, a) {
  if (t?.inherit && a) {
    const { inherit: s, ...i } = t;
    return { ...a, ...i };
  }
  return t;
}
function qS(t, a) {
  const s = t?.[a] ?? t?.default ?? t;
  return s !== t ? VS(s, t) : s;
}
const az = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function rz(t) {
  for (const a in t)
    if (!az.has(a))
      return !0;
  return !1;
}
const sz = (t, a, s, i = {}, o, u) => (f) => {
  const m = qS(i, t) || {}, y = m.delay || i.delay || 0;
  let { elapsed: p = 0 } = i;
  p = p - /* @__PURE__ */ na(y);
  const b = {
    keyframes: Array.isArray(s) ? s : [null, s],
    ease: "easeOut",
    velocity: a.getVelocity(),
    ...m,
    delay: -p,
    onUpdate: (S) => {
      a.set(S), m.onUpdate && m.onUpdate(S);
    },
    onComplete: () => {
      f(), m.onComplete && m.onComplete();
    },
    name: t,
    motionValue: a,
    element: u ? void 0 : o
  };
  rz(m) || Object.assign(b, nz(t, b)), b.duration && (b.duration = /* @__PURE__ */ na(b.duration)), b.repeatDelay && (b.repeatDelay = /* @__PURE__ */ na(b.repeatDelay)), b.from !== void 0 && (b.keyframes[0] = b.from);
  let v = !1;
  if ((b.type === !1 || b.duration === 0 && !b.repeatDelay) && (wh(b), b.delay === 0 && (v = !0)), (Tr.instantAnimations || Tr.skipAnimations || o?.shouldSkipAnimations) && (v = !0, wh(b), b.delay = 0), b.allowFlatten = !m.type && !m.ease, v && !u && a.get() !== void 0) {
    const S = eu(b.keyframes, m);
    if (S !== void 0) {
      aa.update(() => {
        b.onUpdate(S), b.onComplete();
      });
      return;
    }
  }
  return m.isSync ? new Lc(b) : new KD(b);
};
function Rb(t) {
  const a = [{}, {}];
  return t?.values.forEach((s, i) => {
    a[0][i] = s.get(), a[1][i] = s.getVelocity();
  }), a;
}
function pm(t, a, s, i) {
  if (typeof a == "function") {
    const [o, u] = Rb(i);
    a = a(s !== void 0 ? s : t.custom, o, u);
  }
  if (typeof a == "string" && (a = t.variants && t.variants[a]), typeof a == "function") {
    const [o, u] = Rb(i);
    a = a(s !== void 0 ? s : t.custom, o, u);
  }
  return a;
}
function as(t, a, s) {
  const i = t.getProps();
  return pm(i, a, s !== void 0 ? s : i.custom, t);
}
const HS = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ci
]), _b = 30, iz = (t) => !isNaN(parseFloat(t));
class lz {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(a, s = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (i) => {
      const o = Hn.now();
      if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(i), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const u of this.dependents)
          u.dirty();
    }, this.hasAnimated = !1, this.setCurrent(a), this.owner = s.owner;
  }
  setCurrent(a) {
    this.current = a, this.updatedAt = Hn.now(), this.canTrackVelocity === null && a !== void 0 && (this.canTrackVelocity = iz(this.current));
  }
  setPrevFrameValue(a = this.current) {
    this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(a) {
    return this.on("change", a);
  }
  on(a, s) {
    this.events[a] || (this.events[a] = new iS());
    const i = this.events[a].add(s);
    return a === "change" ? () => {
      i(), aa.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : i;
  }
  clearListeners() {
    for (const a in this.events)
      this.events[a].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(a, s) {
    this.passiveEffect = a, this.stopPassiveEffect = s;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(a) {
    this.passiveEffect ? this.passiveEffect(a, this.updateAndNotify) : this.updateAndNotify(a);
  }
  setWithVelocity(a, s, i) {
    this.set(s), this.prev = void 0, this.prevFrameValue = a, this.prevUpdatedAt = this.updatedAt - i;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(a, s = !0) {
    this.updateAndNotify(a), this.prev = a, this.prevUpdatedAt = this.prevFrameValue = void 0, s && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(a) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(a);
  }
  removeDependent(a) {
    this.dependents && this.dependents.delete(a);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const a = Hn.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || a - this.updatedAt > _b)
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, _b);
    return lS(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(a) {
    return this.stop(), new Promise((s) => {
      this.hasAnimated = !0, this.animation = a(s), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function $c(t, a) {
  return new lz(t, a);
}
const jh = (t) => Array.isArray(t);
function oz(t, a, s) {
  t.hasValue(a) ? t.getValue(a).set(s) : t.addValue(a, $c(s));
}
function cz(t) {
  return jh(t) ? t[t.length - 1] || 0 : t;
}
function uz(t, a) {
  const s = as(t, a);
  let { transitionEnd: i = {}, transition: o = {}, ...u } = s || {};
  u = { ...u, ...i };
  for (const f in u) {
    const m = cz(u[f]);
    oz(t, f, m);
  }
}
const xn = (t) => !!(t && t.getVelocity);
function dz(t) {
  return !!(xn(t) && t.add);
}
function fz(t, a) {
  const s = t.getValue("willChange");
  if (dz(s))
    return s.add(a);
  if (!s && Tr.WillChange) {
    const i = new Tr.WillChange("auto");
    t.addValue("willChange", i), i.add(a);
  }
}
function gm(t) {
  return t.replace(/([A-Z])/g, (a) => `-${a.toLowerCase()}`);
}
const hz = "framerAppearId", FS = "data-" + gm(hz);
function mz(t) {
  return t.props[FS];
}
function pz({ protectedKeys: t, needsAnimating: a }, s) {
  const i = t.hasOwnProperty(s) && a[s] !== !0;
  return a[s] = !1, i;
}
function PS(t, a, { delay: s = 0, transitionOverride: i, type: o } = {}) {
  let { transition: u, transitionEnd: f, ...m } = a;
  const y = t.getDefaultTransition();
  u = u ? VS(u, y) : y;
  const p = u?.reduceMotion;
  i && (u = i);
  const b = [], v = o && t.animationState && t.animationState.getState()[o];
  for (const S in m) {
    const w = t.getValue(S, t.latestValues[S] ?? null), j = m[S];
    if (j === void 0 || v && pz(v, S))
      continue;
    const C = {
      delay: s,
      ...qS(u || {}, S)
    }, M = w.get();
    if (M !== void 0 && !w.isAnimating() && !Array.isArray(j) && j === M && !C.velocity) {
      aa.update(() => w.set(j));
      continue;
    }
    let T = !1;
    if (window.MotionHandoffAnimation) {
      const N = mz(t);
      if (N) {
        const P = window.MotionHandoffAnimation(N, S, aa);
        P !== null && (C.startTime = P, T = !0);
      }
    }
    fz(t, S);
    const O = p ?? t.shouldReduceMotion;
    w.start(sz(S, w, j, O && HS.has(S) ? { type: !1 } : C, t, T));
    const R = w.animation;
    R && b.push(R);
  }
  if (f) {
    const S = () => aa.update(() => {
      f && uz(t, f);
    });
    b.length ? Promise.all(b).then(S) : S();
  }
  return b;
}
function Eh(t, a, s = {}) {
  const i = as(t, a, s.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: o = t.getDefaultTransition() || {} } = i || {};
  s.transitionOverride && (o = s.transitionOverride);
  const u = i ? () => Promise.all(PS(t, i, s)) : () => Promise.resolve(), f = t.variantChildren && t.variantChildren.size ? (y = 0) => {
    const { delayChildren: p = 0, staggerChildren: b, staggerDirection: v } = o;
    return gz(t, a, y, p, b, v, s);
  } : () => Promise.resolve(), { when: m } = o;
  if (m) {
    const [y, p] = m === "beforeChildren" ? [u, f] : [f, u];
    return y().then(() => p());
  } else
    return Promise.all([u(), f(s.delay)]);
}
function gz(t, a, s = 0, i = 0, o = 0, u = 1, f) {
  const m = [];
  for (const y of t.variantChildren)
    y.notify("AnimationStart", a), m.push(Eh(y, a, {
      ...f,
      delay: s + (typeof i == "function" ? 0 : i) + BS(t.variantChildren, y, i, o, u)
    }).then(() => y.notify("AnimationComplete", a)));
  return Promise.all(m);
}
function vz(t, a, s = {}) {
  t.notify("AnimationStart", a);
  let i;
  if (Array.isArray(a)) {
    const o = a.map((u) => Eh(t, u, s));
    i = Promise.all(o);
  } else if (typeof a == "string")
    i = Eh(t, a, s);
  else {
    const o = typeof a == "function" ? as(t, a, s.custom) : a;
    i = Promise.all(PS(t, o, s));
  }
  return i.then(() => {
    t.notify("AnimationComplete", a);
  });
}
const yz = {
  test: (t) => t === "auto",
  parse: (t) => t
}, YS = (t) => (a) => a.test(t), GS = [oi, De, Ws, br, I5, B5, yz], Mb = (t) => GS.find(YS(t));
function bz(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || aS(t) : !0;
}
const xz = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Sz(t) {
  const [a, s] = t.slice(0, -1).split("(");
  if (a === "drop-shadow")
    return t;
  const [i] = s.match(cm) || [];
  if (!i)
    return t;
  const o = s.replace(i, "");
  let u = xz.has(a) ? 1 : 0;
  return i !== s && (u *= 100), a + "(" + u + o + ")";
}
const wz = /\b([a-z-]*)\(.*?\)/gu, Nh = {
  ...da,
  getAnimatableNone: (t) => {
    const a = t.match(wz);
    return a ? a.map(Sz).join(" ") : t;
  }
}, Ch = {
  ...da,
  getAnimatableNone: (t) => {
    const a = da.parse(t);
    return da.createTransformer(t)(a.map((i) => typeof i == "number" ? 0 : typeof i == "object" ? { ...i, alpha: 1 } : i));
  }
}, Ab = {
  ...oi,
  transform: Math.round
}, jz = {
  rotate: br,
  rotateX: br,
  rotateY: br,
  rotateZ: br,
  scale: lc,
  scaleX: lc,
  scaleY: lc,
  scaleZ: lc,
  skew: br,
  skewX: br,
  skewY: br,
  distance: De,
  translateX: De,
  translateY: De,
  translateZ: De,
  x: De,
  y: De,
  z: De,
  perspective: De,
  transformPerspective: De,
  opacity: jl,
  originX: vb,
  originY: vb,
  originZ: De
}, vm = {
  // Border props
  borderWidth: De,
  borderTopWidth: De,
  borderRightWidth: De,
  borderBottomWidth: De,
  borderLeftWidth: De,
  borderRadius: De,
  borderTopLeftRadius: De,
  borderTopRightRadius: De,
  borderBottomRightRadius: De,
  borderBottomLeftRadius: De,
  // Positioning props
  width: De,
  maxWidth: De,
  height: De,
  maxHeight: De,
  top: De,
  right: De,
  bottom: De,
  left: De,
  inset: De,
  insetBlock: De,
  insetBlockStart: De,
  insetBlockEnd: De,
  insetInline: De,
  insetInlineStart: De,
  insetInlineEnd: De,
  // Spacing props
  padding: De,
  paddingTop: De,
  paddingRight: De,
  paddingBottom: De,
  paddingLeft: De,
  paddingBlock: De,
  paddingBlockStart: De,
  paddingBlockEnd: De,
  paddingInline: De,
  paddingInlineStart: De,
  paddingInlineEnd: De,
  margin: De,
  marginTop: De,
  marginRight: De,
  marginBottom: De,
  marginLeft: De,
  marginBlock: De,
  marginBlockStart: De,
  marginBlockEnd: De,
  marginInline: De,
  marginInlineStart: De,
  marginInlineEnd: De,
  // Typography
  fontSize: De,
  // Misc
  backgroundPositionX: De,
  backgroundPositionY: De,
  ...jz,
  zIndex: Ab,
  // SVG
  fillOpacity: jl,
  strokeOpacity: jl,
  numOctaves: Ab
}, Ez = {
  ...vm,
  // Color props
  color: nn,
  backgroundColor: nn,
  outlineColor: nn,
  fill: nn,
  stroke: nn,
  // Border props
  borderColor: nn,
  borderTopColor: nn,
  borderRightColor: nn,
  borderBottomColor: nn,
  borderLeftColor: nn,
  filter: Nh,
  WebkitFilter: Nh,
  mask: Ch,
  WebkitMask: Ch
}, KS = (t) => Ez[t], Nz = /* @__PURE__ */ new Set([Nh, Ch]);
function XS(t, a) {
  let s = KS(t);
  return Nz.has(s) || (s = da), s.getAnimatableNone ? s.getAnimatableNone(a) : void 0;
}
const Cz = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Tz(t, a, s) {
  let i = 0, o;
  for (; i < t.length && !o; ) {
    const u = t[i];
    typeof u == "string" && !Cz.has(u) && ri(u).values.length && (o = t[i]), i++;
  }
  if (o && s)
    for (const u of a)
      t[u] = XS(s, o);
}
class Rz extends mm {
  constructor(a, s, i, o, u) {
    super(a, s, i, o, u, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, element: s, name: i } = this;
    if (!s || !s.current)
      return;
    super.readKeyframes();
    for (let b = 0; b < a.length; b++) {
      let v = a[b];
      if (typeof v == "string" && (v = v.trim(), om(v))) {
        const S = IS(v, s.current);
        S !== void 0 && (a[b] = S), b === a.length - 1 && (this.finalKeyframe = v);
      }
    }
    if (this.resolveNoneKeyframes(), !HS.has(i) || a.length !== 2)
      return;
    const [o, u] = a, f = Mb(o), m = Mb(u), y = gb(o), p = gb(u);
    if (y !== p && Er[i]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== m)
      if (Nb(f) && Nb(m))
        for (let b = 0; b < a.length; b++) {
          const v = a[b];
          typeof v == "string" && (a[b] = parseFloat(v));
        }
      else Er[i] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: a, name: s } = this, i = [];
    for (let o = 0; o < a.length; o++)
      (a[o] === null || bz(a[o])) && i.push(o);
    i.length && Tz(a, i, s);
  }
  measureInitialState() {
    const { element: a, unresolvedKeyframes: s, name: i } = this;
    if (!a || !a.current)
      return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Er[i](a.measureViewportBox(), window.getComputedStyle(a.current)), s[0] = this.measuredOrigin;
    const o = s[s.length - 1];
    o !== void 0 && a.getValue(i, o).jump(o, !1);
  }
  measureEndState() {
    const { element: a, name: s, unresolvedKeyframes: i } = this;
    if (!a || !a.current)
      return;
    const o = a.getValue(s);
    o && o.jump(this.measuredOrigin, !1);
    const u = i.length - 1, f = i[u];
    i[u] = Er[s](a.measureViewportBox(), window.getComputedStyle(a.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), this.removedTransforms?.length && this.removedTransforms.forEach(([m, y]) => {
      a.getValue(m).set(y);
    }), this.resolveNoneKeyframes();
  }
}
function _z(t, a, s) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    let i = document;
    const o = s?.[t] ?? i.querySelectorAll(t);
    return o ? Array.from(o) : [];
  }
  return Array.from(t).filter((i) => i != null);
}
const QS = (t, a) => a && typeof t == "number" ? a.transform(t) : t;
function Nc(t) {
  return x5(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: Mz } = /* @__PURE__ */ vS(queueMicrotask, !1), Az = {
  y: !1
};
function kz() {
  return Az.y;
}
function ZS(t, a) {
  const s = _z(t), i = new AbortController(), o = {
    passive: !0,
    ...a,
    signal: i.signal
  };
  return [s, o, () => i.abort()];
}
function Dz(t) {
  return !(t.pointerType === "touch" || kz());
}
function zz(t, a, s = {}) {
  const [i, o, u] = ZS(t, s);
  return i.forEach((f) => {
    let m = !1, y = !1, p;
    const b = () => {
      f.removeEventListener("pointerleave", j);
    }, v = (M) => {
      p && (p(M), p = void 0), b();
    }, S = (M) => {
      m = !1, window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), y && (y = !1, v(M));
    }, w = () => {
      m = !0, window.addEventListener("pointerup", S, o), window.addEventListener("pointercancel", S, o);
    }, j = (M) => {
      if (M.pointerType !== "touch") {
        if (m) {
          y = !0;
          return;
        }
        v(M);
      }
    }, C = (M) => {
      if (!Dz(M))
        return;
      y = !1;
      const T = a(f, M);
      typeof T == "function" && (p = T, f.addEventListener("pointerleave", j, o));
    };
    f.addEventListener("pointerenter", C, o), f.addEventListener("pointerdown", w, o);
  }), u;
}
const JS = (t, a) => a ? t === a ? !0 : JS(t, a.parentElement) : !1, Oz = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Lz = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function $z(t) {
  return Lz.has(t.tagName) || t.isContentEditable === !0;
}
const Cc = /* @__PURE__ */ new WeakSet();
function kb(t) {
  return (a) => {
    a.key === "Enter" && t(a);
  };
}
function Ff(t, a) {
  t.dispatchEvent(new PointerEvent("pointer" + a, { isPrimary: !0, bubbles: !0 }));
}
const Uz = (t, a) => {
  const s = t.currentTarget;
  if (!s)
    return;
  const i = kb(() => {
    if (Cc.has(s))
      return;
    Ff(s, "down");
    const o = kb(() => {
      Ff(s, "up");
    }), u = () => Ff(s, "cancel");
    s.addEventListener("keyup", o, a), s.addEventListener("blur", u, a);
  });
  s.addEventListener("keydown", i, a), s.addEventListener("blur", () => s.removeEventListener("keydown", i), a);
};
function Db(t) {
  return Oz(t) && !0;
}
const zb = /* @__PURE__ */ new WeakSet();
function Bz(t, a, s = {}) {
  const [i, o, u] = ZS(t, s), f = (m) => {
    const y = m.currentTarget;
    if (!Db(m) || zb.has(m))
      return;
    Cc.add(y), s.stopPropagation && zb.add(m);
    const p = a(y, m), b = (w, j) => {
      window.removeEventListener("pointerup", v), window.removeEventListener("pointercancel", S), Cc.has(y) && Cc.delete(y), Db(w) && typeof p == "function" && p(w, { success: j });
    }, v = (w) => {
      b(w, y === window || y === document || s.useGlobalTarget || JS(y, w.target));
    }, S = (w) => {
      b(w, !1);
    };
    window.addEventListener("pointerup", v, o), window.addEventListener("pointercancel", S, o);
  };
  return i.forEach((m) => {
    (s.useGlobalTarget ? window : m).addEventListener("pointerdown", f, o), Nc(m) && (m.addEventListener("focus", (p) => Uz(p, o)), !$z(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), u;
}
const Iz = [...GS, nn, da], Vz = (t) => Iz.find(YS(t)), Ob = () => ({ min: 0, max: 0 }), WS = () => ({
  x: Ob(),
  y: Ob()
}), qz = /* @__PURE__ */ new WeakMap();
function tu(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function El(t) {
  return typeof t == "string" || Array.isArray(t);
}
const ym = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], bm = ["initial", ...ym];
function nu(t) {
  return tu(t.animate) || bm.some((a) => El(t[a]));
}
function ew(t) {
  return !!(nu(t) || t.variants);
}
function Hz(t, a, s) {
  for (const i in a) {
    const o = a[i], u = s[i];
    if (xn(o))
      t.addValue(i, o);
    else if (xn(u))
      t.addValue(i, $c(o, { owner: t }));
    else if (u !== o)
      if (t.hasValue(i)) {
        const f = t.getValue(i);
        f.liveStyle === !0 ? f.jump(o) : f.hasAnimated || f.set(o);
      } else {
        const f = t.getStaticValue(i);
        t.addValue(i, $c(f !== void 0 ? f : o, { owner: t }));
      }
  }
  for (const i in s)
    a[i] === void 0 && t.removeValue(i);
  return a;
}
const Uc = { current: null }, xm = { current: !1 }, Fz = typeof window < "u";
function tw() {
  if (xm.current = !0, !!Fz)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), a = () => Uc.current = t.matches;
      t.addEventListener("change", a), a();
    } else
      Uc.current = !1;
}
const Lb = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Bc = {};
function nw(t) {
  Bc = t;
}
function Pz() {
  return Bc;
}
class Yz {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(a, s, i) {
    return {};
  }
  constructor({ parent: a, props: s, presenceContext: i, reducedMotionConfig: o, skipAnimations: u, blockInitialAnimation: f, visualState: m }, y = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = mm, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const w = Hn.now();
      this.renderScheduledAt < w && (this.renderScheduledAt = w, aa.render(this.render, !1, !0));
    };
    const { latestValues: p, renderState: b } = m;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = s.initial ? { ...p } : {}, this.renderState = b, this.parent = a, this.props = s, this.presenceContext = i, this.depth = a ? a.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = u, this.options = y, this.blockInitialAnimation = !!f, this.isControllingVariants = nu(s), this.isVariantNode = ew(s), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(a && a.current);
    const { willChange: v, ...S } = this.scrapeMotionValuesFromProps(s, {}, this);
    for (const w in S) {
      const j = S[w];
      p[w] !== void 0 && xn(j) && j.set(p[w]);
    }
  }
  mount(a) {
    if (this.hasBeenMounted)
      for (const s in this.initialValues)
        this.values.get(s)?.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
    this.current = a, qz.set(a, this), this.projection && !this.projection.instance && this.projection.mount(a), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, i) => this.bindToMotionValue(i, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (xm.current || tw(), this.shouldReduceMotion = Uc.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), uh(this.notifyUpdate), uh(this.render), this.valueSubscriptions.forEach((a) => a()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const a in this.events)
      this.events[a].clear();
    for (const a in this.features) {
      const s = this.features[a];
      s && (s.unmount(), s.isMounted = !1);
    }
    this.current = null;
  }
  addChild(a) {
    this.children.add(a), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(a);
  }
  removeChild(a) {
    this.children.delete(a), this.enteringChildren && this.enteringChildren.delete(a);
  }
  bindToMotionValue(a, s) {
    if (this.valueSubscriptions.has(a) && this.valueSubscriptions.get(a)(), s.accelerate && US.has(a) && this.current instanceof HTMLElement) {
      const { factory: f, keyframes: m, times: y, ease: p, duration: b } = s.accelerate, v = new LS({
        element: this.current,
        name: a,
        keyframes: m,
        times: y,
        ease: p,
        duration: /* @__PURE__ */ na(b)
      }), S = f(v);
      this.valueSubscriptions.set(a, () => {
        S(), v.cancel();
      });
      return;
    }
    const i = ui.has(a);
    i && this.onBindTransform && this.onBindTransform();
    const o = s.on("change", (f) => {
      this.latestValues[a] = f, this.props.onUpdate && aa.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let u;
    typeof window < "u" && window.MotionCheckAppearSync && (u = window.MotionCheckAppearSync(this, a, s)), this.valueSubscriptions.set(a, () => {
      o(), u && u(), s.owner && s.stop();
    });
  }
  sortNodePosition(a) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== a.type ? 0 : this.sortInstanceNodePosition(this.current, a.current);
  }
  updateFeatures() {
    let a = "animation";
    for (a in Bc) {
      const s = Bc[a];
      if (!s)
        continue;
      const { isEnabled: i, Feature: o } = s;
      if (!this.features[a] && o && i(this.props) && (this.features[a] = new o(this)), this.features[a]) {
        const u = this.features[a];
        u.isMounted ? u.update() : (u.mount(), u.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : WS();
  }
  getStaticValue(a) {
    return this.latestValues[a];
  }
  setStaticValue(a, s) {
    this.latestValues[a] = s;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(a, s) {
    (a.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = a, this.prevPresenceContext = this.presenceContext, this.presenceContext = s;
    for (let i = 0; i < Lb.length; i++) {
      const o = Lb[i];
      this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
      const u = "on" + o, f = a[u];
      f && (this.propEventSubscriptions[o] = this.on(o, f));
    }
    this.prevMotionValues = Hz(this, this.scrapeMotionValuesFromProps(a, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(a) {
    return this.props.variants ? this.props.variants[a] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(a) {
    const s = this.getClosestVariantNode();
    if (s)
      return s.variantChildren && s.variantChildren.add(a), () => s.variantChildren.delete(a);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(a, s) {
    const i = this.values.get(a);
    s !== i && (i && this.removeValue(a), this.bindToMotionValue(a, s), this.values.set(a, s), this.latestValues[a] = s.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(a) {
    this.values.delete(a);
    const s = this.valueSubscriptions.get(a);
    s && (s(), this.valueSubscriptions.delete(a)), delete this.latestValues[a], this.removeValueFromRenderState(a, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(a) {
    return this.values.has(a);
  }
  getValue(a, s) {
    if (this.props.values && this.props.values[a])
      return this.props.values[a];
    let i = this.values.get(a);
    return i === void 0 && s !== void 0 && (i = $c(s === null ? void 0 : s, { owner: this }), this.addValue(a, i)), i;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(a, s) {
    let i = this.latestValues[a] !== void 0 || !this.current ? this.latestValues[a] : this.getBaseTargetFromProps(this.props, a) ?? this.readValueFromInstance(this.current, a, this.options);
    return i != null && (typeof i == "string" && (nS(i) || aS(i)) ? i = parseFloat(i) : !Vz(i) && da.test(s) && (i = XS(a, s)), this.setBaseTarget(a, xn(i) ? i.get() : i)), xn(i) ? i.get() : i;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(a, s) {
    this.baseTarget[a] = s;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(a) {
    const { initial: s } = this.props;
    let i;
    if (typeof s == "string" || typeof s == "object") {
      const u = pm(this.props, s, this.presenceContext?.custom);
      u && (i = u[a]);
    }
    if (s && i !== void 0)
      return i;
    const o = this.getBaseTargetFromProps(this.props, a);
    return o !== void 0 && !xn(o) ? o : this.initialValues[a] !== void 0 && i === void 0 ? void 0 : this.baseTarget[a];
  }
  on(a, s) {
    return this.events[a] || (this.events[a] = new iS()), this.events[a].add(s);
  }
  notify(a, ...s) {
    this.events[a] && this.events[a].notify(...s);
  }
  scheduleRenderMicrotask() {
    Mz.render(this.render);
  }
}
class aw extends Yz {
  constructor() {
    super(...arguments), this.KeyframeResolver = Rz;
  }
  sortInstanceNodePosition(a, s) {
    return a.compareDocumentPosition(s) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(a, s) {
    const i = a.style;
    return i ? i[s] : void 0;
  }
  removeValueFromRenderState(a, { vars: s, style: i }) {
    delete s[a], delete i[a];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: a } = this.props;
    xn(a) && (this.childSubscription = a.on("change", (s) => {
      this.current && (this.current.textContent = `${s}`);
    }));
  }
}
class di {
  constructor(a) {
    this.isMounted = !1, this.node = a;
  }
  update() {
  }
}
function Gz({ top: t, left: a, right: s, bottom: i }) {
  return {
    x: { min: a, max: s },
    y: { min: t, max: i }
  };
}
function Kz(t, a) {
  if (!a)
    return t;
  const s = a({ x: t.left, y: t.top }), i = a({ x: t.right, y: t.bottom });
  return {
    top: s.y,
    left: s.x,
    bottom: i.y,
    right: i.x
  };
}
function Xz(t, a) {
  return Gz(Kz(t.getBoundingClientRect(), a));
}
const Qz = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Zz = ci.length;
function Jz(t, a, s) {
  let i = "", o = !0;
  for (let u = 0; u < Zz; u++) {
    const f = ci[u], m = t[f];
    if (m === void 0)
      continue;
    let y = !0;
    if (typeof m == "number")
      y = m === (f.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(m);
      y = f.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!y || s) {
      const p = QS(m, vm[f]);
      if (!y) {
        o = !1;
        const b = Qz[f] || f;
        i += `${b}(${p}) `;
      }
      s && (a[f] = p);
    }
  }
  return i = i.trim(), s ? i = s(a, o ? "" : i) : o && (i = "none"), i;
}
function Sm(t, a, s) {
  const { style: i, vars: o, transformOrigin: u } = t;
  let f = !1, m = !1;
  for (const y in a) {
    const p = a[y];
    if (ui.has(y)) {
      f = !0;
      continue;
    } else if (bS(y)) {
      o[y] = p;
      continue;
    } else {
      const b = QS(p, vm[y]);
      y.startsWith("origin") ? (m = !0, u[y] = b) : i[y] = b;
    }
  }
  if (a.transform || (f || s ? i.transform = Jz(a, t.transform, s) : i.transform && (i.transform = "none")), m) {
    const { originX: y = "50%", originY: p = "50%", originZ: b = 0 } = u;
    i.transformOrigin = `${y} ${p} ${b}`;
  }
}
function rw(t, { style: a, vars: s }, i, o) {
  const u = t.style;
  let f;
  for (f in a)
    u[f] = a[f];
  o?.applyProjectionStyles(u, i);
  for (f in s)
    u.setProperty(f, s[f]);
}
function $b(t, a) {
  return a.max === a.min ? 0 : t / (a.max - a.min) * 100;
}
const sl = {
  correct: (t, a) => {
    if (!a.target)
      return t;
    if (typeof t == "string")
      if (De.test(t))
        t = parseFloat(t);
      else
        return t;
    const s = $b(t, a.target.x), i = $b(t, a.target.y);
    return `${s}% ${i}%`;
  }
}, Wz = {
  correct: (t, { treeScale: a, projectionDelta: s }) => {
    const i = t, o = da.parse(t);
    if (o.length > 5)
      return i;
    const u = da.createTransformer(t), f = typeof o[0] != "number" ? 1 : 0, m = s.x.scale * a.x, y = s.y.scale * a.y;
    o[0 + f] /= m, o[1 + f] /= y;
    const p = Dl(m, y, 0.5);
    return typeof o[2 + f] == "number" && (o[2 + f] /= p), typeof o[3 + f] == "number" && (o[3 + f] /= p), u(o);
  }
}, e4 = {
  borderRadius: {
    ...sl,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius"
    ]
  },
  borderTopLeftRadius: sl,
  borderTopRightRadius: sl,
  borderBottomLeftRadius: sl,
  borderBottomRightRadius: sl,
  boxShadow: Wz
};
function sw(t, { layout: a, layoutId: s }) {
  return ui.has(t) || t.startsWith("origin") || (a || s !== void 0) && (!!e4[t] || t === "opacity");
}
function wm(t, a, s) {
  const i = t.style, o = a?.style, u = {};
  if (!i)
    return u;
  for (const f in i)
    (xn(i[f]) || o && xn(o[f]) || sw(f, t) || s?.getValue(f)?.liveStyle !== void 0) && (u[f] = i[f]);
  return u;
}
function t4(t) {
  return window.getComputedStyle(t);
}
class n4 extends aw {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = rw;
  }
  readValueFromInstance(a, s) {
    if (ui.has(s))
      return this.projection?.isProjecting ? vh(s) : CD(a, s);
    {
      const i = t4(a), o = (bS(s) ? i.getPropertyValue(s) : i[s]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(a, { transformPagePoint: s }) {
    return Xz(a, s);
  }
  build(a, s, i) {
    Sm(a, s, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(a, s, i) {
    return wm(a, s, i);
  }
}
const a4 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, r4 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function s4(t, a, s = 1, i = 0, o = !0) {
  t.pathLength = 1;
  const u = o ? a4 : r4;
  t[u.offset] = `${-i}`, t[u.array] = `${a} ${s}`;
}
const i4 = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function iw(t, {
  attrX: a,
  attrY: s,
  attrScale: i,
  pathLength: o,
  pathSpacing: u = 1,
  pathOffset: f = 0,
  // This is object creation, which we try to avoid per-frame.
  ...m
}, y, p, b) {
  if (Sm(t, m, p), y) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: v, style: S } = t;
  v.transform && (S.transform = v.transform, delete v.transform), (S.transform || v.transformOrigin) && (S.transformOrigin = v.transformOrigin ?? "50% 50%", delete v.transformOrigin), S.transform && (S.transformBox = b?.transformBox ?? "fill-box", delete v.transformBox);
  for (const w of i4)
    v[w] !== void 0 && (S[w] = v[w], delete v[w]);
  a !== void 0 && (v.x = a), s !== void 0 && (v.y = s), i !== void 0 && (v.scale = i), o !== void 0 && s4(v, o, u, f, !1);
}
const lw = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), ow = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function l4(t, a, s, i) {
  rw(t, a, void 0, i);
  for (const o in a.attrs)
    t.setAttribute(lw.has(o) ? o : gm(o), a.attrs[o]);
}
function cw(t, a, s) {
  const i = wm(t, a, s);
  for (const o in t)
    if (xn(t[o]) || xn(a[o])) {
      const u = ci.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
      i[u] = t[o];
    }
  return i;
}
class o4 extends aw {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = WS;
  }
  getBaseTargetFromProps(a, s) {
    return a[s];
  }
  readValueFromInstance(a, s) {
    if (ui.has(s)) {
      const i = KS(s);
      return i && i.default || 0;
    }
    return s = lw.has(s) ? s : gm(s), a.getAttribute(s);
  }
  scrapeMotionValuesFromProps(a, s, i) {
    return cw(a, s, i);
  }
  build(a, s, i) {
    iw(a, s, this.isSVGTag, i.transformTemplate, i.style);
  }
  renderInstance(a, s, i, o) {
    l4(a, s, i, o);
  }
  mount(a) {
    this.isSVGTag = ow(a.tagName), super.mount(a);
  }
}
const c4 = bm.length;
function uw(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const s = t.parent ? uw(t.parent) || {} : {};
    return t.props.initial !== void 0 && (s.initial = t.props.initial), s;
  }
  const a = {};
  for (let s = 0; s < c4; s++) {
    const i = bm[s], o = t.props[i];
    (El(o) || o === !1) && (a[i] = o);
  }
  return a;
}
function dw(t, a) {
  if (!Array.isArray(a))
    return !1;
  const s = a.length;
  if (s !== t.length)
    return !1;
  for (let i = 0; i < s; i++)
    if (a[i] !== t[i])
      return !1;
  return !0;
}
const u4 = [...ym].reverse(), d4 = ym.length;
function f4(t) {
  return (a) => Promise.all(a.map(({ animation: s, options: i }) => vz(t, s, i)));
}
function h4(t) {
  let a = f4(t), s = Ub(), i = !0, o = !1;
  const u = (p) => (b, v) => {
    const S = as(t, v, p === "exit" ? t.presenceContext?.custom : void 0);
    if (S) {
      const { transition: w, transitionEnd: j, ...C } = S;
      b = { ...b, ...C, ...j };
    }
    return b;
  };
  function f(p) {
    a = p(t);
  }
  function m(p) {
    const { props: b } = t, v = uw(t.parent) || {}, S = [], w = /* @__PURE__ */ new Set();
    let j = {}, C = 1 / 0;
    for (let T = 0; T < d4; T++) {
      const O = u4[T], R = s[O], N = b[O] !== void 0 ? b[O] : v[O], P = El(N), Q = O === p ? R.isActive : null;
      Q === !1 && (C = T);
      let ee = N === v[O] && N !== b[O] && P;
      if (ee && (i || o) && t.manuallyAnimateOnMount && (ee = !1), R.protectedKeys = { ...j }, // If it isn't active and hasn't *just* been set as inactive
      !R.isActive && Q === null || // If we didn't and don't have any defined prop for this animation type
      !N && !R.prevProp || // Or if the prop doesn't define an animation
      tu(N) || typeof N == "boolean")
        continue;
      if (O === "exit" && R.isActive && Q !== !0) {
        R.prevResolvedValues && (j = {
          ...j,
          ...R.prevResolvedValues
        });
        continue;
      }
      const A = m4(R.prevProp, N);
      let I = A || // If we're making this variant active, we want to always make it active
      O === p && R.isActive && !ee && P || // If we removed a higher-priority variant (i is in reverse order)
      T > C && P, _ = !1;
      const B = Array.isArray(N) ? N : [N];
      let J = B.reduce(u(O), {});
      Q === !1 && (J = {});
      const { prevResolvedValues: Y = {} } = R, X = {
        ...Y,
        ...J
      }, ie = ($) => {
        I = !0, w.has($) && (_ = !0, w.delete($)), R.needsAnimating[$] = !0;
        const W = t.getValue($);
        W && (W.liveStyle = !1);
      };
      for (const $ in X) {
        const W = J[$], me = Y[$];
        if (j.hasOwnProperty($))
          continue;
        let D = !1;
        jh(W) && jh(me) ? D = !dw(W, me) : D = W !== me, D ? W != null ? ie($) : w.add($) : W !== void 0 && w.has($) ? ie($) : R.protectedKeys[$] = !0;
      }
      R.prevProp = N, R.prevResolvedValues = J, R.isActive && (j = { ...j, ...J }), (i || o) && t.blockInitialAnimation && (I = !1);
      const k = ee && A;
      I && (!k || _) && S.push(...B.map(($) => {
        const W = { type: O };
        if (typeof $ == "string" && (i || o) && !k && t.manuallyAnimateOnMount && t.parent) {
          const { parent: me } = t, D = as(me, $);
          if (me.enteringChildren && D) {
            const { delayChildren: te } = D.transition || {};
            W.delay = BS(me.enteringChildren, t, te);
          }
        }
        return {
          animation: $,
          options: W
        };
      }));
    }
    if (w.size) {
      const T = {};
      if (typeof b.initial != "boolean") {
        const O = as(t, Array.isArray(b.initial) ? b.initial[0] : b.initial);
        O && O.transition && (T.transition = O.transition);
      }
      w.forEach((O) => {
        const R = t.getBaseTarget(O), N = t.getValue(O);
        N && (N.liveStyle = !0), T[O] = R ?? null;
      }), S.push({ animation: T });
    }
    let M = !!S.length;
    return i && (b.initial === !1 || b.initial === b.animate) && !t.manuallyAnimateOnMount && (M = !1), i = !1, o = !1, M ? a(S) : Promise.resolve();
  }
  function y(p, b) {
    if (s[p].isActive === b)
      return Promise.resolve();
    t.variantChildren?.forEach((S) => S.animationState?.setActive(p, b)), s[p].isActive = b;
    const v = m(p);
    for (const S in s)
      s[S].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: m,
    setActive: y,
    setAnimateFunction: f,
    getState: () => s,
    reset: () => {
      s = Ub(), o = !0;
    }
  };
}
function m4(t, a) {
  return typeof a == "string" ? a !== t : Array.isArray(a) ? !dw(a, t) : !1;
}
function Qr(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Ub() {
  return {
    animate: Qr(!0),
    whileInView: Qr(),
    whileHover: Qr(),
    whileTap: Qr(),
    whileDrag: Qr(),
    whileFocus: Qr(),
    exit: Qr()
  };
}
function Bb(t, a, s, i = { passive: !0 }) {
  return t.addEventListener(a, s, i), () => t.removeEventListener(a, s);
}
function p4(t) {
  return xn(t) ? t.get() : t;
}
const jm = g.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function Ib(t, a) {
  if (typeof t == "function")
    return t(a);
  t != null && (t.current = a);
}
function g4(...t) {
  return (a) => {
    let s = !1;
    const i = t.map((o) => {
      const u = Ib(o, a);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let o = 0; o < i.length; o++) {
          const u = i[o];
          typeof u == "function" ? u() : Ib(t[o], null);
        }
      };
  };
}
function v4(...t) {
  return g.useCallback(g4(...t), t);
}
class y4 extends g.Component {
  getSnapshotBeforeUpdate(a) {
    const s = this.props.childRef.current;
    if (Nc(s) && a.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const i = s.offsetParent, o = Nc(i) && i.offsetWidth || 0, u = Nc(i) && i.offsetHeight || 0, f = getComputedStyle(s), m = this.props.sizeRef.current;
      m.height = parseFloat(f.height), m.width = parseFloat(f.width), m.top = s.offsetTop, m.left = s.offsetLeft, m.right = o - m.width - m.left, m.bottom = u - m.height - m.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function b4({ children: t, isPresent: a, anchorX: s, anchorY: i, root: o, pop: u }) {
  const f = g.useId(), m = g.useRef(null), y = g.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  }), { nonce: p } = g.useContext(jm), b = t.props?.ref ?? t?.ref, v = v4(m, b);
  return g.useInsertionEffect(() => {
    const { width: S, height: w, top: j, left: C, right: M, bottom: T } = y.current;
    if (a || u === !1 || !m.current || !S || !w)
      return;
    const O = s === "left" ? `left: ${C}` : `right: ${M}`, R = i === "bottom" ? `bottom: ${T}` : `top: ${j}`;
    m.current.dataset.motionPopId = f;
    const N = document.createElement("style");
    p && (N.nonce = p);
    const P = o ?? document.head;
    return P.appendChild(N), N.sheet && N.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${w}px !important;
            ${O}px !important;
            ${R}px !important;
          }
        `), () => {
      m.current?.removeAttribute("data-motion-pop-id"), P.contains(N) && P.removeChild(N);
    };
  }, [a]), c.jsx(y4, { isPresent: a, childRef: m, sizeRef: y, pop: u, children: u === !1 ? t : g.cloneElement(t, { ref: v }) });
}
const x4 = ({ children: t, initial: a, isPresent: s, onExitComplete: i, custom: o, presenceAffectsLayout: u, mode: f, anchorX: m, anchorY: y, root: p }) => {
  const b = sm(S4), v = g.useId();
  let S = !0, w = g.useMemo(() => (S = !1, {
    id: v,
    initial: a,
    isPresent: s,
    custom: o,
    onExitComplete: (j) => {
      b.set(j, !0);
      for (const C of b.values())
        if (!C)
          return;
      i && i();
    },
    register: (j) => (b.set(j, !1), () => b.delete(j))
  }), [s, b, i]);
  return u && S && (w = { ...w }), g.useMemo(() => {
    b.forEach((j, C) => b.set(C, !1));
  }, [s]), g.useEffect(() => {
    !s && !b.size && i && i();
  }, [s]), t = c.jsx(b4, { pop: f === "popLayout", isPresent: s, anchorX: m, anchorY: y, root: p, children: t }), c.jsx(Jc.Provider, { value: w, children: t });
};
function S4() {
  return /* @__PURE__ */ new Map();
}
function w4(t = !0) {
  const a = g.useContext(Jc);
  if (a === null)
    return [!0, null];
  const { isPresent: s, onExitComplete: i, register: o } = a, u = g.useId();
  g.useEffect(() => {
    if (t)
      return o(u);
  }, [t]);
  const f = g.useCallback(() => t && i && i(u), [u, i, t]);
  return !s && i ? [!1, f] : [!0];
}
const oc = (t) => t.key || "";
function Vb(t) {
  const a = [];
  return g.Children.forEach(t, (s) => {
    g.isValidElement(s) && a.push(s);
  }), a;
}
const fw = ({ children: t, custom: a, initial: s = !0, onExitComplete: i, presenceAffectsLayout: o = !0, mode: u = "sync", propagate: f = !1, anchorX: m = "left", anchorY: y = "top", root: p }) => {
  const [b, v] = w4(f), S = g.useMemo(() => Vb(t), [t]), w = f && !b ? [] : S.map(oc), j = g.useRef(!0), C = g.useRef(S), M = sm(() => /* @__PURE__ */ new Map()), T = g.useRef(/* @__PURE__ */ new Set()), [O, R] = g.useState(S), [N, P] = g.useState(S);
  tS(() => {
    j.current = !1, C.current = S;
    for (let A = 0; A < N.length; A++) {
      const I = oc(N[A]);
      w.includes(I) ? (M.delete(I), T.current.delete(I)) : M.get(I) !== !0 && M.set(I, !1);
    }
  }, [N, w.length, w.join("-")]);
  const Q = [];
  if (S !== O) {
    let A = [...S];
    for (let I = 0; I < N.length; I++) {
      const _ = N[I], B = oc(_);
      w.includes(B) || (A.splice(I, 0, _), Q.push(_));
    }
    return u === "wait" && Q.length && (A = Q), P(Vb(A)), R(S), null;
  }
  const { forceRender: ee } = g.useContext(eS);
  return c.jsx(c.Fragment, { children: N.map((A) => {
    const I = oc(A), _ = f && !b ? !1 : S === N || w.includes(I), B = () => {
      if (T.current.has(I))
        return;
      if (M.has(I))
        T.current.add(I), M.set(I, !0);
      else
        return;
      let J = !0;
      M.forEach((Y) => {
        Y || (J = !1);
      }), J && (ee?.(), P(C.current), f && v?.(), i && i());
    };
    return c.jsx(x4, { isPresent: _, initial: !j.current || s ? void 0 : !1, custom: a, presenceAffectsLayout: o, mode: u, root: p, onExitComplete: _ ? void 0 : B, anchorX: m, anchorY: y, children: A }, I);
  }) });
}, Em = g.createContext({ strict: !1 }), qb = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let Hb = !1;
function j4() {
  if (Hb)
    return;
  const t = {};
  for (const a in qb)
    t[a] = {
      isEnabled: (s) => qb[a].some((i) => !!s[i])
    };
  nw(t), Hb = !0;
}
function hw() {
  return j4(), Pz();
}
function Th(t) {
  const a = hw();
  for (const s in t)
    a[s] = {
      ...a[s],
      ...t[s]
    };
  nw(a);
}
function Nm({ children: t, features: a, strict: s = !1 }) {
  const [, i] = g.useState(!Pf(a)), o = g.useRef(void 0);
  if (!Pf(a)) {
    const { renderer: u, ...f } = a;
    o.current = u, Th(f);
  }
  return g.useEffect(() => {
    Pf(a) && a().then(({ renderer: u, ...f }) => {
      Th(f), o.current = u, i(!0);
    });
  }, []), c.jsx(Em.Provider, { value: { renderer: o.current, strict: s }, children: t });
}
function Pf(t) {
  return typeof t == "function";
}
const E4 = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function Ic(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || E4.has(t);
}
let mw = (t) => !Ic(t);
function N4(t) {
  typeof t == "function" && (mw = (a) => a.startsWith("on") ? !Ic(a) : t(a));
}
try {
  N4(require("@emotion/is-prop-valid").default);
} catch {
}
function C4(t, a, s) {
  const i = {};
  for (const o in t)
    o === "values" && typeof t.values == "object" || xn(t[o]) || (mw(o) || s === !0 && Ic(o) || !a && !Ic(o) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && o.startsWith("onDrag")) && (i[o] = t[o]);
  return i;
}
const au = /* @__PURE__ */ g.createContext({});
function T4(t, a) {
  if (nu(t)) {
    const { initial: s, animate: i } = t;
    return {
      initial: s === !1 || El(s) ? s : void 0,
      animate: El(i) ? i : void 0
    };
  }
  return t.inherit !== !1 ? a : {};
}
function R4(t) {
  const { initial: a, animate: s } = T4(t, g.useContext(au));
  return g.useMemo(() => ({ initial: a, animate: s }), [Fb(a), Fb(s)]);
}
function Fb(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const Cm = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function pw(t, a, s) {
  for (const i in a)
    !xn(a[i]) && !sw(i, s) && (t[i] = a[i]);
}
function _4({ transformTemplate: t }, a) {
  return g.useMemo(() => {
    const s = Cm();
    return Sm(s, a, t), Object.assign({}, s.vars, s.style);
  }, [a]);
}
function M4(t, a) {
  const s = t.style || {}, i = {};
  return pw(i, s, t), Object.assign(i, _4(t, a)), i;
}
function A4(t, a) {
  const s = {}, i = M4(t, a);
  return t.drag && t.dragListener !== !1 && (s.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (s.tabIndex = 0), s.style = i, s;
}
const gw = () => ({
  ...Cm(),
  attrs: {}
});
function k4(t, a, s, i) {
  const o = g.useMemo(() => {
    const u = gw();
    return iw(u, a, ow(i), t.transformTemplate, t.style), {
      ...u.attrs,
      style: { ...u.style }
    };
  }, [a]);
  if (t.style) {
    const u = {};
    pw(u, t.style, t), o.style = { ...u, ...o.style };
  }
  return o;
}
const D4 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function Tm(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(D4.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function z4(t, a, s, { latestValues: i }, o, u = !1, f) {
  const y = (f ?? Tm(t) ? k4 : A4)(a, i, o, t), p = C4(a, typeof t == "string", u), b = t !== g.Fragment ? { ...p, ...y, ref: s } : {}, { children: v } = a, S = g.useMemo(() => xn(v) ? v.get() : v, [v]);
  return g.createElement(t, {
    ...b,
    children: S
  });
}
function O4({ scrapeMotionValuesFromProps: t, createRenderState: a }, s, i, o) {
  return {
    latestValues: L4(s, i, o, t),
    renderState: a()
  };
}
function L4(t, a, s, i) {
  const o = {}, u = i(t, {});
  for (const S in u)
    o[S] = p4(u[S]);
  let { initial: f, animate: m } = t;
  const y = nu(t), p = ew(t);
  a && p && !y && t.inherit !== !1 && (f === void 0 && (f = a.initial), m === void 0 && (m = a.animate));
  let b = s ? s.initial === !1 : !1;
  b = b || f === !1;
  const v = b ? m : f;
  if (v && typeof v != "boolean" && !tu(v)) {
    const S = Array.isArray(v) ? v : [v];
    for (let w = 0; w < S.length; w++) {
      const j = pm(t, S[w]);
      if (j) {
        const { transitionEnd: C, transition: M, ...T } = j;
        for (const O in T) {
          let R = T[O];
          if (Array.isArray(R)) {
            const N = b ? R.length - 1 : 0;
            R = R[N];
          }
          R !== null && (o[O] = R);
        }
        for (const O in C)
          o[O] = C[O];
      }
    }
  }
  return o;
}
const vw = (t) => (a, s) => {
  const i = g.useContext(au), o = g.useContext(Jc), u = () => O4(t, a, i, o);
  return s ? u() : sm(u);
}, $4 = /* @__PURE__ */ vw({
  scrapeMotionValuesFromProps: wm,
  createRenderState: Cm
}), U4 = /* @__PURE__ */ vw({
  scrapeMotionValuesFromProps: cw,
  createRenderState: gw
}), B4 = Symbol.for("motionComponentSymbol");
function I4(t, a, s) {
  const i = g.useRef(s);
  g.useInsertionEffect(() => {
    i.current = s;
  });
  const o = g.useRef(null);
  return g.useCallback((u) => {
    u && t.onMount?.(u);
    const f = i.current;
    if (typeof f == "function")
      if (u) {
        const m = f(u);
        typeof m == "function" && (o.current = m);
      } else o.current ? (o.current(), o.current = null) : f(u);
    else f && (f.current = u);
    a && (u ? a.mount(u) : a.unmount());
  }, [a]);
}
const V4 = g.createContext({});
function q4(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function H4(t, a, s, i, o, u) {
  const { visualElement: f } = g.useContext(au), m = g.useContext(Em), y = g.useContext(Jc), p = g.useContext(jm), b = p.reducedMotion, v = p.skipAnimations, S = g.useRef(null), w = g.useRef(!1);
  i = i || m.renderer, !S.current && i && (S.current = i(t, {
    visualState: a,
    parent: f,
    props: s,
    presenceContext: y,
    blockInitialAnimation: y ? y.initial === !1 : !1,
    reducedMotionConfig: b,
    skipAnimations: v,
    isSVG: u
  }), w.current && S.current && (S.current.manuallyAnimateOnMount = !0));
  const j = S.current, C = g.useContext(V4);
  j && !j.projection && o && (j.type === "html" || j.type === "svg") && F4(S.current, s, o, C);
  const M = g.useRef(!1);
  g.useInsertionEffect(() => {
    j && M.current && j.update(s, y);
  });
  const T = s[FS], O = g.useRef(!!T && typeof window < "u" && !window.MotionHandoffIsComplete?.(T) && window.MotionHasOptimisedAnimation?.(T));
  return tS(() => {
    w.current = !0, j && (M.current = !0, window.MotionIsMounted = !0, j.updateFeatures(), j.scheduleRenderMicrotask(), O.current && j.animationState && j.animationState.animateChanges());
  }), g.useEffect(() => {
    j && (!O.current && j.animationState && j.animationState.animateChanges(), O.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(T);
    }), O.current = !1), j.enteringChildren = void 0);
  }), j;
}
function F4(t, a, s, i) {
  const { layoutId: o, layout: u, drag: f, dragConstraints: m, layoutScroll: y, layoutRoot: p, layoutAnchor: b, layoutCrossfade: v } = a;
  t.projection = new s(t.latestValues, a["data-framer-portal-id"] ? void 0 : yw(t.parent)), t.projection.setOptions({
    layoutId: o,
    layout: u,
    alwaysMeasureLayout: !!f || m && q4(m),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof u == "string" ? u : "both",
    initialPromotionConfig: i,
    crossfade: v,
    layoutScroll: y,
    layoutRoot: p,
    layoutAnchor: b
  });
}
function yw(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : yw(t.parent);
}
function Yf(t, { forwardMotionProps: a = !1, type: s } = {}, i, o) {
  i && Th(i);
  const u = s ? s === "svg" : Tm(t), f = u ? U4 : $4;
  function m(p, b) {
    let v;
    const S = {
      ...g.useContext(jm),
      ...p,
      layoutId: P4(p)
    }, { isStatic: w } = S, j = R4(p), C = f(p, w);
    if (!w && typeof window < "u") {
      Y4();
      const M = G4(S);
      v = M.MeasureLayout, j.visualElement = H4(t, C, S, o, M.ProjectionNode, u);
    }
    return c.jsxs(au.Provider, { value: j, children: [v && j.visualElement ? c.jsx(v, { visualElement: j.visualElement, ...S }) : null, z4(t, p, I4(C, j.visualElement, b), C, w, a, u)] });
  }
  m.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const y = g.forwardRef(m);
  return y[B4] = t, y;
}
function P4({ layoutId: t }) {
  const a = g.useContext(eS).id;
  return a && t !== void 0 ? a + "-" + t : t;
}
function Y4(t, a) {
  g.useContext(Em).strict;
}
function G4(t) {
  const a = hw(), { drag: s, layout: i } = a;
  if (!s && !i)
    return {};
  const o = { ...s, ...i };
  return {
    MeasureLayout: s?.isEnabled(t) || i?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function K4(t, a) {
  if (typeof Proxy > "u")
    return Yf;
  const s = /* @__PURE__ */ new Map(), i = (u, f) => Yf(u, f, t, a), o = (u, f) => i(u, f);
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (u, f) => f === "create" ? i : (s.has(f) || s.set(f, Yf(f, void 0, t, a)), s.get(f))
  });
}
const Rm = /* @__PURE__ */ K4(), X4 = (t, a) => a.isSVG ?? Tm(t) ? new o4(a) : new n4(a, {
  allowProjection: t !== g.Fragment
});
class Q4 extends di {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(a) {
    super(a), a.animationState || (a.animationState = h4(a));
  }
  updateAnimationControlsSubscription() {
    const { animate: a } = this.node.getProps();
    tu(a) && (this.unmountControls = a.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: a } = this.node.getProps(), { animate: s } = this.node.prevProps || {};
    a !== s && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let Z4 = 0;
class J4 extends di {
  constructor() {
    super(...arguments), this.id = Z4++, this.isExitComplete = !1;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: a, onExitComplete: s } = this.node.presenceContext, { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || a === i)
      return;
    if (a && i === !1) {
      if (this.isExitComplete) {
        const { initial: u, custom: f } = this.node.getProps();
        if (typeof u == "string") {
          const m = as(this.node, u, f);
          if (m) {
            const { transition: y, transitionEnd: p, ...b } = m;
            for (const v in b)
              this.node.getValue(v)?.jump(b[v]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const o = this.node.animationState.setActive("exit", !a);
    s && !a && o.then(() => {
      this.isExitComplete = !0, s(this.id);
    });
  }
  mount() {
    const { register: a, onExitComplete: s } = this.node.presenceContext || {};
    s && s(this.id), a && (this.unmount = a(this.id));
  }
  unmount() {
  }
}
const W4 = {
  animation: {
    Feature: Q4
  },
  exit: {
    Feature: J4
  }
};
function bw(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
function Pb(t, a, s) {
  const { props: i } = t;
  t.animationState && i.whileHover && t.animationState.setActive("whileHover", s === "Start");
  const o = "onHover" + s, u = i[o];
  u && aa.postRender(() => u(a, bw(a)));
}
class eO extends di {
  mount() {
    const { current: a } = this.node;
    a && (this.unmount = zz(a, (s, i) => (Pb(this.node, i, "Start"), (o) => Pb(this.node, o, "End"))));
  }
  unmount() {
  }
}
class tO extends di {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let a = !1;
    try {
      a = this.node.current.matches(":focus-visible");
    } catch {
      a = !0;
    }
    !a || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Wc(Bb(this.node.current, "focus", () => this.onFocus()), Bb(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Yb(t, a, s) {
  const { props: i } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && i.whileTap && t.animationState.setActive("whileTap", s === "Start");
  const o = "onTap" + (s === "End" ? "" : s), u = i[o];
  u && aa.postRender(() => u(a, bw(a)));
}
class nO extends di {
  mount() {
    const { current: a } = this.node;
    if (!a)
      return;
    const { globalTapTarget: s, propagate: i } = this.node.props;
    this.unmount = Bz(a, (o, u) => (Yb(this.node, u, "Start"), (f, { success: m }) => Yb(this.node, f, m ? "End" : "Cancel")), {
      useGlobalTarget: s,
      stopPropagation: i?.tap === !1
    });
  }
  unmount() {
  }
}
const Rh = /* @__PURE__ */ new WeakMap(), Gf = /* @__PURE__ */ new WeakMap(), aO = (t) => {
  const a = Rh.get(t.target);
  a && a(t);
}, rO = (t) => {
  t.forEach(aO);
};
function sO({ root: t, ...a }) {
  const s = t || document;
  Gf.has(s) || Gf.set(s, {});
  const i = Gf.get(s), o = JSON.stringify(a);
  return i[o] || (i[o] = new IntersectionObserver(rO, { root: t, ...a })), i[o];
}
function iO(t, a, s) {
  const i = sO(a);
  return Rh.set(t, s), i.observe(t), () => {
    Rh.delete(t), i.unobserve(t);
  };
}
const lO = {
  some: 0,
  all: 1
};
class oO extends di {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: a = {} } = this.node.getProps(), { root: s, margin: i, amount: o = "some", once: u } = a, f = {
      root: s ? s.current : void 0,
      rootMargin: i,
      threshold: typeof o == "number" ? o : lO[o]
    }, m = (y) => {
      const { isIntersecting: p } = y;
      if (this.isInView === p || (this.isInView = p, u && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", p);
      const { onViewportEnter: b, onViewportLeave: v } = this.node.getProps(), S = p ? b : v;
      S && S(y);
    };
    this.stopObserver = iO(this.node.current, f, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: a, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(cO(a, s)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function cO({ viewport: t = {} }, { viewport: a = {} } = {}) {
  return (s) => t[s] !== a[s];
}
const uO = {
  inView: {
    Feature: oO
  },
  tap: {
    Feature: nO
  },
  focus: {
    Feature: tO
  },
  hover: {
    Feature: eO
  }
}, _m = {
  renderer: X4,
  ...W4,
  ...uO
};
function dO() {
  !xm.current && tw();
  const [t] = g.useState(Uc.current);
  return t;
}
const _h = "emotion-tts:trigger-generate", Mh = "emotion-tts:run-state", Ah = "emotion-tts:run-completed";
function fO() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(_h));
}
function hO(t) {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Mh, { detail: t }));
}
function mO(t) {
  return typeof window > "u" ? () => {
  } : (window.addEventListener(_h, t), () => window.removeEventListener(_h, t));
}
function xw(t) {
  if (typeof window > "u") return () => {
  };
  const a = (s) => {
    const i = s.detail;
    i && t(i);
  };
  return window.addEventListener(Mh, a), () => window.removeEventListener(Mh, a);
}
function Gb() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Ah));
}
function pO(t) {
  return typeof window > "u" ? () => {
  } : (window.addEventListener(Ah, t), () => window.removeEventListener(Ah, t));
}
var gO = "wksjad0", vO = "wksjad1", yO = "wksjad2", bO = "wksjad3", xO = "wksjad4", SO = "wksjad5", Kb = "wksjad6", wO = "wksjad7", jO = "wksjad8", EO = "wksjad9", NO = "wksjada", CO = "wksjadb", TO = "wksjadc", RO = "wksjadd", _O = "wksjade", MO = "wksjadf", AO = "wksjadg", Kf = "wksjadh", kO = "wksjadi", DO = "wksjadj", zO = "wksjadk", OO = "wksjadl", LO = "wksjadm", $O = "wksjadn";
const kh = 5, UO = 5e-3;
function ru(t, a = "") {
  return `${ha}/deployments/${t}/artifacts${a}`;
}
async function BO(t, a, s) {
  const i = await fetch(ru(t, `/${a}/download`), {
    headers: { accept: "application/octet-stream" }
  });
  if (!i.ok) throw new Error(`download failed: HTTP ${i.status}`);
  const o = await i.blob(), u = URL.createObjectURL(o);
  try {
    const f = document.createElement("a");
    f.href = u, f.download = s, document.body.appendChild(f), f.click(), document.body.removeChild(f);
  } finally {
    URL.revokeObjectURL(u);
  }
}
async function IO(t, a) {
  const s = a.map((o) => encodeURIComponent(o)).join(","), i = await fetch(ru(t, `?utteranceIds=${s}`), {
    method: "DELETE",
    headers: { accept: "application/json" }
  });
  if (!i.ok) throw new Error(`clear failed: HTTP ${i.status}`);
}
function VO(t) {
  const [a, s] = g.useState([]), [i, o] = g.useState(!1), [u, f] = g.useState(null), [m, y] = g.useState(0), p = g.useRef(null), b = g.useRef(!1), v = g.useCallback(() => y((S) => S + 1), []);
  return g.useEffect(() => {
    p.current?.abort();
    const S = new AbortController();
    return p.current = S, o(!0), f(null), fetch(`${ru(t)}?limit=${kh}`, {
      headers: { accept: "application/json" },
      signal: S.signal
    }).then(async (w) => {
      if (!w.ok)
        throw new Error(`HTTP ${w.status}`);
      const j = await w.json();
      S.signal.aborted || s(j.artifacts.slice(0, kh));
    }).catch((w) => {
      if (S.signal.aborted) return;
      const j = w instanceof Error ? w.message : "fetch failed";
      f(j);
    }).finally(() => {
      S.signal.aborted || o(!1);
    }), () => S.abort();
  }, [t, m]), g.useEffect(() => xw((S) => {
    const w = b.current;
    b.current = S.busy, w && !S.busy && v();
  }), [v]), { rows: a, loading: i, error: u, refetch: v, tick: m };
}
function qO(t, a) {
  const [s, i] = g.useState(() => /* @__PURE__ */ new Map());
  return g.useEffect(() => {
    let o = !1;
    return ei(t).then(({ voiceAssets: u }) => {
      if (o) return;
      const f = /* @__PURE__ */ new Map();
      for (const m of u)
        f.set(m.voiceAssetId, m.displayName);
      i(f);
    }).catch(() => {
    }), () => {
      o = !0;
    };
  }, [t, a]), s;
}
function HO({
  deploymentId: t,
  speedFactor: a
}) {
  const { rows: s, loading: i, error: o, refetch: u, tick: f } = VO(t), m = qO(t, f), [y, p] = g.useState(null), [b, v] = g.useState(null), [S, w] = g.useState(!1), j = dO(), C = g.useCallback(() => {
    p(null), v(null), u();
  }, [u]), M = g.useCallback(
    async (R, N) => {
      v(null);
      try {
        await BO(t, R, N);
      } catch (P) {
        v(P instanceof Error ? P.message : "download failed");
      }
    },
    [t]
  ), T = s, O = g.useCallback(async () => {
    const R = T.map((N) => N.utteranceId);
    if (R.length !== 0 && window.confirm(`Remove the ${R.length} shown generation${R.length === 1 ? "" : "s"} from this list?`)) {
      w(!0), v(null), p(null);
      try {
        await IO(t, R), u();
      } catch (N) {
        v(N instanceof Error ? N.message : "clear failed");
      } finally {
        w(!1);
      }
    }
  }, [T, t, u]);
  return !i && !o && T.length === 0 ? null : /* @__PURE__ */ c.jsxs("section", { className: gO, "aria-labelledby": "recent-gen-eyebrow", children: [
    /* @__PURE__ */ c.jsxs("header", { className: vO, children: [
      /* @__PURE__ */ c.jsx("span", { className: yO, id: "recent-gen-eyebrow", children: "Recent generations" }),
      /* @__PURE__ */ c.jsxs("span", { className: bO, children: [
        /* @__PURE__ */ c.jsx("span", { className: xO, children: T.length }),
        /* @__PURE__ */ c.jsxs("span", { className: SO, children: [
          "last ",
          kh
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Kb,
            onClick: C,
            "aria-label": "Refresh",
            title: "Refresh",
            children: "↻"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Kb,
            onClick: () => void O(),
            disabled: S || T.length === 0,
            "aria-label": "Clear list",
            title: "Clear the shown generations",
            children: /* @__PURE__ */ c.jsxs(
              "svg",
              {
                width: "14",
                height: "14",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ c.jsx("path", { d: "M3 6h18" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M10 11v6" }),
                  /* @__PURE__ */ c.jsx("path", { d: "M14 11v6" })
                ]
              }
            )
          }
        )
      ] })
    ] }),
    (o || b) && /* @__PURE__ */ c.jsx("div", { className: $O, role: "alert", children: o ?? b }),
    /* @__PURE__ */ c.jsx(Nm, { features: _m, strict: !0, children: /* @__PURE__ */ c.jsx("ul", { className: wO, children: /* @__PURE__ */ c.jsx(fw, { initial: !1, children: T.map((R) => {
      const N = y === R.utteranceId, P = ru(
        t,
        `/${R.utteranceId}/download`
      ), Q = R.voiceAssetId ? m.get(R.voiceAssetId) ?? null : null;
      return /* @__PURE__ */ c.jsxs(
        Rm.li,
        {
          className: jO,
          initial: j ? { opacity: 1 } : { opacity: 0, y: -6 },
          animate: { opacity: 1, y: 0 },
          exit: j ? { opacity: 0 } : { opacity: 0, y: 6 },
          transition: {
            duration: j ? 0 : 0.18,
            ease: [0.2, 0, 0, 1]
          },
          "data-playing": N || void 0,
          children: [
            /* @__PURE__ */ c.jsxs("div", { className: EO, children: [
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: NO,
                  onClick: () => p(
                    (ee) => ee === R.utteranceId ? null : R.utteranceId
                  ),
                  "aria-label": "Preview",
                  "aria-pressed": N,
                  children: N ? "■" : "▶"
                }
              ),
              /* @__PURE__ */ c.jsxs("div", { className: CO, children: [
                /* @__PURE__ */ c.jsxs("div", { className: TO, children: [
                  /* @__PURE__ */ c.jsx("span", { className: RO, children: R.characterDisplay }),
                  /* @__PURE__ */ c.jsx("span", { className: _O, title: R.text, children: R.text })
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: MO, children: [
                  /* @__PURE__ */ c.jsx("span", { className: AO, children: PO(R.finishedAt) }),
                  Q && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                    /* @__PURE__ */ c.jsx("span", { className: Kf, "aria-hidden": "true", children: "·" }),
                    /* @__PURE__ */ c.jsx("span", { className: kO, children: Q })
                  ] }),
                  /* @__PURE__ */ c.jsx("span", { className: Kf, "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ c.jsx("span", { className: DO, children: FO(R.durationMs) }),
                  a !== void 0 && Math.abs(a - 1) > UO && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                    /* @__PURE__ */ c.jsx("span", { className: Kf, "aria-hidden": "true", children: "·" }),
                    /* @__PURE__ */ c.jsxs("span", { className: zO, children: [
                      a.toFixed(2),
                      "×"
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: OO,
                  onClick: () => void M(R.utteranceId, R.filename),
                  "aria-label": `Download ${R.filename}`,
                  title: "Download",
                  children: "↓"
                }
              )
            ] }),
            N && /* @__PURE__ */ c.jsx(
              "audio",
              {
                className: LO,
                src: P,
                controls: !0,
                autoPlay: !0,
                preload: "auto",
                children: /* @__PURE__ */ c.jsx("track", { kind: "captions" })
              }
            )
          ]
        },
        R.utteranceId
      );
    }) }) }) })
  ] });
}
function FO(t) {
  if (t == null || t <= 0) return "—";
  const a = Math.round(t / 1e3), s = Math.floor(a / 60), i = a % 60;
  return s > 0 ? `${s}:${i.toString().padStart(2, "0")}` : `${i}s`;
}
function PO(t) {
  if (!t) return "—";
  const s = Math.floor(Date.now() / 1e3) - t;
  return s < 0 ? "just now" : s < 60 ? `${s}s ago` : s < 3600 ? `${Math.floor(s / 60)}m ago` : s < 86400 ? `${Math.floor(s / 3600)}h ago` : s < 604800 ? `${Math.floor(s / 86400)}d ago` : new Date(t * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric" });
}
const YO = 6e3;
function GO(t) {
  const a = /* @__PURE__ */ new Map();
  for (const s of t)
    a.set(s.jobId, { jobId: s.jobId, runId: null, label: s.label, status: "queued" });
  return a;
}
function KO(t, a, s) {
  const i = t.find((u) => u.runId === a);
  if (!i) return null;
  const o = s - 1;
  return o < 0 || o >= i.jobs.length ? null : i.jobs[o]?.jobId ?? null;
}
function XO(t, a, s) {
  if (s.type === "run_terminal") return t;
  const i = KO(a, s.runId, s.globalIndex);
  if (!i) return t;
  const o = t.get(i);
  if (!o) return t;
  const u = new Map(t);
  switch (s.type) {
    case "segment_started":
      if (o.status !== "queued") break;
      u.set(i, { ...o, runId: s.runId, status: "generating" });
      break;
    case "segment_completed":
      u.set(i, {
        ...o,
        runId: s.runId,
        status: "done",
        durationMs: s.durationMs,
        utteranceId: s.utteranceId,
        queuePosition: void 0,
        etaMs: void 0
      });
      break;
    case "segment_failed":
      u.set(i, {
        ...o,
        runId: s.runId,
        status: "failed",
        failureCategory: s.failureCategory,
        queuePosition: void 0,
        etaMs: void 0
      });
      break;
  }
  return u;
}
function QO(t) {
  return t === "done" || t === "failed" || t === "cancelled";
}
function ZO(t) {
  if (t.size === 0) return !1;
  for (const a of t.values())
    if (!QO(a.status)) return !1;
  return !0;
}
function JO(t) {
  let a = 0, s = 0;
  for (const i of t.values())
    i.status === "done" && typeof i.durationMs == "number" && (a += i.durationMs, s += 1);
  return s > 0 ? a / s : YO;
}
function Xb(t, a) {
  const s = JO(t), i = new Map(t);
  for (const o of a) {
    const u = o.jobs.map((m) => i.get(m.jobId)).filter((m) => m != null && m.status === "queued"), f = u.length;
    u.forEach((m, y) => {
      i.set(m.jobId, {
        ...m,
        queuePosition: y + 1,
        queueTotal: f,
        etaMs: Math.max(0, Math.round(y * s))
      });
    });
  }
  return i;
}
function WO(t) {
  const a = /* @__PURE__ */ new Map();
  for (const s of t.values())
    a.set(s.jobId, {
      jobId: s.jobId,
      runId: s.runId,
      status: s.status,
      queuePosition: s.queuePosition,
      queueTotal: s.queueTotal,
      etaMs: s.etaMs,
      durationMs: s.durationMs,
      failureCategory: s.failureCategory,
      utteranceId: s.utteranceId
    });
  return a;
}
function eL(t) {
  const a = { queued: 0, generating: 0, done: 0, failed: 0, cancelled: 0 };
  for (const s of t.values())
    a[s.status] += 1;
  return a;
}
function tL(t) {
  return t === window ? window.scrollY || document.documentElement.scrollTop || 0 : t.scrollTop;
}
function Sw() {
  const t = [window];
  if (typeof document > "u") return t;
  let a = document.querySelector("emotion-tts-app");
  for (; a; ) {
    const s = window.getComputedStyle(a);
    (/(auto|scroll|overlay)/.test(s.overflowY) || /(auto|scroll|overlay)/.test(s.overflow)) && t.push(a), a = a.parentElement;
  }
  return t;
}
function nL() {
  if (typeof window > "u") return;
  const t = Sw();
  for (const a of t)
    a === window ? window.scrollTo({ top: 0, behavior: "smooth" }) : a.scrollTo({ top: 0, behavior: "smooth" });
}
function ww(t) {
  const [a, s] = g.useState(!1);
  return g.useEffect(() => {
    if (typeof window > "u") return;
    const i = Sw(), o = () => {
      const f = i.reduce((m, y) => {
        const p = tL(y);
        return p > m ? p : m;
      }, 0);
      s(f > t);
    };
    o();
    const u = { passive: !0 };
    for (const f of i)
      f.addEventListener("scroll", o, u);
    return () => {
      for (const f of i)
        f.removeEventListener("scroll", o, u);
    };
  }, [t]), a;
}
const jw = 360;
var aL = "_1s59p180", rL = "_1s59p181", sL = "_1s59p182", iL = "_1s59p183", lL = "_1s59p184", oL = "_1s59p185", cL = "_1s59p186", uL = "_1s59p188", dL = "_1s59p189", Qb = "_1s59p18a", fL = "_1s59p18c", hL = "_1s59p18d", mL = "_1s59p18e", pL = "_1s59p18f", gL = "_1s59p18g", vL = "_1s59p18i", yL = "_1s59p18j", bL = "_1s59p18k", xL = "_1s59p18l", SL = "_1s59p18n", wL = "_1s59p18o", jL = "_1s59p18p", EL = "_1s59p18q", NL = "_1s59p18r", CL = "_1s59p18s", TL = "_1s59p18t", Zb = "_1s59p18u", RL = "_1s59p18v", _L = "_1s59p18x";
const ML = 4e3;
function AL(t) {
  const a = si(), s = t.storyboardJobs, i = (s?.length ?? 0) > 0, [o, u] = g.useState("idle"), [f, m] = g.useState(null), [y, p] = g.useState(/* @__PURE__ */ new Map()), [b, v] = g.useState(/* @__PURE__ */ new Map()), [S, w] = g.useState([]), [j, C] = g.useState(null), [M, T] = g.useState(null), [O, R] = g.useState(null), N = g.useRef(null), P = g.useRef([]), Q = g.useRef([]), ee = g.useRef(!1);
  g.useEffect(() => {
    Q.current = S;
  }, [S]);
  const A = g.useCallback(() => {
    N.current?.(), N.current = null;
    for (const Ce of P.current) Ce();
    P.current = [];
  }, []);
  g.useEffect(() => () => {
    A();
  }, [A]), g.useEffect(() => {
    let Ce = !1;
    const Ve = async () => {
      try {
        const At = await bl();
        Ce || R(At);
      } catch {
      }
    };
    Ve();
    const dt = window.setInterval(Ve, ML);
    return () => {
      Ce = !0, window.clearInterval(dt);
    };
  }, []), g.useEffect(() => {
    hO({ busy: o === "starting" || o === "running" });
  }, [o]), g.useEffect(() => {
    t.onJobProgressChange && t.onJobProgressChange(WO(b));
  }, [b, t.onJobProgressChange]);
  const I = g.useCallback(
    (Ce) => {
      const Ve = Ce.status;
      (Ve === "completed" || Ve === "partial") && (Gb(), mn.success(
        Ve === "completed" ? "Run complete — open the Artifacts tab to download" : "Partial run — open the Artifacts tab for what was produced",
        {
          action: {
            label: "Artifacts",
            onClick: () => {
              a(`/${t.deploymentId}?tab=artifacts`);
            }
          }
        }
      ));
    },
    [a, t.deploymentId]
  ), _ = g.useCallback(async () => {
    const Ce = s ?? [];
    u("starting"), C(null), p(/* @__PURE__ */ new Map()), T(null), m(null), ee.current = !1, A();
    const Ve = Math.max(1, O?.workersActive ?? 1), dt = OT([...Ce], Ve), At = dt.map((Xe) => ({
      ...t.createPayload,
      prebuiltSegments: Xe.map((at) => at.segment)
    }));
    try {
      const at = (await zT(t.deploymentId, At)).map((Se, Le) => ({
        runId: Se.runId,
        jobs: dt[Le] ?? []
      }));
      Q.current = at, w(at), v(Xb(GO(Ce), at)), u("running");
      const vt = at.map(
        (Se) => Ef(
          t.deploymentId,
          Se.runId,
          (Le) => {
            v((Fe) => {
              const rt = XO(Fe, Q.current, Le), xt = Xb(rt, Q.current);
              return ZO(xt) && !ee.current && (ee.current = !0, A(), u("terminal"), Gb()), xt;
            });
          },
          () => u("error")
        )
      );
      P.current = vt;
    } catch (Xe) {
      u("error"), C(cc(Xe));
    }
  }, [
    s,
    O?.workersActive,
    t.deploymentId,
    t.createPayload,
    A
  ]), B = g.useCallback(async () => {
    u("starting"), C(null), p(/* @__PURE__ */ new Map()), T(null);
    try {
      const Ce = await k1(t.deploymentId, t.createPayload);
      m(Ce.runId), u("running"), A(), N.current = Ef(
        t.deploymentId,
        Ce.runId,
        (Ve) => Wb(
          Ve,
          p,
          u,
          (dt) => {
            T(dt), I(dt);
          },
          t.deploymentId,
          Ce.runId
        ),
        () => u("error")
      );
    } catch (Ce) {
      u("error"), C(cc(Ce));
    }
  }, [t.deploymentId, t.createPayload, I, A]), J = g.useCallback(async () => {
    i ? await _() : await B();
  }, [i, _, B]);
  g.useEffect(() => mO(() => {
    (o === "idle" || o === "terminal" || o === "error") && J();
  }), [o, J]);
  const Y = g.useCallback(async () => {
    if (i) {
      const Ce = Q.current.map((Ve) => Ve.runId);
      await Promise.all(
        Ce.map(
          (Ve) => e0(t.deploymentId, Ve).catch(() => {
          })
        )
      ), ee.current = !0, A(), v((Ve) => {
        const dt = new Map(Ve);
        for (const [At, Xe] of Ve)
          (Xe.status === "queued" || Xe.status === "generating") && dt.set(At, {
            ...Xe,
            status: "cancelled",
            queuePosition: void 0,
            etaMs: void 0
          });
        return dt;
      }), u("terminal");
      return;
    }
    if (f)
      try {
        await e0(t.deploymentId, f);
      } catch (Ce) {
        C(cc(Ce));
      }
  }, [i, t.deploymentId, f, A]), X = Array.from(y.values()).sort((Ce, Ve) => Ce.globalIndex - Ve.globalIndex), ie = g.useMemo(
    () => (s ?? []).map((Ce) => b.get(Ce.jobId)).filter((Ce) => Ce != null),
    [s, b]
  ), k = g.useMemo(() => eL(b), [b]), q = o === "starting" || o === "running", $ = M?.status === "partial", W = i ? k.generating : X.filter((Ce) => Ce.status === "running").length, me = i ? k.done : X.filter((Ce) => Ce.status === "completed").length, D = i ? o === "starting" || o === "running" || ie.length > 0 : o === "starting" || o === "running" || X.length > 0, te = X.filter((Ce) => Ce.status === "failed"), ne = g.useMemo(() => {
    if (o !== "terminal") return null;
    const Ce = i ? ie.filter((at) => at.status === "failed").map((at) => at.failureCategory ?? "unknown") : te.map((at) => at.failureCategory ?? "unknown");
    if (Ce.length === 0) return null;
    const Ve = /* @__PURE__ */ new Map();
    for (const at of Ce) Ve.set(at, (Ve.get(at) ?? 0) + 1);
    let dt = "unknown", At = 0;
    for (const [at, vt] of Ve)
      vt > At && (dt = at, At = vt);
    const Xe = i ? ie.length : X.length;
    return { category: dt, count: At, total: Xe };
  }, [o, i, ie, te, X]), G = {
    missing_voice_mapping: "One or more characters in the script have no voice mapping. Click Mappings in the header to upload a voice sample and map the character.",
    voice_file_missing: "A mapping points at a voice file that no longer exists on disk. Re-upload the voice in the Mappings editor.",
    synthesis_failed: "IndexTTS2 raised an error during inference. Check the host log for the [synth ...] checkpoints to see which step failed.",
    cancelled: "Run was cancelled. Click Generate to retry."
  }, U = "Check the run detail page for the per-segment error log.", ae = j?.toLowerCase().includes("unmapped") ?? !1, ce = t.diagnostics ?? [], ye = O?.badge ?? "not_installed", Re = ye === "ready" || ye === "running", ot = s?.length ?? 0, Ne = Re ? t.canGenerate ? null : "Nothing to generate yet" : "Start runtime to generate", We = o === "starting" ? "Starting…" : o === "running" ? i ? `Generating ${ot} segment${ot === 1 ? "" : "s"}…` : "Generating…" : Ne ?? "Generate", Be = !t.canGenerate || q || !Re, Pe = o === "starting" || o === "running", sn = Pe ? "running" : Be ? "blocked" : "idle", Mt = !ww(jw) || Pe;
  return /* @__PURE__ */ c.jsxs("div", { className: aL, children: [
    /* @__PURE__ */ c.jsxs("div", { className: rL, children: [
      /* @__PURE__ */ c.jsxs("div", { className: iL, "aria-live": "polite", children: [
        /* @__PURE__ */ c.jsxs("span", { className: lL, children: [
          /* @__PURE__ */ c.jsx("span", { className: sL, "aria-hidden": "true", children: "01" }),
          "Pre-flight",
          D && /* @__PURE__ */ c.jsxs("span", { className: gL, children: [
            /* @__PURE__ */ c.jsx("span", { className: vL, "aria-hidden": "true" }),
            W > 0 ? `${W} generating` : `${me} done`
          ] })
        ] }),
        ce.length > 0 ? /* @__PURE__ */ c.jsx("ul", { className: oL, "aria-label": "Pre-flight checks", children: ce.map((Ce) => /* @__PURE__ */ c.jsxs("li", { className: cL, children: [
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: uL,
              "data-status": Ce.status,
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ c.jsx("span", { className: dL, children: Ce.label }),
          Ce.detail && /* @__PURE__ */ c.jsx("span", { className: Qb, children: Ce.detail })
        ] }, Ce.label)) }) : /* @__PURE__ */ c.jsx("span", { className: Qb, children: "Ready when you are." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: fL, "data-state": sn, children: [
        Mt ? /* @__PURE__ */ c.jsxs(
          Ze,
          {
            variant: "primary",
            size: "sm",
            onClick: J,
            disabled: Be,
            loading: Pe,
            title: Ne ?? void 0,
            children: [
              !Pe && /* @__PURE__ */ c.jsx("span", { className: hL, "aria-hidden": "true", children: "▶" }),
              We
            ]
          }
        ) : /* @__PURE__ */ c.jsxs("span", { className: mL, "aria-hidden": "true", children: [
          "Generate available in toolbar",
          /* @__PURE__ */ c.jsx("span", { className: pL, children: "↑" })
        ] }),
        q && /* @__PURE__ */ c.jsx(
          Ze,
          {
            variant: "ghost",
            size: "xs",
            onClick: Y,
            "aria-label": i ? "Cancel all running segments" : "Cancel current run",
            children: "Cancel"
          }
        )
      ] })
    ] }),
    j && /* @__PURE__ */ c.jsxs(
      Fn,
      {
        severity: "error",
        style: {
          marginBottom: 12,
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 8
        },
        children: [
          /* @__PURE__ */ c.jsx("strong", { children: "Run failed to start" }),
          /* @__PURE__ */ c.jsx("span", { children: j }),
          ae && /* @__PURE__ */ c.jsx(
            Ze,
            {
              variant: "secondary",
              onClick: () => a(`/${t.deploymentId}/mappings`),
              style: { alignSelf: "flex-start" },
              children: "Open Mappings →"
            }
          )
        ]
      }
    ),
    ne && /* @__PURE__ */ c.jsxs(Fn, { severity: "error", style: { flexDirection: "column", alignItems: "flex-start" }, children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        "Run failed — ",
        ne.count,
        " of ",
        ne.total,
        " segments failed with ",
        /* @__PURE__ */ c.jsx("code", { children: ne.category })
      ] }),
      /* @__PURE__ */ c.jsx("div", { style: { marginTop: 6, fontWeight: 400 }, children: G[ne.category] ?? U })
    ] }),
    M?.exportArtifactRef && // audit-allow: download anchor — Button primitive lacks <a> polymorphic
    /* @__PURE__ */ c.jsx(
      "a",
      {
        href: `/api/v1/extensions/nexus.audio.emotiontts/exports/${M.exportArtifactRef}/download`,
        download: !0,
        className: `${L1.secondary} ${$1.md}`,
        style: { textDecoration: "none" },
        children: "Download ZIP"
      }
    ),
    $ && M && /* @__PURE__ */ c.jsxs(Fn, { severity: "warning", children: [
      /* @__PURE__ */ c.jsx("span", { style: { flex: 1 }, children: "Partial run — some segments failed or were cancelled." }),
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "secondary",
          disabled: !1,
          onClick: async () => {
            try {
              const Ce = await D1(t.deploymentId, M.runId);
              m(Ce.runId), p(/* @__PURE__ */ new Map()), T(null), u("running"), A(), N.current = Ef(
                t.deploymentId,
                Ce.runId,
                (Ve) => Wb(Ve, p, u, T, t.deploymentId, Ce.runId),
                () => u("error")
              );
            } catch (Ce) {
              C(cc(Ce)), u("error");
            }
          },
          children: "Resume run"
        }
      )
    ] }),
    i && ie.length > 0 && /* @__PURE__ */ c.jsx(OL, { items: ie, counts: k }),
    !i && X.length > 0 && /* @__PURE__ */ c.jsxs("table", { className: S_, children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { className: pr, children: "#" }),
        /* @__PURE__ */ c.jsx("th", { className: pr, children: "Status" }),
        /* @__PURE__ */ c.jsx("th", { className: pr, children: "Duration" }),
        /* @__PURE__ */ c.jsx("th", { className: pr, children: "Failure" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: X.map((Ce) => /* @__PURE__ */ c.jsxs("tr", { className: w_, children: [
        /* @__PURE__ */ c.jsx("td", { className: pr, children: Ce.globalIndex.toString().padStart(3, "0") }),
        /* @__PURE__ */ c.jsx("td", { className: pr, children: /* @__PURE__ */ c.jsx(Nr, { tone: LL(Ce.status), children: Ce.status }) }),
        /* @__PURE__ */ c.jsx("td", { className: pr, children: Ce.durationMs ? `${Ce.durationMs} ms` : "—" }),
        /* @__PURE__ */ c.jsx("td", { className: pr, children: Ce.failureCategory ?? "" })
      ] }, Ce.globalIndex)) })
    ] })
  ] });
}
function kL(t) {
  return `~${Math.max(1, Math.round(t / 1e3))}s`;
}
function DL(t) {
  switch (t) {
    case "done":
      return "success";
    case "generating":
      return "accent";
    case "failed":
      return "danger";
    default:
      return "neutral";
  }
}
function Jb(t) {
  switch (t) {
    case "done":
      return "Ready";
    case "generating":
      return "Generating";
    case "failed":
      return "Failed";
    case "cancelled":
      return "Cancelled";
    default:
      return "Queued";
  }
}
function zL(t) {
  if (t.generating > 0) return `${t.generating} generating`;
  const a = [`${t.done} done`];
  return t.failed > 0 && a.push(`${t.failed} failed`), t.cancelled > 0 && a.push(`${t.cancelled} cancelled`), a.join(" · ");
}
function OL({ items: t, counts: a }) {
  return /* @__PURE__ */ c.jsxs("div", { className: yL, role: "list", "aria-label": "Per-segment generation progress", children: [
    /* @__PURE__ */ c.jsxs("div", { className: bL, children: [
      /* @__PURE__ */ c.jsx("span", { className: xL, children: "Segments" }),
      /* @__PURE__ */ c.jsxs("span", { className: SL, "data-tone": a.generating > 0 ? "live" : "idle", children: [
        /* @__PURE__ */ c.jsx("span", { className: wL, "aria-hidden": "true" }),
        zL(a)
      ] })
    ] }),
    t.map((s) => /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: jL,
        role: "listitem",
        "data-status": s.status,
        "aria-label": `${s.label} — ${Jb(s.status)}`,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: EL, children: s.label }),
          /* @__PURE__ */ c.jsx("span", { className: NL, children: /* @__PURE__ */ c.jsx(Nr, { tone: DL(s.status), pulse: s.status === "generating", children: Jb(s.status) }) }),
          /* @__PURE__ */ c.jsxs("span", { className: CL, children: [
            s.status === "generating" && /* @__PURE__ */ c.jsx("span", { className: _L, "aria-hidden": "true" }),
            s.status === "done" && typeof s.durationMs == "number" ? /* @__PURE__ */ c.jsxs("span", { className: TL, children: [
              (s.durationMs / 1e3).toFixed(1),
              "s"
            ] }) : s.status === "queued" && typeof s.etaMs == "number" ? /* @__PURE__ */ c.jsxs("span", { className: Zb, children: [
              s.queuePosition && s.queueTotal ? `#${s.queuePosition} · ` : "",
              kL(s.etaMs)
            ] }) : s.status === "generating" ? /* @__PURE__ */ c.jsx("span", { className: Zb, children: "working…" }) : null
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: RL, children: s.status === "failed" ? s.failureCategory ?? "error" : "" })
        ]
      },
      s.jobId
    ))
  ] });
}
async function Wb(t, a, s, i, o, u) {
  switch (t.type) {
    case "segment_started":
      a((f) => {
        const m = new Map(f);
        return m.set(t.globalIndex, { globalIndex: t.globalIndex, status: "running" }), m;
      });
      return;
    case "segment_completed":
      a((f) => {
        const m = new Map(f);
        return m.set(t.globalIndex, {
          globalIndex: t.globalIndex,
          status: "completed",
          durationMs: t.durationMs
        }), m;
      });
      return;
    case "segment_failed":
      a((f) => {
        const m = new Map(f);
        return m.set(t.globalIndex, {
          globalIndex: t.globalIndex,
          status: "failed",
          failureCategory: t.failureCategory
        }), m;
      });
      return;
    case "run_terminal":
      s("terminal");
      try {
        const f = await em(o, u);
        i(f);
      } catch {
      }
      return;
  }
}
function LL(t) {
  switch (t) {
    case "completed":
      return "success";
    case "running":
      return "accent";
    case "failed":
      return "danger";
    default:
      return "neutral";
  }
}
function cc(t) {
  return t instanceof ii || t instanceof Error ? t.message : "unknown error";
}
function $L(t) {
  switch (t.status) {
    case "generating":
      return "rendering";
    case "done":
      return "ready";
    case "failed":
      return "failed";
    default:
      return "queued";
  }
}
const UL = {
  queued: { label: "Queued", color: "var(--outline, #747578)", glow: "rgba(116,117,120,0)", pulse: !1 },
  rendering: { label: "Rendering", color: "var(--primary, #ba9eff)", glow: "rgba(186,158,255,0.6)", pulse: !0 },
  ready: { label: "Ready", color: "var(--acid-green, #22c55e)", glow: "rgba(34,197,94,0.6)", pulse: !1 },
  failed: { label: "Failed", color: "var(--error, #ff6e84)", glow: "rgba(255,110,132,0.5)", pulse: !1 }
}, ex = [
  { color: "#ba9eff", rgb: "186,158,255", onColor: "#2b006e" },
  { color: "#9093ff", rgb: "144,147,255", onColor: "#080079" },
  { color: "#ff8439", rgb: "255,132,57", onColor: "#471a00" },
  { color: "#21c7d9", rgb: "33,199,217", onColor: "#00363c" },
  { color: "#34d399", rgb: "52,211,153", onColor: "#003824" },
  { color: "#e879f9", rgb: "232,121,249", onColor: "#3b0a45" }
], tx = [
  "record_voice_over",
  "graphic_eq",
  "mic_external_on",
  "interpreter_mode",
  "voice_chat",
  "spatial_audio"
];
function BL(t) {
  return t === 0 ? "Lead" : t === 1 ? "Support" : "Voice";
}
function IL(t) {
  const a = t.trim().charAt(0);
  return a ? a.toUpperCase() : "?";
}
function VL(t) {
  const a = t.filter((s) => s.isActive && (s.kind === "speaker" || s.kind === "mixed"));
  return a.length === 0 ? [] : a.map((s, i) => {
    const o = ex[i % ex.length], u = tx[i % tx.length];
    return {
      id: s.voiceAssetId,
      name: s.displayName || `Voice ${i + 1}`,
      role: BL(i),
      icon: u,
      color: o.color,
      rgb: o.rgb,
      onColor: o.onColor,
      initial: IL(s.displayName || "V"),
      lib: s.displayName || s.voiceAssetId
    };
  });
}
function Ew(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "preset";
}
function qL(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of t) {
    const o = Ew(i.presetName);
    a.has(o) || (a.add(o), s.push({ id: o, label: i.presetName }));
  }
  return s;
}
function HL(t, a) {
  const s = t.find((o) => Ew(o.presetName) === a);
  if (!s) return null;
  const i = s.vector;
  return Array.isArray(i) && i.length === 8 ? i : null;
}
function FL(t) {
  const a = t.split(/\n\s*\n/), s = [];
  let i = 0;
  for (const o of a) {
    if (!o.trim()) continue;
    const u = o.match(/\S+\s*/g) ?? [o];
    let f = !1;
    const m = u.map((y, p) => {
      const b = f || /[“”"]/.test(y) ? "dialogue" : "narration";
      for (const v of y)
        v === "“" ? f = !0 : v === "”" ? f = !1 : v === '"' && (f = !f);
      return { id: `p${i}s${p}`, text: y, kind: b };
    });
    s.push({ id: `p${i}`, segs: m }), i += 1;
  }
  return s;
}
function Dh(t) {
  const a = [];
  for (const s of t) for (const i of s.segs) a.push(i);
  return a;
}
function zh(t, a) {
  let s = 0;
  for (const i of t)
    for (const o of i.segs) {
      if (o.id === a) return s;
      s += 1;
    }
  return Number.MAX_SAFE_INTEGER;
}
function PL(t, a, s) {
  const i = [];
  let o = 0;
  for (const u of t)
    for (const f of u.segs)
      o >= a && o <= s && i.push(f.id), o += 1;
  return i;
}
function YL(t, a) {
  for (const s of t) for (const i of s.segs) if (i.id === a) return i.text;
  return "";
}
function il(t, a) {
  return [...a].sort((s, i) => zh(t, s) - zh(t, i)).map((s) => YL(t, s)).join("").trim();
}
function nx(t, a) {
  return Math.min(...a.segIds.map((s) => zh(t, s)));
}
function Nw(t, a) {
  return t.find((s) => s.segIds.includes(a));
}
function ax(t, a) {
  return a.every((s) => !Nw(t, s));
}
function Cw(t, a) {
  return [...a].sort((s, i) => nx(t, s) - nx(t, i));
}
function GL(t, a) {
  const s = {};
  return Cw(t, a).forEach((i, o) => {
    s[i.id] = `SEG-${String(o + 1).padStart(3, "0")}`;
  }), s;
}
function KL(t) {
  return Dh(t).reduce(
    (a, s) => a + s.text.trim().split(/\s+/).filter(Boolean).length,
    0
  );
}
function XL(t) {
  const a = { queued: 0, rendering: 0, ready: 0, failed: 0 };
  for (const i of t) a[i.status] += 1;
  const s = [];
  return a.queued && s.push(`${a.queued} queued`), a.rendering && s.push(`${a.rendering} rendering`), a.ready && s.push(`${a.ready} ready`), a.failed && s.push(`${a.failed} failed`), s.join("  ·  ");
}
const hl = {
  id: "",
  name: "Unassigned",
  role: "",
  icon: "graphic_eq",
  color: "var(--on-surface-variant, #c4c7c5)",
  rgb: "120,124,128",
  onColor: "#15171a",
  initial: "—",
  lib: ""
};
function uc(t, a) {
  return t.find((s) => s.id === a) ?? t[0] ?? hl;
}
function QL(t, a) {
  return t.find((s) => s.id === a)?.label ?? a;
}
var ZL = "_171z55w1", JL = "_171z55w2", WL = "_171z55w3", rx = "_171z55w4", e6 = "_171z55w5", t6 = "_171z55w6", n6 = "_171z55w7", a6 = "_171z55w8", r6 = "_171z55w9", s6 = "_171z55wa", i6 = "_171z55wb", l6 = "_171z55wc", o6 = "_171z55wd", c6 = "_171z55we", u6 = "_171z55wh", d6 = "_171z55wi", sx = "_171z55wj", ix = "_171z55wk _171z55wj", f6 = "_171z55wl", h6 = "_171z55wm", m6 = "_171z55wn", p6 = "_171z55wo", lx = "_171z55wp", ox = "_171z55wq", g6 = "_171z55wr", v6 = "_171z55ws", y6 = "_171z55wt", b6 = "_171z55wu", x6 = "_171z55wv", S6 = "_171z55ww", w6 = "_171z55wx", j6 = "_171z55wy", E6 = "_171z55wz", N6 = "_171z55w10", C6 = "_171z55w11", T6 = "_171z55w12", R6 = "_171z55w13", _6 = "_171z55w14", cx = "_171z55w15", M6 = "_171z55w16", A6 = "_171z55w17", k6 = "_171z55w18", D6 = "_171z55w19", z6 = "_171z55w1a", O6 = "_171z55w1b", L6 = "_171z55w1c", $6 = "_171z55w1d", U6 = "_171z55w1e", B6 = "_171z55w1f", I6 = "_171z55w1g", V6 = "_171z55w1h", q6 = "_171z55w1i", H6 = "_171z55w1j", F6 = "_171z55w1k", P6 = "_171z55w1l";
function Y6(t, a) {
  return !t || !a ? null : `${ha}/deployments/${t}/artifacts/${a}/download`;
}
function G6({
  voiceAssets: t,
  presets: a,
  storyText: s,
  onStoryTextChange: i,
  mappings: o,
  onQueueChange: u,
  onJobsChange: f,
  jobProgress: m,
  deploymentId: y
}) {
  const p = g.useMemo(() => VL(t), [t]), b = g.useMemo(() => qL(a), [a]), v = s, S = g.useMemo(() => FL(v), [v]), w = p[0]?.id ?? "", j = b[0]?.id ?? "", [C, M] = g.useState("voice"), [T, O] = g.useState(""), R = g.useMemo(
    () => e8(o, p),
    [o, p]
  ), [N, P] = g.useState([]), [Q, ee] = g.useState([]), [A, I] = g.useState(null), [_, B] = g.useState(null), [J, Y] = g.useState(w), [X, ie] = g.useState(j), [k, q] = g.useState(null), [$, W] = g.useState(null), [me, D] = g.useState(null), [te, ne] = g.useState(null), [G, U] = g.useState(!1), ae = g.useRef(null), ce = g.useRef(null), ye = g.useRef(/* @__PURE__ */ new Map()), Re = g.useRef(null), ot = g.useRef(1e3), Ne = g.useCallback(() => (ot.current += 1, `job-${ot.current}`), []), We = g.useMemo(() => {
    const F = /* @__PURE__ */ new Map();
    return Dh(S).forEach((pe, $e) => F.set(pe.id, $e)), F;
  }, [S]), Be = g.useCallback((F) => We.get(F) ?? Number.MAX_SAFE_INTEGER, [We]);
  g.useEffect(() => {
    const F = new Set(Dh(S).map((pe) => pe.id));
    P((pe) => {
      const $e = pe.filter((_e) => _e.segIds.every((Ke) => F.has(Ke)));
      return $e.length === pe.length ? pe : $e;
    });
  }, [S]), g.useEffect(() => pO(() => P([])), []), g.useEffect(() => {
    if (p.length !== 0 && (Y((F) => p.some((pe) => pe.id === F) ? F : p[0].id), p.length === 1)) {
      const F = p[0].id;
      P((pe) => {
        let $e = !1;
        const _e = pe.map((Ke) => p.some((St) => St.id === Ke.voiceId) ? Ke : ($e = !0, { ...Ke, voiceId: F }));
        return $e ? _e : pe;
      });
    }
  }, [p]);
  const Pe = g.useMemo(() => new Set(p.map((F) => F.id)), [p]), sn = g.useCallback(
    (F) => !Pe.has(F.voiceId),
    [Pe]
  ), qt = g.useCallback((F) => {
    const pe = ae.current;
    if (!pe || !F) return { top: 60, left: 0 };
    const $e = F.getBoundingClientRect(), _e = pe.getBoundingClientRect();
    let Ke = $e.left - _e.left + pe.scrollLeft;
    const St = $e.bottom - _e.top + pe.scrollTop + 10, wt = Math.max(0, pe.clientWidth - 318);
    return Ke = Math.max(0, Math.min(Ke, wt)), { top: St, left: Ke };
  }, []), Mt = g.useCallback(() => {
    ee([]), I(null), B(null), q(null);
  }, []), Ce = g.useCallback(
    (F, pe) => {
      const $e = [...F.segIds].sort((Ke, St) => Be(Ke) - Be(St))[0];
      if (!$e) return;
      const _e = pe ?? ye.current.get($e) ?? null;
      B(F.id), ee([...F.segIds]), I($e), Y(F.voiceId), ie(F.emotion), q(qt(_e)), D(F.id);
    },
    [Be, qt]
  ), Ve = g.useCallback(
    (F, pe, $e) => {
      const _e = Nw(N, F);
      if (_e) {
        Ce(_e, pe);
        return;
      }
      const Ke = qt(pe);
      if ($e && A != null && _ == null) {
        const St = Be(A), wt = Be(F), z = PL(S, Math.min(St, wt), Math.max(St, wt));
        if (ax(N, z)) {
          ee(z), B(null), q(Ke);
          return;
        }
      }
      ee([F]), I(F), B(null), q(Ke);
    },
    [N, S, A, _, qt, Ce, Be]
  ), dt = g.useCallback(() => {
    if (_) {
      P(
        ($e) => $e.map(
          (_e) => _e.id === _ ? { ..._e, voiceId: J, emotion: X, status: "queued" } : _e
        )
      ), D(_), ee([]), I(null), B(null), q(null);
      return;
    }
    if (Q.length === 0 || il(S, Q).trim() === "" || !ax(N, Q)) return;
    const F = Ne(), pe = { id: F, segIds: [...Q], voiceId: J, emotion: X, status: "queued" };
    P(($e) => [...$e, pe]), D(F), ee([]), I(null), q(null);
  }, [_, Q, N, S, J, X, Ne]), At = g.useCallback((F) => {
    P((pe) => pe.filter(($e) => $e.id !== F)), D((pe) => pe === F ? null : pe), ne((pe) => pe === F ? null : pe), ee([]), I(null), B(null), q(null);
  }, []), Xe = g.useCallback((F) => {
    ne((pe) => pe === F ? null : F);
  }, []), at = g.useCallback((F) => {
    ce.current?.scrollBy({ left: F * 280, behavior: "smooth" });
  }, []), vt = g.useCallback(
    (F) => {
      if (b.length === 0) return;
      const pe = b.findIndex((_e) => _e.id === X), $e = b[(pe + F + b.length) % b.length];
      ie($e.id), Re.current?.querySelector(`[data-emotion="${$e.id}"]`)?.focus();
    },
    [b, X]
  ), Se = k ? _ ?? Q[0] ?? "new" : null;
  g.useEffect(() => {
    if (Se == null) return;
    const F = requestAnimationFrame(() => {
      Re.current?.querySelector(`[data-voice="${J}"]`)?.focus();
    });
    return () => cancelAnimationFrame(F);
  }, [Se]);
  const Le = g.useCallback(
    (F) => {
      F.key === "Escape" && (F.preventDefault(), Mt());
    },
    [Mt]
  ), Fe = g.useMemo(() => {
    const F = /* @__PURE__ */ new Map();
    for (const pe of N) for (const $e of pe.segIds) F.set($e, pe);
    return F;
  }, [N]), rt = g.useMemo(() => Cw(S, N), [S, N]), xt = g.useMemo(() => GL(S, N), [S, N]), Tt = g.useMemo(
    () => rt.filter((F) => p.some((pe) => pe.id === F.voiceId)).filter((F) => il(S, F.segIds).trim() !== "").map((F) => {
      const pe = HL(a, F.emotion);
      return {
        jobId: F.id,
        label: xt[F.id] ?? F.id,
        segment: {
          text: il(S, F.segIds),
          voice_asset_id: F.voiceId,
          speaker_label: (uc(p, F.voiceId) ?? hl).name,
          emotion: pe ? { mode: "emotion_vector", vector: pe } : null
        }
      };
    }),
    [rt, S, p, a, xt]
  ), kn = g.useMemo(
    () => Tt.map((F) => F.segment),
    [Tt]
  ), Sn = g.useRef(null);
  g.useEffect(() => {
    const F = JSON.stringify(kn);
    F !== Sn.current && (Sn.current = F, u?.(kn));
  }, [kn, u]);
  const pn = g.useRef(null);
  g.useEffect(() => {
    const F = JSON.stringify(Tt);
    F !== pn.current && (pn.current = F, f?.(Tt));
  }, [Tt, f]);
  const Pt = g.useMemo(() => {
    const F = /* @__PURE__ */ new Map();
    for (const pe of N) {
      const $e = [...pe.segIds].sort((_e, Ke) => Be(_e) - Be(Ke))[0];
      $e && F.set(pe.id, $e);
    }
    return F;
  }, [N, Be]), zt = g.useMemo(() => {
    const F = /* @__PURE__ */ new Set();
    for (const pe of N) for (const $e of pe.segIds) F.add($e);
    return F.size;
  }, [N]), It = g.useMemo(() => KL(S), [S]), Dn = XL(N), zn = uc(p, J) ?? hl, [cn, wn] = g.useState(null), ue = T.trim().toLowerCase(), Me = g.useMemo(
    () => p.filter(
      (F) => !ue || F.name.toLowerCase().includes(ue) || F.role.toLowerCase().includes(ue)
    ),
    [p, ue]
  ), je = g.useMemo(
    () => R.filter(
      (F) => !ue || F.name.toLowerCase().includes(ue) || (F.voice?.name.toLowerCase().includes(ue) ?? !1)
    ),
    [R, ue]
  ), ge = C === "character" ? `${je.length} character${je.length === 1 ? "" : "s"}` : `${Me.length} voice${Me.length === 1 ? "" : "s"}`, Ye = (F) => F.stopPropagation();
  return /* @__PURE__ */ c.jsxs("div", { className: WL, children: [
    /* @__PURE__ */ c.jsxs("div", { style: X6, children: [
      /* @__PURE__ */ c.jsxs("span", { className: e6, children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          /* @__PURE__ */ c.jsx("strong", { children: zt }),
          " cast"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          /* @__PURE__ */ c.jsx("strong", { children: It }),
          " words"
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: n6,
          "aria-pressed": G,
          onClick: () => U((F) => !F),
          children: [
            /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 16 }, "aria-hidden": "true", children: G ? "check" : "edit" }),
            G ? "Done" : "Edit text"
          ]
        }
      )
    ] }),
    G ? /* @__PURE__ */ c.jsx(
      "textarea",
      {
        value: s,
        onChange: (F) => i(F.target.value),
        placeholder: "Paste or write your script, then switch back to cast each phrase.",
        "aria-label": "Storyboard script text",
        style: Z6
      }
    ) : /* @__PURE__ */ c.jsxs(
      "div",
      {
        ref: ae,
        className: t6,
        role: "group",
        "aria-label": "Story script — select a phrase to cast a voice",
        onMouseDown: (F) => {
          F.shiftKey && F.preventDefault();
        },
        onClick: () => {
          k && Mt();
        },
        children: [
          S.map((F) => /* @__PURE__ */ c.jsx("p", { className: a6, children: F.segs.map((pe, $e) => {
            const _e = Fe.get(pe.id), Ke = Q.includes(pe.id), St = !!_e && ($ === _e.id || me === _e.id), wt = !!_e && Pt.get(_e.id) === pe.id, z = _e ? uc(p, _e.voiceId) : null, H = Xf(pe.id, Fe, Q), Z = Xf(F.segs[$e - 1]?.id, Fe, Q), ve = Xf(F.segs[$e + 1]?.id, Fe, Q), be = H != null && Z !== H, Ae = H != null && ve !== H;
            return /* @__PURE__ */ c.jsxs("span", { children: [
              wt && z && /* @__PURE__ */ c.jsx("span", { className: s6, style: W6(z), "aria-hidden": "true", children: z.initial }),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  ref: (xe) => {
                    xe && ye.current.set(pe.id, xe);
                  },
                  role: "button",
                  tabIndex: 0,
                  "aria-pressed": Ke || !!_e,
                  "aria-label": _e ? `${z?.name ?? "voice"} · ${pe.text.trim()}` : pe.text.trim(),
                  className: r6,
                  style: J6(Ke, z, St, pe.kind, be, Ae),
                  onClick: (xe) => {
                    xe.stopPropagation(), Ve(pe.id, xe.currentTarget, xe.shiftKey);
                  },
                  onKeyDown: (xe) => {
                    (xe.key === "Enter" || xe.key === " ") && (xe.preventDefault(), Ve(pe.id, xe.currentTarget, xe.shiftKey));
                  },
                  onMouseEnter: _e ? () => W(_e.id) : void 0,
                  onMouseLeave: _e ? () => W(null) : void 0,
                  children: pe.text
                }
              )
            ] }, pe.id);
          }) }, F.id)),
          k && /* @__PURE__ */ c.jsxs(
            "div",
            {
              ref: Re,
              className: i6,
              role: "dialog",
              "aria-label": _ ? "Edit casting" : "Cast voice",
              style: { top: k.top, left: k.left },
              onClick: Ye,
              onMouseDown: Ye,
              onKeyDown: Le,
              children: [
                /* @__PURE__ */ c.jsxs("div", { className: l6, children: [
                  /* @__PURE__ */ c.jsx("span", { className: o6, children: _ ? "Edit casting" : "Cast voice" }),
                  /* @__PURE__ */ c.jsx(
                    "button",
                    {
                      type: "button",
                      className: c6,
                      style: { width: 24, height: 24 },
                      "aria-label": "Cancel",
                      onClick: Mt,
                      children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 17 }, "aria-hidden": "true", children: "close" })
                    }
                  )
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: u6, children: [
                  /* @__PURE__ */ c.jsxs("div", { className: d6, role: "radiogroup", "aria-label": "Cast source", children: [
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": C === "voice",
                        className: C === "voice" ? ix : sx,
                        onClick: () => {
                          M("voice"), O("");
                        },
                        children: "Voices"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": C === "character",
                        className: C === "character" ? ix : sx,
                        onClick: () => {
                          M("character"), O("");
                        },
                        children: "Characters"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ c.jsx("span", { className: f6, children: ge })
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: h6, children: [
                  /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: t8, children: "search" }),
                  /* @__PURE__ */ c.jsx(
                    "input",
                    {
                      className: m6,
                      value: T,
                      onChange: (F) => O(F.target.value),
                      placeholder: C === "character" ? "Search characters…" : "Search voices…",
                      "aria-label": C === "character" ? "Search characters" : "Search voices"
                    }
                  )
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: p6, role: "radiogroup", "aria-label": C === "character" ? "Character" : "Voice", children: [
                  C === "voice" && Me.map((F) => {
                    const pe = cn == null && J === F.id;
                    return /* @__PURE__ */ c.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": pe,
                        className: lx,
                        style: dx(F, pe),
                        onClick: () => {
                          Y(F.id), wn(null);
                        },
                        children: [
                          /* @__PURE__ */ c.jsx("span", { style: fx(F), children: F.initial }),
                          /* @__PURE__ */ c.jsxs("span", { className: ox, children: [
                            /* @__PURE__ */ c.jsx("span", { style: hx(pe), children: F.name }),
                            /* @__PURE__ */ c.jsx("span", { style: n8, children: F.role })
                          ] }),
                          pe && /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 18, color: F.color, flexShrink: 0 }, children: "check" })
                        ]
                      },
                      F.id
                    );
                  }),
                  C === "character" && je.map((F) => {
                    const pe = F.voice ?? hl, $e = cn === F.id;
                    return /* @__PURE__ */ c.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": $e,
                        className: lx,
                        style: dx(pe, $e),
                        onClick: () => {
                          Y(F.voiceId), wn(F.id);
                        },
                        children: [
                          /* @__PURE__ */ c.jsx("span", { style: fx(pe), children: pe.initial }),
                          /* @__PURE__ */ c.jsxs("span", { className: ox, children: [
                            /* @__PURE__ */ c.jsx("span", { style: hx($e), children: F.name }),
                            /* @__PURE__ */ c.jsx("span", { style: a8, children: pe.name })
                          ] }),
                          $e && /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 18, color: pe.color, flexShrink: 0 }, children: "check" })
                        ]
                      },
                      F.id
                    );
                  }),
                  (C === "voice" && Me.length === 0 || C === "character" && je.length === 0) && /* @__PURE__ */ c.jsx("div", { className: g6, children: C === "character" ? R.length === 0 ? "No characters mapped yet." : `No matches for “${T}”` : p.length === 0 ? "No voices yet — add voice assets." : `No matches for “${T}”` })
                ] }),
                /* @__PURE__ */ c.jsx("div", { className: v6 }),
                /* @__PURE__ */ c.jsxs("div", { className: y6, children: [
                  /* @__PURE__ */ c.jsx("span", { className: rx, style: { fontSize: 9.5, marginBottom: 0 }, children: "Emotion" }),
                  /* @__PURE__ */ c.jsx(
                    "div",
                    {
                      className: b6,
                      role: "radiogroup",
                      "aria-label": "Emotion",
                      onKeyDown: (F) => {
                        F.key === "ArrowRight" || F.key === "ArrowDown" ? (F.preventDefault(), vt(1)) : (F.key === "ArrowLeft" || F.key === "ArrowUp") && (F.preventDefault(), vt(-1));
                      },
                      children: b.map((F) => {
                        const pe = X === F.id;
                        return /* @__PURE__ */ c.jsx(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": pe,
                            "data-emotion": F.id,
                            tabIndex: pe ? 0 : -1,
                            className: x6,
                            style: r8(zn, pe),
                            onClick: () => ie(F.id),
                            children: F.label
                          },
                          F.id
                        );
                      })
                    }
                  )
                ] }),
                /* @__PURE__ */ c.jsx("div", { className: S6, children: /* @__PURE__ */ c.jsx("span", { className: w6, children: il(S, Q) }) }),
                /* @__PURE__ */ c.jsxs("div", { className: j6, children: [
                  _ && /* @__PURE__ */ c.jsx(
                    "button",
                    {
                      type: "button",
                      className: E6,
                      "aria-label": "Remove casting",
                      onClick: () => _ && At(_),
                      children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 16 }, "aria-hidden": "true", children: "delete" })
                    }
                  ),
                  /* @__PURE__ */ c.jsxs(
                    "button",
                    {
                      type: "button",
                      style: s8(zn),
                      onClick: dt,
                      children: [
                        /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 17 }, "aria-hidden": "true", children: "check" }),
                        _ ? "Update" : "Cast"
                      ]
                    }
                  )
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: N6, children: [
      /* @__PURE__ */ c.jsxs("div", { className: C6, children: [
        /* @__PURE__ */ c.jsxs("div", { className: T6, children: [
          /* @__PURE__ */ c.jsx("span", { className: rx, style: { marginBottom: 0 }, children: "Assigned segments" }),
          /* @__PURE__ */ c.jsx("span", { className: R6, children: N.length }),
          Dn && /* @__PURE__ */ c.jsx("span", { className: _6, children: Dn })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", className: cx, "aria-label": "Scroll segments left", onClick: () => at(-1), disabled: N.length === 0, children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 18 }, "aria-hidden": "true", children: "chevron_left" }) }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: cx, "aria-label": "Scroll segments right", onClick: () => at(1), disabled: N.length === 0, children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 18 }, "aria-hidden": "true", children: "chevron_right" }) })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { ref: ce, className: M6, children: [
        rt.map((F) => {
          const pe = uc(p, F.voiceId) ?? hl, $e = sn(F), _e = m?.get(F.id), Ke = _e ? $L(_e) : F.status, St = me === F.id || $ === F.id, wt = te === F.id, z = Ke === "ready" ? Y6(y, _e?.utteranceId) : null;
          return /* @__PURE__ */ c.jsx(
            K6,
            {
              job: F,
              voice: pe,
              voiceMissing: $e,
              visualStatus: Ke,
              active: St,
              playing: wt,
              label: xt[F.id] ?? F.id,
              emotionText: QL(b, F.emotion),
              text: il(S, F.segIds),
              previewUrl: z,
              onOpen: Ce,
              onRemove: At,
              onTogglePlay: Xe,
              onHover: W,
              onFocusJob: D,
              onPlaybackEnded: ne
            },
            F.id
          );
        }),
        N.length === 0 && /* @__PURE__ */ c.jsxs("div", { className: H6, children: [
          /* @__PURE__ */ c.jsx("span", { className: F6, children: "0" }),
          /* @__PURE__ */ c.jsx("span", { className: P6, children: "No segments cast yet. Select a phrase above to begin." })
        ] })
      ] })
    ] })
  ] });
}
const K6 = g.memo(function({
  job: a,
  voice: s,
  voiceMissing: i,
  visualStatus: o,
  active: u,
  playing: f,
  label: m,
  emotionText: y,
  text: p,
  previewUrl: b,
  onOpen: v,
  onRemove: S,
  onTogglePlay: w,
  onHover: j,
  onFocusJob: C,
  onPlaybackEnded: M
}) {
  const T = UL[o], O = b != null;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      role: "button",
      tabIndex: 0,
      "aria-label": `${s.name} ${m} — ${y} — ${i ? "voice removed — recast" : T.label}`,
      className: A6,
      "data-broken": i ? "true" : "false",
      style: i ? l8(u) : i8(s, u),
      onClick: () => v(a),
      onKeyDown: (R) => {
        (R.key === "Enter" || R.key === " ") && (R.preventDefault(), v(a));
      },
      onMouseEnter: () => j(a.id),
      onMouseLeave: () => j(null),
      onFocus: () => C(a.id),
      children: [
        /* @__PURE__ */ c.jsxs("div", { className: k6, children: [
          /* @__PURE__ */ c.jsxs("div", { className: D6, children: [
            /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 17, color: s.color }, children: s.icon }),
            /* @__PURE__ */ c.jsx("span", { className: z6, children: s.name })
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: O6, children: m })
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: L6, children: p }),
        /* @__PURE__ */ c.jsxs("div", { className: $6, children: [
          /* @__PURE__ */ c.jsx("span", { style: c8(s), children: y }),
          /* @__PURE__ */ c.jsxs("span", { className: U6, children: [
            /* @__PURE__ */ c.jsx("span", { style: u8(T) }),
            /* @__PURE__ */ c.jsx("span", { style: d8(T, o), children: T.label })
          ] })
        ] }),
        i && /* @__PURE__ */ c.jsxs("span", { style: o8, role: "status", children: [
          /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 14 }, "aria-hidden": "true", children: "error" }),
          "voice removed — recast"
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: B6, children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "button",
              className: I6,
              "aria-label": f ? "Pause preview" : "Preview audio",
              disabled: !O && !f,
              onClick: (R) => {
                R.stopPropagation(), (O || f) && w(a.id);
              },
              children: [
                /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 16 }, "aria-hidden": "true", children: f ? "pause_circle" : "play_circle" }),
                f ? "Playing" : "Preview"
              ]
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: V6,
              "aria-label": `Remove ${m}`,
              onClick: (R) => {
                R.stopPropagation(), S(a.id);
              },
              children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 16 }, "aria-hidden": "true", children: "close" })
            }
          )
        ] }),
        f && b && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            "audio",
            {
              src: b,
              controls: !0,
              autoPlay: !0,
              preload: "auto",
              style: Q6,
              onEnded: () => M((R) => R === a.id ? null : R),
              children: /* @__PURE__ */ c.jsx("track", { kind: "captions" })
            }
          ),
          /* @__PURE__ */ c.jsx("div", { className: q6, children: /* @__PURE__ */ c.jsx("div", { style: f8(s) }) })
        ] })
      ]
    }
  );
}), X6 = { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }, Q6 = { width: "100%", height: 32, marginTop: 8, display: "block" }, Z6 = {
  width: "100%",
  minHeight: 220,
  padding: 14,
  background: "var(--surface-floor, #000)",
  border: "1px solid rgba(70,72,74,0.3)",
  borderRadius: 12,
  color: "var(--on-surface)",
  fontFamily: "var(--font-mono)",
  fontSize: 14,
  lineHeight: 1.7,
  resize: "vertical",
  outline: "none"
};
function Xf(t, a, s) {
  if (t == null) return null;
  const i = a.get(t);
  return i ? `job:${i.id}` : s.includes(t) ? "sel" : null;
}
function ux(t, a) {
  return {
    borderTopLeftRadius: t ? 4 : 0,
    borderBottomLeftRadius: t ? 4 : 0,
    borderTopRightRadius: a ? 4 : 0,
    borderBottomRightRadius: a ? 4 : 0
  };
}
function J6(t, a, s, i, o, u) {
  const f = { padding: "2px 0", cursor: "pointer", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }, m = "186,158,255";
  return t ? { ...f, ...ux(o, u), background: `rgba(${m},0.16)`, boxShadow: `inset 0 -2px 0 rgba(${m},0.7)`, color: "var(--on-surface)" } : a ? { ...f, ...ux(o, u), background: `rgba(${a.rgb},${s ? 0.2 : 0.11})`, boxShadow: `inset 0 -2px 0 ${a.color}`, color: "var(--on-surface)" } : { ...f, color: i === "dialogue" ? "var(--on-surface)" : "var(--on-surface-variant)" };
}
function W6(t) {
  return { color: t.color, background: `rgba(${t.rgb},0.18)`, boxShadow: `inset 0 0 0 1px rgba(${t.rgb},0.45)` };
}
function e8(t, a) {
  return t ? [...t.values()].filter((s) => s.isActive).map((s) => ({
    id: s.mappingId,
    name: s.characterName,
    voiceId: s.speakerVoiceAssetId,
    voice: a.find((i) => i.id === s.speakerVoiceAssetId) ?? null
  })) : [];
}
function dx(t, a) {
  return a ? {
    border: `1px solid rgba(${t.rgb},0.5)`,
    background: `rgba(${t.rgb},0.12)`
  } : {};
}
function fx(t) {
  return {
    width: 28,
    height: 28,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontFamily: "var(--font-mono)",
    fontSize: 12,
    fontWeight: 700,
    color: t.color,
    background: `rgba(${t.rgb},0.16)`,
    boxShadow: `inset 0 0 0 1px rgba(${t.rgb},0.4)`
  };
}
function hx(t) {
  return {
    fontSize: 12,
    fontWeight: 600,
    color: t ? "var(--on-surface, #e3e3e3)" : "var(--on-surface-variant, #c4c7c5)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  };
}
const t8 = { position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 15, color: "var(--on-surface-muted)", pointerEvents: "none" }, n8 = { fontFamily: "var(--font-mono)", fontSize: 8.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--on-surface-muted)" }, a8 = { fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.02em", color: "var(--on-surface-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };
function r8(t, a) {
  return {
    border: `1px solid ${a ? `rgba(${t.rgb},0.45)` : "rgba(120,124,128,0.35)"}`,
    background: a ? `rgba(${t.rgb},0.14)` : "var(--surface-raised, rgba(255,255,255,0.05))",
    color: a ? t.color : "var(--on-surface-variant, #c4c7c5)"
  };
}
function s8(t) {
  return {
    flex: 1,
    height: 38,
    borderRadius: 9,
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-ui)",
    fontSize: 13,
    fontWeight: 600,
    color: t.onColor,
    background: t.color,
    boxShadow: `0 0 18px rgba(${t.rgb},0.45)`,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    transition: "filter .15s"
  };
}
function i8(t, a) {
  return {
    background: a ? "var(--surface-high, #1d2023)" : "var(--surface-low, #111416)",
    transform: a ? "translateY(-2px)" : "none",
    boxShadow: a ? `inset 3px 0 0 ${t.color}, 0 0 0 1px rgba(${t.rgb},0.4), 0 12px 28px rgba(0,0,0,0.5)` : `inset 3px 0 0 ${t.color}`
  };
}
function l8(t) {
  const a = "var(--error, #ff6e84)";
  return {
    background: t ? "var(--surface-high, #1d2023)" : "var(--surface-low, #111416)",
    transform: t ? "translateY(-2px)" : "none",
    boxShadow: t ? `inset 3px 0 0 ${a}, 0 0 0 1px rgba(255,110,132,0.45), 0 12px 28px rgba(0,0,0,0.5)` : `inset 3px 0 0 ${a}, 0 0 0 1px rgba(255,110,132,0.32)`
  };
}
const o8 = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginTop: 6,
  fontFamily: "var(--font-ui)",
  fontSize: 10.5,
  fontWeight: 500,
  color: "var(--error, #ff6e84)"
};
function c8(t) {
  return {
    fontFamily: "var(--font-mono)",
    fontSize: 9.5,
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    padding: "3px 8px",
    borderRadius: 6,
    color: t.color,
    background: `rgba(${t.rgb},0.12)`,
    border: `1px solid rgba(${t.rgb},0.22)`
  };
}
function u8(t) {
  return {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: t.color,
    boxShadow: `0 0 8px ${t.glow}`,
    animation: t.pulse ? `${JL} 1.5s ease-in-out infinite` : "none",
    flexShrink: 0
  };
}
function d8(t, a) {
  return { fontFamily: "var(--font-ui)", fontSize: 10.5, fontWeight: 500, color: a === "queued" ? "var(--on-surface-variant)" : t.color };
}
function f8(t) {
  return { position: "absolute", top: 0, bottom: 0, width: "30%", background: `linear-gradient(90deg, transparent, ${t.color}, transparent)`, animation: `${ZL} 1.1s linear infinite` };
}
var h8 = "xq3iim0", m8 = "xq3iim1", p8 = "xq3iim2", g8 = "xq3iim3", v8 = "xq3iim4", y8 = "xq3iim5", b8 = "xq3iim6", x8 = "xq3iim7", S8 = "xq3iim8", w8 = "xq3iim9", j8 = "xq3iima", E8 = "xq3iimb", N8 = "xq3iimc", C8 = "xq3iimd", T8 = "xq3iime", R8 = "xq3iimf", _8 = "xq3iimg", M8 = "xq3iimh", A8 = "xq3iimi", k8 = "xq3iimj", D8 = "xq3iimk", mx = "xq3iiml";
function z8({
  deploymentId: t,
  initialVoiceAssetId: a,
  onChange: s
}) {
  const [i, o] = g.useState([]), [u, f] = g.useState(a), [m, y] = g.useState(!0), [p, b] = g.useState(!1), [v, S] = g.useState(null), [w, j] = g.useState(!1), C = g.useRef(null), M = g.useRef(null);
  g.useEffect(() => {
    let N = !1;
    return y(!0), ei(t).then(({ voiceAssets: P }) => {
      N || o(P);
    }).catch((P) => {
      N || S(P instanceof Error ? P.message : "Failed to load voices");
    }).finally(() => {
      N || y(!1);
    }), () => {
      N = !0;
    };
  }, [t]), g.useEffect(() => {
    if (!w) return;
    const N = (Q) => {
      C.current && (Q.target instanceof Node && C.current.contains(Q.target) || j(!1));
    }, P = (Q) => {
      Q.key === "Escape" && (j(!1), M.current?.focus());
    };
    return document.addEventListener("mousedown", N), document.addEventListener("keydown", P), () => {
      document.removeEventListener("mousedown", N), document.removeEventListener("keydown", P);
    };
  }, [w]);
  const T = g.useCallback(
    async (N) => {
      b(!0), S(null);
      const P = u, Q = N === u ? null : N;
      f(Q), j(!1);
      try {
        await TT(t, Q), s?.(Q);
      } catch (ee) {
        f(P), S(ee instanceof Error ? ee.message : "Failed to update default voice");
      } finally {
        b(!1);
      }
    },
    [t, s, u]
  ), O = g.useMemo(
    () => i.find((N) => N.voiceAssetId === u) ?? null,
    [i, u]
  ), R = g.useMemo(() => {
    const N = [], P = [];
    for (const Q of i)
      Q.kind === "speaker" || Q.kind === "mixed" ? N.push(Q) : P.push(Q);
    return { uploaded: N, other: P };
  }, [i]);
  return m ? /* @__PURE__ */ c.jsx("span", { className: mx, children: "Loading voices…" }) : i.length === 0 ? /* @__PURE__ */ c.jsx("span", { className: mx, children: "No voices yet. Upload a reference in Mappings to enable Quick mode." }) : /* @__PURE__ */ c.jsxs("div", { ref: C, className: h8, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        ref: M,
        type: "button",
        className: `${m8} ${w ? p8 : ""}`,
        "aria-haspopup": "listbox",
        "aria-expanded": w,
        disabled: p,
        onClick: () => j((N) => !N),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: g8, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", children: "graphic_eq" }) }),
          /* @__PURE__ */ c.jsxs("span", { className: v8, children: [
            /* @__PURE__ */ c.jsx("span", { className: y8, children: O ? O.displayName : "Pick a voice" }),
            /* @__PURE__ */ c.jsx("span", { className: b8, children: O ? Tw(O) : `${i.length} voice${i.length === 1 ? "" : "s"} in library` })
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: x8, "aria-hidden": "true", children: O8.map((N, P) => /* @__PURE__ */ c.jsx("i", { style: { height: `${N * 100}%` } }, P)) }),
          /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${S8}`, "aria-hidden": "true", children: w ? "expand_less" : "expand_more" })
        ]
      }
    ),
    w && /* @__PURE__ */ c.jsxs(
      "div",
      {
        role: "listbox",
        "aria-label": "Quick mode voice",
        className: w8,
        children: [
          /* @__PURE__ */ c.jsx("div", { className: j8, children: /* @__PURE__ */ c.jsx("span", { className: E8, children: "Select voice" }) }),
          v && /* @__PURE__ */ c.jsx("div", { className: N8, role: "alert", children: v }),
          R.uploaded.length > 0 && /* @__PURE__ */ c.jsx(px, { label: "Uploaded", children: R.uploaded.map((N) => /* @__PURE__ */ c.jsx(
            gx,
            {
              voice: N,
              selected: u === N.voiceAssetId,
              onSelect: () => void T(N.voiceAssetId)
            },
            N.voiceAssetId
          )) }),
          R.other.length > 0 && /* @__PURE__ */ c.jsx(px, { label: "Other", children: R.other.map((N) => /* @__PURE__ */ c.jsx(
            gx,
            {
              voice: N,
              selected: u === N.voiceAssetId,
              onSelect: () => void T(N.voiceAssetId)
            },
            N.voiceAssetId
          )) })
        ]
      }
    )
  ] });
}
function px({ label: t, children: a }) {
  return /* @__PURE__ */ c.jsxs("div", { className: C8, children: [
    /* @__PURE__ */ c.jsx("div", { className: T8, children: t }),
    a
  ] });
}
function gx({ voice: t, selected: a, onSelect: s }) {
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: `${R8} ${a ? _8 : ""}`,
      onClick: s,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: M8, "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx("span", { className: A8, children: t.displayName }),
        /* @__PURE__ */ c.jsx("span", { className: k8, children: Tw(t) }),
        a && /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${D8}`, "aria-hidden": "true", children: "check" })
      ]
    }
  );
}
const O8 = [0.35, 0.7, 0.5, 0.85, 0.45, 0.6, 0.32, 0.78, 0.4, 0.55, 0.7, 0.36];
function Tw(t) {
  const a = [];
  return t.durationMs != null && a.push(L8(t.durationMs)), t.sampleRate != null && a.push(`${(t.sampleRate / 1e3).toFixed(1)} kHz`), t.kind && t.kind !== "speaker" && a.push(t.kind), a.length > 0 ? a.join(" · ") : "—";
}
function L8(t) {
  const a = t / 1e3;
  if (a < 60) return `${a.toFixed(1)}s`;
  const s = Math.floor(a / 60), i = Math.round(a - s * 60);
  return `${s}:${i.toString().padStart(2, "0")}`;
}
const vx = [
  // audit-allow: hex — neon decorative palette per design lang
  "var(--accent, #ba9eff)",
  // audit-allow: hex — neon decorative palette per design lang
  "var(--secondary, #9093ff)",
  // audit-allow: hex — neon decorative palette per design lang
  "var(--tertiary, #ff8439)",
  // audit-allow: hex — neon decorative palette per design lang
  "var(--success, #80e0a8)",
  // audit-allow: hex — neon decorative palette per design lang
  "var(--warning, #f0c265)",
  // audit-allow: hex — neon decorative palette per design lang
  "var(--info, #7fdbff)"
];
function $8(t) {
  const a = si(), s = g.useRef(null), { tokens: i, attributions: o, unresolved: u, predictedFilenames: f, characterColor: m } = g.useMemo(
    () => B8(t.value, t.outputFormat, t.mappings),
    [t.value, t.outputFormat, t.mappings]
  ), y = (b) => {
    const v = s.current;
    v && (v.scrollTop = b.currentTarget.scrollTop, v.scrollLeft = b.currentTarget.scrollLeft);
  }, p = t.quickMode === !0;
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { className: p ? g_ : h_, children: [
      !p && /* @__PURE__ */ c.jsx("div", { ref: s, className: m_, "aria-hidden": "true", children: i.map((b, v) => U8(b, v, m)) }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          className: p ? v_ : p_,
          value: t.value,
          onChange: (b) => t.onChange(b.currentTarget.value),
          onScroll: p ? void 0 : y,
          placeholder: p ? "Type or paste plain text. The selected voice will read every word." : `[Bob] Hey there
[Alice] Hello
...`,
          "aria-label": "Dialogue script",
          spellCheck: !1
        }
      )
    ] }),
    u.length > 0 && /* @__PURE__ */ c.jsxs(Fn, { severity: "error", children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Unresolved characters:" }),
      " ",
      u.map((b) => /* @__PURE__ */ c.jsxs(
        Ze,
        {
          variant: "secondary",
          size: "sm",
          onClick: () => a(
            `/${t.deploymentId}/mappings/new?character=${encodeURIComponent(b)}`
          ),
          children: [
            "Create mapping for ",
            b
          ]
        },
        b
      ))
    ] }),
    o.length > 0 && /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx("span", { className: xr, children: "Parsed lines" }),
      /* @__PURE__ */ c.jsx("ul", { className: b0, children: o.map((b) => /* @__PURE__ */ c.jsxs("li", { children: [
        "#",
        b.lineNumber.toString().padStart(3, "0"),
        " [",
        b.character,
        "] ",
        b.text,
        !b.hasMapping && b.character !== "Narrator" && " — unresolved"
      ] }, b.lineNumber)) })
    ] }),
    f.length > 0 && /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx("span", { className: xr, children: "Predicted filenames" }),
      /* @__PURE__ */ c.jsx("ul", { className: b0, children: f.map((b) => /* @__PURE__ */ c.jsx("li", { children: b }, b)) })
    ] })
  ] });
}
function U8(t, a, s) {
  if (t.kind === "blank")
    return /* @__PURE__ */ c.jsxs("span", { children: [
      t.raw,
      `
`
    ] }, a);
  if (t.kind === "narrator")
    return /* @__PURE__ */ c.jsxs("span", { children: [
      /* @__PURE__ */ c.jsx("span", { className: y0, children: t.raw }),
      `
`
    ] }, a);
  const i = s.get(t.character?.toLowerCase() ?? "") ?? "currentColor", o = t.hasMapping ? v0 : `${v0} ${y_}`;
  return /* @__PURE__ */ c.jsxs("span", { children: [
    /* @__PURE__ */ c.jsxs("span", { className: o, style: { color: i }, children: [
      "[",
      t.character,
      t.override && /* @__PURE__ */ c.jsxs("span", { className: b_, children: [
        "|",
        t.override
      ] }),
      "]"
    ] }),
    /* @__PURE__ */ c.jsxs("span", { className: y0, children: [
      " ",
      t.text ?? ""
    ] }),
    `
`
  ] }, a);
}
function B8(t, a, s) {
  const i = /^\[(?<body>[^\]]*)\](?<rest>.*)$/, o = [], u = [], f = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Map(), y = [], p = /* @__PURE__ */ new Map();
  let b = 0;
  const v = t.split(/\r?\n/);
  let S = 0;
  return v.forEach((w, j) => {
    const C = w.trim();
    if (!C) {
      o.push({ kind: "blank", raw: w });
      return;
    }
    const M = j + 1, T = C.match(i);
    let O = "Narrator", R = C, N, P = !1;
    if (T?.groups) {
      P = !0;
      const I = (T.groups.body ?? "").trim(), _ = (T.groups.rest ?? "").trim();
      O = ((I.split("|")[0] ?? "").split(":")[0] ?? "").trim() || "Narrator", N = (I.includes("|") ? I.slice(I.indexOf("|") + 1) : "").trim() || void 0, R = _;
    }
    S += 1;
    const Q = O.toLowerCase(), ee = (m.get(Q) ?? 0) + 1;
    m.set(Q, ee);
    const A = O === "Narrator" || s.has(Q);
    if (A || f.add(O), O !== "Narrator" && !p.has(Q) && (p.set(Q, vx[b % vx.length] ?? "currentColor"), b += 1), P) {
      const I = { kind: "character", raw: w, character: O, text: R, hasMapping: A };
      N !== void 0 && (I.override = N), o.push(I);
    } else
      o.push({ kind: "narrator", raw: w });
    u.push({ lineNumber: M, character: O, text: R, hasMapping: A }), y.push(
      `${S.toString().padStart(3, "0")}_${I8(O)}_${ee.toString().padStart(3, "0")}.${a}`
    );
  }), {
    tokens: o,
    attributions: u,
    unresolved: Array.from(f),
    predictedFilenames: y,
    characterColor: p
  };
}
function I8(t) {
  const a = t.replace(/[^A-Za-z0-9._-]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
  return a.length === 0 ? "Narrator" : a.slice(0, 48);
}
const yx = [
  "happy",
  "angry",
  "sad",
  "afraid",
  "disgusted",
  "melancholic",
  "surprised",
  "calm"
], Rw = 1e-3;
function V8(t) {
  return t.replace(/[\[\]|\r\n]/g, "").trim();
}
function q8() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? `row_${crypto.randomUUID()}` : `row_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function H8(t) {
  return t.replace(/[\r\n]/g, " ").trim();
}
function _w(t) {
  return Number.isNaN(t) ? 1 : t < 0 ? 0 : t > 1 ? 1 : t;
}
function Mw(t) {
  const a = Math.round(t * 1e3) / 1e3;
  return Number.isInteger(a) ? a.toFixed(1) : String(a);
}
function F8(t) {
  const a = [];
  for (let s = 0; s < yx.length; s += 1) {
    const i = t[s];
    typeof i == "number" && (Math.abs(i) < Rw || a.push(`${yx[s]}=${Mw(_w(i))}`));
  }
  return a.length === 0 ? null : a.join(",");
}
function P8(t, a) {
  const s = V8(t.character) || "Narrator", i = H8(t.text);
  if (!i) return null;
  const o = [];
  if (t.presetId) {
    const m = a.get(t.presetId);
    if (m) {
      const y = F8(m.vector);
      y && o.push(`emotion_vector:${y}`);
    }
  }
  const u = _w(t.alpha);
  return Math.abs(u - 1) >= Rw && o.push(`emotion_alpha:${Mw(u)}`), `${o.length > 0 ? `[${s}|${o.join("|")}]` : `[${s}]`} ${i}`;
}
function Aw(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of a) s.set(o.presetId, o);
  const i = [];
  for (const o of t) {
    const u = P8(o, s);
    u && i.push(u);
  }
  return i.join(`
`);
}
function Zr() {
  return {
    id: q8(),
    character: "",
    presetId: null,
    alpha: 1,
    text: ""
  };
}
var Y8 = "_1827s3t2", G8 = "_1827s3t3", K8 = "_1827s3t4", X8 = "_1827s3t5", Q8 = "_1827s3t6", Z8 = "_1827s3t7", J8 = "_1827s3t8", W8 = "_1827s3t9", e$ = "_1827s3ta", t$ = "_1827s3tb", n$ = "_1827s3td _1827s3tc", a$ = "_1827s3te _1827s3tc", r$ = "_1827s3tf", s$ = "_1827s3tg", i$ = "_1827s3th", l$ = "_1827s3ti _1827s3tc", o$ = "_1827s3tj", c$ = "_1827s3tk", u$ = "_1827s3tl", d$ = "_1827s3tm", f$ = "_1827s3tn", h$ = "_1827s3to", m$ = "_1827s3tp", p$ = "_1827s3tq", g$ = "_1827s3tr", v$ = "_1827s3ts", y$ = "_1827s3tt", b$ = "_1827s3tu";
function x$({
  rows: t,
  onRowsChange: a,
  presets: s,
  mappingsByLower: i
}) {
  const o = g.useId(), u = g.useId(), f = g.useId(), m = g.useRef(null), y = g.useRef(/* @__PURE__ */ new Map()), p = g.useRef(/* @__PURE__ */ new Map()), b = g.useRef(/* @__PURE__ */ new Map()), [v, S] = g.useState(null), [w, j] = g.useState(!1), C = g.useRef(null), M = g.useRef(null), [T, O] = g.useState(null), [R, N] = g.useState(null), [P, Q] = g.useState("");
  g.useEffect(() => {
    v && (v.kind === "addBtn" ? m.current?.focus() : v.kind === "text" && v.rowId ? y.current.get(v.rowId)?.focus() : v.kind === "remove" && v.rowId ? p.current.get(v.rowId)?.focus() : v.kind === "character" && v.rowId ? b.current.get(v.rowId)?.focus() : v.kind === "unmappedFirstItem" && M.current?.querySelector("button")?.focus(), S(null));
  }, [v]);
  const ee = t.filter((U) => U.text.trim().length > 0).length, A = g.useMemo(() => {
    const U = /* @__PURE__ */ new Map();
    for (const ae of t) {
      const ce = ae.character.trim(), ye = ce.toLowerCase();
      !ye || ye === "narrator" || i.has(ye) || U.has(ye) || U.set(ye, ce);
    }
    return Array.from(U.values()).sort((ae, ce) => ae.localeCompare(ce));
  }, [t, i]), I = A.length, _ = g.useRef(I), [B, J] = g.useState(0);
  g.useEffect(() => {
    I > _.current && J((U) => U + 1), _.current = I;
  }, [I]), g.useEffect(() => {
    if (!w) return;
    S({ kind: "unmappedFirstItem" });
    const U = (ce) => {
      if (!M.current || !C.current) return;
      const ye = ce.target;
      M.current.contains(ye) || C.current.contains(ye) || j(!1);
    }, ae = (ce) => {
      ce.key === "Escape" && (j(!1), C.current?.focus());
    };
    return document.addEventListener("mousedown", U), document.addEventListener("keydown", ae), () => {
      document.removeEventListener("mousedown", U), document.removeEventListener("keydown", ae);
    };
  }, [w]);
  const Y = g.useMemo(() => {
    const U = /* @__PURE__ */ new Set();
    return i.forEach((ae) => U.add(ae.characterName)), Array.from(U).sort((ae, ce) => ae.localeCompare(ce));
  }, [i]), X = g.useCallback(
    (U, ae) => {
      a(t.map((ce) => ce.id === U ? { ...ce, ...ae } : ce));
    },
    [t, a]
  ), ie = g.useRef(t);
  g.useEffect(() => {
    ie.current = t;
  }, [t]);
  const k = g.useCallback(
    (U) => {
      const ae = t.findIndex((We) => We.id === U);
      if (ae < 0) return;
      const ce = t[ae];
      if (!ce) return;
      const ye = ae > 0 ? t[ae - 1]?.id ?? null : null, Re = t.filter((We) => We.id !== U);
      a(Re);
      const ot = ce.character.trim() || `Line ${ae + 1}`;
      mn(`Removed ${ot}`, {
        action: {
          label: "Undo",
          onClick: () => {
            const We = ie.current;
            if (We.some((qt) => qt.id === ce.id)) return;
            const Be = [...We], Pe = ye ? We.findIndex((qt) => qt.id === ye) : -1, sn = Pe >= 0 ? Pe + 1 : 0;
            Be.splice(sn, 0, ce), a(Be);
          }
        },
        duration: 5e3
      });
      const Ne = `Removed line ${ae + 1}, now ${Re.length} ${Re.length === 1 ? "line" : "lines"}`;
      if (Q((We) => We === Ne ? `${Ne}​` : Ne), Re.length === 0)
        S({ kind: "addBtn" });
      else {
        const We = ae < Re.length ? ae : Re.length - 1, Be = Re[We];
        S(Be ? { kind: "remove", rowId: Be.id } : { kind: "addBtn" });
      }
    },
    [t, a]
  ), q = g.useCallback(
    (U) => {
      const ae = Zr();
      let ce;
      if (U === null)
        ce = [...t, ae];
      else {
        const ye = t.findIndex((Re) => Re.id === U);
        ce = ye < 0 ? [...t, ae] : [...t.slice(0, ye + 1), ae, ...t.slice(ye + 1)];
      }
      a(ce), S({ kind: "text", rowId: ae.id });
    },
    [t, a]
  ), $ = g.useCallback(
    (U, ae) => {
      const ce = t.findIndex((Pe) => Pe.id === U);
      if (ce < 0) return;
      const ye = ce + ae;
      if (ye < 0 || ye >= t.length) return;
      const Re = [...t], ot = Re[ce], Ne = Re[ye];
      if (!ot || !Ne) return;
      Re[ce] = Ne, Re[ye] = ot, a(Re);
      const Be = `Moved ${ot.character.trim() || `Line ${ce + 1}`} to position ${ye + 1} of ${Re.length}`;
      Q((Pe) => Pe === Be ? `${Be}​` : Be);
    },
    [t, a]
  ), W = g.useCallback(
    (U, ae) => {
      U.key === "Enter" && !U.shiftKey ? (U.preventDefault(), q(ae)) : U.altKey && U.key === "ArrowUp" ? (U.preventDefault(), $(ae, -1)) : U.altKey && U.key === "ArrowDown" && (U.preventDefault(), $(ae, 1));
    },
    [q, $]
  ), me = g.useCallback((U, ae) => {
    O(ae), U.dataTransfer.effectAllowed = "move", U.dataTransfer.setData("text/plain", ae);
  }, []), D = g.useCallback((U, ae) => {
    T && (U.preventDefault(), U.dataTransfer.dropEffect = "move", R !== ae && N(ae));
  }, [T, R]), te = g.useCallback(
    (U, ae) => {
      U.preventDefault();
      const ce = T ?? U.dataTransfer.getData("text/plain");
      if (O(null), N(null), !ce || ce === ae) return;
      const ye = t.findIndex((Pe) => Pe.id === ce), Re = t.findIndex((Pe) => Pe.id === ae);
      if (ye < 0 || Re < 0) return;
      const ot = [...t], [Ne] = ot.splice(ye, 1);
      if (!Ne) return;
      ot.splice(Re, 0, Ne), a(ot);
      const Be = `Moved ${Ne.character.trim() || `Line ${ye + 1}`} to position ${Re + 1} of ${ot.length}`;
      Q((Pe) => Pe === Be ? `${Be}​` : Be);
    },
    [t, a, T]
  ), ne = g.useCallback(() => {
    O(null), N(null);
  }, []), G = g.useCallback(
    (U) => {
      const ae = t.find((ce) => ce.character.trim().toLowerCase() === U.toLowerCase());
      ae && S({ kind: "character", rowId: ae.id }), j(!1);
    },
    [t]
  );
  return /* @__PURE__ */ c.jsxs("section", { className: Y8, "aria-labelledby": u, children: [
    /* @__PURE__ */ c.jsxs("header", { className: G8, children: [
      /* @__PURE__ */ c.jsxs("span", { className: K8, id: u, children: [
        "02 / Per-character lines",
        t.length > 1 && /* @__PURE__ */ c.jsx("span", { className: y$, children: "· Alt+↑↓ to reorder" })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: X8, "aria-live": "polite", children: [
        /* @__PURE__ */ c.jsx("span", { className: Q8, children: ee.toString().padStart(2, "0") }),
        " lines",
        I > 0 && /* @__PURE__ */ c.jsxs("span", { className: c$, children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              ref: C,
              type: "button",
              className: b$,
              "aria-haspopup": "dialog",
              "aria-expanded": w,
              "aria-controls": f,
              title: "Click to see unmapped characters",
              onClick: () => j((U) => !U),
              children: [
                "⚠ ",
                I,
                " unmapped"
              ]
            },
            B
          ),
          w && /* @__PURE__ */ c.jsxs(
            "div",
            {
              ref: M,
              id: f,
              role: "dialog",
              "aria-label": "Unmapped characters",
              className: u$,
              children: [
                /* @__PURE__ */ c.jsx("p", { className: d$, children: "These characters have no voice mapping. Click a name to jump to its row." }),
                /* @__PURE__ */ c.jsx("ul", { className: f$, children: A.map((U) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: h$,
                    onClick: () => G(U),
                    children: U
                  }
                ) }, U)) })
              ]
            }
          )
        ] })
      ] })
    ] }),
    t.length === 0 ? /* @__PURE__ */ c.jsx("p", { className: g$, children: "No lines yet — add a character line to start. Each row produces one utterance." }) : /* @__PURE__ */ c.jsx("ul", { className: Z8, children: t.map((U, ae) => {
      const ce = U.character.trim() || `line ${ae + 1}`, ye = i.has(U.character.trim().toLowerCase()), Re = T === U.id, ot = R === U.id && T !== U.id;
      return /* @__PURE__ */ c.jsxs(
        "li",
        {
          className: J8,
          "data-mapped": ye || void 0,
          "data-dragging": Re || void 0,
          "data-drag-over": ot || void 0,
          onDragOver: (Ne) => D(Ne, U.id),
          onDrop: (Ne) => te(Ne, U.id),
          onDragEnd: ne,
          children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: W8,
                draggable: !0,
                "aria-label": `Drag to reorder ${ce}. Use Alt+ArrowUp / Alt+ArrowDown for keyboard reorder.`,
                title: "Drag to reorder · Alt+↑ / Alt+↓",
                onDragStart: (Ne) => me(Ne, U.id),
                onKeyDown: (Ne) => {
                  Ne.altKey && Ne.key === "ArrowUp" ? (Ne.preventDefault(), $(U.id, -1)) : Ne.altKey && Ne.key === "ArrowDown" && (Ne.preventDefault(), $(U.id, 1));
                },
                children: "⋮⋮"
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: t$, "aria-hidden": "true", children: (ae + 1).toString().padStart(2, "0") }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                ref: (Ne) => {
                  Ne ? b.current.set(U.id, Ne) : b.current.delete(U.id);
                },
                type: "text",
                value: U.character,
                onChange: (Ne) => X(U.id, { character: Ne.target.value }),
                placeholder: "Character",
                className: n$,
                "aria-label": `Character name for ${ce}`,
                list: Y.length > 0 ? o : void 0,
                autoComplete: "off",
                spellCheck: !1
              }
            ),
            /* @__PURE__ */ c.jsxs(
              "select",
              {
                value: U.presetId ?? "",
                onChange: (Ne) => X(U.id, { presetId: Ne.target.value === "" ? null : Ne.target.value }),
                className: a$,
                "aria-label": `Emotion preset for ${ce}`,
                children: [
                  /* @__PURE__ */ c.jsx("option", { value: "", children: "No emotion" }),
                  s.map((Ne) => /* @__PURE__ */ c.jsx("option", { value: Ne.presetId, children: Ne.presetName }, Ne.presetId))
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("span", { className: r$, children: [
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 1,
                  step: 0.05,
                  value: U.alpha,
                  onChange: (Ne) => X(U.id, { alpha: Number.parseFloat(Ne.target.value) }),
                  className: s$,
                  "aria-label": `Emotion intensity for ${ce}`,
                  "aria-valuetext": `${Math.round(U.alpha * 100)} percent`
                }
              ),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: i$,
                  "aria-hidden": "true",
                  "data-hot": U.alpha >= 0.85 || void 0,
                  children: (Math.round(U.alpha * 100) / 100).toFixed(2)
                }
              )
            ] }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                ref: (Ne) => {
                  Ne ? y.current.set(U.id, Ne) : y.current.delete(U.id);
                },
                type: "text",
                value: U.text,
                onChange: (Ne) => X(U.id, { text: Ne.target.value }),
                onKeyDown: (Ne) => W(Ne, U.id),
                placeholder: "Line text…",
                className: l$,
                "aria-label": `Line text for ${ce}`
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                ref: (Ne) => {
                  Ne ? p.current.set(U.id, Ne) : p.current.delete(U.id);
                },
                type: "button",
                className: o$,
                "aria-label": `Remove ${ce}`,
                title: "Remove this line",
                onClick: () => k(U.id),
                children: "✕"
              }
            ),
            ae < t.length - 1 && /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: e$,
                "aria-label": `Insert line after ${ce}`,
                title: "Insert line below",
                onClick: () => q(U.id),
                tabIndex: -1,
                children: /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "＋" })
              }
            )
          ]
        },
        U.id
      );
    }) }),
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        ref: m,
        type: "button",
        className: m$,
        onClick: () => q(null),
        "aria-label": "Add character line",
        children: [
          /* @__PURE__ */ c.jsx("span", { className: p$, "aria-hidden": "true", children: "＋" }),
          "Add line"
        ]
      }
    ),
    Y.length > 0 && /* @__PURE__ */ c.jsx("datalist", { id: o, children: Y.map((U) => /* @__PURE__ */ c.jsx("option", { value: U }, U)) }),
    /* @__PURE__ */ c.jsx("div", { className: v$, role: "status", "aria-live": "polite", "aria-atomic": "true", children: P })
  ] });
}
var S$ = "fmg0gf0", w$ = "fmg0gf1", bx = { idle: "fmg0gf3 fmg0gf2", active: "fmg0gf4 fmg0gf2" };
const Gs = [
  { id: "quick", label: "Quick", glyph: "01", description: "Single voice · plain prose" },
  { id: "rows", label: "Per-character", glyph: "02", description: "One row per line · multi-voice" },
  { id: "story", label: "Story", glyph: "03", description: "Free-form text with @character and /emotion commands" },
  { id: "storyboard", label: "Storyboard", glyph: "04", description: "Click words to cast voice + emotion in bulk · shift-click to extend a range" }
], j$ = Gs;
function E$({
  value: t,
  onChange: a,
  storyDisabled: s = !1
}) {
  const i = g.useRef([]), o = g.useCallback(
    (f, m) => {
      const y = Gs.length;
      let p = f;
      for (let v = 1; v <= y; v += 1) {
        const S = (f + m * v + y) % y, w = Gs[S];
        if (!w) continue;
        if (!(w.id === "story" && s)) {
          p = S;
          break;
        }
      }
      const b = Gs[p];
      b && (a(b.id), i.current[p]?.focus());
    },
    [a, s]
  ), u = g.useCallback(
    (f, m) => {
      f.key === "ArrowRight" || f.key === "ArrowDown" ? (f.preventDefault(), o(m, 1)) : f.key === "ArrowLeft" || f.key === "ArrowUp" ? (f.preventDefault(), o(m, -1)) : f.key === "Home" ? (f.preventDefault(), o(-1, 1)) : f.key === "End" && (f.preventDefault(), o(Gs.length, -1));
    },
    [o]
  );
  return /* @__PURE__ */ c.jsx("div", { className: S$, role: "radiogroup", "aria-label": "Editor mode", children: Gs.map((f, m) => {
    const y = f.id === t, p = f.id === "story" && s, b = p ? `${f.label} (coming soon)` : f.label;
    return /* @__PURE__ */ c.jsxs(
      "button",
      {
        ref: (v) => {
          i.current[m] = v;
        },
        type: "button",
        role: "radio",
        "aria-checked": y,
        "aria-disabled": p || void 0,
        tabIndex: y ? 0 : -1,
        title: p ? `${f.description} — coming soon` : f.description,
        className: y ? bx.active : bx.idle,
        onClick: () => {
          p || a(f.id);
        },
        onKeyDown: (v) => u(v, m),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: w$, "aria-hidden": "true", children: f.glyph }),
          /* @__PURE__ */ c.jsx("span", { children: b })
        ]
      },
      f.id
    );
  }) });
}
const N$ = [
  "boxSizing",
  "width",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "letterSpacing",
  "textTransform",
  "lineHeight",
  "tabSize",
  "wordSpacing",
  "textIndent",
  "whiteSpace",
  "wordBreak",
  "overflowWrap",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth"
];
function C$(t, a) {
  const s = t.ownerDocument;
  if (!s) return { top: 0, left: 0, height: 0 };
  const i = s.createElement("div"), o = s.defaultView?.getComputedStyle(t);
  if (!o) return { top: 0, left: 0, height: 0 };
  const u = i.style, f = o;
  for (const C of N$) {
    const M = f[C];
    typeof M == "string" && (u[C] = M);
  }
  i.style.position = "absolute", i.style.visibility = "hidden", i.style.overflow = "hidden", i.style.top = "0", i.style.left = "-9999px", i.style.whiteSpace = "pre-wrap", i.style.wordWrap = "break-word";
  const m = t.value.slice(0, a), y = s.createTextNode(m.replace(/ /g, " ")), p = s.createElement("span");
  p.textContent = t.value.slice(a, a + 1) || ".", i.appendChild(y), i.appendChild(p), s.body.appendChild(i);
  const b = p.getBoundingClientRect(), v = i.getBoundingClientRect(), S = b.top - v.top - t.scrollTop, w = b.left - v.left - t.scrollLeft, j = b.height || parseFloat(o.lineHeight) || 16;
  return s.body.removeChild(i), { top: S, left: w, height: j };
}
const kw = {
  character: "@",
  emotion: "/"
}, Dw = /* @__PURE__ */ new Set([" ", "	", `
`, "\r"]), T$ = /[\p{L}\p{N}_-]/u, R$ = /[^\p{L}\p{N}_-]+/gu;
function zw(t) {
  return t ? T$.test(t) : !1;
}
function _$(t) {
  return t.replace(R$, "_").replace(/_+/g, "_").replace(/^[_-]+|[_-]+$/g, "");
}
function M$(t, a) {
  if (a >= t.length) return 0;
  const s = t.charCodeAt(a);
  if (s >= 55296 && s <= 56319 && a + 1 < t.length) {
    const i = t.charCodeAt(a + 1);
    if (i >= 56320 && i <= 57343) return 2;
  }
  return 1;
}
function Vc(t, a) {
  const s = M$(t, a);
  return s === 0 ? "" : t.slice(a, a + s);
}
function qc(t) {
  const a = [];
  let s = 0, i = 0;
  const o = t.length, u = (f) => {
    f > s && a.push({
      kind: "text",
      start: s,
      end: f,
      value: t.slice(s, f)
    });
  };
  for (; i < o; ) {
    const f = t[i], m = f === "@" || f === "/", y = i === 0 ? "" : Vc(t, Tc(t, i)), p = i === 0 || y !== "" && Dw.has(y);
    if (m && p) {
      let b = i + 1, v = "";
      for (; b < o; ) {
        const S = Vc(t, b);
        if (S && zw(S))
          v += S, b += S.length;
        else
          break;
      }
      if (v) {
        u(i), a.push({
          kind: f === "@" ? "character" : "emotion",
          start: i,
          end: b,
          value: v
        }), s = b, i = b;
        continue;
      }
    }
    i += 1;
  }
  return u(o), a;
}
function Tc(t, a) {
  if (a <= 0) return -1;
  const s = t.charCodeAt(a - 1);
  if (s >= 56320 && s <= 57343 && a >= 2) {
    const i = t.charCodeAt(a - 2);
    if (i >= 55296 && i <= 56319) return a - 2;
  }
  return a - 1;
}
function A$(t, a) {
  if (a <= 0 || a > t.length) return null;
  let s = Tc(t, a), i = "";
  for (; s >= 0; ) {
    const o = Vc(t, s);
    if (!o) break;
    if (o === "@" || o === "/") {
      const f = s === 0 ? "" : Vc(t, Tc(t, s));
      return s === 0 || f !== "" && Dw.has(f) ? {
        kind: o === "@" ? "character" : "emotion",
        start: s,
        query: i
      } : null;
    }
    if (!zw(o)) return null;
    i = o + i;
    const u = Tc(t, s);
    if (u < 0) break;
    s = u;
  }
  return null;
}
var k$ = "_1d2ofoy5", D$ = "_1d2ofoy6", z$ = "_1d2ofoy8 _1d2ofoy7", O$ = "_1d2ofoy9 _1d2ofoy7", L$ = "_1d2ofoya", $$ = "_1d2ofoyb", U$ = "_1d2ofoyc", B$ = "_1d2ofoye", I$ = "_1d2ofoyf", V$ = "_1d2ofoyg", q$ = "_1d2ofoyh", H$ = "_1d2ofoyi", F$ = "_1d2ofoyj", dc = "_1d2ofoyk", P$ = "_1d2ofoyl";
const Y$ = `Type @character to set the speaker, /emotion to set the emotion preset.

@bob /happy I love mornings!
@alice /melancholic I prefer evenings.`;
function G$({
  value: t,
  onChange: a,
  characters: s,
  presets: i,
  mappingsByLower: o
}) {
  const u = g.useRef(null), f = g.useRef(null), m = g.useId(), y = `${m}-opt`, [p, b] = g.useState(null), v = g.useMemo(() => qc(t), [t]), S = g.useMemo(() => {
    const _ = /* @__PURE__ */ new Map();
    o.forEach((B) => _.set(B.characterName.toLowerCase(), B.characterName));
    for (const B of s) {
      const J = B.toLowerCase();
      _.has(J) || _.set(J, B);
    }
    return Array.from(_.values()).sort((B, J) => B.localeCompare(J));
  }, [s, o]), w = g.useMemo(() => {
    if (!p) return [];
    const _ = p.query.toLowerCase();
    if (p.kind === "character")
      return S.filter((Y) => Y.toLowerCase().includes(_)).slice(0, 8).map((Y) => {
        const X = o.get(Y.toLowerCase());
        return { value: Y, hint: X ? "mapped" : "unmapped" };
      });
    const B = /* @__PURE__ */ new Set(), J = [];
    for (const Y of i) {
      const X = Y.presetName.toLowerCase();
      if (X.includes(_) && !B.has(X) && (B.add(X), J.push({ value: Y.presetName, hint: "vector" }), J.length >= 8))
        break;
    }
    return J;
  }, [p, S, o, i]), j = g.useCallback((_, B, J) => {
    if (B < 0) return null;
    const Y = A$(_, B);
    if (!Y) return null;
    const X = u.current, ie = X ? C$(X, B) : { top: 0, left: 0, height: 0 };
    return {
      triggerStart: Y.start,
      query: Y.query,
      kind: Y.kind,
      selected: J && J.kind === Y.kind ? J.selected : 0,
      caretTop: ie.top,
      caretLeft: ie.left,
      caretHeight: ie.height
    };
  }, []), C = g.useCallback(() => {
    const _ = u.current;
    if (!_) {
      b(null);
      return;
    }
    const B = _.selectionStart;
    if (B !== _.selectionEnd) {
      b(null);
      return;
    }
    b((J) => j(t, B, J));
  }, [t, j]);
  g.useEffect(() => {
    if (!p) return;
    const _ = w.length, B = _ === 0 ? 0 : Math.min(p.selected, _ - 1);
    p.selected !== B && b({ ...p, selected: B });
  }, [p, w]), g.useLayoutEffect(() => {
    const _ = f.current, B = u.current;
    !_ || !B || (_.scrollTop = B.scrollTop, _.scrollLeft = B.scrollLeft);
  }), g.useEffect(() => {
    const _ = u.current, B = f.current;
    if (!_ || !B) return;
    const J = () => {
      B.scrollTop = _.scrollTop, B.scrollLeft = _.scrollLeft;
    };
    return _.addEventListener("scroll", J, { passive: !0 }), () => _.removeEventListener("scroll", J);
  }, []);
  const M = g.useCallback(
    (_) => {
      const B = _.target.value;
      a(B);
      const J = _.target;
      requestAnimationFrame(() => {
        const Y = J.selectionStart;
        if (Y !== J.selectionEnd) {
          b(null);
          return;
        }
        b((X) => j(B, Y, X));
      });
    },
    [a, j]
  ), T = g.useCallback(() => {
    C();
  }, [C]), O = g.useCallback(
    (_, B) => {
      if (!p) return;
      const J = kw[p.kind], Y = p.triggerStart + 1 + p.query.length, X = t.slice(0, p.triggerStart), ie = t.slice(Y), k = _$(_);
      if (!k) return;
      const q = `${J}${k} `, $ = `${X}${q}${ie}`;
      a($);
      const W = X.length + q.length;
      b(null), B.advanceFocus || requestAnimationFrame(() => {
        u.current && (u.current.focus(), u.current.setSelectionRange(W, W));
      });
    },
    [p, t, a]
  ), R = g.useCallback(
    (_) => {
      if (p) {
        if (_.key === "Escape") {
          _.preventDefault(), b(null);
          return;
        }
        if (w.length !== 0) {
          if (_.key === "ArrowDown")
            _.preventDefault(), b((B) => B && { ...B, selected: (B.selected + 1) % w.length });
          else if (_.key === "ArrowUp")
            _.preventDefault(), b(
              (B) => B && { ...B, selected: (B.selected - 1 + w.length) % w.length }
            );
          else if (_.key === "Enter") {
            const B = w[p.selected];
            B && (_.preventDefault(), O(B.value, { advanceFocus: !1 }));
          } else if (_.key === "Tab") {
            const B = w[p.selected];
            B && O(B.value, { advanceFocus: !0 });
          }
        }
      }
    },
    [p, w, O]
  ), N = g.useRef(null), [P, Q] = g.useState(null);
  g.useLayoutEffect(() => {
    if (!p) {
      Q(null);
      return;
    }
    const _ = N.current, B = u.current;
    if (!_ || !B) return;
    const J = _.offsetWidth, Y = B.clientWidth, X = Math.max(0, Y - J - 8), ie = Math.max(0, p.caretLeft);
    Q(Math.min(ie, X));
  }, [p]);
  const ee = p?.kind === "character" ? "Character" : "Emotion preset", A = p && w.length > 0 ? `${y}-${p.selected}` : void 0, I = !p || w.length > 0 ? null : p.kind === "emotion" ? i.length === 0 ? "No emotion presets yet — create one in Mappings." : `No preset matches "${p.query}". Type a different name or pick from Mappings.` : p.query.length === 0 ? "Type a name — we'll create a new character on the fly." : `No character "${p.query}" yet — keep typing to define a new one.`;
  return /* @__PURE__ */ c.jsxs("div", { className: k$, children: [
    /* @__PURE__ */ c.jsxs("div", { className: D$, children: [
      /* @__PURE__ */ c.jsx("div", { ref: f, className: z$, "aria-hidden": "true", children: K$(v, p?.triggerStart ?? null) }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          ref: u,
          className: O$,
          value: t,
          onChange: M,
          onSelect: T,
          onKeyDown: R,
          placeholder: Y$,
          rows: 10,
          spellCheck: !0,
          "aria-label": "Story script",
          "aria-controls": p && w.length > 0 ? m : void 0,
          "aria-autocomplete": "list",
          "aria-activedescendant": A
        }
      ),
      p && (w.length > 0 || I) && /* @__PURE__ */ c.jsxs(
        "div",
        {
          ref: N,
          className: B$,
          style: {
            top: `${p.caretTop + p.caretHeight + 6}px`,
            left: `${P ?? Math.max(0, p.caretLeft)}px`
          },
          children: [
            /* @__PURE__ */ c.jsx("div", { className: I$, "aria-hidden": "true", children: ee }),
            w.length > 0 ? /* @__PURE__ */ c.jsx(
              "ul",
              {
                id: m,
                role: "listbox",
                "aria-label": ee,
                className: V$,
                children: w.map((_, B) => {
                  const J = `${y}-${B}`, Y = B === p.selected;
                  return /* @__PURE__ */ c.jsxs(
                    "li",
                    {
                      id: J,
                      role: "option",
                      "aria-selected": Y,
                      "data-active": Y || void 0,
                      className: q$,
                      onMouseDown: (X) => {
                        X.preventDefault(), O(_.value, { advanceFocus: !1 });
                      },
                      children: [
                        /* @__PURE__ */ c.jsx("span", { children: _.value }),
                        _.hint && /* @__PURE__ */ c.jsx("span", { className: H$, children: _.hint })
                      ]
                    },
                    `${_.value}-${B}`
                  );
                })
              }
            ) : /* @__PURE__ */ c.jsx("div", { id: m, role: "status", className: P$, children: I })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: F$, children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: dc, children: "@" }),
        " character"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: dc, children: "/" }),
        " emotion"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: dc, children: "⏎" }),
        " commits"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: dc, children: "⇥" }),
        " commits + advance"
      ] })
    ] })
  ] });
}
function K$(t, a) {
  return t.map((s, i) => {
    if (s.kind === "text")
      return /* @__PURE__ */ c.jsx("span", { className: L$, children: s.value }, `${s.start}-${i}`);
    const o = s.kind, u = a !== null && s.start === a, f = s.value.replace(/_/g, " ");
    return /* @__PURE__ */ c.jsxs(
      "span",
      {
        className: U$,
        "data-kind": o,
        "data-active": u ? "true" : void 0,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: $$, children: kw[o] }),
          f
        ]
      },
      `${s.start}-${i}`
    );
  });
}
var X$ = "_5o8xvy0", Q$ = "_5o8xvy1", Z$ = "_5o8xvy2", J$ = "_5o8xvy3", Qf = "_5o8xvy4", W$ = "_5o8xvy5", eU = "_3f2ar0", tU = "_3f2ar1", nU = "_3f2ar2", aU = "_3f2ar3", rU = "_3f2ar4", sU = "_3f2ar6", ll = "_3f2ar7", ol = "_3f2ar8", cl = "_3f2ar9", xx = "_3f2ara", Sx = "_3f2arb";
function iU({ label: t, glyph: a = "?", children: s }) {
  const [i, o] = g.useState(!1), u = g.useRef(null), f = g.useId(), m = `${f}-content`, y = g.useCallback(() => o(!1), []);
  return g.useEffect(() => {
    if (!i) return;
    const p = (v) => {
      u.current && (v.target instanceof Node && u.current.contains(v.target) || y());
    }, b = (v) => {
      v.key === "Escape" && y();
    };
    return document.addEventListener("mousedown", p), document.addEventListener("keydown", b), () => {
      document.removeEventListener("mousedown", p), document.removeEventListener("keydown", b);
    };
  }, [i, y]), /* @__PURE__ */ c.jsxs("span", { ref: u, className: eU, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        id: f,
        className: tU,
        "aria-expanded": i,
        "aria-controls": m,
        onClick: () => o((p) => !p),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: nU, "aria-hidden": "true", children: a }),
          t
        ]
      }
    ),
    i && /* @__PURE__ */ c.jsx(
      "div",
      {
        id: m,
        role: "dialog",
        "aria-labelledby": f,
        className: aU,
        children: s
      }
    )
  ] });
}
var lU = "_1dxb1dg0", wx = "_1dxb1dg1", oU = "_1dxb1dg2", cU = "_1dxb1dg3", uU = "_1dxb1dg4";
function dU() {
  return /* @__PURE__ */ c.jsxs(iU, { label: "Syntax", glyph: "?", children: [
    /* @__PURE__ */ c.jsx("h3", { className: rU, children: "Script syntax" }),
    /* @__PURE__ */ c.jsxs("ul", { className: sU, children: [
      /* @__PURE__ */ c.jsxs("li", { className: ll, children: [
        /* @__PURE__ */ c.jsx("code", { className: ol, children: "[Char] line text" }),
        /* @__PURE__ */ c.jsx("span", { className: cl, children: "Plain line — uses the speaker's mapped voice." })
      ] }),
      /* @__PURE__ */ c.jsxs("li", { className: ll, children: [
        /* @__PURE__ */ c.jsx("code", { className: ol, children: "[Char|emotion_vector:happy=0.7]" }),
        /* @__PURE__ */ c.jsx("span", { className: cl, children: "Per-line 8-axis emotion override. Combine axes with commas." })
      ] }),
      /* @__PURE__ */ c.jsxs("li", { className: ll, children: [
        /* @__PURE__ */ c.jsx("code", { className: ol, children: "[Char|qwen:Friendly teen]" }),
        /* @__PURE__ */ c.jsx("span", { className: cl, children: "Send a free-text mood prompt — the Qwen helper turns it into an emotion vector." })
      ] }),
      /* @__PURE__ */ c.jsxs("li", { className: ll, children: [
        /* @__PURE__ */ c.jsx("code", { className: ol, children: "[Char|preset:Bittersweet]" }),
        /* @__PURE__ */ c.jsx("span", { className: cl, children: "Apply a saved preset by name." })
      ] }),
      /* @__PURE__ */ c.jsxs("li", { className: ll, children: [
        /* @__PURE__ */ c.jsx("code", { className: ol, children: "[Char|audio:slow_breath.wav]" }),
        /* @__PURE__ */ c.jsx("span", { className: cl, children: "Use a reference audio clip as the emotion source." })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: xx, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sx, children: "Quick mode" }),
      ": when enabled no [Char] tags are required — every line uses the deployment's default voice. Toggle it above the editor."
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: xx, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sx, children: "Mappings" }),
      ": assign characters to voices in the Cast section below. Unmapped characters in non-quick mode trigger a pre-flight warning."
    ] })
  ] });
}
function fU() {
  return /* @__PURE__ */ c.jsxs("ul", { className: lU, children: [
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: wx, children: "[Char]" }),
      " plain line"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: wx, children: "[Char|emotion_vector:happy=0.7]" }),
      " per-line vector"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: oU, children: "[Char|qwen:warm]" }),
      " AI prompt mapping"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: cU, children: "[Char|preset:Bittersweet]" }),
      " saved preset"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: uU, children: "[Char|audio:slow_breath.wav]" }),
      " audio reference"
    ] })
  ] });
}
function hU({
  editorMode: t,
  onEditorModeChange: a,
  deployment: s,
  script: i,
  onScriptChange: o,
  rows: u,
  onRowsChange: f,
  storyText: m,
  onStoryTextChange: y,
  storyCharacters: p,
  outputFormat: b,
  mappingsByLower: v,
  defaultVoiceAssetId: S,
  onDefaultVoiceAssetIdChange: w,
  presets: j,
  voiceAssets: C,
  onQueueChange: M,
  onStoryboardJobsChange: T,
  jobProgress: O
}) {
  const R = t === "quick", N = t === "rows", P = t === "story", Q = t === "storyboard", ee = P || Q, A = j$.find((Y) => Y.id === t)?.description ?? "", I = N ? u.reduce((Y, X) => Y + X.text.length, 0) : ee ? m.length : i.length, _ = N ? u.map((Y) => Y.text).join(" ") : ee ? m : i, B = _.trim() ? _.trim().split(/\s+/).length : 0, J = N ? u.filter((Y) => Y.text.trim().length > 0).length : (ee ? m : i).trim() ? (ee ? m : i).trim().split(/\r?\n/).filter((Y) => Y.trim()).length : 0;
  return /* @__PURE__ */ c.jsxs("div", { className: X$, children: [
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: `${Q$} ${R ? Z$ : ""}`,
        "data-quick-on": R || void 0,
        children: [
          /* @__PURE__ */ c.jsx(E$, { value: t, onChange: a }),
          R && /* @__PURE__ */ c.jsx(
            z8,
            {
              deploymentId: s.deploymentId,
              initialVoiceAssetId: S,
              onChange: w
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { className: J$, "aria-live": "polite", children: [
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { className: Qf, children: I.toString().padStart(3, "0") }),
              " ",
              "chars"
            ] }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { className: Qf, children: J.toString().padStart(2, "0") }),
              " ",
              "lines"
            ] }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { className: Qf, children: B.toString().padStart(3, "0") }),
              " ",
              "words"
            ] }),
            !N && /* @__PURE__ */ c.jsx(dU, {})
          ] })
        ]
      }
    ),
    /* @__PURE__ */ c.jsx("p", { className: W$, "aria-live": "polite", children: A }),
    Q ? /* @__PURE__ */ c.jsx(
      G6,
      {
        voiceAssets: C,
        presets: j,
        storyText: m,
        onStoryTextChange: y,
        mappings: v,
        onQueueChange: M,
        onJobsChange: T,
        jobProgress: O,
        deploymentId: s.deploymentId
      }
    ) : N ? /* @__PURE__ */ c.jsx(
      x$,
      {
        rows: u,
        onRowsChange: f,
        presets: j,
        mappingsByLower: v
      }
    ) : P ? /* @__PURE__ */ c.jsx(
      G$,
      {
        value: m,
        onChange: y,
        characters: p,
        presets: j,
        mappingsByLower: v
      }
    ) : /* @__PURE__ */ c.jsx(
      $8,
      {
        value: i,
        onChange: o,
        outputFormat: b,
        mappings: v,
        deploymentId: s.deploymentId,
        quickMode: R
      }
    ),
    !R && !N && !P && !Q && /* @__PURE__ */ c.jsx(fU, {})
  ] });
}
function mU({
  script: t,
  quickMode: a,
  defaultVoiceAssetId: s,
  characters: i,
  unmappedCount: o,
  globalEmotion: u,
  performance: f
}) {
  const m = [], y = t.trim();
  if (!y)
    m.push({ id: "script", status: "warn", label: "Script", detail: "empty" });
  else {
    const p = y.split(/\r?\n/).filter((b) => b.trim()).length;
    m.push({
      id: "script",
      status: "ok",
      label: "Script",
      detail: `${p} lines · ${y.length} chars`
    });
  }
  if (a ? m.push({
    id: "voice",
    status: s ? "ok" : "warn",
    label: "Quick voice",
    detail: s ? "default voice set" : "no default voice"
  }) : i.length === 0 ? m.push({ id: "cast", status: "info", label: "Cast", detail: "no characters detected" }) : o === 0 ? m.push({ id: "cast", status: "ok", label: "Cast", detail: `${i.length} mapped` }) : m.push({
    id: "cast",
    status: "warn",
    label: "Cast",
    detail: `${o} unmapped`
  }), u.mode === "qwen_template" && !u.qwenTemplate?.trim())
    m.push({ id: "emotion", status: "warn", label: "Emotion", detail: "Qwen template empty" });
  else if (u.mode === "emotion_vector") {
    const p = u.vector, b = Array.isArray(p) && p.some((v) => Math.abs(v) > 0.01);
    m.push({
      id: "emotion",
      status: b ? "ok" : "info",
      label: "Emotion",
      detail: b ? "8-axis vector" : "neutral vector"
    });
  } else u.mode === "audio_ref" ? m.push({ id: "emotion", status: "ok", label: "Emotion", detail: "audio reference" }) : m.push({ id: "emotion", status: "info", label: "Emotion", detail: "neutral" });
  return m.push({
    id: "performance",
    status: "info",
    label: "Performance",
    detail: `intensity ${Math.round(f.intensity * 100)}% · pace ${f.pace.toFixed(2)}× · pitch ${f.pitchSt >= 0 ? "+" : ""}${f.pitchSt.toFixed(1)}st`
  }), m;
}
function jx(t, a) {
  return t === "quick" ? a.script.trim().length > 0 : t === "rows" ? a.rows.some((s) => s.text.trim().length > 0 || s.character.trim().length > 0) : a.storyText.trim().length > 0;
}
function pU(t, a, s, i) {
  if (t === a) return null;
  if (t === "quick" && a === "rows") {
    const u = s.script.split(/\r?\n/).filter((f) => f.trim().length > 0).map((f) => ({
      ...Zr(),
      text: f.trim()
    }));
    return { rows: u.length > 0 ? u : [Zr()] };
  }
  if (t === "quick" && a === "story")
    return { storyText: s.script };
  if (t === "rows" && a === "quick")
    return { script: Aw(s.rows, i) };
  if (t === "rows" && a === "story") {
    const o = /* @__PURE__ */ new Map();
    for (const f of i) o.set(f.presetId, f);
    const u = [];
    for (const f of s.rows) {
      const m = f.text.trim();
      if (!m) continue;
      const y = f.character.trim(), p = f.presetId ? o.get(f.presetId) : null, b = [];
      y && b.push(`@${Ex(y)}`), p && b.push(`/${Ex(p.presetName)}`), b.push(m), u.push(b.join(" "));
    }
    return { storyText: u.join(`
`) };
  }
  if (t === "story" && a === "quick") {
    const o = qc(s.storyText), u = [];
    for (const m of o)
      m.kind === "text" && u.push(m.value);
    return { script: u.join("").split(/\r?\n/).map((m) => m.replace(/[ \t]+/g, " ").trim()).filter((m) => m.length > 0).join(`
`) };
  }
  if (t === "story" && a === "rows") {
    const o = qc(s.storyText), u = /* @__PURE__ */ new Map();
    for (const S of i) u.set(S.presetName.toLowerCase(), S);
    const f = [];
    let m = "", y = null, p = "", b = !1;
    const v = () => {
      const S = p.split(/\r?\n/).map((j) => j.replace(/[ \t]+/g, " ").trim()).filter((j) => j.length > 0);
      if (p = "", S.length === 0) return;
      const w = S[0];
      if (w !== void 0) {
        f.push({
          ...Zr(),
          character: m,
          presetId: y,
          alpha: 1,
          text: w
        });
        for (let j = 1; j < S.length; j += 1) {
          const C = S[j];
          C !== void 0 && f.push({
            ...Zr(),
            character: "",
            presetId: null,
            alpha: 1,
            text: C
          });
        }
      }
    };
    for (const S of o)
      if (S.kind === "character")
        b && v(), m = S.value, y = null, b = !0;
      else if (S.kind === "emotion") {
        b && v();
        const w = u.get(S.value.toLowerCase());
        y = w ? w.presetId : null, b = !0;
      } else
        p += S.value, b = !0;
    return v(), { rows: f.length > 0 ? f : [Zr()] };
  }
  return null;
}
function Ex(t) {
  return t.replace(/[^\p{L}\p{N}_-]/gu, "_");
}
const Zf = [
  "#ba9eff",
  "#9093ff",
  "#ff8439",
  "#22c55e",
  "#ffd34a",
  "#ff7aa8"
], gU = /^\[(?<body>[^\]]*)\]\s?(?<rest>.*)$/;
function vU(t) {
  const a = [];
  if (!t) return a;
  const s = t.split(/\r?\n/);
  for (let i = 0; i < s.length; i += 1) {
    const u = (s[i] ?? "").trim();
    if (u.length === 0) continue;
    const f = u.match(gU);
    if (!f || !f.groups) {
      a.push({ idx: i, character: null, text: u, override: null });
      continue;
    }
    const m = f.groups.body ?? "", y = (f.groups.rest ?? "").trim(), [p = "", ...b] = m.split("|"), v = p.trim();
    if (!v) {
      a.push({ idx: i, character: null, text: y || u, override: null });
      continue;
    }
    const S = v.split(":")[0]?.trim() || null, w = b.join("|").trim(), j = w ? yU(w) : null;
    a.push({
      idx: i,
      character: S,
      text: y,
      override: j
    });
  }
  return a;
}
function yU(t) {
  const a = t.trim();
  if (!a) return { kind: "raw", label: "" };
  const s = a.indexOf(":"), i = s >= 0 ? a.slice(0, s).trim().toLowerCase() : a.toLowerCase(), o = s >= 0 ? a.slice(s + 1).trim() : "";
  switch (i) {
    case "emotion_vector":
    case "vector":
      return { kind: "vector", label: o || a };
    case "qwen":
    case "qwen_template":
      return { kind: "qwen", label: o || a };
    case "preset":
      return { kind: "preset", label: o || a };
    case "audio":
      return { kind: "audio", label: o || a };
    default:
      return { kind: "raw", label: a };
  }
}
function bU(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of t) {
    if (!i.character) continue;
    const o = i.character.toLowerCase();
    a.has(o) || (a.add(o), s.push(i.character));
  }
  return s;
}
function xU(t) {
  const a = {};
  for (let s = 0; s < t.length; s += 1) {
    const i = t[s];
    i && (a[i] = Zf[s % Zf.length] ?? Zf[0]);
  }
  return a;
}
function SU(t) {
  const a = {};
  for (const s of t)
    s.character && (a[s.character] = (a[s.character] ?? 0) + 1);
  return a;
}
var wU = "_1snzz30", jU = "_1snzz31", EU = "_1snzz33", NU = "_1snzz34", CU = "_1snzz36", Nx = "_1snzz3b", Cx = "_1snzz3c", Tx = "_1snzz3d";
const TU = "ext-action-invoke", RU = "emotion-tts.run";
function _U() {
  if (typeof document > "u") return !1;
  const t = document.querySelector("emotion-tts-app");
  return t ? (t.dispatchEvent(
    new CustomEvent(TU, {
      detail: { id: RU },
      bubbles: !1
    })
  ), !0) : !1;
}
const MU = 4e3;
function AU({ visible: t, canGenerate: a }) {
  const [s, i] = g.useState(null), [o, u] = g.useState(!1), [f, m] = g.useState(!1), y = g.useRef(null), p = g.useRef(null);
  g.useEffect(() => {
    let W = !1;
    const me = async () => {
      try {
        const te = await bl();
        W || (y.current = te, i(te));
      } catch {
      }
    };
    me();
    const D = window.setInterval(me, MU);
    return () => {
      W = !0, window.clearInterval(D);
    };
  }, []), g.useEffect(() => xw((W) => {
    m(!!W.busy);
  }), []);
  const b = g.useCallback(() => {
    fO();
  }, []), v = s?.badge ?? "not_installed", S = v === "ready" || v === "running", w = v === "stopping", j = v === "starting" || v === "installing" || v === "stopping", C = S;
  g.useEffect(() => {
    o && p.current !== null && v !== p.current && (p.current = null, u(!1));
  }, [o, v]);
  const M = g.useCallback(() => {
    p.current = y.current?.badge ?? "not_installed", u(!0), _U();
  }, []), T = w || o && S ? "Stopping…" : o ? "Starting…" : S ? "Stop runtime" : j ? "Runtime starting…" : "Start runtime", O = o || j, R = o || j, N = R ? "transitioning" : S ? "running" : "stopped", P = !a || f || !C, Q = C ? a ? f ? "Generating…" : "Generate" : "Add a script to generate" : "Start runtime to generate", ee = C && a && !f, A = o || j ? "busy" : S ? "ready" : "off", I = w ? "Stopping…" : o ? "Working…" : S ? "Runtime ready" : j ? "Starting…" : "Runtime off", _ = A === "busy";
  if (typeof document > "u") return /* @__PURE__ */ c.jsx(c.Fragment, {});
  const B = "rgba(28, 30, 34, 0.94)", J = "#ba9eff", Y = "#8455ef", X = "#1a0a3a", ie = "#f0f0f3", k = "#aaabae", q = "#22c55e", $ = S ? "◼" : "⏻";
  return tm.createPortal(
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: wU,
        "data-visible": t ? "true" : "false",
        role: "toolbar",
        "aria-label": "Quick actions",
        "aria-hidden": !t,
        style: {
          position: "fixed",
          bottom: "24px",
          left: "50%",
          right: "auto",
          top: "auto",
          transform: t ? "translate(-50%, 0)" : "translate(-50%, 12px)",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          paddingInline: "8px",
          paddingBlock: "8px",
          background: B,
          boxShadow: "0 18px 44px -12px rgba(0, 0, 0, 0.7), 0 6px 18px -6px rgba(0, 0, 0, 0.55), inset 0 0 0 1px rgba(186, 158, 255, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          backdropFilter: "blur(20px) saturate(1.7)",
          WebkitBackdropFilter: "blur(20px) saturate(1.7)",
          borderRadius: "999px",
          zIndex: 60
        },
        children: [
          /* @__PURE__ */ c.jsxs(
            "span",
            {
              className: jU,
              "data-tone": A,
              "aria-live": "polite",
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                paddingInline: "14px",
                height: "36px",
                borderRadius: "999px",
                fontFamily: 'var(--font-mono, "JetBrains Mono", ui-monospace, monospace)',
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: A === "ready" ? q : A === "busy" ? J : k,
                background: "rgba(255, 255, 255, 0.04)",
                boxShadow: `inset 0 0 0 1px ${A === "ready" ? "rgba(34, 197, 94, 0.4)" : A === "busy" ? "rgba(186, 158, 255, 0.42)" : "rgba(255, 255, 255, 0.08)"}`,
                whiteSpace: "nowrap"
              },
              children: [
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: EU,
                    "data-pulse": _ ? "true" : "false",
                    "aria-hidden": "true",
                    style: {
                      width: "6px",
                      height: "6px",
                      borderRadius: "999px",
                      background: "currentColor",
                      boxShadow: A === "ready" ? `0 0 8px ${q}` : A === "busy" ? `0 0 8px ${J}` : "none",
                      flexShrink: 0
                    }
                  }
                ),
                I
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("span", { className: Cx, children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: NU,
                "data-state": N,
                onClick: M,
                disabled: O,
                "aria-label": T,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  border: "none",
                  borderRadius: "999px",
                  background: N === "running" ? "rgba(34, 197, 94, 0.18)" : "rgba(255, 255, 255, 0.05)",
                  color: N === "running" ? q : ie,
                  fontSize: "16px",
                  cursor: O ? "not-allowed" : "pointer",
                  opacity: O ? 0.6 : 1,
                  boxShadow: `inset 0 0 0 1px ${N === "running" ? "rgba(34, 197, 94, 0.42)" : "rgba(255, 255, 255, 0.08)"}`,
                  transition: "background 160ms ease, color 160ms ease, box-shadow 160ms ease, transform 160ms ease"
                },
                children: R ? /* @__PURE__ */ c.jsx("span", { className: Nx, "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: $ })
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: Tx, role: "tooltip", children: T })
          ] }),
          /* @__PURE__ */ c.jsxs("span", { className: Cx, children: [
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                className: CU,
                "data-ready": ee ? "true" : "false",
                onClick: b,
                disabled: P,
                "aria-label": Q,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  paddingInline: "18px",
                  height: "36px",
                  border: "none",
                  borderRadius: "999px",
                  background: P ? "rgba(186, 158, 255, 0.18)" : `linear-gradient(180deg, ${J} 0%, ${Y} 100%)`,
                  color: P ? k : X,
                  fontFamily: 'var(--font-ui, "Inter", system-ui, -apple-system, sans-serif)',
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  cursor: P ? "not-allowed" : "pointer",
                  boxShadow: P ? "none" : "0 6px 20px -6px rgba(132, 85, 239, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
                  transition: "transform 160ms ease, box-shadow 160ms ease, color 160ms ease",
                  whiteSpace: "nowrap"
                },
                children: [
                  f ? /* @__PURE__ */ c.jsx("span", { className: Nx, "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx("span", { style: { fontSize: "11px" }, "aria-hidden": "true", children: "▶" }),
                  /* @__PURE__ */ c.jsx("span", { children: f ? "Running" : "Generate" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: Tx, role: "tooltip", children: Q })
          ] })
        ]
      }
    ),
    document.body
  );
}
function kU(t) {
  const a = DU(t.deployment.displayName, t.deployment.deploymentId), s = ww(jw), i = t.canGenerate ?? !1;
  return /* @__PURE__ */ c.jsxs("div", { className: GR, children: [
    /* @__PURE__ */ c.jsxs("header", { className: KR, children: [
      /* @__PURE__ */ c.jsx("div", { className: QR, children: "EmotionTTS · Recipe Studio" }),
      /* @__PURE__ */ c.jsx("div", { className: XR, children: /* @__PURE__ */ c.jsx("h1", { className: ZR, children: a }) }),
      /* @__PURE__ */ c.jsx("p", { className: JR, children: "Author the script, cast the voices, sculpt the emotion, and modulate every utterance — all from a single screen, with cache-bound previews and a non-destructive edit chain." }),
      t.hero
    ] }),
    t.quickActions && /* @__PURE__ */ c.jsx("div", { className: c_, "aria-label": "Quick actions", children: t.quickActions }),
    t.recentGenerations,
    /* @__PURE__ */ c.jsxs("div", { className: WR, children: [
      /* @__PURE__ */ c.jsx(
        vr,
        {
          number: "01",
          title: "Script",
          id: "recipe-section-script",
          variant: "default",
          children: t.scriptSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        vr,
        {
          number: "02",
          title: "Parsed dialogue",
          id: "recipe-section-parsed",
          variant: "default",
          children: t.parsedDialogueSection
        }
      ),
      t.voiceLibrarySection && /* @__PURE__ */ c.jsx(
        vr,
        {
          number: "03",
          title: "Voice library",
          id: "recipe-section-voice-library",
          variant: "default",
          children: t.voiceLibrarySection
        }
      ),
      /* @__PURE__ */ c.jsx(
        vr,
        {
          number: t.voiceLibrarySection ? "04" : "03",
          title: "Cast",
          id: "recipe-section-cast",
          variant: "default",
          children: t.castSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        vr,
        {
          number: t.voiceLibrarySection ? "05" : "04",
          title: "Emotion",
          id: "recipe-section-emotion",
          variant: "split",
          children: t.emotionSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        vr,
        {
          number: t.voiceLibrarySection ? "06" : "05",
          title: "Performance",
          id: "recipe-section-performance",
          variant: "default",
          children: t.performanceSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        vr,
        {
          number: t.voiceLibrarySection ? "07" : "06",
          title: "Recent runs",
          id: "recipe-section-runs",
          variant: "default",
          children: t.recentRunsSection
        }
      ),
      t.auditSection && /* @__PURE__ */ c.jsx(
        vr,
        {
          number: t.voiceLibrarySection ? "08" : "07",
          title: "Edit history",
          id: "recipe-section-audit",
          variant: "default",
          defaultCollapsed: !0,
          children: t.auditSection
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx(AU, { visible: s, canGenerate: i }),
    typeof document < "u" && tm.createPortal(
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: u_,
          "data-visible": s ? "true" : "false",
          "aria-label": "Scroll to top",
          title: "Scroll to top",
          onClick: nL,
          children: "↑"
        }
      ),
      document.body
    )
  ] });
}
function DU(t, a) {
  const s = (t ?? "").trim();
  return !s || s === a ? "Recipe Studio" : s;
}
function vr({
  number: t,
  title: a,
  id: s,
  variant: i,
  defaultCollapsed: o = !1,
  children: u
}) {
  const [f, m] = g.useState(o), y = `${s}-body`;
  return /* @__PURE__ */ c.jsxs("section", { className: e_, "aria-labelledby": s, children: [
    /* @__PURE__ */ c.jsx("header", { className: t_, children: /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: r_,
        "aria-expanded": !f,
        "aria-controls": y,
        onClick: () => m((p) => !p),
        children: [
          /* @__PURE__ */ c.jsxs("span", { className: n_, children: [
            /* @__PURE__ */ c.jsx("span", { className: s_, children: t }),
            /* @__PURE__ */ c.jsx("span", { className: i_, "aria-hidden": "true", children: "/" }),
            /* @__PURE__ */ c.jsx("span", { className: l_, children: a })
          ] }),
          /* @__PURE__ */ c.jsx("h2", { id: s, className: a_, children: a }),
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: o_,
              "data-collapsed": f ? "true" : "false",
              "aria-hidden": "true",
              children: "▾"
            }
          )
        ]
      }
    ) }),
    !f && /* @__PURE__ */ c.jsx(
      "div",
      {
        id: y,
        className: i === "split" ? f_ : d_,
        children: u
      }
    )
  ] });
}
const yn = {
  success(t) {
    mn.success(t);
  },
  error(t) {
    mn.error(t);
  }
}, Oh = "__recipe";
function zU(t) {
  try {
    const a = JSON.parse(t);
    return typeof a == "object" && a !== null ? a : {};
  } catch {
    return {};
  }
}
function OU(t) {
  const a = {};
  for (const s of Object.keys(t))
    s !== Oh && (a[s] = t[s]);
  return a;
}
function LU() {
  const { deployment: t, mappings: a, runs: s } = _l(), [i, o] = g.useState(a), [u, f] = g.useState([]), [m, y] = g.useState([]), [p, b] = g.useState(null), [v, S] = g.useState(Zc), w = g.useMemo(
    () => t.defaultGenerationOverridesJson ? zU(t.defaultGenerationOverridesJson) : {},
    [t.defaultGenerationOverridesJson]
  ), j = g.useMemo(() => {
    const ue = w[Oh];
    return typeof ue == "object" && ue !== null ? ue : {};
  }, [w]), [C, M] = g.useState(""), [T, O] = g.useState(
    t.defaultOutputFormat ?? "mp3"
  ), [R, N] = g.useState(t.defaultSpeedFactor ?? 1), [P, Q] = g.useState({
    mode: "none",
    emotionAlpha: 1
  }), [ee, A] = g.useState(() => ({
    temperature: 0.8,
    top_p: 0.8,
    seed: 42,
    ...OU(w)
  })), [I, _] = g.useState(() => {
    const ue = j.cachePolicy;
    return ue === "use_cache" || ue === "force_regenerate" || ue === "read_only_cache" ? ue : "force_regenerate";
  }), [B, J] = g.useState(
    t.defaultVoiceAssetId ?? null
  ), [Y, X] = g.useState(() => {
    const ue = j.editorMode;
    return ue === "quick" || ue === "rows" || ue === "story" || ue === "storyboard" ? ue : typeof j.quickMode == "boolean" || t.defaultVoiceAssetId != null ? "quick" : "rows";
  }), ie = Y === "quick", [k, q] = g.useState(() => [Zr()]), $ = 1e5, [W, me] = g.useState(() => {
    const ue = j.storyText;
    return typeof ue == "string" ? ue : "";
  }), D = g.useRef(!1), te = g.useCallback((ue) => {
    ue.length > $ && !D.current && (D.current = !0, yn.error(
      `Story text is over ${Math.round($ / 1e3)} KB — large scripts may slow down save and rendering.`
    )), ue.length <= $ && (D.current = !1), me(ue);
  }, []), [ne, G] = g.useState(Qk), [U, ae] = g.useState([]), [ce, ye] = g.useState([]), [Re, ot] = g.useState(
    () => /* @__PURE__ */ new Map()
  ), Ne = g.useRef(C), We = g.useRef(k), Be = g.useRef(W), Pe = g.useRef(m);
  g.useEffect(() => {
    Ne.current = C;
  }, [C]), g.useEffect(() => {
    We.current = k;
  }, [k]), g.useEffect(() => {
    Be.current = W;
  }, [W]), g.useEffect(() => {
    Pe.current = m;
  }, [m]);
  const [sn, qt] = g.useState(""), Mt = g.useCallback(
    (ue) => {
      X((Me) => {
        if (ue === Me) return Me;
        const je = {
          script: Ne.current,
          rows: We.current,
          storyText: Be.current
        }, ge = jx(ue, je), Ye = jx(Me, je);
        if (!ge && Ye) {
          const F = pU(Me, ue, je, Pe.current);
          if (F) {
            const pe = { ...je }, $e = document.activeElement;
            F.script !== void 0 && M(F.script), F.rows !== void 0 && q(F.rows), F.storyText !== void 0 && te(F.storyText);
            const _e = {
              quick: "Quick",
              rows: "Per-character",
              story: "Story",
              storyboard: "Storyboard"
            }, Ke = (Z) => Z.split(/\r?\n/).filter((ve) => ve.trim().length > 0).length, St = F.rows !== void 0 ? F.rows.length : F.script !== void 0 ? Ke(F.script) : F.storyText !== void 0 ? Ke(F.storyText) : 0, wt = St === 1 ? "line" : "lines", z = St > 0 ? ` (${St} ${wt})` : "", H = `Switched to ${_e[ue]} mode${St > 0 ? `, ${St} ${wt}` : ""}.`;
            qt((Z) => Z === H ? `${H}​` : H), mn(`Switched to ${_e[ue]}${z} — content kept`, {
              action: {
                label: "Undo",
                onClick: () => {
                  M(pe.script), q([...pe.rows]), te(pe.storyText), X(Me), $e && typeof $e.focus == "function" && requestAnimationFrame(() => $e.focus());
                }
              },
              duration: 5e3
            });
          }
        }
        return ue;
      });
    },
    [te]
  );
  g.useEffect(() => {
    let ue = !1;
    return ei(t.deploymentId).then((Me) => {
      ue || f(Me.voiceAssets);
    }).catch(() => {
    }), TM(t.deploymentId).then((Me) => {
      ue || y(
        [...Me.presets].sort((je, ge) => ge.updatedAt - je.updatedAt)
      );
    }).catch(() => {
    }), () => {
      ue = !0;
    };
  }, [t.deploymentId]);
  const Ce = g.useRef(!0);
  g.useEffect(() => {
    if (Ce.current) {
      Ce.current = !1;
      return;
    }
    const ue = window.setTimeout(() => {
      const Me = {
        ...ee,
        [Oh]: {
          editorMode: Y,
          quickMode: ie,
          cachePolicy: I,
          storyText: W
        }
      };
      Dt(`/deployments/${t.deploymentId}`, {
        method: "PATCH",
        body: JSON.stringify({
          defaultOutputFormat: T,
          defaultSpeedFactor: R,
          defaultGenerationOverrides: Me
        })
      }).catch(() => {
      });
    }, 600);
    return () => window.clearTimeout(ue);
  }, [
    t.deploymentId,
    T,
    R,
    I,
    Y,
    ie,
    W,
    ee
  ]);
  const Ve = g.useMemo(() => Y === "rows" ? Aw(k, m) : Y === "story" ? W : C, [Y, k, m, C, W]), dt = g.useMemo(() => vU(Ve), [Ve]), At = g.useMemo(() => {
    if (Y !== "story") return bU(dt);
    const ue = /* @__PURE__ */ new Set(), Me = [];
    for (const je of qc(W))
      je.kind === "character" && (ue.has(je.value) || (ue.add(je.value), Me.push(je.value)));
    return Me;
  }, [Y, dt, W]), Xe = g.useMemo(() => {
    const ue = new Set(At.map((je) => je.toLowerCase())), Me = [...At];
    for (const je of i) {
      if (!je.isActive) continue;
      const ge = je.characterName.toLowerCase();
      ue.has(ge) || (ue.add(ge), Me.push(je.characterName));
    }
    return Me;
  }, [At, i]), at = g.useMemo(() => xU(Xe), [Xe]), vt = g.useMemo(() => SU(dt), [dt]), Se = g.useMemo(() => {
    const ue = /* @__PURE__ */ new Map();
    for (const Me of i)
      ue.set(Me.characterName.toLowerCase(), Me);
    return ue;
  }, [i]), Le = g.useMemo(() => ie && B ? 0 : Xe.filter((ue) => !Se.has(ue.toLowerCase())).length, [Xe, Se, ie, B]), Fe = g.useCallback(
    async (ue, Me) => {
      const je = Se.get(ue.toLowerCase());
      try {
        if (je) {
          const ge = await Qs(t.deploymentId, je.mappingId, Me);
          o(
            (Ye) => Ye.map((F) => F.mappingId === ge.mappingId ? ge : F)
          ), yn.success(`Updated mapping for ${je.characterName}`);
        } else if (Me.speakerVoiceAssetId) {
          const ge = await Wh(t.deploymentId, {
            ...Me,
            characterName: ue,
            speakerVoiceAssetId: Me.speakerVoiceAssetId
          });
          o((Ye) => [...Ye, ge]), yn.success(`Mapped ${ue} to voice`);
        }
      } catch (ge) {
        yn.error(ge instanceof Error ? ge.message : "mapping failed");
      }
    },
    [Se, t.deploymentId]
  ), rt = g.useCallback(
    async (ue, Me) => {
      const je = Me.trim(), ge = Se.get(ue.toLowerCase());
      if (!(!ge || !je || je === ge.characterName))
        try {
          const Ye = await Qs(t.deploymentId, ge.mappingId, {
            characterName: je
          });
          o(
            (F) => F.map((pe) => pe.mappingId === Ye.mappingId ? Ye : pe)
          ), yn.success(`Renamed character to ${je}`);
        } catch (Ye) {
          yn.error(Ye instanceof Error ? Ye.message : "rename failed");
        }
    },
    [Se, t.deploymentId]
  ), xt = g.useCallback(
    async (ue) => {
      const Me = Se.get(ue.toLowerCase());
      if (Me)
        try {
          await A1(t.deploymentId, Me.mappingId), o((je) => je.filter((ge) => ge.mappingId !== Me.mappingId)), yn.success(`Cleared mapping for ${ue}`);
        } catch (je) {
          yn.error(je instanceof Error ? je.message : "clear failed");
        }
    },
    [Se, t.deploymentId]
  ), Tt = g.useCallback(
    async (ue, Me) => {
      try {
        const je = await Mc(
          t.deploymentId,
          Me,
          Me.name.replace(/\.[^.]+$/, ""),
          "speaker"
        );
        f((ge) => [je, ...ge]), await Fe(ue, { speakerVoiceAssetId: je.voiceAssetId });
      } catch (je) {
        yn.error(je instanceof Error ? je.message : "upload failed");
      }
    },
    [t.deploymentId, Fe]
  ), kn = g.useCallback(
    (ue, Me) => {
      Fe(Me, { speakerVoiceAssetId: ue.voiceAssetId });
    },
    [Fe]
  ), Sn = g.useCallback((ue) => {
    S(ue);
  }, []), pn = g.useMemo(() => {
    const ue = [], Me = /* @__PURE__ */ new Set();
    for (const je of i) {
      const ge = je.speakerVoiceAssetId;
      if (!ge || Me.has(ge)) continue;
      Me.add(ge);
      const F = u.find((pe) => pe.voiceAssetId === ge)?.displayName ?? `${je.characterName} · ${ge.slice(0, 8)}`;
      ue.push({ kind: "voice_asset", id: ge, label: F });
    }
    for (const je of u)
      Me.has(je.voiceAssetId) || (Me.add(je.voiceAssetId), ue.push({ kind: "voice_asset", id: je.voiceAssetId, label: je.displayName }));
    return ue;
  }, [i, u]), Pt = g.useCallback(
    async (ue, Me) => {
      if (ue.kind !== "voice_asset") {
        yn.error("Targeted revert is only supported for voice assets in v1.");
        return;
      }
      let je;
      try {
        const ge = JSON.parse(Me);
        if (typeof ge != "object" || ge === null || ge.version !== 1 || !Array.isArray(ge.ops))
          throw new Error("snapshot is not a valid EditChain");
        je = ge;
      } catch (ge) {
        yn.error(
          ge instanceof Error ? `Audit snapshot is malformed: ${ge.message}` : "Audit snapshot is malformed; cannot revert."
        );
        return;
      }
      try {
        const ge = await z1(ue.id, t.deploymentId, {
          chain: je
        }), Ye = i.filter((F) => F.speakerVoiceAssetId === ue.id);
        await Promise.all(
          Ye.map(
            (F) => Qs(t.deploymentId, F.mappingId, {
              voiceAssetChainDigest: ge.chain_digest
            }).catch(() => null)
          )
        ), o(
          (F) => F.map(
            (pe) => pe.speakerVoiceAssetId === ue.id ? { ...pe, voiceAssetChainDigest: ge.chain_digest } : pe
          )
        ), yn.success(`Reverted ${ue.label} to a prior chain`);
      } catch (ge) {
        yn.error(ge instanceof Error ? ge.message : "revert failed");
      }
    },
    [t.deploymentId, i]
  ), zt = g.useCallback(
    async (ue) => {
      if (ue.kind !== "voice_asset") {
        yn.error("Revert is only supported for voice assets in v1.");
        return;
      }
      try {
        await HR(ue.id, t.deploymentId);
        const Me = i.filter((je) => je.speakerVoiceAssetId === ue.id);
        await Promise.all(
          Me.map(
            (je) => Qs(t.deploymentId, je.mappingId, {
              voiceAssetChainDigest: null
            }).catch(() => null)
          )
        ), o(
          (je) => je.map(
            (ge) => ge.speakerVoiceAssetId === ue.id ? { ...ge, voiceAssetChainDigest: null } : ge
          )
        ), yn.success(`Cleared edit chain on ${ue.label}`);
      } catch (Me) {
        yn.error(Me instanceof Error ? Me.message : "revert failed");
      }
    },
    [t.deploymentId, i]
  ), It = g.useMemo(
    () => ({
      script: Ve,
      parserMode: Y === "quick" ? "raw_text" : Y === "story" ? "story" : "dialogue",
      outputFormat: T,
      speedFactor: R,
      globalEmotion: { ...P, emotionAlpha: ne.intensity },
      generation: ee,
      cachePolicy: I,
      ...Y === "storyboard" && U.length > 0 ? {
        prebuiltSegments: U.map(
          (ue) => ue.emotion ? { ...ue, emotion: { ...ue.emotion, emotionAlpha: ne.intensity } } : ue
        )
      } : {}
    }),
    [Ve, Y, T, R, ne.intensity, P, ee, I, U]
  ), Dn = g.useMemo(
    () => mU({
      script: Ve,
      quickMode: ie,
      defaultVoiceAssetId: B,
      characters: Xe,
      unmappedCount: Le,
      globalEmotion: P,
      performance: ne
    }),
    [Ve, ie, B, Xe, Le, P, ne]
  ), zn = g.useMemo(
    () => Dn.filter((ue) => ue.id !== "performance").map((ue) => ({
      label: ue.label,
      status: ue.status === "ok" ? "ok" : ue.status === "warn" ? "warn" : "ok",
      detail: ue.detail
    })),
    [Dn]
  ), cn = Y === "storyboard" && U.length > 0, wn = Ve.trim().length > 0 || cn;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(VR, { position: "bottom-right", richColors: !0, theme: "dark" }),
    /* @__PURE__ */ c.jsx(
      "div",
      {
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        style: {
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clipPath: "inset(50%)",
          whiteSpace: "nowrap",
          border: 0
        },
        children: sn
      }
    ),
    /* @__PURE__ */ c.jsx(
      kU,
      {
        deployment: t,
        canGenerate: wn,
        hero: /* @__PURE__ */ c.jsx(v2, { deployment: t }),
        quickActions: /* @__PURE__ */ c.jsx(
          AL,
          {
            deploymentId: t.deploymentId,
            createPayload: It,
            canGenerate: wn,
            diagnostics: zn,
            storyboardJobs: Y === "storyboard" ? ce : void 0,
            onJobProgressChange: ot
          }
        ),
        recentGenerations: /* @__PURE__ */ c.jsx(
          HO,
          {
            deploymentId: t.deploymentId,
            speedFactor: R
          }
        ),
        scriptSection: /* @__PURE__ */ c.jsx(
          hU,
          {
            editorMode: Y,
            onEditorModeChange: Mt,
            deployment: t,
            script: C,
            onScriptChange: M,
            rows: k,
            onRowsChange: q,
            storyText: W,
            onStoryTextChange: te,
            storyCharacters: Xe,
            outputFormat: T,
            mappingsByLower: Se,
            defaultVoiceAssetId: B,
            onDefaultVoiceAssetIdChange: J,
            presets: m,
            voiceAssets: u,
            onQueueChange: ae,
            onStoryboardJobsChange: ye,
            jobProgress: Y === "storyboard" ? Re : void 0
          }
        ),
        parsedDialogueSection: /* @__PURE__ */ c.jsx(Vk, { lines: dt, characterColors: at }),
        voiceLibrarySection: /* @__PURE__ */ c.jsx(
          CM,
          {
            deploymentId: t.deploymentId,
            voiceAssets: u,
            mappings: i,
            characterColors: at,
            onVoiceAssetsChange: f,
            onCreateCharacterFromVoice: kn
          }
        ),
        castSection: /* @__PURE__ */ c.jsx(c2, { unmappedCount: Le, totalCount: Xe.length, children: Xe.map((ue) => {
          const Me = Se.get(ue.toLowerCase()) ?? null, je = at[ue] ?? "#ba9eff";
          return /* @__PURE__ */ c.jsx("li", { className: j_, children: /* @__PURE__ */ c.jsx(
            o2,
            {
              characterName: ue,
              color: je,
              lineCount: vt[ue] ?? 0,
              mapping: Me,
              voiceAssets: u,
              presets: m,
              active: p === ue,
              onToggle: () => b((ge) => ge === ue ? null : ue),
              onAssignVoiceAsset: (ge) => Fe(ue, { speakerVoiceAssetId: ge }),
              onAssignPreset: (ge) => Fe(ue, { defaultVectorPresetId: ge }),
              onUploadFile: (ge) => Tt(ue, ge),
              onClearMapping: () => xt(ue),
              onRename: (ge) => rt(ue, ge)
            }
          ) }, ue);
        }) }),
        emotionSection: /* @__PURE__ */ c.jsx(
          dk,
          {
            value: P,
            onChange: Q,
            deploymentId: t.deploymentId,
            presets: m,
            onPresetsChange: y
          }
        ),
        performanceSection: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            Zk,
            {
              value: { ...ne, pace: R },
              onChange: (ue) => {
                G(ue), ue.pace !== R && N(ue.pace);
              }
            }
          ),
          /* @__PURE__ */ c.jsx(
            rm,
            {
              state: v,
              onChange: Sn,
              supportsSynthSpeed: !1
            }
          ),
          /* @__PURE__ */ c.jsx(o5, { checks: Dn }),
          /* @__PURE__ */ c.jsx(
            Ak,
            {
              outputFormat: T,
              onOutputFormatChange: O,
              speedFactor: R,
              onSpeedFactorChange: N,
              cachePolicy: I,
              onCachePolicyChange: _,
              generation: ee,
              onGenerationChange: A
            }
          )
        ] }),
        recentRunsSection: /* @__PURE__ */ c.jsx(p5, { runs: s, deploymentId: t.deploymentId }),
        auditSection: /* @__PURE__ */ c.jsx(
          HM,
          {
            deploymentId: t.deploymentId,
            targets: pn,
            onRevertToIdentity: zt,
            onRevertToChain: Pt
          }
        )
      }
    )
  ] });
}
const Rx = /* @__PURE__ */ new Map();
function $U(t, a) {
  const [s, i] = g.useState({
    peaks: null,
    isLoading: !0,
    error: null
  });
  return g.useEffect(() => {
    if (!t || a <= 0) {
      i({ peaks: null, isLoading: !1, error: null });
      return;
    }
    const o = `${t}::${a}`, u = Rx.get(o);
    if (u) {
      i({ peaks: u, isLoading: !1, error: null });
      return;
    }
    const f = new AbortController();
    return i({ peaks: null, isLoading: !0, error: null }), UU(t, a, f.signal).then((m) => {
      f.signal.aborted || (Rx.set(o, m), i({ peaks: m, isLoading: !1, error: null }));
    }).catch((m) => {
      if (f.signal.aborted) return;
      const y = m instanceof Error ? m.message : "decode failed";
      i({ peaks: null, isLoading: !1, error: y });
    }), () => f.abort();
  }, [t, a]), s;
}
async function UU(t, a, s) {
  const i = await fetch(t, { signal: s });
  if (!i.ok) throw new Error(`failed to load audio (${i.status})`);
  const o = await i.arrayBuffer();
  if (s.aborted) throw new DOMException("aborted", "AbortError");
  const f = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(o.slice(0));
  return BU(f, a);
}
function BU(t, a) {
  const s = t.numberOfChannels, i = t.length, o = Math.max(1, Math.floor(i / a)), u = new Float32Array(a), f = [];
  for (let m = 0; m < s; m += 1) f.push(t.getChannelData(m));
  for (let m = 0; m < a; m += 1) {
    const y = m * o, p = Math.min(i, y + o);
    let b = 0;
    for (let v = y; v < p; v += 1) {
      let S = 0;
      for (let j = 0; j < s; j += 1) {
        const C = f[j];
        C && (S += Math.abs(C[v] ?? 0));
      }
      const w = S / s;
      w > b && (b = w);
    }
    u[m] = b;
  }
  return u;
}
const _x = "(prefers-reduced-motion: reduce)";
function IU() {
  const [t, a] = g.useState(() => typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(_x).matches);
  return g.useEffect(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const s = window.matchMedia(_x), i = (o) => a(o.matches);
    return s.addEventListener("change", i), () => s.removeEventListener("change", i);
  }, []), t;
}
var VU = "mquzal0", qU = "mquzal1", Mx = "mquzal2", Ax = "mquzal3", kx = "mquzal4", HU = "mquzal5", Dx = "mquzal6", zx = "mquzal7";
const FU = 120, PU = 720;
function Ow(t) {
  const {
    audioUrl: a,
    durationMs: s,
    startMs: i,
    endMs: o,
    onChangeStart: u,
    onChangeEnd: f,
    isPlaying: m = !1,
    playbackPositionMs: y = 0,
    onSeek: p,
    width: b = PU,
    height: v = FU
  } = t, S = g.useRef(null), w = g.useRef(null), j = g.useRef(null), C = $U(a, b), M = IU();
  g.useEffect(() => {
    YU(S.current, C.peaks, b, v);
  }, [C.peaks, b, v]);
  const T = g.useCallback(
    (A) => {
      const I = w.current?.getBoundingClientRect();
      if (!I || I.width <= 0) return 0;
      const _ = Math.max(0, Math.min(1, (A - I.left) / I.width));
      return Math.round(_ * s);
    },
    [s]
  );
  g.useEffect(() => {
    const A = (_) => {
      if (!j.current) return;
      const B = T(_.clientX);
      j.current === "start" ? u(fc(B, 0, o - 1)) : f(fc(B, i + 1, s));
    }, I = () => {
      j.current = null;
    };
    return window.addEventListener("pointermove", A), window.addEventListener("pointerup", I), () => {
      window.removeEventListener("pointermove", A), window.removeEventListener("pointerup", I);
    };
  }, [T, s, o, i, u, f]);
  const O = (A) => (I) => {
    I.preventDefault(), I.stopPropagation(), j.current = A;
  }, R = (A) => {
    !p || A.target.closest("[data-handle]") || p(T(A.clientX));
  }, N = (A) => (I) => {
    const _ = I.shiftKey ? 100 : I.ctrlKey ? 1 : 10;
    let B = 0;
    if (I.key === "ArrowLeft") B = -_;
    else if (I.key === "ArrowRight") B = _;
    else return;
    I.preventDefault(), A === "start" ? u(fc(i + B, 0, o - 1)) : f(fc(o + B, i + 1, s));
  }, P = Jf(i, s), Q = Jf(o, s), ee = Jf(y, s);
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: w,
      className: VU,
      style: { height: v },
      onPointerDown: R,
      children: [
        /* @__PURE__ */ c.jsx(
          "canvas",
          {
            ref: S,
            width: b,
            height: v,
            className: qU,
            "aria-label": "Audio waveform"
          }
        ),
        C.isLoading && /* @__PURE__ */ c.jsx("div", { className: zx, children: "Decoding waveform…" }),
        C.error && /* @__PURE__ */ c.jsx("div", { className: zx, role: "alert", children: C.error }),
        /* @__PURE__ */ c.jsx("div", { className: Dx, style: { left: 0, width: `${P}%` } }),
        /* @__PURE__ */ c.jsx(
          "div",
          {
            className: Dx,
            style: { left: `${Q}%`, right: 0, width: `${100 - Q}%` }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: Mx,
            style: { left: `${P}%` },
            role: "slider",
            "aria-label": "Region start",
            "aria-valuemin": 0,
            "aria-valuemax": s,
            "aria-valuenow": i,
            tabIndex: 0,
            onPointerDown: O("start"),
            onKeyDown: N("start"),
            "data-handle": "start",
            children: [
              /* @__PURE__ */ c.jsx("span", { className: Ax, "aria-hidden": "true" }),
              /* @__PURE__ */ c.jsx("span", { className: kx, "aria-hidden": "true" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: Mx,
            style: { left: `${Q}%` },
            role: "slider",
            "aria-label": "Region end",
            "aria-valuemin": 0,
            "aria-valuemax": s,
            "aria-valuenow": o,
            tabIndex: 0,
            onPointerDown: O("end"),
            onKeyDown: N("end"),
            "data-handle": "end",
            children: [
              /* @__PURE__ */ c.jsx("span", { className: Ax, "aria-hidden": "true" }),
              /* @__PURE__ */ c.jsx("span", { className: kx, "aria-hidden": "true" })
            ]
          }
        ),
        m && /* @__PURE__ */ c.jsx(
          "div",
          {
            className: HU,
            style: {
              left: `${ee}%`,
              transition: M ? "none" : void 0
            },
            "aria-hidden": "true"
          }
        )
      ]
    }
  );
}
function Jf(t, a) {
  return a <= 0 ? 0 : Math.max(0, Math.min(100, t / a * 100));
}
function fc(t, a, s) {
  return Math.max(a, Math.min(s, t));
}
function YU(t, a, s, i) {
  if (!t) return;
  const o = t.getContext("2d");
  if (!o || (o.clearRect(0, 0, s, i), !a || a.length === 0)) return;
  const u = i / 2;
  o.fillStyle = GU(t, "--color-primary", "#ba9eff");
  const f = Math.min(a.length, s);
  for (let m = 0; m < f; m += 1) {
    const y = a[m] ?? 0, p = Math.max(1, y * (i - 4));
    o.fillRect(m, u - p / 2, 1, p);
  }
}
function GU(t, a, s) {
  return getComputedStyle(t).getPropertyValue(a).trim() || s;
}
var KU = "r8lfsm0", XU = "r8lfsm1", QU = "r8lfsm2", ZU = "r8lfsm3", JU = "r8lfsm4", WU = { standalone: "_1b1zchy1 _1b1zchy0", nested: "_1b1zchy2 _1b1zchy0" }, eB = "_1b1zchy3", tB = { standalone: "_1b1zchy4", nested: "_1b1zchy5" }, nB = "_1b1zchy6", aB = "_1b1zchy7";
const Lw = g.createContext("standalone");
function $w({
  variant: t = "standalone",
  children: a,
  className: s,
  style: i,
  ...o
}) {
  const u = [WU[t], s].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx(Lw.Provider, { value: t, children: /* @__PURE__ */ c.jsx("div", { className: u, style: i, ...o, children: a }) });
}
function Uw({
  title: t,
  meta: a,
  children: s,
  className: i,
  titleId: o
}) {
  const u = g.useContext(Lw), f = [eB, i].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsxs("div", { className: f, children: [
    /* @__PURE__ */ c.jsx("h3", { id: o, className: tB[u], children: t }),
    a ? /* @__PURE__ */ c.jsx("span", { className: nB, children: a }) : null,
    s
  ] });
}
function Bw({
  children: t,
  className: a,
  role: s = "group"
}) {
  const i = [aB, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: i, role: s, children: t });
}
const Ox = -16, rB = 80, sB = 720;
function iB(t) {
  const { deploymentId: a, runId: s, utterance: i, audioUrl: o, onApplied: u, onError: f, onCancel: m } = t, y = i.durationMs ?? 0, [p, b] = g.useState(() => Lx(y)), [v, S] = g.useState(Zc), [w, j] = g.useState(!1), [C, M] = g.useState(!1), [T, O] = g.useState(null), [R, N] = g.useState(!1), P = g.useRef(null), Q = g.useRef(null), ee = g.useRef(null);
  g.useEffect(() => {
    const $ = Lx(y);
    b($), S(K1($)), M(!1), O(null), ee.current = null;
  }, [i.utteranceId, y]);
  const A = g.useCallback(($) => {
    S($), b((W) => G1(W, $));
  }, []);
  g.useEffect(() => () => Q.current?.abort(), []), g.useEffect(() => {
    P.current?.querySelector(
      "button:not([disabled]), [tabindex='0']"
    )?.focus();
  }, [i.utteranceId]);
  const I = g.useCallback(
    ($) => {
      $.key === "Escape" && ($.stopPropagation(), m());
    },
    [m]
  ), _ = g.useMemo(
    () => p.ops.find(($) => $.mode === "trim"),
    [p.ops]
  ), B = _?.start_ms ?? 0, J = _?.end_ms ?? Math.max(1, y), Y = g.useCallback(($, W) => {
    b((me) => lB(me, "trim", (D) => ({
      ...D,
      mode: "trim",
      start_ms: Math.max(0, Math.floor($)),
      end_ms: Math.max(Math.floor($) + 1, Math.floor(W))
    })));
  }, []), X = g.useCallback(($) => Y($, J), [J, Y]), ie = g.useCallback(($) => Y(B, $), [B, Y]), k = g.useCallback(($) => {
    M($), b((W) => {
      const me = W.ops.filter((D) => D.mode !== "normalize");
      if ($) {
        const D = {
          id: An(),
          mode: "normalize",
          target_lufs: Ox
        };
        return { ...W, ops: [...me, D] };
      }
      return { ...W, ops: me };
    });
  }, []), q = g.useCallback(async () => {
    const $ = O1(p, y);
    if ($) {
      O($.message);
      return;
    }
    if (O(null), R) return;
    Q.current?.abort();
    const W = new AbortController();
    Q.current = W, N(!0);
    try {
      const me = ee.current ?? void 0, D = await qR(
        a,
        s,
        i.utteranceId,
        me ? { chain: p, digest_before: me } : { chain: p },
        { signal: W.signal }
      );
      if (W.signal.aborted) return;
      ee.current = D.chain_digest, u(D);
    } catch (me) {
      if (W.signal.aborted) return;
      me instanceof ti && (ee.current = me.currentDigest || null);
      const D = me instanceof ti ? "Edit chain has changed in another tab. Reload to continue." : me instanceof Error ? me.message : "apply failed";
      O(D), f(D);
    } finally {
      W.signal.aborted || N(!1);
    }
  }, [p, y, R, a, s, i.utteranceId, u, f]);
  return /* @__PURE__ */ c.jsx($w, { variant: "nested", children: /* @__PURE__ */ c.jsxs("div", { ref: P, onKeyDown: I, children: [
    /* @__PURE__ */ c.jsx(Uw, { title: "Edit segment", meta: `Source · ${hc(y)}` }),
    /* @__PURE__ */ c.jsx(
      Ow,
      {
        audioUrl: o,
        durationMs: Math.max(1, y),
        startMs: B,
        endMs: J,
        onChangeStart: X,
        onChangeEnd: ie,
        height: rB,
        width: sB
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: KU, children: [
      /* @__PURE__ */ c.jsx("span", { children: "Trim region" }),
      /* @__PURE__ */ c.jsxs("span", { className: XU, children: [
        hc(B),
        " → ",
        hc(J),
        " · ",
        hc(J - B)
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: QU, children: [
      /* @__PURE__ */ c.jsxs("label", { className: ZU, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "checkbox",
            checked: C,
            onChange: ($) => k($.currentTarget.checked),
            "aria-label": "Toggle loudness normalization"
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { children: [
          "Normalize to ",
          Ox.toFixed(0),
          " LUFS (broadcast-friendly)"
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: JU,
          onClick: () => j(($) => !$),
          "aria-expanded": w,
          children: [
            w ? "▾" : "▸",
            " Advanced effects · gain · eq · pitch · fade · silence trim"
          ]
        }
      )
    ] }),
    w && /* @__PURE__ */ c.jsx(
      rm,
      {
        state: v,
        onChange: A,
        supportsSynthSpeed: !1
      }
    ),
    /* @__PURE__ */ c.jsxs(Bw, { children: [
      /* @__PURE__ */ c.jsx(Ze, { size: "sm", onClick: () => void q(), disabled: R, children: R ? "Applying…" : "Apply" }),
      /* @__PURE__ */ c.jsx(Ze, { variant: "ghost", size: "sm", onClick: m, disabled: R, children: "Cancel" })
    ] }),
    T && /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: T })
  ] }) });
}
function Lx(t) {
  return t <= 0 ? { version: 1, ops: [] } : { version: 1, ops: [{
    id: An(),
    mode: "trim",
    start_ms: 0,
    end_ms: t
  }] };
}
function lB(t, a, s) {
  const i = t.ops.findIndex((u) => u.mode === a);
  if (i === -1) {
    const u = { id: An(), mode: a };
    return { ...t, ops: [...t.ops, s(u)] };
  }
  const o = [...t.ops];
  return o[i] = s(o[i]), { ...t, ops: o };
}
function hc(t) {
  return !Number.isFinite(t) || t < 0 ? "0.0s" : t < 1e3 ? `${Math.round(t)} ms` : `${(Math.round(t / 100) / 10).toFixed(1)}s`;
}
var oB = "jq2zyb2", cB = "jq2zyb3", uB = "jq2zyb4", dB = "jq2zyb5", fB = "jq2zyb6", hB = "jq2zyb7", mB = "jq2zyb8", pB = "jq2zyb9", gB = "jq2zyba", vB = "jq2zybb", yB = "jq2zybc", bB = "jq2zybd", xB = "jq2zybe", SB = "jq2zybf jq2zybe", wB = "jq2zybg", jB = "jq2zybh", EB = "jq2zybi", NB = "jq2zybj", CB = "jq2zybk", TB = "jq2zybl", RB = "jq2zybm", _B = "jq2zybn", MB = "jq2zybo", AB = "jq2zybp", kB = "jq2zybq", DB = "jq2zybr", zB = "jq2zybs", OB = "jq2zybt", LB = "jq2zybu", $B = "jq2zybv", UB = "jq2zybw", BB = "jq2zybx", IB = "jq2zyby", $x = "jq2zybz", VB = "jq2zyb10", qB = "jq2zyb11", HB = "jq2zyb12";
const FB = ["cancelled", "failed", "partial"], PB = 2600;
function YB() {
  const { run: t } = _l(), a = si(), [s, i] = g.useState(t), [o, u] = g.useState(!1), [f, m] = g.useState(null), [y, p] = g.useState(null), [b, v] = g.useState(
    null
  );
  g.useEffect(() => {
    i(t);
  }, [t]), g.useEffect(() => {
    if (!b) return;
    const N = setTimeout(() => v(null), PB);
    return () => clearTimeout(N);
  }, [b]);
  const S = g.useMemo(() => XB(s), [s]), w = FB.includes(s.status) && s.kind === "batch", j = (s.exportZipStaleAt ?? null) !== null, C = async () => {
    if (s.deploymentId) {
      u(!0), m(null);
      try {
        const { runId: N } = await D1(s.deploymentId, s.runId);
        a(`/${s.deploymentId}/runs/${N}`);
      } catch (N) {
        m(JB(N));
      } finally {
        u(!1);
      }
    }
  }, M = g.useCallback((N) => {
    p((P) => P === N ? null : N);
  }, []), T = g.useCallback(() => {
    p(null);
  }, []), O = (N, P) => {
    i((Q) => KB(Q, N, P)), p(null), v({ message: "Segment edited", severity: "success" });
  }, R = g.useCallback((N) => {
    v({ message: N, severity: "error" });
  }, []);
  return /* @__PURE__ */ c.jsxs("main", { className: oB, children: [
    /* @__PURE__ */ c.jsxs("div", { className: cB, children: [
      /* @__PURE__ */ c.jsxs("header", { className: uB, children: [
        /* @__PURE__ */ c.jsxs("p", { className: dB, children: [
          s.deploymentId ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(Jh, { to: `/${s.deploymentId}/recipe`, className: fB, children: "← Back to recipe" }),
            /* @__PURE__ */ c.jsx("span", { className: hB, children: "·" })
          ] }) : null,
          /* @__PURE__ */ c.jsx("span", { children: "Run detail" })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: mB, children: [
          /* @__PURE__ */ c.jsxs("h1", { className: pB, children: [
            QB(s.kind),
            /* @__PURE__ */ c.jsx("span", { className: gB, children: s.runId })
          ] }),
          /* @__PURE__ */ c.jsx(Nr, { size: "md", tone: WB(s.status), pulse: s.status === "running", children: s.status })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("section", { className: vB, "aria-label": "Run statistics", children: [
        /* @__PURE__ */ c.jsx(mc, { label: "Format", value: s.outputFormat.toUpperCase(), mono: !0 }),
        /* @__PURE__ */ c.jsx(mc, { label: "Speed", value: `${s.speedFactor.toFixed(2)}×`, mono: !0 }),
        /* @__PURE__ */ c.jsx(
          mc,
          {
            label: "Completed",
            value: `${S.completed} / ${S.total}`,
            progress: S.total > 0 ? S.completed / S.total : 0
          }
        ),
        /* @__PURE__ */ c.jsx(
          mc,
          {
            label: "Cache hit",
            value: `${S.cacheRatio}%`,
            progress: S.cacheRatio / 100
          }
        )
      ] }),
      w && /* @__PURE__ */ c.jsxs("section", { className: jB, "aria-labelledby": "run-detail-resume-title", children: [
        /* @__PURE__ */ c.jsxs("div", { className: EB, children: [
          /* @__PURE__ */ c.jsx("h2", { id: "run-detail-resume-title", className: NB, children: S.failed > 0 ? `${S.failed} line${S.failed === 1 ? "" : "s"} did not complete` : "Run was interrupted before completion" }),
          /* @__PURE__ */ c.jsx("p", { className: CB, children: "Resume picks up where the last attempt left off — completed audio is re-used from cache." })
        ] }),
        /* @__PURE__ */ c.jsx(Ze, { size: "lg", disabled: o, onClick: () => void C(), children: o ? "Resuming…" : S.failed > 0 ? "Rerun failed lines" : "Resume run" }),
        f && /* @__PURE__ */ c.jsx("p", { className: TB, role: "alert", children: f })
      ] }),
      /* @__PURE__ */ c.jsxs(Ia, { "aria-labelledby": "run-detail-utterances", children: [
        /* @__PURE__ */ c.jsxs(KT, { children: [
          /* @__PURE__ */ c.jsx("h2", { id: "run-detail-utterances", className: ts, children: "01 / Utterances" }),
          S.completed > 0 && /* @__PURE__ */ c.jsxs("span", { className: RB, children: [
            /* @__PURE__ */ c.jsx("span", { className: _B, children: S.cached }),
            "/",
            S.completed,
            " from cache"
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("ul", { className: MB, children: s.utterances.map((N) => {
          const P = y === N.utteranceId, Q = N.status === "completed" && N.audioArtifactRef !== null && N.audioArtifactRef !== void 0, ee = N.derivedArtifactRef ?? N.audioArtifactRef ?? null, A = ee ? `/api/v1/artifacts/${encodeURIComponent(ee)}/download` : "", I = (N.derivedArtifactRef ?? null) !== null;
          return /* @__PURE__ */ c.jsxs("li", { className: kB, children: [
            /* @__PURE__ */ c.jsxs("div", { className: AB, children: [
              /* @__PURE__ */ c.jsxs("span", { className: zB, children: [
                "#",
                N.globalIndex.toString().padStart(3, "0")
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: OB, title: N.characterDisplay, children: N.characterDisplay }),
              /* @__PURE__ */ c.jsx("span", { className: LB, title: N.text, children: N.text }),
              /* @__PURE__ */ c.jsxs("span", { className: $B, children: [
                N.cacheHit && /* @__PURE__ */ c.jsx("span", { className: UB, children: "cached" }),
                I && /* @__PURE__ */ c.jsx("span", { className: DB, children: "edited" }),
                N.durationMs ? /* @__PURE__ */ c.jsx("span", { children: ZB(N.durationMs) }) : null,
                /* @__PURE__ */ c.jsx(Nr, { tone: e9(N.status), children: N.status }),
                Q && /* @__PURE__ */ c.jsx(
                  Ze,
                  {
                    variant: "ghost",
                    size: "xs",
                    onClick: () => M(N.utteranceId),
                    "aria-expanded": P,
                    "aria-label": P ? "Close segment editor" : "Edit segment",
                    children: P ? "Close" : "Edit"
                  }
                )
              ] })
            ] }),
            P && A && s.deploymentId && /* @__PURE__ */ c.jsx(
              iB,
              {
                deploymentId: s.deploymentId,
                runId: s.runId,
                utterance: N,
                audioUrl: A,
                onApplied: (_) => O(N.utteranceId, _),
                onError: R,
                onCancel: T
              }
            )
          ] }, N.utteranceId);
        }) })
      ] }),
      GB(s, j)
    ] }),
    b && /* @__PURE__ */ c.jsx(
      "div",
      {
        className: HB,
        role: b.severity === "error" ? "alert" : "status",
        "aria-live": b.severity === "error" ? "assertive" : "polite",
        children: b.message
      }
    )
  ] });
}
function GB(t, a) {
  if (!t.exportArtifactRef && !a) return null;
  const i = !!t.exportArtifactRef ? "Edits since last export" : "Edits pending export";
  return /* @__PURE__ */ c.jsx("div", { className: BB, children: a ? /* @__PURE__ */ c.jsxs("div", { className: VB, children: [
    /* @__PURE__ */ c.jsx("p", { className: qB, children: i }),
    /* @__PURE__ */ c.jsxs(
      Ze,
      {
        variant: "secondary",
        size: "md",
        disabled: !0,
        "aria-disabled": "true",
        title: "Rebuild required (backend rebuild endpoint pending)",
        children: [
          "Rebuild required ",
          /* @__PURE__ */ c.jsx("span", { className: $x, children: "↻" })
        ]
      }
    )
  ] }) : t.exportArtifactRef ? /* @__PURE__ */ c.jsxs(
    "a",
    {
      href: `/api/v1/artifacts/${t.exportArtifactRef}/download`,
      download: !0,
      className: IB,
      children: [
        "Download ZIP ",
        /* @__PURE__ */ c.jsx("span", { className: $x, children: "↓" })
      ]
    }
  ) : null });
}
function KB(t, a, s) {
  const i = t.utterances.map((o) => o.utteranceId !== a ? o : {
    ...o,
    derivedArtifactRef: s.derived_artifact_ref,
    durationMs: s.derived_duration_ms
  });
  return {
    ...t,
    utterances: i,
    exportZipStaleAt: t.exportZipStaleAt ?? Math.floor(Date.now() / 1e3)
  };
}
function mc({ label: t, value: a, mono: s, progress: i }) {
  const o = i !== void 0 ? Math.min(1, Math.max(0, i)) : void 0;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: yB,
      style: o !== void 0 ? { "--progress": String(o) } : void 0,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: bB, children: t }),
        /* @__PURE__ */ c.jsx("span", { className: s ? SB : xB, children: a }),
        o !== void 0 && /* @__PURE__ */ c.jsx("span", { className: wB, "aria-hidden": "true" })
      ]
    }
  );
}
function XB(t) {
  const a = t.utterances.length, s = t.utterances.filter((f) => f.status === "completed").length, i = t.utterances.filter(
    (f) => f.status === "failed" || f.status === "cancelled"
  ).length, o = t.utterances.filter((f) => f.cacheHit).length, u = s > 0 ? Math.round(o / s * 100) : 0;
  return { total: a, completed: s, failed: i, cached: o, cacheRatio: u };
}
function QB(t) {
  switch (t) {
    case "test_line":
      return "Test line";
    case "resume":
      return "Resumed run";
    default:
      return "Batch run";
  }
}
function ZB(t) {
  return t < 1e3 ? `${t} ms` : `${(t / 1e3).toFixed(t < 1e4 ? 2 : 1)} s`;
}
function JB(t) {
  return t instanceof ii ? `${t.category}: ${t.message}` : t instanceof Error ? t.message : "Unexpected error";
}
function WB(t) {
  switch (t) {
    case "running":
      return "accent";
    case "completed":
      return "success";
    case "failed":
      return "danger";
    case "partial":
      return "warning";
    default:
      return "neutral";
  }
}
function e9(t) {
  switch (t) {
    case "running":
      return "accent";
    case "completed":
      return "success";
    case "failed":
      return "danger";
    case "cancelled":
      return "faint";
    default:
      return "neutral";
  }
}
var t9 = "pcphqj2", n9 = "pcphqj3", a9 = "pcphqj4", r9 = "pcphqj5", s9 = "pcphqj6", i9 = "pcphqj7", l9 = "pcphqj8", o9 = "pcphqj9", c9 = "pcphqja", Ux = "pcphqjb", u9 = "pcphqjc", d9 = "pcphqjd", f9 = "pcphqje pcphqjd", h9 = "pcphqjf", m9 = "pcphqjg", p9 = "pcphqjh", g9 = "pcphqji", v9 = "pcphqjj pcphqji", y9 = "pcphqjk pcphqji", b9 = "pcphqjl pcphqji", x9 = "pcphqjm", Wf = "pcphqjn", eh = "pcphqjo";
function S9() {
  const [t, a] = g.useState(null), [s, i] = g.useState(null);
  return g.useEffect(() => {
    let o = !1;
    const u = async () => {
      try {
        const m = await Dt("/runtime/queue");
        o || (a(m.entries), i(null));
      } catch (m) {
        o || i(m instanceof Error ? m.message : "Unknown error");
      }
    };
    u();
    const f = setInterval(() => void u(), 3e3);
    return () => {
      o = !0, clearInterval(f);
    };
  }, []), /* @__PURE__ */ c.jsx("main", { className: t9, children: /* @__PURE__ */ c.jsxs("div", { className: n9, children: [
    /* @__PURE__ */ c.jsxs("header", { className: a9, children: [
      /* @__PURE__ */ c.jsx("p", { className: r9, children: "EmotionTTS · Runtime queue" }),
      /* @__PURE__ */ c.jsxs("div", { className: s9, children: [
        /* @__PURE__ */ c.jsx("h1", { className: i9, children: "Queue" }),
        /* @__PURE__ */ c.jsx("span", { className: l9, children: "live · 3 s" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: o9, children: "Work in flight on this host's backend lease. Position 1 is running now; the rest are waiting for GPU. Polls every three seconds." })
    ] }),
    s ? /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: s }) : t === null ? null : t.length === 0 ? /* @__PURE__ */ c.jsx(Ia, { density: "compact", children: /* @__PURE__ */ c.jsx(Xc, { title: "Queue is quiet.", hint: "Recipe → Generate" }) }) : /* @__PURE__ */ c.jsxs(Ia, { density: "compact", "aria-labelledby": "runtime-queue-section", children: [
      /* @__PURE__ */ c.jsx("h2", { id: "runtime-queue-section", className: ts, children: "01 / In flight" }),
      /* @__PURE__ */ c.jsx("ul", { className: c9, children: t.map((o) => {
        const u = o.position === 1;
        return /* @__PURE__ */ c.jsxs(
          "li",
          {
            className: u ? `${Ux} ${u9}` : Ux,
            children: [
              /* @__PURE__ */ c.jsx("span", { className: u ? f9 : d9, children: o.position }),
              /* @__PURE__ */ c.jsxs("span", { className: h9, children: [
                /* @__PURE__ */ c.jsx("span", { className: m9, children: o.deploymentName ?? o.deploymentId }),
                /* @__PURE__ */ c.jsx("span", { className: p9, children: o.runId })
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: w9(o.kind), children: j9(o.kind) }),
              /* @__PURE__ */ c.jsx("span", { className: x9, children: o.etaSeconds !== void 0 && o.etaSeconds !== null ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx("span", { className: Wf, children: E9(o.etaSeconds) }),
                /* @__PURE__ */ c.jsx("span", { className: eh, children: "eta" })
              ] }) : o.utteranceTotal !== void 0 && o.utteranceTotal !== null ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx("span", { className: Wf, children: o.utteranceTotal }),
                /* @__PURE__ */ c.jsx("span", { className: eh, children: "lines" })
              ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx("span", { className: Wf, children: "—" }),
                /* @__PURE__ */ c.jsx("span", { className: eh, children: "pending" })
              ] }) })
            ]
          },
          o.runId
        );
      }) })
    ] })
  ] }) });
}
function w9(t) {
  switch (t) {
    case "batch":
      return v9;
    case "test_line":
      return y9;
    case "resume":
      return b9;
    default:
      return g9;
  }
}
function j9(t) {
  switch (t) {
    case "test_line":
      return "test line";
    default:
      return t;
  }
}
function E9(t) {
  if (t < 60) return `${t}s`;
  const a = Math.floor(t / 60), s = t % 60;
  return s === 0 ? `${a}m` : `${a}m ${s}s`;
}
function N9() {
  const { deploymentId: t, prefillCharacterName: a } = _l(), s = si(), [i, o] = g.useState(a), [u, f] = g.useState(""), [m, y] = g.useState("none"), [p, b] = g.useState(!1), [v, S] = g.useState(null), w = g.useRef(null);
  g.useEffect(() => {
    w.current?.scrollIntoView({ behavior: "smooth", block: "center" }), w.current?.focus();
  }, []);
  const j = async (C) => {
    C.preventDefault(), b(!0), S(null);
    try {
      await Wh(t, {
        characterName: i,
        speakerVoiceAssetId: u,
        defaultEmotionMode: m
      }), s(`/${t}/recipe`);
    } catch (M) {
      S(M instanceof Error ? M.message : "failed");
    } finally {
      b(!1);
    }
  };
  return /* @__PURE__ */ c.jsxs("main", { children: [
    /* @__PURE__ */ c.jsx("h1", { children: "New character mapping" }),
    /* @__PURE__ */ c.jsxs("form", { onSubmit: j, children: [
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Character name",
        /* @__PURE__ */ c.jsx(
          "input",
          {
            ref: w,
            value: i,
            onChange: (C) => o(C.currentTarget.value),
            required: !0
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Speaker voice asset id",
        /* @__PURE__ */ c.jsx(
          "input",
          {
            value: u,
            onChange: (C) => f(C.currentTarget.value),
            required: !0
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Emotion mode",
        /* @__PURE__ */ c.jsxs("select", { value: m, onChange: (C) => y(C.currentTarget.value), children: [
          /* @__PURE__ */ c.jsx("option", { value: "none", children: "None" }),
          /* @__PURE__ */ c.jsx("option", { value: "audio_ref", children: "Audio ref" }),
          /* @__PURE__ */ c.jsx("option", { value: "vector_preset", children: "Vector preset" }),
          /* @__PURE__ */ c.jsx("option", { value: "qwen_template", children: "Qwen template" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(Ze, { type: "submit", variant: "primary", disabled: p, children: "Save mapping" }),
      v && /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: v })
    ] })
  ] });
}
var C9 = "_1oor31e0", T9 = "_1oor31e1", R9 = "_1oor31e2", _9 = "_1oor31e3", M9 = "_1oor31e4", A9 = "_1oor31e5", k9 = "_1oor31e6", D9 = "_1oor31e7", z9 = "_1oor31e8";
const O9 = 8;
function L9(t) {
  const { entries: a, loading: s, error: i } = t;
  return /* @__PURE__ */ c.jsxs("div", { className: C9, "aria-busy": !!s, children: [
    i && /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: i }),
    s && !i && /* @__PURE__ */ c.jsx("div", { className: z9, "aria-live": "polite", children: "Loading edit history…" }),
    !s && !i && a.length === 0 && /* @__PURE__ */ c.jsx("div", { className: D9, children: "No edits yet" }),
    !s && !i && a.length > 0 && /* @__PURE__ */ c.jsx("ul", { className: T9, children: a.map((o) => /* @__PURE__ */ c.jsxs("li", { className: R9, children: [
      /* @__PURE__ */ c.jsx("span", { className: _9, children: U9(o.recorded_at) }),
      /* @__PURE__ */ c.jsx("span", { className: M9, children: o.operation_count === 0 ? "cleared" : `${o.operation_count} op${o.operation_count === 1 ? "" : "s"}` }),
      /* @__PURE__ */ c.jsx("span", { className: A9, title: o.digest_after, children: $9(o.digest_after) }),
      /* @__PURE__ */ c.jsx("span", { className: k9, children: o.actor })
    ] }, o.entry_id)) })
  ] });
}
function $9(t) {
  return t ? `${t.slice(0, O9)}…` : "—";
}
function U9(t) {
  const a = new Date(t);
  return Number.isNaN(a.getTime()) ? t : a.toLocaleString();
}
var Bx = "_1c63kaw0", B9 = "_1c63kaw1", I9 = "_1c63kaw2", V9 = "_1c63kaw3", q9 = "_1c63kaw4", H9 = "_1c63kaw5", F9 = "_1c63kaw6";
function P9({ chain: t, onRemoveOp: a }) {
  return t.ops.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: Bx, "data-testid": "edit-chain-list-empty", children: /* @__PURE__ */ c.jsx("span", { className: B9, children: "No edits yet" }) }) : /* @__PURE__ */ c.jsx("ol", { className: Bx, "data-testid": "edit-chain-list", children: t.ops.map((s, i) => /* @__PURE__ */ c.jsxs("li", { className: I9, children: [
    /* @__PURE__ */ c.jsxs("span", { className: V9, "aria-hidden": "true", children: [
      i + 1,
      "."
    ] }),
    /* @__PURE__ */ c.jsxs("span", { className: q9, children: [
      /* @__PURE__ */ c.jsx("span", { className: H9, children: Ix(s) }),
      /* @__PURE__ */ c.jsx("span", { className: F9, children: Y9(s) })
    ] }),
    /* @__PURE__ */ c.jsx(
      Ze,
      {
        variant: "ghost",
        size: "xs",
        iconOnly: !0,
        onClick: () => a(s.id),
        "aria-label": `Remove ${Ix(s)} (position ${i + 1})`,
        title: "Remove operation",
        children: "×"
      }
    )
  ] }, s.id)) });
}
function Ix(t) {
  switch (t.mode) {
    case "trim":
      return "Trim";
    case "crop":
      return "Crop";
    case "normalize":
      return "Normalize";
    case "speed":
      return "Speed";
    case "fade_in":
      return "Fade in";
    case "fade_out":
      return "Fade out";
    case "mute":
      return "Mute";
    case "gain":
      return "Volume";
    case "eq3":
      return "EQ";
    case "pitch_shift":
      return "Pitch";
    case "silence_strip":
      return "Silence trim";
    default:
      return "Op";
  }
}
function Y9(t) {
  switch (t.mode) {
    case "trim":
    case "crop":
    case "mute":
      return `${Vx(t.start_ms)} → ${Vx(t.end_ms)}`;
    case "normalize":
      return `${t.target_lufs.toFixed(1)} LUFS`;
    case "speed":
      return `${t.factor.toFixed(2)}×`;
    case "fade_in":
      return `${t.duration_ms} ms in`;
    case "fade_out":
      return `${t.duration_ms} ms out`;
    case "gain":
      return `${t.gain_db >= 0 ? "+" : ""}${t.gain_db.toFixed(1)} dB`;
    case "eq3":
      return `${th(t.low_db)} / ${th(t.mid_db)} / ${th(t.high_db)}`;
    case "pitch_shift":
      return `${t.semitones >= 0 ? "+" : ""}${t.semitones.toFixed(1)} st`;
    case "silence_strip":
      return `${t.threshold_db.toFixed(0)} dB`;
    default:
      return "—";
  }
}
function th(t) {
  return `${t >= 0 ? "+" : ""}${t.toFixed(0)}`;
}
function Vx(t) {
  return !Number.isFinite(t) || t < 0 ? "0.00s" : `${(t / 1e3).toFixed(2)}s`;
}
var pc = "_1o3ytop0", nh = "_1o3ytop1", qx = "_1o3ytop2", G9 = "_1o3ytop3", K9 = "_1o3ytop4", X9 = "_1o3ytop5", Q9 = "_1o3ytop6", Z9 = "_1o3ytop7", gc = "_1o3ytop8", J9 = "_1o3ytop9", W9 = "_1o3ytopf", eI = "_1o3ytopg", tI = "_1o3ytoph", nI = "_1o3ytopi", aI = "_1o3ytopj", rI = "_1o3ytopk", sI = "_1t0zy2f0", iI = "_1t0zy2f1", lI = "_1t0zy2f2";
function oI({ content: t, children: a, delayMs: s = 350 }) {
  const [i, o] = g.useState(!1), u = g.useId(), f = g.useRef(null), m = g.useCallback(() => {
    f.current != null && (window.clearTimeout(f.current), f.current = null);
  }, []), y = g.useCallback(() => {
    m(), f.current = window.setTimeout(() => o(!0), s);
  }, [m, s]), p = g.useCallback(() => {
    m(), o(!1);
  }, [m]);
  if (g.useEffect(() => () => m(), [m]), g.useEffect(() => {
    if (!i) return;
    const v = (S) => {
      S.key === "Escape" && o(!1);
    };
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, [i]), !g.isValidElement(a))
    return /* @__PURE__ */ c.jsx(c.Fragment, { children: a });
  const b = {
    onMouseEnter: y,
    onMouseLeave: p,
    onFocus: y,
    onBlur: p,
    "aria-describedby": i ? u : void 0
  };
  return /* @__PURE__ */ c.jsxs("span", { className: sI, children: [
    g.cloneElement(a, b),
    i && /* @__PURE__ */ c.jsx("span", { role: "tooltip", id: u, className: lI, children: t })
  ] });
}
function vc({ label: t, content: a }) {
  return /* @__PURE__ */ c.jsx(oI, { content: a, children: /* @__PURE__ */ c.jsx("button", { type: "button", "aria-label": `What is ${t}?`, className: iI, children: "?" }) });
}
const Hx = -16;
function cI(t) {
  const {
    voiceAsset: a,
    deploymentId: s,
    affectedCharacterNames: i = [],
    onChainPersisted: o,
    onError: u
  } = t, f = a.durationMs ?? 0, m = g.useMemo(
    () => uI(a.audioArtifactRef),
    [a.audioArtifactRef]
  ), [y, p] = g.useState(() => ah(f)), [b, v] = g.useState(Zc), [S, w] = g.useState(!1), [j, C] = g.useState(null), [M, T] = g.useState(null), [O, R] = g.useState(!1), [N, P] = g.useState(!1), [Q, ee] = g.useState(!1), [A, I] = g.useState(null), [_, B] = g.useState([]), [J, Y] = g.useState(null), [X, ie] = g.useState([]), [k, q] = g.useState(!1), [$, W] = g.useState(null), [me, D] = g.useState(0), te = g.useRef(null), ne = g.useRef(null), G = g.useRef(null), U = g.useRef(null), ae = g.useRef(null), ce = g.useRef(0), ye = g.useMemo(
    () => y.ops.some((Se) => Se.mode === "normalize"),
    [y.ops]
  );
  g.useEffect(() => {
    const Se = ah(f);
    p(Se), v(K1(Se)), C(null), ee(!1), B([]), Y(null), ae.current = null;
  }, [a.voiceAssetId, f]);
  const Re = g.useCallback((Se) => {
    v(Se), p((Le) => G1(Le, Se));
  }, []);
  g.useEffect(() => {
    U.current?.abort();
    const Se = new AbortController();
    return U.current = Se, q(!0), W(null), wc(s, "voice_asset", a.voiceAssetId, 50, {
      signal: Se.signal
    }).then((Le) => {
      Se.signal.aborted || ie(Le.entries);
    }).catch((Le) => {
      if (Se.signal.aborted) return;
      const Fe = Le instanceof Error ? Le.message : "audit fetch failed";
      W(Fe);
    }).finally(() => {
      Se.signal.aborted || q(!1);
    }), () => Se.abort();
  }, [s, a.voiceAssetId, me]), g.useEffect(() => () => {
    M && URL.revokeObjectURL(M);
  }, [M]), g.useEffect(() => () => {
    ne.current?.abort(), G.current?.abort(), U.current?.abort();
  }, []);
  const ot = y.ops.find((Se) => Se.mode === "trim"), Ne = y.ops.find((Se) => Se.mode === "normalize"), We = ot?.start_ms ?? 0, Be = ot?.end_ms ?? Math.max(1, f), Pe = g.useCallback((Se, Le) => {
    p(
      (Fe) => Fx(
        Fe,
        "trim",
        (rt) => ({
          ...rt,
          mode: "trim",
          start_ms: Math.max(0, Math.floor(Se)),
          end_ms: Math.max(Math.floor(Se) + 1, Math.floor(Le))
        })
      )
    );
  }, []), sn = g.useCallback(
    (Se) => Pe(Se, Be),
    [Be, Pe]
  ), qt = g.useCallback(
    (Se) => Pe(We, Se),
    [We, Pe]
  ), Mt = g.useCallback((Se) => {
    p((Le) => {
      const Fe = Le.ops.filter((rt) => rt.mode !== "normalize");
      if (Se) {
        const rt = {
          id: An(),
          mode: "normalize",
          target_lufs: Hx
        };
        return { ...Le, ops: [...Fe, rt] };
      }
      return { ...Le, ops: Fe };
    });
  }, []), Ce = g.useCallback(
    (Se) => {
      const Le = y.ops.findIndex((xt) => xt.id === Se);
      if (Le === -1) return;
      const Fe = y.ops[Le];
      if (!Fe) return;
      const rt = [...y.ops.slice(0, Le), ...y.ops.slice(Le + 1)];
      p({ ...y, ops: rt }), B((xt) => [...xt, { op: Fe, index: Le }]);
    },
    [y]
  ), Ve = g.useCallback(() => {
    const Se = _[_.length - 1];
    if (!Se) return;
    const Le = Math.min(Se.index, y.ops.length), Fe = [...y.ops.slice(0, Le), Se.op, ...y.ops.slice(Le)];
    p({ ...y, ops: Fe }), B(_.slice(0, -1));
  }, [y, _]), dt = g.useCallback(() => {
    const Se = O1(y, f);
    return Se ? (C(Se.message), !1) : (C(null), !0);
  }, [y, f]), At = g.useCallback(async () => {
    if (!dt() || O) return;
    ne.current?.abort();
    const Se = new AbortController();
    ne.current = Se;
    const Le = ++ce.current;
    P(!0);
    try {
      const Fe = await FR(a.voiceAssetId, s, y, {
        signal: Se.signal
      });
      if (Se.signal.aborted || Le !== ce.current) return;
      M && URL.revokeObjectURL(M);
      const rt = URL.createObjectURL(Fe);
      T(rt), ee(!0), requestAnimationFrame(() => te.current?.play().catch(() => {
      }));
    } catch (Fe) {
      if (Se.signal.aborted) return;
      const rt = Fe instanceof Error ? Fe.message : "preview failed";
      C(rt), u(rt);
    } finally {
      Se.signal.aborted || P(!1);
    }
  }, [dt, O, a.voiceAssetId, s, y, M, u]), Xe = g.useCallback(async () => {
    if (!dt() || N || O) return;
    if (i.length > 1) {
      const Le = i.join(", ");
      if (!window.confirm(
        `This voice asset is referenced by ${i.length} characters: ${Le}.

Applying this edit chain will affect every line they speak in the next batch.

Continue?`
      )) return;
    }
    ne.current?.abort(), G.current?.abort();
    const Se = new AbortController();
    G.current = Se, R(!0);
    try {
      const Le = ae.current ?? void 0, Fe = await z1(
        a.voiceAssetId,
        s,
        Le ? { chain: y, digest_before: Le } : { chain: y },
        { signal: Se.signal }
      );
      if (Se.signal.aborted) return;
      ae.current = Fe.chain_digest, Y(Fe.chain_digest), C(null), I(Fe.measured_lufs ?? null), B([]), o(Fe), D((rt) => rt + 1);
    } catch (Le) {
      if (Se.signal.aborted) return;
      const Fe = Le instanceof ti;
      Le instanceof ti && (ae.current = Le.currentDigest || null);
      const rt = Fe ? "Edit chain has changed in another tab. Reload to continue." : Le instanceof Error ? Le.message : "apply failed";
      C(rt), u(rt);
    } finally {
      Se.signal.aborted || R(!1);
    }
  }, [
    dt,
    N,
    O,
    i,
    a.voiceAssetId,
    s,
    y,
    o,
    u
  ]), at = g.useCallback(() => {
    ne.current?.abort(), p(ah(f)), C(null), I(null), ee(!1), B([]), D((Se) => Se + 1), M && (URL.revokeObjectURL(M), T(null));
  }, [f, M]), vt = g.useCallback((Se) => {
    p(
      (Le) => Fx(
        Le,
        "normalize",
        (Fe) => ({
          ...Fe,
          mode: "normalize",
          target_lufs: Se
        })
      )
    );
  }, []);
  return /* @__PURE__ */ c.jsxs($w, { variant: "standalone", children: [
    /* @__PURE__ */ c.jsx(
      Uw,
      {
        title: `Edit · ${a.displayName}`,
        meta: `Source · ${yc(f)}`
      }
    ),
    /* @__PURE__ */ c.jsx(
      Ow,
      {
        audioUrl: m,
        durationMs: Math.max(1, f),
        startMs: We,
        endMs: Be,
        onChangeStart: sn,
        onChangeEnd: qt
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: pc, children: [
      /* @__PURE__ */ c.jsxs("span", { className: nh, children: [
        /* @__PURE__ */ c.jsx("span", { children: "Trim region" }),
        /* @__PURE__ */ c.jsx(
          vc,
          {
            label: "trim",
            content: "Cuts the start and end of the clip so only the middle plays. Non-destructive — drag the handles on the waveform to change it later, or remove the trim op entirely."
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: qx, children: [
        yc(We),
        " → ",
        yc(Be),
        " · ",
        yc(Be - We)
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Z9, children: [
      /* @__PURE__ */ c.jsxs("div", { className: gc, children: [
        /* @__PURE__ */ c.jsxs("span", { className: pc, children: [
          /* @__PURE__ */ c.jsxs("span", { className: nh, children: [
            /* @__PURE__ */ c.jsx("span", { children: "Normalize loudness" }),
            /* @__PURE__ */ c.jsx(
              vc,
              {
                label: "loudness normalization",
                content: "Rescales the whole clip so it lands on a target perceived loudness (LUFS — the broadcast / streaming standard). −16 LUFS is a comfortable spoken-word level; lower numbers are louder."
              }
            )
          ] }),
          ye && Ne && /* @__PURE__ */ c.jsxs("span", { className: W9, children: [
            "target ",
            Ne.target_lufs.toFixed(1),
            " LUFS",
            A !== null && ` · measured ${A.toFixed(1)}`
          ] })
        ] }),
        /* @__PURE__ */ c.jsxs("label", { className: J9, children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              type: "checkbox",
              checked: ye,
              onChange: (Se) => Mt(Se.currentTarget.checked),
              "aria-label": "Toggle loudness normalization"
            }
          ),
          /* @__PURE__ */ c.jsxs("span", { children: [
            "Target ",
            Hx.toFixed(0),
            " LUFS (broadcast-friendly)"
          ] })
        ] }),
        ye && Ne && /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "range",
            className: tI,
            min: -30,
            max: -6,
            step: 0.5,
            value: Ne.target_lufs,
            onChange: (Se) => vt(Number(Se.currentTarget.value)),
            "aria-label": "Target LUFS"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: gc, children: [
        /* @__PURE__ */ c.jsxs("span", { className: pc, children: [
          /* @__PURE__ */ c.jsxs("span", { className: nh, children: [
            /* @__PURE__ */ c.jsx("span", { children: "Operations" }),
            /* @__PURE__ */ c.jsx(
              vc,
              {
                label: "operations",
                content: "The ordered list of edits applied to this voice asset. They run top-to-bottom each time the clip is rendered. Click × on any row to remove it."
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: qx, children: y.ops.length })
        ] }),
        /* @__PURE__ */ c.jsx(P9, { chain: y, onRemoveOp: Ce })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: gc, children: [
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: G9,
            onClick: () => w((Se) => !Se),
            "aria-expanded": S,
            children: [
              /* @__PURE__ */ c.jsx("span", { className: K9, "aria-hidden": "true", children: S ? "▾" : "▸" }),
              /* @__PURE__ */ c.jsx("span", { children: "Advanced effects" }),
              /* @__PURE__ */ c.jsx("span", { className: X9, children: "gain · EQ · pitch · fade · silence trim" }),
              /* @__PURE__ */ c.jsx(
                vc,
                {
                  label: "advanced effects",
                  content: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                    "Fine-tune the voice without re-recording.",
                    /* @__PURE__ */ c.jsx("br", {}),
                    /* @__PURE__ */ c.jsx("strong", { children: "Gain" }),
                    ": makes the whole clip louder/quieter.",
                    /* @__PURE__ */ c.jsx("br", {}),
                    /* @__PURE__ */ c.jsx("strong", { children: "EQ" }),
                    ": boosts low (bass), mid (vowels), or high (consonants) bands.",
                    /* @__PURE__ */ c.jsx("br", {}),
                    /* @__PURE__ */ c.jsx("strong", { children: "Pitch" }),
                    ": shifts the perceived voice up/down in semitones.",
                    /* @__PURE__ */ c.jsx("br", {}),
                    /* @__PURE__ */ c.jsx("strong", { children: "Fade" }),
                    ": smooth volume ramp at the start/end (no clicks).",
                    /* @__PURE__ */ c.jsx("br", {}),
                    /* @__PURE__ */ c.jsx("strong", { children: "Silence trim" }),
                    ": removes quiet gaps below a dB threshold."
                  ] })
                }
              )
            ]
          }
        ),
        S && /* @__PURE__ */ c.jsx(
          rm,
          {
            state: b,
            onChange: Re,
            supportsSynthSpeed: !1
          }
        )
      ] }),
      J && /* @__PURE__ */ c.jsx("div", { className: gc, children: /* @__PURE__ */ c.jsxs("span", { className: pc, children: [
        /* @__PURE__ */ c.jsx("span", { children: "Chain digest" }),
        /* @__PURE__ */ c.jsxs("span", { className: Q9, title: J, children: [
          J.slice(0, 12),
          "…"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ c.jsxs(Bw, { children: [
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "secondary",
          onClick: () => void At(),
          disabled: N || O,
          loading: N,
          children: N ? "Rendering preview…" : "Preview"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          onClick: () => void Xe(),
          disabled: O || N,
          loading: O,
          children: O ? "Applying…" : "Apply"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Ze,
        {
          variant: "ghost",
          onClick: at,
          disabled: O || N,
          children: "Reset"
        }
      ),
      _.length > 0 && /* @__PURE__ */ c.jsxs(
        Ze,
        {
          variant: "ghost",
          size: "sm",
          onClick: Ve,
          disabled: O || N,
          "data-testid": "undo-last-removal",
          "aria-label": "Undo last removal",
          children: [
            "Undo last removal (",
            _.length,
            ")"
          ]
        }
      ),
      Q && /* @__PURE__ */ c.jsx(
        "span",
        {
          className: rI,
          "data-testid": "preview-consumed-hint",
          role: "note",
          "aria-live": "polite",
          children: "Preview again after edits to verify before applying"
        }
      )
    ] }),
    M && // biome-ignore lint/a11y/useMediaCaption: synthesised speech preview, no captions track
    /* @__PURE__ */ c.jsx(
      "audio",
      {
        ref: te,
        src: M,
        controls: !0,
        className: eI,
        "aria-label": "Edit preview"
      }
    ),
    j && /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: j }),
    /* @__PURE__ */ c.jsxs("details", { className: nI, children: [
      /* @__PURE__ */ c.jsxs("summary", { className: aI, children: [
        "Edit history",
        X.length > 0 ? ` · ${X.length}` : ""
      ] }),
      /* @__PURE__ */ c.jsx(
        L9,
        {
          entries: X,
          loading: k,
          error: $
        }
      )
    ] })
  ] });
}
function ah(t) {
  return t <= 0 ? { version: 1, ops: [] } : { version: 1, ops: [{
    id: An(),
    mode: "trim",
    start_ms: 0,
    end_ms: t
  }] };
}
function Fx(t, a, s) {
  const i = t.ops.findIndex((u) => u.mode === a);
  if (i === -1) {
    const u = { id: An(), mode: a };
    return { ...t, ops: [...t.ops, s(u)] };
  }
  const o = [...t.ops];
  return o[i] = s(o[i]), { ...t, ops: o };
}
function yc(t) {
  return !Number.isFinite(t) || t < 0 ? "0.0s" : t < 1e3 ? `${Math.round(t)} ms` : `${(Math.round(t / 100) / 10).toFixed(1)}s`;
}
function uI(t) {
  return t.startsWith("http://") || t.startsWith("https://") || t.startsWith("/") ? t : `/api/v1/artifacts/${encodeURIComponent(t)}`;
}
var dI = "go9vi12", fI = "go9vi13", hI = "go9vi14", mI = "go9vi15", pI = "go9vi16", gI = "go9vi17", vI = "go9vi18", yI = "go9vi19", bI = "go9vi1a", xI = "go9vi1b go9vi1a", SI = "go9vi1c", wI = "go9vi1d", jI = "go9vi1e", EI = "go9vi1f", NI = "go9vi1g", CI = "go9vi1h", TI = "go9vi1i", RI = "go9vi1j", Px = "go9vi1k", _I = "go9vi1l", MI = "go9vi1m", AI = "go9vi1n", Hc = "go9vi1o", kI = "go9vi1q", DI = "go9vi1r go9vi1q", zI = "go9vi1s go9vi1q", OI = "go9vi1t", LI = "go9vi1u", $I = "go9vi1v", UI = "go9vi1w", Iw = "go9vi1x", BI = "go9vi1y", II = "go9vi1z", VI = "go9vi110 go9vi1o", qI = "go9vi111", HI = "go9vi112", FI = "go9vi113", PI = "go9vi114", YI = "go9vi115", GI = "go9vi116";
function KI() {
  const { deployment: t, mappings: a, voiceAssets: s } = _l(), i = si(), [o, u] = g.useState(a), [f, m] = g.useState(s), [y, p] = g.useState(
    a[0]?.mappingId ?? null
  ), [b, v] = g.useState(""), [S, w] = g.useState(null), [j, C] = g.useState(null), [M, T] = g.useState(null), [O, R] = g.useState(null), [N, P] = g.useState(0), Q = g.useCallback(() => {
    i(`/${t.deploymentId}/recipe`);
  }, [i, t.deploymentId]), ee = g.useCallback((G) => {
    R(G), window.setTimeout(() => {
      R((U) => U === G ? null : U);
    }, 1600);
  }, []), A = g.useMemo(() => {
    const G = /* @__PURE__ */ new Map();
    for (const U of f) G.set(U.voiceAssetId, U);
    return G;
  }, [f]), I = g.useMemo(() => {
    const G = b.trim().toLowerCase();
    return G ? o.filter((U) => U.characterName.toLowerCase().includes(G)) : o;
  }, [o, b]), _ = g.useMemo(
    () => o.find((G) => G.mappingId === y) ?? null,
    [o, y]
  );
  g.useEffect(() => {
    u(a), m(s), p(a[0]?.mappingId ?? null);
  }, [a, s]), g.useEffect(() => {
    if (!j) return;
    const G = setTimeout(() => C(null), 2600);
    return () => clearTimeout(G);
  }, [j]);
  const B = g.useCallback(async () => {
    const G = await ei(t.deploymentId);
    m(G.voiceAssets);
  }, [t.deploymentId]), J = g.useCallback(
    (G) => {
      u(
        (U) => U.map((ae) => ae.mappingId === y ? { ...ae, ...G } : ae)
      );
    },
    [y]
  ), Y = g.useCallback(
    async (G) => {
      if (!_) return;
      const U = _;
      try {
        const ae = await Qs(t.deploymentId, _.mappingId, G);
        u((ce) => ce.map((ye) => ye.mappingId === ae.mappingId ? ae : ye)), Object.prototype.hasOwnProperty.call(G, "characterName") && ee(ae.mappingId);
      } catch (ae) {
        u(
          (ce) => ce.map((ye) => ye.mappingId === U.mappingId ? U : ye)
        ), w(yr(ae));
      }
    },
    [_, t.deploymentId, ee]
  ), X = g.useCallback(async () => {
    const G = f[0];
    if (!G) {
      w("Upload a voice asset first so the mapping has a speaker reference.");
      return;
    }
    try {
      const U = t7(o), ae = await Wh(t.deploymentId, {
        characterName: U,
        speakerVoiceAssetId: G.voiceAssetId
      });
      u((ce) => [...ce, ae]), p(ae.mappingId), P((ce) => ce + 1);
    } catch (U) {
      w(yr(U));
    }
  }, [t.deploymentId, f, o]), ie = g.useCallback(() => {
    _ && T({ id: _.mappingId, name: _.characterName });
  }, [_]), k = g.useCallback(async () => {
    if (!M) return;
    const { id: G, name: U } = M;
    T(null);
    try {
      await A1(t.deploymentId, G), u((ae) => ae.filter((ce) => ce.mappingId !== G)), p(null), C(`Mapping for ${U} deactivated.`);
    } catch (ae) {
      w(yr(ae));
    }
  }, [t.deploymentId, M]), q = g.useCallback(
    async (G, U, ae) => {
      try {
        const ce = await Mc(t.deploymentId, G, U, ae);
        return m((ye) => [ce, ...ye]), C(`${ce.displayName} uploaded.`), ce;
      } catch (ce) {
        return w(yr(ce)), null;
      }
    },
    [t.deploymentId]
  ), $ = g.useCallback(async () => {
    try {
      const G = await RT(t.deploymentId);
      i7(G, `${t.deploymentId}-mappings.json`), C("Mappings exported to JSON.");
    } catch (G) {
      w(yr(G));
    }
  }, [t.deploymentId]), W = g.useCallback(
    async (G, U) => {
      try {
        const ae = await _T(
          t.deploymentId,
          G.mappings,
          U
        );
        C(
          `Imported ${ae.created.length} • skipped ${ae.skipped.length} • replaced ${ae.replaced.length}.`
        );
        const ce = await ei(t.deploymentId);
        m(ce.voiceAssets);
      } catch (ae) {
        w(yr(ae));
      }
    },
    [t.deploymentId]
  ), me = g.useCallback(
    async (G) => {
      if (await B(), _ && G.chain_digest)
        try {
          const U = await Qs(t.deploymentId, _.mappingId, {
            voiceAssetChainDigest: G.chain_digest
          });
          u(
            (ae) => ae.map((ce) => ce.mappingId === U.mappingId ? U : ce)
          );
        } catch (U) {
          w(yr(U));
        }
      C("Edit applied.");
    },
    [B, _, t.deploymentId]
  ), D = g.useCallback((G) => {
    w(G);
  }, []), te = g.useCallback(
    async (G, U) => {
      if (!_) return null;
      const ae = G.trim() || `[${_.characterName}] This is a test of the voice.`;
      try {
        return { runId: (await LT(t.deploymentId, {
          line: ae,
          outputFormat: U
        })).runId };
      } catch (ce) {
        return w(yr(ce)), null;
      }
    },
    [t.deploymentId, _]
  ), ne = f.length === 1 ? "voice" : "voices";
  return /* @__PURE__ */ c.jsxs("div", { className: dI, children: [
    /* @__PURE__ */ c.jsxs("aside", { className: fI, "aria-labelledby": "mapping-sidebar-heading", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: hI,
          onClick: Q,
          children: "← Back to recipe"
        }
      ),
      /* @__PURE__ */ c.jsxs("header", { className: mI, children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h1", { id: "mapping-sidebar-heading", className: pI, children: "Cast" }),
          /* @__PURE__ */ c.jsxs("span", { className: gI, children: [
            o.length,
            " active · ",
            f.length,
            " ",
            ne
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(Ze, { variant: "primary", size: "sm", onClick: X, children: "+ Add" })
      ] }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "search",
          className: vI,
          placeholder: "Search characters",
          value: b,
          onChange: (G) => v(G.currentTarget.value),
          "aria-label": "Search characters"
        }
      ),
      /* @__PURE__ */ c.jsx(e7, { onExport: $, onImport: W, onParseError: w }),
      /* @__PURE__ */ c.jsx("div", { className: yI, children: I.length === 0 ? /* @__PURE__ */ c.jsx(
        Xc,
        {
          title: "No mappings yet.",
          hint: "Click + Add to create one."
        }
      ) : I.map((G) => {
        const U = A.get(G.speakerVoiceAssetId), ae = G.mappingId === y;
        return /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: ae ? xI : bI,
            onClick: () => p(G.mappingId),
            "aria-pressed": ae,
            "data-testid": "mapping-row",
            children: [
              /* @__PURE__ */ c.jsx("span", { className: SI, "aria-hidden": "true", children: n7(G.characterName) }),
              /* @__PURE__ */ c.jsxs("span", { className: wI, children: [
                /* @__PURE__ */ c.jsx("span", { className: jI, children: G.characterName }),
                /* @__PURE__ */ c.jsx("span", { className: EI, children: U?.displayName ?? "no voice" })
              ] })
            ]
          },
          G.mappingId
        );
      }) })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { className: NI, "aria-label": "Mapping detail", children: [
      /* @__PURE__ */ c.jsx(Nm, { features: _m, children: /* @__PURE__ */ c.jsx(fw, { children: j && /* @__PURE__ */ c.jsx(
        Rm.div,
        {
          className: BI,
          initial: { opacity: 0, y: -6 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -6 },
          role: "status",
          children: j
        },
        j
      ) }) }),
      S && /* @__PURE__ */ c.jsx(Fn, { severity: "error", children: S }),
      M && /* @__PURE__ */ c.jsxs(Fn, { severity: "warning", children: [
        /* @__PURE__ */ c.jsxs("span", { style: { flex: 1 }, children: [
          "Deactivate mapping for ",
          M.name,
          "?"
        ] }),
        /* @__PURE__ */ c.jsx(Ze, { variant: "danger", size: "sm", onClick: () => void k(), children: "Delete" }),
        /* @__PURE__ */ c.jsx(Ze, { variant: "ghost", size: "sm", onClick: () => T(null), children: "Cancel" })
      ] }),
      _ ? /* @__PURE__ */ c.jsx(
        QI,
        {
          deploymentId: t.deploymentId,
          mapping: _,
          voiceAssets: f,
          allMappings: o,
          onNameChange: (G) => {
            J({ characterName: G });
          },
          onNameSave: (G) => {
            const U = G.trim();
            U && Y({ characterName: U });
          },
          savedHint: O === _.mappingId,
          autoFocusNonce: N,
          onSpeakerChange: (G) => {
            J({ speakerVoiceAssetId: G }), Y({ speakerVoiceAssetId: G });
          },
          onDelete: ie,
          onUploadVoice: async (G, U, ae) => {
            const ce = await q(G, U, ae);
            return ce && ae === "speaker" && (J({ speakerVoiceAssetId: ce.voiceAssetId }), Y({ speakerVoiceAssetId: ce.voiceAssetId })), await B(), ce;
          },
          onTestLine: te,
          onEditChainPersisted: me,
          onEditError: D
        },
        _.mappingId
      ) : /* @__PURE__ */ c.jsx(
        XI,
        {
          voiceCount: f.length,
          onUploadVoice: async (G) => {
            await q(G, G.name.replace(/\..+$/, ""), "speaker");
          }
        }
      )
    ] })
  ] });
}
function XI({ voiceCount: t, onUploadVoice: a }) {
  return t === 0 ? /* @__PURE__ */ c.jsxs(Ia, { density: "airy", elevation: "raised", "aria-labelledby": "onboarding-heading", children: [
    /* @__PURE__ */ c.jsxs("div", { className: FI, children: [
      /* @__PURE__ */ c.jsx("p", { className: ts, children: "01 / Onboarding" }),
      /* @__PURE__ */ c.jsx("h2", { id: "onboarding-heading", className: PI, children: "Upload your first voice" }),
      /* @__PURE__ */ c.jsxs("p", { className: YI, children: [
        "EmotionTTS clones the voice from a short audio sample (5–30 s clean mp3 or wav). Drop one in below, then click ",
        /* @__PURE__ */ c.jsx("strong", { children: "+ Add" }),
        " on the left to map a character to it."
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      Vw,
      {
        label: "Drop or click to upload your first voice (mp3 / wav)",
        onFile: async (s) => (await a(s), null)
      }
    )
  ] }) : /* @__PURE__ */ c.jsx(Ia, { density: "airy", children: /* @__PURE__ */ c.jsx(
    Xc,
    {
      title: "No character selected.",
      hint: "Pick one on the left or + Add"
    }
  ) });
}
function QI(t) {
  const { mapping: a, voiceAssets: s, allMappings: i } = t, o = s.find((T) => T.voiceAssetId === a.speakerVoiceAssetId) ?? null, u = g.useMemo(
    () => i.filter(
      (T) => T.isActive && T.speakerVoiceAssetId === a.speakerVoiceAssetId
    ).map((T) => T.characterName),
    [i, a.speakerVoiceAssetId]
  ), [f, m] = g.useState(""), [y, p] = g.useState("mp3"), [b, v] = g.useState("idle"), [S, w] = g.useState(null), j = g.useRef(!1), C = g.useRef(null);
  g.useEffect(() => (j.current = !1, () => {
    j.current = !0;
  }), []), g.useEffect(() => {
    if (t.autoFocusNonce === 0) return;
    const T = C.current;
    T && (T.focus(), T.select());
  }, [t.autoFocusNonce]);
  const M = g.useCallback(async () => {
    j.current = !1, v("running"), w(null);
    const T = await t.onTestLine(f, y);
    if (j.current) return;
    if (!T) {
      v("error"), w("Failed to enqueue test-line run.");
      return;
    }
    const { runId: O } = T;
    for (let R = 0; R < 60; R += 1) {
      if (await new Promise((N) => setTimeout(N, 500)), j.current) return;
      try {
        const N = await em(t.deploymentId, O);
        if (j.current) return;
        if (N.status === "completed") {
          v("done");
          return;
        }
        if (N.status === "failed" || N.status === "cancelled") {
          v("error"), w(`Run ${N.status}.`);
          return;
        }
      } catch (N) {
        if (j.current) return;
        v("error"), w(N instanceof Error ? N.message : "unknown error");
        return;
      }
    }
    j.current || (v("error"), w("test-line timed out after 30s"));
  }, [t.onTestLine, t.deploymentId, f, y]);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("header", { className: CI, children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("p", { className: ts, children: "Character" }),
        /* @__PURE__ */ c.jsx("h2", { className: TI, children: a.characterName })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: Iw, children: /* @__PURE__ */ c.jsx(Ze, { variant: "danger", size: "sm", onClick: t.onDelete, children: "Deactivate" }) })
    ] }),
    /* @__PURE__ */ c.jsxs(
      Ia,
      {
        tone: "muted",
        density: "compact",
        elevation: "none",
        className: II,
        "aria-label": "Test line synthesis",
        children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              type: "text",
              className: VI,
              placeholder: `[${a.characterName}] This is a test of the voice.`,
              value: f,
              onChange: (T) => m(T.currentTarget.value),
              "aria-label": "Test-line text",
              disabled: b === "running"
            }
          ),
          /* @__PURE__ */ c.jsxs(
            "select",
            {
              className: Hc,
              value: y,
              onChange: (T) => p(T.currentTarget.value),
              "aria-label": "Test-line output format",
              disabled: b === "running",
              children: [
                /* @__PURE__ */ c.jsx("option", { value: "mp3", children: "mp3" }),
                /* @__PURE__ */ c.jsx("option", { value: "wav", children: "wav" }),
                /* @__PURE__ */ c.jsx("option", { value: "flac", children: "flac" })
              ]
            }
          ),
          /* @__PURE__ */ c.jsx(
            Ze,
            {
              variant: "primary",
              size: "sm",
              onClick: () => void M(),
              disabled: b === "running",
              children: b === "running" ? "Synthesising…" : "Test this line"
            }
          ),
          b === "done" && /* @__PURE__ */ c.jsx(Nr, { tone: "success", children: "Synthesised — see host logs for output path." }),
          b === "error" && S && /* @__PURE__ */ c.jsx(Nr, { tone: "danger", children: S })
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: RI, children: [
      /* @__PURE__ */ c.jsxs(Ia, { density: "comfortable", "aria-labelledby": "identity-heading", children: [
        /* @__PURE__ */ c.jsx("h3", { id: "identity-heading", className: ts, children: "01 / Identity" }),
        /* @__PURE__ */ c.jsxs("label", { className: AI, children: [
          /* @__PURE__ */ c.jsxs("span", { className: _I, children: [
            /* @__PURE__ */ c.jsx("span", { className: Px, children: "Character name" }),
            t.savedHint && /* @__PURE__ */ c.jsx(
              "span",
              {
                className: MI,
                role: "status",
                "aria-live": "polite",
                children: "✓ Saved"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              ref: C,
              className: Hc,
              value: a.characterName,
              onChange: (T) => t.onNameChange(T.currentTarget.value),
              onBlur: (T) => t.onNameSave(T.currentTarget.value),
              onKeyDown: (T) => {
                T.key === "Enter" && (T.preventDefault(), T.currentTarget.blur());
              },
              placeholder: "Type a name and press Enter"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(Ia, { density: "comfortable", "aria-labelledby": "voice-heading", children: [
        /* @__PURE__ */ c.jsx("h3", { id: "voice-heading", className: ts, children: "02 / Voice Reference" }),
        /* @__PURE__ */ c.jsx("span", { className: Px, children: "Speaker reference" }),
        /* @__PURE__ */ c.jsx(
          ZI,
          {
            value: a.speakerVoiceAssetId,
            voices: s,
            onChange: t.onSpeakerChange
          }
        ),
        o && /* @__PURE__ */ c.jsx(JI, { voice: o }),
        /* @__PURE__ */ c.jsx(
          Vw,
          {
            label: o ? "Replace speaker audio" : "Drop or click to upload speaker audio",
            onFile: (T) => t.onUploadVoice(T, T.name.replace(/\..+$/, ""), "speaker")
          }
        ),
        o && /* @__PURE__ */ c.jsx(
          cI,
          {
            voiceAsset: o,
            deploymentId: t.deploymentId,
            affectedCharacterNames: u,
            onChainPersisted: t.onEditChainPersisted,
            onError: t.onEditError
          }
        )
      ] })
    ] })
  ] });
}
function ZI({
  value: t,
  voices: a,
  onChange: s
}) {
  return /* @__PURE__ */ c.jsxs(
    "select",
    {
      className: Hc,
      value: t,
      onChange: (i) => s(i.currentTarget.value),
      "aria-label": "Speaker reference voice",
      children: [
        a.length === 0 && /* @__PURE__ */ c.jsx("option", { value: "", children: "— upload a voice first —" }),
        a.map((i) => /* @__PURE__ */ c.jsx("option", { value: i.voiceAssetId, children: i.displayName }, i.voiceAssetId))
      ]
    }
  );
}
function JI({ voice: t }) {
  const a = a7(t.durationMs ?? null);
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { className: OI, children: [
      /* @__PURE__ */ c.jsx("span", { children: t.displayName }),
      /* @__PURE__ */ c.jsx("span", { children: t.kind }),
      t.durationMs != null && /* @__PURE__ */ c.jsx("span", { children: r7(t.durationMs) }),
      t.sampleRate && /* @__PURE__ */ c.jsxs("span", { children: [
        t.sampleRate,
        " Hz"
      ] })
    ] }),
    t.durationMs != null && /* @__PURE__ */ c.jsxs("div", { className: LI, children: [
      /* @__PURE__ */ c.jsx("div", { className: $I, children: /* @__PURE__ */ c.jsx(Nm, { features: _m, children: /* @__PURE__ */ c.jsx(
        Rm.div,
        {
          className: UI,
          initial: { width: 0 },
          animate: {
            width: `${Math.min(100, t.durationMs / 6e4 * 100)}%`
          },
          transition: { duration: 0.35 }
        }
      ) }) }),
      a && /* @__PURE__ */ c.jsx(Nr, { tone: a.level === "warn" ? "warning" : "danger", children: a.message })
    ] }),
    /* @__PURE__ */ c.jsx(WI, { seed: t.contentSha256 })
  ] });
}
function WI({ seed: t }) {
  const a = g.useMemo(() => s7(t, 48), [t]);
  return /* @__PURE__ */ c.jsx("div", { className: qI, "aria-hidden": "true", children: a.map((s, i) => /* @__PURE__ */ c.jsx(
    "span",
    {
      className: HI,
      style: { height: `${Math.max(6, s * 100)}%` }
    },
    `${t}-${i}`
  )) });
}
function Vw({
  label: t,
  onFile: a
}) {
  const [s, i] = g.useState(!1), [o, u] = g.useState(!1), f = g.useRef(null), m = g.useCallback(
    async (y) => {
      u(!0);
      try {
        await a(y);
      } finally {
        u(!1);
      }
    },
    [a]
  );
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: o ? zI : s ? DI : kI,
      onDragOver: (y) => {
        y.preventDefault(), i(!0);
      },
      onDragLeave: () => i(!1),
      onDrop: (y) => {
        y.preventDefault(), i(!1);
        const p = y.dataTransfer.files?.[0];
        p && m(p);
      },
      onClick: () => f.current?.click(),
      role: "button",
      tabIndex: 0,
      onKeyDown: (y) => {
        (y.key === "Enter" || y.key === " ") && (y.preventDefault(), f.current?.click());
      },
      "aria-busy": o,
      children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            ref: f,
            type: "file",
            accept: "audio/*",
            onChange: (y) => {
              const p = y.currentTarget.files?.[0];
              p && m(p), y.currentTarget.value = "";
            }
          }
        ),
        o ? "Uploading…" : t
      ]
    }
  );
}
function e7({
  onExport: t,
  onImport: a,
  onParseError: s
}) {
  const [i, o] = g.useState("error"), u = g.useRef(null);
  return /* @__PURE__ */ c.jsxs("div", { className: Iw, children: [
    /* @__PURE__ */ c.jsx(Ze, { variant: "secondary", size: "sm", onClick: t, children: "Export JSON" }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        ref: u,
        type: "file",
        accept: "application/json,.json",
        className: GI,
        "aria-hidden": "true",
        tabIndex: -1,
        onChange: async (f) => {
          const m = f.currentTarget.files?.[0];
          if (f.currentTarget.value = "", !!m)
            try {
              const y = await m.text(), p = JSON.parse(y);
              a(p, i);
            } catch {
              s("Import failed: file is not a valid JSON mapping bundle.");
            }
        }
      }
    ),
    /* @__PURE__ */ c.jsx(Ze, { variant: "secondary", size: "sm", onClick: () => u.current?.click(), children: "Import JSON" }),
    /* @__PURE__ */ c.jsxs(
      "select",
      {
        className: Hc,
        value: i,
        onChange: (f) => o(f.currentTarget.value),
        "aria-label": "Import conflict strategy",
        children: [
          /* @__PURE__ */ c.jsx("option", { value: "error", children: "Error on conflict" }),
          /* @__PURE__ */ c.jsx("option", { value: "skip", children: "Skip existing" }),
          /* @__PURE__ */ c.jsx("option", { value: "replace", children: "Replace existing" })
        ]
      }
    )
  ] });
}
function t7(t) {
  const a = new Set(t.map((i) => i.characterName.toLowerCase()));
  let s = 1;
  for (; a.has(`character ${s}`); ) s += 1;
  return `Character ${s}`;
}
function n7(t) {
  const a = t.trim().charAt(0);
  return a ? a.toUpperCase() : "?";
}
function a7(t) {
  return t == null ? null : t < 1e3 ? { level: "danger", message: "Clip is under 1 s — IndexTTS needs more reference." } : t > 6e4 ? {
    level: "danger",
    message: "Over 60 s — IndexTTS works best with 10–30 s clips."
  } : t > 3e4 ? { level: "warn", message: "Over 30 s — consider trimming for faster encoding." } : null;
}
function r7(t) {
  return t < 1e3 ? `${t} ms` : `${Math.round(t / 100) / 10}s`;
}
function s7(t, a) {
  const s = [];
  for (let i = 0; i < a; i += 1) {
    const o = t.charCodeAt(i % t.length);
    s.push((o * 31 + i * 7) % 100 / 100);
  }
  return s;
}
function i7(t, a) {
  const s = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(s), o = document.createElement("a");
  o.href = i, o.download = a, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL(i);
}
function yr(t) {
  return t instanceof ii || t instanceof Error ? t.message : "unknown error";
}
function l7() {
  return [
    {
      path: "/",
      loader: async () => {
        const { deployments: t } = await CT();
        return { deployments: t };
      },
      Component: fR
    },
    {
      path: "/:deploymentId",
      loader: async ({ params: t }) => {
        const a = Ps(t, "deploymentId");
        return DN(`/${a}/recipe`);
      }
    },
    {
      path: "/:deploymentId/recipe",
      loader: async ({ params: t }) => {
        const a = Ps(t, "deploymentId"), [s, { mappings: i }, { runs: o }] = await Promise.all([
          Zy(a),
          Jy(a),
          DT(a, { limit: 10 })
        ]);
        return { deployment: s, mappings: i, runs: o };
      },
      Component: LU
    },
    {
      path: "/:deploymentId/runs/:runId",
      loader: async ({ params: t }) => {
        const a = Ps(t, "deploymentId"), s = Ps(t, "runId");
        return { run: await em(a, s) };
      },
      Component: YB
    },
    {
      path: "/:deploymentId/mappings",
      loader: async ({ params: t }) => {
        const a = Ps(t, "deploymentId"), [s, { mappings: i }, { voiceAssets: o }] = await Promise.all([
          Zy(a),
          Jy(a),
          ei(a)
        ]);
        return { deployment: s, mappings: i, voiceAssets: o };
      },
      Component: KI
    },
    {
      path: "/:deploymentId/mappings/new",
      loader: ({ params: t, request: a }) => {
        const s = Ps(t, "deploymentId"), i = new URL(a.url);
        return {
          deploymentId: s,
          prefillCharacterName: i.searchParams.get("character") ?? ""
        };
      },
      Component: N9
    },
    {
      path: "/runtime/queue",
      Component: S9
    }
  ];
}
function Ps(t, a) {
  const s = t[a];
  if (!s)
    throw new Response(`Missing path parameter: ${a}`, { status: 400 });
  return s;
}
const Yx = "ext-actions-request", o7 = "ext-actions-declare", c7 = "ext-action-state", Gx = "ext-action-invoke", Lh = "emotion-tts:navigate", Ks = "emotion-tts.run", Kx = "emotion-tts.mappings", u7 = 4e3;
function d7(t, a) {
  let s = null, i = !1;
  const o = () => {
    const j = s?.badge ?? "not_installed";
    return f7(j, i);
  }, u = () => ({
    primary: o(),
    secondary: {
      id: Kx,
      label: "Mappings",
      icon: "tune",
      tone: "secondary",
      tooltip: "Manage character → voice mappings"
    }
  }), f = () => {
    t.dispatchEvent(
      new CustomEvent(o7, {
        detail: { actions: u() },
        bubbles: !1
      })
    );
  }, m = () => {
    t.dispatchEvent(
      new CustomEvent(c7, {
        detail: { action: o() },
        bubbles: !1
      })
    );
  }, y = () => f(), p = (j) => {
    const C = j.detail?.id;
    C === Ks ? b() : C === Kx && t.dispatchEvent(
      new CustomEvent(Lh, {
        detail: { path: `/${a}/mappings` },
        bubbles: !1
      })
    );
  }, b = async () => {
    const j = s?.badge ?? "not_installed", C = j === "ready" || j === "running" || j === "starting";
    i = !0, m();
    try {
      C ? await d2() : await u2(f2(), H1());
      try {
        s = await bl();
      } catch {
      }
    } catch {
    } finally {
      i = !1, m();
    }
  };
  t.addEventListener(Yx, y), t.addEventListener(Gx, p);
  let v = !1;
  const S = async () => {
    try {
      const j = await bl();
      if (v) return;
      s = j, m();
    } catch {
    }
  };
  S();
  const w = window.setInterval(() => void S(), u7);
  return f(), {
    dispose: () => {
      v = !0, window.clearInterval(w), t.removeEventListener(Yx, y), t.removeEventListener(Gx, p);
    }
  };
}
function f7(t, a) {
  const s = t === "ready" || t === "running" || t === "starting", i = t === "stopped" || t === "not_installed" || t === "failed";
  return a ? {
    id: Ks,
    label: s ? "Stopping…" : "Starting…",
    icon: s ? "stop" : "play_arrow",
    tone: "primary",
    state: "loading"
  } : t === "starting" || t === "installing" || t === "stopping" ? {
    id: Ks,
    label: I1(t),
    icon: "hourglass_top",
    tone: "primary",
    state: "loading"
  } : s ? {
    id: Ks,
    label: "Stop runtime",
    icon: "stop",
    tone: "primary",
    state: "idle",
    tooltip: "Stop the EmotionTTS worker"
  } : i ? {
    id: Ks,
    label: t === "not_installed" ? "Install / Start runtime" : "Start runtime",
    icon: "play_arrow",
    tone: "primary",
    state: "idle",
    tooltip: "Start the EmotionTTS worker for this deployment"
  } : {
    id: Ks,
    label: "Start runtime",
    icon: "play_arrow",
    tone: "primary",
    state: "idle"
  };
}
const $h = "emotion-tts-app", h7 = "ext-event", Xx = "emotion-tts-stylesheet", Qx = ["accent", "density", "card"];
function m7(t) {
  if (!(typeof document > "u" || !document.body))
    return document.body.dataset[t];
}
function p7() {
  if (typeof document > "u" || document.getElementById(Xx)) return;
  const t = new URL("./emotion-tts.css", import.meta.url).href, a = document.createElement("link");
  a.id = Xx, a.rel = "stylesheet", a.href = t, document.head.appendChild(a);
}
p7();
class g7 extends HTMLElement {
  root = null;
  ctx = null;
  observer = null;
  actionBridge = null;
  actionBridgeDeploymentId = null;
  router = null;
  navigateListener = null;
  static get observedAttributes() {
    return ["route", "deployment-id"];
  }
  connectedCallback() {
    this.root = rN.createRoot(this), this.syncTweaksFromBody(), this.observeBodyTweaks(), this.installNavigateListener(), this.paint(), this.refreshActionBridge();
  }
  attributeChangedCallback() {
    this.paint(), this.refreshActionBridge();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null, this.observer?.disconnect(), this.observer = null, this.actionBridge?.dispose(), this.actionBridge = null, this.actionBridgeDeploymentId = null, this.navigateListener && (this.removeEventListener(Lh, this.navigateListener), this.navigateListener = null), this.router = null;
  }
  refreshActionBridge() {
    const a = this.getAttribute("deployment-id");
    a && a !== this.actionBridgeDeploymentId ? (this.actionBridge?.dispose(), this.actionBridge = d7(this, a), this.actionBridgeDeploymentId = a) : !a && this.actionBridge && (this.actionBridge.dispose(), this.actionBridge = null, this.actionBridgeDeploymentId = null);
  }
  installNavigateListener() {
    if (this.navigateListener) return;
    const a = (s) => {
      const i = s.detail?.path;
      i && this.router && this.router.navigate(i);
    };
    this.navigateListener = a, this.addEventListener(Lh, a);
  }
  syncTweaksFromBody() {
    for (const a of Qx) {
      const s = m7(a);
      s === void 0 ? delete this.dataset[a] : this.dataset[a] !== s && (this.dataset[a] = s);
    }
  }
  observeBodyTweaks() {
    typeof MutationObserver > "u" || !document.body || (this.observer && this.observer.disconnect(), this.observer = new MutationObserver(() => this.syncTweaksFromBody()), this.observer.observe(document.body, {
      attributes: !0,
      attributeFilter: Qx.map((a) => `data-${a}`)
    }));
  }
  set hostContext(a) {
    this.ctx = a, this.paint();
  }
  get hostContext() {
    return this.ctx;
  }
  paint() {
    if (!this.root || !this.isConnected) return;
    const a = this.resolveInitialEntry(), s = IC(l7(), { initialEntries: [a] });
    this.router = s, this.root.render(
      /* @__PURE__ */ c.jsx(g.StrictMode, { children: /* @__PURE__ */ c.jsx(qC, { router: s }) })
    );
  }
  resolveInitialEntry() {
    const a = this.getAttribute("route");
    if (a && a.length > 0) return a;
    const s = this.getAttribute("deployment-id");
    return s && s.length > 0 ? `/${s}/recipe` : "/";
  }
  emitHostEvent(a, s) {
    this.dispatchEvent(
      new CustomEvent(h7, {
        detail: { topic: a, payload: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
}
function v7() {
  typeof customElements > "u" || customElements.get($h) || customElements.define($h, g7);
}
typeof customElements < "u" && !customElements.get($h) && v7();
export {
  v7 as register
};
//# sourceMappingURL=emotion-tts.js.map
