function JE(t, a) {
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
function e1(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var mf = { exports: {} }, Wi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var by;
function WE() {
  if (by) return Wi;
  by = 1;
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
var xy;
function eN() {
  return xy || (xy = 1, mf.exports = WE()), mf.exports;
}
var c = eN(), pf = { exports: {} }, Fe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sy;
function tN() {
  if (Sy) return Fe;
  Sy = 1;
  var t = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), u = Symbol.for("react.consumer"), f = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), w = Symbol.iterator;
  function S(k) {
    return k === null || typeof k != "object" ? null : (k = w && k[w] || k["@@iterator"], typeof k == "function" ? k : null);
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
  }, E = Object.assign, M = {};
  function T(k, ae, F) {
    this.props = k, this.context = ae, this.refs = M, this.updater = F || j;
  }
  T.prototype.isReactComponent = {}, T.prototype.setState = function(k, ae) {
    if (typeof k != "object" && typeof k != "function" && k != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, k, ae, "setState");
  }, T.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function O() {
  }
  O.prototype = T.prototype;
  function R(k, ae, F) {
    this.props = k, this.context = ae, this.refs = M, this.updater = F || j;
  }
  var C = R.prototype = new O();
  C.constructor = R, E(C, T.prototype), C.isPureReactComponent = !0;
  var P = Array.isArray;
  function K() {
  }
  var J = { H: null, A: null, T: null, S: null }, D = Object.prototype.hasOwnProperty;
  function B(k, ae, F) {
    var q = F.ref;
    return {
      $$typeof: t,
      type: k,
      key: ae,
      ref: q !== void 0 ? q : null,
      props: F
    };
  }
  function z(k, ae) {
    return B(k.type, ae, k.props);
  }
  function G(k) {
    return typeof k == "object" && k !== null && k.$$typeof === t;
  }
  function ee(k) {
    var ae = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(F) {
      return ae[F];
    });
  }
  var Q = /\/+/g;
  function Z(k, ae) {
    return typeof k == "object" && k !== null && k.key != null ? ee("" + k.key) : ae.toString(36);
  }
  function ne(k) {
    switch (k.status) {
      case "fulfilled":
        return k.value;
      case "rejected":
        throw k.reason;
      default:
        switch (typeof k.status == "string" ? k.then(K, K) : (k.status = "pending", k.then(
          function(ae) {
            k.status === "pending" && (k.status = "fulfilled", k.value = ae);
          },
          function(ae) {
            k.status === "pending" && (k.status = "rejected", k.reason = ae);
          }
        )), k.status) {
          case "fulfilled":
            return k.value;
          case "rejected":
            throw k.reason;
        }
    }
    throw k;
  }
  function A(k, ae, F, q, I) {
    var re = typeof k;
    (re === "undefined" || re === "boolean") && (k = null);
    var ue = !1;
    if (k === null) ue = !0;
    else
      switch (re) {
        case "bigint":
        case "string":
        case "number":
          ue = !0;
          break;
        case "object":
          switch (k.$$typeof) {
            case t:
            case a:
              ue = !0;
              break;
            case b:
              return ue = k._init, A(
                ue(k._payload),
                ae,
                F,
                q,
                I
              );
          }
      }
    if (ue)
      return I = I(k), ue = q === "" ? "." + Z(k, 0) : q, P(I) ? (F = "", ue != null && (F = ue.replace(Q, "$&/") + "/"), A(I, ae, F, "", function(st) {
        return st;
      })) : I != null && (G(I) && (I = z(
        I,
        F + (I.key == null || k && k.key === I.key ? "" : ("" + I.key).replace(
          Q,
          "$&/"
        ) + "/") + ue
      )), ae.push(I)), 1;
    ue = 0;
    var ve = q === "" ? "." : q + ":";
    if (P(k))
      for (var _e = 0; _e < k.length; _e++)
        q = k[_e], re = ve + Z(q, _e), ue += A(
          q,
          ae,
          F,
          re,
          I
        );
    else if (_e = S(k), typeof _e == "function")
      for (k = _e.call(k), _e = 0; !(q = k.next()).done; )
        q = q.value, re = ve + Z(q, _e++), ue += A(
          q,
          ae,
          F,
          re,
          I
        );
    else if (re === "object") {
      if (typeof k.then == "function")
        return A(
          ne(k),
          ae,
          F,
          q,
          I
        );
      throw ae = String(k), Error(
        "Objects are not valid as a React child (found: " + (ae === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : ae) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ue;
  }
  function $(k, ae, F) {
    if (k == null) return k;
    var q = [], I = 0;
    return A(k, q, "", "", function(re) {
      return ae.call(F, re, I++);
    }), q;
  }
  function U(k) {
    if (k._status === -1) {
      var ae = k._result;
      ae = ae(), ae.then(
        function(F) {
          (k._status === 0 || k._status === -1) && (k._status = 1, k._result = F);
        },
        function(F) {
          (k._status === 0 || k._status === -1) && (k._status = 2, k._result = F);
        }
      ), k._status === -1 && (k._status = 0, k._result = ae);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var te = typeof reportError == "function" ? reportError : function(k) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var ae = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof k == "object" && k !== null && typeof k.message == "string" ? String(k.message) : String(k),
        error: k
      });
      if (!window.dispatchEvent(ae)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", k);
      return;
    }
    console.error(k);
  }, fe = {
    map: $,
    forEach: function(k, ae, F) {
      $(
        k,
        function() {
          ae.apply(this, arguments);
        },
        F
      );
    },
    count: function(k) {
      var ae = 0;
      return $(k, function() {
        ae++;
      }), ae;
    },
    toArray: function(k) {
      return $(k, function(ae) {
        return ae;
      }) || [];
    },
    only: function(k) {
      if (!G(k))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return k;
    }
  };
  return Fe.Activity = v, Fe.Children = fe, Fe.Component = T, Fe.Fragment = s, Fe.Profiler = o, Fe.PureComponent = R, Fe.StrictMode = i, Fe.Suspense = y, Fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, Fe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(k) {
      return J.H.useMemoCache(k);
    }
  }, Fe.cache = function(k) {
    return function() {
      return k.apply(null, arguments);
    };
  }, Fe.cacheSignal = function() {
    return null;
  }, Fe.cloneElement = function(k, ae, F) {
    if (k == null)
      throw Error(
        "The argument must be a React element, but you passed " + k + "."
      );
    var q = E({}, k.props), I = k.key;
    if (ae != null)
      for (re in ae.key !== void 0 && (I = "" + ae.key), ae)
        !D.call(ae, re) || re === "key" || re === "__self" || re === "__source" || re === "ref" && ae.ref === void 0 || (q[re] = ae[re]);
    var re = arguments.length - 2;
    if (re === 1) q.children = F;
    else if (1 < re) {
      for (var ue = Array(re), ve = 0; ve < re; ve++)
        ue[ve] = arguments[ve + 2];
      q.children = ue;
    }
    return B(k.type, I, q);
  }, Fe.createContext = function(k) {
    return k = {
      $$typeof: f,
      _currentValue: k,
      _currentValue2: k,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, k.Provider = k, k.Consumer = {
      $$typeof: u,
      _context: k
    }, k;
  }, Fe.createElement = function(k, ae, F) {
    var q, I = {}, re = null;
    if (ae != null)
      for (q in ae.key !== void 0 && (re = "" + ae.key), ae)
        D.call(ae, q) && q !== "key" && q !== "__self" && q !== "__source" && (I[q] = ae[q]);
    var ue = arguments.length - 2;
    if (ue === 1) I.children = F;
    else if (1 < ue) {
      for (var ve = Array(ue), _e = 0; _e < ue; _e++)
        ve[_e] = arguments[_e + 2];
      I.children = ve;
    }
    if (k && k.defaultProps)
      for (q in ue = k.defaultProps, ue)
        I[q] === void 0 && (I[q] = ue[q]);
    return B(k, re, I);
  }, Fe.createRef = function() {
    return { current: null };
  }, Fe.forwardRef = function(k) {
    return { $$typeof: m, render: k };
  }, Fe.isValidElement = G, Fe.lazy = function(k) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: k },
      _init: U
    };
  }, Fe.memo = function(k, ae) {
    return {
      $$typeof: p,
      type: k,
      compare: ae === void 0 ? null : ae
    };
  }, Fe.startTransition = function(k) {
    var ae = J.T, F = {};
    J.T = F;
    try {
      var q = k(), I = J.S;
      I !== null && I(F, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(K, te);
    } catch (re) {
      te(re);
    } finally {
      ae !== null && F.types !== null && (ae.types = F.types), J.T = ae;
    }
  }, Fe.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, Fe.use = function(k) {
    return J.H.use(k);
  }, Fe.useActionState = function(k, ae, F) {
    return J.H.useActionState(k, ae, F);
  }, Fe.useCallback = function(k, ae) {
    return J.H.useCallback(k, ae);
  }, Fe.useContext = function(k) {
    return J.H.useContext(k);
  }, Fe.useDebugValue = function() {
  }, Fe.useDeferredValue = function(k, ae) {
    return J.H.useDeferredValue(k, ae);
  }, Fe.useEffect = function(k, ae) {
    return J.H.useEffect(k, ae);
  }, Fe.useEffectEvent = function(k) {
    return J.H.useEffectEvent(k);
  }, Fe.useId = function() {
    return J.H.useId();
  }, Fe.useImperativeHandle = function(k, ae, F) {
    return J.H.useImperativeHandle(k, ae, F);
  }, Fe.useInsertionEffect = function(k, ae) {
    return J.H.useInsertionEffect(k, ae);
  }, Fe.useLayoutEffect = function(k, ae) {
    return J.H.useLayoutEffect(k, ae);
  }, Fe.useMemo = function(k, ae) {
    return J.H.useMemo(k, ae);
  }, Fe.useOptimistic = function(k, ae) {
    return J.H.useOptimistic(k, ae);
  }, Fe.useReducer = function(k, ae, F) {
    return J.H.useReducer(k, ae, F);
  }, Fe.useRef = function(k) {
    return J.H.useRef(k);
  }, Fe.useState = function(k) {
    return J.H.useState(k);
  }, Fe.useSyncExternalStore = function(k, ae, F) {
    return J.H.useSyncExternalStore(
      k,
      ae,
      F
    );
  }, Fe.useTransition = function() {
    return J.H.useTransition();
  }, Fe.version = "19.2.5", Fe;
}
var wy;
function Hh() {
  return wy || (wy = 1, pf.exports = tN()), pf.exports;
}
var g = Hh();
const Se = /* @__PURE__ */ e1(g), nN = /* @__PURE__ */ JE({
  __proto__: null,
  default: Se
}, [g]);
var gf = { exports: {} }, el = {}, vf = { exports: {} }, yf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jy;
function aN() {
  return jy || (jy = 1, (function(t) {
    function a(A, $) {
      var U = A.length;
      A.push($);
      e: for (; 0 < U; ) {
        var te = U - 1 >>> 1, fe = A[te];
        if (0 < o(fe, $))
          A[te] = $, A[U] = fe, U = te;
        else break e;
      }
    }
    function s(A) {
      return A.length === 0 ? null : A[0];
    }
    function i(A) {
      if (A.length === 0) return null;
      var $ = A[0], U = A.pop();
      if (U !== $) {
        A[0] = U;
        e: for (var te = 0, fe = A.length, k = fe >>> 1; te < k; ) {
          var ae = 2 * (te + 1) - 1, F = A[ae], q = ae + 1, I = A[q];
          if (0 > o(F, U))
            q < fe && 0 > o(I, F) ? (A[te] = I, A[q] = U, te = q) : (A[te] = F, A[ae] = U, te = ae);
          else if (q < fe && 0 > o(I, U))
            A[te] = I, A[q] = U, te = q;
          else break e;
        }
      }
      return $;
    }
    function o(A, $) {
      var U = A.sortIndex - $.sortIndex;
      return U !== 0 ? U : A.id - $.id;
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
    var y = [], p = [], b = 1, v = null, w = 3, S = !1, j = !1, E = !1, M = !1, T = typeof setTimeout == "function" ? setTimeout : null, O = typeof clearTimeout == "function" ? clearTimeout : null, R = typeof setImmediate < "u" ? setImmediate : null;
    function C(A) {
      for (var $ = s(p); $ !== null; ) {
        if ($.callback === null) i(p);
        else if ($.startTime <= A)
          i(p), $.sortIndex = $.expirationTime, a(y, $);
        else break;
        $ = s(p);
      }
    }
    function P(A) {
      if (E = !1, C(A), !j)
        if (s(y) !== null)
          j = !0, K || (K = !0, ee());
        else {
          var $ = s(p);
          $ !== null && ne(P, $.startTime - A);
        }
    }
    var K = !1, J = -1, D = 5, B = -1;
    function z() {
      return M ? !0 : !(t.unstable_now() - B < D);
    }
    function G() {
      if (M = !1, K) {
        var A = t.unstable_now();
        B = A;
        var $ = !0;
        try {
          e: {
            j = !1, E && (E = !1, O(J), J = -1), S = !0;
            var U = w;
            try {
              t: {
                for (C(A), v = s(y); v !== null && !(v.expirationTime > A && z()); ) {
                  var te = v.callback;
                  if (typeof te == "function") {
                    v.callback = null, w = v.priorityLevel;
                    var fe = te(
                      v.expirationTime <= A
                    );
                    if (A = t.unstable_now(), typeof fe == "function") {
                      v.callback = fe, C(A), $ = !0;
                      break t;
                    }
                    v === s(y) && i(y), C(A);
                  } else i(y);
                  v = s(y);
                }
                if (v !== null) $ = !0;
                else {
                  var k = s(p);
                  k !== null && ne(
                    P,
                    k.startTime - A
                  ), $ = !1;
                }
              }
              break e;
            } finally {
              v = null, w = U, S = !1;
            }
            $ = void 0;
          }
        } finally {
          $ ? ee() : K = !1;
        }
      }
    }
    var ee;
    if (typeof R == "function")
      ee = function() {
        R(G);
      };
    else if (typeof MessageChannel < "u") {
      var Q = new MessageChannel(), Z = Q.port2;
      Q.port1.onmessage = G, ee = function() {
        Z.postMessage(null);
      };
    } else
      ee = function() {
        T(G, 0);
      };
    function ne(A, $) {
      J = T(function() {
        A(t.unstable_now());
      }, $);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, t.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : D = 0 < A ? Math.floor(1e3 / A) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, t.unstable_next = function(A) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var $ = 3;
          break;
        default:
          $ = w;
      }
      var U = w;
      w = $;
      try {
        return A();
      } finally {
        w = U;
      }
    }, t.unstable_requestPaint = function() {
      M = !0;
    }, t.unstable_runWithPriority = function(A, $) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var U = w;
      w = A;
      try {
        return $();
      } finally {
        w = U;
      }
    }, t.unstable_scheduleCallback = function(A, $, U) {
      var te = t.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? te + U : te) : U = te, A) {
        case 1:
          var fe = -1;
          break;
        case 2:
          fe = 250;
          break;
        case 5:
          fe = 1073741823;
          break;
        case 4:
          fe = 1e4;
          break;
        default:
          fe = 5e3;
      }
      return fe = U + fe, A = {
        id: b++,
        callback: $,
        priorityLevel: A,
        startTime: U,
        expirationTime: fe,
        sortIndex: -1
      }, U > te ? (A.sortIndex = U, a(p, A), s(y) === null && A === s(p) && (E ? (O(J), J = -1) : E = !0, ne(P, U - te))) : (A.sortIndex = fe, a(y, A), j || S || (j = !0, K || (K = !0, ee()))), A;
    }, t.unstable_shouldYield = z, t.unstable_wrapCallback = function(A) {
      var $ = w;
      return function() {
        var U = w;
        w = $;
        try {
          return A.apply(this, arguments);
        } finally {
          w = U;
        }
      };
    };
  })(yf)), yf;
}
var Ey;
function rN() {
  return Ey || (Ey = 1, vf.exports = aN()), vf.exports;
}
var bf = { exports: {} }, bn = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ny;
function sN() {
  if (Ny) return bn;
  Ny = 1;
  var t = Hh();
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
  return bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, bn.createPortal = function(y, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(a(299));
    return u(y, p, null, b);
  }, bn.flushSync = function(y) {
    var p = f.T, b = i.p;
    try {
      if (f.T = null, i.p = 2, y) return y();
    } finally {
      f.T = p, i.p = b, i.d.f();
    }
  }, bn.preconnect = function(y, p) {
    typeof y == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, i.d.C(y, p));
  }, bn.prefetchDNS = function(y) {
    typeof y == "string" && i.d.D(y);
  }, bn.preinit = function(y, p) {
    if (typeof y == "string" && p && typeof p.as == "string") {
      var b = p.as, v = m(b, p.crossOrigin), w = typeof p.integrity == "string" ? p.integrity : void 0, S = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? i.d.S(
        y,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: v,
          integrity: w,
          fetchPriority: S
        }
      ) : b === "script" && i.d.X(y, {
        crossOrigin: v,
        integrity: w,
        fetchPriority: S,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, bn.preinitModule = function(y, p) {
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
  }, bn.preload = function(y, p) {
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
  }, bn.preloadModule = function(y, p) {
    if (typeof y == "string")
      if (p) {
        var b = m(p.as, p.crossOrigin);
        i.d.m(y, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0
        });
      } else i.d.m(y);
  }, bn.requestFormReset = function(y) {
    i.d.r(y);
  }, bn.unstable_batchedUpdates = function(y, p) {
    return y(p);
  }, bn.useFormState = function(y, p, b) {
    return f.H.useFormState(y, p, b);
  }, bn.useFormStatus = function() {
    return f.H.useHostTransitionStatus();
  }, bn.version = "19.2.5", bn;
}
var Cy;
function t1() {
  if (Cy) return bf.exports;
  Cy = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), bf.exports = sN(), bf.exports;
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
var Ty;
function iN() {
  if (Ty) return el;
  Ty = 1;
  var t = rN(), a = Hh(), s = t1();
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
        for (var x = !1, N = d.child; N; ) {
          if (N === r) {
            x = !0, r = d, l = h;
            break;
          }
          if (N === l) {
            x = !0, l = d, r = h;
            break;
          }
          N = N.sibling;
        }
        if (!x) {
          for (N = h.child; N; ) {
            if (N === r) {
              x = !0, r = h, l = d;
              break;
            }
            if (N === l) {
              x = !0, l = h, r = d;
              break;
            }
            N = N.sibling;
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
  var v = Object.assign, w = Symbol.for("react.element"), S = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), T = Symbol.for("react.profiler"), O = Symbol.for("react.consumer"), R = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), J = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), B = Symbol.for("react.activity"), z = Symbol.for("react.memo_cache_sentinel"), G = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = G && e[G] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Q = Symbol.for("react.client.reference");
  function Z(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Q ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case E:
        return "Fragment";
      case T:
        return "Profiler";
      case M:
        return "StrictMode";
      case P:
        return "Suspense";
      case K:
        return "SuspenseList";
      case B:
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
        case C:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case J:
          return n = e.displayName || null, n !== null ? n : Z(e.type) || "Memo";
        case D:
          n = e._payload, e = e._init;
          try {
            return Z(e(n));
          } catch {
          }
      }
    return null;
  }
  var ne = Array.isArray, A = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, te = [], fe = -1;
  function k(e) {
    return { current: e };
  }
  function ae(e) {
    0 > fe || (e.current = te[fe], te[fe] = null, fe--);
  }
  function F(e, n) {
    fe++, te[fe] = e.current, e.current = n;
  }
  var q = k(null), I = k(null), re = k(null), ue = k(null);
  function ve(e, n) {
    switch (F(re, n), F(I, e), F(q, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? qv(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = qv(n), e = Hv(n, e);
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
    ae(q), F(q, e);
  }
  function _e() {
    ae(q), ae(I), ae(re);
  }
  function st(e) {
    e.memoizedState !== null && F(ue, e);
    var n = q.current, r = Hv(n, e.type);
    n !== r && (F(I, e), F(q, r));
  }
  function Ce(e) {
    I.current === e && (ae(q), ae(I)), ue.current === e && (ae(ue), Xi._currentValue = U);
  }
  var Ze, $e;
  function Pe(e) {
    if (Ze === void 0)
      try {
        throw Error();
      } catch (r) {
        var n = r.stack.trim().match(/\n( *(at )?)/);
        Ze = n && n[1] || "", $e = -1 < r.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < r.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ze + e + $e;
  }
  var sn = !1;
  function Ot(e, n) {
    if (!e || sn) return "";
    sn = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var me = function() {
                throw Error();
              };
              if (Object.defineProperty(me.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(me, []);
                } catch (ce) {
                  var le = ce;
                }
                Reflect.construct(e, [], me);
              } else {
                try {
                  me.call();
                } catch (ce) {
                  le = ce;
                }
                e.call(me.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (ce) {
                le = ce;
              }
              (me = e()) && typeof me.catch == "function" && me.catch(function() {
              });
            }
          } catch (ce) {
            if (ce && le && typeof ce.stack == "string")
              return [ce.stack, le.stack];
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
      var h = l.DetermineComponentFrameRoot(), x = h[0], N = h[1];
      if (x && N) {
        var L = x.split(`
`), ie = N.split(`
`);
        for (d = l = 0; l < L.length && !L[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; d < ie.length && !ie[d].includes(
          "DetermineComponentFrameRoot"
        ); )
          d++;
        if (l === L.length || d === ie.length)
          for (l = L.length - 1, d = ie.length - 1; 1 <= l && 0 <= d && L[l] !== ie[d]; )
            d--;
        for (; 1 <= l && 0 <= d; l--, d--)
          if (L[l] !== ie[d]) {
            if (l !== 1 || d !== 1)
              do
                if (l--, d--, 0 > d || L[l] !== ie[d]) {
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
  function je(e, n) {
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
        return Ot(e.type, !1);
      case 11:
        return Ot(e.type.render, !1);
      case 1:
        return Ot(e.type, !0);
      case 31:
        return Pe("Activity");
      default:
        return "";
    }
  }
  function Ge(e) {
    try {
      var n = "", r = null;
      do
        n += je(e, r), r = e, e = e.return;
      while (e);
      return n;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var it = Object.prototype.hasOwnProperty, Ct = t.unstable_scheduleCallback, Mt = t.unstable_cancelCallback, Ye = t.unstable_shouldYield, St = t.unstable_requestPaint, ht = t.unstable_now, Ee = t.unstable_getCurrentPriorityLevel, De = t.unstable_ImmediatePriority, He = t.unstable_UserBlockingPriority, Je = t.unstable_NormalPriority, dt = t.unstable_LowPriority, yt = t.unstable_IdlePriority, ln = t.log, jn = t.unstable_setDisableYieldValue, gn = null, Ht = null;
  function At(e) {
    if (typeof ln == "function" && jn(e), Ht && typeof Ht.setStrictMode == "function")
      try {
        Ht.setStrictMode(gn, e);
      } catch {
      }
  }
  var Ut = Math.clz32 ? Math.clz32 : un, ia = Math.log, Dn = Math.LN2;
  function un(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ia(e) / Dn | 0) | 0;
  }
  var vn = 256, It = 262144, an = 4194304;
  function Ft(e) {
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
  function Ve(e, n, r) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var d = 0, h = e.suspendedLanes, x = e.pingedLanes;
    e = e.warmLanes;
    var N = l & 134217727;
    return N !== 0 ? (l = N & ~h, l !== 0 ? d = Ft(l) : (x &= N, x !== 0 ? d = Ft(x) : r || (r = N & ~e, r !== 0 && (d = Ft(r))))) : (N = l & ~h, N !== 0 ? d = Ft(N) : x !== 0 ? d = Ft(x) : r || (r = l & ~e, r !== 0 && (d = Ft(r)))), d === 0 ? 0 : n !== 0 && n !== d && (n & h) === 0 && (h = d & -d, r = n & -n, h >= r || h === 32 && (r & 4194048) !== 0) ? n : d;
  }
  function ct(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function W(e, n) {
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
  function ge() {
    var e = an;
    return an <<= 1, (an & 62914560) === 0 && (an = 4194304), e;
  }
  function Ue(e) {
    for (var n = [], r = 0; 31 > r; r++) n.push(e);
    return n;
  }
  function Me(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function oe(e, n, r, l, d, h) {
    var x = e.pendingLanes;
    e.pendingLanes = r, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= r, e.entangledLanes &= r, e.errorRecoveryDisabledLanes &= r, e.shellSuspendCounter = 0;
    var N = e.entanglements, L = e.expirationTimes, ie = e.hiddenUpdates;
    for (r = x & ~r; 0 < r; ) {
      var de = 31 - Ut(r), me = 1 << de;
      N[de] = 0, L[de] = -1;
      var le = ie[de];
      if (le !== null)
        for (ie[de] = null, de = 0; de < le.length; de++) {
          var ce = le[de];
          ce !== null && (ce.lane &= -536870913);
        }
      r &= ~me;
    }
    l !== 0 && Ne(e, l, 0), h !== 0 && d === 0 && e.tag !== 0 && (e.suspendedLanes |= h & ~(x & ~n));
  }
  function Ne(e, n, r) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var l = 31 - Ut(n);
    e.entangledLanes |= n, e.entanglements[l] = e.entanglements[l] | 1073741824 | r & 261930;
  }
  function xe(e, n) {
    var r = e.entangledLanes |= n;
    for (e = e.entanglements; r; ) {
      var l = 31 - Ut(r), d = 1 << l;
      d & n | e[l] & n && (e[l] |= n), r &= ~d;
    }
  }
  function _(e, n) {
    var r = n & -n;
    return r = (r & 42) !== 0 ? 1 : V(r), (r & (e.suspendedLanes | n)) !== 0 ? 0 : r;
  }
  function V(e) {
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
  function Y(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function pe() {
    var e = $.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : fy(e.type));
  }
  function ye(e, n) {
    var r = $.p;
    try {
      return $.p = e, n();
    } finally {
      $.p = r;
    }
  }
  var Re = Math.random().toString(36).slice(2), be = "__reactFiber$" + Re, we = "__reactProps$" + Re, Ae = "__reactContainer$" + Re, Te = "__reactEvents$" + Re, Ie = "__reactListeners$" + Re, ze = "__reactHandles$" + Re, ft = "__reactResources$" + Re, We = "__reactMarker$" + Re;
  function Tt(e) {
    delete e[be], delete e[we], delete e[Te], delete e[Ie], delete e[ze];
  }
  function wt(e) {
    var n = e[be];
    if (n) return n;
    for (var r = e.parentNode; r; ) {
      if (n = r[Ae] || r[be]) {
        if (r = n.alternate, n.child !== null || r !== null && r.child !== null)
          for (e = Qv(e); e !== null; ) {
            if (r = e[be]) return r;
            e = Qv(e);
          }
        return n;
      }
      e = r, r = e.parentNode;
    }
    return null;
  }
  function Lt(e) {
    if (e = e[be] || e[Ae]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function nt(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(i(33));
  }
  function Xt(e) {
    var n = e[ft];
    return n || (n = e[ft] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function Rt(e) {
    e[We] = !0;
  }
  var Ga = /* @__PURE__ */ new Set(), la = {};
  function on(e, n) {
    ma(e, n), ma(e + "Capture", n);
  }
  function ma(e, n) {
    for (la[e] = n, e = 0; e < n.length; e++)
      Ga.add(n[e]);
  }
  var kr = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), pa = {}, Dr = {};
  function ls(e) {
    return it.call(Dr, e) ? !0 : it.call(pa, e) ? !1 : kr.test(e) ? Dr[e] = !0 : (pa[e] = !0, !1);
  }
  function et(e, n, r) {
    if (ls(n))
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
  function Pt(e, n, r) {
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
  function yn(e, n, r, l) {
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
  function Qt(e) {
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
  function kt(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function os(e, n, r) {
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
  function cs(e) {
    if (!e._valueTracker) {
      var n = kt(e) ? "checked" : "value";
      e._valueTracker = os(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function Ol(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var r = n.getValue(), l = "";
    return e && (l = kt(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== r ? (n.setValue(e), !0) : !1;
  }
  function Ll(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Gw = /[\n"\\]/g;
  function Fn(e) {
    return e.replace(
      Gw,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function lu(e, n, r, l, d, h, x, N) {
    e.name = "", x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.type = x : e.removeAttribute("type"), n != null ? x === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + Qt(n)) : e.value !== "" + Qt(n) && (e.value = "" + Qt(n)) : x !== "submit" && x !== "reset" || e.removeAttribute("value"), n != null ? ou(e, x, Qt(n)) : r != null ? ou(e, x, Qt(r)) : l != null && e.removeAttribute("value"), d == null && h != null && (e.defaultChecked = !!h), d != null && (e.checked = d && typeof d != "function" && typeof d != "symbol"), N != null && typeof N != "function" && typeof N != "symbol" && typeof N != "boolean" ? e.name = "" + Qt(N) : e.removeAttribute("name");
  }
  function Lm(e, n, r, l, d, h, x, N) {
    if (h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.type = h), n != null || r != null) {
      if (!(h !== "submit" && h !== "reset" || n != null)) {
        cs(e);
        return;
      }
      r = r != null ? "" + Qt(r) : "", n = n != null ? "" + Qt(n) : r, N || n === e.value || (e.value = n), e.defaultValue = n;
    }
    l = l ?? d, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = N ? e.checked : !!l, e.defaultChecked = !!l, x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" && (e.name = x), cs(e);
  }
  function ou(e, n, r) {
    n === "number" && Ll(e.ownerDocument) === e || e.defaultValue === "" + r || (e.defaultValue = "" + r);
  }
  function us(e, n, r, l) {
    if (e = e.options, n) {
      n = {};
      for (var d = 0; d < r.length; d++)
        n["$" + r[d]] = !0;
      for (r = 0; r < e.length; r++)
        d = n.hasOwnProperty("$" + e[r].value), e[r].selected !== d && (e[r].selected = d), d && l && (e[r].defaultSelected = !0);
    } else {
      for (r = "" + Qt(r), n = null, d = 0; d < e.length; d++) {
        if (e[d].value === r) {
          e[d].selected = !0, l && (e[d].defaultSelected = !0);
          return;
        }
        n !== null || e[d].disabled || (n = e[d]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function $m(e, n, r) {
    if (n != null && (n = "" + Qt(n), n !== e.value && (e.value = n), r == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = r != null ? "" + Qt(r) : "";
  }
  function Um(e, n, r, l) {
    if (n == null) {
      if (l != null) {
        if (r != null) throw Error(i(92));
        if (ne(l)) {
          if (1 < l.length) throw Error(i(93));
          l = l[0];
        }
        r = l;
      }
      r == null && (r = ""), n = r;
    }
    r = Qt(n), e.defaultValue = r, l = e.textContent, l === r && l !== "" && l !== null && (e.value = l), cs(e);
  }
  function ds(e, n) {
    if (n) {
      var r = e.firstChild;
      if (r && r === e.lastChild && r.nodeType === 3) {
        r.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var Yw = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Im(e, n, r) {
    var l = n.indexOf("--") === 0;
    r == null || typeof r == "boolean" || r === "" ? l ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : l ? e.setProperty(n, r) : typeof r != "number" || r === 0 || Yw.has(n) ? n === "float" ? e.cssFloat = r : e[n] = ("" + r).trim() : e[n] = r + "px";
  }
  function Bm(e, n, r) {
    if (n != null && typeof n != "object")
      throw Error(i(62));
    if (e = e.style, r != null) {
      for (var l in r)
        !r.hasOwnProperty(l) || n != null && n.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var d in n)
        l = n[d], n.hasOwnProperty(d) && r[d] !== l && Im(e, d, l);
    } else
      for (var h in n)
        n.hasOwnProperty(h) && Im(e, h, n[h]);
  }
  function cu(e) {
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
  var Kw = /* @__PURE__ */ new Map([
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
  ]), Xw = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function $l(e) {
    return Xw.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function ja() {
  }
  var uu = null;
  function du(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var fs = null, hs = null;
  function Vm(e) {
    var n = Lt(e);
    if (n && (e = n.stateNode)) {
      var r = e[we] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (lu(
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
              'input[name="' + Fn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < r.length; n++) {
              var l = r[n];
              if (l !== e && l.form === e.form) {
                var d = l[we] || null;
                if (!d) throw Error(i(90));
                lu(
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
              l = r[n], l.form === e.form && Ol(l);
          }
          break e;
        case "textarea":
          $m(e, r.value, r.defaultValue);
          break e;
        case "select":
          n = r.value, n != null && us(e, !!r.multiple, n, !1);
      }
    }
  }
  var fu = !1;
  function qm(e, n, r) {
    if (fu) return e(n, r);
    fu = !0;
    try {
      var l = e(n);
      return l;
    } finally {
      if (fu = !1, (fs !== null || hs !== null) && (No(), fs && (n = fs, e = hs, hs = fs = null, Vm(n), e)))
        for (n = 0; n < e.length; n++) Vm(e[n]);
    }
  }
  function fi(e, n) {
    var r = e.stateNode;
    if (r === null) return null;
    var l = r[we] || null;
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
  var Ea = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), hu = !1;
  if (Ea)
    try {
      var hi = {};
      Object.defineProperty(hi, "passive", {
        get: function() {
          hu = !0;
        }
      }), window.addEventListener("test", hi, hi), window.removeEventListener("test", hi, hi);
    } catch {
      hu = !1;
    }
  var Ya = null, mu = null, Ul = null;
  function Hm() {
    if (Ul) return Ul;
    var e, n = mu, r = n.length, l, d = "value" in Ya ? Ya.value : Ya.textContent, h = d.length;
    for (e = 0; e < r && n[e] === d[e]; e++) ;
    var x = r - e;
    for (l = 1; l <= x && n[r - l] === d[h - l]; l++) ;
    return Ul = d.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Il(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bl() {
    return !0;
  }
  function Fm() {
    return !1;
  }
  function Nn(e) {
    function n(r, l, d, h, x) {
      this._reactName = r, this._targetInst = d, this.type = l, this.nativeEvent = h, this.target = x, this.currentTarget = null;
      for (var N in e)
        e.hasOwnProperty(N) && (r = e[N], this[N] = r ? r(h) : h[N]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Bl : Fm, this.isPropagationStopped = Fm, this;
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
  var zr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Vl = Nn(zr), mi = v({}, zr, { view: 0, detail: 0 }), Qw = Nn(mi), pu, gu, pi, ql = v({}, mi, {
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
    getModifierState: yu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== pi && (pi && e.type === "mousemove" ? (pu = e.screenX - pi.screenX, gu = e.screenY - pi.screenY) : gu = pu = 0, pi = e), pu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : gu;
    }
  }), Pm = Nn(ql), Zw = v({}, ql, { dataTransfer: 0 }), Jw = Nn(Zw), Ww = v({}, mi, { relatedTarget: 0 }), vu = Nn(Ww), ej = v({}, zr, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), tj = Nn(ej), nj = v({}, zr, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), aj = Nn(nj), rj = v({}, zr, { data: 0 }), Gm = Nn(rj), sj = {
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
  }, ij = {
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
  }, lj = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function oj(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = lj[e]) ? !!n[e] : !1;
  }
  function yu() {
    return oj;
  }
  var cj = v({}, mi, {
    key: function(e) {
      if (e.key) {
        var n = sj[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = Il(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ij[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: yu,
    charCode: function(e) {
      return e.type === "keypress" ? Il(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Il(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), uj = Nn(cj), dj = v({}, ql, {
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
  }), Ym = Nn(dj), fj = v({}, mi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: yu
  }), hj = Nn(fj), mj = v({}, zr, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pj = Nn(mj), gj = v({}, ql, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vj = Nn(gj), yj = v({}, zr, {
    newState: 0,
    oldState: 0
  }), bj = Nn(yj), xj = [9, 13, 27, 32], bu = Ea && "CompositionEvent" in window, gi = null;
  Ea && "documentMode" in document && (gi = document.documentMode);
  var Sj = Ea && "TextEvent" in window && !gi, Km = Ea && (!bu || gi && 8 < gi && 11 >= gi), Xm = " ", Qm = !1;
  function Zm(e, n) {
    switch (e) {
      case "keyup":
        return xj.indexOf(n.keyCode) !== -1;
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
  function Jm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ms = !1;
  function wj(e, n) {
    switch (e) {
      case "compositionend":
        return Jm(n);
      case "keypress":
        return n.which !== 32 ? null : (Qm = !0, Xm);
      case "textInput":
        return e = n.data, e === Xm && Qm ? null : e;
      default:
        return null;
    }
  }
  function jj(e, n) {
    if (ms)
      return e === "compositionend" || !bu && Zm(e, n) ? (e = Hm(), Ul = mu = Ya = null, ms = !1, e) : null;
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
        return Km && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var Ej = {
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
  function Wm(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!Ej[e.type] : n === "textarea";
  }
  function ep(e, n, r, l) {
    fs ? hs ? hs.push(l) : hs = [l] : fs = l, n = ko(n, "onChange"), 0 < n.length && (r = new Vl(
      "onChange",
      "change",
      null,
      r,
      l
    ), e.push({ event: r, listeners: n }));
  }
  var vi = null, yi = null;
  function Nj(e) {
    Lv(e, 0);
  }
  function Hl(e) {
    var n = nt(e);
    if (Ol(n)) return e;
  }
  function tp(e, n) {
    if (e === "change") return n;
  }
  var np = !1;
  if (Ea) {
    var xu;
    if (Ea) {
      var Su = "oninput" in document;
      if (!Su) {
        var ap = document.createElement("div");
        ap.setAttribute("oninput", "return;"), Su = typeof ap.oninput == "function";
      }
      xu = Su;
    } else xu = !1;
    np = xu && (!document.documentMode || 9 < document.documentMode);
  }
  function rp() {
    vi && (vi.detachEvent("onpropertychange", sp), yi = vi = null);
  }
  function sp(e) {
    if (e.propertyName === "value" && Hl(yi)) {
      var n = [];
      ep(
        n,
        yi,
        e,
        du(e)
      ), qm(Nj, n);
    }
  }
  function Cj(e, n, r) {
    e === "focusin" ? (rp(), vi = n, yi = r, vi.attachEvent("onpropertychange", sp)) : e === "focusout" && rp();
  }
  function Tj(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Hl(yi);
  }
  function _j(e, n) {
    if (e === "click") return Hl(n);
  }
  function Rj(e, n) {
    if (e === "input" || e === "change")
      return Hl(n);
  }
  function Mj(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var zn = typeof Object.is == "function" ? Object.is : Mj;
  function bi(e, n) {
    if (zn(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var r = Object.keys(e), l = Object.keys(n);
    if (r.length !== l.length) return !1;
    for (l = 0; l < r.length; l++) {
      var d = r[l];
      if (!it.call(n, d) || !zn(e[d], n[d]))
        return !1;
    }
    return !0;
  }
  function ip(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function lp(e, n) {
    var r = ip(e);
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
      r = ip(r);
    }
  }
  function op(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? op(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function cp(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = Ll(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var r = typeof n.contentWindow.location.href == "string";
      } catch {
        r = !1;
      }
      if (r) e = n.contentWindow;
      else break;
      n = Ll(e.document);
    }
    return n;
  }
  function wu(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var Aj = Ea && "documentMode" in document && 11 >= document.documentMode, ps = null, ju = null, xi = null, Eu = !1;
  function up(e, n, r) {
    var l = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    Eu || ps == null || ps !== Ll(l) || (l = ps, "selectionStart" in l && wu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), xi && bi(xi, l) || (xi = l, l = ko(ju, "onSelect"), 0 < l.length && (n = new Vl(
      "onSelect",
      "select",
      null,
      n,
      r
    ), e.push({ event: n, listeners: l }), n.target = ps)));
  }
  function Or(e, n) {
    var r = {};
    return r[e.toLowerCase()] = n.toLowerCase(), r["Webkit" + e] = "webkit" + n, r["Moz" + e] = "moz" + n, r;
  }
  var gs = {
    animationend: Or("Animation", "AnimationEnd"),
    animationiteration: Or("Animation", "AnimationIteration"),
    animationstart: Or("Animation", "AnimationStart"),
    transitionrun: Or("Transition", "TransitionRun"),
    transitionstart: Or("Transition", "TransitionStart"),
    transitioncancel: Or("Transition", "TransitionCancel"),
    transitionend: Or("Transition", "TransitionEnd")
  }, Nu = {}, dp = {};
  Ea && (dp = document.createElement("div").style, "AnimationEvent" in window || (delete gs.animationend.animation, delete gs.animationiteration.animation, delete gs.animationstart.animation), "TransitionEvent" in window || delete gs.transitionend.transition);
  function Lr(e) {
    if (Nu[e]) return Nu[e];
    if (!gs[e]) return e;
    var n = gs[e], r;
    for (r in n)
      if (n.hasOwnProperty(r) && r in dp)
        return Nu[e] = n[r];
    return e;
  }
  var fp = Lr("animationend"), hp = Lr("animationiteration"), mp = Lr("animationstart"), kj = Lr("transitionrun"), Dj = Lr("transitionstart"), zj = Lr("transitioncancel"), pp = Lr("transitionend"), gp = /* @__PURE__ */ new Map(), Cu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Cu.push("scrollEnd");
  function oa(e, n) {
    gp.set(e, n), on(n, [e]);
  }
  var Fl = typeof reportError == "function" ? reportError : function(e) {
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
  }, Pn = [], vs = 0, Tu = 0;
  function Pl() {
    for (var e = vs, n = Tu = vs = 0; n < e; ) {
      var r = Pn[n];
      Pn[n++] = null;
      var l = Pn[n];
      Pn[n++] = null;
      var d = Pn[n];
      Pn[n++] = null;
      var h = Pn[n];
      if (Pn[n++] = null, l !== null && d !== null) {
        var x = l.pending;
        x === null ? d.next = d : (d.next = x.next, x.next = d), l.pending = d;
      }
      h !== 0 && vp(r, d, h);
    }
  }
  function Gl(e, n, r, l) {
    Pn[vs++] = e, Pn[vs++] = n, Pn[vs++] = r, Pn[vs++] = l, Tu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function _u(e, n, r, l) {
    return Gl(e, n, r, l), Yl(e);
  }
  function $r(e, n) {
    return Gl(e, null, null, n), Yl(e);
  }
  function vp(e, n, r) {
    e.lanes |= r;
    var l = e.alternate;
    l !== null && (l.lanes |= r);
    for (var d = !1, h = e.return; h !== null; )
      h.childLanes |= r, l = h.alternate, l !== null && (l.childLanes |= r), h.tag === 22 && (e = h.stateNode, e === null || e._visibility & 1 || (d = !0)), e = h, h = h.return;
    return e.tag === 3 ? (h = e.stateNode, d && n !== null && (d = 31 - Ut(r), e = h.hiddenUpdates, l = e[d], l === null ? e[d] = [n] : l.push(n), n.lane = r | 536870912), h) : null;
  }
  function Yl(e) {
    if (50 < qi)
      throw qi = 0, $d = null, Error(i(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ys = {};
  function Oj(e, n, r, l) {
    this.tag = e, this.key = r, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function On(e, n, r, l) {
    return new Oj(e, n, r, l);
  }
  function Ru(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Na(e, n) {
    var r = e.alternate;
    return r === null ? (r = On(
      e.tag,
      n,
      e.key,
      e.mode
    ), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = n, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 65011712, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, n = e.dependencies, r.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
  }
  function yp(e, n) {
    e.flags &= 65011714;
    var r = e.alternate;
    return r === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = r.childLanes, e.lanes = r.lanes, e.child = r.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = r.memoizedProps, e.memoizedState = r.memoizedState, e.updateQueue = r.updateQueue, e.type = r.type, n = r.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function Kl(e, n, r, l, d, h) {
    var x = 0;
    if (l = e, typeof e == "function") Ru(e) && (x = 1);
    else if (typeof e == "string")
      x = BE(
        e,
        r,
        q.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case B:
          return e = On(31, r, n, d), e.elementType = B, e.lanes = h, e;
        case E:
          return Ur(r.children, d, h, n);
        case M:
          x = 8, d |= 24;
          break;
        case T:
          return e = On(12, r, n, d | 2), e.elementType = T, e.lanes = h, e;
        case P:
          return e = On(13, r, n, d), e.elementType = P, e.lanes = h, e;
        case K:
          return e = On(19, r, n, d), e.elementType = K, e.lanes = h, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case R:
                x = 10;
                break e;
              case O:
                x = 9;
                break e;
              case C:
                x = 11;
                break e;
              case J:
                x = 14;
                break e;
              case D:
                x = 16, l = null;
                break e;
            }
          x = 29, r = Error(
            i(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return n = On(x, r, n, d), n.elementType = e, n.type = l, n.lanes = h, n;
  }
  function Ur(e, n, r, l) {
    return e = On(7, e, l, n), e.lanes = r, e;
  }
  function Mu(e, n, r) {
    return e = On(6, e, null, n), e.lanes = r, e;
  }
  function bp(e) {
    var n = On(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function Au(e, n, r) {
    return n = On(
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
  var xp = /* @__PURE__ */ new WeakMap();
  function Gn(e, n) {
    if (typeof e == "object" && e !== null) {
      var r = xp.get(e);
      return r !== void 0 ? r : (n = {
        value: e,
        source: n,
        stack: Ge(n)
      }, xp.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: Ge(n)
    };
  }
  var bs = [], xs = 0, Xl = null, Si = 0, Yn = [], Kn = 0, Ka = null, ga = 1, va = "";
  function Ca(e, n) {
    bs[xs++] = Si, bs[xs++] = Xl, Xl = e, Si = n;
  }
  function Sp(e, n, r) {
    Yn[Kn++] = ga, Yn[Kn++] = va, Yn[Kn++] = Ka, Ka = e;
    var l = ga;
    e = va;
    var d = 32 - Ut(l) - 1;
    l &= ~(1 << d), r += 1;
    var h = 32 - Ut(n) + d;
    if (30 < h) {
      var x = d - d % 5;
      h = (l & (1 << x) - 1).toString(32), l >>= x, d -= x, ga = 1 << 32 - Ut(n) + d | r << d | l, va = h + e;
    } else
      ga = 1 << h | r << d | l, va = e;
  }
  function ku(e) {
    e.return !== null && (Ca(e, 1), Sp(e, 1, 0));
  }
  function Du(e) {
    for (; e === Xl; )
      Xl = bs[--xs], bs[xs] = null, Si = bs[--xs], bs[xs] = null;
    for (; e === Ka; )
      Ka = Yn[--Kn], Yn[Kn] = null, va = Yn[--Kn], Yn[Kn] = null, ga = Yn[--Kn], Yn[Kn] = null;
  }
  function wp(e, n) {
    Yn[Kn++] = ga, Yn[Kn++] = va, Yn[Kn++] = Ka, ga = n.id, va = n.overflow, Ka = e;
  }
  var dn = null, Dt = null, ut = !1, Xa = null, Xn = !1, zu = Error(i(519));
  function Qa(e) {
    var n = Error(
      i(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw wi(Gn(n, e)), zu;
  }
  function jp(e) {
    var n = e.stateNode, r = e.type, l = e.memoizedProps;
    switch (n[be] = e, n[we] = l, r) {
      case "dialog":
        rt("cancel", n), rt("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        rt("load", n);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Fi.length; r++)
          rt(Fi[r], n);
        break;
      case "source":
        rt("error", n);
        break;
      case "img":
      case "image":
      case "link":
        rt("error", n), rt("load", n);
        break;
      case "details":
        rt("toggle", n);
        break;
      case "input":
        rt("invalid", n), Lm(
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
        rt("invalid", n);
        break;
      case "textarea":
        rt("invalid", n), Um(n, l.value, l.defaultValue, l.children);
    }
    r = l.children, typeof r != "string" && typeof r != "number" && typeof r != "bigint" || n.textContent === "" + r || l.suppressHydrationWarning === !0 || Bv(n.textContent, r) ? (l.popover != null && (rt("beforetoggle", n), rt("toggle", n)), l.onScroll != null && rt("scroll", n), l.onScrollEnd != null && rt("scrollend", n), l.onClick != null && (n.onclick = ja), n = !0) : n = !1, n || Qa(e, !0);
  }
  function Ep(e) {
    for (dn = e.return; dn; )
      switch (dn.tag) {
        case 5:
        case 31:
        case 13:
          Xn = !1;
          return;
        case 27:
        case 3:
          Xn = !0;
          return;
        default:
          dn = dn.return;
      }
  }
  function Ss(e) {
    if (e !== dn) return !1;
    if (!ut) return Ep(e), ut = !0, !1;
    var n = e.tag, r;
    if ((r = n !== 3 && n !== 27) && ((r = n === 5) && (r = e.type, r = !(r !== "form" && r !== "button") || Jd(e.type, e.memoizedProps)), r = !r), r && Dt && Qa(e), Ep(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      Dt = Xv(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      Dt = Xv(e);
    } else
      n === 27 ? (n = Dt, ur(e.type) ? (e = af, af = null, Dt = e) : Dt = n) : Dt = dn ? Zn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ir() {
    Dt = dn = null, ut = !1;
  }
  function Ou() {
    var e = Xa;
    return e !== null && (Rn === null ? Rn = e : Rn.push.apply(
      Rn,
      e
    ), Xa = null), e;
  }
  function wi(e) {
    Xa === null ? Xa = [e] : Xa.push(e);
  }
  var Lu = k(null), Br = null, Ta = null;
  function Za(e, n, r) {
    F(Lu, n._currentValue), n._currentValue = r;
  }
  function _a(e) {
    e._currentValue = Lu.current, ae(Lu);
  }
  function $u(e, n, r) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, l !== null && (l.childLanes |= n)) : l !== null && (l.childLanes & n) !== n && (l.childLanes |= n), e === r) break;
      e = e.return;
    }
  }
  function Uu(e, n, r, l) {
    var d = e.child;
    for (d !== null && (d.return = e); d !== null; ) {
      var h = d.dependencies;
      if (h !== null) {
        var x = d.child;
        h = h.firstContext;
        e: for (; h !== null; ) {
          var N = h;
          h = d;
          for (var L = 0; L < n.length; L++)
            if (N.context === n[L]) {
              h.lanes |= r, N = h.alternate, N !== null && (N.lanes |= r), $u(
                h.return,
                r,
                e
              ), l || (x = null);
              break e;
            }
          h = N.next;
        }
      } else if (d.tag === 18) {
        if (x = d.return, x === null) throw Error(i(341));
        x.lanes |= r, h = x.alternate, h !== null && (h.lanes |= r), $u(x, r, e), x = null;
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
  function ws(e, n, r, l) {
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
          var N = d.type;
          zn(d.pendingProps.value, x.value) || (e !== null ? e.push(N) : e = [N]);
        }
      } else if (d === ue.current) {
        if (x = d.alternate, x === null) throw Error(i(387));
        x.memoizedState.memoizedState !== d.memoizedState.memoizedState && (e !== null ? e.push(Xi) : e = [Xi]);
      }
      d = d.return;
    }
    e !== null && Uu(
      n,
      e,
      r,
      l
    ), n.flags |= 262144;
  }
  function Ql(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!zn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Vr(e) {
    Br = e, Ta = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function fn(e) {
    return Np(Br, e);
  }
  function Zl(e, n) {
    return Br === null && Vr(e), Np(e, n);
  }
  function Np(e, n) {
    var r = n._currentValue;
    if (n = { context: n, memoizedValue: r, next: null }, Ta === null) {
      if (e === null) throw Error(i(308));
      Ta = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else Ta = Ta.next = n;
    return r;
  }
  var Lj = typeof AbortController < "u" ? AbortController : function() {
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
  }, $j = t.unstable_scheduleCallback, Uj = t.unstable_NormalPriority, Zt = {
    $$typeof: R,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Iu() {
    return {
      controller: new Lj(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ji(e) {
    e.refCount--, e.refCount === 0 && $j(Uj, function() {
      e.controller.abort();
    });
  }
  var Ei = null, Bu = 0, js = 0, Es = null;
  function Ij(e, n) {
    if (Ei === null) {
      var r = Ei = [];
      Bu = 0, js = Hd(), Es = {
        status: "pending",
        value: void 0,
        then: function(l) {
          r.push(l);
        }
      };
    }
    return Bu++, n.then(Cp, Cp), n;
  }
  function Cp() {
    if (--Bu === 0 && Ei !== null) {
      Es !== null && (Es.status = "fulfilled");
      var e = Ei;
      Ei = null, js = 0, Es = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function Bj(e, n) {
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
  var Tp = A.S;
  A.S = function(e, n) {
    uv = ht(), typeof n == "object" && n !== null && typeof n.then == "function" && Ij(e, n), Tp !== null && Tp(e, n);
  };
  var qr = k(null);
  function Vu() {
    var e = qr.current;
    return e !== null ? e : _t.pooledCache;
  }
  function Jl(e, n) {
    n === null ? F(qr, qr.current) : F(qr, n.pool);
  }
  function _p() {
    var e = Vu();
    return e === null ? null : { parent: Zt._currentValue, pool: e };
  }
  var Ns = Error(i(460)), qu = Error(i(474)), Wl = Error(i(542)), eo = { then: function() {
  } };
  function Rp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Mp(e, n, r) {
    switch (r = e[r], r === void 0 ? e.push(n) : r !== n && (n.then(ja, ja), n = r), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, kp(e), e;
      default:
        if (typeof n.status == "string") n.then(ja, ja);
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
            throw e = n.reason, kp(e), e;
        }
        throw Fr = n, Ns;
    }
  }
  function Hr(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (r) {
      throw r !== null && typeof r == "object" && typeof r.then == "function" ? (Fr = r, Ns) : r;
    }
  }
  var Fr = null;
  function Ap() {
    if (Fr === null) throw Error(i(459));
    var e = Fr;
    return Fr = null, e;
  }
  function kp(e) {
    if (e === Ns || e === Wl)
      throw Error(i(483));
  }
  var Cs = null, Ni = 0;
  function to(e) {
    var n = Ni;
    return Ni += 1, Cs === null && (Cs = []), Mp(Cs, e, n);
  }
  function Ci(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function no(e, n) {
    throw n.$$typeof === w ? Error(i(525)) : (e = Object.prototype.toString.call(n), Error(
      i(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function Dp(e) {
    function n(X, H) {
      if (e) {
        var se = X.deletions;
        se === null ? (X.deletions = [H], X.flags |= 16) : se.push(H);
      }
    }
    function r(X, H) {
      if (!e) return null;
      for (; H !== null; )
        n(X, H), H = H.sibling;
      return null;
    }
    function l(X) {
      for (var H = /* @__PURE__ */ new Map(); X !== null; )
        X.key !== null ? H.set(X.key, X) : H.set(X.index, X), X = X.sibling;
      return H;
    }
    function d(X, H) {
      return X = Na(X, H), X.index = 0, X.sibling = null, X;
    }
    function h(X, H, se) {
      return X.index = se, e ? (se = X.alternate, se !== null ? (se = se.index, se < H ? (X.flags |= 67108866, H) : se) : (X.flags |= 67108866, H)) : (X.flags |= 1048576, H);
    }
    function x(X) {
      return e && X.alternate === null && (X.flags |= 67108866), X;
    }
    function N(X, H, se, he) {
      return H === null || H.tag !== 6 ? (H = Mu(se, X.mode, he), H.return = X, H) : (H = d(H, se), H.return = X, H);
    }
    function L(X, H, se, he) {
      var Be = se.type;
      return Be === E ? de(
        X,
        H,
        se.props.children,
        he,
        se.key
      ) : H !== null && (H.elementType === Be || typeof Be == "object" && Be !== null && Be.$$typeof === D && Hr(Be) === H.type) ? (H = d(H, se.props), Ci(H, se), H.return = X, H) : (H = Kl(
        se.type,
        se.key,
        se.props,
        null,
        X.mode,
        he
      ), Ci(H, se), H.return = X, H);
    }
    function ie(X, H, se, he) {
      return H === null || H.tag !== 4 || H.stateNode.containerInfo !== se.containerInfo || H.stateNode.implementation !== se.implementation ? (H = Au(se, X.mode, he), H.return = X, H) : (H = d(H, se.children || []), H.return = X, H);
    }
    function de(X, H, se, he, Be) {
      return H === null || H.tag !== 7 ? (H = Ur(
        se,
        X.mode,
        he,
        Be
      ), H.return = X, H) : (H = d(H, se), H.return = X, H);
    }
    function me(X, H, se) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return H = Mu(
          "" + H,
          X.mode,
          se
        ), H.return = X, H;
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case S:
            return se = Kl(
              H.type,
              H.key,
              H.props,
              null,
              X.mode,
              se
            ), Ci(se, H), se.return = X, se;
          case j:
            return H = Au(
              H,
              X.mode,
              se
            ), H.return = X, H;
          case D:
            return H = Hr(H), me(X, H, se);
        }
        if (ne(H) || ee(H))
          return H = Ur(
            H,
            X.mode,
            se,
            null
          ), H.return = X, H;
        if (typeof H.then == "function")
          return me(X, to(H), se);
        if (H.$$typeof === R)
          return me(
            X,
            Zl(X, H),
            se
          );
        no(X, H);
      }
      return null;
    }
    function le(X, H, se, he) {
      var Be = H !== null ? H.key : null;
      if (typeof se == "string" && se !== "" || typeof se == "number" || typeof se == "bigint")
        return Be !== null ? null : N(X, H, "" + se, he);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case S:
            return se.key === Be ? L(X, H, se, he) : null;
          case j:
            return se.key === Be ? ie(X, H, se, he) : null;
          case D:
            return se = Hr(se), le(X, H, se, he);
        }
        if (ne(se) || ee(se))
          return Be !== null ? null : de(X, H, se, he, null);
        if (typeof se.then == "function")
          return le(
            X,
            H,
            to(se),
            he
          );
        if (se.$$typeof === R)
          return le(
            X,
            H,
            Zl(X, se),
            he
          );
        no(X, se);
      }
      return null;
    }
    function ce(X, H, se, he, Be) {
      if (typeof he == "string" && he !== "" || typeof he == "number" || typeof he == "bigint")
        return X = X.get(se) || null, N(H, X, "" + he, Be);
      if (typeof he == "object" && he !== null) {
        switch (he.$$typeof) {
          case S:
            return X = X.get(
              he.key === null ? se : he.key
            ) || null, L(H, X, he, Be);
          case j:
            return X = X.get(
              he.key === null ? se : he.key
            ) || null, ie(H, X, he, Be);
          case D:
            return he = Hr(he), ce(
              X,
              H,
              se,
              he,
              Be
            );
        }
        if (ne(he) || ee(he))
          return X = X.get(se) || null, de(H, X, he, Be, null);
        if (typeof he.then == "function")
          return ce(
            X,
            H,
            se,
            to(he),
            Be
          );
        if (he.$$typeof === R)
          return ce(
            X,
            H,
            se,
            Zl(H, he),
            Be
          );
        no(H, he);
      }
      return null;
    }
    function ke(X, H, se, he) {
      for (var Be = null, mt = null, Le = H, Qe = H = 0, ot = null; Le !== null && Qe < se.length; Qe++) {
        Le.index > Qe ? (ot = Le, Le = null) : ot = Le.sibling;
        var pt = le(
          X,
          Le,
          se[Qe],
          he
        );
        if (pt === null) {
          Le === null && (Le = ot);
          break;
        }
        e && Le && pt.alternate === null && n(X, Le), H = h(pt, H, Qe), mt === null ? Be = pt : mt.sibling = pt, mt = pt, Le = ot;
      }
      if (Qe === se.length)
        return r(X, Le), ut && Ca(X, Qe), Be;
      if (Le === null) {
        for (; Qe < se.length; Qe++)
          Le = me(X, se[Qe], he), Le !== null && (H = h(
            Le,
            H,
            Qe
          ), mt === null ? Be = Le : mt.sibling = Le, mt = Le);
        return ut && Ca(X, Qe), Be;
      }
      for (Le = l(Le); Qe < se.length; Qe++)
        ot = ce(
          Le,
          X,
          Qe,
          se[Qe],
          he
        ), ot !== null && (e && ot.alternate !== null && Le.delete(
          ot.key === null ? Qe : ot.key
        ), H = h(
          ot,
          H,
          Qe
        ), mt === null ? Be = ot : mt.sibling = ot, mt = ot);
      return e && Le.forEach(function(pr) {
        return n(X, pr);
      }), ut && Ca(X, Qe), Be;
    }
    function qe(X, H, se, he) {
      if (se == null) throw Error(i(151));
      for (var Be = null, mt = null, Le = H, Qe = H = 0, ot = null, pt = se.next(); Le !== null && !pt.done; Qe++, pt = se.next()) {
        Le.index > Qe ? (ot = Le, Le = null) : ot = Le.sibling;
        var pr = le(X, Le, pt.value, he);
        if (pr === null) {
          Le === null && (Le = ot);
          break;
        }
        e && Le && pr.alternate === null && n(X, Le), H = h(pr, H, Qe), mt === null ? Be = pr : mt.sibling = pr, mt = pr, Le = ot;
      }
      if (pt.done)
        return r(X, Le), ut && Ca(X, Qe), Be;
      if (Le === null) {
        for (; !pt.done; Qe++, pt = se.next())
          pt = me(X, pt.value, he), pt !== null && (H = h(pt, H, Qe), mt === null ? Be = pt : mt.sibling = pt, mt = pt);
        return ut && Ca(X, Qe), Be;
      }
      for (Le = l(Le); !pt.done; Qe++, pt = se.next())
        pt = ce(Le, X, Qe, pt.value, he), pt !== null && (e && pt.alternate !== null && Le.delete(pt.key === null ? Qe : pt.key), H = h(pt, H, Qe), mt === null ? Be = pt : mt.sibling = pt, mt = pt);
      return e && Le.forEach(function(ZE) {
        return n(X, ZE);
      }), ut && Ca(X, Qe), Be;
    }
    function Nt(X, H, se, he) {
      if (typeof se == "object" && se !== null && se.type === E && se.key === null && (se = se.props.children), typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case S:
            e: {
              for (var Be = se.key; H !== null; ) {
                if (H.key === Be) {
                  if (Be = se.type, Be === E) {
                    if (H.tag === 7) {
                      r(
                        X,
                        H.sibling
                      ), he = d(
                        H,
                        se.props.children
                      ), he.return = X, X = he;
                      break e;
                    }
                  } else if (H.elementType === Be || typeof Be == "object" && Be !== null && Be.$$typeof === D && Hr(Be) === H.type) {
                    r(
                      X,
                      H.sibling
                    ), he = d(H, se.props), Ci(he, se), he.return = X, X = he;
                    break e;
                  }
                  r(X, H);
                  break;
                } else n(X, H);
                H = H.sibling;
              }
              se.type === E ? (he = Ur(
                se.props.children,
                X.mode,
                he,
                se.key
              ), he.return = X, X = he) : (he = Kl(
                se.type,
                se.key,
                se.props,
                null,
                X.mode,
                he
              ), Ci(he, se), he.return = X, X = he);
            }
            return x(X);
          case j:
            e: {
              for (Be = se.key; H !== null; ) {
                if (H.key === Be)
                  if (H.tag === 4 && H.stateNode.containerInfo === se.containerInfo && H.stateNode.implementation === se.implementation) {
                    r(
                      X,
                      H.sibling
                    ), he = d(H, se.children || []), he.return = X, X = he;
                    break e;
                  } else {
                    r(X, H);
                    break;
                  }
                else n(X, H);
                H = H.sibling;
              }
              he = Au(se, X.mode, he), he.return = X, X = he;
            }
            return x(X);
          case D:
            return se = Hr(se), Nt(
              X,
              H,
              se,
              he
            );
        }
        if (ne(se))
          return ke(
            X,
            H,
            se,
            he
          );
        if (ee(se)) {
          if (Be = ee(se), typeof Be != "function") throw Error(i(150));
          return se = Be.call(se), qe(
            X,
            H,
            se,
            he
          );
        }
        if (typeof se.then == "function")
          return Nt(
            X,
            H,
            to(se),
            he
          );
        if (se.$$typeof === R)
          return Nt(
            X,
            H,
            Zl(X, se),
            he
          );
        no(X, se);
      }
      return typeof se == "string" && se !== "" || typeof se == "number" || typeof se == "bigint" ? (se = "" + se, H !== null && H.tag === 6 ? (r(X, H.sibling), he = d(H, se), he.return = X, X = he) : (r(X, H), he = Mu(se, X.mode, he), he.return = X, X = he), x(X)) : r(X, H);
    }
    return function(X, H, se, he) {
      try {
        Ni = 0;
        var Be = Nt(
          X,
          H,
          se,
          he
        );
        return Cs = null, Be;
      } catch (Le) {
        if (Le === Ns || Le === Wl) throw Le;
        var mt = On(29, Le, null, X.mode);
        return mt.lanes = he, mt.return = X, mt;
      } finally {
      }
    };
  }
  var Pr = Dp(!0), zp = Dp(!1), Ja = !1;
  function Hu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Fu(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Wa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function er(e, n, r) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (gt & 2) !== 0) {
      var d = l.pending;
      return d === null ? n.next = n : (n.next = d.next, d.next = n), l.pending = n, n = Yl(e), vp(e, null, r), n;
    }
    return Gl(e, l, n, r), Yl(e);
  }
  function Ti(e, n, r) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (r & 4194048) !== 0)) {
      var l = n.lanes;
      l &= e.pendingLanes, r |= l, n.lanes = r, xe(e, r);
    }
  }
  function Pu(e, n) {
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
  var Gu = !1;
  function _i() {
    if (Gu) {
      var e = Es;
      if (e !== null) throw e;
    }
  }
  function Ri(e, n, r, l) {
    Gu = !1;
    var d = e.updateQueue;
    Ja = !1;
    var h = d.firstBaseUpdate, x = d.lastBaseUpdate, N = d.shared.pending;
    if (N !== null) {
      d.shared.pending = null;
      var L = N, ie = L.next;
      L.next = null, x === null ? h = ie : x.next = ie, x = L;
      var de = e.alternate;
      de !== null && (de = de.updateQueue, N = de.lastBaseUpdate, N !== x && (N === null ? de.firstBaseUpdate = ie : N.next = ie, de.lastBaseUpdate = L));
    }
    if (h !== null) {
      var me = d.baseState;
      x = 0, de = ie = L = null, N = h;
      do {
        var le = N.lane & -536870913, ce = le !== N.lane;
        if (ce ? (lt & le) === le : (l & le) === le) {
          le !== 0 && le === js && (Gu = !0), de !== null && (de = de.next = {
            lane: 0,
            tag: N.tag,
            payload: N.payload,
            callback: null,
            next: null
          });
          e: {
            var ke = e, qe = N;
            le = n;
            var Nt = r;
            switch (qe.tag) {
              case 1:
                if (ke = qe.payload, typeof ke == "function") {
                  me = ke.call(Nt, me, le);
                  break e;
                }
                me = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = qe.payload, le = typeof ke == "function" ? ke.call(Nt, me, le) : ke, le == null) break e;
                me = v({}, me, le);
                break e;
              case 2:
                Ja = !0;
            }
          }
          le = N.callback, le !== null && (e.flags |= 64, ce && (e.flags |= 8192), ce = d.callbacks, ce === null ? d.callbacks = [le] : ce.push(le));
        } else
          ce = {
            lane: le,
            tag: N.tag,
            payload: N.payload,
            callback: N.callback,
            next: null
          }, de === null ? (ie = de = ce, L = me) : de = de.next = ce, x |= le;
        if (N = N.next, N === null) {
          if (N = d.shared.pending, N === null)
            break;
          ce = N, N = ce.next, ce.next = null, d.lastBaseUpdate = ce, d.shared.pending = null;
        }
      } while (!0);
      de === null && (L = me), d.baseState = L, d.firstBaseUpdate = ie, d.lastBaseUpdate = de, h === null && (d.shared.lanes = 0), sr |= x, e.lanes = x, e.memoizedState = me;
    }
  }
  function Op(e, n) {
    if (typeof e != "function")
      throw Error(i(191, e));
    e.call(n);
  }
  function Lp(e, n) {
    var r = e.callbacks;
    if (r !== null)
      for (e.callbacks = null, e = 0; e < r.length; e++)
        Op(r[e], n);
  }
  var Ts = k(null), ao = k(0);
  function $p(e, n) {
    e = $a, F(ao, e), F(Ts, n), $a = e | n.baseLanes;
  }
  function Yu() {
    F(ao, $a), F(Ts, Ts.current);
  }
  function Ku() {
    $a = ao.current, ae(Ts), ae(ao);
  }
  var Ln = k(null), Qn = null;
  function tr(e) {
    var n = e.alternate;
    F(Gt, Gt.current & 1), F(Ln, e), Qn === null && (n === null || Ts.current !== null || n.memoizedState !== null) && (Qn = e);
  }
  function Xu(e) {
    F(Gt, Gt.current), F(Ln, e), Qn === null && (Qn = e);
  }
  function Up(e) {
    e.tag === 22 ? (F(Gt, Gt.current), F(Ln, e), Qn === null && (Qn = e)) : nr();
  }
  function nr() {
    F(Gt, Gt.current), F(Ln, Ln.current);
  }
  function $n(e) {
    ae(Ln), Qn === e && (Qn = null), ae(Gt);
  }
  var Gt = k(0);
  function ro(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var r = n.memoizedState;
        if (r !== null && (r = r.dehydrated, r === null || tf(r) || nf(r)))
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
  var Ra = 0, Ke = null, jt = null, Jt = null, so = !1, _s = !1, Gr = !1, io = 0, Mi = 0, Rs = null, Vj = 0;
  function Vt() {
    throw Error(i(321));
  }
  function Qu(e, n) {
    if (n === null) return !1;
    for (var r = 0; r < n.length && r < e.length; r++)
      if (!zn(e[r], n[r])) return !1;
    return !0;
  }
  function Zu(e, n, r, l, d, h) {
    return Ra = h, Ke = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, A.H = e === null || e.memoizedState === null ? Sg : fd, Gr = !1, h = r(l, d), Gr = !1, _s && (h = Bp(
      n,
      r,
      l,
      d
    )), Ip(e), h;
  }
  function Ip(e) {
    A.H = Di;
    var n = jt !== null && jt.next !== null;
    if (Ra = 0, Jt = jt = Ke = null, so = !1, Mi = 0, Rs = null, n) throw Error(i(300));
    e === null || Wt || (e = e.dependencies, e !== null && Ql(e) && (Wt = !0));
  }
  function Bp(e, n, r, l) {
    Ke = e;
    var d = 0;
    do {
      if (_s && (Rs = null), Mi = 0, _s = !1, 25 <= d) throw Error(i(301));
      if (d += 1, Jt = jt = null, e.updateQueue != null) {
        var h = e.updateQueue;
        h.lastEffect = null, h.events = null, h.stores = null, h.memoCache != null && (h.memoCache.index = 0);
      }
      A.H = wg, h = n(r, l);
    } while (_s);
    return h;
  }
  function qj() {
    var e = A.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? Ai(n) : n, e = e.useState()[0], (jt !== null ? jt.memoizedState : null) !== e && (Ke.flags |= 1024), n;
  }
  function Ju() {
    var e = io !== 0;
    return io = 0, e;
  }
  function Wu(e, n, r) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~r;
  }
  function ed(e) {
    if (so) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      so = !1;
    }
    Ra = 0, Jt = jt = Ke = null, _s = !1, Mi = io = 0, Rs = null;
  }
  function En() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Jt === null ? Ke.memoizedState = Jt = e : Jt = Jt.next = e, Jt;
  }
  function Yt() {
    if (jt === null) {
      var e = Ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = jt.next;
    var n = Jt === null ? Ke.memoizedState : Jt.next;
    if (n !== null)
      Jt = n, jt = e;
    else {
      if (e === null)
        throw Ke.alternate === null ? Error(i(467)) : Error(i(310));
      jt = e, e = {
        memoizedState: jt.memoizedState,
        baseState: jt.baseState,
        baseQueue: jt.baseQueue,
        queue: jt.queue,
        next: null
      }, Jt === null ? Ke.memoizedState = Jt = e : Jt = Jt.next = e;
    }
    return Jt;
  }
  function lo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ai(e) {
    var n = Mi;
    return Mi += 1, Rs === null && (Rs = []), e = Mp(Rs, e, n), n = Ke, (Jt === null ? n.memoizedState : Jt.next) === null && (n = n.alternate, A.H = n === null || n.memoizedState === null ? Sg : fd), e;
  }
  function oo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ai(e);
      if (e.$$typeof === R) return fn(e);
    }
    throw Error(i(438, String(e)));
  }
  function td(e) {
    var n = null, r = Ke.updateQueue;
    if (r !== null && (n = r.memoCache), n == null) {
      var l = Ke.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (n = {
        data: l.data.map(function(d) {
          return d.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), r === null && (r = lo(), Ke.updateQueue = r), r.memoCache = n, r = n.data[n.index], r === void 0)
      for (r = n.data[n.index] = Array(e), l = 0; l < e; l++)
        r[l] = z;
    return n.index++, r;
  }
  function Ma(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function co(e) {
    var n = Yt();
    return nd(n, jt, e);
  }
  function nd(e, n, r) {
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
      var N = x = null, L = null, ie = n, de = !1;
      do {
        var me = ie.lane & -536870913;
        if (me !== ie.lane ? (lt & me) === me : (Ra & me) === me) {
          var le = ie.revertLane;
          if (le === 0)
            L !== null && (L = L.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: ie.action,
              hasEagerState: ie.hasEagerState,
              eagerState: ie.eagerState,
              next: null
            }), me === js && (de = !0);
          else if ((Ra & le) === le) {
            ie = ie.next, le === js && (de = !0);
            continue;
          } else
            me = {
              lane: 0,
              revertLane: ie.revertLane,
              gesture: null,
              action: ie.action,
              hasEagerState: ie.hasEagerState,
              eagerState: ie.eagerState,
              next: null
            }, L === null ? (N = L = me, x = h) : L = L.next = me, Ke.lanes |= le, sr |= le;
          me = ie.action, Gr && r(h, me), h = ie.hasEagerState ? ie.eagerState : r(h, me);
        } else
          le = {
            lane: me,
            revertLane: ie.revertLane,
            gesture: ie.gesture,
            action: ie.action,
            hasEagerState: ie.hasEagerState,
            eagerState: ie.eagerState,
            next: null
          }, L === null ? (N = L = le, x = h) : L = L.next = le, Ke.lanes |= me, sr |= me;
        ie = ie.next;
      } while (ie !== null && ie !== n);
      if (L === null ? x = h : L.next = N, !zn(h, e.memoizedState) && (Wt = !0, de && (r = Es, r !== null)))
        throw r;
      e.memoizedState = h, e.baseState = x, e.baseQueue = L, l.lastRenderedState = h;
    }
    return d === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function ad(e) {
    var n = Yt(), r = n.queue;
    if (r === null) throw Error(i(311));
    r.lastRenderedReducer = e;
    var l = r.dispatch, d = r.pending, h = n.memoizedState;
    if (d !== null) {
      r.pending = null;
      var x = d = d.next;
      do
        h = e(h, x.action), x = x.next;
      while (x !== d);
      zn(h, n.memoizedState) || (Wt = !0), n.memoizedState = h, n.baseQueue === null && (n.baseState = h), r.lastRenderedState = h;
    }
    return [h, l];
  }
  function Vp(e, n, r) {
    var l = Ke, d = Yt(), h = ut;
    if (h) {
      if (r === void 0) throw Error(i(407));
      r = r();
    } else r = n();
    var x = !zn(
      (jt || d).memoizedState,
      r
    );
    if (x && (d.memoizedState = r, Wt = !0), d = d.queue, id(Fp.bind(null, l, d, e), [
      e
    ]), d.getSnapshot !== n || x || Jt !== null && Jt.memoizedState.tag & 1) {
      if (l.flags |= 2048, Ms(
        9,
        { destroy: void 0 },
        Hp.bind(
          null,
          l,
          d,
          r,
          n
        ),
        null
      ), _t === null) throw Error(i(349));
      h || (Ra & 127) !== 0 || qp(l, n, r);
    }
    return r;
  }
  function qp(e, n, r) {
    e.flags |= 16384, e = { getSnapshot: n, value: r }, n = Ke.updateQueue, n === null ? (n = lo(), Ke.updateQueue = n, n.stores = [e]) : (r = n.stores, r === null ? n.stores = [e] : r.push(e));
  }
  function Hp(e, n, r, l) {
    n.value = r, n.getSnapshot = l, Pp(n) && Gp(e);
  }
  function Fp(e, n, r) {
    return r(function() {
      Pp(n) && Gp(e);
    });
  }
  function Pp(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var r = n();
      return !zn(e, r);
    } catch {
      return !0;
    }
  }
  function Gp(e) {
    var n = $r(e, 2);
    n !== null && Mn(n, e, 2);
  }
  function rd(e) {
    var n = En();
    if (typeof e == "function") {
      var r = e;
      if (e = r(), Gr) {
        At(!0);
        try {
          r();
        } finally {
          At(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = e, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ma,
      lastRenderedState: e
    }, n;
  }
  function Yp(e, n, r, l) {
    return e.baseState = r, nd(
      e,
      jt,
      typeof l == "function" ? l : Ma
    );
  }
  function Hj(e, n, r, l, d) {
    if (ho(e)) throw Error(i(485));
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
      A.T !== null ? r(!0) : h.isTransition = !1, l(h), r = n.pending, r === null ? (h.next = n.pending = h, Kp(n, h)) : (h.next = r.next, n.pending = r.next = h);
    }
  }
  function Kp(e, n) {
    var r = n.action, l = n.payload, d = e.state;
    if (n.isTransition) {
      var h = A.T, x = {};
      A.T = x;
      try {
        var N = r(d, l), L = A.S;
        L !== null && L(x, N), Xp(e, n, N);
      } catch (ie) {
        sd(e, n, ie);
      } finally {
        h !== null && x.types !== null && (h.types = x.types), A.T = h;
      }
    } else
      try {
        h = r(d, l), Xp(e, n, h);
      } catch (ie) {
        sd(e, n, ie);
      }
  }
  function Xp(e, n, r) {
    r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(
      function(l) {
        Qp(e, n, l);
      },
      function(l) {
        return sd(e, n, l);
      }
    ) : Qp(e, n, r);
  }
  function Qp(e, n, r) {
    n.status = "fulfilled", n.value = r, Zp(n), e.state = r, n = e.pending, n !== null && (r = n.next, r === n ? e.pending = null : (r = r.next, n.next = r, Kp(e, r)));
  }
  function sd(e, n, r) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        n.status = "rejected", n.reason = r, Zp(n), n = n.next;
      while (n !== l);
    }
    e.action = null;
  }
  function Zp(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function Jp(e, n) {
    return n;
  }
  function Wp(e, n) {
    if (ut) {
      var r = _t.formState;
      if (r !== null) {
        e: {
          var l = Ke;
          if (ut) {
            if (Dt) {
              t: {
                for (var d = Dt, h = Xn; d.nodeType !== 8; ) {
                  if (!h) {
                    d = null;
                    break t;
                  }
                  if (d = Zn(
                    d.nextSibling
                  ), d === null) {
                    d = null;
                    break t;
                  }
                }
                h = d.data, d = h === "F!" || h === "F" ? d : null;
              }
              if (d) {
                Dt = Zn(
                  d.nextSibling
                ), l = d.data === "F!";
                break e;
              }
            }
            Qa(l);
          }
          l = !1;
        }
        l && (n = r[0]);
      }
    }
    return r = En(), r.memoizedState = r.baseState = n, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jp,
      lastRenderedState: n
    }, r.queue = l, r = yg.bind(
      null,
      Ke,
      l
    ), l.dispatch = r, l = rd(!1), h = dd.bind(
      null,
      Ke,
      !1,
      l.queue
    ), l = En(), d = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = d, r = Hj.bind(
      null,
      Ke,
      d,
      h,
      r
    ), d.dispatch = r, l.memoizedState = e, [n, r, !1];
  }
  function eg(e) {
    var n = Yt();
    return tg(n, jt, e);
  }
  function tg(e, n, r) {
    if (n = nd(
      e,
      n,
      Jp
    )[0], e = co(Ma)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var l = Ai(n);
      } catch (x) {
        throw x === Ns ? Wl : x;
      }
    else l = n;
    n = Yt();
    var d = n.queue, h = d.dispatch;
    return r !== n.memoizedState && (Ke.flags |= 2048, Ms(
      9,
      { destroy: void 0 },
      Fj.bind(null, d, r),
      null
    )), [l, h, e];
  }
  function Fj(e, n) {
    e.action = n;
  }
  function ng(e) {
    var n = Yt(), r = jt;
    if (r !== null)
      return tg(n, r, e);
    Yt(), n = n.memoizedState, r = Yt();
    var l = r.queue.dispatch;
    return r.memoizedState = e, [n, l, !1];
  }
  function Ms(e, n, r, l) {
    return e = { tag: e, create: r, deps: l, inst: n, next: null }, n = Ke.updateQueue, n === null && (n = lo(), Ke.updateQueue = n), r = n.lastEffect, r === null ? n.lastEffect = e.next = e : (l = r.next, r.next = e, e.next = l, n.lastEffect = e), e;
  }
  function ag() {
    return Yt().memoizedState;
  }
  function uo(e, n, r, l) {
    var d = En();
    Ke.flags |= e, d.memoizedState = Ms(
      1 | n,
      { destroy: void 0 },
      r,
      l === void 0 ? null : l
    );
  }
  function fo(e, n, r, l) {
    var d = Yt();
    l = l === void 0 ? null : l;
    var h = d.memoizedState.inst;
    jt !== null && l !== null && Qu(l, jt.memoizedState.deps) ? d.memoizedState = Ms(n, h, r, l) : (Ke.flags |= e, d.memoizedState = Ms(
      1 | n,
      h,
      r,
      l
    ));
  }
  function rg(e, n) {
    uo(8390656, 8, e, n);
  }
  function id(e, n) {
    fo(2048, 8, e, n);
  }
  function Pj(e) {
    Ke.flags |= 4;
    var n = Ke.updateQueue;
    if (n === null)
      n = lo(), Ke.updateQueue = n, n.events = [e];
    else {
      var r = n.events;
      r === null ? n.events = [e] : r.push(e);
    }
  }
  function sg(e) {
    var n = Yt().memoizedState;
    return Pj({ ref: n, nextImpl: e }), function() {
      if ((gt & 2) !== 0) throw Error(i(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function ig(e, n) {
    return fo(4, 2, e, n);
  }
  function lg(e, n) {
    return fo(4, 4, e, n);
  }
  function og(e, n) {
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
  function cg(e, n, r) {
    r = r != null ? r.concat([e]) : null, fo(4, 4, og.bind(null, n, e), r);
  }
  function ld() {
  }
  function ug(e, n) {
    var r = Yt();
    n = n === void 0 ? null : n;
    var l = r.memoizedState;
    return n !== null && Qu(n, l[1]) ? l[0] : (r.memoizedState = [e, n], e);
  }
  function dg(e, n) {
    var r = Yt();
    n = n === void 0 ? null : n;
    var l = r.memoizedState;
    if (n !== null && Qu(n, l[1]))
      return l[0];
    if (l = e(), Gr) {
      At(!0);
      try {
        e();
      } finally {
        At(!1);
      }
    }
    return r.memoizedState = [l, n], l;
  }
  function od(e, n, r) {
    return r === void 0 || (Ra & 1073741824) !== 0 && (lt & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = r, e = fv(), Ke.lanes |= e, sr |= e, r);
  }
  function fg(e, n, r, l) {
    return zn(r, n) ? r : Ts.current !== null ? (e = od(e, r, l), zn(e, n) || (Wt = !0), e) : (Ra & 42) === 0 || (Ra & 1073741824) !== 0 && (lt & 261930) === 0 ? (Wt = !0, e.memoizedState = r) : (e = fv(), Ke.lanes |= e, sr |= e, n);
  }
  function hg(e, n, r, l, d) {
    var h = $.p;
    $.p = h !== 0 && 8 > h ? h : 8;
    var x = A.T, N = {};
    A.T = N, dd(e, !1, n, r);
    try {
      var L = d(), ie = A.S;
      if (ie !== null && ie(N, L), L !== null && typeof L == "object" && typeof L.then == "function") {
        var de = Bj(
          L,
          l
        );
        ki(
          e,
          n,
          de,
          Bn(e)
        );
      } else
        ki(
          e,
          n,
          l,
          Bn(e)
        );
    } catch (me) {
      ki(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: me },
        Bn()
      );
    } finally {
      $.p = h, x !== null && N.types !== null && (x.types = N.types), A.T = x;
    }
  }
  function Gj() {
  }
  function cd(e, n, r, l) {
    if (e.tag !== 5) throw Error(i(476));
    var d = mg(e).queue;
    hg(
      e,
      d,
      n,
      U,
      r === null ? Gj : function() {
        return pg(e), r(l);
      }
    );
  }
  function mg(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: U,
      baseState: U,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ma,
        lastRenderedState: U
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
        lastRenderedReducer: Ma,
        lastRenderedState: r
      },
      next: null
    }, e.memoizedState = n, e = e.alternate, e !== null && (e.memoizedState = n), n;
  }
  function pg(e) {
    var n = mg(e);
    n.next === null && (n = e.alternate.memoizedState), ki(
      e,
      n.next.queue,
      {},
      Bn()
    );
  }
  function ud() {
    return fn(Xi);
  }
  function gg() {
    return Yt().memoizedState;
  }
  function vg() {
    return Yt().memoizedState;
  }
  function Yj(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var r = Bn();
          e = Wa(r);
          var l = er(n, e, r);
          l !== null && (Mn(l, n, r), Ti(l, n, r)), n = { cache: Iu() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function Kj(e, n, r) {
    var l = Bn();
    r = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ho(e) ? bg(n, r) : (r = _u(e, n, r, l), r !== null && (Mn(r, e, l), xg(r, n, l)));
  }
  function yg(e, n, r) {
    var l = Bn();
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
    if (ho(e)) bg(n, d);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = n.lastRenderedReducer, h !== null))
        try {
          var x = n.lastRenderedState, N = h(x, r);
          if (d.hasEagerState = !0, d.eagerState = N, zn(N, x))
            return Gl(e, n, d, 0), _t === null && Pl(), !1;
        } catch {
        } finally {
        }
      if (r = _u(e, n, d, l), r !== null)
        return Mn(r, e, l), xg(r, n, l), !0;
    }
    return !1;
  }
  function dd(e, n, r, l) {
    if (l = {
      lane: 2,
      revertLane: Hd(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ho(e)) {
      if (n) throw Error(i(479));
    } else
      n = _u(
        e,
        r,
        l,
        2
      ), n !== null && Mn(n, e, 2);
  }
  function ho(e) {
    var n = e.alternate;
    return e === Ke || n !== null && n === Ke;
  }
  function bg(e, n) {
    _s = so = !0;
    var r = e.pending;
    r === null ? n.next = n : (n.next = r.next, r.next = n), e.pending = n;
  }
  function xg(e, n, r) {
    if ((r & 4194048) !== 0) {
      var l = n.lanes;
      l &= e.pendingLanes, r |= l, n.lanes = r, xe(e, r);
    }
  }
  var Di = {
    readContext: fn,
    use: oo,
    useCallback: Vt,
    useContext: Vt,
    useEffect: Vt,
    useImperativeHandle: Vt,
    useLayoutEffect: Vt,
    useInsertionEffect: Vt,
    useMemo: Vt,
    useReducer: Vt,
    useRef: Vt,
    useState: Vt,
    useDebugValue: Vt,
    useDeferredValue: Vt,
    useTransition: Vt,
    useSyncExternalStore: Vt,
    useId: Vt,
    useHostTransitionStatus: Vt,
    useFormState: Vt,
    useActionState: Vt,
    useOptimistic: Vt,
    useMemoCache: Vt,
    useCacheRefresh: Vt
  };
  Di.useEffectEvent = Vt;
  var Sg = {
    readContext: fn,
    use: oo,
    useCallback: function(e, n) {
      return En().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: fn,
    useEffect: rg,
    useImperativeHandle: function(e, n, r) {
      r = r != null ? r.concat([e]) : null, uo(
        4194308,
        4,
        og.bind(null, n, e),
        r
      );
    },
    useLayoutEffect: function(e, n) {
      return uo(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      uo(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var r = En();
      n = n === void 0 ? null : n;
      var l = e();
      if (Gr) {
        At(!0);
        try {
          e();
        } finally {
          At(!1);
        }
      }
      return r.memoizedState = [l, n], l;
    },
    useReducer: function(e, n, r) {
      var l = En();
      if (r !== void 0) {
        var d = r(n);
        if (Gr) {
          At(!0);
          try {
            r(n);
          } finally {
            At(!1);
          }
        }
      } else d = n;
      return l.memoizedState = l.baseState = d, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: d
      }, l.queue = e, e = e.dispatch = Kj.bind(
        null,
        Ke,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var n = En();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = rd(e);
      var n = e.queue, r = yg.bind(null, Ke, n);
      return n.dispatch = r, [e.memoizedState, r];
    },
    useDebugValue: ld,
    useDeferredValue: function(e, n) {
      var r = En();
      return od(r, e, n);
    },
    useTransition: function() {
      var e = rd(!1);
      return e = hg.bind(
        null,
        Ke,
        e.queue,
        !0,
        !1
      ), En().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, r) {
      var l = Ke, d = En();
      if (ut) {
        if (r === void 0)
          throw Error(i(407));
        r = r();
      } else {
        if (r = n(), _t === null)
          throw Error(i(349));
        (lt & 127) !== 0 || qp(l, n, r);
      }
      d.memoizedState = r;
      var h = { value: r, getSnapshot: n };
      return d.queue = h, rg(Fp.bind(null, l, h, e), [
        e
      ]), l.flags |= 2048, Ms(
        9,
        { destroy: void 0 },
        Hp.bind(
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
      var e = En(), n = _t.identifierPrefix;
      if (ut) {
        var r = va, l = ga;
        r = (l & ~(1 << 32 - Ut(l) - 1)).toString(32) + r, n = "_" + n + "R_" + r, r = io++, 0 < r && (n += "H" + r.toString(32)), n += "_";
      } else
        r = Vj++, n = "_" + n + "r_" + r.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: ud,
    useFormState: Wp,
    useActionState: Wp,
    useOptimistic: function(e) {
      var n = En();
      n.memoizedState = n.baseState = e;
      var r = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = r, n = dd.bind(
        null,
        Ke,
        !0,
        r
      ), r.dispatch = n, [e, n];
    },
    useMemoCache: td,
    useCacheRefresh: function() {
      return En().memoizedState = Yj.bind(
        null,
        Ke
      );
    },
    useEffectEvent: function(e) {
      var n = En(), r = { impl: e };
      return n.memoizedState = r, function() {
        if ((gt & 2) !== 0)
          throw Error(i(440));
        return r.impl.apply(void 0, arguments);
      };
    }
  }, fd = {
    readContext: fn,
    use: oo,
    useCallback: ug,
    useContext: fn,
    useEffect: id,
    useImperativeHandle: cg,
    useInsertionEffect: ig,
    useLayoutEffect: lg,
    useMemo: dg,
    useReducer: co,
    useRef: ag,
    useState: function() {
      return co(Ma);
    },
    useDebugValue: ld,
    useDeferredValue: function(e, n) {
      var r = Yt();
      return fg(
        r,
        jt.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = co(Ma)[0], n = Yt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        n
      ];
    },
    useSyncExternalStore: Vp,
    useId: gg,
    useHostTransitionStatus: ud,
    useFormState: eg,
    useActionState: eg,
    useOptimistic: function(e, n) {
      var r = Yt();
      return Yp(r, jt, e, n);
    },
    useMemoCache: td,
    useCacheRefresh: vg
  };
  fd.useEffectEvent = sg;
  var wg = {
    readContext: fn,
    use: oo,
    useCallback: ug,
    useContext: fn,
    useEffect: id,
    useImperativeHandle: cg,
    useInsertionEffect: ig,
    useLayoutEffect: lg,
    useMemo: dg,
    useReducer: ad,
    useRef: ag,
    useState: function() {
      return ad(Ma);
    },
    useDebugValue: ld,
    useDeferredValue: function(e, n) {
      var r = Yt();
      return jt === null ? od(r, e, n) : fg(
        r,
        jt.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = ad(Ma)[0], n = Yt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ai(e),
        n
      ];
    },
    useSyncExternalStore: Vp,
    useId: gg,
    useHostTransitionStatus: ud,
    useFormState: ng,
    useActionState: ng,
    useOptimistic: function(e, n) {
      var r = Yt();
      return jt !== null ? Yp(r, jt, e, n) : (r.baseState = e, [e, r.queue.dispatch]);
    },
    useMemoCache: td,
    useCacheRefresh: vg
  };
  wg.useEffectEvent = sg;
  function hd(e, n, r, l) {
    n = e.memoizedState, r = r(l, n), r = r == null ? n : v({}, n, r), e.memoizedState = r, e.lanes === 0 && (e.updateQueue.baseState = r);
  }
  var md = {
    enqueueSetState: function(e, n, r) {
      e = e._reactInternals;
      var l = Bn(), d = Wa(l);
      d.payload = n, r != null && (d.callback = r), n = er(e, d, l), n !== null && (Mn(n, e, l), Ti(n, e, l));
    },
    enqueueReplaceState: function(e, n, r) {
      e = e._reactInternals;
      var l = Bn(), d = Wa(l);
      d.tag = 1, d.payload = n, r != null && (d.callback = r), n = er(e, d, l), n !== null && (Mn(n, e, l), Ti(n, e, l));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var r = Bn(), l = Wa(r);
      l.tag = 2, n != null && (l.callback = n), n = er(e, l, r), n !== null && (Mn(n, e, r), Ti(n, e, r));
    }
  };
  function jg(e, n, r, l, d, h, x) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, h, x) : n.prototype && n.prototype.isPureReactComponent ? !bi(r, l) || !bi(d, h) : !0;
  }
  function Eg(e, n, r, l) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(r, l), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(r, l), n.state !== e && md.enqueueReplaceState(n, n.state, null);
  }
  function Yr(e, n) {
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
  function Ng(e) {
    Fl(e);
  }
  function Cg(e) {
    console.error(e);
  }
  function Tg(e) {
    Fl(e);
  }
  function mo(e, n) {
    try {
      var r = e.onUncaughtError;
      r(n.value, { componentStack: n.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function _g(e, n, r) {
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
  function pd(e, n, r) {
    return r = Wa(r), r.tag = 3, r.payload = { element: null }, r.callback = function() {
      mo(e, n);
    }, r;
  }
  function Rg(e) {
    return e = Wa(e), e.tag = 3, e;
  }
  function Mg(e, n, r, l) {
    var d = r.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var h = l.value;
      e.payload = function() {
        return d(h);
      }, e.callback = function() {
        _g(n, r, l);
      };
    }
    var x = r.stateNode;
    x !== null && typeof x.componentDidCatch == "function" && (e.callback = function() {
      _g(n, r, l), typeof d != "function" && (ir === null ? ir = /* @__PURE__ */ new Set([this]) : ir.add(this));
      var N = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: N !== null ? N : ""
      });
    });
  }
  function Xj(e, n, r, l, d) {
    if (r.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (n = r.alternate, n !== null && ws(
        n,
        r,
        d,
        !0
      ), r = Ln.current, r !== null) {
        switch (r.tag) {
          case 31:
          case 13:
            return Qn === null ? Co() : r.alternate === null && qt === 0 && (qt = 3), r.flags &= -257, r.flags |= 65536, r.lanes = d, l === eo ? r.flags |= 16384 : (n = r.updateQueue, n === null ? r.updateQueue = /* @__PURE__ */ new Set([l]) : n.add(l), Bd(e, l, d)), !1;
          case 22:
            return r.flags |= 65536, l === eo ? r.flags |= 16384 : (n = r.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, r.updateQueue = n) : (r = n.retryQueue, r === null ? n.retryQueue = /* @__PURE__ */ new Set([l]) : r.add(l)), Bd(e, l, d)), !1;
        }
        throw Error(i(435, r.tag));
      }
      return Bd(e, l, d), Co(), !1;
    }
    if (ut)
      return n = Ln.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = d, l !== zu && (e = Error(i(422), { cause: l }), wi(Gn(e, r)))) : (l !== zu && (n = Error(i(423), {
        cause: l
      }), wi(
        Gn(n, r)
      )), e = e.current.alternate, e.flags |= 65536, d &= -d, e.lanes |= d, l = Gn(l, r), d = pd(
        e.stateNode,
        l,
        d
      ), Pu(e, d), qt !== 4 && (qt = 2)), !1;
    var h = Error(i(520), { cause: l });
    if (h = Gn(h, r), Vi === null ? Vi = [h] : Vi.push(h), qt !== 4 && (qt = 2), n === null) return !0;
    l = Gn(l, r), r = n;
    do {
      switch (r.tag) {
        case 3:
          return r.flags |= 65536, e = d & -d, r.lanes |= e, e = pd(r.stateNode, l, e), Pu(r, e), !1;
        case 1:
          if (n = r.type, h = r.stateNode, (r.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (ir === null || !ir.has(h))))
            return r.flags |= 65536, d &= -d, r.lanes |= d, d = Rg(d), Mg(
              d,
              e,
              r,
              l
            ), Pu(r, d), !1;
      }
      r = r.return;
    } while (r !== null);
    return !1;
  }
  var gd = Error(i(461)), Wt = !1;
  function hn(e, n, r, l) {
    n.child = e === null ? zp(n, null, r, l) : Pr(
      n,
      e.child,
      r,
      l
    );
  }
  function Ag(e, n, r, l, d) {
    r = r.render;
    var h = n.ref;
    if ("ref" in l) {
      var x = {};
      for (var N in l)
        N !== "ref" && (x[N] = l[N]);
    } else x = l;
    return Vr(n), l = Zu(
      e,
      n,
      r,
      x,
      h,
      d
    ), N = Ju(), e !== null && !Wt ? (Wu(e, n, d), Aa(e, n, d)) : (ut && N && ku(n), n.flags |= 1, hn(e, n, l, d), n.child);
  }
  function kg(e, n, r, l, d) {
    if (e === null) {
      var h = r.type;
      return typeof h == "function" && !Ru(h) && h.defaultProps === void 0 && r.compare === null ? (n.tag = 15, n.type = h, Dg(
        e,
        n,
        h,
        l,
        d
      )) : (e = Kl(
        r.type,
        null,
        l,
        n,
        n.mode,
        d
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (h = e.child, !Ed(e, d)) {
      var x = h.memoizedProps;
      if (r = r.compare, r = r !== null ? r : bi, r(x, l) && e.ref === n.ref)
        return Aa(e, n, d);
    }
    return n.flags |= 1, e = Na(h, l), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Dg(e, n, r, l, d) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (bi(h, l) && e.ref === n.ref)
        if (Wt = !1, n.pendingProps = l = h, Ed(e, d))
          (e.flags & 131072) !== 0 && (Wt = !0);
        else
          return n.lanes = e.lanes, Aa(e, n, d);
    }
    return vd(
      e,
      n,
      r,
      l,
      d
    );
  }
  function zg(e, n, r, l) {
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
        return Og(
          e,
          n,
          h,
          r,
          l
        );
      }
      if ((r & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Jl(
          n,
          h !== null ? h.cachePool : null
        ), h !== null ? $p(n, h) : Yu(), Up(n);
      else
        return l = n.lanes = 536870912, Og(
          e,
          n,
          h !== null ? h.baseLanes | r : r,
          r,
          l
        );
    } else
      h !== null ? (Jl(n, h.cachePool), $p(n, h), nr(), n.memoizedState = null) : (e !== null && Jl(n, null), Yu(), nr());
    return hn(e, n, d, r), n.child;
  }
  function zi(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function Og(e, n, r, l, d) {
    var h = Vu();
    return h = h === null ? null : { parent: Zt._currentValue, pool: h }, n.memoizedState = {
      baseLanes: r,
      cachePool: h
    }, e !== null && Jl(n, null), Yu(), Up(n), e !== null && ws(e, n, l, !0), n.childLanes = d, null;
  }
  function po(e, n) {
    return n = vo(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function Lg(e, n, r) {
    return Pr(n, e.child, null, r), e = po(n, n.pendingProps), e.flags |= 2, $n(n), n.memoizedState = null, e;
  }
  function Qj(e, n, r) {
    var l = n.pendingProps, d = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (ut) {
        if (l.mode === "hidden")
          return e = po(n, l), n.lanes = 536870912, zi(null, e);
        if (Xu(n), (e = Dt) ? (e = Kv(
          e,
          Xn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Ka !== null ? { id: ga, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, r = bp(e), r.return = n, n.child = r, dn = n, Dt = null)) : e = null, e === null) throw Qa(n);
        return n.lanes = 536870912, null;
      }
      return po(n, l);
    }
    var h = e.memoizedState;
    if (h !== null) {
      var x = h.dehydrated;
      if (Xu(n), d)
        if (n.flags & 256)
          n.flags &= -257, n = Lg(
            e,
            n,
            r
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(i(558));
      else if (Wt || ws(e, n, r, !1), d = (r & e.childLanes) !== 0, Wt || d) {
        if (l = _t, l !== null && (x = _(l, r), x !== 0 && x !== h.retryLane))
          throw h.retryLane = x, $r(e, x), Mn(l, e, x), gd;
        Co(), n = Lg(
          e,
          n,
          r
        );
      } else
        e = h.treeContext, Dt = Zn(x.nextSibling), dn = n, ut = !0, Xa = null, Xn = !1, e !== null && wp(n, e), n = po(n, l), n.flags |= 4096;
      return n;
    }
    return e = Na(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function go(e, n) {
    var r = n.ref;
    if (r === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof r != "function" && typeof r != "object")
        throw Error(i(284));
      (e === null || e.ref !== r) && (n.flags |= 4194816);
    }
  }
  function vd(e, n, r, l, d) {
    return Vr(n), r = Zu(
      e,
      n,
      r,
      l,
      void 0,
      d
    ), l = Ju(), e !== null && !Wt ? (Wu(e, n, d), Aa(e, n, d)) : (ut && l && ku(n), n.flags |= 1, hn(e, n, r, d), n.child);
  }
  function $g(e, n, r, l, d, h) {
    return Vr(n), n.updateQueue = null, r = Bp(
      n,
      l,
      r,
      d
    ), Ip(e), l = Ju(), e !== null && !Wt ? (Wu(e, n, h), Aa(e, n, h)) : (ut && l && ku(n), n.flags |= 1, hn(e, n, r, h), n.child);
  }
  function Ug(e, n, r, l, d) {
    if (Vr(n), n.stateNode === null) {
      var h = ys, x = r.contextType;
      typeof x == "object" && x !== null && (h = fn(x)), h = new r(l, h), n.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null, h.updater = md, n.stateNode = h, h._reactInternals = n, h = n.stateNode, h.props = l, h.state = n.memoizedState, h.refs = {}, Hu(n), x = r.contextType, h.context = typeof x == "object" && x !== null ? fn(x) : ys, h.state = n.memoizedState, x = r.getDerivedStateFromProps, typeof x == "function" && (hd(
        n,
        r,
        x,
        l
      ), h.state = n.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (x = h.state, typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(), x !== h.state && md.enqueueReplaceState(h, h.state, null), Ri(n, l, h, d), _i(), h.state = n.memoizedState), typeof h.componentDidMount == "function" && (n.flags |= 4194308), l = !0;
    } else if (e === null) {
      h = n.stateNode;
      var N = n.memoizedProps, L = Yr(r, N);
      h.props = L;
      var ie = h.context, de = r.contextType;
      x = ys, typeof de == "object" && de !== null && (x = fn(de));
      var me = r.getDerivedStateFromProps;
      de = typeof me == "function" || typeof h.getSnapshotBeforeUpdate == "function", N = n.pendingProps !== N, de || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (N || ie !== x) && Eg(
        n,
        h,
        l,
        x
      ), Ja = !1;
      var le = n.memoizedState;
      h.state = le, Ri(n, l, h, d), _i(), ie = n.memoizedState, N || le !== ie || Ja ? (typeof me == "function" && (hd(
        n,
        r,
        me,
        l
      ), ie = n.memoizedState), (L = Ja || jg(
        n,
        r,
        L,
        l,
        le,
        ie,
        x
      )) ? (de || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = l, n.memoizedState = ie), h.props = l, h.state = ie, h.context = x, l = L) : (typeof h.componentDidMount == "function" && (n.flags |= 4194308), l = !1);
    } else {
      h = n.stateNode, Fu(e, n), x = n.memoizedProps, de = Yr(r, x), h.props = de, me = n.pendingProps, le = h.context, ie = r.contextType, L = ys, typeof ie == "object" && ie !== null && (L = fn(ie)), N = r.getDerivedStateFromProps, (ie = typeof N == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (x !== me || le !== L) && Eg(
        n,
        h,
        l,
        L
      ), Ja = !1, le = n.memoizedState, h.state = le, Ri(n, l, h, d), _i();
      var ce = n.memoizedState;
      x !== me || le !== ce || Ja || e !== null && e.dependencies !== null && Ql(e.dependencies) ? (typeof N == "function" && (hd(
        n,
        r,
        N,
        l
      ), ce = n.memoizedState), (de = Ja || jg(
        n,
        r,
        de,
        l,
        le,
        ce,
        L
      ) || e !== null && e.dependencies !== null && Ql(e.dependencies)) ? (ie || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(l, ce, L), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(
        l,
        ce,
        L
      )), typeof h.componentDidUpdate == "function" && (n.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 1024), n.memoizedProps = l, n.memoizedState = ce), h.props = l, h.state = ce, h.context = L, l = de) : (typeof h.componentDidUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && le === e.memoizedState || (n.flags |= 1024), l = !1);
    }
    return h = l, go(e, n), l = (n.flags & 128) !== 0, h || l ? (h = n.stateNode, r = l && typeof r.getDerivedStateFromError != "function" ? null : h.render(), n.flags |= 1, e !== null && l ? (n.child = Pr(
      n,
      e.child,
      null,
      d
    ), n.child = Pr(
      n,
      null,
      r,
      d
    )) : hn(e, n, r, d), n.memoizedState = h.state, e = n.child) : e = Aa(
      e,
      n,
      d
    ), e;
  }
  function Ig(e, n, r, l) {
    return Ir(), n.flags |= 256, hn(e, n, r, l), n.child;
  }
  var yd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bd(e) {
    return { baseLanes: e, cachePool: _p() };
  }
  function xd(e, n, r) {
    return e = e !== null ? e.childLanes & ~r : 0, n && (e |= In), e;
  }
  function Bg(e, n, r) {
    var l = n.pendingProps, d = !1, h = (n.flags & 128) !== 0, x;
    if ((x = h) || (x = e !== null && e.memoizedState === null ? !1 : (Gt.current & 2) !== 0), x && (d = !0, n.flags &= -129), x = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (ut) {
        if (d ? tr(n) : nr(), (e = Dt) ? (e = Kv(
          e,
          Xn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: Ka !== null ? { id: ga, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, r = bp(e), r.return = n, n.child = r, dn = n, Dt = null)) : e = null, e === null) throw Qa(n);
        return nf(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      var N = l.children;
      return l = l.fallback, d ? (nr(), d = n.mode, N = vo(
        { mode: "hidden", children: N },
        d
      ), l = Ur(
        l,
        d,
        r,
        null
      ), N.return = n, l.return = n, N.sibling = l, n.child = N, l = n.child, l.memoizedState = bd(r), l.childLanes = xd(
        e,
        x,
        r
      ), n.memoizedState = yd, zi(null, l)) : (tr(n), Sd(n, N));
    }
    var L = e.memoizedState;
    if (L !== null && (N = L.dehydrated, N !== null)) {
      if (h)
        n.flags & 256 ? (tr(n), n.flags &= -257, n = wd(
          e,
          n,
          r
        )) : n.memoizedState !== null ? (nr(), n.child = e.child, n.flags |= 128, n = null) : (nr(), N = l.fallback, d = n.mode, l = vo(
          { mode: "visible", children: l.children },
          d
        ), N = Ur(
          N,
          d,
          r,
          null
        ), N.flags |= 2, l.return = n, N.return = n, l.sibling = N, n.child = l, Pr(
          n,
          e.child,
          null,
          r
        ), l = n.child, l.memoizedState = bd(r), l.childLanes = xd(
          e,
          x,
          r
        ), n.memoizedState = yd, n = zi(null, l));
      else if (tr(n), nf(N)) {
        if (x = N.nextSibling && N.nextSibling.dataset, x) var ie = x.dgst;
        x = ie, l = Error(i(419)), l.stack = "", l.digest = x, wi({ value: l, source: null, stack: null }), n = wd(
          e,
          n,
          r
        );
      } else if (Wt || ws(e, n, r, !1), x = (r & e.childLanes) !== 0, Wt || x) {
        if (x = _t, x !== null && (l = _(x, r), l !== 0 && l !== L.retryLane))
          throw L.retryLane = l, $r(e, l), Mn(x, e, l), gd;
        tf(N) || Co(), n = wd(
          e,
          n,
          r
        );
      } else
        tf(N) ? (n.flags |= 192, n.child = e.child, n = null) : (e = L.treeContext, Dt = Zn(
          N.nextSibling
        ), dn = n, ut = !0, Xa = null, Xn = !1, e !== null && wp(n, e), n = Sd(
          n,
          l.children
        ), n.flags |= 4096);
      return n;
    }
    return d ? (nr(), N = l.fallback, d = n.mode, L = e.child, ie = L.sibling, l = Na(L, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = L.subtreeFlags & 65011712, ie !== null ? N = Na(
      ie,
      N
    ) : (N = Ur(
      N,
      d,
      r,
      null
    ), N.flags |= 2), N.return = n, l.return = n, l.sibling = N, n.child = l, zi(null, l), l = n.child, N = e.child.memoizedState, N === null ? N = bd(r) : (d = N.cachePool, d !== null ? (L = Zt._currentValue, d = d.parent !== L ? { parent: L, pool: L } : d) : d = _p(), N = {
      baseLanes: N.baseLanes | r,
      cachePool: d
    }), l.memoizedState = N, l.childLanes = xd(
      e,
      x,
      r
    ), n.memoizedState = yd, zi(e.child, l)) : (tr(n), r = e.child, e = r.sibling, r = Na(r, {
      mode: "visible",
      children: l.children
    }), r.return = n, r.sibling = null, e !== null && (x = n.deletions, x === null ? (n.deletions = [e], n.flags |= 16) : x.push(e)), n.child = r, n.memoizedState = null, r);
  }
  function Sd(e, n) {
    return n = vo(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function vo(e, n) {
    return e = On(22, e, null, n), e.lanes = 0, e;
  }
  function wd(e, n, r) {
    return Pr(n, e.child, null, r), e = Sd(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function Vg(e, n, r) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n), $u(e.return, n, r);
  }
  function jd(e, n, r, l, d, h) {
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
  function qg(e, n, r) {
    var l = n.pendingProps, d = l.revealOrder, h = l.tail;
    l = l.children;
    var x = Gt.current, N = (x & 2) !== 0;
    if (N ? (x = x & 1 | 2, n.flags |= 128) : x &= 1, F(Gt, x), hn(e, n, l, r), l = ut ? Si : 0, !N && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Vg(e, r, n);
        else if (e.tag === 19)
          Vg(e, r, n);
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
          e = r.alternate, e !== null && ro(e) === null && (d = r), r = r.sibling;
        r = d, r === null ? (d = n.child, n.child = null) : (d = r.sibling, r.sibling = null), jd(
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
          if (e = d.alternate, e !== null && ro(e) === null) {
            n.child = d;
            break;
          }
          e = d.sibling, d.sibling = r, r = d, d = e;
        }
        jd(
          n,
          !0,
          r,
          null,
          h,
          l
        );
        break;
      case "together":
        jd(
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
  function Aa(e, n, r) {
    if (e !== null && (n.dependencies = e.dependencies), sr |= n.lanes, (r & n.childLanes) === 0)
      if (e !== null) {
        if (ws(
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
      for (e = n.child, r = Na(e, e.pendingProps), n.child = r, r.return = n; e.sibling !== null; )
        e = e.sibling, r = r.sibling = Na(e, e.pendingProps), r.return = n;
      r.sibling = null;
    }
    return n.child;
  }
  function Ed(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ql(e)));
  }
  function Zj(e, n, r) {
    switch (n.tag) {
      case 3:
        ve(n, n.stateNode.containerInfo), Za(n, Zt, e.memoizedState.cache), Ir();
        break;
      case 27:
      case 5:
        st(n);
        break;
      case 4:
        ve(n, n.stateNode.containerInfo);
        break;
      case 10:
        Za(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, Xu(n), null;
        break;
      case 13:
        var l = n.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (tr(n), n.flags |= 128, null) : (r & n.child.childLanes) !== 0 ? Bg(e, n, r) : (tr(n), e = Aa(
            e,
            n,
            r
          ), e !== null ? e.sibling : null);
        tr(n);
        break;
      case 19:
        var d = (e.flags & 128) !== 0;
        if (l = (r & n.childLanes) !== 0, l || (ws(
          e,
          n,
          r,
          !1
        ), l = (r & n.childLanes) !== 0), d) {
          if (l)
            return qg(
              e,
              n,
              r
            );
          n.flags |= 128;
        }
        if (d = n.memoizedState, d !== null && (d.rendering = null, d.tail = null, d.lastEffect = null), F(Gt, Gt.current), l) break;
        return null;
      case 22:
        return n.lanes = 0, zg(
          e,
          n,
          r,
          n.pendingProps
        );
      case 24:
        Za(n, Zt, e.memoizedState.cache);
    }
    return Aa(e, n, r);
  }
  function Hg(e, n, r) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        Wt = !0;
      else {
        if (!Ed(e, r) && (n.flags & 128) === 0)
          return Wt = !1, Zj(
            e,
            n,
            r
          );
        Wt = (e.flags & 131072) !== 0;
      }
    else
      Wt = !1, ut && (n.flags & 1048576) !== 0 && Sp(n, Si, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var l = n.pendingProps;
          if (e = Hr(n.elementType), n.type = e, typeof e == "function")
            Ru(e) ? (l = Yr(e, l), n.tag = 1, n = Ug(
              null,
              n,
              e,
              l,
              r
            )) : (n.tag = 0, n = vd(
              null,
              n,
              e,
              l,
              r
            ));
          else {
            if (e != null) {
              var d = e.$$typeof;
              if (d === C) {
                n.tag = 11, n = Ag(
                  null,
                  n,
                  e,
                  l,
                  r
                );
                break e;
              } else if (d === J) {
                n.tag = 14, n = kg(
                  null,
                  n,
                  e,
                  l,
                  r
                );
                break e;
              }
            }
            throw n = Z(e) || e, Error(i(306, n, ""));
          }
        }
        return n;
      case 0:
        return vd(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 1:
        return l = n.type, d = Yr(
          l,
          n.pendingProps
        ), Ug(
          e,
          n,
          l,
          d,
          r
        );
      case 3:
        e: {
          if (ve(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(i(387));
          l = n.pendingProps;
          var h = n.memoizedState;
          d = h.element, Fu(e, n), Ri(n, l, null, r);
          var x = n.memoizedState;
          if (l = x.cache, Za(n, Zt, l), l !== h.cache && Uu(
            n,
            [Zt],
            r,
            !0
          ), _i(), l = x.element, h.isDehydrated)
            if (h = {
              element: l,
              isDehydrated: !1,
              cache: x.cache
            }, n.updateQueue.baseState = h, n.memoizedState = h, n.flags & 256) {
              n = Ig(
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
              ), wi(d), n = Ig(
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
              for (Dt = Zn(e.firstChild), dn = n, ut = !0, Xa = null, Xn = !0, r = zp(
                n,
                null,
                l,
                r
              ), n.child = r; r; )
                r.flags = r.flags & -3 | 4096, r = r.sibling;
            }
          else {
            if (Ir(), l === d) {
              n = Aa(
                e,
                n,
                r
              );
              break e;
            }
            hn(e, n, l, r);
          }
          n = n.child;
        }
        return n;
      case 26:
        return go(e, n), e === null ? (r = ey(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = r : ut || (r = n.type, e = n.pendingProps, l = Do(
          re.current
        ).createElement(r), l[be] = n, l[we] = e, mn(l, r, e), Rt(l), n.stateNode = l) : n.memoizedState = ey(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return st(n), e === null && ut && (l = n.stateNode = Zv(
          n.type,
          n.pendingProps,
          re.current
        ), dn = n, Xn = !0, d = Dt, ur(n.type) ? (af = d, Dt = Zn(l.firstChild)) : Dt = d), hn(
          e,
          n,
          n.pendingProps.children,
          r
        ), go(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && ut && ((d = l = Dt) && (l = TE(
          l,
          n.type,
          n.pendingProps,
          Xn
        ), l !== null ? (n.stateNode = l, dn = n, Dt = Zn(l.firstChild), Xn = !1, d = !0) : d = !1), d || Qa(n)), st(n), d = n.type, h = n.pendingProps, x = e !== null ? e.memoizedProps : null, l = h.children, Jd(d, h) ? l = null : x !== null && Jd(d, x) && (n.flags |= 32), n.memoizedState !== null && (d = Zu(
          e,
          n,
          qj,
          null,
          null,
          r
        ), Xi._currentValue = d), go(e, n), hn(e, n, l, r), n.child;
      case 6:
        return e === null && ut && ((e = r = Dt) && (r = _E(
          r,
          n.pendingProps,
          Xn
        ), r !== null ? (n.stateNode = r, dn = n, Dt = null, e = !0) : e = !1), e || Qa(n)), null;
      case 13:
        return Bg(e, n, r);
      case 4:
        return ve(
          n,
          n.stateNode.containerInfo
        ), l = n.pendingProps, e === null ? n.child = Pr(
          n,
          null,
          l,
          r
        ) : hn(e, n, l, r), n.child;
      case 11:
        return Ag(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 7:
        return hn(
          e,
          n,
          n.pendingProps,
          r
        ), n.child;
      case 8:
        return hn(
          e,
          n,
          n.pendingProps.children,
          r
        ), n.child;
      case 12:
        return hn(
          e,
          n,
          n.pendingProps.children,
          r
        ), n.child;
      case 10:
        return l = n.pendingProps, Za(n, n.type, l.value), hn(e, n, l.children, r), n.child;
      case 9:
        return d = n.type._context, l = n.pendingProps.children, Vr(n), d = fn(d), l = l(d), n.flags |= 1, hn(e, n, l, r), n.child;
      case 14:
        return kg(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 15:
        return Dg(
          e,
          n,
          n.type,
          n.pendingProps,
          r
        );
      case 19:
        return qg(e, n, r);
      case 31:
        return Qj(e, n, r);
      case 22:
        return zg(
          e,
          n,
          r,
          n.pendingProps
        );
      case 24:
        return Vr(n), l = fn(Zt), e === null ? (d = Vu(), d === null && (d = _t, h = Iu(), d.pooledCache = h, h.refCount++, h !== null && (d.pooledCacheLanes |= r), d = h), n.memoizedState = { parent: l, cache: d }, Hu(n), Za(n, Zt, d)) : ((e.lanes & r) !== 0 && (Fu(e, n), Ri(n, null, null, r), _i()), d = e.memoizedState, h = n.memoizedState, d.parent !== l ? (d = { parent: l, cache: l }, n.memoizedState = d, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = d), Za(n, Zt, l)) : (l = h.cache, Za(n, Zt, l), l !== d.cache && Uu(
          n,
          [Zt],
          r,
          !0
        ))), hn(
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
  function ka(e) {
    e.flags |= 4;
  }
  function Nd(e, n, r, l, d) {
    if ((n = (e.mode & 32) !== 0) && (n = !1), n) {
      if (e.flags |= 16777216, (d & 335544128) === d)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (gv()) e.flags |= 8192;
        else
          throw Fr = eo, qu;
    } else e.flags &= -16777217;
  }
  function Fg(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !sy(n))
      if (gv()) e.flags |= 8192;
      else
        throw Fr = eo, qu;
  }
  function yo(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? ge() : 536870912, e.lanes |= n, zs |= n);
  }
  function Oi(e, n) {
    if (!ut)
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
  function zt(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, r = 0, l = 0;
    if (n)
      for (var d = e.child; d !== null; )
        r |= d.lanes | d.childLanes, l |= d.subtreeFlags & 65011712, l |= d.flags & 65011712, d.return = e, d = d.sibling;
    else
      for (d = e.child; d !== null; )
        r |= d.lanes | d.childLanes, l |= d.subtreeFlags, l |= d.flags, d.return = e, d = d.sibling;
    return e.subtreeFlags |= l, e.childLanes = r, n;
  }
  function Jj(e, n, r) {
    var l = n.pendingProps;
    switch (Du(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return zt(n), null;
      case 1:
        return zt(n), null;
      case 3:
        return r = n.stateNode, l = null, e !== null && (l = e.memoizedState.cache), n.memoizedState.cache !== l && (n.flags |= 2048), _a(Zt), _e(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ss(n) ? ka(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, Ou())), zt(n), null;
      case 26:
        var d = n.type, h = n.memoizedState;
        return e === null ? (ka(n), h !== null ? (zt(n), Fg(n, h)) : (zt(n), Nd(
          n,
          d,
          null,
          l,
          r
        ))) : h ? h !== e.memoizedState ? (ka(n), zt(n), Fg(n, h)) : (zt(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== l && ka(n), zt(n), Nd(
          n,
          d,
          e,
          l,
          r
        )), null;
      case 27:
        if (Ce(n), r = re.current, d = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== l && ka(n);
        else {
          if (!l) {
            if (n.stateNode === null)
              throw Error(i(166));
            return zt(n), null;
          }
          e = q.current, Ss(n) ? jp(n) : (e = Zv(d, l, r), n.stateNode = e, ka(n));
        }
        return zt(n), null;
      case 5:
        if (Ce(n), d = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== l && ka(n);
        else {
          if (!l) {
            if (n.stateNode === null)
              throw Error(i(166));
            return zt(n), null;
          }
          if (h = q.current, Ss(n))
            jp(n);
          else {
            var x = Do(
              re.current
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
            h[be] = n, h[we] = l;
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
            e: switch (mn(h, d, l), d) {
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
            l && ka(n);
          }
        }
        return zt(n), Nd(
          n,
          n.type,
          e === null ? null : e.memoizedProps,
          n.pendingProps,
          r
        ), null;
      case 6:
        if (e && n.stateNode != null)
          e.memoizedProps !== l && ka(n);
        else {
          if (typeof l != "string" && n.stateNode === null)
            throw Error(i(166));
          if (e = re.current, Ss(n)) {
            if (e = n.stateNode, r = n.memoizedProps, l = null, d = dn, d !== null)
              switch (d.tag) {
                case 27:
                case 5:
                  l = d.memoizedProps;
              }
            e[be] = n, e = !!(e.nodeValue === r || l !== null && l.suppressHydrationWarning === !0 || Bv(e.nodeValue, r)), e || Qa(n, !0);
          } else
            e = Do(e).createTextNode(
              l
            ), e[be] = n, n.stateNode = e;
        }
        return zt(n), null;
      case 31:
        if (r = n.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Ss(n), r !== null) {
            if (e === null) {
              if (!l) throw Error(i(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(557));
              e[be] = n;
            } else
              Ir(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            zt(n), e = !1;
          } else
            r = Ou(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), e = !0;
          if (!e)
            return n.flags & 256 ? ($n(n), n) : ($n(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(i(558));
        }
        return zt(n), null;
      case 13:
        if (l = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (d = Ss(n), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(i(318));
              if (d = n.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(i(317));
              d[be] = n;
            } else
              Ir(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            zt(n), d = !1;
          } else
            d = Ou(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = d), d = !0;
          if (!d)
            return n.flags & 256 ? ($n(n), n) : ($n(n), null);
        }
        return $n(n), (n.flags & 128) !== 0 ? (n.lanes = r, n) : (r = l !== null, e = e !== null && e.memoizedState !== null, r && (l = n.child, d = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (d = l.alternate.memoizedState.cachePool.pool), h = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (h = l.memoizedState.cachePool.pool), h !== d && (l.flags |= 2048)), r !== e && r && (n.child.flags |= 8192), yo(n, n.updateQueue), zt(n), null);
      case 4:
        return _e(), e === null && Yd(n.stateNode.containerInfo), zt(n), null;
      case 10:
        return _a(n.type), zt(n), null;
      case 19:
        if (ae(Gt), l = n.memoizedState, l === null) return zt(n), null;
        if (d = (n.flags & 128) !== 0, h = l.rendering, h === null)
          if (d) Oi(l, !1);
          else {
            if (qt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (h = ro(e), h !== null) {
                  for (n.flags |= 128, Oi(l, !1), e = h.updateQueue, n.updateQueue = e, yo(n, e), n.subtreeFlags = 0, e = r, r = n.child; r !== null; )
                    yp(r, e), r = r.sibling;
                  return F(
                    Gt,
                    Gt.current & 1 | 2
                  ), ut && Ca(n, l.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            l.tail !== null && ht() > jo && (n.flags |= 128, d = !0, Oi(l, !1), n.lanes = 4194304);
          }
        else {
          if (!d)
            if (e = ro(h), e !== null) {
              if (n.flags |= 128, d = !0, e = e.updateQueue, n.updateQueue = e, yo(n, e), Oi(l, !0), l.tail === null && l.tailMode === "hidden" && !h.alternate && !ut)
                return zt(n), null;
            } else
              2 * ht() - l.renderingStartTime > jo && r !== 536870912 && (n.flags |= 128, d = !0, Oi(l, !1), n.lanes = 4194304);
          l.isBackwards ? (h.sibling = n.child, n.child = h) : (e = l.last, e !== null ? e.sibling = h : n.child = h, l.last = h);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = ht(), e.sibling = null, r = Gt.current, F(
          Gt,
          d ? r & 1 | 2 : r & 1
        ), ut && Ca(n, l.treeForkCount), e) : (zt(n), null);
      case 22:
      case 23:
        return $n(n), Ku(), l = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (n.flags |= 8192) : l && (n.flags |= 8192), l ? (r & 536870912) !== 0 && (n.flags & 128) === 0 && (zt(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : zt(n), r = n.updateQueue, r !== null && yo(n, r.retryQueue), r = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (r = e.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== r && (n.flags |= 2048), e !== null && ae(qr), null;
      case 24:
        return r = null, e !== null && (r = e.memoizedState.cache), n.memoizedState.cache !== r && (n.flags |= 2048), _a(Zt), zt(n), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i(156, n.tag));
  }
  function Wj(e, n) {
    switch (Du(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return _a(Zt), _e(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return Ce(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if ($n(n), n.alternate === null)
            throw Error(i(340));
          Ir();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if ($n(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(i(340));
          Ir();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return ae(Gt), null;
      case 4:
        return _e(), null;
      case 10:
        return _a(n.type), null;
      case 22:
      case 23:
        return $n(n), Ku(), e !== null && ae(qr), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return _a(Zt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Pg(e, n) {
    switch (Du(n), n.tag) {
      case 3:
        _a(Zt), _e();
        break;
      case 26:
      case 27:
      case 5:
        Ce(n);
        break;
      case 4:
        _e();
        break;
      case 31:
        n.memoizedState !== null && $n(n);
        break;
      case 13:
        $n(n);
        break;
      case 19:
        ae(Gt);
        break;
      case 10:
        _a(n.type);
        break;
      case 22:
      case 23:
        $n(n), Ku(), e !== null && ae(qr);
        break;
      case 24:
        _a(Zt);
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
    } catch (N) {
      xt(n, n.return, N);
    }
  }
  function ar(e, n, r) {
    try {
      var l = n.updateQueue, d = l !== null ? l.lastEffect : null;
      if (d !== null) {
        var h = d.next;
        l = h;
        do {
          if ((l.tag & e) === e) {
            var x = l.inst, N = x.destroy;
            if (N !== void 0) {
              x.destroy = void 0, d = n;
              var L = r, ie = N;
              try {
                ie();
              } catch (de) {
                xt(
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
      xt(n, n.return, de);
    }
  }
  function Gg(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var r = e.stateNode;
      try {
        Lp(n, r);
      } catch (l) {
        xt(e, e.return, l);
      }
    }
  }
  function Yg(e, n, r) {
    r.props = Yr(
      e.type,
      e.memoizedProps
    ), r.state = e.memoizedState;
    try {
      r.componentWillUnmount();
    } catch (l) {
      xt(e, n, l);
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
      xt(e, n, d);
    }
  }
  function ya(e, n) {
    var r = e.ref, l = e.refCleanup;
    if (r !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (d) {
          xt(e, n, d);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof r == "function")
        try {
          r(null);
        } catch (d) {
          xt(e, n, d);
        }
      else r.current = null;
  }
  function Kg(e) {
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
      xt(e, e.return, d);
    }
  }
  function Cd(e, n, r) {
    try {
      var l = e.stateNode;
      SE(l, e.type, r, n), l[we] = n;
    } catch (d) {
      xt(e, e.return, d);
    }
  }
  function Xg(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ur(e.type) || e.tag === 4;
  }
  function Td(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Xg(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ur(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function _d(e, n, r) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, n ? (r.nodeType === 9 ? r.body : r.nodeName === "HTML" ? r.ownerDocument.body : r).insertBefore(e, n) : (n = r.nodeType === 9 ? r.body : r.nodeName === "HTML" ? r.ownerDocument.body : r, n.appendChild(e), r = r._reactRootContainer, r != null || n.onclick !== null || (n.onclick = ja));
    else if (l !== 4 && (l === 27 && ur(e.type) && (r = e.stateNode, n = null), e = e.child, e !== null))
      for (_d(e, n, r), e = e.sibling; e !== null; )
        _d(e, n, r), e = e.sibling;
  }
  function bo(e, n, r) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, n ? r.insertBefore(e, n) : r.appendChild(e);
    else if (l !== 4 && (l === 27 && ur(e.type) && (r = e.stateNode), e = e.child, e !== null))
      for (bo(e, n, r), e = e.sibling; e !== null; )
        bo(e, n, r), e = e.sibling;
  }
  function Qg(e) {
    var n = e.stateNode, r = e.memoizedProps;
    try {
      for (var l = e.type, d = n.attributes; d.length; )
        n.removeAttributeNode(d[0]);
      mn(n, l, r), n[be] = e, n[we] = r;
    } catch (h) {
      xt(e, e.return, h);
    }
  }
  var Da = !1, en = !1, Rd = !1, Zg = typeof WeakSet == "function" ? WeakSet : Set, cn = null;
  function eE(e, n) {
    if (e = e.containerInfo, Qd = Bo, e = cp(e), wu(e)) {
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
            var x = 0, N = -1, L = -1, ie = 0, de = 0, me = e, le = null;
            t: for (; ; ) {
              for (var ce; me !== r || d !== 0 && me.nodeType !== 3 || (N = x + d), me !== h || l !== 0 && me.nodeType !== 3 || (L = x + l), me.nodeType === 3 && (x += me.nodeValue.length), (ce = me.firstChild) !== null; )
                le = me, me = ce;
              for (; ; ) {
                if (me === e) break t;
                if (le === r && ++ie === d && (N = x), le === h && ++de === l && (L = x), (ce = me.nextSibling) !== null) break;
                me = le, le = me.parentNode;
              }
              me = ce;
            }
            r = N === -1 || L === -1 ? null : { start: N, end: L };
          } else r = null;
        }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (Zd = { focusedElem: e, selectionRange: r }, Bo = !1, cn = n; cn !== null; )
      if (n = cn, e = n.child, (n.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = n, cn = e;
      else
        for (; cn !== null; ) {
          switch (n = cn, h = n.alternate, e = n.flags, n.tag) {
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
                  var ke = Yr(
                    r.type,
                    d
                  );
                  e = l.getSnapshotBeforeUpdate(
                    ke,
                    h
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (qe) {
                  xt(
                    r,
                    r.return,
                    qe
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = n.stateNode.containerInfo, r = e.nodeType, r === 9)
                  ef(e);
                else if (r === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      ef(e);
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
            e.return = n.return, cn = e;
            break;
          }
          cn = n.return;
        }
  }
  function Jg(e, n, r) {
    var l = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        Oa(e, r), l & 4 && Li(5, r);
        break;
      case 1:
        if (Oa(e, r), l & 4)
          if (e = r.stateNode, n === null)
            try {
              e.componentDidMount();
            } catch (x) {
              xt(r, r.return, x);
            }
          else {
            var d = Yr(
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
              xt(
                r,
                r.return,
                x
              );
            }
          }
        l & 64 && Gg(r), l & 512 && $i(r, r.return);
        break;
      case 3:
        if (Oa(e, r), l & 64 && (e = r.updateQueue, e !== null)) {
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
            Lp(e, n);
          } catch (x) {
            xt(r, r.return, x);
          }
        }
        break;
      case 27:
        n === null && l & 4 && Qg(r);
      case 26:
      case 5:
        Oa(e, r), n === null && l & 4 && Kg(r), l & 512 && $i(r, r.return);
        break;
      case 12:
        Oa(e, r);
        break;
      case 31:
        Oa(e, r), l & 4 && tv(e, r);
        break;
      case 13:
        Oa(e, r), l & 4 && nv(e, r), l & 64 && (e = r.memoizedState, e !== null && (e = e.dehydrated, e !== null && (r = cE.bind(
          null,
          r
        ), RE(e, r))));
        break;
      case 22:
        if (l = r.memoizedState !== null || Da, !l) {
          n = n !== null && n.memoizedState !== null || en, d = Da;
          var h = en;
          Da = l, (en = n) && !h ? La(
            e,
            r,
            (r.subtreeFlags & 8772) !== 0
          ) : Oa(e, r), Da = d, en = h;
        }
        break;
      case 30:
        break;
      default:
        Oa(e, r);
    }
  }
  function Wg(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Wg(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Tt(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $t = null, Cn = !1;
  function za(e, n, r) {
    for (r = r.child; r !== null; )
      ev(e, n, r), r = r.sibling;
  }
  function ev(e, n, r) {
    if (Ht && typeof Ht.onCommitFiberUnmount == "function")
      try {
        Ht.onCommitFiberUnmount(gn, r);
      } catch {
      }
    switch (r.tag) {
      case 26:
        en || ya(r, n), za(
          e,
          n,
          r
        ), r.memoizedState ? r.memoizedState.count-- : r.stateNode && (r = r.stateNode, r.parentNode.removeChild(r));
        break;
      case 27:
        en || ya(r, n);
        var l = $t, d = Cn;
        ur(r.type) && ($t = r.stateNode, Cn = !1), za(
          e,
          n,
          r
        ), Gi(r.stateNode), $t = l, Cn = d;
        break;
      case 5:
        en || ya(r, n);
      case 6:
        if (l = $t, d = Cn, $t = null, za(
          e,
          n,
          r
        ), $t = l, Cn = d, $t !== null)
          if (Cn)
            try {
              ($t.nodeType === 9 ? $t.body : $t.nodeName === "HTML" ? $t.ownerDocument.body : $t).removeChild(r.stateNode);
            } catch (h) {
              xt(
                r,
                n,
                h
              );
            }
          else
            try {
              $t.removeChild(r.stateNode);
            } catch (h) {
              xt(
                r,
                n,
                h
              );
            }
        break;
      case 18:
        $t !== null && (Cn ? (e = $t, Gv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          r.stateNode
        ), qs(e)) : Gv($t, r.stateNode));
        break;
      case 4:
        l = $t, d = Cn, $t = r.stateNode.containerInfo, Cn = !0, za(
          e,
          n,
          r
        ), $t = l, Cn = d;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ar(2, r, n), en || ar(4, r, n), za(
          e,
          n,
          r
        );
        break;
      case 1:
        en || (ya(r, n), l = r.stateNode, typeof l.componentWillUnmount == "function" && Yg(
          r,
          n,
          l
        )), za(
          e,
          n,
          r
        );
        break;
      case 21:
        za(
          e,
          n,
          r
        );
        break;
      case 22:
        en = (l = en) || r.memoizedState !== null, za(
          e,
          n,
          r
        ), en = l;
        break;
      default:
        za(
          e,
          n,
          r
        );
    }
  }
  function tv(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        qs(e);
      } catch (r) {
        xt(n, n.return, r);
      }
    }
  }
  function nv(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        qs(e);
      } catch (r) {
        xt(n, n.return, r);
      }
  }
  function tE(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new Zg()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new Zg()), n;
      default:
        throw Error(i(435, e.tag));
    }
  }
  function xo(e, n) {
    var r = tE(e);
    n.forEach(function(l) {
      if (!r.has(l)) {
        r.add(l);
        var d = uE.bind(null, e, l);
        l.then(d, d);
      }
    });
  }
  function Tn(e, n) {
    var r = n.deletions;
    if (r !== null)
      for (var l = 0; l < r.length; l++) {
        var d = r[l], h = e, x = n, N = x;
        e: for (; N !== null; ) {
          switch (N.tag) {
            case 27:
              if (ur(N.type)) {
                $t = N.stateNode, Cn = !1;
                break e;
              }
              break;
            case 5:
              $t = N.stateNode, Cn = !1;
              break e;
            case 3:
            case 4:
              $t = N.stateNode.containerInfo, Cn = !0;
              break e;
          }
          N = N.return;
        }
        if ($t === null) throw Error(i(160));
        ev(h, x, d), $t = null, Cn = !1, h = d.alternate, h !== null && (h.return = null), d.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        av(n, e), n = n.sibling;
  }
  var ca = null;
  function av(e, n) {
    var r = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Tn(n, e), _n(e), l & 4 && (ar(3, e, e.return), Li(3, e), ar(5, e, e.return));
        break;
      case 1:
        Tn(n, e), _n(e), l & 512 && (en || r === null || ya(r, r.return)), l & 64 && Da && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (r = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = r === null ? l : r.concat(l))));
        break;
      case 26:
        var d = ca;
        if (Tn(n, e), _n(e), l & 512 && (en || r === null || ya(r, r.return)), l & 4) {
          var h = r !== null ? r.memoizedState : null;
          if (l = e.memoizedState, r === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, r = e.memoizedProps, d = d.ownerDocument || d;
                  t: switch (l) {
                    case "title":
                      h = d.getElementsByTagName("title")[0], (!h || h[We] || h[be] || h.namespaceURI === "http://www.w3.org/2000/svg" || h.hasAttribute("itemprop")) && (h = d.createElement(l), d.head.insertBefore(
                        h,
                        d.querySelector("head > title")
                      )), mn(h, l, r), h[be] = e, Rt(h), l = h;
                      break e;
                    case "link":
                      var x = ay(
                        "link",
                        "href",
                        d
                      ).get(l + (r.href || ""));
                      if (x) {
                        for (var N = 0; N < x.length; N++)
                          if (h = x[N], h.getAttribute("href") === (r.href == null || r.href === "" ? null : r.href) && h.getAttribute("rel") === (r.rel == null ? null : r.rel) && h.getAttribute("title") === (r.title == null ? null : r.title) && h.getAttribute("crossorigin") === (r.crossOrigin == null ? null : r.crossOrigin)) {
                            x.splice(N, 1);
                            break t;
                          }
                      }
                      h = d.createElement(l), mn(h, l, r), d.head.appendChild(h);
                      break;
                    case "meta":
                      if (x = ay(
                        "meta",
                        "content",
                        d
                      ).get(l + (r.content || ""))) {
                        for (N = 0; N < x.length; N++)
                          if (h = x[N], h.getAttribute("content") === (r.content == null ? null : "" + r.content) && h.getAttribute("name") === (r.name == null ? null : r.name) && h.getAttribute("property") === (r.property == null ? null : r.property) && h.getAttribute("http-equiv") === (r.httpEquiv == null ? null : r.httpEquiv) && h.getAttribute("charset") === (r.charSet == null ? null : r.charSet)) {
                            x.splice(N, 1);
                            break t;
                          }
                      }
                      h = d.createElement(l), mn(h, l, r), d.head.appendChild(h);
                      break;
                    default:
                      throw Error(i(468, l));
                  }
                  h[be] = e, Rt(h), l = h;
                }
                e.stateNode = l;
              } else
                ry(
                  d,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = ny(
                d,
                l,
                e.memoizedProps
              );
          else
            h !== l ? (h === null ? r.stateNode !== null && (r = r.stateNode, r.parentNode.removeChild(r)) : h.count--, l === null ? ry(
              d,
              e.type,
              e.stateNode
            ) : ny(
              d,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && Cd(
              e,
              e.memoizedProps,
              r.memoizedProps
            );
        }
        break;
      case 27:
        Tn(n, e), _n(e), l & 512 && (en || r === null || ya(r, r.return)), r !== null && l & 4 && Cd(
          e,
          e.memoizedProps,
          r.memoizedProps
        );
        break;
      case 5:
        if (Tn(n, e), _n(e), l & 512 && (en || r === null || ya(r, r.return)), e.flags & 32) {
          d = e.stateNode;
          try {
            ds(d, "");
          } catch (ke) {
            xt(e, e.return, ke);
          }
        }
        l & 4 && e.stateNode != null && (d = e.memoizedProps, Cd(
          e,
          d,
          r !== null ? r.memoizedProps : d
        )), l & 1024 && (Rd = !0);
        break;
      case 6:
        if (Tn(n, e), _n(e), l & 4) {
          if (e.stateNode === null)
            throw Error(i(162));
          l = e.memoizedProps, r = e.stateNode;
          try {
            r.nodeValue = l;
          } catch (ke) {
            xt(e, e.return, ke);
          }
        }
        break;
      case 3:
        if (Lo = null, d = ca, ca = zo(n.containerInfo), Tn(n, e), ca = d, _n(e), l & 4 && r !== null && r.memoizedState.isDehydrated)
          try {
            qs(n.containerInfo);
          } catch (ke) {
            xt(e, e.return, ke);
          }
        Rd && (Rd = !1, rv(e));
        break;
      case 4:
        l = ca, ca = zo(
          e.stateNode.containerInfo
        ), Tn(n, e), _n(e), ca = l;
        break;
      case 12:
        Tn(n, e), _n(e);
        break;
      case 31:
        Tn(n, e), _n(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, xo(e, l)));
        break;
      case 13:
        Tn(n, e), _n(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (wo = ht()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, xo(e, l)));
        break;
      case 22:
        d = e.memoizedState !== null;
        var L = r !== null && r.memoizedState !== null, ie = Da, de = en;
        if (Da = ie || d, en = de || L, Tn(n, e), en = de, Da = ie, _n(e), l & 8192)
          e: for (n = e.stateNode, n._visibility = d ? n._visibility & -2 : n._visibility | 1, d && (r === null || L || Da || en || Kr(e)), r = null, n = e; ; ) {
            if (n.tag === 5 || n.tag === 26) {
              if (r === null) {
                L = r = n;
                try {
                  if (h = L.stateNode, d)
                    x = h.style, typeof x.setProperty == "function" ? x.setProperty("display", "none", "important") : x.display = "none";
                  else {
                    N = L.stateNode;
                    var me = L.memoizedProps.style, le = me != null && me.hasOwnProperty("display") ? me.display : null;
                    N.style.display = le == null || typeof le == "boolean" ? "" : ("" + le).trim();
                  }
                } catch (ke) {
                  xt(L, L.return, ke);
                }
              }
            } else if (n.tag === 6) {
              if (r === null) {
                L = n;
                try {
                  L.stateNode.nodeValue = d ? "" : L.memoizedProps;
                } catch (ke) {
                  xt(L, L.return, ke);
                }
              }
            } else if (n.tag === 18) {
              if (r === null) {
                L = n;
                try {
                  var ce = L.stateNode;
                  d ? Yv(ce, !0) : Yv(L.stateNode, !1);
                } catch (ke) {
                  xt(L, L.return, ke);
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
        l & 4 && (l = e.updateQueue, l !== null && (r = l.retryQueue, r !== null && (l.retryQueue = null, xo(e, r))));
        break;
      case 19:
        Tn(n, e), _n(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, xo(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Tn(n, e), _n(e);
    }
  }
  function _n(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var r, l = e.return; l !== null; ) {
          if (Xg(l)) {
            r = l;
            break;
          }
          l = l.return;
        }
        if (r == null) throw Error(i(160));
        switch (r.tag) {
          case 27:
            var d = r.stateNode, h = Td(e);
            bo(e, h, d);
            break;
          case 5:
            var x = r.stateNode;
            r.flags & 32 && (ds(x, ""), r.flags &= -33);
            var N = Td(e);
            bo(e, N, x);
            break;
          case 3:
          case 4:
            var L = r.stateNode.containerInfo, ie = Td(e);
            _d(
              e,
              ie,
              L
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (de) {
        xt(e, e.return, de);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function rv(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        rv(n), n.tag === 5 && n.flags & 1024 && n.stateNode.reset(), e = e.sibling;
      }
  }
  function Oa(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        Jg(e, n.alternate, n), n = n.sibling;
  }
  function Kr(e) {
    for (e = e.child; e !== null; ) {
      var n = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ar(4, n, n.return), Kr(n);
          break;
        case 1:
          ya(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && Yg(
            n,
            n.return,
            r
          ), Kr(n);
          break;
        case 27:
          Gi(n.stateNode);
        case 26:
        case 5:
          ya(n, n.return), Kr(n);
          break;
        case 22:
          n.memoizedState === null && Kr(n);
          break;
        case 30:
          Kr(n);
          break;
        default:
          Kr(n);
      }
      e = e.sibling;
    }
  }
  function La(e, n, r) {
    for (r = r && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var l = n.alternate, d = e, h = n, x = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          La(
            d,
            h,
            r
          ), Li(4, h);
          break;
        case 1:
          if (La(
            d,
            h,
            r
          ), l = h, d = l.stateNode, typeof d.componentDidMount == "function")
            try {
              d.componentDidMount();
            } catch (ie) {
              xt(l, l.return, ie);
            }
          if (l = h, d = l.updateQueue, d !== null) {
            var N = l.stateNode;
            try {
              var L = d.shared.hiddenCallbacks;
              if (L !== null)
                for (d.shared.hiddenCallbacks = null, d = 0; d < L.length; d++)
                  Op(L[d], N);
            } catch (ie) {
              xt(l, l.return, ie);
            }
          }
          r && x & 64 && Gg(h), $i(h, h.return);
          break;
        case 27:
          Qg(h);
        case 26:
        case 5:
          La(
            d,
            h,
            r
          ), r && l === null && x & 4 && Kg(h), $i(h, h.return);
          break;
        case 12:
          La(
            d,
            h,
            r
          );
          break;
        case 31:
          La(
            d,
            h,
            r
          ), r && x & 4 && tv(d, h);
          break;
        case 13:
          La(
            d,
            h,
            r
          ), r && x & 4 && nv(d, h);
          break;
        case 22:
          h.memoizedState === null && La(
            d,
            h,
            r
          ), $i(h, h.return);
          break;
        case 30:
          break;
        default:
          La(
            d,
            h,
            r
          );
      }
      n = n.sibling;
    }
  }
  function Md(e, n) {
    var r = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (r = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== r && (e != null && e.refCount++, r != null && ji(r));
  }
  function Ad(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && ji(e));
  }
  function ua(e, n, r, l) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; )
        sv(
          e,
          n,
          r,
          l
        ), n = n.sibling;
  }
  function sv(e, n, r, l) {
    var d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ua(
          e,
          n,
          r,
          l
        ), d & 2048 && Li(9, n);
        break;
      case 1:
        ua(
          e,
          n,
          r,
          l
        );
        break;
      case 3:
        ua(
          e,
          n,
          r,
          l
        ), d & 2048 && (e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && ji(e)));
        break;
      case 12:
        if (d & 2048) {
          ua(
            e,
            n,
            r,
            l
          ), e = n.stateNode;
          try {
            var h = n.memoizedProps, x = h.id, N = h.onPostCommit;
            typeof N == "function" && N(
              x,
              n.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (L) {
            xt(n, n.return, L);
          }
        } else
          ua(
            e,
            n,
            r,
            l
          );
        break;
      case 31:
        ua(
          e,
          n,
          r,
          l
        );
        break;
      case 13:
        ua(
          e,
          n,
          r,
          l
        );
        break;
      case 23:
        break;
      case 22:
        h = n.stateNode, x = n.alternate, n.memoizedState !== null ? h._visibility & 2 ? ua(
          e,
          n,
          r,
          l
        ) : Ui(e, n) : h._visibility & 2 ? ua(
          e,
          n,
          r,
          l
        ) : (h._visibility |= 2, As(
          e,
          n,
          r,
          l,
          (n.subtreeFlags & 10256) !== 0 || !1
        )), d & 2048 && Md(x, n);
        break;
      case 24:
        ua(
          e,
          n,
          r,
          l
        ), d & 2048 && Ad(n.alternate, n);
        break;
      default:
        ua(
          e,
          n,
          r,
          l
        );
    }
  }
  function As(e, n, r, l, d) {
    for (d = d && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var h = e, x = n, N = r, L = l, ie = x.flags;
      switch (x.tag) {
        case 0:
        case 11:
        case 15:
          As(
            h,
            x,
            N,
            L,
            d
          ), Li(8, x);
          break;
        case 23:
          break;
        case 22:
          var de = x.stateNode;
          x.memoizedState !== null ? de._visibility & 2 ? As(
            h,
            x,
            N,
            L,
            d
          ) : Ui(
            h,
            x
          ) : (de._visibility |= 2, As(
            h,
            x,
            N,
            L,
            d
          )), d && ie & 2048 && Md(
            x.alternate,
            x
          );
          break;
        case 24:
          As(
            h,
            x,
            N,
            L,
            d
          ), d && ie & 2048 && Ad(x.alternate, x);
          break;
        default:
          As(
            h,
            x,
            N,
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
            Ui(r, l), d & 2048 && Md(
              l.alternate,
              l
            );
            break;
          case 24:
            Ui(r, l), d & 2048 && Ad(l.alternate, l);
            break;
          default:
            Ui(r, l);
        }
        n = n.sibling;
      }
  }
  var Ii = 8192;
  function ks(e, n, r) {
    if (e.subtreeFlags & Ii)
      for (e = e.child; e !== null; )
        iv(
          e,
          n,
          r
        ), e = e.sibling;
  }
  function iv(e, n, r) {
    switch (e.tag) {
      case 26:
        ks(
          e,
          n,
          r
        ), e.flags & Ii && e.memoizedState !== null && VE(
          r,
          ca,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        ks(
          e,
          n,
          r
        );
        break;
      case 3:
      case 4:
        var l = ca;
        ca = zo(e.stateNode.containerInfo), ks(
          e,
          n,
          r
        ), ca = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Ii, Ii = 16777216, ks(
          e,
          n,
          r
        ), Ii = l) : ks(
          e,
          n,
          r
        ));
        break;
      default:
        ks(
          e,
          n,
          r
        );
    }
  }
  function lv(e) {
    var n = e.alternate;
    if (n !== null && (e = n.child, e !== null)) {
      n.child = null;
      do
        n = e.sibling, e.sibling = null, e = n;
      while (e !== null);
    }
  }
  function Bi(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var l = n[r];
          cn = l, cv(
            l,
            e
          );
        }
      lv(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        ov(e), e = e.sibling;
  }
  function ov(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Bi(e), e.flags & 2048 && ar(9, e, e.return);
        break;
      case 3:
        Bi(e);
        break;
      case 12:
        Bi(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, So(e)) : Bi(e);
        break;
      default:
        Bi(e);
    }
  }
  function So(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var l = n[r];
          cn = l, cv(
            l,
            e
          );
        }
      lv(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          ar(8, n, n.return), So(n);
          break;
        case 22:
          r = n.stateNode, r._visibility & 2 && (r._visibility &= -3, So(n));
          break;
        default:
          So(n);
      }
      e = e.sibling;
    }
  }
  function cv(e, n) {
    for (; cn !== null; ) {
      var r = cn;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          ar(8, r, n);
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
      if (l = r.child, l !== null) l.return = r, cn = l;
      else
        e: for (r = e; cn !== null; ) {
          l = cn;
          var d = l.sibling, h = l.return;
          if (Wg(l), l === r) {
            cn = null;
            break e;
          }
          if (d !== null) {
            d.return = h, cn = d;
            break e;
          }
          cn = h;
        }
    }
  }
  var nE = {
    getCacheForType: function(e) {
      var n = fn(Zt), r = n.data.get(e);
      return r === void 0 && (r = e(), n.data.set(e, r)), r;
    },
    cacheSignal: function() {
      return fn(Zt).controller.signal;
    }
  }, aE = typeof WeakMap == "function" ? WeakMap : Map, gt = 0, _t = null, at = null, lt = 0, bt = 0, Un = null, rr = !1, Ds = !1, kd = !1, $a = 0, qt = 0, sr = 0, Xr = 0, Dd = 0, In = 0, zs = 0, Vi = null, Rn = null, zd = !1, wo = 0, uv = 0, jo = 1 / 0, Eo = null, ir = null, rn = 0, lr = null, Os = null, Ua = 0, Od = 0, Ld = null, dv = null, qi = 0, $d = null;
  function Bn() {
    return (gt & 2) !== 0 && lt !== 0 ? lt & -lt : A.T !== null ? Hd() : pe();
  }
  function fv() {
    if (In === 0)
      if ((lt & 536870912) === 0 || ut) {
        var e = It;
        It <<= 1, (It & 3932160) === 0 && (It = 262144), In = e;
      } else In = 536870912;
    return e = Ln.current, e !== null && (e.flags |= 32), In;
  }
  function Mn(e, n, r) {
    (e === _t && (bt === 2 || bt === 9) || e.cancelPendingCommit !== null) && (Ls(e, 0), or(
      e,
      lt,
      In,
      !1
    )), Me(e, r), ((gt & 2) === 0 || e !== _t) && (e === _t && ((gt & 2) === 0 && (Xr |= r), qt === 4 && or(
      e,
      lt,
      In,
      !1
    )), ba(e));
  }
  function hv(e, n, r) {
    if ((gt & 6) !== 0) throw Error(i(327));
    var l = !r && (n & 127) === 0 && (n & e.expiredLanes) === 0 || ct(e, n), d = l ? iE(e, n) : Id(e, n, !0), h = l;
    do {
      if (d === 0) {
        Ds && !l && or(e, n, 0, !1);
        break;
      } else {
        if (r = e.current.alternate, h && !rE(r)) {
          d = Id(e, n, !1), h = !1;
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
              var N = e;
              d = Vi;
              var L = N.current.memoizedState.isDehydrated;
              if (L && (Ls(N, x).flags |= 256), x = Id(
                N,
                x,
                !1
              ), x !== 2) {
                if (kd && !L) {
                  N.errorRecoveryDisabledLanes |= h, Xr |= h, d = 4;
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
          Ls(e, 0), or(e, n, 0, !0);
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
              or(
                l,
                n,
                In,
                !rr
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
          if ((n & 62914560) === n && (d = wo + 300 - ht(), 10 < d)) {
            if (or(
              l,
              n,
              In,
              !rr
            ), Ve(l, 0, !0) !== 0) break e;
            Ua = n, l.timeoutHandle = Fv(
              mv.bind(
                null,
                l,
                r,
                Rn,
                Eo,
                zd,
                n,
                In,
                Xr,
                zs,
                rr,
                h,
                "Throttled",
                -0,
                0
              ),
              d
            );
            break e;
          }
          mv(
            l,
            r,
            Rn,
            Eo,
            zd,
            n,
            In,
            Xr,
            zs,
            rr,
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
  function mv(e, n, r, l, d, h, x, N, L, ie, de, me, le, ce) {
    if (e.timeoutHandle = -1, me = n.subtreeFlags, me & 8192 || (me & 16785408) === 16785408) {
      me = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: ja
      }, iv(
        n,
        h,
        me
      );
      var ke = (h & 62914560) === h ? wo - ht() : (h & 4194048) === h ? uv - ht() : 0;
      if (ke = qE(
        me,
        ke
      ), ke !== null) {
        Ua = h, e.cancelPendingCommit = ke(
          wv.bind(
            null,
            e,
            n,
            h,
            r,
            l,
            d,
            x,
            N,
            L,
            de,
            me,
            null,
            le,
            ce
          )
        ), or(e, h, x, !ie);
        return;
      }
    }
    wv(
      e,
      n,
      h,
      r,
      l,
      d,
      x,
      N,
      L
    );
  }
  function rE(e) {
    for (var n = e; ; ) {
      var r = n.tag;
      if ((r === 0 || r === 11 || r === 15) && n.flags & 16384 && (r = n.updateQueue, r !== null && (r = r.stores, r !== null)))
        for (var l = 0; l < r.length; l++) {
          var d = r[l], h = d.getSnapshot;
          d = d.value;
          try {
            if (!zn(h(), d)) return !1;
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
  function or(e, n, r, l) {
    n &= ~Dd, n &= ~Xr, e.suspendedLanes |= n, e.pingedLanes &= ~n, l && (e.warmLanes |= n), l = e.expirationTimes;
    for (var d = n; 0 < d; ) {
      var h = 31 - Ut(d), x = 1 << h;
      l[h] = -1, d &= ~x;
    }
    r !== 0 && Ne(e, r, n);
  }
  function No() {
    return (gt & 6) === 0 ? (Hi(0), !1) : !0;
  }
  function Ud() {
    if (at !== null) {
      if (bt === 0)
        var e = at.return;
      else
        e = at, Ta = Br = null, ed(e), Cs = null, Ni = 0, e = at;
      for (; e !== null; )
        Pg(e.alternate, e), e = e.return;
      at = null;
    }
  }
  function Ls(e, n) {
    var r = e.timeoutHandle;
    r !== -1 && (e.timeoutHandle = -1, EE(r)), r = e.cancelPendingCommit, r !== null && (e.cancelPendingCommit = null, r()), Ua = 0, Ud(), _t = e, at = r = Na(e.current, null), lt = n, bt = 0, Un = null, rr = !1, Ds = ct(e, n), kd = !1, zs = In = Dd = Xr = sr = qt = 0, Rn = Vi = null, zd = !1, (n & 8) !== 0 && (n |= n & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= n; 0 < l; ) {
        var d = 31 - Ut(l), h = 1 << d;
        n |= e[d], l &= ~h;
      }
    return $a = n, Pl(), r;
  }
  function pv(e, n) {
    Ke = null, A.H = Di, n === Ns || n === Wl ? (n = Ap(), bt = 3) : n === qu ? (n = Ap(), bt = 4) : bt = n === gd ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Un = n, at === null && (qt = 1, mo(
      e,
      Gn(n, e.current)
    ));
  }
  function gv() {
    var e = Ln.current;
    return e === null ? !0 : (lt & 4194048) === lt ? Qn === null : (lt & 62914560) === lt || (lt & 536870912) !== 0 ? e === Qn : !1;
  }
  function vv() {
    var e = A.H;
    return A.H = Di, e === null ? Di : e;
  }
  function yv() {
    var e = A.A;
    return A.A = nE, e;
  }
  function Co() {
    qt = 4, rr || (lt & 4194048) !== lt && Ln.current !== null || (Ds = !0), (sr & 134217727) === 0 && (Xr & 134217727) === 0 || _t === null || or(
      _t,
      lt,
      In,
      !1
    );
  }
  function Id(e, n, r) {
    var l = gt;
    gt |= 2;
    var d = vv(), h = yv();
    (_t !== e || lt !== n) && (Eo = null, Ls(e, n)), n = !1;
    var x = qt;
    e: do
      try {
        if (bt !== 0 && at !== null) {
          var N = at, L = Un;
          switch (bt) {
            case 8:
              Ud(), x = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ln.current === null && (n = !0);
              var ie = bt;
              if (bt = 0, Un = null, $s(e, N, L, ie), r && Ds) {
                x = 0;
                break e;
              }
              break;
            default:
              ie = bt, bt = 0, Un = null, $s(e, N, L, ie);
          }
        }
        sE(), x = qt;
        break;
      } catch (de) {
        pv(e, de);
      }
    while (!0);
    return n && e.shellSuspendCounter++, Ta = Br = null, gt = l, A.H = d, A.A = h, at === null && (_t = null, lt = 0, Pl()), x;
  }
  function sE() {
    for (; at !== null; ) bv(at);
  }
  function iE(e, n) {
    var r = gt;
    gt |= 2;
    var l = vv(), d = yv();
    _t !== e || lt !== n ? (Eo = null, jo = ht() + 500, Ls(e, n)) : Ds = ct(
      e,
      n
    );
    e: do
      try {
        if (bt !== 0 && at !== null) {
          n = at;
          var h = Un;
          t: switch (bt) {
            case 1:
              bt = 0, Un = null, $s(e, n, h, 1);
              break;
            case 2:
            case 9:
              if (Rp(h)) {
                bt = 0, Un = null, xv(n);
                break;
              }
              n = function() {
                bt !== 2 && bt !== 9 || _t !== e || (bt = 7), ba(e);
              }, h.then(n, n);
              break e;
            case 3:
              bt = 7;
              break e;
            case 4:
              bt = 5;
              break e;
            case 7:
              Rp(h) ? (bt = 0, Un = null, xv(n)) : (bt = 0, Un = null, $s(e, n, h, 7));
              break;
            case 5:
              var x = null;
              switch (at.tag) {
                case 26:
                  x = at.memoizedState;
                case 5:
                case 27:
                  var N = at;
                  if (x ? sy(x) : N.stateNode.complete) {
                    bt = 0, Un = null;
                    var L = N.sibling;
                    if (L !== null) at = L;
                    else {
                      var ie = N.return;
                      ie !== null ? (at = ie, To(ie)) : at = null;
                    }
                    break t;
                  }
              }
              bt = 0, Un = null, $s(e, n, h, 5);
              break;
            case 6:
              bt = 0, Un = null, $s(e, n, h, 6);
              break;
            case 8:
              Ud(), qt = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        lE();
        break;
      } catch (de) {
        pv(e, de);
      }
    while (!0);
    return Ta = Br = null, A.H = l, A.A = d, gt = r, at !== null ? 0 : (_t = null, lt = 0, Pl(), qt);
  }
  function lE() {
    for (; at !== null && !Ye(); )
      bv(at);
  }
  function bv(e) {
    var n = Hg(e.alternate, e, $a);
    e.memoizedProps = e.pendingProps, n === null ? To(e) : at = n;
  }
  function xv(e) {
    var n = e, r = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = $g(
          r,
          n,
          n.pendingProps,
          n.type,
          void 0,
          lt
        );
        break;
      case 11:
        n = $g(
          r,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          lt
        );
        break;
      case 5:
        ed(n);
      default:
        Pg(r, n), n = at = yp(n, $a), n = Hg(r, n, $a);
    }
    e.memoizedProps = e.pendingProps, n === null ? To(e) : at = n;
  }
  function $s(e, n, r, l) {
    Ta = Br = null, ed(n), Cs = null, Ni = 0;
    var d = n.return;
    try {
      if (Xj(
        e,
        d,
        n,
        r,
        lt
      )) {
        qt = 1, mo(
          e,
          Gn(r, e.current)
        ), at = null;
        return;
      }
    } catch (h) {
      if (d !== null) throw at = d, h;
      qt = 1, mo(
        e,
        Gn(r, e.current)
      ), at = null;
      return;
    }
    n.flags & 32768 ? (ut || l === 1 ? e = !0 : Ds || (lt & 536870912) !== 0 ? e = !1 : (rr = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Ln.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Sv(n, e)) : To(n);
  }
  function To(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        Sv(
          n,
          rr
        );
        return;
      }
      e = n.return;
      var r = Jj(
        n.alternate,
        n,
        $a
      );
      if (r !== null) {
        at = r;
        return;
      }
      if (n = n.sibling, n !== null) {
        at = n;
        return;
      }
      at = n = e;
    } while (n !== null);
    qt === 0 && (qt = 5);
  }
  function Sv(e, n) {
    do {
      var r = Wj(e.alternate, e);
      if (r !== null) {
        r.flags &= 32767, at = r;
        return;
      }
      if (r = e.return, r !== null && (r.flags |= 32768, r.subtreeFlags = 0, r.deletions = null), !n && (e = e.sibling, e !== null)) {
        at = e;
        return;
      }
      at = e = r;
    } while (e !== null);
    qt = 6, at = null;
  }
  function wv(e, n, r, l, d, h, x, N, L) {
    e.cancelPendingCommit = null;
    do
      _o();
    while (rn !== 0);
    if ((gt & 6) !== 0) throw Error(i(327));
    if (n !== null) {
      if (n === e.current) throw Error(i(177));
      if (h = n.lanes | n.childLanes, h |= Tu, oe(
        e,
        r,
        h,
        x,
        N,
        L
      ), e === _t && (at = _t = null, lt = 0), Os = n, lr = e, Ua = r, Od = h, Ld = d, dv = l, (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, dE(Je, function() {
        return Tv(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || l) {
        l = A.T, A.T = null, d = $.p, $.p = 2, x = gt, gt |= 4;
        try {
          eE(e, n, r);
        } finally {
          gt = x, $.p = d, A.T = l;
        }
      }
      rn = 1, jv(), Ev(), Nv();
    }
  }
  function jv() {
    if (rn === 1) {
      rn = 0;
      var e = lr, n = Os, r = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || r) {
        r = A.T, A.T = null;
        var l = $.p;
        $.p = 2;
        var d = gt;
        gt |= 4;
        try {
          av(n, e);
          var h = Zd, x = cp(e.containerInfo), N = h.focusedElem, L = h.selectionRange;
          if (x !== N && N && N.ownerDocument && op(
            N.ownerDocument.documentElement,
            N
          )) {
            if (L !== null && wu(N)) {
              var ie = L.start, de = L.end;
              if (de === void 0 && (de = ie), "selectionStart" in N)
                N.selectionStart = ie, N.selectionEnd = Math.min(
                  de,
                  N.value.length
                );
              else {
                var me = N.ownerDocument || document, le = me && me.defaultView || window;
                if (le.getSelection) {
                  var ce = le.getSelection(), ke = N.textContent.length, qe = Math.min(L.start, ke), Nt = L.end === void 0 ? qe : Math.min(L.end, ke);
                  !ce.extend && qe > Nt && (x = Nt, Nt = qe, qe = x);
                  var X = lp(
                    N,
                    qe
                  ), H = lp(
                    N,
                    Nt
                  );
                  if (X && H && (ce.rangeCount !== 1 || ce.anchorNode !== X.node || ce.anchorOffset !== X.offset || ce.focusNode !== H.node || ce.focusOffset !== H.offset)) {
                    var se = me.createRange();
                    se.setStart(X.node, X.offset), ce.removeAllRanges(), qe > Nt ? (ce.addRange(se), ce.extend(H.node, H.offset)) : (se.setEnd(H.node, H.offset), ce.addRange(se));
                  }
                }
              }
            }
            for (me = [], ce = N; ce = ce.parentNode; )
              ce.nodeType === 1 && me.push({
                element: ce,
                left: ce.scrollLeft,
                top: ce.scrollTop
              });
            for (typeof N.focus == "function" && N.focus(), N = 0; N < me.length; N++) {
              var he = me[N];
              he.element.scrollLeft = he.left, he.element.scrollTop = he.top;
            }
          }
          Bo = !!Qd, Zd = Qd = null;
        } finally {
          gt = d, $.p = l, A.T = r;
        }
      }
      e.current = n, rn = 2;
    }
  }
  function Ev() {
    if (rn === 2) {
      rn = 0;
      var e = lr, n = Os, r = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || r) {
        r = A.T, A.T = null;
        var l = $.p;
        $.p = 2;
        var d = gt;
        gt |= 4;
        try {
          Jg(e, n.alternate, n);
        } finally {
          gt = d, $.p = l, A.T = r;
        }
      }
      rn = 3;
    }
  }
  function Nv() {
    if (rn === 4 || rn === 3) {
      rn = 0, St();
      var e = lr, n = Os, r = Ua, l = dv;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? rn = 5 : (rn = 0, Os = lr = null, Cv(e, e.pendingLanes));
      var d = e.pendingLanes;
      if (d === 0 && (ir = null), Y(r), n = n.stateNode, Ht && typeof Ht.onCommitFiberRoot == "function")
        try {
          Ht.onCommitFiberRoot(
            gn,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = A.T, d = $.p, $.p = 2, A.T = null;
        try {
          for (var h = e.onRecoverableError, x = 0; x < l.length; x++) {
            var N = l[x];
            h(N.value, {
              componentStack: N.stack
            });
          }
        } finally {
          A.T = n, $.p = d;
        }
      }
      (Ua & 3) !== 0 && _o(), ba(e), d = e.pendingLanes, (r & 261930) !== 0 && (d & 42) !== 0 ? e === $d ? qi++ : (qi = 0, $d = e) : qi = 0, Hi(0);
    }
  }
  function Cv(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, ji(n)));
  }
  function _o() {
    return jv(), Ev(), Nv(), Tv();
  }
  function Tv() {
    if (rn !== 5) return !1;
    var e = lr, n = Od;
    Od = 0;
    var r = Y(Ua), l = A.T, d = $.p;
    try {
      $.p = 32 > r ? 32 : r, A.T = null, r = Ld, Ld = null;
      var h = lr, x = Ua;
      if (rn = 0, Os = lr = null, Ua = 0, (gt & 6) !== 0) throw Error(i(331));
      var N = gt;
      if (gt |= 4, ov(h.current), sv(
        h,
        h.current,
        x,
        r
      ), gt = N, Hi(0, !1), Ht && typeof Ht.onPostCommitFiberRoot == "function")
        try {
          Ht.onPostCommitFiberRoot(gn, h);
        } catch {
        }
      return !0;
    } finally {
      $.p = d, A.T = l, Cv(e, n);
    }
  }
  function _v(e, n, r) {
    n = Gn(r, n), n = pd(e.stateNode, n, 2), e = er(e, n, 2), e !== null && (Me(e, 2), ba(e));
  }
  function xt(e, n, r) {
    if (e.tag === 3)
      _v(e, e, r);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          _v(
            n,
            e,
            r
          );
          break;
        } else if (n.tag === 1) {
          var l = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (ir === null || !ir.has(l))) {
            e = Gn(r, e), r = Rg(2), l = er(n, r, 2), l !== null && (Mg(
              r,
              l,
              n,
              e
            ), Me(l, 2), ba(l));
            break;
          }
        }
        n = n.return;
      }
  }
  function Bd(e, n, r) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new aE();
      var d = /* @__PURE__ */ new Set();
      l.set(n, d);
    } else
      d = l.get(n), d === void 0 && (d = /* @__PURE__ */ new Set(), l.set(n, d));
    d.has(r) || (kd = !0, d.add(r), e = oE.bind(null, e, n, r), n.then(e, e));
  }
  function oE(e, n, r) {
    var l = e.pingCache;
    l !== null && l.delete(n), e.pingedLanes |= e.suspendedLanes & r, e.warmLanes &= ~r, _t === e && (lt & r) === r && (qt === 4 || qt === 3 && (lt & 62914560) === lt && 300 > ht() - wo ? (gt & 2) === 0 && Ls(e, 0) : Dd |= r, zs === lt && (zs = 0)), ba(e);
  }
  function Rv(e, n) {
    n === 0 && (n = ge()), e = $r(e, n), e !== null && (Me(e, n), ba(e));
  }
  function cE(e) {
    var n = e.memoizedState, r = 0;
    n !== null && (r = n.retryLane), Rv(e, r);
  }
  function uE(e, n) {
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
    l !== null && l.delete(n), Rv(e, r);
  }
  function dE(e, n) {
    return Ct(e, n);
  }
  var Ro = null, Us = null, Vd = !1, Mo = !1, qd = !1, cr = 0;
  function ba(e) {
    e !== Us && e.next === null && (Us === null ? Ro = Us = e : Us = Us.next = e), Mo = !0, Vd || (Vd = !0, hE());
  }
  function Hi(e, n) {
    if (!qd && Mo) {
      qd = !0;
      do
        for (var r = !1, l = Ro; l !== null; ) {
          if (e !== 0) {
            var d = l.pendingLanes;
            if (d === 0) var h = 0;
            else {
              var x = l.suspendedLanes, N = l.pingedLanes;
              h = (1 << 31 - Ut(42 | e) + 1) - 1, h &= d & ~(x & ~N), h = h & 201326741 ? h & 201326741 | 1 : h ? h | 2 : 0;
            }
            h !== 0 && (r = !0, Dv(l, h));
          } else
            h = lt, h = Ve(
              l,
              l === _t ? h : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (h & 3) === 0 || ct(l, h) || (r = !0, Dv(l, h));
          l = l.next;
        }
      while (r);
      qd = !1;
    }
  }
  function fE() {
    Mv();
  }
  function Mv() {
    Mo = Vd = !1;
    var e = 0;
    cr !== 0 && jE() && (e = cr);
    for (var n = ht(), r = null, l = Ro; l !== null; ) {
      var d = l.next, h = Av(l, n);
      h === 0 ? (l.next = null, r === null ? Ro = d : r.next = d, d === null && (Us = r)) : (r = l, (e !== 0 || (h & 3) !== 0) && (Mo = !0)), l = d;
    }
    rn !== 0 && rn !== 5 || Hi(e), cr !== 0 && (cr = 0);
  }
  function Av(e, n) {
    for (var r = e.suspendedLanes, l = e.pingedLanes, d = e.expirationTimes, h = e.pendingLanes & -62914561; 0 < h; ) {
      var x = 31 - Ut(h), N = 1 << x, L = d[x];
      L === -1 ? ((N & r) === 0 || (N & l) !== 0) && (d[x] = W(N, n)) : L <= n && (e.expiredLanes |= N), h &= ~N;
    }
    if (n = _t, r = lt, r = Ve(
      e,
      e === n ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, r === 0 || e === n && (bt === 2 || bt === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Mt(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((r & 3) === 0 || ct(e, r)) {
      if (n = r & -r, n === e.callbackPriority) return n;
      switch (l !== null && Mt(l), Y(r)) {
        case 2:
        case 8:
          r = He;
          break;
        case 32:
          r = Je;
          break;
        case 268435456:
          r = yt;
          break;
        default:
          r = Je;
      }
      return l = kv.bind(null, e), r = Ct(r, l), e.callbackPriority = n, e.callbackNode = r, n;
    }
    return l !== null && l !== null && Mt(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function kv(e, n) {
    if (rn !== 0 && rn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var r = e.callbackNode;
    if (_o() && e.callbackNode !== r)
      return null;
    var l = lt;
    return l = Ve(
      e,
      e === _t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (hv(e, l, n), Av(e, ht()), e.callbackNode != null && e.callbackNode === r ? kv.bind(null, e) : null);
  }
  function Dv(e, n) {
    if (_o()) return null;
    hv(e, n, !0);
  }
  function hE() {
    NE(function() {
      (gt & 6) !== 0 ? Ct(
        De,
        fE
      ) : Mv();
    });
  }
  function Hd() {
    if (cr === 0) {
      var e = js;
      e === 0 && (e = vn, vn <<= 1, (vn & 261888) === 0 && (vn = 256)), cr = e;
    }
    return cr;
  }
  function zv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : $l("" + e);
  }
  function Ov(e, n) {
    var r = n.ownerDocument.createElement("input");
    return r.name = n.name, r.value = n.value, e.id && r.setAttribute("form", e.id), n.parentNode.insertBefore(r, n), e = new FormData(e), r.parentNode.removeChild(r), e;
  }
  function mE(e, n, r, l, d) {
    if (n === "submit" && r && r.stateNode === d) {
      var h = zv(
        (d[we] || null).action
      ), x = l.submitter;
      x && (n = (n = x[we] || null) ? zv(n.formAction) : x.getAttribute("formAction"), n !== null && (h = n, x = null));
      var N = new Vl(
        "action",
        "action",
        null,
        l,
        d
      );
      e.push({
        event: N,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (cr !== 0) {
                  var L = x ? Ov(d, x) : new FormData(d);
                  cd(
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
                typeof h == "function" && (N.preventDefault(), L = x ? Ov(d, x) : new FormData(d), cd(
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
  for (var Fd = 0; Fd < Cu.length; Fd++) {
    var Pd = Cu[Fd], pE = Pd.toLowerCase(), gE = Pd[0].toUpperCase() + Pd.slice(1);
    oa(
      pE,
      "on" + gE
    );
  }
  oa(fp, "onAnimationEnd"), oa(hp, "onAnimationIteration"), oa(mp, "onAnimationStart"), oa("dblclick", "onDoubleClick"), oa("focusin", "onFocus"), oa("focusout", "onBlur"), oa(kj, "onTransitionRun"), oa(Dj, "onTransitionStart"), oa(zj, "onTransitionCancel"), oa(pp, "onTransitionEnd"), ma("onMouseEnter", ["mouseout", "mouseover"]), ma("onMouseLeave", ["mouseout", "mouseover"]), ma("onPointerEnter", ["pointerout", "pointerover"]), ma("onPointerLeave", ["pointerout", "pointerover"]), on(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), on(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), on("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), on(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), on(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), on(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Fi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), vE = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fi)
  );
  function Lv(e, n) {
    n = (n & 4) !== 0;
    for (var r = 0; r < e.length; r++) {
      var l = e[r], d = l.event;
      l = l.listeners;
      e: {
        var h = void 0;
        if (n)
          for (var x = l.length - 1; 0 <= x; x--) {
            var N = l[x], L = N.instance, ie = N.currentTarget;
            if (N = N.listener, L !== h && d.isPropagationStopped())
              break e;
            h = N, d.currentTarget = ie;
            try {
              h(d);
            } catch (de) {
              Fl(de);
            }
            d.currentTarget = null, h = L;
          }
        else
          for (x = 0; x < l.length; x++) {
            if (N = l[x], L = N.instance, ie = N.currentTarget, N = N.listener, L !== h && d.isPropagationStopped())
              break e;
            h = N, d.currentTarget = ie;
            try {
              h(d);
            } catch (de) {
              Fl(de);
            }
            d.currentTarget = null, h = L;
          }
      }
    }
  }
  function rt(e, n) {
    var r = n[Te];
    r === void 0 && (r = n[Te] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    r.has(l) || ($v(n, e, 2, !1), r.add(l));
  }
  function Gd(e, n, r) {
    var l = 0;
    n && (l |= 4), $v(
      r,
      e,
      l,
      n
    );
  }
  var Ao = "_reactListening" + Math.random().toString(36).slice(2);
  function Yd(e) {
    if (!e[Ao]) {
      e[Ao] = !0, Ga.forEach(function(r) {
        r !== "selectionchange" && (vE.has(r) || Gd(r, !1, e), Gd(r, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[Ao] || (n[Ao] = !0, Gd("selectionchange", !1, n));
    }
  }
  function $v(e, n, r, l) {
    switch (fy(n)) {
      case 2:
        var d = PE;
        break;
      case 8:
        d = GE;
        break;
      default:
        d = cf;
    }
    r = d.bind(
      null,
      n,
      r,
      e
    ), d = void 0, !hu || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (d = !0), l ? d !== void 0 ? e.addEventListener(n, r, {
      capture: !0,
      passive: d
    }) : e.addEventListener(n, r, !0) : d !== void 0 ? e.addEventListener(n, r, {
      passive: d
    }) : e.addEventListener(n, r, !1);
  }
  function Kd(e, n, r, l, d) {
    var h = l;
    if ((n & 1) === 0 && (n & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var x = l.tag;
        if (x === 3 || x === 4) {
          var N = l.stateNode.containerInfo;
          if (N === d) break;
          if (x === 4)
            for (x = l.return; x !== null; ) {
              var L = x.tag;
              if ((L === 3 || L === 4) && x.stateNode.containerInfo === d)
                return;
              x = x.return;
            }
          for (; N !== null; ) {
            if (x = wt(N), x === null) return;
            if (L = x.tag, L === 5 || L === 6 || L === 26 || L === 27) {
              l = h = x;
              continue e;
            }
            N = N.parentNode;
          }
        }
        l = l.return;
      }
    qm(function() {
      var ie = h, de = du(r), me = [];
      e: {
        var le = gp.get(e);
        if (le !== void 0) {
          var ce = Vl, ke = e;
          switch (e) {
            case "keypress":
              if (Il(r) === 0) break e;
            case "keydown":
            case "keyup":
              ce = uj;
              break;
            case "focusin":
              ke = "focus", ce = vu;
              break;
            case "focusout":
              ke = "blur", ce = vu;
              break;
            case "beforeblur":
            case "afterblur":
              ce = vu;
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
              ce = Pm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ce = Jw;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ce = hj;
              break;
            case fp:
            case hp:
            case mp:
              ce = tj;
              break;
            case pp:
              ce = pj;
              break;
            case "scroll":
            case "scrollend":
              ce = Qw;
              break;
            case "wheel":
              ce = vj;
              break;
            case "copy":
            case "cut":
            case "paste":
              ce = aj;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ce = Ym;
              break;
            case "toggle":
            case "beforetoggle":
              ce = bj;
          }
          var qe = (n & 4) !== 0, Nt = !qe && (e === "scroll" || e === "scrollend"), X = qe ? le !== null ? le + "Capture" : null : le;
          qe = [];
          for (var H = ie, se; H !== null; ) {
            var he = H;
            if (se = he.stateNode, he = he.tag, he !== 5 && he !== 26 && he !== 27 || se === null || X === null || (he = fi(H, X), he != null && qe.push(
              Pi(H, he, se)
            )), Nt) break;
            H = H.return;
          }
          0 < qe.length && (le = new ce(
            le,
            ke,
            null,
            r,
            de
          ), me.push({ event: le, listeners: qe }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (le = e === "mouseover" || e === "pointerover", ce = e === "mouseout" || e === "pointerout", le && r !== uu && (ke = r.relatedTarget || r.fromElement) && (wt(ke) || ke[Ae]))
            break e;
          if ((ce || le) && (le = de.window === de ? de : (le = de.ownerDocument) ? le.defaultView || le.parentWindow : window, ce ? (ke = r.relatedTarget || r.toElement, ce = ie, ke = ke ? wt(ke) : null, ke !== null && (Nt = u(ke), qe = ke.tag, ke !== Nt || qe !== 5 && qe !== 27 && qe !== 6) && (ke = null)) : (ce = null, ke = ie), ce !== ke)) {
            if (qe = Pm, he = "onMouseLeave", X = "onMouseEnter", H = "mouse", (e === "pointerout" || e === "pointerover") && (qe = Ym, he = "onPointerLeave", X = "onPointerEnter", H = "pointer"), Nt = ce == null ? le : nt(ce), se = ke == null ? le : nt(ke), le = new qe(
              he,
              H + "leave",
              ce,
              r,
              de
            ), le.target = Nt, le.relatedTarget = se, he = null, wt(de) === ie && (qe = new qe(
              X,
              H + "enter",
              ke,
              r,
              de
            ), qe.target = se, qe.relatedTarget = Nt, he = qe), Nt = he, ce && ke)
              t: {
                for (qe = yE, X = ce, H = ke, se = 0, he = X; he; he = qe(he))
                  se++;
                he = 0;
                for (var Be = H; Be; Be = qe(Be))
                  he++;
                for (; 0 < se - he; )
                  X = qe(X), se--;
                for (; 0 < he - se; )
                  H = qe(H), he--;
                for (; se--; ) {
                  if (X === H || H !== null && X === H.alternate) {
                    qe = X;
                    break t;
                  }
                  X = qe(X), H = qe(H);
                }
                qe = null;
              }
            else qe = null;
            ce !== null && Uv(
              me,
              le,
              ce,
              qe,
              !1
            ), ke !== null && Nt !== null && Uv(
              me,
              Nt,
              ke,
              qe,
              !0
            );
          }
        }
        e: {
          if (le = ie ? nt(ie) : window, ce = le.nodeName && le.nodeName.toLowerCase(), ce === "select" || ce === "input" && le.type === "file")
            var mt = tp;
          else if (Wm(le))
            if (np)
              mt = Rj;
            else {
              mt = Tj;
              var Le = Cj;
            }
          else
            ce = le.nodeName, !ce || ce.toLowerCase() !== "input" || le.type !== "checkbox" && le.type !== "radio" ? ie && cu(ie.elementType) && (mt = tp) : mt = _j;
          if (mt && (mt = mt(e, ie))) {
            ep(
              me,
              mt,
              r,
              de
            );
            break e;
          }
          Le && Le(e, le, ie), e === "focusout" && ie && le.type === "number" && ie.memoizedProps.value != null && ou(le, "number", le.value);
        }
        switch (Le = ie ? nt(ie) : window, e) {
          case "focusin":
            (Wm(Le) || Le.contentEditable === "true") && (ps = Le, ju = ie, xi = null);
            break;
          case "focusout":
            xi = ju = ps = null;
            break;
          case "mousedown":
            Eu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Eu = !1, up(me, r, de);
            break;
          case "selectionchange":
            if (Aj) break;
          case "keydown":
          case "keyup":
            up(me, r, de);
        }
        var Qe;
        if (bu)
          e: {
            switch (e) {
              case "compositionstart":
                var ot = "onCompositionStart";
                break e;
              case "compositionend":
                ot = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ot = "onCompositionUpdate";
                break e;
            }
            ot = void 0;
          }
        else
          ms ? Zm(e, r) && (ot = "onCompositionEnd") : e === "keydown" && r.keyCode === 229 && (ot = "onCompositionStart");
        ot && (Km && r.locale !== "ko" && (ms || ot !== "onCompositionStart" ? ot === "onCompositionEnd" && ms && (Qe = Hm()) : (Ya = de, mu = "value" in Ya ? Ya.value : Ya.textContent, ms = !0)), Le = ko(ie, ot), 0 < Le.length && (ot = new Gm(
          ot,
          e,
          null,
          r,
          de
        ), me.push({ event: ot, listeners: Le }), Qe ? ot.data = Qe : (Qe = Jm(r), Qe !== null && (ot.data = Qe)))), (Qe = Sj ? wj(e, r) : jj(e, r)) && (ot = ko(ie, "onBeforeInput"), 0 < ot.length && (Le = new Gm(
          "onBeforeInput",
          "beforeinput",
          null,
          r,
          de
        ), me.push({
          event: Le,
          listeners: ot
        }), Le.data = Qe)), mE(
          me,
          e,
          ie,
          r,
          de
        );
      }
      Lv(me, n);
    });
  }
  function Pi(e, n, r) {
    return {
      instance: e,
      listener: n,
      currentTarget: r
    };
  }
  function ko(e, n) {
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
  function yE(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Uv(e, n, r, l, d) {
    for (var h = n._reactName, x = []; r !== null && r !== l; ) {
      var N = r, L = N.alternate, ie = N.stateNode;
      if (N = N.tag, L !== null && L === l) break;
      N !== 5 && N !== 26 && N !== 27 || ie === null || (L = ie, d ? (ie = fi(r, h), ie != null && x.unshift(
        Pi(r, ie, L)
      )) : d || (ie = fi(r, h), ie != null && x.push(
        Pi(r, ie, L)
      ))), r = r.return;
    }
    x.length !== 0 && e.push({ event: n, listeners: x });
  }
  var bE = /\r\n?/g, xE = /\u0000|\uFFFD/g;
  function Iv(e) {
    return (typeof e == "string" ? e : "" + e).replace(bE, `
`).replace(xE, "");
  }
  function Bv(e, n) {
    return n = Iv(n), Iv(e) === n;
  }
  function Et(e, n, r, l, d, h) {
    switch (r) {
      case "children":
        typeof l == "string" ? n === "body" || n === "textarea" && l === "" || ds(e, l) : (typeof l == "number" || typeof l == "bigint") && n !== "body" && ds(e, "" + l);
        break;
      case "className":
        Pt(e, "class", l);
        break;
      case "tabIndex":
        Pt(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Pt(e, r, l);
        break;
      case "style":
        Bm(e, l, h);
        break;
      case "data":
        if (n !== "object") {
          Pt(e, "data", l);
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
        l = $l("" + l), e.setAttribute(r, l);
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
          typeof h == "function" && (r === "formAction" ? (n !== "input" && Et(e, n, "name", d.name, d, null), Et(
            e,
            n,
            "formEncType",
            d.formEncType,
            d,
            null
          ), Et(
            e,
            n,
            "formMethod",
            d.formMethod,
            d,
            null
          ), Et(
            e,
            n,
            "formTarget",
            d.formTarget,
            d,
            null
          )) : (Et(e, n, "encType", d.encType, d, null), Et(e, n, "method", d.method, d, null), Et(e, n, "target", d.target, d, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(r);
          break;
        }
        l = $l("" + l), e.setAttribute(r, l);
        break;
      case "onClick":
        l != null && (e.onclick = ja);
        break;
      case "onScroll":
        l != null && rt("scroll", e);
        break;
      case "onScrollEnd":
        l != null && rt("scrollend", e);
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
        r = $l("" + l), e.setAttributeNS(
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
        rt("beforetoggle", e), rt("toggle", e), et(e, "popover", l);
        break;
      case "xlinkActuate":
        yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        yn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        yn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        yn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        yn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        et(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (r = Kw.get(r) || r, et(e, r, l));
    }
  }
  function Xd(e, n, r, l, d, h) {
    switch (r) {
      case "style":
        Bm(e, l, h);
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
        typeof l == "string" ? ds(e, l) : (typeof l == "number" || typeof l == "bigint") && ds(e, "" + l);
        break;
      case "onScroll":
        l != null && rt("scroll", e);
        break;
      case "onScrollEnd":
        l != null && rt("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = ja);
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
        if (!la.hasOwnProperty(r))
          e: {
            if (r[0] === "o" && r[1] === "n" && (d = r.endsWith("Capture"), n = r.slice(2, d ? r.length - 7 : void 0), h = e[we] || null, h = h != null ? h[r] : null, typeof h == "function" && e.removeEventListener(n, h, d), typeof l == "function")) {
              typeof h != "function" && h !== null && (r in e ? e[r] = null : e.hasAttribute(r) && e.removeAttribute(r)), e.addEventListener(n, l, d);
              break e;
            }
            r in e ? e[r] = l : l === !0 ? e.setAttribute(r, "") : et(e, r, l);
          }
    }
  }
  function mn(e, n, r) {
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
        rt("error", e), rt("load", e);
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
                  Et(e, n, h, x, r, null);
              }
          }
        d && Et(e, n, "srcSet", r.srcSet, r, null), l && Et(e, n, "src", r.src, r, null);
        return;
      case "input":
        rt("invalid", e);
        var N = h = x = d = null, L = null, ie = null;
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
                  ie = de;
                  break;
                case "value":
                  h = de;
                  break;
                case "defaultValue":
                  N = de;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (de != null)
                    throw Error(i(137, n));
                  break;
                default:
                  Et(e, n, l, de, r, null);
              }
          }
        Lm(
          e,
          h,
          N,
          L,
          ie,
          x,
          d,
          !1
        );
        return;
      case "select":
        rt("invalid", e), l = x = h = null;
        for (d in r)
          if (r.hasOwnProperty(d) && (N = r[d], N != null))
            switch (d) {
              case "value":
                h = N;
                break;
              case "defaultValue":
                x = N;
                break;
              case "multiple":
                l = N;
              default:
                Et(e, n, d, N, r, null);
            }
        n = h, r = x, e.multiple = !!l, n != null ? us(e, !!l, n, !1) : r != null && us(e, !!l, r, !0);
        return;
      case "textarea":
        rt("invalid", e), h = d = l = null;
        for (x in r)
          if (r.hasOwnProperty(x) && (N = r[x], N != null))
            switch (x) {
              case "value":
                l = N;
                break;
              case "defaultValue":
                d = N;
                break;
              case "children":
                h = N;
                break;
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(i(91));
                break;
              default:
                Et(e, n, x, N, r, null);
            }
        Um(e, l, d, h);
        return;
      case "option":
        for (L in r)
          if (r.hasOwnProperty(L) && (l = r[L], l != null))
            switch (L) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Et(e, n, L, l, r, null);
            }
        return;
      case "dialog":
        rt("beforetoggle", e), rt("toggle", e), rt("cancel", e), rt("close", e);
        break;
      case "iframe":
      case "object":
        rt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Fi.length; l++)
          rt(Fi[l], e);
        break;
      case "image":
        rt("error", e), rt("load", e);
        break;
      case "details":
        rt("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        rt("error", e), rt("load", e);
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
        for (ie in r)
          if (r.hasOwnProperty(ie) && (l = r[ie], l != null))
            switch (ie) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, n));
              default:
                Et(e, n, ie, l, r, null);
            }
        return;
      default:
        if (cu(n)) {
          for (de in r)
            r.hasOwnProperty(de) && (l = r[de], l !== void 0 && Xd(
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
    for (N in r)
      r.hasOwnProperty(N) && (l = r[N], l != null && Et(e, n, N, l, r, null));
  }
  function SE(e, n, r, l) {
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
        var d = null, h = null, x = null, N = null, L = null, ie = null, de = null;
        for (ce in r) {
          var me = r[ce];
          if (r.hasOwnProperty(ce) && me != null)
            switch (ce) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                L = me;
              default:
                l.hasOwnProperty(ce) || Et(e, n, ce, null, l, me);
            }
        }
        for (var le in l) {
          var ce = l[le];
          if (me = r[le], l.hasOwnProperty(le) && (ce != null || me != null))
            switch (le) {
              case "type":
                h = ce;
                break;
              case "name":
                d = ce;
                break;
              case "checked":
                ie = ce;
                break;
              case "defaultChecked":
                de = ce;
                break;
              case "value":
                x = ce;
                break;
              case "defaultValue":
                N = ce;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (ce != null)
                  throw Error(i(137, n));
                break;
              default:
                ce !== me && Et(
                  e,
                  n,
                  le,
                  ce,
                  l,
                  me
                );
            }
        }
        lu(
          e,
          x,
          N,
          L,
          ie,
          de,
          h,
          d
        );
        return;
      case "select":
        ce = x = N = le = null;
        for (h in r)
          if (L = r[h], r.hasOwnProperty(h) && L != null)
            switch (h) {
              case "value":
                break;
              case "multiple":
                ce = L;
              default:
                l.hasOwnProperty(h) || Et(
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
                N = h;
                break;
              case "multiple":
                x = h;
              default:
                h !== L && Et(
                  e,
                  n,
                  d,
                  h,
                  l,
                  L
                );
            }
        n = N, r = x, l = ce, le != null ? us(e, !!r, le, !1) : !!l != !!r && (n != null ? us(e, !!r, n, !0) : us(e, !!r, r ? [] : "", !1));
        return;
      case "textarea":
        ce = le = null;
        for (N in r)
          if (d = r[N], r.hasOwnProperty(N) && d != null && !l.hasOwnProperty(N))
            switch (N) {
              case "value":
                break;
              case "children":
                break;
              default:
                Et(e, n, N, null, l, d);
            }
        for (x in l)
          if (d = l[x], h = r[x], l.hasOwnProperty(x) && (d != null || h != null))
            switch (x) {
              case "value":
                le = d;
                break;
              case "defaultValue":
                ce = d;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(i(91));
                break;
              default:
                d !== h && Et(e, n, x, d, l, h);
            }
        $m(e, le, ce);
        return;
      case "option":
        for (var ke in r)
          if (le = r[ke], r.hasOwnProperty(ke) && le != null && !l.hasOwnProperty(ke))
            switch (ke) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Et(
                  e,
                  n,
                  ke,
                  null,
                  l,
                  le
                );
            }
        for (L in l)
          if (le = l[L], ce = r[L], l.hasOwnProperty(L) && le !== ce && (le != null || ce != null))
            switch (L) {
              case "selected":
                e.selected = le && typeof le != "function" && typeof le != "symbol";
                break;
              default:
                Et(
                  e,
                  n,
                  L,
                  le,
                  l,
                  ce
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
        for (var qe in r)
          le = r[qe], r.hasOwnProperty(qe) && le != null && !l.hasOwnProperty(qe) && Et(e, n, qe, null, l, le);
        for (ie in l)
          if (le = l[ie], ce = r[ie], l.hasOwnProperty(ie) && le !== ce && (le != null || ce != null))
            switch (ie) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (le != null)
                  throw Error(i(137, n));
                break;
              default:
                Et(
                  e,
                  n,
                  ie,
                  le,
                  l,
                  ce
                );
            }
        return;
      default:
        if (cu(n)) {
          for (var Nt in r)
            le = r[Nt], r.hasOwnProperty(Nt) && le !== void 0 && !l.hasOwnProperty(Nt) && Xd(
              e,
              n,
              Nt,
              void 0,
              l,
              le
            );
          for (de in l)
            le = l[de], ce = r[de], !l.hasOwnProperty(de) || le === ce || le === void 0 && ce === void 0 || Xd(
              e,
              n,
              de,
              le,
              l,
              ce
            );
          return;
        }
    }
    for (var X in r)
      le = r[X], r.hasOwnProperty(X) && le != null && !l.hasOwnProperty(X) && Et(e, n, X, null, l, le);
    for (me in l)
      le = l[me], ce = r[me], !l.hasOwnProperty(me) || le === ce || le == null && ce == null || Et(e, n, me, le, l, ce);
  }
  function Vv(e) {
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
  function wE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, r = performance.getEntriesByType("resource"), l = 0; l < r.length; l++) {
        var d = r[l], h = d.transferSize, x = d.initiatorType, N = d.duration;
        if (h && N && Vv(x)) {
          for (x = 0, N = d.responseEnd, l += 1; l < r.length; l++) {
            var L = r[l], ie = L.startTime;
            if (ie > N) break;
            var de = L.transferSize, me = L.initiatorType;
            de && Vv(me) && (L = L.responseEnd, x += de * (L < N ? 1 : (N - ie) / (L - ie)));
          }
          if (--l, n += 8 * (h + x) / (d.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Qd = null, Zd = null;
  function Do(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function qv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Hv(e, n) {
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
  function Jd(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Wd = null;
  function jE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
  }
  var Fv = typeof setTimeout == "function" ? setTimeout : void 0, EE = typeof clearTimeout == "function" ? clearTimeout : void 0, Pv = typeof Promise == "function" ? Promise : void 0, NE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Pv < "u" ? function(e) {
    return Pv.resolve(null).then(e).catch(CE);
  } : Fv;
  function CE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ur(e) {
    return e === "head";
  }
  function Gv(e, n) {
    var r = n, l = 0;
    do {
      var d = r.nextSibling;
      if (e.removeChild(r), d && d.nodeType === 8)
        if (r = d.data, r === "/$" || r === "/&") {
          if (l === 0) {
            e.removeChild(d), qs(n);
            return;
          }
          l--;
        } else if (r === "$" || r === "$?" || r === "$~" || r === "$!" || r === "&")
          l++;
        else if (r === "html")
          Gi(e.ownerDocument.documentElement);
        else if (r === "head") {
          r = e.ownerDocument.head, Gi(r);
          for (var h = r.firstChild; h; ) {
            var x = h.nextSibling, N = h.nodeName;
            h[We] || N === "SCRIPT" || N === "STYLE" || N === "LINK" && h.rel.toLowerCase() === "stylesheet" || r.removeChild(h), h = x;
          }
        } else
          r === "body" && Gi(e.ownerDocument.body);
      r = d;
    } while (r);
    qs(n);
  }
  function Yv(e, n) {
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
  function ef(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var r = n;
      switch (n = n.nextSibling, r.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ef(r), Tt(r);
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
  function TE(e, n, r, l) {
    for (; e.nodeType === 1; ) {
      var d = r;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[We])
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
      if (e = Zn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function _E(e, n, r) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !r || (e = Zn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Kv(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Zn(e.nextSibling), e === null)) return null;
    return e;
  }
  function tf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function nf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function RE(e, n) {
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
  function Zn(e) {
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
  var af = null;
  function Xv(e) {
    e = e.nextSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var r = e.data;
        if (r === "/$" || r === "/&") {
          if (n === 0)
            return Zn(e.nextSibling);
          n--;
        } else
          r !== "$" && r !== "$!" && r !== "$?" && r !== "$~" && r !== "&" || n++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Qv(e) {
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
  function Zv(e, n, r) {
    switch (n = Do(r), e) {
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
  function Gi(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Tt(e);
  }
  var Jn = /* @__PURE__ */ new Map(), Jv = /* @__PURE__ */ new Set();
  function zo(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ia = $.d;
  $.d = {
    f: ME,
    r: AE,
    D: kE,
    C: DE,
    L: zE,
    m: OE,
    X: $E,
    S: LE,
    M: UE
  };
  function ME() {
    var e = Ia.f(), n = No();
    return e || n;
  }
  function AE(e) {
    var n = Lt(e);
    n !== null && n.tag === 5 && n.type === "form" ? pg(n) : Ia.r(e);
  }
  var Is = typeof document > "u" ? null : document;
  function Wv(e, n, r) {
    var l = Is;
    if (l && typeof n == "string" && n) {
      var d = Fn(n);
      d = 'link[rel="' + e + '"][href="' + d + '"]', typeof r == "string" && (d += '[crossorigin="' + r + '"]'), Jv.has(d) || (Jv.add(d), e = { rel: e, crossOrigin: r, href: n }, l.querySelector(d) === null && (n = l.createElement("link"), mn(n, "link", e), Rt(n), l.head.appendChild(n)));
    }
  }
  function kE(e) {
    Ia.D(e), Wv("dns-prefetch", e, null);
  }
  function DE(e, n) {
    Ia.C(e, n), Wv("preconnect", e, n);
  }
  function zE(e, n, r) {
    Ia.L(e, n, r);
    var l = Is;
    if (l && e && n) {
      var d = 'link[rel="preload"][as="' + Fn(n) + '"]';
      n === "image" && r && r.imageSrcSet ? (d += '[imagesrcset="' + Fn(
        r.imageSrcSet
      ) + '"]', typeof r.imageSizes == "string" && (d += '[imagesizes="' + Fn(
        r.imageSizes
      ) + '"]')) : d += '[href="' + Fn(e) + '"]';
      var h = d;
      switch (n) {
        case "style":
          h = Bs(e);
          break;
        case "script":
          h = Vs(e);
      }
      Jn.has(h) || (e = v(
        {
          rel: "preload",
          href: n === "image" && r && r.imageSrcSet ? void 0 : e,
          as: n
        },
        r
      ), Jn.set(h, e), l.querySelector(d) !== null || n === "style" && l.querySelector(Yi(h)) || n === "script" && l.querySelector(Ki(h)) || (n = l.createElement("link"), mn(n, "link", e), Rt(n), l.head.appendChild(n)));
    }
  }
  function OE(e, n) {
    Ia.m(e, n);
    var r = Is;
    if (r && e) {
      var l = n && typeof n.as == "string" ? n.as : "script", d = 'link[rel="modulepreload"][as="' + Fn(l) + '"][href="' + Fn(e) + '"]', h = d;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          h = Vs(e);
      }
      if (!Jn.has(h) && (e = v({ rel: "modulepreload", href: e }, n), Jn.set(h, e), r.querySelector(d) === null)) {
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
        l = r.createElement("link"), mn(l, "link", e), Rt(l), r.head.appendChild(l);
      }
    }
  }
  function LE(e, n, r) {
    Ia.S(e, n, r);
    var l = Is;
    if (l && e) {
      var d = Xt(l).hoistableStyles, h = Bs(e);
      n = n || "default";
      var x = d.get(h);
      if (!x) {
        var N = { loading: 0, preload: null };
        if (x = l.querySelector(
          Yi(h)
        ))
          N.loading = 5;
        else {
          e = v(
            { rel: "stylesheet", href: e, "data-precedence": n },
            r
          ), (r = Jn.get(h)) && rf(e, r);
          var L = x = l.createElement("link");
          Rt(L), mn(L, "link", e), L._p = new Promise(function(ie, de) {
            L.onload = ie, L.onerror = de;
          }), L.addEventListener("load", function() {
            N.loading |= 1;
          }), L.addEventListener("error", function() {
            N.loading |= 2;
          }), N.loading |= 4, Oo(x, n, l);
        }
        x = {
          type: "stylesheet",
          instance: x,
          count: 1,
          state: N
        }, d.set(h, x);
      }
    }
  }
  function $E(e, n) {
    Ia.X(e, n);
    var r = Is;
    if (r && e) {
      var l = Xt(r).hoistableScripts, d = Vs(e), h = l.get(d);
      h || (h = r.querySelector(Ki(d)), h || (e = v({ src: e, async: !0 }, n), (n = Jn.get(d)) && sf(e, n), h = r.createElement("script"), Rt(h), mn(h, "link", e), r.head.appendChild(h)), h = {
        type: "script",
        instance: h,
        count: 1,
        state: null
      }, l.set(d, h));
    }
  }
  function UE(e, n) {
    Ia.M(e, n);
    var r = Is;
    if (r && e) {
      var l = Xt(r).hoistableScripts, d = Vs(e), h = l.get(d);
      h || (h = r.querySelector(Ki(d)), h || (e = v({ src: e, async: !0, type: "module" }, n), (n = Jn.get(d)) && sf(e, n), h = r.createElement("script"), Rt(h), mn(h, "link", e), r.head.appendChild(h)), h = {
        type: "script",
        instance: h,
        count: 1,
        state: null
      }, l.set(d, h));
    }
  }
  function ey(e, n, r, l) {
    var d = (d = re.current) ? zo(d) : null;
    if (!d) throw Error(i(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof r.precedence == "string" && typeof r.href == "string" ? (n = Bs(r.href), r = Xt(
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
          var h = Xt(
            d
          ).hoistableStyles, x = h.get(e);
          if (x || (d = d.ownerDocument || d, x = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, h.set(e, x), (h = d.querySelector(
            Yi(e)
          )) && !h._p && (x.instance = h, x.state.loading = 5), Jn.has(e) || (r = {
            rel: "preload",
            as: "style",
            href: r.href,
            crossOrigin: r.crossOrigin,
            integrity: r.integrity,
            media: r.media,
            hrefLang: r.hrefLang,
            referrerPolicy: r.referrerPolicy
          }, Jn.set(e, r), h || IE(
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
        return n = r.async, r = r.src, typeof r == "string" && n && typeof n != "function" && typeof n != "symbol" ? (n = Vs(r), r = Xt(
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
    return 'href="' + Fn(e) + '"';
  }
  function Yi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ty(e) {
    return v({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function IE(e, n, r, l) {
    e.querySelector('link[rel="preload"][as="style"][' + n + "]") ? l.loading = 1 : (n = e.createElement("link"), l.preload = n, n.addEventListener("load", function() {
      return l.loading |= 1;
    }), n.addEventListener("error", function() {
      return l.loading |= 2;
    }), mn(n, "link", r), Rt(n), e.head.appendChild(n));
  }
  function Vs(e) {
    return '[src="' + Fn(e) + '"]';
  }
  function Ki(e) {
    return "script[async]" + e;
  }
  function ny(e, n, r) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + Fn(r.href) + '"]'
          );
          if (l)
            return n.instance = l, Rt(l), l;
          var d = v({}, r, {
            "data-href": r.href,
            "data-precedence": r.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), Rt(l), mn(l, "style", d), Oo(l, r.precedence, e), n.instance = l;
        case "stylesheet":
          d = Bs(r.href);
          var h = e.querySelector(
            Yi(d)
          );
          if (h)
            return n.state.loading |= 4, n.instance = h, Rt(h), h;
          l = ty(r), (d = Jn.get(d)) && rf(l, d), h = (e.ownerDocument || e).createElement("link"), Rt(h);
          var x = h;
          return x._p = new Promise(function(N, L) {
            x.onload = N, x.onerror = L;
          }), mn(h, "link", l), n.state.loading |= 4, Oo(h, r.precedence, e), n.instance = h;
        case "script":
          return h = Vs(r.src), (d = e.querySelector(
            Ki(h)
          )) ? (n.instance = d, Rt(d), d) : (l = r, (d = Jn.get(h)) && (l = v({}, r), sf(l, d)), e = e.ownerDocument || e, d = e.createElement("script"), Rt(d), mn(d, "link", l), e.head.appendChild(d), n.instance = d);
        case "void":
          return null;
        default:
          throw Error(i(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (l = n.instance, n.state.loading |= 4, Oo(l, r.precedence, e));
    return n.instance;
  }
  function Oo(e, n, r) {
    for (var l = r.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), d = l.length ? l[l.length - 1] : null, h = d, x = 0; x < l.length; x++) {
      var N = l[x];
      if (N.dataset.precedence === n) h = N;
      else if (h !== d) break;
    }
    h ? h.parentNode.insertBefore(e, h.nextSibling) : (n = r.nodeType === 9 ? r.head : r, n.insertBefore(e, n.firstChild));
  }
  function rf(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function sf(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var Lo = null;
  function ay(e, n, r) {
    if (Lo === null) {
      var l = /* @__PURE__ */ new Map(), d = Lo = /* @__PURE__ */ new Map();
      d.set(r, l);
    } else
      d = Lo, l = d.get(r), l || (l = /* @__PURE__ */ new Map(), d.set(r, l));
    if (l.has(e)) return l;
    for (l.set(e, null), r = r.getElementsByTagName(e), d = 0; d < r.length; d++) {
      var h = r[d];
      if (!(h[We] || h[be] || e === "link" && h.getAttribute("rel") === "stylesheet") && h.namespaceURI !== "http://www.w3.org/2000/svg") {
        var x = h.getAttribute(n) || "";
        x = e + x;
        var N = l.get(x);
        N ? N.push(h) : l.set(x, [h]);
      }
    }
    return l;
  }
  function ry(e, n, r) {
    e = e.ownerDocument || e, e.head.insertBefore(
      r,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function BE(e, n, r) {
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
  function sy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function VE(e, n, r, l) {
    if (r.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (r.state.loading & 4) === 0) {
      if (r.instance === null) {
        var d = Bs(l.href), h = n.querySelector(
          Yi(d)
        );
        if (h) {
          n = h._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = $o.bind(e), n.then(e, e)), r.state.loading |= 4, r.instance = h, Rt(h);
          return;
        }
        h = n.ownerDocument || n, l = ty(l), (d = Jn.get(d)) && rf(l, d), h = h.createElement("link"), Rt(h);
        var x = h;
        x._p = new Promise(function(N, L) {
          x.onload = N, x.onerror = L;
        }), mn(h, "link", l), r.instance = h;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(r, n), (n = r.state.preload) && (r.state.loading & 3) === 0 && (e.count++, r = $o.bind(e), n.addEventListener("load", r), n.addEventListener("error", r));
    }
  }
  var lf = 0;
  function qE(e, n) {
    return e.stylesheets && e.count === 0 && Io(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(r) {
      var l = setTimeout(function() {
        if (e.stylesheets && Io(e, e.stylesheets), e.unsuspend) {
          var h = e.unsuspend;
          e.unsuspend = null, h();
        }
      }, 6e4 + n);
      0 < e.imgBytes && lf === 0 && (lf = 62500 * wE());
      var d = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Io(e, e.stylesheets), e.unsuspend)) {
            var h = e.unsuspend;
            e.unsuspend = null, h();
          }
        },
        (e.imgBytes > lf ? 50 : 800) + n
      );
      return e.unsuspend = r, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(d);
      };
    } : null;
  }
  function $o() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Io(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Uo = null;
  function Io(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Uo = /* @__PURE__ */ new Map(), n.forEach(HE, e), Uo = null, $o.call(e));
  }
  function HE(e, n) {
    if (!(n.state.loading & 4)) {
      var r = Uo.get(e);
      if (r) var l = r.get(null);
      else {
        r = /* @__PURE__ */ new Map(), Uo.set(e, r);
        for (var d = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), h = 0; h < d.length; h++) {
          var x = d[h];
          (x.nodeName === "LINK" || x.getAttribute("media") !== "not all") && (r.set(x.dataset.precedence, x), l = x);
        }
        l && r.set(null, l);
      }
      d = n.instance, x = d.getAttribute("data-precedence"), h = r.get(x) || l, h === l && r.set(null, d), r.set(x, d), this.count++, l = $o.bind(this), d.addEventListener("load", l), d.addEventListener("error", l), h ? h.parentNode.insertBefore(d, h.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(d, e.firstChild)), n.state.loading |= 4;
    }
  }
  var Xi = {
    $$typeof: R,
    Provider: null,
    Consumer: null,
    _currentValue: U,
    _currentValue2: U,
    _threadCount: 0
  };
  function FE(e, n, r, l, d, h, x, N, L) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ue(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ue(0), this.hiddenUpdates = Ue(null), this.identifierPrefix = l, this.onUncaughtError = d, this.onCaughtError = h, this.onRecoverableError = x, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = L, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function iy(e, n, r, l, d, h, x, N, L, ie, de, me) {
    return e = new FE(
      e,
      n,
      r,
      x,
      L,
      ie,
      de,
      me,
      N
    ), n = 1, h === !0 && (n |= 24), h = On(3, null, null, n), e.current = h, h.stateNode = e, n = Iu(), n.refCount++, e.pooledCache = n, n.refCount++, h.memoizedState = {
      element: l,
      isDehydrated: r,
      cache: n
    }, Hu(h), e;
  }
  function ly(e) {
    return e ? (e = ys, e) : ys;
  }
  function oy(e, n, r, l, d, h) {
    d = ly(d), l.context === null ? l.context = d : l.pendingContext = d, l = Wa(n), l.payload = { element: r }, h = h === void 0 ? null : h, h !== null && (l.callback = h), r = er(e, l, n), r !== null && (Mn(r, e, n), Ti(r, e, n));
  }
  function cy(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var r = e.retryLane;
      e.retryLane = r !== 0 && r < n ? r : n;
    }
  }
  function of(e, n) {
    cy(e, n), (e = e.alternate) && cy(e, n);
  }
  function uy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = $r(e, 67108864);
      n !== null && Mn(n, e, 67108864), of(e, 67108864);
    }
  }
  function dy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Bn();
      n = V(n);
      var r = $r(e, n);
      r !== null && Mn(r, e, n), of(e, n);
    }
  }
  var Bo = !0;
  function PE(e, n, r, l) {
    var d = A.T;
    A.T = null;
    var h = $.p;
    try {
      $.p = 2, cf(e, n, r, l);
    } finally {
      $.p = h, A.T = d;
    }
  }
  function GE(e, n, r, l) {
    var d = A.T;
    A.T = null;
    var h = $.p;
    try {
      $.p = 8, cf(e, n, r, l);
    } finally {
      $.p = h, A.T = d;
    }
  }
  function cf(e, n, r, l) {
    if (Bo) {
      var d = uf(l);
      if (d === null)
        Kd(
          e,
          n,
          l,
          Vo,
          r
        ), hy(e, l);
      else if (KE(
        d,
        e,
        n,
        r,
        l
      ))
        l.stopPropagation();
      else if (hy(e, l), n & 4 && -1 < YE.indexOf(e)) {
        for (; d !== null; ) {
          var h = Lt(d);
          if (h !== null)
            switch (h.tag) {
              case 3:
                if (h = h.stateNode, h.current.memoizedState.isDehydrated) {
                  var x = Ft(h.pendingLanes);
                  if (x !== 0) {
                    var N = h;
                    for (N.pendingLanes |= 2, N.entangledLanes |= 2; x; ) {
                      var L = 1 << 31 - Ut(x);
                      N.entanglements[1] |= L, x &= ~L;
                    }
                    ba(h), (gt & 6) === 0 && (jo = ht() + 500, Hi(0));
                  }
                }
                break;
              case 31:
              case 13:
                N = $r(h, 2), N !== null && Mn(N, h, 2), No(), of(h, 2);
            }
          if (h = uf(l), h === null && Kd(
            e,
            n,
            l,
            Vo,
            r
          ), h === d) break;
          d = h;
        }
        d !== null && l.stopPropagation();
      } else
        Kd(
          e,
          n,
          l,
          null,
          r
        );
    }
  }
  function uf(e) {
    return e = du(e), df(e);
  }
  var Vo = null;
  function df(e) {
    if (Vo = null, e = wt(e), e !== null) {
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
    return Vo = e, null;
  }
  function fy(e) {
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
        switch (Ee()) {
          case De:
            return 2;
          case He:
            return 8;
          case Je:
          case dt:
            return 32;
          case yt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ff = !1, dr = null, fr = null, hr = null, Qi = /* @__PURE__ */ new Map(), Zi = /* @__PURE__ */ new Map(), mr = [], YE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function hy(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        dr = null;
        break;
      case "dragenter":
      case "dragleave":
        fr = null;
        break;
      case "mouseover":
      case "mouseout":
        hr = null;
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
    }, n !== null && (n = Lt(n), n !== null && uy(n)), e) : (e.eventSystemFlags |= l, n = e.targetContainers, d !== null && n.indexOf(d) === -1 && n.push(d), e);
  }
  function KE(e, n, r, l, d) {
    switch (n) {
      case "focusin":
        return dr = Ji(
          dr,
          e,
          n,
          r,
          l,
          d
        ), !0;
      case "dragenter":
        return fr = Ji(
          fr,
          e,
          n,
          r,
          l,
          d
        ), !0;
      case "mouseover":
        return hr = Ji(
          hr,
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
  function my(e) {
    var n = wt(e.target);
    if (n !== null) {
      var r = u(n);
      if (r !== null) {
        if (n = r.tag, n === 13) {
          if (n = f(r), n !== null) {
            e.blockedOn = n, ye(e.priority, function() {
              dy(r);
            });
            return;
          }
        } else if (n === 31) {
          if (n = m(r), n !== null) {
            e.blockedOn = n, ye(e.priority, function() {
              dy(r);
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
  function qo(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var r = uf(e.nativeEvent);
      if (r === null) {
        r = e.nativeEvent;
        var l = new r.constructor(
          r.type,
          r
        );
        uu = l, r.target.dispatchEvent(l), uu = null;
      } else
        return n = Lt(r), n !== null && uy(n), e.blockedOn = r, !1;
      n.shift();
    }
    return !0;
  }
  function py(e, n, r) {
    qo(e) && r.delete(n);
  }
  function XE() {
    ff = !1, dr !== null && qo(dr) && (dr = null), fr !== null && qo(fr) && (fr = null), hr !== null && qo(hr) && (hr = null), Qi.forEach(py), Zi.forEach(py);
  }
  function Ho(e, n) {
    e.blockedOn === n && (e.blockedOn = null, ff || (ff = !0, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      XE
    )));
  }
  var Fo = null;
  function gy(e) {
    Fo !== e && (Fo = e, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      function() {
        Fo === e && (Fo = null);
        for (var n = 0; n < e.length; n += 3) {
          var r = e[n], l = e[n + 1], d = e[n + 2];
          if (typeof l != "function") {
            if (df(l || r) === null)
              continue;
            break;
          }
          var h = Lt(r);
          h !== null && (e.splice(n, 3), n -= 3, cd(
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
  function qs(e) {
    function n(L) {
      return Ho(L, e);
    }
    dr !== null && Ho(dr, e), fr !== null && Ho(fr, e), hr !== null && Ho(hr, e), Qi.forEach(n), Zi.forEach(n);
    for (var r = 0; r < mr.length; r++) {
      var l = mr[r];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < mr.length && (r = mr[0], r.blockedOn === null); )
      my(r), r.blockedOn === null && mr.shift();
    if (r = (e.ownerDocument || e).$$reactFormReplay, r != null)
      for (l = 0; l < r.length; l += 3) {
        var d = r[l], h = r[l + 1], x = d[we] || null;
        if (typeof h == "function")
          x || gy(r);
        else if (x) {
          var N = null;
          if (h && h.hasAttribute("formAction")) {
            if (d = h, x = h[we] || null)
              N = x.formAction;
            else if (df(d) !== null) continue;
          } else N = x.action;
          typeof N == "function" ? r[l + 1] = N : (r.splice(l, 3), l -= 3), gy(r);
        }
      }
  }
  function vy() {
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
  function hf(e) {
    this._internalRoot = e;
  }
  Po.prototype.render = hf.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(i(409));
    var r = n.current, l = Bn();
    oy(r, l, e, n, null, null);
  }, Po.prototype.unmount = hf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      oy(e.current, 2, null, e, null, null), No(), n[Ae] = null;
    }
  };
  function Po(e) {
    this._internalRoot = e;
  }
  Po.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = pe();
      e = { blockedOn: null, target: e, priority: n };
      for (var r = 0; r < mr.length && n !== 0 && n < mr[r].priority; r++) ;
      mr.splice(r, 0, e), r === 0 && my(e);
    }
  };
  var yy = a.version;
  if (yy !== "19.2.5")
    throw Error(
      i(
        527,
        yy,
        "19.2.5"
      )
    );
  $.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
    return e = p(n), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var QE = {
    bundleType: 0,
    version: "19.2.5",
    rendererPackageName: "react-dom",
    currentDispatcherRef: A,
    reconcilerVersion: "19.2.5"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Go = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Go.isDisabled && Go.supportsFiber)
      try {
        gn = Go.inject(
          QE
        ), Ht = Go;
      } catch {
      }
  }
  return el.createRoot = function(e, n) {
    if (!o(e)) throw Error(i(299));
    var r = !1, l = "", d = Ng, h = Cg, x = Tg;
    return n != null && (n.unstable_strictMode === !0 && (r = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (d = n.onUncaughtError), n.onCaughtError !== void 0 && (h = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError)), n = iy(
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
      vy
    ), e[Ae] = n.current, Yd(e), new hf(n);
  }, el.hydrateRoot = function(e, n, r) {
    if (!o(e)) throw Error(i(299));
    var l = !1, d = "", h = Ng, x = Cg, N = Tg, L = null;
    return r != null && (r.unstable_strictMode === !0 && (l = !0), r.identifierPrefix !== void 0 && (d = r.identifierPrefix), r.onUncaughtError !== void 0 && (h = r.onUncaughtError), r.onCaughtError !== void 0 && (x = r.onCaughtError), r.onRecoverableError !== void 0 && (N = r.onRecoverableError), r.formState !== void 0 && (L = r.formState)), n = iy(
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
      N,
      vy
    ), n.context = ly(null), r = n.current, l = Bn(), l = V(l), d = Wa(l), d.callback = null, er(r, d, l), r = l, n.current.lanes = r, Me(n, r), ba(n), e[Ae] = n.current, Yd(e), new Po(n);
  }, el.version = "19.2.5", el;
}
var _y;
function lN() {
  if (_y) return gf.exports;
  _y = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (a) {
        console.error(a);
      }
  }
  return t(), gf.exports = iN(), gf.exports;
}
var oN = lN();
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
var n1 = (t) => {
  throw TypeError(t);
}, cN = (t, a, s) => a.has(t) || n1("Cannot " + s), xf = (t, a, s) => (cN(t, a, "read from private field"), s ? s.call(t) : a.get(t)), uN = (t, a, s) => a.has(t) ? n1("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(t) : a.set(t, s);
function Ry(t) {
  return typeof t == "object" && t != null && "pathname" in t && "search" in t && "hash" in t && "state" in t && "key" in t;
}
function dN(t = {}) {
  let { initialEntries: a = ["/"], initialIndex: s, v5Compat: i = !1 } = t, o;
  o = a.map(
    (S, j) => b(
      S,
      typeof S == "string" ? null : S.state,
      j === 0 ? "default" : void 0,
      typeof S == "string" ? void 0 : S.unstable_mask
    )
  );
  let u = y(
    s ?? o.length - 1
  ), f = "POP", m = null;
  function y(S) {
    return Math.min(Math.max(S, 0), o.length - 1);
  }
  function p() {
    return o[u];
  }
  function b(S, j = null, E, M) {
    let T = oh(
      o ? p().pathname : "/",
      S,
      j,
      E,
      M
    );
    return Kt(
      T.pathname.charAt(0) === "/",
      `relative pathnames are not supported in memory history: ${JSON.stringify(
        S
      )}`
    ), T;
  }
  function v(S) {
    return typeof S == "string" ? S : wa(S);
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
    createURL(S) {
      return new URL(v(S), "http://localhost");
    },
    encodeLocation(S) {
      let j = typeof S == "string" ? ha(S) : S;
      return {
        pathname: j.pathname || "",
        search: j.search || "",
        hash: j.hash || ""
      };
    },
    push(S, j) {
      f = "PUSH";
      let E = Ry(S) ? S : b(S, j);
      u += 1, o.splice(u, o.length, E), i && m && m({ action: f, location: E, delta: 1 });
    },
    replace(S, j) {
      f = "REPLACE";
      let E = Ry(S) ? S : b(S, j);
      o[u] = E, i && m && m({ action: f, location: E, delta: 0 });
    },
    go(S) {
      f = "POP";
      let j = y(u + S), E = o[j];
      u = j, m && m({ action: f, location: E, delta: S });
    },
    listen(S) {
      return m = S, () => {
        m = null;
      };
    }
  };
}
function tt(t, a) {
  if (t === !1 || t === null || typeof t > "u")
    throw new Error(a);
}
function Kt(t, a) {
  if (!t) {
    typeof console < "u" && console.warn(a);
    try {
      throw new Error(a);
    } catch {
    }
  }
}
function fN() {
  return Math.random().toString(36).substring(2, 10);
}
function oh(t, a, s = null, i, o) {
  return {
    pathname: typeof t == "string" ? t : t.pathname,
    search: "",
    hash: "",
    ...typeof a == "string" ? ha(a) : a,
    state: s,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: a && a.key || i || fN(),
    unstable_mask: o
  };
}
function wa({
  pathname: t = "/",
  search: a = "",
  hash: s = ""
}) {
  return a && a !== "?" && (t += a.charAt(0) === "?" ? a : "?" + a), s && s !== "#" && (t += s.charAt(0) === "#" ? s : "#" + s), t;
}
function ha(t) {
  let a = {};
  if (t) {
    let s = t.indexOf("#");
    s >= 0 && (a.hash = t.substring(s), t = t.substring(0, s));
    let i = t.indexOf("?");
    i >= 0 && (a.search = t.substring(i), t = t.substring(0, i)), t && (a.pathname = t);
  }
  return a;
}
function hN(t, a = !1) {
  let s = "http://localhost";
  typeof window < "u" && (s = window.location.origin !== "null" ? window.location.origin : window.location.href), tt(s, "No window.location.(origin|href) available to create URL");
  let i = typeof t == "string" ? t : wa(t);
  return i = i.replace(/ $/, "%20"), !a && i.startsWith("//") && (i = s + i), new URL(i, s);
}
var ul, My = class {
  /**
   * Create a new `RouterContextProvider` instance
   * @param init An optional initial context map to populate the provider with
   */
  constructor(t) {
    if (uN(this, ul, /* @__PURE__ */ new Map()), t)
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
    if (xf(this, ul).has(t))
      return xf(this, ul).get(t);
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
    xf(this, ul).set(t, a);
  }
};
ul = /* @__PURE__ */ new WeakMap();
var mN = /* @__PURE__ */ new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "children"
]);
function pN(t) {
  return mN.has(
    t
  );
}
var gN = /* @__PURE__ */ new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "middleware",
  "children"
]);
function vN(t) {
  return gN.has(
    t
  );
}
function yN(t) {
  return t.index === !0;
}
function vl(t, a, s = [], i = {}, o = !1) {
  return t.map((u, f) => {
    let m = [...s, String(f)], y = typeof u.id == "string" ? u.id : m.join("-");
    if (tt(
      u.index !== !0 || !u.children,
      "Cannot specify children on an index route"
    ), tt(
      o || !i[y],
      `Found a route id collision on id "${y}".  Route id's must be globally unique within Data Router usages`
    ), yN(u)) {
      let p = {
        ...u,
        id: y
      };
      return i[y] = Ay(
        p,
        a(p)
      ), p;
    } else {
      let p = {
        ...u,
        id: y,
        children: void 0
      };
      return i[y] = Ay(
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
function Ay(t, a) {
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
function jr(t, a, s = "/") {
  return dl(t, a, s, !1);
}
function dl(t, a, s, i) {
  let o = typeof a == "string" ? ha(a) : a, u = aa(o.pathname || "/", s);
  if (u == null)
    return null;
  let f = a1(t);
  xN(f);
  let m = null;
  for (let y = 0; m == null && y < f.length; ++y) {
    let p = AN(u);
    m = RN(
      f[y],
      p,
      i
    );
  }
  return m;
}
function bN(t, a) {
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
function a1(t, a = [], s = [], i = "", o = !1) {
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
      tt(
        b.relativePath.startsWith(i),
        `Absolute route path "${b.relativePath}" nested under path "${i}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), b.relativePath = b.relativePath.slice(i.length);
    }
    let v = ea([i, b.relativePath]), w = s.concat(b);
    f.children && f.children.length > 0 && (tt(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      f.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${v}".`
    ), a1(
      f.children,
      a,
      w,
      v,
      y
    )), !(f.path == null && !f.index) && a.push({
      path: v,
      score: TN(v, f.index),
      routesMeta: w
    });
  };
  return t.forEach((f, m) => {
    if (f.path === "" || !f.path?.includes("?"))
      u(f, m);
    else
      for (let y of r1(f.path))
        u(f, m, !0, y);
  }), a;
}
function r1(t) {
  let a = t.split("/");
  if (a.length === 0) return [];
  let [s, ...i] = a, o = s.endsWith("?"), u = s.replace(/\?$/, "");
  if (i.length === 0)
    return o ? [u, ""] : [u];
  let f = r1(i.join("/")), m = [];
  return m.push(
    ...f.map(
      (y) => y === "" ? u : [u, y].join("/")
    )
  ), o && m.push(...f), m.map(
    (y) => t.startsWith("/") && y === "" ? "/" : y
  );
}
function xN(t) {
  t.sort(
    (a, s) => a.score !== s.score ? s.score - a.score : _N(
      a.routesMeta.map((i) => i.childrenIndex),
      s.routesMeta.map((i) => i.childrenIndex)
    )
  );
}
var SN = /^:[\w-]+$/, wN = 3, jN = 2, EN = 1, NN = 10, CN = -2, ky = (t) => t === "*";
function TN(t, a) {
  let s = t.split("/"), i = s.length;
  return s.some(ky) && (i += CN), a && (i += jN), s.filter((o) => !ky(o)).reduce(
    (o, u) => o + (SN.test(u) ? wN : u === "" ? EN : NN),
    i
  );
}
function _N(t, a) {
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
function RN(t, a, s = !1) {
  let { routesMeta: i } = t, o = {}, u = "/", f = [];
  for (let m = 0; m < i.length; ++m) {
    let y = i[m], p = m === i.length - 1, b = u === "/" ? a : a.slice(u.length) || "/", v = Rc(
      { path: y.relativePath, caseSensitive: y.caseSensitive, end: p },
      b
    ), w = y.route;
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
      pathname: ea([u, v.pathname]),
      pathnameBase: zN(
        ea([u, v.pathnameBase])
      ),
      route: w
    }), v.pathnameBase !== "/" && (u = ea([u, v.pathnameBase]));
  }
  return f;
}
function Rc(t, a) {
  typeof t == "string" && (t = { path: t, caseSensitive: !1, end: !0 });
  let [s, i] = MN(
    t.path,
    t.caseSensitive,
    t.end
  ), o = a.match(s);
  if (!o) return null;
  let u = o[0], f = u.replace(/(.)\/+$/, "$1"), m = o.slice(1);
  return {
    params: i.reduce(
      (p, { paramName: b, isOptional: v }, w) => {
        if (b === "*") {
          let j = m[w] || "";
          f = u.slice(0, u.length - j.length).replace(/(.)\/+$/, "$1");
        }
        const S = m[w];
        return v && !S ? p[b] = void 0 : p[b] = (S || "").replace(/%2F/g, "/"), p;
      },
      {}
    ),
    pathname: u,
    pathnameBase: f,
    pattern: t
  };
}
function MN(t, a = !1, s = !0) {
  Kt(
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
function AN(t) {
  try {
    return t.split("/").map((a) => decodeURIComponent(a).replace(/\//g, "%2F")).join("/");
  } catch (a) {
    return Kt(
      !1,
      `The URL path "${t}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`
    ), t;
  }
}
function aa(t, a) {
  if (a === "/") return t;
  if (!t.toLowerCase().startsWith(a.toLowerCase()))
    return null;
  let s = a.endsWith("/") ? a.length - 1 : a.length, i = t.charAt(s);
  return i && i !== "/" ? null : t.slice(s) || "/";
}
function kN({
  basename: t,
  pathname: a
}) {
  return a === "/" ? t : ea([t, a]);
}
var s1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, Fh = (t) => s1.test(t);
function DN(t, a = "/") {
  let {
    pathname: s,
    search: i = "",
    hash: o = ""
  } = typeof t == "string" ? ha(t) : t, u;
  return s ? (s = Gh(s), s.startsWith("/") ? u = Dy(s.substring(1), "/") : u = Dy(s, a)) : u = a, {
    pathname: u,
    search: ON(i),
    hash: LN(o)
  };
}
function Dy(t, a) {
  let s = Mc(a).split("/");
  return t.split("/").forEach((o) => {
    o === ".." ? s.length > 1 && s.pop() : o !== "." && s.push(o);
  }), s.length > 1 ? s.join("/") : "/";
}
function Sf(t, a, s, i) {
  return `Cannot include a '${t}' character in a manually specified \`to.${a}\` field [${JSON.stringify(
    i
  )}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function i1(t) {
  return t.filter(
    (a, s) => s === 0 || a.route.path && a.route.path.length > 0
  );
}
function Ph(t) {
  let a = i1(t);
  return a.map(
    (s, i) => i === a.length - 1 ? s.pathname : s.pathnameBase
  );
}
function Gc(t, a, s, i = !1) {
  let o;
  typeof t == "string" ? o = ha(t) : (o = { ...t }, tt(
    !o.pathname || !o.pathname.includes("?"),
    Sf("?", "pathname", "search", o)
  ), tt(
    !o.pathname || !o.pathname.includes("#"),
    Sf("#", "pathname", "hash", o)
  ), tt(
    !o.search || !o.search.includes("#"),
    Sf("#", "search", "hash", o)
  ));
  let u = t === "" || o.pathname === "", f = u ? "/" : o.pathname, m;
  if (f == null)
    m = s;
  else {
    let v = a.length - 1;
    if (!i && f.startsWith("..")) {
      let w = f.split("/");
      for (; w[0] === ".."; )
        w.shift(), v -= 1;
      o.pathname = w.join("/");
    }
    m = v >= 0 ? a[v] : "/";
  }
  let y = DN(o, m), p = f && f !== "/" && f.endsWith("/"), b = (u || f === ".") && s.endsWith("/");
  return !y.pathname.endsWith("/") && (p || b) && (y.pathname += "/"), y;
}
var Gh = (t) => t.replace(/\/\/+/g, "/"), ea = (t) => Gh(t.join("/")), Mc = (t) => t.replace(/\/+$/, ""), zN = (t) => Mc(t).replace(/^\/*/, "/"), ON = (t) => !t || t === "?" ? "" : t.startsWith("?") ? t : "?" + t, LN = (t) => !t || t === "#" ? "" : t.startsWith("#") ? t : "#" + t, $N = (t, a = 302) => {
  let s = a;
  typeof s == "number" ? s = { status: s } : typeof s.status > "u" && (s.status = 302);
  let i = new Headers(s.headers);
  return i.set("Location", t), new Response(null, { ...s, headers: i });
}, Yc = class {
  constructor(t, a, s, i = !1) {
    this.status = t, this.statusText = a || "", this.internal = i, s instanceof Error ? (this.data = s.toString(), this.error = s) : this.data = s;
  }
};
function yl(t) {
  return t != null && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.internal == "boolean" && "data" in t;
}
function Nl(t) {
  let a = t.map((s) => s.route.path).filter(Boolean);
  return ea(a) || "/";
}
var l1 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function o1(t, a) {
  let s = t;
  if (typeof s != "string" || !s1.test(s))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: s
    };
  let i = s, o = !1;
  if (l1)
    try {
      let u = new URL(window.location.href), f = s.startsWith("//") ? new URL(u.protocol + s) : new URL(s), m = aa(f.pathname, a);
      f.origin === u.origin && m != null ? s = m + f.search + f.hash : o = !0;
    } catch {
      Kt(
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
var Nr = Symbol("Uninstrumented");
function UN(t, a) {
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
    let o = Qs(s.lazy, a.lazy, () => {
    });
    o && (i.lazy = o);
  }
  if (typeof a.lazy == "object") {
    let o = a.lazy;
    ["middleware", "loader", "action"].forEach((u) => {
      let f = o[u], m = s[`lazy.${u}`];
      if (typeof f == "function" && m.length > 0) {
        let y = Qs(m, f, () => {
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
      let f = u[Nr] ?? u, m = Qs(
        s[o],
        f,
        (...y) => zy(y[0])
      );
      m && (o === "loader" && f.hydrate === !0 && (m.hydrate = !0), m[Nr] = f, i[o] = m);
    }
  }), a.middleware && a.middleware.length > 0 && s.middleware.length > 0 && (i.middleware = a.middleware.map((o) => {
    let u = o[Nr] ?? o, f = Qs(
      s.middleware,
      u,
      (...m) => zy(m[0])
    );
    return f ? (f[Nr] = u, f) : o;
  })), i;
}
function IN(t, a) {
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
    let i = t.navigate[Nr] ?? t.navigate, o = Qs(
      s.navigate,
      i,
      (...u) => {
        let [f, m] = u;
        return {
          to: typeof f == "number" || typeof f == "string" ? f : f ? wa(f) : ".",
          ...Oy(t, m ?? {})
        };
      }
    );
    o && (o[Nr] = i, t.navigate = o);
  }
  if (s.fetch.length > 0) {
    let i = t.fetch[Nr] ?? t.fetch, o = Qs(s.fetch, i, (...u) => {
      let [f, , m, y] = u;
      return {
        href: m ?? ".",
        fetcherKey: f,
        ...Oy(t, y ?? {})
      };
    });
    o && (o[Nr] = i, t.fetch = o);
  }
  return t;
}
function Qs(t, a, s) {
  return t.length === 0 ? null : async (...i) => {
    let o = await c1(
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
async function c1(t, a, s, i) {
  let o = t[i], u;
  if (o) {
    let f, m = async () => (f ? console.error("You cannot call instrumented handlers more than once") : f = c1(t, a, s, i - 1), u = await f, tt(u, "Expected a result"), u.type === "error" && u.value instanceof Error ? { status: "error", error: u.value } : { status: "success", error: void 0 });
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
function zy(t) {
  let { request: a, context: s, params: i, unstable_pattern: o } = t;
  return {
    request: BN(a),
    params: { ...i },
    unstable_pattern: o,
    context: VN(s)
  };
}
function Oy(t, a) {
  return {
    currentUrl: wa(t.state.location),
    ..."formMethod" in a ? { formMethod: a.formMethod } : {},
    ..."formEncType" in a ? { formEncType: a.formEncType } : {},
    ..."formData" in a ? { formData: a.formData } : {},
    ..."body" in a ? { body: a.body } : {}
  };
}
function BN(t) {
  return {
    method: t.method,
    url: t.url,
    headers: {
      get: (...a) => t.headers.get(...a)
    }
  };
}
function VN(t) {
  if (HN(t)) {
    let a = { ...t };
    return Object.freeze(a), a;
  } else
    return {
      get: (a) => t.get(a)
    };
}
var qN = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function HN(t) {
  if (t === null || typeof t != "object")
    return !1;
  const a = Object.getPrototypeOf(t);
  return a === Object.prototype || a === null || Object.getOwnPropertyNames(a).sort().join("\0") === qN;
}
var u1 = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
], FN = new Set(
  u1
), PN = [
  "GET",
  ...u1
], GN = new Set(PN), d1 = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]), YN = /* @__PURE__ */ new Set([307, 308]), wf = {
  state: "idle",
  location: void 0,
  formMethod: void 0,
  formAction: void 0,
  formEncType: void 0,
  formData: void 0,
  json: void 0,
  text: void 0
}, KN = {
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
}, XN = (t) => ({
  hasErrorBoundary: !!t.hasErrorBoundary
}), f1 = "remix-router-transitions", h1 = Symbol("ResetLoaderData");
function QN(t) {
  const a = t.window ? t.window : typeof window < "u" ? window : void 0, s = typeof a < "u" && typeof a.document < "u" && typeof a.document.createElement < "u";
  tt(
    t.routes.length > 0,
    "You must provide a non-empty routes array to createRouter"
  );
  let i = t.hydrationRouteProperties || [], o = t.mapRouteProperties || XN, u = o;
  if (t.unstable_instrumentations) {
    let _ = t.unstable_instrumentations;
    u = (V) => ({
      ...o(V),
      ...UN(
        _.map((Y) => Y.route).filter(Boolean),
        V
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
  let b = t.dataStrategy || tC, v = {
    unstable_passThroughRequests: !1,
    ...t.future
  }, w = null, S = /* @__PURE__ */ new Set(), j = null, E = null, M = null, T = t.hydrationData != null, O = jr(m, t.history.location, p), R = !1, C = null, P, K;
  if (O == null && !t.patchRoutesOnNavigation) {
    let _ = Wn(404, {
      pathname: t.history.location.pathname
    }), { matches: V, route: Y } = Yo(m);
    P = !0, K = !P, O = V, C = { [Y.id]: _ };
  } else if (O && !t.hydrationData && Ue(
    O,
    m,
    t.history.location.pathname
  ).active && (O = null), O)
    if (O.some((_) => _.route.lazy))
      P = !1, K = !P;
    else if (!O.some((_) => Yh(_.route)))
      P = !0, K = !P;
    else {
      let _ = t.hydrationData ? t.hydrationData.loaderData : null, V = t.hydrationData ? t.hydrationData.errors : null, Y = O;
      if (V) {
        let pe = O.findIndex(
          (ye) => V[ye.route.id] !== void 0
        );
        Y = Y.slice(0, pe + 1);
      }
      K = !1, P = !0, Y.forEach((pe) => {
        let ye = m1(pe.route, _, V);
        K = K || ye.renderFallback, P = P && !ye.shouldLoad;
      });
    }
  else {
    P = !1, K = !P, O = [];
    let _ = Ue(
      null,
      m,
      t.history.location.pathname
    );
    _.active && _.matches && (R = !0, O = _.matches);
  }
  let J, D = {
    historyAction: t.history.action,
    location: t.history.location,
    matches: O,
    initialized: P,
    renderFallback: K,
    navigation: wf,
    // Don't restore on initial updateState() if we were SSR'd
    restoreScrollPosition: t.hydrationData != null ? !1 : null,
    preventScrollReset: !1,
    revalidation: "idle",
    loaderData: t.hydrationData && t.hydrationData.loaderData || {},
    actionData: t.hydrationData && t.hydrationData.actionData || null,
    errors: t.hydrationData && t.hydrationData.errors || C,
    fetchers: /* @__PURE__ */ new Map(),
    blockers: /* @__PURE__ */ new Map()
  }, B = "POP", z = null, G = !1, ee, Q = !1, Z = /* @__PURE__ */ new Map(), ne = null, A = !1, $ = !1, U = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map(), fe = 0, k = -1, ae = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map(), re = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Map(), ve, _e = null;
  function st() {
    if (w = t.history.listen(
      ({ action: _, location: V, delta: Y }) => {
        if (ve) {
          ve(), ve = void 0;
          return;
        }
        Kt(
          ue.size === 0 || Y != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL."
        );
        let pe = an({
          currentLocation: D.location,
          nextLocation: V,
          historyAction: _
        });
        if (pe && Y != null) {
          let ye = new Promise((Re) => {
            ve = Re;
          });
          t.history.go(Y * -1), It(pe, {
            state: "blocked",
            location: V,
            proceed() {
              It(pe, {
                state: "proceeding",
                proceed: void 0,
                reset: void 0,
                location: V
              }), ye.then(() => t.history.go(Y));
            },
            reset() {
              let Re = new Map(D.blockers);
              Re.set(pe, tl), $e({ blockers: Re });
            }
          }), z?.resolve(), z = null;
          return;
        }
        return je(_, V);
      }
    ), s) {
      bC(a, Z);
      let _ = () => xC(a, Z);
      a.addEventListener("pagehide", _), ne = () => a.removeEventListener("pagehide", _);
    }
    return D.initialized || je("POP", D.location, {
      initialHydration: !0
    }), J;
  }
  function Ce() {
    w && w(), ne && ne(), S.clear(), ee && ee.abort(), D.fetchers.forEach((_, V) => gn(V)), D.blockers.forEach((_, V) => vn(V));
  }
  function Ze(_) {
    return S.add(_), () => S.delete(_);
  }
  function $e(_, V = {}) {
    _.matches && (_.matches = _.matches.map((ye) => {
      let Re = f[ye.route.id], be = ye.route;
      return be.element !== Re.element || be.errorElement !== Re.errorElement || be.hydrateFallbackElement !== Re.hydrateFallbackElement ? {
        ...ye,
        route: Re
      } : ye;
    })), D = {
      ...D,
      ..._
    };
    let Y = [], pe = [];
    D.fetchers.forEach((ye, Re) => {
      ye.state === "idle" && (re.has(Re) ? Y.push(Re) : pe.push(Re));
    }), re.forEach((ye) => {
      !D.fetchers.has(ye) && !te.has(ye) && Y.push(ye);
    }), [...S].forEach(
      (ye) => ye(D, {
        deletedFetchers: Y,
        newErrors: _.errors ?? null,
        viewTransitionOpts: V.viewTransitionOpts,
        flushSync: V.flushSync === !0
      })
    ), Y.forEach((ye) => gn(ye)), pe.forEach((ye) => D.fetchers.delete(ye));
  }
  function Pe(_, V, { flushSync: Y } = {}) {
    let pe = D.actionData != null && D.navigation.formMethod != null && Sn(D.navigation.formMethod) && D.navigation.state === "loading" && _.state?._isRedirect !== !0, ye;
    V.actionData ? Object.keys(V.actionData).length > 0 ? ye = V.actionData : ye = null : pe ? ye = D.actionData : ye = null;
    let Re = V.loaderData ? Gy(
      D.loaderData,
      V.loaderData,
      V.matches || [],
      V.errors
    ) : D.loaderData, be = D.blockers;
    be.size > 0 && (be = new Map(be), be.forEach((Ie, ze) => be.set(ze, tl)));
    let we = A ? !1 : ge(_, V.matches || D.matches), Ae = G === !0 || D.navigation.formMethod != null && Sn(D.navigation.formMethod) && _.state?._isRedirect !== !0;
    y && (m = y, y = void 0), A || B === "POP" || (B === "PUSH" ? t.history.push(_, _.state) : B === "REPLACE" && t.history.replace(_, _.state));
    let Te;
    if (B === "POP") {
      let Ie = Z.get(D.location.pathname);
      Ie && Ie.has(_.pathname) ? Te = {
        currentLocation: D.location,
        nextLocation: _
      } : Z.has(_.pathname) && (Te = {
        currentLocation: _,
        nextLocation: D.location
      });
    } else if (Q) {
      let Ie = Z.get(D.location.pathname);
      Ie ? Ie.add(_.pathname) : (Ie = /* @__PURE__ */ new Set([_.pathname]), Z.set(D.location.pathname, Ie)), Te = {
        currentLocation: D.location,
        nextLocation: _
      };
    }
    $e(
      {
        ...V,
        // matches, errors, fetchers go through as-is
        actionData: ye,
        loaderData: Re,
        historyAction: B,
        location: _,
        initialized: !0,
        renderFallback: !1,
        navigation: wf,
        revalidation: "idle",
        restoreScrollPosition: we,
        preventScrollReset: Ae,
        blockers: be
      },
      {
        viewTransitionOpts: Te,
        flushSync: Y === !0
      }
    ), B = "POP", G = !1, Q = !1, A = !1, $ = !1, z?.resolve(), z = null, _e?.resolve(), _e = null;
  }
  async function sn(_, V) {
    if (z?.resolve(), z = null, typeof _ == "number") {
      z || (z = Qy());
      let Tt = z.promise;
      return t.history.go(_), Tt;
    }
    let Y = ch(
      D.location,
      D.matches,
      p,
      _,
      V?.fromRouteId,
      V?.relative
    ), { path: pe, submission: ye, error: Re } = Ly(
      !1,
      Y,
      V
    ), be;
    V?.unstable_mask && (be = {
      pathname: "",
      search: "",
      hash: "",
      ...typeof V.unstable_mask == "string" ? ha(V.unstable_mask) : {
        ...D.location.unstable_mask,
        ...V.unstable_mask
      }
    });
    let we = D.location, Ae = oh(
      we,
      pe,
      V && V.state,
      void 0,
      be
    );
    Ae = {
      ...Ae,
      ...t.history.encodeLocation(Ae)
    };
    let Te = V && V.replace != null ? V.replace : void 0, Ie = "PUSH";
    Te === !0 ? Ie = "REPLACE" : Te === !1 || ye != null && Sn(ye.formMethod) && ye.formAction === D.location.pathname + D.location.search && (Ie = "REPLACE");
    let ze = V && "preventScrollReset" in V ? V.preventScrollReset === !0 : void 0, ft = (V && V.flushSync) === !0, We = an({
      currentLocation: we,
      nextLocation: Ae,
      historyAction: Ie
    });
    if (We) {
      It(We, {
        state: "blocked",
        location: Ae,
        proceed() {
          It(We, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: Ae
          }), sn(_, V);
        },
        reset() {
          let Tt = new Map(D.blockers);
          Tt.set(We, tl), $e({ blockers: Tt });
        }
      });
      return;
    }
    await je(Ie, Ae, {
      submission: ye,
      // Send through the formData serialization error if we have one so we can
      // render at the right error boundary after we match routes
      pendingError: Re,
      preventScrollReset: ze,
      replace: V && V.replace,
      enableViewTransition: V && V.viewTransition,
      flushSync: ft,
      callSiteDefaultShouldRevalidate: V && V.unstable_defaultShouldRevalidate
    });
  }
  function Ot() {
    _e || (_e = Qy()), Je(), $e({ revalidation: "loading" });
    let _ = _e.promise;
    return D.navigation.state === "submitting" ? _ : D.navigation.state === "idle" ? (je(D.historyAction, D.location, {
      startUninterruptedRevalidation: !0
    }), _) : (je(
      B || D.historyAction,
      D.navigation.location,
      {
        overrideNavigation: D.navigation,
        // Proxy through any rending view transition
        enableViewTransition: Q === !0
      }
    ), _);
  }
  async function je(_, V, Y) {
    ee && ee.abort(), ee = null, B = _, A = (Y && Y.startUninterruptedRevalidation) === !0, W(D.location, D.matches), G = (Y && Y.preventScrollReset) === !0, Q = (Y && Y.enableViewTransition) === !0;
    let pe = y || m, ye = Y && Y.overrideNavigation, Re = Y?.initialHydration && D.matches && D.matches.length > 0 && !R ? (
      // `matchRoutes()` has already been called if we're in here via `router.initialize()`
      D.matches
    ) : jr(pe, V, p), be = (Y && Y.flushSync) === !0;
    if (Re && D.initialized && !$ && cC(D.location, V) && !(Y && Y.submission && Sn(Y.submission.formMethod))) {
      Pe(V, { matches: Re }, { flushSync: be });
      return;
    }
    let we = Ue(Re, pe, V.pathname);
    if (we.active && we.matches && (Re = we.matches), !Re) {
      let { error: wt, notFoundMatches: Lt, route: nt } = Ft(
        V.pathname
      );
      Pe(
        V,
        {
          matches: Lt,
          loaderData: {},
          errors: {
            [nt.id]: wt
          }
        },
        { flushSync: be }
      );
      return;
    }
    ee = new AbortController();
    let Ae = Ys(
      t.history,
      V,
      ee.signal,
      Y && Y.submission
    ), Te = t.getContext ? await t.getContext() : new My(), Ie;
    if (Y && Y.pendingError)
      Ie = [
        Er(Re).route.id,
        { type: "error", error: Y.pendingError }
      ];
    else if (Y && Y.submission && Sn(Y.submission.formMethod)) {
      let wt = await Ge(
        Ae,
        V,
        Y.submission,
        Re,
        Te,
        we.active,
        Y && Y.initialHydration === !0,
        { replace: Y.replace, flushSync: be }
      );
      if (wt.shortCircuited)
        return;
      if (wt.pendingActionResult) {
        let [Lt, nt] = wt.pendingActionResult;
        if (Vn(nt) && yl(nt.error) && nt.error.status === 404) {
          ee = null, Pe(V, {
            matches: wt.matches,
            loaderData: {},
            errors: {
              [Lt]: nt.error
            }
          });
          return;
        }
      }
      Re = wt.matches || Re, Ie = wt.pendingActionResult, ye = jf(V, Y.submission), be = !1, we.active = !1, Ae = Ys(
        t.history,
        Ae.url,
        Ae.signal
      );
    }
    let {
      shortCircuited: ze,
      matches: ft,
      loaderData: We,
      errors: Tt
    } = await it(
      Ae,
      V,
      Re,
      Te,
      we.active,
      ye,
      Y && Y.submission,
      Y && Y.fetcherSubmission,
      Y && Y.replace,
      Y && Y.initialHydration === !0,
      be,
      Ie,
      Y && Y.callSiteDefaultShouldRevalidate
    );
    ze || (ee = null, Pe(V, {
      matches: ft || Re,
      ...Yy(Ie),
      loaderData: We,
      errors: Tt
    }));
  }
  async function Ge(_, V, Y, pe, ye, Re, be, we = {}) {
    Je();
    let Ae = vC(V, Y);
    if ($e({ navigation: Ae }, { flushSync: we.flushSync === !0 }), Re) {
      let ze = await Me(
        pe,
        V.pathname,
        _.signal
      );
      if (ze.type === "aborted")
        return { shortCircuited: !0 };
      if (ze.type === "error") {
        if (ze.partialMatches.length === 0) {
          let { matches: We, route: Tt } = Yo(m);
          return {
            matches: We,
            pendingActionResult: [
              Tt.id,
              {
                type: "error",
                error: ze.error
              }
            ]
          };
        }
        let ft = Er(ze.partialMatches).route.id;
        return {
          matches: ze.partialMatches,
          pendingActionResult: [
            ft,
            {
              type: "error",
              error: ze.error
            }
          ]
        };
      } else if (ze.matches)
        pe = ze.matches;
      else {
        let { notFoundMatches: ft, error: We, route: Tt } = Ft(
          V.pathname
        );
        return {
          matches: ft,
          pendingActionResult: [
            Tt.id,
            {
              type: "error",
              error: We
            }
          ]
        };
      }
    }
    let Te, Ie = xc(pe, V);
    if (!Ie.route.action && !Ie.route.lazy)
      Te = {
        type: "error",
        error: Wn(405, {
          method: _.method,
          pathname: V.pathname,
          routeId: Ie.route.id
        })
      };
    else {
      let ze = Ws(
        u,
        f,
        _,
        V,
        pe,
        Ie,
        be ? [] : i,
        ye
      ), ft = await De(
        _,
        V,
        ze,
        ye,
        null
      );
      if (Te = ft[Ie.route.id], !Te) {
        for (let We of pe)
          if (ft[We.route.id]) {
            Te = ft[We.route.id];
            break;
          }
      }
      if (_.signal.aborted)
        return { shortCircuited: !0 };
    }
    if (Jr(Te)) {
      let ze;
      return we && we.replace != null ? ze = we.replace : ze = Hy(
        Te.response.headers.get("Location"),
        new URL(_.url),
        p,
        t.history
      ) === D.location.pathname + D.location.search, await Ee(_, Te, !0, {
        submission: Y,
        replace: ze
      }), { shortCircuited: !0 };
    }
    if (Vn(Te)) {
      let ze = Er(pe, Ie.route.id);
      return (we && we.replace) !== !0 && (B = "PUSH"), {
        matches: pe,
        pendingActionResult: [
          ze.route.id,
          Te,
          Ie.route.id
        ]
      };
    }
    return {
      matches: pe,
      pendingActionResult: [Ie.route.id, Te]
    };
  }
  async function it(_, V, Y, pe, ye, Re, be, we, Ae, Te, Ie, ze, ft) {
    let We = Re || jf(V, be), Tt = be || we || Xy(We), wt = !A && !Te;
    if (ye) {
      if (wt) {
        let Pt = Ct(ze);
        $e(
          {
            navigation: We,
            ...Pt !== void 0 ? { actionData: Pt } : {}
          },
          {
            flushSync: Ie
          }
        );
      }
      let et = await Me(
        Y,
        V.pathname,
        _.signal
      );
      if (et.type === "aborted")
        return { shortCircuited: !0 };
      if (et.type === "error") {
        if (et.partialMatches.length === 0) {
          let { matches: yn, route: Qt } = Yo(m);
          return {
            matches: yn,
            loaderData: {},
            errors: {
              [Qt.id]: et.error
            }
          };
        }
        let Pt = Er(et.partialMatches).route.id;
        return {
          matches: et.partialMatches,
          loaderData: {},
          errors: {
            [Pt]: et.error
          }
        };
      } else if (et.matches)
        Y = et.matches;
      else {
        let { error: Pt, notFoundMatches: yn, route: Qt } = Ft(
          V.pathname
        );
        return {
          matches: yn,
          loaderData: {},
          errors: {
            [Qt.id]: Pt
          }
        };
      }
    }
    let Lt = y || m, { dsMatches: nt, revalidatingFetchers: Xt } = $y(
      _,
      pe,
      u,
      f,
      t.history,
      D,
      Y,
      Tt,
      V,
      Te ? [] : i,
      Te === !0,
      $,
      U,
      re,
      q,
      F,
      Lt,
      p,
      t.patchRoutesOnNavigation != null,
      ze,
      ft
    );
    if (k = ++fe, !t.dataStrategy && !nt.some((et) => et.shouldLoad) && !nt.some(
      (et) => et.route.middleware && et.route.middleware.length > 0
    ) && Xt.length === 0) {
      let et = ia();
      return Pe(
        V,
        {
          matches: Y,
          loaderData: {},
          // Commit pending error if we're short circuiting
          errors: ze && Vn(ze[1]) ? { [ze[0]]: ze[1].error } : null,
          ...Yy(ze),
          ...et ? { fetchers: new Map(D.fetchers) } : {}
        },
        { flushSync: Ie }
      ), { shortCircuited: !0 };
    }
    if (wt) {
      let et = {};
      if (!ye) {
        et.navigation = We;
        let Pt = Ct(ze);
        Pt !== void 0 && (et.actionData = Pt);
      }
      Xt.length > 0 && (et.fetchers = Mt(Xt)), $e(et, { flushSync: Ie });
    }
    Xt.forEach((et) => {
      At(et.key), et.controller && te.set(et.key, et.controller);
    });
    let Rt = () => Xt.forEach((et) => At(et.key));
    ee && ee.signal.addEventListener(
      "abort",
      Rt
    );
    let { loaderResults: Ga, fetcherResults: la } = await He(
      nt,
      Xt,
      _,
      V,
      pe
    );
    if (_.signal.aborted)
      return { shortCircuited: !0 };
    ee && ee.signal.removeEventListener(
      "abort",
      Rt
    ), Xt.forEach((et) => te.delete(et.key));
    let on = Ko(Ga);
    if (on)
      return await Ee(_, on.result, !0, {
        replace: Ae
      }), { shortCircuited: !0 };
    if (on = Ko(la), on)
      return F.add(on.key), await Ee(_, on.result, !0, {
        replace: Ae
      }), { shortCircuited: !0 };
    let { loaderData: ma, errors: kr } = Py(
      D,
      Y,
      Ga,
      ze,
      Xt,
      la
    );
    Te && D.errors && (kr = { ...D.errors, ...kr });
    let pa = ia(), Dr = Dn(k), ls = pa || Dr || Xt.length > 0;
    return {
      matches: Y,
      loaderData: ma,
      errors: kr,
      ...ls ? { fetchers: new Map(D.fetchers) } : {}
    };
  }
  function Ct(_) {
    if (_ && !Vn(_[1]))
      return {
        [_[0]]: _[1].data
      };
    if (D.actionData)
      return Object.keys(D.actionData).length === 0 ? null : D.actionData;
  }
  function Mt(_) {
    return _.forEach((V) => {
      let Y = D.fetchers.get(V.key), pe = nl(
        void 0,
        Y ? Y.data : void 0
      );
      D.fetchers.set(V.key, pe);
    }), new Map(D.fetchers);
  }
  async function Ye(_, V, Y, pe) {
    At(_);
    let ye = (pe && pe.flushSync) === !0, Re = y || m, be = ch(
      D.location,
      D.matches,
      p,
      Y,
      V,
      pe?.relative
    ), we = jr(Re, be, p), Ae = Ue(we, Re, be);
    if (Ae.active && Ae.matches && (we = Ae.matches), !we) {
      yt(
        _,
        V,
        Wn(404, { pathname: be }),
        { flushSync: ye }
      );
      return;
    }
    let { path: Te, submission: Ie, error: ze } = Ly(
      !0,
      be,
      pe
    );
    if (ze) {
      yt(_, V, ze, { flushSync: ye });
      return;
    }
    let ft = t.getContext ? await t.getContext() : new My(), We = (pe && pe.preventScrollReset) === !0;
    if (Ie && Sn(Ie.formMethod)) {
      await St(
        _,
        V,
        Te,
        we,
        ft,
        Ae.active,
        ye,
        We,
        Ie,
        pe && pe.unstable_defaultShouldRevalidate
      );
      return;
    }
    q.set(_, { routeId: V, path: Te }), await ht(
      _,
      V,
      Te,
      we,
      ft,
      Ae.active,
      ye,
      We,
      Ie
    );
  }
  async function St(_, V, Y, pe, ye, Re, be, we, Ae, Te) {
    Je(), q.delete(_);
    let Ie = D.fetchers.get(_);
    dt(_, yC(Ae, Ie), {
      flushSync: be
    });
    let ze = new AbortController(), ft = Ys(
      t.history,
      Y,
      ze.signal,
      Ae
    );
    if (Re) {
      let kt = await Me(
        pe,
        new URL(ft.url).pathname,
        ft.signal,
        _
      );
      if (kt.type === "aborted")
        return;
      if (kt.type === "error") {
        yt(_, V, kt.error, { flushSync: be });
        return;
      } else if (kt.matches)
        pe = kt.matches;
      else {
        yt(
          _,
          V,
          Wn(404, { pathname: Y }),
          { flushSync: be }
        );
        return;
      }
    }
    let We = xc(pe, Y);
    if (!We.route.action && !We.route.lazy) {
      let kt = Wn(405, {
        method: Ae.formMethod,
        pathname: Y,
        routeId: V
      });
      yt(_, V, kt, { flushSync: be });
      return;
    }
    te.set(_, ze);
    let Tt = fe, wt = Ws(
      u,
      f,
      ft,
      Y,
      pe,
      We,
      i,
      ye
    ), Lt = await De(
      ft,
      Y,
      wt,
      ye,
      _
    ), nt = Lt[We.route.id];
    if (!nt) {
      for (let kt of wt)
        if (Lt[kt.route.id]) {
          nt = Lt[kt.route.id];
          break;
        }
    }
    if (ft.signal.aborted) {
      te.get(_) === ze && te.delete(_);
      return;
    }
    if (re.has(_)) {
      if (Jr(nt) || Vn(nt)) {
        dt(_, Va(void 0));
        return;
      }
    } else {
      if (Jr(nt))
        if (te.delete(_), k > Tt) {
          dt(_, Va(void 0));
          return;
        } else
          return F.add(_), dt(_, nl(Ae)), Ee(ft, nt, !1, {
            fetcherSubmission: Ae,
            preventScrollReset: we
          });
      if (Vn(nt)) {
        yt(_, V, nt.error);
        return;
      }
    }
    let Xt = D.navigation.location || D.location, Rt = Ys(
      t.history,
      Xt,
      ze.signal
    ), Ga = y || m, la = D.navigation.state !== "idle" ? jr(Ga, D.navigation.location, p) : D.matches;
    tt(la, "Didn't find any matches after fetcher action");
    let on = ++fe;
    ae.set(_, on);
    let ma = nl(Ae, nt.data);
    D.fetchers.set(_, ma);
    let { dsMatches: kr, revalidatingFetchers: pa } = $y(
      Rt,
      ye,
      u,
      f,
      t.history,
      D,
      la,
      Ae,
      Xt,
      i,
      !1,
      $,
      U,
      re,
      q,
      F,
      Ga,
      p,
      t.patchRoutesOnNavigation != null,
      [We.route.id, nt],
      Te
    );
    pa.filter((kt) => kt.key !== _).forEach((kt) => {
      let os = kt.key, cs = D.fetchers.get(os), Ol = nl(
        void 0,
        cs ? cs.data : void 0
      );
      D.fetchers.set(os, Ol), At(os), kt.controller && te.set(os, kt.controller);
    }), $e({ fetchers: new Map(D.fetchers) });
    let Dr = () => pa.forEach((kt) => At(kt.key));
    ze.signal.addEventListener(
      "abort",
      Dr
    );
    let { loaderResults: ls, fetcherResults: et } = await He(
      kr,
      pa,
      Rt,
      Xt,
      ye
    );
    if (ze.signal.aborted)
      return;
    if (ze.signal.removeEventListener(
      "abort",
      Dr
    ), ae.delete(_), te.delete(_), pa.forEach((kt) => te.delete(kt.key)), D.fetchers.has(_)) {
      let kt = Va(nt.data);
      D.fetchers.set(_, kt);
    }
    let Pt = Ko(ls);
    if (Pt)
      return Ee(
        Rt,
        Pt.result,
        !1,
        { preventScrollReset: we }
      );
    if (Pt = Ko(et), Pt)
      return F.add(Pt.key), Ee(
        Rt,
        Pt.result,
        !1,
        { preventScrollReset: we }
      );
    let { loaderData: yn, errors: Qt } = Py(
      D,
      la,
      ls,
      void 0,
      pa,
      et
    );
    Dn(on), D.navigation.state === "loading" && on > k ? (tt(B, "Expected pending action"), ee && ee.abort(), Pe(D.navigation.location, {
      matches: la,
      loaderData: yn,
      errors: Qt,
      fetchers: new Map(D.fetchers)
    })) : ($e({
      errors: Qt,
      loaderData: Gy(
        D.loaderData,
        yn,
        la,
        Qt
      ),
      fetchers: new Map(D.fetchers)
    }), $ = !1);
  }
  async function ht(_, V, Y, pe, ye, Re, be, we, Ae) {
    let Te = D.fetchers.get(_);
    dt(
      _,
      nl(
        Ae,
        Te ? Te.data : void 0
      ),
      { flushSync: be }
    );
    let Ie = new AbortController(), ze = Ys(
      t.history,
      Y,
      Ie.signal
    );
    if (Re) {
      let nt = await Me(
        pe,
        new URL(ze.url).pathname,
        ze.signal,
        _
      );
      if (nt.type === "aborted")
        return;
      if (nt.type === "error") {
        yt(_, V, nt.error, { flushSync: be });
        return;
      } else if (nt.matches)
        pe = nt.matches;
      else {
        yt(
          _,
          V,
          Wn(404, { pathname: Y }),
          { flushSync: be }
        );
        return;
      }
    }
    let ft = xc(pe, Y);
    te.set(_, Ie);
    let We = fe, Tt = Ws(
      u,
      f,
      ze,
      Y,
      pe,
      ft,
      i,
      ye
    ), wt = await De(
      ze,
      Y,
      Tt,
      ye,
      _
    ), Lt = wt[ft.route.id];
    if (!Lt) {
      for (let nt of pe)
        if (wt[nt.route.id]) {
          Lt = wt[nt.route.id];
          break;
        }
    }
    if (te.get(_) === Ie && te.delete(_), !ze.signal.aborted) {
      if (re.has(_)) {
        dt(_, Va(void 0));
        return;
      }
      if (Jr(Lt))
        if (k > We) {
          dt(_, Va(void 0));
          return;
        } else {
          F.add(_), await Ee(ze, Lt, !1, {
            preventScrollReset: we
          });
          return;
        }
      if (Vn(Lt)) {
        yt(_, V, Lt.error);
        return;
      }
      dt(_, Va(Lt.data));
    }
  }
  async function Ee(_, V, Y, {
    submission: pe,
    fetcherSubmission: ye,
    preventScrollReset: Re,
    replace: be
  } = {}) {
    Y || (z?.resolve(), z = null), V.response.headers.has("X-Remix-Revalidate") && ($ = !0);
    let we = V.response.headers.get("Location");
    tt(we, "Expected a Location header on the redirect Response"), we = Hy(
      we,
      new URL(_.url),
      p,
      t.history
    );
    let Ae = oh(D.location, we, {
      _isRedirect: !0
    });
    if (s) {
      let Tt = !1;
      if (V.response.headers.has("X-Remix-Reload-Document"))
        Tt = !0;
      else if (Fh(we)) {
        const wt = hN(we, !0);
        Tt = // Hard reload if it's an absolute URL to a new origin
        wt.origin !== a.location.origin || // Hard reload if it's an absolute URL that does not match our basename
        aa(wt.pathname, p) == null;
      }
      if (Tt) {
        be ? a.location.replace(we) : a.location.assign(we);
        return;
      }
    }
    ee = null;
    let Te = be === !0 || V.response.headers.has("X-Remix-Replace") ? "REPLACE" : "PUSH", { formMethod: Ie, formAction: ze, formEncType: ft } = D.navigation;
    !pe && !ye && Ie && ze && ft && (pe = Xy(D.navigation));
    let We = pe || ye;
    if (YN.has(V.response.status) && We && Sn(We.formMethod))
      await je(Te, Ae, {
        submission: {
          ...We,
          formAction: we
        },
        // Preserve these flags across redirects
        preventScrollReset: Re || G,
        enableViewTransition: Y ? Q : void 0
      });
    else {
      let Tt = jf(
        Ae,
        pe
      );
      await je(Te, Ae, {
        overrideNavigation: Tt,
        // Send fetcher submissions through for shouldRevalidate
        fetcherSubmission: ye,
        // Preserve these flags across redirects
        preventScrollReset: Re || G,
        enableViewTransition: Y ? Q : void 0
      });
    }
  }
  async function De(_, V, Y, pe, ye) {
    let Re, be = {};
    try {
      Re = await aC(
        b,
        _,
        V,
        Y,
        ye,
        pe,
        !1
      );
    } catch (we) {
      return Y.filter((Ae) => Ae.shouldLoad).forEach((Ae) => {
        be[Ae.route.id] = {
          type: "error",
          error: we
        };
      }), be;
    }
    if (_.signal.aborted)
      return be;
    if (!Sn(_.method))
      for (let we of Y) {
        if (Re[we.route.id]?.type === "error")
          break;
        !Re.hasOwnProperty(we.route.id) && !D.loaderData.hasOwnProperty(we.route.id) && (!D.errors || !D.errors.hasOwnProperty(we.route.id)) && we.shouldCallHandler() && (Re[we.route.id] = {
          type: "error",
          result: new Error(
            `No result returned from dataStrategy for route ${we.route.id}`
          )
        });
      }
    for (let [we, Ae] of Object.entries(Re))
      if (hC(Ae)) {
        let Te = Ae.result;
        be[we] = {
          type: "redirect",
          response: lC(
            Te,
            _,
            we,
            Y,
            p
          )
        };
      } else
        be[we] = await iC(Ae);
    return be;
  }
  async function He(_, V, Y, pe, ye) {
    let Re = De(
      Y,
      pe,
      _,
      ye,
      null
    ), be = Promise.all(
      V.map(async (Te) => {
        if (Te.matches && Te.match && Te.request && Te.controller) {
          let ze = (await De(
            Te.request,
            Te.path,
            Te.matches,
            ye,
            Te.key
          ))[Te.match.route.id];
          return { [Te.key]: ze };
        } else
          return Promise.resolve({
            [Te.key]: {
              type: "error",
              error: Wn(404, {
                pathname: Te.path
              })
            }
          });
      })
    ), we = await Re, Ae = (await be).reduce(
      (Te, Ie) => Object.assign(Te, Ie),
      {}
    );
    return {
      loaderResults: we,
      fetcherResults: Ae
    };
  }
  function Je() {
    $ = !0, q.forEach((_, V) => {
      te.has(V) && U.add(V), At(V);
    });
  }
  function dt(_, V, Y = {}) {
    D.fetchers.set(_, V), $e(
      { fetchers: new Map(D.fetchers) },
      { flushSync: (Y && Y.flushSync) === !0 }
    );
  }
  function yt(_, V, Y, pe = {}) {
    let ye = Er(D.matches, V);
    gn(_), $e(
      {
        errors: {
          [ye.route.id]: Y
        },
        fetchers: new Map(D.fetchers)
      },
      { flushSync: (pe && pe.flushSync) === !0 }
    );
  }
  function ln(_) {
    return I.set(_, (I.get(_) || 0) + 1), re.has(_) && re.delete(_), D.fetchers.get(_) || KN;
  }
  function jn(_, V) {
    At(_, V?.reason), dt(_, Va(null));
  }
  function gn(_) {
    let V = D.fetchers.get(_);
    te.has(_) && !(V && V.state === "loading" && ae.has(_)) && At(_), q.delete(_), ae.delete(_), F.delete(_), re.delete(_), U.delete(_), D.fetchers.delete(_);
  }
  function Ht(_) {
    let V = (I.get(_) || 0) - 1;
    V <= 0 ? (I.delete(_), re.add(_)) : I.set(_, V), $e({ fetchers: new Map(D.fetchers) });
  }
  function At(_, V) {
    let Y = te.get(_);
    Y && (Y.abort(V), te.delete(_));
  }
  function Ut(_) {
    for (let V of _) {
      let Y = ln(V), pe = Va(Y.data);
      D.fetchers.set(V, pe);
    }
  }
  function ia() {
    let _ = [], V = !1;
    for (let Y of F) {
      let pe = D.fetchers.get(Y);
      tt(pe, `Expected fetcher: ${Y}`), pe.state === "loading" && (F.delete(Y), _.push(Y), V = !0);
    }
    return Ut(_), V;
  }
  function Dn(_) {
    let V = [];
    for (let [Y, pe] of ae)
      if (pe < _) {
        let ye = D.fetchers.get(Y);
        tt(ye, `Expected fetcher: ${Y}`), ye.state === "loading" && (At(Y), ae.delete(Y), V.push(Y));
      }
    return Ut(V), V.length > 0;
  }
  function un(_, V) {
    let Y = D.blockers.get(_) || tl;
    return ue.get(_) !== V && ue.set(_, V), Y;
  }
  function vn(_) {
    D.blockers.delete(_), ue.delete(_);
  }
  function It(_, V) {
    let Y = D.blockers.get(_) || tl;
    tt(
      Y.state === "unblocked" && V.state === "blocked" || Y.state === "blocked" && V.state === "blocked" || Y.state === "blocked" && V.state === "proceeding" || Y.state === "blocked" && V.state === "unblocked" || Y.state === "proceeding" && V.state === "unblocked",
      `Invalid blocker state transition: ${Y.state} -> ${V.state}`
    );
    let pe = new Map(D.blockers);
    pe.set(_, V), $e({ blockers: pe });
  }
  function an({
    currentLocation: _,
    nextLocation: V,
    historyAction: Y
  }) {
    if (ue.size === 0)
      return;
    ue.size > 1 && Kt(!1, "A router only supports one blocker at a time");
    let pe = Array.from(ue.entries()), [ye, Re] = pe[pe.length - 1], be = D.blockers.get(ye);
    if (!(be && be.state === "proceeding") && Re({ currentLocation: _, nextLocation: V, historyAction: Y }))
      return ye;
  }
  function Ft(_) {
    let V = Wn(404, { pathname: _ }), Y = y || m, { matches: pe, route: ye } = Yo(Y);
    return { notFoundMatches: pe, route: ye, error: V };
  }
  function Ve(_, V, Y) {
    if (j = _, M = V, E = Y || null, !T && D.navigation === wf) {
      T = !0;
      let pe = ge(D.location, D.matches);
      pe != null && $e({ restoreScrollPosition: pe });
    }
    return () => {
      j = null, M = null, E = null;
    };
  }
  function ct(_, V) {
    return E && E(
      _,
      V.map((pe) => bN(pe, D.loaderData))
    ) || _.key;
  }
  function W(_, V) {
    if (j && M) {
      let Y = ct(_, V);
      j[Y] = M();
    }
  }
  function ge(_, V) {
    if (j) {
      let Y = ct(_, V), pe = j[Y];
      if (typeof pe == "number")
        return pe;
    }
    return null;
  }
  function Ue(_, V, Y) {
    if (t.patchRoutesOnNavigation)
      if (_) {
        if (Object.keys(_[0].params).length > 0)
          return { active: !0, matches: dl(
            V,
            Y,
            p,
            !0
          ) };
      } else
        return { active: !0, matches: dl(
          V,
          Y,
          p,
          !0
        ) || [] };
    return { active: !1, matches: null };
  }
  async function Me(_, V, Y, pe) {
    if (!t.patchRoutesOnNavigation)
      return { type: "success", matches: _ };
    let ye = _;
    for (; ; ) {
      let Re = y == null, be = y || m, we = f;
      try {
        await t.patchRoutesOnNavigation({
          signal: Y,
          path: V,
          matches: ye,
          fetcherKey: pe,
          patch: (Ie, ze) => {
            Y.aborted || Uy(
              Ie,
              ze,
              be,
              we,
              u,
              !1
            );
          }
        });
      } catch (Ie) {
        return { type: "error", error: Ie, partialMatches: ye };
      } finally {
        Re && !Y.aborted && (m = [...m]);
      }
      if (Y.aborted)
        return { type: "aborted" };
      let Ae = jr(be, V, p), Te = null;
      if (Ae) {
        if (Object.keys(Ae[0].params).length === 0)
          return { type: "success", matches: Ae };
        if (Te = dl(
          be,
          V,
          p,
          !0
        ), !(Te && ye.length < Te.length && oe(
          ye,
          Te.slice(0, ye.length)
        )))
          return { type: "success", matches: Ae };
      }
      if (Te || (Te = dl(
        be,
        V,
        p,
        !0
      )), !Te || oe(ye, Te))
        return { type: "success", matches: null };
      ye = Te;
    }
  }
  function oe(_, V) {
    return _.length === V.length && _.every((Y, pe) => Y.route.id === V[pe].route.id);
  }
  function Ne(_) {
    f = {}, y = vl(
      _,
      u,
      void 0,
      f
    );
  }
  function xe(_, V, Y = !1) {
    let pe = y == null;
    Uy(
      _,
      V,
      y || m,
      f,
      u,
      Y
    ), pe && (m = [...m], $e({}));
  }
  return J = {
    get basename() {
      return p;
    },
    get future() {
      return v;
    },
    get state() {
      return D;
    },
    get routes() {
      return m;
    },
    get window() {
      return a;
    },
    initialize: st,
    subscribe: Ze,
    enableScrollRestoration: Ve,
    navigate: sn,
    fetch: Ye,
    revalidate: Ot,
    // Passthrough to history-aware createHref used by useHref so we get proper
    // hash-aware URLs in DOM paths
    createHref: (_) => t.history.createHref(_),
    encodeLocation: (_) => t.history.encodeLocation(_),
    getFetcher: ln,
    resetFetcher: jn,
    deleteFetcher: Ht,
    dispose: Ce,
    getBlocker: un,
    deleteBlocker: vn,
    patchRoutes: xe,
    _internalFetchControllers: te,
    // TODO: Remove setRoutes, it's temporary to avoid dealing with
    // updating the tree while validating the update algorithm.
    _internalSetRoutes: Ne,
    _internalSetStateDoNotUseOrYouWillBreakYourApp(_) {
      $e(_);
    }
  }, t.unstable_instrumentations && (J = IN(
    J,
    t.unstable_instrumentations.map((_) => _.router).filter(Boolean)
  )), J;
}
function ZN(t) {
  return t != null && ("formData" in t && t.formData != null || "body" in t && t.body !== void 0);
}
function ch(t, a, s, i, o, u) {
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
  let y = Gc(
    i || ".",
    Ph(f),
    aa(t.pathname, s) || t.pathname,
    u === "path"
  );
  if (i == null && (y.search = t.search, y.hash = t.hash), (i == null || i === "" || i === ".") && m) {
    let p = Xh(y.search);
    if (m.route.index && !p)
      y.search = y.search ? y.search.replace(/^\?/, "?index&") : "?index";
    else if (!m.route.index && p) {
      let b = new URLSearchParams(y.search), v = b.getAll("index");
      b.delete("index"), v.filter((S) => S).forEach((S) => b.append("index", S));
      let w = b.toString();
      y.search = w ? `?${w}` : "";
    }
  }
  return s !== "/" && (y.pathname = kN({ basename: s, pathname: y.pathname })), wa(y);
}
function Ly(t, a, s) {
  if (!s || !ZN(s))
    return { path: a };
  if (s.formMethod && !gC(s.formMethod))
    return {
      path: a,
      error: Wn(405, { method: s.formMethod })
    };
  let i = () => ({
    path: a,
    error: Wn(400, { type: "invalid-body" })
  }), u = (s.formMethod || "get").toUpperCase(), f = S1(a);
  if (s.body !== void 0) {
    if (s.formEncType === "text/plain") {
      if (!Sn(u))
        return i();
      let v = typeof s.body == "string" ? s.body : s.body instanceof FormData || s.body instanceof URLSearchParams ? (
        // https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#plain-text-form-data
        Array.from(s.body.entries()).reduce(
          (w, [S, j]) => `${w}${S}=${j}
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
      if (!Sn(u))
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
  tt(
    typeof FormData == "function",
    "FormData is not available in this environment"
  );
  let m, y;
  if (s.formData)
    m = dh(s.formData), y = s.formData;
  else if (s.body instanceof FormData)
    m = dh(s.body), y = s.body;
  else if (s.body instanceof URLSearchParams)
    m = s.body, y = Fy(m);
  else if (s.body == null)
    m = new URLSearchParams(), y = new FormData();
  else
    try {
      m = new URLSearchParams(s.body), y = Fy(m);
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
  if (Sn(p.formMethod))
    return { path: a, submission: p };
  let b = ha(a);
  return t && b.search && Xh(b.search) && m.append("index", ""), b.search = `?${m}`, { path: wa(b), submission: p };
}
function $y(t, a, s, i, o, u, f, m, y, p, b, v, w, S, j, E, M, T, O, R, C) {
  let P = R ? Vn(R[1]) ? R[1].error : R[1].data : void 0, K = o.createURL(u.location), J = o.createURL(y), D;
  if (b && u.errors) {
    let ne = Object.keys(u.errors)[0];
    D = f.findIndex((A) => A.route.id === ne);
  } else if (R && Vn(R[1])) {
    let ne = R[0];
    D = f.findIndex((A) => A.route.id === ne) - 1;
  }
  let B = R ? R[1].statusCode : void 0, z = B && B >= 400, G = {
    currentUrl: K,
    currentParams: u.matches[0]?.params || {},
    nextUrl: J,
    nextParams: f[0].params,
    ...m,
    actionResult: P,
    actionStatus: B
  }, ee = Nl(f), Q = f.map((ne, A) => {
    let { route: $ } = ne, U = null;
    if (D != null && A > D)
      U = !1;
    else if ($.lazy)
      U = !0;
    else if (!Yh($))
      U = !1;
    else if (b) {
      let { shouldLoad: ae } = m1(
        $,
        u.loaderData,
        u.errors
      );
      U = ae;
    } else JN(u.loaderData, u.matches[A], ne) && (U = !0);
    if (U !== null)
      return uh(
        s,
        i,
        t,
        y,
        ee,
        ne,
        p,
        a,
        U
      );
    let te = !1;
    typeof C == "boolean" ? te = C : z ? te = !1 : (v || K.pathname + K.search === J.pathname + J.search || K.search !== J.search || WN(u.matches[A], ne)) && (te = !0);
    let fe = {
      ...G,
      defaultShouldRevalidate: te
    }, k = ml(ne, fe);
    return uh(
      s,
      i,
      t,
      y,
      ee,
      ne,
      p,
      a,
      k,
      fe,
      C
    );
  }), Z = [];
  return j.forEach((ne, A) => {
    if (b || !f.some((q) => q.route.id === ne.routeId) || S.has(A))
      return;
    let $ = u.fetchers.get(A), U = $ && $.state !== "idle" && $.data === void 0, te = jr(M, ne.path, T);
    if (!te) {
      if (O && U)
        return;
      Z.push({
        key: A,
        routeId: ne.routeId,
        path: ne.path,
        matches: null,
        match: null,
        request: null,
        controller: null
      });
      return;
    }
    if (E.has(A))
      return;
    let fe = xc(te, ne.path), k = new AbortController(), ae = Ys(
      o,
      ne.path,
      k.signal
    ), F = null;
    if (w.has(A))
      w.delete(A), F = Ws(
        s,
        i,
        ae,
        ne.path,
        te,
        fe,
        p,
        a
      );
    else if (U)
      v && (F = Ws(
        s,
        i,
        ae,
        ne.path,
        te,
        fe,
        p,
        a
      ));
    else {
      let q;
      typeof C == "boolean" ? q = C : z ? q = !1 : q = v;
      let I = {
        ...G,
        defaultShouldRevalidate: q
      };
      ml(fe, I) && (F = Ws(
        s,
        i,
        ae,
        ne.path,
        te,
        fe,
        p,
        a,
        I
      ));
    }
    F && Z.push({
      key: A,
      routeId: ne.routeId,
      path: ne.path,
      matches: F,
      match: fe,
      request: ae,
      controller: k
    });
  }), { dsMatches: Q, revalidatingFetchers: Z };
}
function Yh(t) {
  return t.loader != null || t.middleware != null && t.middleware.length > 0;
}
function m1(t, a, s) {
  if (t.lazy)
    return { shouldLoad: !0, renderFallback: !0 };
  if (!Yh(t))
    return { shouldLoad: !1, renderFallback: !1 };
  let i = a != null && t.id in a, o = s != null && s[t.id] !== void 0;
  if (!i && o)
    return { shouldLoad: !1, renderFallback: !1 };
  if (typeof t.loader == "function" && t.loader.hydrate === !0)
    return { shouldLoad: !0, renderFallback: !i };
  let u = !i && !o;
  return { shouldLoad: u, renderFallback: u };
}
function JN(t, a, s) {
  let i = (
    // [a] -> [a, b]
    !a || // [a, b] -> [a, c]
    s.route.id !== a.route.id
  ), o = !t.hasOwnProperty(s.route.id);
  return i || o;
}
function WN(t, a) {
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
function Uy(t, a, s, i, o, u) {
  let f;
  if (t) {
    let p = i[t];
    tt(
      p,
      `No route found to patch children into: routeId = ${t}`
    ), p.children || (p.children = []), f = p.children;
  } else
    f = s;
  let m = [], y = [];
  if (a.forEach((p) => {
    let b = f.find(
      (v) => p1(p, v)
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
      let { existingRoute: b, newRoute: v } = y[p], w = b, [S] = vl(
        [v],
        o,
        [],
        // Doesn't matter for mutated routes since they already have an id
        {},
        // Don't touch the manifest here since we're updating in place
        !0
      );
      Object.assign(w, {
        element: S.element ? S.element : w.element,
        errorElement: S.errorElement ? S.errorElement : w.errorElement,
        hydrateFallbackElement: S.hydrateFallbackElement ? S.hydrateFallbackElement : w.hydrateFallbackElement
      });
    }
}
function p1(t, a) {
  return "id" in t && "id" in a && t.id === a.id ? !0 : t.index === a.index && t.path === a.path && t.caseSensitive === a.caseSensitive ? (!t.children || t.children.length === 0) && (!a.children || a.children.length === 0) ? !0 : t.children?.every(
    (s, i) => a.children?.some((o) => p1(s, o))
  ) ?? !1 : !1;
}
var Iy = /* @__PURE__ */ new WeakMap(), g1 = ({
  key: t,
  route: a,
  manifest: s,
  mapRouteProperties: i
}) => {
  let o = s[a.id];
  if (tt(o, "No route found in manifest"), !o.lazy || typeof o.lazy != "object")
    return;
  let u = o.lazy[t];
  if (!u)
    return;
  let f = Iy.get(o);
  f || (f = {}, Iy.set(o, f));
  let m = f[t];
  if (m)
    return m;
  let y = (async () => {
    let p = pN(t), v = o[t] !== void 0 && t !== "hasErrorBoundary";
    if (p)
      Kt(
        !p,
        "Route property " + t + " is not a supported lazy route property. This property will be ignored."
      ), f[t] = Promise.resolve();
    else if (v)
      Kt(
        !1,
        `Route "${o.id}" has a static property "${t}" defined. The lazy property will be ignored.`
      );
    else {
      let w = await u();
      w != null && (Object.assign(o, { [t]: w }), Object.assign(o, i(o)));
    }
    typeof o.lazy == "object" && (o.lazy[t] = void 0, Object.values(o.lazy).every((w) => w === void 0) && (o.lazy = void 0));
  })();
  return f[t] = y, y;
}, By = /* @__PURE__ */ new WeakMap();
function eC(t, a, s, i, o) {
  let u = s[t.id];
  if (tt(u, "No route found in manifest"), !t.lazy)
    return {
      lazyRoutePromise: void 0,
      lazyHandlerPromise: void 0
    };
  if (typeof t.lazy == "function") {
    let b = By.get(u);
    if (b)
      return {
        lazyRoutePromise: b,
        lazyHandlerPromise: b
      };
    let v = (async () => {
      tt(
        typeof t.lazy == "function",
        "No lazy route function found"
      );
      let w = await t.lazy(), S = {};
      for (let j in w) {
        let E = w[j];
        if (E === void 0)
          continue;
        let M = vN(j), O = u[j] !== void 0 && // This property isn't static since it should always be updated based
        // on the route updates
        j !== "hasErrorBoundary";
        M ? Kt(
          !M,
          "Route property " + j + " is not a supported property to be returned from a lazy route function. This property will be ignored."
        ) : O ? Kt(
          !O,
          `Route "${u.id}" has a static property "${j}" defined but its lazy function is also returning a value for this property. The lazy route property "${j}" will be ignored.`
        ) : S[j] = E;
      }
      Object.assign(u, S), Object.assign(u, {
        // To keep things framework agnostic, we use the provided `mapRouteProperties`
        // function to set the framework-aware properties (`element`/`hasErrorBoundary`)
        // since the logic will differ between frameworks.
        ...i(u),
        lazy: void 0
      });
    })();
    return By.set(u, v), v.catch(() => {
    }), {
      lazyRoutePromise: v,
      lazyHandlerPromise: v
    };
  }
  let f = Object.keys(t.lazy), m = [], y;
  for (let b of f) {
    if (o && o.includes(b))
      continue;
    let v = g1({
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
async function Vy(t) {
  let a = t.matches.filter((o) => o.shouldLoad), s = {};
  return (await Promise.all(a.map((o) => o.resolve()))).forEach((o, u) => {
    s[a[u].route.id] = o;
  }), s;
}
async function tC(t) {
  return t.matches.some((a) => a.route.middleware) ? v1(t, () => Vy(t)) : Vy(t);
}
function v1(t, a) {
  return nC(
    t,
    a,
    (i) => {
      if (pC(i))
        throw i;
      return i;
    },
    dC,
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
      ), y = Er(
        f,
        f[m].route.id
      ).route.id;
      return Promise.resolve({
        [y]: { type: "error", result: i }
      });
    }
  }
}
async function nC(t, a, s, i, o) {
  let { matches: u, ...f } = t, m = u.flatMap(
    (p) => p.route.middleware ? p.route.middleware.map((b) => [p.route.id, b]) : []
  );
  return await y1(
    f,
    m,
    a,
    s,
    i,
    o
  );
}
async function y1(t, a, s, i, o, u, f = 0) {
  let { request: m } = t;
  if (m.signal.aborted)
    throw m.signal.reason ?? new Error(`Request aborted: ${m.method} ${m.url}`);
  let y = a[f];
  if (!y)
    return await s();
  let [p, b] = y, v, w = async () => {
    if (v)
      throw new Error("You may only call `next()` once per middleware");
    try {
      return v = { value: await y1(
        t,
        a,
        s,
        i,
        o,
        u,
        f + 1
      ) }, v.value;
    } catch (S) {
      return v = { value: await u(S, p, v) }, v.value;
    }
  };
  try {
    let S = await b(t, w), j = S != null ? i(S) : void 0;
    return o(j) ? j : v ? j ?? v.value : (v = { value: await w() }, v.value);
  } catch (S) {
    return await u(S, p, v);
  }
}
function b1(t, a, s, i, o) {
  let u = g1({
    key: "middleware",
    route: i.route,
    manifest: a,
    mapRouteProperties: t
  }), f = eC(
    i.route,
    Sn(s.method) ? "action" : "loader",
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
function uh(t, a, s, i, o, u, f, m, y, p = null, b) {
  let v = !1, w = b1(
    t,
    a,
    s,
    u,
    f
  );
  return {
    ...u,
    _lazyPromises: w,
    shouldLoad: y,
    shouldRevalidateArgs: p,
    shouldCallHandler(S) {
      return v = !0, p ? typeof b == "boolean" ? ml(u, {
        ...p,
        defaultShouldRevalidate: b
      }) : typeof S == "boolean" ? ml(u, {
        ...p,
        defaultShouldRevalidate: S
      }) : ml(u, p) : y;
    },
    resolve(S) {
      let { lazy: j, loader: E, middleware: M } = u.route, T = v || y || S && !Sn(s.method) && (j || E), O = M && M.length > 0 && !E && !j;
      return T && (Sn(s.method) || !O) ? rC({
        request: s,
        path: i,
        unstable_pattern: o,
        match: u,
        lazyHandlerPromise: w?.handler,
        lazyRoutePromise: w?.route,
        handlerOverride: S,
        scopedContext: m
      }) : Promise.resolve({ type: "data", result: void 0 });
    }
  };
}
function Ws(t, a, s, i, o, u, f, m, y = null) {
  return o.map((p) => p.route.id !== u.route.id ? {
    ...p,
    shouldLoad: !1,
    shouldRevalidateArgs: y,
    shouldCallHandler: () => !1,
    _lazyPromises: b1(
      t,
      a,
      s,
      p,
      f
    ),
    resolve: () => Promise.resolve({ type: "data", result: void 0 })
  } : uh(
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
async function aC(t, a, s, i, o, u, f) {
  i.some((b) => b._lazyPromises?.middleware) && await Promise.all(i.map((b) => b._lazyPromises?.middleware));
  let m = {
    request: a,
    unstable_url: x1(a, s),
    unstable_pattern: Nl(i),
    params: i[0].params,
    context: u,
    matches: i
  }, p = await t({
    ...m,
    fetcherKey: o,
    runClientMiddleware: (b) => {
      let v = m;
      return v1(v, () => b({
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
async function rC({
  request: t,
  path: a,
  unstable_pattern: s,
  match: i,
  lazyHandlerPromise: o,
  lazyRoutePromise: u,
  handlerOverride: f,
  scopedContext: m
}) {
  let y, p, b = Sn(t.method), v = b ? "action" : "loader", w = (S) => {
    let j, E = new Promise((O, R) => j = R);
    p = () => j(), t.signal.addEventListener("abort", p);
    let M = (O) => typeof S != "function" ? Promise.reject(
      new Error(
        `You cannot call the handler for a route which defines a boolean "${v}" [routeId: ${i.route.id}]`
      )
    ) : S(
      {
        request: t,
        unstable_url: x1(t, a),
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
    return Promise.race([T, E]);
  };
  try {
    let S = b ? i.route.action : i.route.loader;
    if (o || u)
      if (S) {
        let j, [E] = await Promise.all([
          // If the handler throws, don't let it immediately bubble out,
          // since we need to let the lazy() execution finish so we know if this
          // route has a boundary that can handle the error
          w(S).catch((M) => {
            j = M;
          }),
          // Ensure all lazy route promises are resolved before continuing
          o,
          u
        ]);
        if (j !== void 0)
          throw j;
        y = E;
      } else {
        await o;
        let j = b ? i.route.action : i.route.loader;
        if (j)
          [y] = await Promise.all([w(j), u]);
        else if (v === "action") {
          let E = new URL(t.url), M = E.pathname + E.search;
          throw Wn(405, {
            method: t.method,
            pathname: M,
            routeId: i.route.id
          });
        } else
          return { type: "data", result: void 0 };
      }
    else if (S)
      y = await w(S);
    else {
      let j = new URL(t.url), E = j.pathname + j.search;
      throw Wn(404, {
        pathname: E
      });
    }
  } catch (S) {
    return { type: "error", result: S };
  } finally {
    p && t.signal.removeEventListener("abort", p);
  }
  return y;
}
async function sC(t) {
  let a = t.headers.get("Content-Type");
  return a && /\bapplication\/json\b/.test(a) ? t.body == null ? null : t.json() : t.text();
}
async function iC(t) {
  let { result: a, type: s } = t;
  if (Kh(a)) {
    let i;
    try {
      i = await sC(a);
    } catch (o) {
      return { type: "error", error: o };
    }
    return s === "error" ? {
      type: "error",
      error: new Yc(a.status, a.statusText, i),
      statusCode: a.status,
      headers: a.headers
    } : {
      type: "data",
      data: i,
      statusCode: a.status,
      headers: a.headers
    };
  }
  return s === "error" ? Ky(a) ? a.data instanceof Error ? {
    type: "error",
    error: a.data,
    statusCode: a.init?.status,
    headers: a.init?.headers ? new Headers(a.init.headers) : void 0
  } : {
    type: "error",
    error: uC(a),
    statusCode: yl(a) ? a.status : void 0,
    headers: a.init?.headers ? new Headers(a.init.headers) : void 0
  } : {
    type: "error",
    error: a,
    statusCode: yl(a) ? a.status : void 0
  } : Ky(a) ? {
    type: "data",
    data: a.data,
    statusCode: a.init?.status,
    headers: a.init?.headers ? new Headers(a.init.headers) : void 0
  } : { type: "data", data: a };
}
function lC(t, a, s, i, o) {
  let u = t.headers.get("Location");
  if (tt(
    u,
    "Redirects returned/thrown from loaders/actions must have a Location header"
  ), !Fh(u)) {
    let f = i.slice(
      0,
      i.findIndex((m) => m.route.id === s) + 1
    );
    u = ch(
      new URL(a.url),
      f,
      o,
      u
    ), t.headers.set("Location", u);
  }
  return t;
}
var qy = [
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
function Hy(t, a, s, i) {
  if (Fh(t)) {
    let o = t, u = o.startsWith("//") ? new URL(a.protocol + o) : new URL(o);
    if (qy.includes(u.protocol))
      throw new Error("Invalid redirect location");
    let f = aa(u.pathname, s) != null;
    if (u.origin === a.origin && f)
      return Gh(u.pathname) + u.search + u.hash;
  }
  try {
    let o = i.createURL(t);
    if (qy.includes(o.protocol))
      throw new Error("Invalid redirect location");
  } catch {
  }
  return t;
}
function Ys(t, a, s, i) {
  let o = t.createURL(S1(a)).toString(), u = { signal: s };
  if (i && Sn(i.formMethod)) {
    let { formMethod: f, formEncType: m } = i;
    u.method = f.toUpperCase(), m === "application/json" ? (u.headers = new Headers({ "Content-Type": m }), u.body = JSON.stringify(i.json)) : m === "text/plain" ? u.body = i.text : m === "application/x-www-form-urlencoded" && i.formData ? u.body = dh(i.formData) : u.body = i.formData;
  }
  return new Request(o, u);
}
function x1(t, a) {
  let s = new URL(t.url), i = typeof a == "string" ? ha(a) : a;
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
function dh(t) {
  let a = new URLSearchParams();
  for (let [s, i] of t.entries())
    a.append(s, typeof i == "string" ? i : i.name);
  return a;
}
function Fy(t) {
  let a = new FormData();
  for (let [s, i] of t.entries())
    a.append(s, i);
  return a;
}
function oC(t, a, s, i = !1, o = !1) {
  let u = {}, f = null, m, y = !1, p = {}, b = s && Vn(s[1]) ? s[1].error : void 0;
  return t.forEach((v) => {
    if (!(v.route.id in a))
      return;
    let w = v.route.id, S = a[w];
    if (tt(
      !Jr(S),
      "Cannot handle redirect results in processLoaderData"
    ), Vn(S)) {
      let j = S.error;
      if (b !== void 0 && (j = b, b = void 0), f = f || {}, o)
        f[w] = j;
      else {
        let E = Er(t, w);
        f[E.route.id] == null && (f[E.route.id] = j);
      }
      i || (u[w] = h1), y || (y = !0, m = yl(S.error) ? S.error.status : 500), S.headers && (p[w] = S.headers);
    } else
      u[w] = S.data, S.statusCode && S.statusCode !== 200 && !y && (m = S.statusCode), S.headers && (p[w] = S.headers);
  }), b !== void 0 && s && (f = { [s[0]]: b }, s[2] && (u[s[2]] = void 0)), {
    loaderData: u,
    errors: f,
    statusCode: m || 200,
    loaderHeaders: p
  };
}
function Py(t, a, s, i, o, u) {
  let { loaderData: f, errors: m } = oC(
    a,
    s,
    i
  );
  return o.filter((y) => !y.matches || y.matches.some((p) => p.shouldLoad)).forEach((y) => {
    let { key: p, match: b, controller: v } = y;
    if (v && v.signal.aborted)
      return;
    let w = u[p];
    if (tt(w, "Did not find corresponding fetcher result"), Vn(w)) {
      let S = Er(t.matches, b?.route.id);
      m && m[S.route.id] || (m = {
        ...m,
        [S.route.id]: w.error
      }), t.fetchers.delete(p);
    } else if (Jr(w))
      tt(!1, "Unhandled fetcher revalidation redirect");
    else {
      let S = Va(w.data);
      t.fetchers.set(p, S);
    }
  }), { loaderData: f, errors: m };
}
function Gy(t, a, s, i) {
  let o = Object.entries(a).filter(([, u]) => u !== h1).reduce((u, [f, m]) => (u[f] = m, u), {});
  for (let u of s) {
    let f = u.route.id;
    if (!a.hasOwnProperty(f) && t.hasOwnProperty(f) && u.route.loader && (o[f] = t[f]), i && i.hasOwnProperty(f))
      break;
  }
  return o;
}
function Yy(t) {
  return t ? Vn(t[1]) ? {
    // Clear out prior actionData on errors
    actionData: {}
  } : {
    actionData: {
      [t[0]]: t[1].data
    }
  } : {};
}
function Er(t, a) {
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
function Wn(t, {
  pathname: a,
  routeId: s,
  method: i,
  type: o,
  message: u
} = {}) {
  let f = "Unknown Server Error", m = "Unknown @remix-run/router error";
  return t === 400 ? (f = "Bad Request", i && a && s ? m = `You made a ${i} request to "${a}" but did not provide a \`loader\` for route "${s}", so there is no way to handle the request.` : o === "invalid-body" && (m = "Unable to encode submission body")) : t === 403 ? (f = "Forbidden", m = `Route "${s}" does not match URL "${a}"`) : t === 404 ? (f = "Not Found", m = `No route matches URL "${a}"`) : t === 405 && (f = "Method Not Allowed", i && a && s ? m = `You made a ${i.toUpperCase()} request to "${a}" but did not provide an \`action\` for route "${s}", so there is no way to handle the request.` : i && (m = `Invalid request method "${i.toUpperCase()}"`)), new Yc(
    t || 500,
    f,
    new Error(m),
    !0
  );
}
function Ko(t) {
  let a = Object.entries(t);
  for (let s = a.length - 1; s >= 0; s--) {
    let [i, o] = a[s];
    if (Jr(o))
      return { key: i, result: o };
  }
}
function S1(t) {
  let a = typeof t == "string" ? ha(t) : t;
  return wa({ ...a, hash: "" });
}
function cC(t, a) {
  return t.pathname !== a.pathname || t.search !== a.search ? !1 : t.hash === "" ? a.hash !== "" : t.hash === a.hash ? !0 : a.hash !== "";
}
function uC(t) {
  return new Yc(
    t.init?.status ?? 500,
    t.init?.statusText ?? "Internal Server Error",
    t.data
  );
}
function dC(t) {
  return t != null && typeof t == "object" && Object.entries(t).every(
    ([a, s]) => typeof a == "string" && fC(s)
  );
}
function fC(t) {
  return t != null && typeof t == "object" && "type" in t && "result" in t && (t.type === "data" || t.type === "error");
}
function hC(t) {
  return Kh(t.result) && d1.has(t.result.status);
}
function Vn(t) {
  return t.type === "error";
}
function Jr(t) {
  return (t && t.type) === "redirect";
}
function Ky(t) {
  return typeof t == "object" && t != null && "type" in t && "data" in t && "init" in t && t.type === "DataWithResponseInit";
}
function Kh(t) {
  return t != null && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.headers == "object" && typeof t.body < "u";
}
function mC(t) {
  return d1.has(t);
}
function pC(t) {
  return Kh(t) && mC(t.status) && t.headers.has("Location");
}
function gC(t) {
  return GN.has(t.toUpperCase());
}
function Sn(t) {
  return FN.has(t.toUpperCase());
}
function Xh(t) {
  return new URLSearchParams(t).getAll("index").some((a) => a === "");
}
function xc(t, a) {
  let s = typeof a == "string" ? ha(a).search : a.search;
  if (t[t.length - 1].route.index && Xh(s || ""))
    return t[t.length - 1];
  let i = i1(t);
  return i[i.length - 1];
}
function Xy(t) {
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
function jf(t, a) {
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
function vC(t, a) {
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
function yC(t, a) {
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
function Va(t) {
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
function bC(t, a) {
  try {
    let s = t.sessionStorage.getItem(
      f1
    );
    if (s) {
      let i = JSON.parse(s);
      for (let [o, u] of Object.entries(i || {}))
        u && Array.isArray(u) && a.set(o, new Set(u || []));
    }
  } catch {
  }
}
function xC(t, a) {
  if (a.size > 0) {
    let s = {};
    for (let [i, o] of a)
      s[i] = [...o];
    try {
      t.sessionStorage.setItem(
        f1,
        JSON.stringify(s)
      );
    } catch (i) {
      Kt(
        !1,
        `Failed to save applied view transitions in sessionStorage (${i}).`
      );
    }
  }
}
function Qy() {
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
var w1 = g.createContext(!1);
function j1() {
  return g.useContext(w1);
}
var Qh = g.createContext({
  isTransitioning: !1
});
Qh.displayName = "ViewTransition";
var E1 = g.createContext(
  /* @__PURE__ */ new Map()
);
E1.displayName = "Fetchers";
var SC = g.createContext(null);
SC.displayName = "Await";
var ra = g.createContext(
  null
);
ra.displayName = "Navigation";
var Kc = g.createContext(
  null
);
Kc.displayName = "Location";
var Fa = g.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
Fa.displayName = "Route";
var Zh = g.createContext(null);
Zh.displayName = "RouteError";
var N1 = "REACT_ROUTER_ERROR", wC = "REDIRECT", jC = "ROUTE_ERROR_RESPONSE";
function EC(t) {
  if (t.startsWith(`${N1}:${wC}:{`))
    try {
      let a = JSON.parse(t.slice(28));
      if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.location == "string" && typeof a.reloadDocument == "boolean" && typeof a.replace == "boolean")
        return a;
    } catch {
    }
}
function NC(t) {
  if (t.startsWith(
    `${N1}:${jC}:{`
  ))
    try {
      let a = JSON.parse(t.slice(40));
      if (typeof a == "object" && a && typeof a.status == "number" && typeof a.statusText == "string")
        return new Yc(
          a.status,
          a.statusText,
          a.data
        );
    } catch {
    }
}
function CC(t, { relative: a } = {}) {
  tt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: s, navigator: i } = g.useContext(ra), { hash: o, pathname: u, search: f } = _l(t, { relative: a }), m = u;
  return s !== "/" && (m = u === "/" ? s : ea([s, u])), i.createHref({ pathname: m, search: f, hash: o });
}
function Tl() {
  return g.useContext(Kc) != null;
}
function Pa() {
  return tt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), g.useContext(Kc).location;
}
var C1 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function T1(t) {
  g.useContext(ra).static || g.useLayoutEffect(t);
}
function ii() {
  let { isDataRoute: t } = g.useContext(Fa);
  return t ? UC() : TC();
}
function TC() {
  tt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let t = g.useContext(ss), { basename: a, navigator: s } = g.useContext(ra), { matches: i } = g.useContext(Fa), { pathname: o } = Pa(), u = JSON.stringify(Ph(i)), f = g.useRef(!1);
  return T1(() => {
    f.current = !0;
  }), g.useCallback(
    (y, p = {}) => {
      if (Kt(f.current, C1), !f.current) return;
      if (typeof y == "number") {
        s.go(y);
        return;
      }
      let b = Gc(
        y,
        JSON.parse(u),
        o,
        p.relative === "path"
      );
      t == null && a !== "/" && (b.pathname = b.pathname === "/" ? a : ea([a, b.pathname])), (p.replace ? s.replace : s.push)(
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
function _l(t, { relative: a } = {}) {
  let { matches: s } = g.useContext(Fa), { pathname: i } = Pa(), o = JSON.stringify(Ph(s));
  return g.useMemo(
    () => Gc(
      t,
      JSON.parse(o),
      i,
      a === "path"
    ),
    [t, o, i, a]
  );
}
function _C(t, a, s) {
  tt(
    Tl(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: i } = g.useContext(ra), { matches: o } = g.useContext(Fa), u = o[o.length - 1], f = u ? u.params : {}, m = u ? u.pathname : "/", y = u ? u.pathnameBase : "/", p = u && u.route;
  {
    let M = p && p.path || "";
    M1(
      m,
      !p || M.endsWith("*") || M.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M === "/" ? "*" : `${M}/*`}">.`
    );
  }
  let b = Pa(), v;
  v = b;
  let w = v.pathname || "/", S = w;
  if (y !== "/") {
    let M = y.replace(/^\//, "").split("/");
    S = "/" + w.replace(/^\//, "").split("/").slice(M.length).join("/");
  }
  let j = jr(t, { pathname: S });
  return Kt(
    p || j != null,
    `No routes matched location "${v.pathname}${v.search}${v.hash}" `
  ), Kt(
    j == null || j[j.length - 1].route.element !== void 0 || j[j.length - 1].route.Component !== void 0 || j[j.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${v.pathname}${v.search}${v.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  ), DC(
    j && j.map(
      (M) => Object.assign({}, M, {
        params: Object.assign({}, f, M.params),
        pathname: ea([
          y,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          i.encodeLocation ? i.encodeLocation(
            M.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : M.pathname
        ]),
        pathnameBase: M.pathnameBase === "/" ? y : ea([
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
function RC() {
  let t = $C(), a = yl(t) ? `${t.status} ${t.statusText}` : t instanceof Error ? t.message : JSON.stringify(t), s = t instanceof Error ? t.stack : null, i = "rgba(200,200,200, 0.5)", o = { padding: "0.5rem", backgroundColor: i }, u = { padding: "2px 4px", backgroundColor: i }, f = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    t
  ), f = /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ g.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ g.createElement("code", { style: u }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ g.createElement("code", { style: u }, "errorElement"), " prop on your route.")), /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ g.createElement("h3", { style: { fontStyle: "italic" } }, a), s ? /* @__PURE__ */ g.createElement("pre", { style: o }, s) : null, f);
}
var MC = /* @__PURE__ */ g.createElement(RC, null), _1 = class extends g.Component {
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
      const s = NC(t.digest);
      s && (t = s);
    }
    let a = t !== void 0 ? /* @__PURE__ */ g.createElement(Fa.Provider, { value: this.props.routeContext }, /* @__PURE__ */ g.createElement(
      Zh.Provider,
      {
        value: t,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ g.createElement(AC, { error: t }, a) : a;
  }
};
_1.contextType = w1;
var Ef = /* @__PURE__ */ new WeakMap();
function AC({
  children: t,
  error: a
}) {
  let { basename: s } = g.useContext(ra);
  if (typeof a == "object" && a && "digest" in a && typeof a.digest == "string") {
    let i = EC(a.digest);
    if (i) {
      let o = Ef.get(a);
      if (o) throw o;
      let u = o1(i.location, s);
      if (l1 && !Ef.get(a))
        if (u.isExternal || i.reloadDocument)
          window.location.href = u.absoluteURL || u.to;
        else {
          const f = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(u.to, {
              replace: i.replace
            })
          );
          throw Ef.set(a, f), f;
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
function kC({ routeContext: t, match: a, children: s }) {
  let i = g.useContext(ss);
  return i && i.static && i.staticContext && (a.route.errorElement || a.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = a.route.id), /* @__PURE__ */ g.createElement(Fa.Provider, { value: t }, s);
}
function DC(t, a = [], s) {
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
    tt(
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
        let { loaderData: w, errors: S } = i, j = v.route.loader && !w.hasOwnProperty(v.route.id) && (!S || S[v.route.id] === void 0);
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
    (b, v, w) => {
      let S, j = !1, E = null, M = null;
      i && (S = u && v.route.id ? u[v.route.id] : void 0, E = v.route.errorElement || MC, f && (m < 0 && w === 0 ? (M1(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), j = !0, M = null) : m === w && (j = !0, M = v.route.hydrateFallbackElement || null)));
      let T = a.concat(o.slice(0, w + 1)), O = () => {
        let R;
        return S ? R = E : j ? R = M : v.route.Component ? R = /* @__PURE__ */ g.createElement(v.route.Component, null) : v.route.element ? R = v.route.element : R = b, /* @__PURE__ */ g.createElement(
          kC,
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
      return i && (v.route.ErrorBoundary || v.route.errorElement || w === 0) ? /* @__PURE__ */ g.createElement(
        _1,
        {
          location: i.location,
          revalidation: i.revalidation,
          component: E,
          error: S,
          children: O(),
          routeContext: { outlet: null, matches: T, isDataRoute: !0 },
          onError: p
        }
      ) : O();
    },
    null
  );
}
function Jh(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function zC(t) {
  let a = g.useContext(ss);
  return tt(a, Jh(t)), a;
}
function R1(t) {
  let a = g.useContext(Cl);
  return tt(a, Jh(t)), a;
}
function OC(t) {
  let a = g.useContext(Fa);
  return tt(a, Jh(t)), a;
}
function Xc(t) {
  let a = OC(t), s = a.matches[a.matches.length - 1];
  return tt(
    s.route.id,
    `${t} can only be used on routes that contain a unique "id"`
  ), s.route.id;
}
function LC() {
  return Xc(
    "useRouteId"
    /* UseRouteId */
  );
}
function Rl() {
  let t = R1(
    "useLoaderData"
    /* UseLoaderData */
  ), a = Xc(
    "useLoaderData"
    /* UseLoaderData */
  );
  return t.loaderData[a];
}
function $C() {
  let t = g.useContext(Zh), a = R1(
    "useRouteError"
    /* UseRouteError */
  ), s = Xc(
    "useRouteError"
    /* UseRouteError */
  );
  return t !== void 0 ? t : a.errors?.[s];
}
function UC() {
  let { router: t } = zC(
    "useNavigate"
    /* UseNavigateStable */
  ), a = Xc(
    "useNavigate"
    /* UseNavigateStable */
  ), s = g.useRef(!1);
  return T1(() => {
    s.current = !0;
  }), g.useCallback(
    async (o, u = {}) => {
      Kt(s.current, C1), s.current && (typeof o == "number" ? await t.navigate(o) : await t.navigate(o, { fromRouteId: a, ...u }));
    },
    [t, a]
  );
}
var Zy = {};
function M1(t, a, s) {
  !a && !Zy[t] && (Zy[t] = !0, Kt(!1, s));
}
var Jy = {};
function Wy(t, a) {
  !t && !Jy[a] && (Jy[a] = !0, console.warn(a));
}
var IC = "useOptimistic", e0 = nN[IC], BC = () => {
};
function VC(t) {
  return e0 ? e0(t) : [t, BC];
}
function qC(t) {
  let a = {
    // Note: this check also occurs in createRoutesFromChildren so update
    // there if you change this -- please and thank you!
    hasErrorBoundary: t.hasErrorBoundary || t.ErrorBoundary != null || t.errorElement != null
  };
  return t.Component && (t.element && Kt(
    !1,
    "You should not include both `Component` and `element` on your route - `Component` will be used."
  ), Object.assign(a, {
    element: g.createElement(t.Component),
    Component: void 0
  })), t.HydrateFallback && (t.hydrateFallbackElement && Kt(
    !1,
    "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."
  ), Object.assign(a, {
    hydrateFallbackElement: g.createElement(t.HydrateFallback),
    HydrateFallback: void 0
  })), t.ErrorBoundary && (t.errorElement && Kt(
    !1,
    "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."
  ), Object.assign(a, {
    errorElement: g.createElement(t.ErrorBoundary),
    ErrorBoundary: void 0
  })), a;
}
var HC = [
  "HydrateFallback",
  "hydrateFallbackElement"
];
function FC(t, a) {
  return QN({
    basename: a?.basename,
    getContext: a?.getContext,
    future: a?.future,
    history: dN({
      initialEntries: a?.initialEntries,
      initialIndex: a?.initialIndex
    }),
    hydrationData: a?.hydrationData,
    routes: t,
    hydrationRouteProperties: HC,
    mapRouteProperties: qC,
    dataStrategy: a?.dataStrategy,
    patchRoutesOnNavigation: a?.patchRoutesOnNavigation,
    unstable_instrumentations: a?.unstable_instrumentations
  }).initialize();
}
var PC = class {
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
function GC({
  router: t,
  flushSync: a,
  onError: s,
  unstable_useTransitions: i
}) {
  i = j1() || i;
  let [u, f] = g.useState(t.state), [m, y] = VC(u), [p, b] = g.useState(), [v, w] = g.useState({
    isTransitioning: !1
  }), [S, j] = g.useState(), [E, M] = g.useState(), [T, O] = g.useState(), R = g.useRef(/* @__PURE__ */ new Map()), C = g.useCallback(
    (B, { deletedFetchers: z, newErrors: G, flushSync: ee, viewTransitionOpts: Q }) => {
      G && s && Object.values(G).forEach(
        (ne) => s(ne, {
          location: B.location,
          params: B.matches[0]?.params ?? {},
          unstable_pattern: Nl(B.matches)
        })
      ), B.fetchers.forEach((ne, A) => {
        ne.data !== void 0 && R.current.set(A, ne.data);
      }), z.forEach((ne) => R.current.delete(ne)), Wy(
        ee === !1 || a != null,
        'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.'
      );
      let Z = t.window != null && t.window.document != null && typeof t.window.document.startViewTransition == "function";
      if (Wy(
        Q == null || Z,
        "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."
      ), !Q || !Z) {
        a && ee ? a(() => f(B)) : i === !1 ? f(B) : g.startTransition(() => {
          i === !0 && y((ne) => t0(ne, B)), f(B);
        });
        return;
      }
      if (a && ee) {
        a(() => {
          E && (S?.resolve(), E.skipTransition()), w({
            isTransitioning: !0,
            flushSync: !0,
            currentLocation: Q.currentLocation,
            nextLocation: Q.nextLocation
          });
        });
        let ne = t.window.document.startViewTransition(() => {
          a(() => f(B));
        });
        ne.finished.finally(() => {
          a(() => {
            j(void 0), M(void 0), b(void 0), w({ isTransitioning: !1 });
          });
        }), a(() => M(ne));
        return;
      }
      E ? (S?.resolve(), E.skipTransition(), O({
        state: B,
        currentLocation: Q.currentLocation,
        nextLocation: Q.nextLocation
      })) : (b(B), w({
        isTransitioning: !0,
        flushSync: !1,
        currentLocation: Q.currentLocation,
        nextLocation: Q.nextLocation
      }));
    },
    [
      t.window,
      a,
      E,
      S,
      i,
      y,
      s
    ]
  );
  g.useLayoutEffect(() => t.subscribe(C), [t, C]);
  let P = m.initialized;
  g.useLayoutEffect(() => {
    !P && t.state.initialized && C(t.state, {
      deletedFetchers: [],
      flushSync: !1,
      newErrors: null
    });
  }, [P, C, t.state]), g.useEffect(() => {
    v.isTransitioning && !v.flushSync && j(new PC());
  }, [v]), g.useEffect(() => {
    if (S && p && t.window) {
      let B = p, z = S.promise, G = t.window.document.startViewTransition(async () => {
        i === !1 ? f(B) : g.startTransition(() => {
          i === !0 && y((ee) => t0(ee, B)), f(B);
        }), await z;
      });
      G.finished.finally(() => {
        j(void 0), M(void 0), b(void 0), w({ isTransitioning: !1 });
      }), M(G);
    }
  }, [
    p,
    S,
    t.window,
    i,
    y
  ]), g.useEffect(() => {
    S && p && m.location.key === p.location.key && S.resolve();
  }, [S, E, m.location, p]), g.useEffect(() => {
    !v.isTransitioning && T && (b(T.state), w({
      isTransitioning: !0,
      flushSync: !1,
      currentLocation: T.currentLocation,
      nextLocation: T.nextLocation
    }), O(void 0));
  }, [v.isTransitioning, T]);
  let K = g.useMemo(() => ({
    createHref: t.createHref,
    encodeLocation: t.encodeLocation,
    go: (B) => t.navigate(B),
    push: (B, z, G) => t.navigate(B, {
      state: z,
      preventScrollReset: G?.preventScrollReset
    }),
    replace: (B, z, G) => t.navigate(B, {
      replace: !0,
      state: z,
      preventScrollReset: G?.preventScrollReset
    })
  }), [t]), J = t.basename || "/", D = g.useMemo(
    () => ({
      router: t,
      navigator: K,
      static: !1,
      basename: J,
      onError: s
    }),
    [t, K, J, s]
  );
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(ss.Provider, { value: D }, /* @__PURE__ */ g.createElement(Cl.Provider, { value: m }, /* @__PURE__ */ g.createElement(E1.Provider, { value: R.current }, /* @__PURE__ */ g.createElement(Qh.Provider, { value: v }, /* @__PURE__ */ g.createElement(
    XC,
    {
      basename: J,
      location: m.location,
      navigationType: m.historyAction,
      navigator: K,
      unstable_useTransitions: i
    },
    /* @__PURE__ */ g.createElement(
      YC,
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
function t0(t, a) {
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
var YC = g.memo(KC);
function KC({
  routes: t,
  future: a,
  state: s,
  isStatic: i,
  onError: o
}) {
  return _C(t, void 0, { state: s, isStatic: i, onError: o });
}
function XC({
  basename: t = "/",
  children: a = null,
  location: s,
  navigationType: i = "POP",
  navigator: o,
  static: u = !1,
  unstable_useTransitions: f
}) {
  tt(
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
  typeof s == "string" && (s = ha(s));
  let {
    pathname: p = "/",
    search: b = "",
    hash: v = "",
    state: w = null,
    key: S = "default",
    unstable_mask: j
  } = s, E = g.useMemo(() => {
    let M = aa(p, m);
    return M == null ? null : {
      location: {
        pathname: M,
        search: b,
        hash: v,
        state: w,
        key: S,
        unstable_mask: j
      },
      navigationType: i
    };
  }, [
    m,
    p,
    b,
    v,
    w,
    S,
    i,
    j
  ]);
  return Kt(
    E != null,
    `<Router basename="${m}"> is not able to match the URL "${p}${b}${v}" because it does not start with the basename, so the <Router> won't render anything.`
  ), E == null ? null : /* @__PURE__ */ g.createElement(ra.Provider, { value: y }, /* @__PURE__ */ g.createElement(Kc.Provider, { children: a, value: E }));
}
var Sc = "get", wc = "application/x-www-form-urlencoded";
function Qc(t) {
  return typeof HTMLElement < "u" && t instanceof HTMLElement;
}
function QC(t) {
  return Qc(t) && t.tagName.toLowerCase() === "button";
}
function ZC(t) {
  return Qc(t) && t.tagName.toLowerCase() === "form";
}
function JC(t) {
  return Qc(t) && t.tagName.toLowerCase() === "input";
}
function WC(t) {
  return !!(t.metaKey || t.altKey || t.ctrlKey || t.shiftKey);
}
function eT(t, a) {
  return t.button === 0 && // Ignore everything but left clicks
  (!a || a === "_self") && // Let browser handle "target=_blank" etc.
  !WC(t);
}
var Xo = null;
function tT() {
  if (Xo === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), Xo = !1;
    } catch {
      Xo = !0;
    }
  return Xo;
}
var nT = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function Nf(t) {
  return t != null && !nT.has(t) ? (Kt(
    !1,
    `"${t}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${wc}"`
  ), null) : t;
}
function aT(t, a) {
  let s, i, o, u, f;
  if (ZC(t)) {
    let m = t.getAttribute("action");
    i = m ? aa(m, a) : null, s = t.getAttribute("method") || Sc, o = Nf(t.getAttribute("enctype")) || wc, u = new FormData(t);
  } else if (QC(t) || JC(t) && (t.type === "submit" || t.type === "image")) {
    let m = t.form;
    if (m == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let y = t.getAttribute("formaction") || m.getAttribute("action");
    if (i = y ? aa(y, a) : null, s = t.getAttribute("formmethod") || m.getAttribute("method") || Sc, o = Nf(t.getAttribute("formenctype")) || Nf(m.getAttribute("enctype")) || wc, u = new FormData(m, t), !tT()) {
      let { name: p, type: b, value: v } = t;
      if (b === "image") {
        let w = p ? `${p}.` : "";
        u.append(`${w}x`, "0"), u.append(`${w}y`, "0");
      } else p && u.append(p, v);
    }
  } else {
    if (Qc(t))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    s = Sc, i = null, o = wc, f = t;
  }
  return u && o === "text/plain" && (f = u, u = void 0), { action: i, method: s.toLowerCase(), encType: o, formData: u, body: f };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Wh(t, a) {
  if (t === !1 || t === null || typeof t > "u")
    throw new Error(a);
}
function A1(t, a, s, i) {
  let o = typeof t == "string" ? new URL(
    t,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : t;
  return s ? o.pathname.endsWith("/") ? o.pathname = `${o.pathname}_.${i}` : o.pathname = `${o.pathname}.${i}` : o.pathname === "/" ? o.pathname = `_root.${i}` : a && aa(o.pathname, a) === "/" ? o.pathname = `${Mc(a)}/_root.${i}` : o.pathname = `${Mc(o.pathname)}.${i}`, o;
}
async function rT(t, a) {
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
function sT(t) {
  return t == null ? !1 : t.href == null ? t.rel === "preload" && typeof t.imageSrcSet == "string" && typeof t.imageSizes == "string" : typeof t.rel == "string" && typeof t.href == "string";
}
async function iT(t, a, s) {
  let i = await Promise.all(
    t.map(async (o) => {
      let u = a.routes[o.route.id];
      if (u) {
        let f = await rT(u, s);
        return f.links ? f.links() : [];
      }
      return [];
    })
  );
  return uT(
    i.flat(1).filter(sT).filter((o) => o.rel === "stylesheet" || o.rel === "preload").map(
      (o) => o.rel === "stylesheet" ? { ...o, rel: "prefetch", as: "style" } : { ...o, rel: "prefetch" }
    )
  );
}
function n0(t, a, s, i, o, u) {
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
function lT(t, a, { includeHydrateFallback: s } = {}) {
  return oT(
    t.map((i) => {
      let o = a.routes[i.route.id];
      if (!o) return [];
      let u = [o.module];
      return o.clientActionModule && (u = u.concat(o.clientActionModule)), o.clientLoaderModule && (u = u.concat(o.clientLoaderModule)), s && o.hydrateFallbackModule && (u = u.concat(o.hydrateFallbackModule)), o.imports && (u = u.concat(o.imports)), u;
    }).flat(1)
  );
}
function oT(t) {
  return [...new Set(t)];
}
function cT(t) {
  let a = {}, s = Object.keys(t).sort();
  for (let i of s)
    a[i] = t[i];
  return a;
}
function uT(t, a) {
  let s = /* @__PURE__ */ new Set();
  return new Set(a), t.reduce((i, o) => {
    let u = JSON.stringify(cT(o));
    return s.has(u) || (s.add(u), i.push({ key: u, link: o })), i;
  }, []);
}
function em() {
  let t = g.useContext(ss);
  return Wh(
    t,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), t;
}
function dT() {
  let t = g.useContext(Cl);
  return Wh(
    t,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), t;
}
var tm = g.createContext(void 0);
tm.displayName = "FrameworkContext";
function nm() {
  let t = g.useContext(tm);
  return Wh(
    t,
    "You must render this element inside a <HydratedRouter> element"
  ), t;
}
function fT(t, a) {
  let s = g.useContext(tm), [i, o] = g.useState(!1), [u, f] = g.useState(!1), { onFocus: m, onBlur: y, onMouseEnter: p, onMouseLeave: b, onTouchStart: v } = a, w = g.useRef(null);
  g.useEffect(() => {
    if (t === "render" && f(!0), t === "viewport") {
      let E = (T) => {
        T.forEach((O) => {
          f(O.isIntersecting);
        });
      }, M = new IntersectionObserver(E, { threshold: 0.5 });
      return w.current && M.observe(w.current), () => {
        M.disconnect();
      };
    }
  }, [t]), g.useEffect(() => {
    if (i) {
      let E = setTimeout(() => {
        f(!0);
      }, 100);
      return () => {
        clearTimeout(E);
      };
    }
  }, [i]);
  let S = () => {
    o(!0);
  }, j = () => {
    o(!1), f(!1);
  };
  return s ? t !== "intent" ? [u, w, {}] : [
    u,
    w,
    {
      onFocus: al(m, S),
      onBlur: al(y, j),
      onMouseEnter: al(p, S),
      onMouseLeave: al(b, j),
      onTouchStart: al(v, S)
    }
  ] : [!1, w, {}];
}
function al(t, a) {
  return (s) => {
    t && t(s), s.defaultPrevented || a(s);
  };
}
function hT({ page: t, ...a }) {
  let s = j1(), { router: i } = em(), o = g.useMemo(
    () => jr(i.routes, t, i.basename),
    [i.routes, t, i.basename]
  );
  return o ? s ? /* @__PURE__ */ g.createElement(pT, { page: t, matches: o, ...a }) : /* @__PURE__ */ g.createElement(gT, { page: t, matches: o, ...a }) : null;
}
function mT(t) {
  let { manifest: a, routeModules: s } = nm(), [i, o] = g.useState([]);
  return g.useEffect(() => {
    let u = !1;
    return iT(t, a, s).then(
      (f) => {
        u || o(f);
      }
    ), () => {
      u = !0;
    };
  }, [t, a, s]), i;
}
function pT({
  page: t,
  matches: a,
  ...s
}) {
  let i = Pa(), { future: o } = nm(), { basename: u } = em(), f = g.useMemo(() => {
    if (t === i.pathname + i.search + i.hash)
      return [];
    let m = A1(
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
function gT({
  page: t,
  matches: a,
  ...s
}) {
  let i = Pa(), { future: o, manifest: u, routeModules: f } = nm(), { basename: m } = em(), { loaderData: y, matches: p } = dT(), b = g.useMemo(
    () => n0(
      t,
      a,
      p,
      u,
      i,
      "data"
    ),
    [t, a, p, u, i]
  ), v = g.useMemo(
    () => n0(
      t,
      a,
      p,
      u,
      i,
      "assets"
    ),
    [t, a, p, u, i]
  ), w = g.useMemo(() => {
    if (t === i.pathname + i.search + i.hash)
      return [];
    let E = /* @__PURE__ */ new Set(), M = !1;
    if (a.forEach((O) => {
      let R = u.routes[O.route.id];
      !R || !R.hasLoader || (!b.some((C) => C.route.id === O.route.id) && O.route.id in y && f[O.route.id]?.shouldRevalidate || R.hasClientLoader ? M = !0 : E.add(O.route.id));
    }), E.size === 0)
      return [];
    let T = A1(
      t,
      m,
      o.unstable_trailingSlashAwareDataRequests,
      "data"
    );
    return M && E.size > 0 && T.searchParams.set(
      "_routes",
      a.filter((O) => E.has(O.route.id)).map((O) => O.route.id).join(",")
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
  ]), S = g.useMemo(
    () => lT(v, u),
    [v, u]
  ), j = mT(v);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, w.map((E) => /* @__PURE__ */ g.createElement("link", { key: E, rel: "prefetch", as: "fetch", href: E, ...s })), S.map((E) => /* @__PURE__ */ g.createElement("link", { key: E, rel: "modulepreload", href: E, ...s })), j.map(({ key: E, link: M }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ g.createElement(
      "link",
      {
        key: E,
        nonce: s.nonce,
        ...M,
        crossOrigin: M.crossOrigin ?? s.crossOrigin
      }
    )
  )));
}
function vT(...t) {
  return (a) => {
    t.forEach((s) => {
      typeof s == "function" ? s(a) : s != null && (s.current = a);
    });
  };
}
var yT = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  yT && (window.__reactRouterVersion = // @ts-expect-error
  "7.14.2");
} catch {
}
var k1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, am = g.forwardRef(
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
    viewTransition: w,
    unstable_defaultShouldRevalidate: S,
    ...j
  }, E) {
    let { basename: M, navigator: T, unstable_useTransitions: O } = g.useContext(ra), R = typeof b == "string" && k1.test(b), C = o1(b, M);
    b = C.to;
    let P = CC(b, { relative: o }), K = Pa(), J = null;
    if (m) {
      let ne = Gc(
        m,
        [],
        K.unstable_mask ? K.unstable_mask.pathname : "/",
        !0
      );
      M !== "/" && (ne.pathname = ne.pathname === "/" ? M : ea([M, ne.pathname])), J = T.createHref(ne);
    }
    let [D, B, z] = fT(
      i,
      j
    ), G = wT(b, {
      replace: f,
      unstable_mask: m,
      state: y,
      target: p,
      preventScrollReset: v,
      relative: o,
      viewTransition: w,
      unstable_defaultShouldRevalidate: S,
      unstable_useTransitions: O
    });
    function ee(ne) {
      a && a(ne), ne.defaultPrevented || G(ne);
    }
    let Q = !(C.isExternal || u), Z = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ g.createElement(
        "a",
        {
          ...j,
          ...z,
          href: (Q ? J : void 0) || C.absoluteURL || P,
          onClick: Q ? ee : a,
          ref: vT(E, B),
          target: p,
          "data-discover": !R && s === "render" ? "true" : void 0
        }
      )
    );
    return D && !R ? /* @__PURE__ */ g.createElement(g.Fragment, null, Z, /* @__PURE__ */ g.createElement(hT, { page: P })) : Z;
  }
);
am.displayName = "Link";
var bT = g.forwardRef(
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
    let v = _l(f, { relative: p.relative }), w = Pa(), S = g.useContext(Cl), { navigator: j, basename: E } = g.useContext(ra), M = S != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    TT(v) && m === !0, T = j.encodeLocation ? j.encodeLocation(v).pathname : v.pathname, O = w.pathname, R = S && S.navigation && S.navigation.location ? S.navigation.location.pathname : null;
    s || (O = O.toLowerCase(), R = R ? R.toLowerCase() : null, T = T.toLowerCase()), R && E && (R = aa(R, E) || R);
    const C = T !== "/" && T.endsWith("/") ? T.length - 1 : T.length;
    let P = O === T || !o && O.startsWith(T) && O.charAt(C) === "/", K = R != null && (R === T || !o && R.startsWith(T) && R.charAt(T.length) === "/"), J = {
      isActive: P,
      isPending: K,
      isTransitioning: M
    }, D = P ? a : void 0, B;
    typeof i == "function" ? B = i(J) : B = [
      i,
      P ? "active" : null,
      K ? "pending" : null,
      M ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let z = typeof u == "function" ? u(J) : u;
    return /* @__PURE__ */ g.createElement(
      am,
      {
        ...p,
        "aria-current": D,
        className: B,
        ref: b,
        style: z,
        to: f,
        viewTransition: m
      },
      typeof y == "function" ? y(J) : y
    );
  }
);
bT.displayName = "NavLink";
var xT = g.forwardRef(
  ({
    discover: t = "render",
    fetcherKey: a,
    navigate: s,
    reloadDocument: i,
    replace: o,
    state: u,
    method: f = Sc,
    action: m,
    onSubmit: y,
    relative: p,
    preventScrollReset: b,
    viewTransition: v,
    unstable_defaultShouldRevalidate: w,
    ...S
  }, j) => {
    let { unstable_useTransitions: E } = g.useContext(ra), M = NT(), T = CT(m, { relative: p }), O = f.toLowerCase() === "get" ? "get" : "post", R = typeof m == "string" && k1.test(m), C = (P) => {
      if (y && y(P), P.defaultPrevented) return;
      P.preventDefault();
      let K = P.nativeEvent.submitter, J = K?.getAttribute("formmethod") || f, D = () => M(K || P.currentTarget, {
        fetcherKey: a,
        method: J,
        navigate: s,
        replace: o,
        state: u,
        relative: p,
        preventScrollReset: b,
        viewTransition: v,
        unstable_defaultShouldRevalidate: w
      });
      E && s !== !1 ? g.startTransition(() => D()) : D();
    };
    return /* @__PURE__ */ g.createElement(
      "form",
      {
        ref: j,
        method: O,
        action: T,
        onSubmit: i ? y : C,
        ...S,
        "data-discover": !R && t === "render" ? "true" : void 0
      }
    );
  }
);
xT.displayName = "Form";
function ST(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function D1(t) {
  let a = g.useContext(ss);
  return tt(a, ST(t)), a;
}
function wT(t, {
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
  let b = ii(), v = Pa(), w = _l(t, { relative: f });
  return g.useCallback(
    (S) => {
      if (eT(S, a)) {
        S.preventDefault();
        let j = s !== void 0 ? s : wa(v) === wa(w), E = () => b(t, {
          replace: j,
          unstable_mask: i,
          state: o,
          preventScrollReset: u,
          relative: f,
          viewTransition: m,
          unstable_defaultShouldRevalidate: y
        });
        p ? g.startTransition(() => E()) : E();
      }
    },
    [
      v,
      b,
      w,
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
var jT = 0, ET = () => `__${String(++jT)}__`;
function NT() {
  let { router: t } = D1(
    "useSubmit"
    /* UseSubmit */
  ), { basename: a } = g.useContext(ra), s = LC(), i = t.fetch, o = t.navigate;
  return g.useCallback(
    async (u, f = {}) => {
      let { action: m, method: y, encType: p, formData: b, body: v } = aT(
        u,
        a
      );
      if (f.navigate === !1) {
        let w = f.fetcherKey || ET();
        await i(w, s, f.action || m, {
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
function CT(t, { relative: a } = {}) {
  let { basename: s } = g.useContext(ra), i = g.useContext(Fa);
  tt(i, "useFormAction must be used inside a RouteContext");
  let [o] = i.matches.slice(-1), u = { ..._l(t || ".", { relative: a }) }, f = Pa();
  if (t == null) {
    u.search = f.search;
    let m = new URLSearchParams(u.search), y = m.getAll("index");
    if (y.some((b) => b === "")) {
      m.delete("index"), y.filter((v) => v).forEach((v) => m.append("index", v));
      let b = m.toString();
      u.search = b ? `?${b}` : "";
    }
  }
  return (!t || t === ".") && o.route.index && (u.search = u.search ? u.search.replace(/^\?/, "?index&") : "?index"), s !== "/" && (u.pathname = u.pathname === "/" ? s : ea([s, u.pathname])), wa(u);
}
function TT(t, { relative: a } = {}) {
  let s = g.useContext(Qh);
  tt(
    s != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: i } = D1(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), o = _l(t, { relative: a });
  if (!s.isTransitioning)
    return !1;
  let u = aa(s.currentLocation.pathname, i) || s.currentLocation.pathname, f = aa(s.nextLocation.pathname, i) || s.nextLocation.pathname;
  return Rc(o.pathname, f) != null || Rc(o.pathname, u) != null;
}
class is extends Error {
  constructor(a, s, i, o) {
    super(i), this.status = a, this.category = s, this.requestId = o, this.name = "ExtensionApiError";
  }
}
const sa = "/api/v1/extensions/nexus.audio.emotiontts";
async function vt(t, a) {
  const s = t.startsWith("http") ? t : `${sa}${t}`, i = await fetch(s, {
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
    throw new is(
      i.status,
      o?.category ?? "unknown",
      o?.message ?? i.statusText,
      o?.requestId
    );
  }
  if (i.status !== 204)
    return await i.json();
}
const _T = [
  "segment_started",
  "segment_completed",
  "segment_failed",
  "run_terminal"
];
function RT(t, a, s, i = _T, o = (u) => u) {
  const u = t.startsWith("http") ? t : `${sa}${t}`, f = new EventSource(u), m = (y) => {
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
async function MT() {
  return vt("/deployments");
}
async function a0(t) {
  return vt(`/deployments/${t}`);
}
async function AT(t, a) {
  return vt(`/deployments/${t}/default-voice`, {
    method: "PATCH",
    body: JSON.stringify({ voiceAssetId: a })
  });
}
async function r0(t) {
  return vt(`/mappings?deploymentId=${encodeURIComponent(t)}`);
}
async function rm(t, a) {
  return vt("/mappings", {
    method: "POST",
    body: JSON.stringify({ ...a, deploymentId: t })
  });
}
async function Zs(t, a, s) {
  return vt(
    `/mappings/${a}?deploymentId=${encodeURIComponent(t)}`,
    {
      method: "PATCH",
      body: JSON.stringify(s)
    }
  );
}
async function z1(t, a) {
  await vt(
    `/mappings/${a}?deploymentId=${encodeURIComponent(t)}`,
    { method: "DELETE" }
  );
}
async function kT(t) {
  return vt(`/mappings/export?deploymentId=${encodeURIComponent(t)}`);
}
async function DT(t, a, s = "error") {
  return vt("/mappings/import", {
    method: "POST",
    body: JSON.stringify({ targetDeploymentId: t, mappings: a, conflictStrategy: s })
  });
}
function zT(t) {
  return typeof t == "object" && t !== null ? t : null;
}
function gr(t, ...a) {
  for (const s of a) {
    const i = t[s];
    if (typeof i == "string") return i;
  }
}
function s0(t, ...a) {
  for (const s of a) {
    const i = t[s];
    if (typeof i == "number") return i;
  }
}
function OT(t, ...a) {
  for (const s of a) {
    const i = t[s];
    if (typeof i == "boolean") return i;
  }
}
function LT(t) {
  const a = zT(t);
  if (!a) return null;
  const s = gr(a, "type");
  if (!s) return null;
  const i = gr(a, "runId", "run_id"), o = s0(a, "globalIndex", "global_index"), u = gr(a, "utteranceId", "utterance_id");
  switch (s) {
    case "segment_started":
      return i === void 0 || o === void 0 ? null : { type: s, runId: i, globalIndex: o, utteranceId: u };
    case "segment_completed":
      return i === void 0 || o === void 0 ? null : {
        type: s,
        runId: i,
        globalIndex: o,
        utteranceId: u,
        durationMs: s0(a, "durationMs", "duration_ms") ?? 0,
        cacheHit: OT(a, "cacheHit", "cache_hit") ?? !1,
        audioArtifactRef: gr(a, "audioArtifactRef", "audio_artifact_ref")
      };
    case "segment_failed":
      return i === void 0 || o === void 0 ? null : {
        type: s,
        runId: i,
        globalIndex: o,
        utteranceId: u,
        failureCategory: gr(a, "failureCategory", "failure_category") ?? "error",
        failureDetail: gr(a, "failureDetail", "failure_detail") ?? ""
      };
    case "run_terminal": {
      if (i === void 0) return null;
      const f = gr(a, "status") ?? "completed", m = gr(a, "exportArtifactRef", "export_artifact_ref") ?? null;
      return { type: s, runId: i, status: f, exportArtifactRef: m };
    }
    default:
      return null;
  }
}
async function $T(t, a = {}) {
  const s = new URLSearchParams();
  a.limit && s.set("limit", String(a.limit)), a.status && s.set("status", a.status);
  const i = s.toString(), o = i ? `?${i}` : "";
  return vt(`/deployments/${t}/runs${o}`);
}
async function O1(t, a) {
  return vt(`/deployments/${t}/runs`, {
    method: "POST",
    body: JSON.stringify(a)
  });
}
async function UT(t, a) {
  return Promise.all(a.map((s) => O1(t, s)));
}
function IT(t, a) {
  if (t.length === 0) return [];
  const s = Math.min(Math.max(Math.floor(a), 1), t.length), i = Math.floor(t.length / s), o = t.length % s, u = [];
  let f = 0;
  for (let m = 0; m < s; m += 1) {
    const y = i + (m < o ? 1 : 0);
    u.push(t.slice(f, f + y)), f += y;
  }
  return u;
}
async function sm(t, a) {
  return vt(`/deployments/${t}/runs/${a}`);
}
async function i0(t, a) {
  return vt(`/deployments/${t}/runs/${a}/cancel`, { method: "POST" });
}
async function L1(t, a) {
  return vt(`/deployments/${t}/runs/${a}/resume`, {
    method: "POST",
    body: "{}"
  });
}
async function BT(t, a) {
  return vt(`/deployments/${t}/runs/test-line`, {
    method: "POST",
    body: JSON.stringify(a)
  });
}
function Cf(t, a, s, i) {
  let o = () => {
  }, u = !1;
  return o = RT(
    `/deployments/${t}/runs/${a}/progress`,
    (f) => {
      s(f), f.type === "run_terminal" && !u && (u = !0, o());
    },
    i,
    void 0,
    LT
  ), o;
}
async function ti(t) {
  return vt(`/voice-assets?deploymentId=${encodeURIComponent(t)}`);
}
async function Ac(t, a, s, i, o) {
  const u = new FormData();
  u.append("deploymentId", t), u.append("displayName", s), u.append("kind", i), u.append("audio", a);
  const f = await fetch(`${sa}/voice-assets`, {
    method: "POST",
    body: u
  });
  if (!f.ok)
    throw new Error(`upload failed: ${f.status}`);
  return await f.json();
}
async function VT(t, a) {
  await vt(
    `/voice-assets/${a}?deploymentId=${encodeURIComponent(t)}`,
    { method: "DELETE" }
  );
}
async function qT(t, a, s) {
  return vt(
    `/voice-assets/${a}?deploymentId=${encodeURIComponent(t)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ displayName: s })
    }
  );
}
function HT(t) {
  if (!t.audioArtifactRef) return null;
  const a = new URLSearchParams({ deploymentId: t.deploymentId });
  return `${sa}/voice-assets/${encodeURIComponent(t.voiceAssetId)}/audio?${a.toString()}`;
}
var FT = "mux0i60", PT = "mux0i61", GT = "mux0i62", YT = "mux0i63";
function Zc({ count: t = "0", title: a, hint: s }) {
  return /* @__PURE__ */ c.jsxs("div", { className: FT, children: [
    /* @__PURE__ */ c.jsx("span", { className: PT, "aria-hidden": "true", children: t }),
    /* @__PURE__ */ c.jsx("h3", { className: GT, children: a }),
    s ? /* @__PURE__ */ c.jsx("p", { className: YT, children: s }) : null
  ] });
}
var KT = { raised: "zwn3011 zwn3010", muted: "zwn3012 zwn3010" }, XT = { none: "zwn3013", subtle: "zwn3014", raised: "zwn3015" }, QT = { compact: "zwn3016", comfortable: "zwn3017", airy: "zwn3018" }, ZT = "zwn3019";
function qa({
  tone: t = "raised",
  density: a = "comfortable",
  elevation: s = "subtle",
  as: i = "section",
  children: o,
  className: u,
  style: f,
  ...m
}) {
  const y = [KT[t], QT[a], XT[s], u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx(i, { className: y, style: f, "data-elevation": s, ...m, children: o });
}
function JT({ children: t, className: a }) {
  const s = [ZT, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: s, children: t });
}
var ts = "vrkn5p0", WT = "_93p6291", e_ = "_93p6292", t_ = "_93p6293", n_ = "_93p6294", a_ = "_93p6295", r_ = "_93p6296", s_ = "_93p6297", i_ = "_93p6298", l_ = "_93p6299", o_ = "_93p629a", c_ = "_93p629b", u_ = "_93p629c", d_ = "_93p629d", f_ = "_93p629e";
const h_ = "nexus-host-navigate";
function m_(t) {
  return `#/deployments/${encodeURIComponent(t)}`;
}
function p_(t, a) {
  if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey)
    return;
  t.preventDefault();
  const s = {
    kind: "deployment-detail",
    deploymentId: a
  };
  window.dispatchEvent(
    new CustomEvent(h_, {
      detail: s
    })
  );
}
function g_() {
  const { deployments: t } = Rl(), a = t.length === 1 ? "deployment" : "deployments";
  return /* @__PURE__ */ c.jsxs("main", { className: WT, children: [
    /* @__PURE__ */ c.jsxs("header", { className: e_, children: [
      /* @__PURE__ */ c.jsx("p", { className: t_, children: "EmotionTTS · Dialogue synthesis" }),
      /* @__PURE__ */ c.jsxs("h1", { className: n_, children: [
        "Direct your characters.",
        /* @__PURE__ */ c.jsx("br", {}),
        "Hear them perform."
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: a_, children: "Paste a script, map each speaker to a voice, tune emotion per line. The DAG handles synthesis, caching, and export — you focus on the take." }),
      /* @__PURE__ */ c.jsxs("p", { className: r_, children: [
        /* @__PURE__ */ c.jsx("span", { className: s_, children: t.length }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          a,
          " ready"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs(
      qa,
      {
        density: "airy",
        elevation: "raised",
        className: i_,
        "aria-labelledby": "deployments-section-list",
        children: [
          /* @__PURE__ */ c.jsx("h2", { id: "deployments-section-list", className: ts, children: "01 / Deployments" }),
          t.length === 0 ? /* @__PURE__ */ c.jsx(
            Zc,
            {
              title: "No deployments yet.",
              hint: "Host shell → Extensions → EmotionTTS → New"
            }
          ) : /* @__PURE__ */ c.jsx("ul", { className: l_, children: t.map((s) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs(
            "a",
            {
              href: m_(s.deploymentId),
              onClick: (i) => p_(i, s.deploymentId),
              className: o_,
              children: [
                /* @__PURE__ */ c.jsx("span", { className: c_, "aria-hidden": "true", children: v_(s.displayName) }),
                /* @__PURE__ */ c.jsxs("span", { children: [
                  /* @__PURE__ */ c.jsx("span", { className: u_, children: s.displayName }),
                  /* @__PURE__ */ c.jsx("span", { className: d_, children: s.deploymentId })
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: f_, "aria-hidden": "true", children: "→" })
              ]
            }
          ) }, s.deploymentId)) })
        ]
      }
    )
  ] });
}
function v_(t) {
  const a = t.trim();
  return a ? a.slice(0, 1).toUpperCase() : "·";
}
var im = t1();
const y_ = /* @__PURE__ */ e1(im);
function b_(t) {
  if (typeof document > "u") return;
  let a = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
  s.type = "text/css", a.appendChild(s), s.styleSheet ? s.styleSheet.cssText = t : s.appendChild(document.createTextNode(t));
}
const x_ = (t) => {
  switch (t) {
    case "success":
      return j_;
    case "info":
      return N_;
    case "warning":
      return E_;
    case "error":
      return C_;
    default:
      return null;
  }
}, S_ = Array(12).fill(0), w_ = ({ visible: t, className: a }) => /* @__PURE__ */ Se.createElement("div", {
  className: [
    "sonner-loading-wrapper",
    a
  ].filter(Boolean).join(" "),
  "data-visible": t
}, /* @__PURE__ */ Se.createElement("div", {
  className: "sonner-spinner"
}, S_.map((s, i) => /* @__PURE__ */ Se.createElement("div", {
  className: "sonner-loading-bar",
  key: `spinner-bar-${i}`
})))), j_ = /* @__PURE__ */ Se.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ Se.createElement("path", {
  fillRule: "evenodd",
  d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
  clipRule: "evenodd"
})), E_ = /* @__PURE__ */ Se.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ Se.createElement("path", {
  fillRule: "evenodd",
  d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
  clipRule: "evenodd"
})), N_ = /* @__PURE__ */ Se.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ Se.createElement("path", {
  fillRule: "evenodd",
  d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
  clipRule: "evenodd"
})), C_ = /* @__PURE__ */ Se.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 20 20",
  fill: "currentColor",
  height: "20",
  width: "20"
}, /* @__PURE__ */ Se.createElement("path", {
  fillRule: "evenodd",
  d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
  clipRule: "evenodd"
})), T_ = /* @__PURE__ */ Se.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: "12",
  height: "12",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /* @__PURE__ */ Se.createElement("line", {
  x1: "18",
  y1: "6",
  x2: "6",
  y2: "18"
}), /* @__PURE__ */ Se.createElement("line", {
  x1: "6",
  y1: "6",
  x2: "18",
  y2: "18"
})), __ = () => {
  const [t, a] = Se.useState(document.hidden);
  return Se.useEffect(() => {
    const s = () => {
      a(document.hidden);
    };
    return document.addEventListener("visibilitychange", s), () => window.removeEventListener("visibilitychange", s);
  }, []), t;
};
let fh = 1;
class R_ {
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
      const { message: i, ...o } = a, u = typeof a?.id == "number" || ((s = a.id) == null ? void 0 : s.length) > 0 ? a.id : fh++, f = this.toasts.find((y) => y.id === u), m = a.dismissible === void 0 ? !0 : a.dismissible;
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
        ], Se.isValidElement(p))
          u = !1, this.create({
            id: i,
            type: "default",
            message: p
          });
        else if (A_(p) && !p.ok) {
          u = !1;
          const v = typeof s.error == "function" ? await s.error(`HTTP error! status: ${p.status}`) : s.error, w = typeof s.description == "function" ? await s.description(`HTTP error! status: ${p.status}`) : s.description, j = typeof v == "object" && !Se.isValidElement(v) ? v : {
            message: v
          };
          this.create({
            id: i,
            type: "error",
            description: w,
            ...j
          });
        } else if (p instanceof Error) {
          u = !1;
          const v = typeof s.error == "function" ? await s.error(p) : s.error, w = typeof s.description == "function" ? await s.description(p) : s.description, j = typeof v == "object" && !Se.isValidElement(v) ? v : {
            message: v
          };
          this.create({
            id: i,
            type: "error",
            description: w,
            ...j
          });
        } else if (s.success !== void 0) {
          u = !1;
          const v = typeof s.success == "function" ? await s.success(p) : s.success, w = typeof s.description == "function" ? await s.description(p) : s.description, j = typeof v == "object" && !Se.isValidElement(v) ? v : {
            message: v
          };
          this.create({
            id: i,
            type: "success",
            description: w,
            ...j
          });
        }
      }).catch(async (p) => {
        if (f = [
          "reject",
          p
        ], s.error !== void 0) {
          u = !1;
          const b = typeof s.error == "function" ? await s.error(p) : s.error, v = typeof s.description == "function" ? await s.description(p) : s.description, S = typeof b == "object" && !Se.isValidElement(b) ? b : {
            message: b
          };
          this.create({
            id: i,
            type: "error",
            description: v,
            ...S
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
      const i = s?.id || fh++;
      return this.create({
        jsx: a(i),
        id: i,
        ...s
      }), i;
    }, this.getActiveToasts = () => this.toasts.filter((a) => !this.dismissedToasts.has(a.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}
const An = new R_(), M_ = (t, a) => {
  const s = a?.id || fh++;
  return An.addToast({
    title: t,
    ...a,
    id: s
  }), s;
}, A_ = (t) => t && typeof t == "object" && "ok" in t && typeof t.ok == "boolean" && "status" in t && typeof t.status == "number", k_ = M_, D_ = () => An.toasts, z_ = () => An.getActiveToasts(), pn = Object.assign(k_, {
  success: An.success,
  info: An.info,
  warning: An.warning,
  error: An.error,
  custom: An.custom,
  message: An.message,
  promise: An.promise,
  dismiss: An.dismiss,
  loading: An.loading
}, {
  getHistory: D_,
  getToasts: z_
});
b_("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Qo(t) {
  return t.label !== void 0;
}
const O_ = 3, L_ = "24px", $_ = "16px", l0 = 4e3, U_ = 356, I_ = 14, B_ = 45, V_ = 200;
function xa(...t) {
  return t.filter(Boolean).join(" ");
}
function q_(t) {
  const [a, s] = t.split("-"), i = [];
  return a && i.push(a), s && i.push(s), i;
}
const H_ = (t) => {
  var a, s, i, o, u, f, m, y, p;
  const { invert: b, toast: v, unstyled: w, interacting: S, setHeights: j, visibleToasts: E, heights: M, index: T, toasts: O, expanded: R, removeToast: C, defaultRichColors: P, closeButton: K, style: J, cancelButtonStyle: D, actionButtonStyle: B, className: z = "", descriptionClassName: G = "", duration: ee, position: Q, gap: Z, expandByDefault: ne, classNames: A, icons: $, closeButtonAriaLabel: U = "Close toast" } = t, [te, fe] = Se.useState(null), [k, ae] = Se.useState(null), [F, q] = Se.useState(!1), [I, re] = Se.useState(!1), [ue, ve] = Se.useState(!1), [_e, st] = Se.useState(!1), [Ce, Ze] = Se.useState(!1), [$e, Pe] = Se.useState(0), [sn, Ot] = Se.useState(0), je = Se.useRef(v.duration || ee || l0), Ge = Se.useRef(null), it = Se.useRef(null), Ct = T === 0, Mt = T + 1 <= E, Ye = v.type, St = v.dismissible !== !1, ht = v.className || "", Ee = v.descriptionClassName || "", De = Se.useMemo(() => M.findIndex((Ve) => Ve.toastId === v.id) || 0, [
    M,
    v.id
  ]), He = Se.useMemo(() => {
    var Ve;
    return (Ve = v.closeButton) != null ? Ve : K;
  }, [
    v.closeButton,
    K
  ]), Je = Se.useMemo(() => v.duration || ee || l0, [
    v.duration,
    ee
  ]), dt = Se.useRef(0), yt = Se.useRef(0), ln = Se.useRef(0), jn = Se.useRef(null), [gn, Ht] = Q.split("-"), At = Se.useMemo(() => M.reduce((Ve, ct, W) => W >= De ? Ve : Ve + ct.height, 0), [
    M,
    De
  ]), Ut = __(), ia = v.invert || b, Dn = Ye === "loading";
  yt.current = Se.useMemo(() => De * Z + At, [
    De,
    At
  ]), Se.useEffect(() => {
    je.current = Je;
  }, [
    Je
  ]), Se.useEffect(() => {
    q(!0);
  }, []), Se.useEffect(() => {
    const Ve = it.current;
    if (Ve) {
      const ct = Ve.getBoundingClientRect().height;
      return Ot(ct), j((W) => [
        {
          toastId: v.id,
          height: ct,
          position: v.position
        },
        ...W
      ]), () => j((W) => W.filter((ge) => ge.toastId !== v.id));
    }
  }, [
    j,
    v.id
  ]), Se.useLayoutEffect(() => {
    if (!F) return;
    const Ve = it.current, ct = Ve.style.height;
    Ve.style.height = "auto";
    const W = Ve.getBoundingClientRect().height;
    Ve.style.height = ct, Ot(W), j((ge) => ge.find((Me) => Me.toastId === v.id) ? ge.map((Me) => Me.toastId === v.id ? {
      ...Me,
      height: W
    } : Me) : [
      {
        toastId: v.id,
        height: W,
        position: v.position
      },
      ...ge
    ]);
  }, [
    F,
    v.title,
    v.description,
    j,
    v.id,
    v.jsx,
    v.action,
    v.cancel
  ]);
  const un = Se.useCallback(() => {
    re(!0), Pe(yt.current), j((Ve) => Ve.filter((ct) => ct.toastId !== v.id)), setTimeout(() => {
      C(v);
    }, V_);
  }, [
    v,
    C,
    j,
    yt
  ]);
  Se.useEffect(() => {
    if (v.promise && Ye === "loading" || v.duration === 1 / 0 || v.type === "loading") return;
    let Ve;
    return R || S || Ut ? (() => {
      if (ln.current < dt.current) {
        const ge = (/* @__PURE__ */ new Date()).getTime() - dt.current;
        je.current = je.current - ge;
      }
      ln.current = (/* @__PURE__ */ new Date()).getTime();
    })() : (() => {
      je.current !== 1 / 0 && (dt.current = (/* @__PURE__ */ new Date()).getTime(), Ve = setTimeout(() => {
        v.onAutoClose == null || v.onAutoClose.call(v, v), un();
      }, je.current));
    })(), () => clearTimeout(Ve);
  }, [
    R,
    S,
    v,
    Ye,
    Ut,
    un
  ]), Se.useEffect(() => {
    v.delete && (un(), v.onDismiss == null || v.onDismiss.call(v, v));
  }, [
    un,
    v.delete
  ]);
  function vn() {
    var Ve;
    if ($?.loading) {
      var ct;
      return /* @__PURE__ */ Se.createElement("div", {
        className: xa(A?.loader, v == null || (ct = v.classNames) == null ? void 0 : ct.loader, "sonner-loader"),
        "data-visible": Ye === "loading"
      }, $.loading);
    }
    return /* @__PURE__ */ Se.createElement(w_, {
      className: xa(A?.loader, v == null || (Ve = v.classNames) == null ? void 0 : Ve.loader),
      visible: Ye === "loading"
    });
  }
  const It = v.icon || $?.[Ye] || x_(Ye);
  var an, Ft;
  return /* @__PURE__ */ Se.createElement("li", {
    tabIndex: 0,
    ref: it,
    className: xa(z, ht, A?.toast, v == null || (a = v.classNames) == null ? void 0 : a.toast, A?.default, A?.[Ye], v == null || (s = v.classNames) == null ? void 0 : s[Ye]),
    "data-sonner-toast": "",
    "data-rich-colors": (an = v.richColors) != null ? an : P,
    "data-styled": !(v.jsx || v.unstyled || w),
    "data-mounted": F,
    "data-promise": !!v.promise,
    "data-swiped": Ce,
    "data-removed": I,
    "data-visible": Mt,
    "data-y-position": gn,
    "data-x-position": Ht,
    "data-index": T,
    "data-front": Ct,
    "data-swiping": ue,
    "data-dismissible": St,
    "data-type": Ye,
    "data-invert": ia,
    "data-swipe-out": _e,
    "data-swipe-direction": k,
    "data-expanded": !!(R || ne && F),
    "data-testid": v.testId,
    style: {
      "--index": T,
      "--toasts-before": T,
      "--z-index": O.length - T,
      "--offset": `${I ? $e : yt.current}px`,
      "--initial-height": ne ? "auto" : `${sn}px`,
      ...J,
      ...v.style
    },
    onDragEnd: () => {
      ve(!1), fe(null), jn.current = null;
    },
    onPointerDown: (Ve) => {
      Ve.button !== 2 && (Dn || !St || (Ge.current = /* @__PURE__ */ new Date(), Pe(yt.current), Ve.target.setPointerCapture(Ve.pointerId), Ve.target.tagName !== "BUTTON" && (ve(!0), jn.current = {
        x: Ve.clientX,
        y: Ve.clientY
      })));
    },
    onPointerUp: () => {
      var Ve, ct, W;
      if (_e || !St) return;
      jn.current = null;
      const ge = Number(((Ve = it.current) == null ? void 0 : Ve.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0), Ue = Number(((ct = it.current) == null ? void 0 : ct.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0), Me = (/* @__PURE__ */ new Date()).getTime() - ((W = Ge.current) == null ? void 0 : W.getTime()), oe = te === "x" ? ge : Ue, Ne = Math.abs(oe) / Me;
      if (Math.abs(oe) >= B_ || Ne > 0.11) {
        Pe(yt.current), v.onDismiss == null || v.onDismiss.call(v, v), ae(te === "x" ? ge > 0 ? "right" : "left" : Ue > 0 ? "down" : "up"), un(), st(!0);
        return;
      } else {
        var xe, _;
        (xe = it.current) == null || xe.style.setProperty("--swipe-amount-x", "0px"), (_ = it.current) == null || _.style.setProperty("--swipe-amount-y", "0px");
      }
      Ze(!1), ve(!1), fe(null);
    },
    onPointerMove: (Ve) => {
      var ct, W, ge;
      if (!jn.current || !St || ((ct = window.getSelection()) == null ? void 0 : ct.toString().length) > 0) return;
      const Me = Ve.clientY - jn.current.y, oe = Ve.clientX - jn.current.x;
      var Ne;
      const xe = (Ne = t.swipeDirections) != null ? Ne : q_(Q);
      !te && (Math.abs(oe) > 1 || Math.abs(Me) > 1) && fe(Math.abs(oe) > Math.abs(Me) ? "x" : "y");
      let _ = {
        x: 0,
        y: 0
      };
      const V = (Y) => 1 / (1.5 + Math.abs(Y) / 20);
      if (te === "y") {
        if (xe.includes("top") || xe.includes("bottom"))
          if (xe.includes("top") && Me < 0 || xe.includes("bottom") && Me > 0)
            _.y = Me;
          else {
            const Y = Me * V(Me);
            _.y = Math.abs(Y) < Math.abs(Me) ? Y : Me;
          }
      } else if (te === "x" && (xe.includes("left") || xe.includes("right")))
        if (xe.includes("left") && oe < 0 || xe.includes("right") && oe > 0)
          _.x = oe;
        else {
          const Y = oe * V(oe);
          _.x = Math.abs(Y) < Math.abs(oe) ? Y : oe;
        }
      (Math.abs(_.x) > 0 || Math.abs(_.y) > 0) && Ze(!0), (W = it.current) == null || W.style.setProperty("--swipe-amount-x", `${_.x}px`), (ge = it.current) == null || ge.style.setProperty("--swipe-amount-y", `${_.y}px`);
    }
  }, He && !v.jsx && Ye !== "loading" ? /* @__PURE__ */ Se.createElement("button", {
    "aria-label": U,
    "data-disabled": Dn,
    "data-close-button": !0,
    onClick: Dn || !St ? () => {
    } : () => {
      un(), v.onDismiss == null || v.onDismiss.call(v, v);
    },
    className: xa(A?.closeButton, v == null || (i = v.classNames) == null ? void 0 : i.closeButton)
  }, (Ft = $?.close) != null ? Ft : T_) : null, (Ye || v.icon || v.promise) && v.icon !== null && ($?.[Ye] !== null || v.icon) ? /* @__PURE__ */ Se.createElement("div", {
    "data-icon": "",
    className: xa(A?.icon, v == null || (o = v.classNames) == null ? void 0 : o.icon)
  }, v.promise || v.type === "loading" && !v.icon ? v.icon || vn() : null, v.type !== "loading" ? It : null) : null, /* @__PURE__ */ Se.createElement("div", {
    "data-content": "",
    className: xa(A?.content, v == null || (u = v.classNames) == null ? void 0 : u.content)
  }, /* @__PURE__ */ Se.createElement("div", {
    "data-title": "",
    className: xa(A?.title, v == null || (f = v.classNames) == null ? void 0 : f.title)
  }, v.jsx ? v.jsx : typeof v.title == "function" ? v.title() : v.title), v.description ? /* @__PURE__ */ Se.createElement("div", {
    "data-description": "",
    className: xa(G, Ee, A?.description, v == null || (m = v.classNames) == null ? void 0 : m.description)
  }, typeof v.description == "function" ? v.description() : v.description) : null), /* @__PURE__ */ Se.isValidElement(v.cancel) ? v.cancel : v.cancel && Qo(v.cancel) ? /* @__PURE__ */ Se.createElement("button", {
    "data-button": !0,
    "data-cancel": !0,
    style: v.cancelButtonStyle || D,
    onClick: (Ve) => {
      Qo(v.cancel) && St && (v.cancel.onClick == null || v.cancel.onClick.call(v.cancel, Ve), un());
    },
    className: xa(A?.cancelButton, v == null || (y = v.classNames) == null ? void 0 : y.cancelButton)
  }, v.cancel.label) : null, /* @__PURE__ */ Se.isValidElement(v.action) ? v.action : v.action && Qo(v.action) ? /* @__PURE__ */ Se.createElement("button", {
    "data-button": !0,
    "data-action": !0,
    style: v.actionButtonStyle || B,
    onClick: (Ve) => {
      Qo(v.action) && (v.action.onClick == null || v.action.onClick.call(v.action, Ve), !Ve.defaultPrevented && un());
    },
    className: xa(A?.actionButton, v == null || (p = v.classNames) == null ? void 0 : p.actionButton)
  }, v.action.label) : null);
};
function o0() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const t = document.documentElement.getAttribute("dir");
  return t === "auto" || !t ? window.getComputedStyle(document.documentElement).direction : t;
}
function F_(t, a) {
  const s = {};
  return [
    t,
    a
  ].forEach((i, o) => {
    const u = o === 1, f = u ? "--mobile-offset" : "--offset", m = u ? $_ : L_;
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
const P_ = /* @__PURE__ */ Se.forwardRef(function(a, s) {
  const { id: i, invert: o, position: u = "bottom-right", hotkey: f = [
    "altKey",
    "KeyT"
  ], expand: m, closeButton: y, className: p, offset: b, mobileOffset: v, theme: w = "light", richColors: S, duration: j, style: E, visibleToasts: M = O_, toastOptions: T, dir: O = o0(), gap: R = I_, icons: C, containerAriaLabel: P = "Notifications" } = a, [K, J] = Se.useState([]), D = Se.useMemo(() => i ? K.filter((F) => F.toasterId === i) : K.filter((F) => !F.toasterId), [
    K,
    i
  ]), B = Se.useMemo(() => Array.from(new Set([
    u
  ].concat(D.filter((F) => F.position).map((F) => F.position)))), [
    D,
    u
  ]), [z, G] = Se.useState([]), [ee, Q] = Se.useState(!1), [Z, ne] = Se.useState(!1), [A, $] = Se.useState(w !== "system" ? w : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), U = Se.useRef(null), te = f.join("+").replace(/Key/g, "").replace(/Digit/g, ""), fe = Se.useRef(null), k = Se.useRef(!1), ae = Se.useCallback((F) => {
    J((q) => {
      var I;
      return (I = q.find((re) => re.id === F.id)) != null && I.delete || An.dismiss(F.id), q.filter(({ id: re }) => re !== F.id);
    });
  }, []);
  return Se.useEffect(() => An.subscribe((F) => {
    if (F.dismiss) {
      requestAnimationFrame(() => {
        J((q) => q.map((I) => I.id === F.id ? {
          ...I,
          delete: !0
        } : I));
      });
      return;
    }
    setTimeout(() => {
      y_.flushSync(() => {
        J((q) => {
          const I = q.findIndex((re) => re.id === F.id);
          return I !== -1 ? [
            ...q.slice(0, I),
            {
              ...q[I],
              ...F
            },
            ...q.slice(I + 1)
          ] : [
            F,
            ...q
          ];
        });
      });
    });
  }), [
    K
  ]), Se.useEffect(() => {
    if (w !== "system") {
      $(w);
      return;
    }
    if (w === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? $("dark") : $("light")), typeof window > "u") return;
    const F = window.matchMedia("(prefers-color-scheme: dark)");
    try {
      F.addEventListener("change", ({ matches: q }) => {
        $(q ? "dark" : "light");
      });
    } catch {
      F.addListener(({ matches: I }) => {
        try {
          $(I ? "dark" : "light");
        } catch (re) {
          console.error(re);
        }
      });
    }
  }, [
    w
  ]), Se.useEffect(() => {
    K.length <= 1 && Q(!1);
  }, [
    K
  ]), Se.useEffect(() => {
    const F = (q) => {
      var I;
      if (f.every((ve) => q[ve] || q.code === ve)) {
        var ue;
        Q(!0), (ue = U.current) == null || ue.focus();
      }
      q.code === "Escape" && (document.activeElement === U.current || (I = U.current) != null && I.contains(document.activeElement)) && Q(!1);
    };
    return document.addEventListener("keydown", F), () => document.removeEventListener("keydown", F);
  }, [
    f
  ]), Se.useEffect(() => {
    if (U.current)
      return () => {
        fe.current && (fe.current.focus({
          preventScroll: !0
        }), fe.current = null, k.current = !1);
      };
  }, [
    U.current
  ]), // Remove item from normal navigation flow, only available via hotkey
  /* @__PURE__ */ Se.createElement("section", {
    ref: s,
    "aria-label": `${P} ${te}`,
    tabIndex: -1,
    "aria-live": "polite",
    "aria-relevant": "additions text",
    "aria-atomic": "false",
    suppressHydrationWarning: !0
  }, B.map((F, q) => {
    var I;
    const [re, ue] = F.split("-");
    return D.length ? /* @__PURE__ */ Se.createElement("ol", {
      key: F,
      dir: O === "auto" ? o0() : O,
      tabIndex: -1,
      ref: U,
      className: p,
      "data-sonner-toaster": !0,
      "data-sonner-theme": A,
      "data-y-position": re,
      "data-x-position": ue,
      style: {
        "--front-toast-height": `${((I = z[0]) == null ? void 0 : I.height) || 0}px`,
        "--width": `${U_}px`,
        "--gap": `${R}px`,
        ...E,
        ...F_(b, v)
      },
      onBlur: (ve) => {
        k.current && !ve.currentTarget.contains(ve.relatedTarget) && (k.current = !1, fe.current && (fe.current.focus({
          preventScroll: !0
        }), fe.current = null));
      },
      onFocus: (ve) => {
        ve.target instanceof HTMLElement && ve.target.dataset.dismissible === "false" || k.current || (k.current = !0, fe.current = ve.relatedTarget);
      },
      onMouseEnter: () => Q(!0),
      onMouseMove: () => Q(!0),
      onMouseLeave: () => {
        Z || Q(!1);
      },
      onDragEnd: () => Q(!1),
      onPointerDown: (ve) => {
        ve.target instanceof HTMLElement && ve.target.dataset.dismissible === "false" || ne(!0);
      },
      onPointerUp: () => ne(!1)
    }, D.filter((ve) => !ve.position && q === 0 || ve.position === F).map((ve, _e) => {
      var st, Ce;
      return /* @__PURE__ */ Se.createElement(H_, {
        key: ve.id,
        icons: C,
        index: _e,
        toast: ve,
        defaultRichColors: S,
        duration: (st = T?.duration) != null ? st : j,
        className: T?.className,
        descriptionClassName: T?.descriptionClassName,
        invert: o,
        visibleToasts: M,
        closeButton: (Ce = T?.closeButton) != null ? Ce : y,
        interacting: Z,
        position: F,
        style: T?.style,
        unstyled: T?.unstyled,
        classNames: T?.classNames,
        cancelButtonStyle: T?.cancelButtonStyle,
        actionButtonStyle: T?.actionButtonStyle,
        closeButtonAriaLabel: T?.closeButtonAriaLabel,
        removeToast: ae,
        toasts: D.filter((Ze) => Ze.position == ve.position),
        heights: z.filter((Ze) => Ze.position == ve.position),
        setHeights: G,
        expandByDefault: m,
        gap: R,
        expanded: ee,
        swipeDirections: a.swipeDirections
      });
    })) : null;
  }));
}), c0 = 32, u0 = -30, d0 = -6, f0 = 0.5, h0 = 2, m0 = -24, p0 = 24, g0 = -12, v0 = 12, y0 = -12, b0 = 12, x0 = -60, S0 = -20;
class ni extends Error {
  constructor(a, s) {
    super(s), this.currentDigest = a, this.name = "StaleDigestError";
  }
}
async function $1(t, a, s, i = {}) {
  const o = `/voice-assets/${encodeURIComponent(t)}/edit?deploymentId=${encodeURIComponent(a)}`, u = `${sa}${o}`, f = await fetch(u, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(s),
    ...i.signal ? { signal: i.signal } : {}
  });
  if (f.status === 409) {
    const m = await f.json().catch(() => null), y = m?.error?.current_digest ?? "", p = m?.error?.message ?? "Edit chain has changed in another tab. Reload to continue.";
    throw new ni(y, p);
  }
  if (!f.ok)
    throw new Error(await Jc(f, "apply"));
  return await f.json();
}
async function G_(t, a, s, i, o = {}) {
  const u = `/deployments/${encodeURIComponent(t)}/runs/${encodeURIComponent(a)}/utterances/${encodeURIComponent(s)}/edit`, f = `${sa}${u}`, m = await fetch(f, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(i),
    ...o.signal ? { signal: o.signal } : {}
  });
  if (m.status === 409) {
    const y = await m.json().catch(() => null), p = y?.error?.current_digest ?? "", b = y?.error?.message ?? "Edit chain has changed in another tab. Reload to continue.";
    throw new ni(p, b);
  }
  if (!m.ok)
    throw new Error(await Jc(m, "apply"));
  return await m.json();
}
async function Y_(t, a, s = {}) {
  const i = `${sa}/voice-assets/${encodeURIComponent(t)}/edit?deploymentId=${encodeURIComponent(a)}`, o = await fetch(i, {
    method: "DELETE",
    ...s.signal ? { signal: s.signal } : {}
  });
  if (!o.ok && o.status !== 204)
    throw new Error(`clear edit failed: ${o.status}`);
}
async function K_(t, a, s, i = {}) {
  const o = `${sa}/voice-assets/${encodeURIComponent(t)}/edit/preview?deploymentId=${encodeURIComponent(a)}`, u = await fetch(o, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "audio/wav, audio/mpeg" },
    body: JSON.stringify({ chain: s }),
    ...i.signal ? { signal: i.signal } : {}
  });
  if (!u.ok)
    throw new Error(await Jc(u, "preview"));
  return u.blob();
}
async function jc(t, a, s, i = 50, o = {}) {
  const u = `${sa}/audit/${encodeURIComponent(a)}/${encodeURIComponent(s)}?deploymentId=${encodeURIComponent(t)}&limit=${encodeURIComponent(String(i))}`, f = await fetch(u, {
    method: "GET",
    headers: { accept: "application/json" },
    ...o.signal ? { signal: o.signal } : {}
  });
  if (!f.ok)
    throw new Error(await Jc(f, "audit fetch"));
  return await f.json();
}
function kn() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 26).toUpperCase();
}
function U1(t, a) {
  if (t.version !== 1)
    return { message: "Unsupported chain version." };
  if (t.ops.length > c0)
    return {
      message: `Chain exceeds the maximum of ${c0} operations.`
    };
  for (const s of t.ops) {
    const i = X_(s, a);
    if (i) return i;
  }
  return null;
}
function X_(t, a) {
  switch (t.mode) {
    case "trim":
    case "crop":
    case "mute":
      return Q_(t.id, t.start_ms, t.end_ms, a);
    case "normalize":
      return t.target_lufs < u0 || t.target_lufs > d0 ? {
        opId: t.id,
        message: `Normalize target must be between ${u0} and ${d0} LUFS.`
      } : null;
    case "speed":
      return t.factor < f0 || t.factor > h0 ? {
        opId: t.id,
        message: `Speed factor must be between ${f0}× and ${h0}×.`
      } : null;
    case "fade_in":
    case "fade_out":
      return t.duration_ms < 1 ? { opId: t.id, message: "Fade duration must be at least 1 ms." } : null;
    case "gain":
      return t.gain_db < m0 || t.gain_db > p0 ? {
        opId: t.id,
        message: `Volume must be between ${m0} and ${p0} dB.`
      } : null;
    case "eq3":
      for (const [s, i] of [
        ["low_db", t.low_db],
        ["mid_db", t.mid_db],
        ["high_db", t.high_db]
      ])
        if (i < g0 || i > v0)
          return {
            opId: t.id,
            message: `EQ ${s} must be between ${g0} and ${v0} dB.`
          };
      return null;
    case "pitch_shift":
      return t.semitones < y0 || t.semitones > b0 ? {
        opId: t.id,
        message: `Pitch must be between ${y0} and ${b0} semitones.`
      } : null;
    case "silence_strip":
      return t.threshold_db < x0 || t.threshold_db > S0 ? {
        opId: t.id,
        message: `Silence threshold must be between ${x0} and ${S0} dB.`
      } : null;
    default:
      return {
        message: "Unknown edit op mode in chain — refusing to apply."
      };
  }
}
function Q_(t, a, s, i) {
  return a < 0 ? { opId: t, message: "Start must be ≥ 0 ms." } : s <= a ? { opId: t, message: "End must be greater than start." } : i > 0 && s > i ? { opId: t, message: "End extends past source duration." } : null;
}
async function Jc(t, a) {
  const s = await t.json().catch(() => null);
  return s?.error?.message ?? s?.message ?? `${a} failed: ${t.status}`;
}
function hh(t) {
  return typeof t == "number" && Number.isFinite(t) && t > 0;
}
var Z_ = "g5r6d10", J_ = "g5r6d11", W_ = "g5r6d12", eR = "g5r6d13", tR = "g5r6d14", nR = "g5r6d15", aR = "g5r6d1a", rR = "g5r6d1b", sR = "g5r6d1c", iR = "g5r6d1d", lR = "g5r6d1e", oR = "g5r6d1g", cR = "g5r6d1h", uR = "g5r6d1i", dR = "g5r6d1j", fR = "g5r6d1k", hR = "g5r6d1l", mR = "g5r6d1m", pR = "g5r6d1n", gR = "g5r6d1o", w0 = "g5r6d1p", vR = "g5r6d1q", yR = "g5r6d1r", bR = "g5r6d1s", xR = "g5r6d1t", SR = "g5r6d1u", j0 = "g5r6d1v", E0 = "g5r6d1w", wR = "g5r6d1x", jR = "g5r6d1y", wr = "g5r6d1z", ER = "g5r6d110", N0 = "g5r6d111", NR = "g5r6d112", CR = "g5r6d113", vr = "g5r6d114", TR = "g5r6d119", _R = "a6ki8u0", RR = "a6ki8u1", MR = "a6ki8u2", AR = "a6ki8u3", kR = "a6ki8u4", DR = "a6ki8u5", zR = "a6ki8u6", Tf = "a6ki8u7", OR = "a6ki8u8", LR = "a6ki8u9", $R = "a6ki8ua", UR = "a6ki8ub", IR = "a6ki8uc", BR = "a6ki8ud", VR = "a6ki8ue", qR = "a6ki8uf", HR = "a6ki8ug", FR = "a6ki8uh", PR = "_1lguv7x0", GR = "_1lguv7x1", YR = "_1lguv7x2", KR = "_1lguv7x3", XR = "_1lguv7x4", C0 = "_1lguv7x5", QR = "_1lguv7x6", ZR = "_1lguv7x7", JR = "_1lguv7x8", WR = "_1lguv7x9", eM = "_1lguv7xa", tM = "_1lguv7xb", nM = "_1lguv7xc", T0 = "_1lguv7xd", aM = "_1lguv7xe", rM = "_1lguv7xf", sM = "_1lguv7xg", iM = "_1lguv7xh", I1 = { primary: "_4ydn541 _4ydn540", secondary: "_4ydn542 _4ydn540", ghost: "_4ydn543 _4ydn540", danger: "_4ydn544 _4ydn540", warning: "_4ydn545 _4ydn540" }, B1 = { xs: "_4ydn546", sm: "_4ydn547", md: "_4ydn548", lg: "_4ydn549" }, lM = { xs: "_4ydn54a", sm: "_4ydn54b", md: "_4ydn54c", lg: "_4ydn54d" }, oM = "_4ydn54f";
function Xe({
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
    I1[t],
    B1[a],
    o ? lM[a] : null,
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
        i ? /* @__PURE__ */ c.jsx("span", { className: oM, "aria-hidden": "true" }) : null,
        f
      ]
    }
  );
}
const cM = 28;
function uM(t) {
  if (!t) return 1;
  let a = 0;
  for (let s = 0; s < Math.min(t.length, 12); s++)
    a = a * 33 + t.charCodeAt(s) >>> 0;
  return a || 1;
}
function dM(t, a) {
  const s = new Array(a);
  let i = t;
  for (let o = 0; o < a; o++) {
    i = (i * 9301 + 49297) % 233280;
    const u = i / 233280, f = Math.min(1, o / 6, (a - o) / 6);
    s[o] = Math.max(0.18, f * (0.32 + u * 0.68));
  }
  return s;
}
function fM(t) {
  if (t == null) return "—";
  const a = Math.max(0, Math.round(t / 1e3)), s = Math.floor(a / 60), i = a % 60;
  return `${s}:${i.toString().padStart(2, "0")}`;
}
function hM(t) {
  return t ? `${(t / 1e3).toFixed(t % 1e3 === 0 ? 0 : 1)} kHz` : "—";
}
function mM({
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
  const [b, v] = g.useState(!1), [w, S] = g.useState(t.displayName), [j, E] = g.useState(!1), [M, T] = g.useState(t.displayName), O = g.useRef(null), R = g.useRef(null), C = g.useMemo(() => uM(t.contentSha256), [t.contentSha256]), P = g.useMemo(() => dM(C, cM), [C]), K = g.useMemo(() => HT(t), [t]);
  g.useEffect(() => {
    S(t.displayName);
  }, [t.displayName]), g.useEffect(() => {
    const Q = O.current;
    Q && (i && K ? Q.play().catch(() => {
    }) : (Q.pause(), Q.currentTime = 0));
  }, [i, K]);
  const J = async () => {
    const Q = w.trim();
    if (!Q || Q === t.displayName) {
      v(!1), S(t.displayName);
      return;
    }
    try {
      await u(Q);
    } finally {
      v(!1);
    }
  }, D = () => {
    T(t.displayName), E(!0);
  }, B = () => {
    const Q = M.trim();
    if (!Q) {
      R.current?.focus();
      return;
    }
    E(!1), y?.(Q);
  }, z = () => {
    E(!1);
  }, G = () => {
    M.trim() ? B() : z();
  }, ee = `${fM(t.durationMs)} · ${hM(t.sampleRate)}`;
  return /* @__PURE__ */ c.jsxs("article", { className: PR, "data-playing": i ? "true" : "false", children: [
    /* @__PURE__ */ c.jsxs("header", { className: GR, children: [
      /* @__PURE__ */ c.jsx("span", { className: YR, "data-kind": a, "aria-hidden": "true", children: a === "upload" ? "▣" : "★" }),
      /* @__PURE__ */ c.jsxs("div", { className: KR, children: [
        b ? /* @__PURE__ */ c.jsx(
          "input",
          {
            className: C0,
            value: w,
            autoFocus: !0,
            onChange: (Q) => S(Q.target.value),
            onBlur: () => {
              J();
            },
            onKeyDown: (Q) => {
              Q.key === "Enter" ? (Q.preventDefault(), Q.currentTarget.blur()) : Q.key === "Escape" && (v(!1), S(t.displayName));
            },
            "aria-label": `Rename ${t.displayName}`
          }
        ) : /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: XR,
            onDoubleClick: () => v(!0),
            title: "Double-click to rename",
            children: t.displayName
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: QR, children: ee })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: ZR, "data-kind": a, children: a === "upload" ? "UPLOADED" : "PRESET" })
    ] }),
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: JR,
        "data-playing": i ? "true" : "false",
        disabled: K == null,
        title: K ? "Preview" : "Preview unavailable",
        onClick: o,
        "aria-label": i ? "Pause preview" : "Play preview",
        children: [
          /* @__PURE__ */ c.jsx("span", { className: WR, "aria-hidden": "true", children: i ? "❚❚" : "▶" }),
          /* @__PURE__ */ c.jsx("span", { className: eM, "aria-hidden": "true", children: P.map((Q, Z) => /* @__PURE__ */ c.jsx("span", { className: tM, style: { height: `${Math.round(Q * 100)}%` } }, Z)) })
        ]
      }
    ),
    /* @__PURE__ */ c.jsx("footer", { className: nM, children: j ? /* @__PURE__ */ c.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, width: "100%" }, children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          ref: R,
          className: C0,
          style: { flex: 1, minWidth: 0 },
          value: M,
          autoFocus: !0,
          placeholder: "Character name",
          onChange: (Q) => T(Q.target.value),
          onFocus: (Q) => Q.currentTarget.select(),
          onBlur: G,
          onKeyDown: (Q) => {
            Q.key === "Enter" ? (Q.preventDefault(), B()) : Q.key === "Escape" && z();
          },
          "aria-label": "New character name"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "ghost",
          size: "xs",
          iconOnly: !0,
          title: "Add character",
          "aria-label": "Confirm add character",
          onMouseDown: (Q) => Q.preventDefault(),
          onClick: B,
          children: "✓"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "ghost",
          size: "xs",
          iconOnly: !0,
          title: "Cancel",
          "aria-label": "Cancel add character",
          onMouseDown: (Q) => Q.preventDefault(),
          onClick: z,
          children: "✕"
        }
      )
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      s.length > 0 ? /* @__PURE__ */ c.jsxs("span", { className: T0, children: [
        /* @__PURE__ */ c.jsx("span", { children: "used by" }),
        s.map((Q) => /* @__PURE__ */ c.jsx(
          "span",
          {
            className: aM,
            style: { color: Q.color, borderColor: Q.color },
            children: Q.characterName
          },
          Q.characterName
        ))
      ] }) : /* @__PURE__ */ c.jsx("span", { className: T0, children: "unassigned" }),
      /* @__PURE__ */ c.jsxs("span", { className: rM, children: [
        y && /* @__PURE__ */ c.jsx(
          Xe,
          {
            variant: "ghost",
            size: "xs",
            iconOnly: !0,
            title: "Create character from this voice",
            "aria-label": "Create character from this voice",
            onClick: D,
            children: "＋"
          }
        ),
        /* @__PURE__ */ c.jsx(
          Xe,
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
          Xe,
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
          Xe,
          {
            variant: "ghost",
            size: "xs",
            iconOnly: !0,
            className: sM,
            title: "Delete",
            "aria-label": "Delete voice",
            onClick: m,
            children: "✕"
          }
        )
      ] })
    ] }) }),
    K && /* @__PURE__ */ c.jsx(
      "audio",
      {
        ref: O,
        src: K,
        preload: "none",
        className: iM,
        onEnded: p
      }
    )
  ] });
}
var pM = "_17eol302", gM = "_17eol303", vM = "_17eol304", yM = "_17eol305", bM = "_17eol306", xM = "_17eol307", Zo = "_17eol308", SM = "_17eol309", wM = "_17eol30a", jM = "_17eol30b", EM = "_17eol30c", NM = "_17eol30d", _0 = "_17eol30e", CM = "_17eol30g";
function TM() {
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
function _M(t) {
  const a = Math.max(0, Math.floor(t / 1e3)), s = Math.floor(a / 60), i = a % 60;
  return `${s}:${i.toString().padStart(2, "0")}`;
}
function RM({
  open: t,
  defaultName: a,
  onClose: s,
  onSubmit: i
}) {
  const [o, u] = g.useState("idle"), [f, m] = g.useState(null), [y, p] = g.useState(0), [b, v] = g.useState(null), [w, S] = g.useState(a), [j, E] = g.useState(!1), M = g.useRef(null), T = g.useRef(null), O = g.useRef([]), R = g.useRef(0), C = g.useRef(null), P = g.useRef(null), K = g.useRef({ mime: "audio/webm", ext: "webm" }), J = g.useRef(null), D = g.useRef(null), B = g.useRef(null);
  g.useEffect(() => {
    if (t)
      return B.current = document.activeElement ?? null, requestAnimationFrame(() => {
        J.current?.scrollIntoView({ behavior: "smooth", block: "center" }), D.current?.focus();
      }), () => {
        B.current?.focus?.();
      };
  }, [t]), g.useEffect(() => {
    if (!t) return;
    const $ = (U) => {
      U.key === "Escape" && s();
    };
    return window.addEventListener("keydown", $), () => window.removeEventListener("keydown", $);
  }, [t, s]);
  const z = g.useCallback(
    ($) => {
      if ($.key !== "Tab") return;
      const U = J.current;
      if (!U) return;
      const te = U.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (te.length === 0) return;
      const fe = te[0], k = te[te.length - 1], ae = document.activeElement;
      $.shiftKey ? (ae === fe || ae === U) && ($.preventDefault(), k.focus()) : ae === k && ($.preventDefault(), fe.focus());
    },
    []
  ), G = g.useCallback(() => {
    if (T.current) {
      for (const $ of T.current.getTracks()) $.stop();
      T.current = null;
    }
    C.current != null && (window.clearInterval(C.current), C.current = null);
  }, []), ee = g.useCallback(() => {
    G(), b && URL.revokeObjectURL(b), v(null), O.current = [], P.current = null, p(0), m(null), u("idle");
  }, [b, G]);
  if (g.useEffect(() => {
    t || (ee(), S(a));
  }, [t, a, ee]), g.useEffect(() => () => {
    G(), b && URL.revokeObjectURL(b);
  }, [b, G]), !t) return null;
  const Q = async () => {
    m(null), u("preparing");
    try {
      const $ = await navigator.mediaDevices.getUserMedia({ audio: !0 });
      T.current = $;
      const U = TM();
      K.current = U;
      const te = U.mime ? new MediaRecorder($, { mimeType: U.mime }) : new MediaRecorder($);
      M.current = te, O.current = [], te.ondataavailable = (fe) => {
        fe.data && fe.data.size > 0 && O.current.push(fe.data);
      }, te.onstop = () => {
        const fe = U.mime || "audio/webm", k = new Blob(O.current, { type: fe }), ae = new File([k], `${w || a || "recording"}.${U.ext}`, {
          type: fe
        });
        P.current = ae;
        const F = URL.createObjectURL(k);
        v(F), u("ready"), G();
      }, te.start(), R.current = Date.now(), p(0), C.current = window.setInterval(() => {
        p(Date.now() - R.current);
      }, 200), u("recording");
    } catch ($) {
      const U = $ instanceof Error ? $.message : "could not access microphone";
      m(U), u(U.toLowerCase().includes("denied") ? "denied" : "error"), G();
    }
  }, Z = () => {
    const $ = M.current;
    $ && $.state !== "inactive" && $.stop(), C.current != null && (window.clearInterval(C.current), C.current = null);
  }, ne = async () => {
    const $ = P.current;
    if (!$) return;
    const U = (w || a).trim();
    if (!U) {
      m("Name cannot be empty");
      return;
    }
    E(!0);
    try {
      await i($, U), s();
    } catch (te) {
      m(te instanceof Error ? te.message : "upload failed");
    } finally {
      E(!1);
    }
  }, A = o === "recording" ? "REC" : o === "ready" ? "OK" : o === "preparing" ? "..." : "MIC";
  return /* @__PURE__ */ c.jsx("div", { className: pM, role: "presentation", onClick: s, children: /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: J,
      className: gM,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "mic-recorder-heading",
      onClick: ($) => $.stopPropagation(),
      onKeyDown: z,
      tabIndex: -1,
      children: [
        /* @__PURE__ */ c.jsx("h2", { id: "mic-recorder-heading", className: vM, children: "Record reference audio" }),
        /* @__PURE__ */ c.jsx("p", { className: yM, children: "Speak the reference line into your microphone. 4–30 seconds is recommended for clean conditioning." }),
        /* @__PURE__ */ c.jsx(
          "span",
          {
            className: bM,
            "data-state": o === "recording" ? "recording" : o === "ready" ? "ready" : "idle",
            "aria-hidden": "true",
            children: A
          }
        ),
        /* @__PURE__ */ c.jsx("div", { className: EM, "aria-live": "polite", children: _M(y) }),
        /* @__PURE__ */ c.jsxs("div", { className: xM, children: [
          (o === "idle" || o === "denied" || o === "error") && /* @__PURE__ */ c.jsxs(
            "button",
            {
              ref: D,
              type: "button",
              className: Zo,
              "data-tone": "danger",
              onClick: () => {
                Q();
              },
              children: [
                /* @__PURE__ */ c.jsx("span", { className: _0, "aria-hidden": "true" }),
                "Record"
              ]
            }
          ),
          o === "preparing" && /* @__PURE__ */ c.jsx("button", { type: "button", className: Zo, disabled: !0, children: "Starting…" }),
          o === "recording" && /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "button",
              className: Zo,
              "data-tone": "danger",
              "data-active": "true",
              onClick: Z,
              children: [
                /* @__PURE__ */ c.jsx("span", { className: _0, "aria-hidden": "true" }),
                "Stop"
              ]
            }
          ),
          o === "ready" && /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              className: Zo,
              onClick: () => {
                ee();
              },
              children: "↺ Re-record"
            }
          )
        ] }),
        b && /* @__PURE__ */ c.jsx("audio", { className: NM, src: b, controls: !0, preload: "auto" }),
        /* @__PURE__ */ c.jsxs("label", { className: SM, children: [
          /* @__PURE__ */ c.jsx("span", { children: "Voice name" }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              className: wM,
              value: w,
              onChange: ($) => S($.target.value),
              placeholder: a
            }
          )
        ] }),
        f && /* @__PURE__ */ c.jsx("div", { className: jM, children: f }),
        /* @__PURE__ */ c.jsxs("div", { className: CM, children: [
          /* @__PURE__ */ c.jsx(Xe, { variant: "ghost", size: "md", onClick: s, disabled: j, children: "Cancel" }),
          /* @__PURE__ */ c.jsx(
            Xe,
            {
              variant: "primary",
              size: "md",
              onClick: () => {
                ne();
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
function MM({
  deploymentId: t,
  voiceAssets: a,
  mappings: s,
  characterColors: i,
  onVoiceAssetsChange: o,
  onCreateCharacterFromVoice: u
}) {
  const [f, m] = g.useState(""), [y, p] = g.useState("all"), [b, v] = g.useState(!1), [w, S] = g.useState(null), [j, E] = g.useState(!1), [M, T] = g.useState(!1), O = g.useRef(null), R = g.useCallback(
    (Z) => "upload",
    []
  ), C = g.useMemo(() => {
    const Z = f.trim().toLowerCase();
    return a.filter((ne) => {
      const A = R(ne);
      return !(y === "uploaded" && A !== "upload" || y === "preset" && A !== "preset" || Z && !ne.displayName.toLowerCase().includes(Z));
    });
  }, [a, f, y, R]), P = g.useMemo(
    () => a.filter((Z) => R(Z) === "upload").length,
    [a, R]
  ), K = g.useCallback(
    (Z) => {
      const ne = [], A = /* @__PURE__ */ new Set();
      for (const $ of s)
        $.speakerVoiceAssetId === Z && (A.has($.characterName) || (A.add($.characterName), ne.push({
          characterName: $.characterName,
          // audit-allow: hex — neon decorative palette per design lang
          color: i[$.characterName] ?? "#ba9eff"
        })));
      return ne;
    },
    [s, i]
  ), J = g.useCallback(
    async (Z) => {
      const ne = Array.from(Z).slice(0, 8);
      if (ne.length !== 0) {
        T(!0);
        try {
          const A = [];
          for (const $ of ne) {
            if (!$.type.startsWith("audio/") && !/\.(wav|mp3|flac|ogg|m4a|webm)$/i.test($.name)) {
              pn.error(`${$.name}: not an audio file`);
              continue;
            }
            const U = $.name.replace(/\.[^.]+$/, "");
            try {
              const te = await Ac(t, $, U, "speaker");
              A.push(te), pn.success(`Added ${te.displayName}`);
            } catch (te) {
              pn.error(te instanceof Error ? te.message : `${$.name}: upload failed`);
            }
          }
          A.length > 0 && o([...A, ...a]);
        } finally {
          T(!1);
        }
      }
    },
    [t, a, o]
  ), D = (Z) => {
    Z.preventDefault(), v(!1), Z.dataTransfer?.files && J(Z.dataTransfer.files);
  }, B = g.useCallback(async () => {
    const Z = window.prompt("Paste an audio URL (https://…)");
    if (Z)
      try {
        const ne = await fetch(Z);
        if (!ne.ok) throw new Error(`fetch failed: ${ne.status}`);
        const A = await ne.blob(), $ = Z.split("/").pop()?.split("?")[0] ?? "voice.wav", U = new File([A], $, { type: A.type || "audio/wav" });
        await J([U]);
      } catch (ne) {
        pn.error(ne instanceof Error ? ne.message : "could not fetch URL");
      }
  }, [J]), z = g.useCallback(
    async (Z, ne) => {
      try {
        const A = await qT(t, Z, ne);
        o(
          a.map(($) => $.voiceAssetId === Z ? A : $)
        ), pn.success(`Renamed to ${A.displayName}`);
      } catch (A) {
        pn.error(A instanceof Error ? A.message : "rename failed");
      }
    },
    [t, a, o]
  ), G = g.useCallback((Z) => {
    navigator.clipboard?.writeText ? (navigator.clipboard.writeText(Z), pn.success("Copied name")) : pn.error("Clipboard unavailable");
  }, []), ee = g.useCallback(
    async (Z) => {
      if (window.confirm(`Delete "${Z.displayName}"? Mappings using it will reset.`))
        try {
          await VT(t, Z.voiceAssetId), o(a.filter((A) => A.voiceAssetId !== Z.voiceAssetId)), pn.success(`Deleted ${Z.displayName}`);
        } catch (A) {
          pn.error(A instanceof Error ? A.message : "delete failed");
        }
    },
    [t, a, o]
  );
  return /* @__PURE__ */ c.jsxs("div", { className: _R, children: [
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: RR,
        "data-over": b ? "true" : "false",
        onDragOver: (Z) => {
          Z.preventDefault(), v(!0);
        },
        onDragLeave: () => v(!1),
        onDrop: D,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: MR, "aria-hidden": "true", children: "⇪" }),
          /* @__PURE__ */ c.jsxs("div", { className: AR, children: [
            /* @__PURE__ */ c.jsxs("div", { className: kR, children: [
              "Drop reference audio to add a voice",
              /* @__PURE__ */ c.jsx("span", { className: DR, children: ".wav · .mp3 · .flac · .ogg · 4–30s recommended" })
            ] }),
            /* @__PURE__ */ c.jsxs("div", { className: zR, children: [
              "or",
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: Tf,
                  onClick: () => O.current?.click(),
                  children: "browse files"
                }
              ),
              "·",
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: Tf,
                  onClick: () => {
                    B();
                  },
                  children: "paste URL"
                }
              ),
              "·",
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: Tf,
                  onClick: () => E(!0),
                  children: "record from mic"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            Xe,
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
              className: FR,
              onChange: (Z) => {
                Z.target.files && (J(Z.target.files), Z.target.value = "");
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: OR, children: [
      /* @__PURE__ */ c.jsxs("label", { className: LR, children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "⌕" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            className: $R,
            value: f,
            onChange: (Z) => m(Z.target.value),
            placeholder: "Search voices…",
            "aria-label": "Search voices"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: UR, role: "group", "aria-label": "Filter voices", children: [
        ["all", "All"],
        ["uploaded", "Uploaded"],
        ["preset", "Built-in"]
      ].map(([Z, ne]) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: IR,
          "data-active": y === Z ? "true" : "false",
          onClick: () => p(Z),
          children: ne
        },
        Z
      )) }),
      /* @__PURE__ */ c.jsxs("span", { className: qR, children: [
        /* @__PURE__ */ c.jsx("span", { className: HR, children: a.length }),
        " voices",
        /* @__PURE__ */ c.jsx("span", { children: "·" }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          P,
          " uploaded"
        ] })
      ] })
    ] }),
    C.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: VR, children: a.length === 0 ? "No voices yet. Drop audio above or record from your microphone." : "No voices match this filter." }) : /* @__PURE__ */ c.jsx("div", { className: BR, children: C.map((Z) => {
      const ne = R(Z);
      return /* @__PURE__ */ c.jsx(
        mM,
        {
          asset: Z,
          presentation: ne,
          usedBy: K(Z.voiceAssetId),
          isPlaying: w === Z.voiceAssetId,
          onTogglePlay: () => S((A) => A === Z.voiceAssetId ? null : Z.voiceAssetId),
          onPlaybackEnded: () => S(null),
          onRename: (A) => z(Z.voiceAssetId, A),
          onCopyName: () => G(Z.displayName),
          onDelete: ne === "upload" ? () => void ee(Z) : void 0,
          onCreateCharacter: u ? (A) => u(Z, A) : void 0
        },
        Z.voiceAssetId
      );
    }) }),
    /* @__PURE__ */ c.jsx(
      RM,
      {
        open: j,
        defaultName: `Take ${a.length + 1}`,
        onClose: () => E(!1),
        onSubmit: async (Z, ne) => {
          await Q(Z, ne);
        }
      }
    )
  ] });
  async function Q(Z, ne) {
    T(!0);
    try {
      const A = await Ac(t, Z, ne, "speaker");
      o([A, ...a]), pn.success(`Recorded ${A.displayName}`);
    } catch (A) {
      throw pn.error(A instanceof Error ? A.message : "upload failed"), A;
    } finally {
      T(!1);
    }
  }
}
async function AM(t) {
  return vt(`/presets?deploymentId=${encodeURIComponent(t)}`);
}
async function kM(t, a, s) {
  return vt("/presets", {
    method: "POST",
    body: JSON.stringify({ deploymentId: t, presetName: a, vector: s })
  });
}
async function DM(t, a) {
  await vt(
    `/presets/${a}?deploymentId=${encodeURIComponent(t)}`,
    { method: "DELETE" }
  );
}
var R0 = "_190jlds0", zM = "_190jlds1", OM = "_190jlds2", LM = "_190jlds3", $M = "_190jlds4", UM = "_190jlds5", IM = "_190jlds6", BM = "_190jlds7", VM = "_190jlds8", qM = "_190jlds9", M0 = "_190jldsa", HM = "_190jldsb", A0 = "_190jldsc", FM = "_190jldsd", PM = "_190jldse", GM = "_190jldsf";
function YM({
  deploymentId: t,
  targets: a,
  onRevertToIdentity: s,
  onRevertToChain: i,
  emptyHint: o
}) {
  const [u, f] = g.useState(() => Hs(a[0])), [m, y] = g.useState([]), [p, b] = g.useState(!1), [v, w] = g.useState(null), [S, j] = g.useState(!1), [E, M] = g.useState(null), T = g.useMemo(
    () => a.find((C) => Hs(C) === u) ?? a[0],
    [a, u]
  );
  g.useEffect(() => {
    a.length && (a.some((C) => Hs(C) === u) || f(Hs(a[0])));
  }, [a, u]), g.useEffect(() => {
    if (!T) {
      y([]);
      return;
    }
    let C = !1;
    return b(!0), w(null), jc(t, T.kind, T.id, 50).then((P) => {
      C || y(P.entries);
    }).catch((P) => {
      C || w(P instanceof Error ? P.message : "audit fetch failed");
    }).finally(() => {
      C || b(!1);
    }), () => {
      C = !0;
    };
  }, [t, T]);
  const O = g.useCallback(() => {
    if (!T) return;
    const C = {
      deploymentId: t,
      targetKind: T.kind,
      targetId: T.id,
      targetLabel: T.label,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      entries: m
    }, P = new Blob([JSON.stringify(C, null, 2)], {
      type: "application/json"
    }), K = URL.createObjectURL(P), J = document.createElement("a");
    J.href = K, J.download = `audit-${T.kind}-${T.id}-${Date.now()}.json`, document.body.appendChild(J), J.click(), document.body.removeChild(J), URL.revokeObjectURL(K);
  }, [t, m, T]), R = g.useCallback(async () => {
    if (!(!T || !s) && window.confirm(
      `Revert "${T.label}" to identity (no edits)? This will write a new audit entry.`
    )) {
      j(!0);
      try {
        await s(T);
        const C = await jc(t, T.kind, T.id, 50);
        y(C.entries);
      } catch (C) {
        w(C instanceof Error ? C.message : "revert failed");
      } finally {
        j(!1);
      }
    }
  }, [t, s, T]);
  return a.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: R0, children: /* @__PURE__ */ c.jsx("p", { className: A0, children: o ?? "Audit history surfaces here once a script is parsed and at least one cast member is mapped." }) }) : /* @__PURE__ */ c.jsxs("div", { className: R0, children: [
    /* @__PURE__ */ c.jsxs("header", { className: zM, children: [
      /* @__PURE__ */ c.jsxs("div", { className: OM, children: [
        /* @__PURE__ */ c.jsx("label", { htmlFor: "audit-target-select", className: M0, children: "Target" }),
        /* @__PURE__ */ c.jsx(
          "select",
          {
            id: "audit-target-select",
            className: LM,
            value: u,
            onChange: (C) => f(C.target.value),
            children: a.map((C) => /* @__PURE__ */ c.jsxs("option", { value: Hs(C), children: [
              C.kind === "voice_asset" ? "Voice asset" : "Utterance",
              " · ",
              C.label
            ] }, Hs(C)))
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: $M, children: [
        /* @__PURE__ */ c.jsx(
          Xe,
          {
            variant: "ghost",
            size: "sm",
            onClick: O,
            disabled: m.length === 0 || p,
            children: "Export JSON"
          }
        ),
        s && /* @__PURE__ */ c.jsx(
          Xe,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => void R(),
            disabled: S || !T,
            children: S ? "Reverting…" : "Revert to identity"
          }
        )
      ] })
    ] }),
    v && /* @__PURE__ */ c.jsx("div", { className: PM, children: v }),
    p && !v && /* @__PURE__ */ c.jsx("div", { className: GM, "aria-live": "polite", children: "Loading edit history…" }),
    !p && !v && m.length === 0 && /* @__PURE__ */ c.jsxs("p", { className: A0, children: [
      "No edits recorded for this target yet.",
      /* @__PURE__ */ c.jsx("br", {}),
      /* @__PURE__ */ c.jsx("span", { className: FM, children: "Apply a chain in the editor to populate the history." })
    ] }),
    !p && !v && m.length > 0 && /* @__PURE__ */ c.jsx("ul", { className: UM, children: m.map((C) => {
      const P = i && T && !!C.chain_snapshot_json && C.operation_count > 0;
      return /* @__PURE__ */ c.jsxs("li", { className: IM, children: [
        /* @__PURE__ */ c.jsx("span", { className: BM, children: KM(C.recorded_at) }),
        /* @__PURE__ */ c.jsx("span", { className: VM, children: C.operation_count === 0 ? "cleared" : `${C.operation_count} ops` }),
        /* @__PURE__ */ c.jsxs("span", { className: qM, title: C.digest_after, children: [
          C.digest_after.slice(0, 12),
          "…"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: M0, children: C.actor || "—" }),
        /* @__PURE__ */ c.jsx(
          "span",
          {
            className: HM,
            style: {
              background: `color-mix(in oklab, ${C.operation_count === 0 ? "var(--error)" : "var(--accent)"} 14%, transparent)`,
              color: C.operation_count === 0 ? "var(--error)" : "var(--accent)"
            },
            children: C.digest_before === "" || !C.digest_before ? "create" : C.operation_count === 0 ? "clear" : "update"
          }
        ),
        P && /* @__PURE__ */ c.jsx(
          Xe,
          {
            variant: "ghost",
            size: "xs",
            disabled: S || E !== null,
            onClick: async () => {
              if (!(!T || !C.chain_snapshot_json) && !(E !== null || S) && window.confirm(
                `Replay this ${C.operation_count}-op chain on "${T.label}"? A new audit entry will be written.`
              )) {
                M(C.entry_id);
                try {
                  await i(T, C.chain_snapshot_json, C);
                  const K = await jc(
                    t,
                    T.kind,
                    T.id,
                    50
                  );
                  y(K.entries);
                } catch (K) {
                  w(K instanceof Error ? K.message : "revert failed");
                } finally {
                  M(null);
                }
              }
            },
            children: E === C.entry_id ? "Reverting…" : "Revert →"
          }
        )
      ] }, C.entry_id);
    }) })
  ] });
}
function Hs(t) {
  return t ? `${t.kind}:${t.id}` : "";
}
function KM(t) {
  const a = new Date(t);
  return Number.isNaN(a.getTime()) ? t : a.toLocaleString();
}
var XM = "_1uzgubz0", QM = "_1uzgubz1", ZM = "_1uzgubz2", JM = "_1uzgubz3", WM = "_1uzgubz4", e2 = "_1uzgubz5", t2 = "_1uzgubz6", n2 = "_1uzgubz7", k0 = "_1uzgubz8", a2 = "_1uzgubz9", V1 = "_1uzgubza", q1 = "_1uzgubzb", r2 = "_1uzgubzc", s2 = "_1uzgubzd", Jo = "_1uzgubze", Wo = "_1uzgubzf", i2 = "_1uzgubzg", l2 = "_1uzgubzh", D0 = "_1uzgubzi", z0 = "_1uzgubzj", O0 = "_1uzgubzk", L0 = "_1uzgubzl", $0 = "_1uzgubzm", o2 = "_1uzgubzn", c2 = "_1uzgubzo", u2 = "_1uzgubzp", d2 = "_1uzgubzq";
function f2({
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
  onRename: w
}) {
  const [S, j] = g.useState(!1), E = i ? o.find((R) => R.voiceAssetId === i.speakerVoiceAssetId) : null, M = i?.defaultVectorPresetId ? u.find((R) => R.presetId === i.defaultVectorPresetId) ?? null : null, T = (t[0] ?? "?").toUpperCase(), O = i !== null;
  return /* @__PURE__ */ c.jsxs("div", { className: `${XM}${f ? ` ${QM}` : ""}`, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: ZM,
        onClick: m,
        "aria-expanded": f,
        children: [
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: JM,
              style: {
                background: `color-mix(in oklab, ${a} 22%, transparent)`,
                color: a
              },
              children: T
            }
          ),
          /* @__PURE__ */ c.jsxs("span", { className: WM, children: [
            /* @__PURE__ */ c.jsx("span", { className: e2, style: { color: a }, children: t }),
            /* @__PURE__ */ c.jsxs("span", { className: t2, children: [
              s,
              " lines"
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("span", { className: n2, children: [
            E ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("span", { className: k0, children: E.displayName }),
              E.durationMs != null && /* @__PURE__ */ c.jsxs("span", { children: [
                U0(E.durationMs),
                " ·",
                " ",
                E.sampleRate ? `${E.sampleRate} Hz` : "—"
              ] })
            ] }) : M ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx("span", { className: k0, children: M.presetName }),
              /* @__PURE__ */ c.jsx("span", { children: "preset" })
            ] }) : /* @__PURE__ */ c.jsx("span", { children: "no voice assigned" }),
            i?.voiceAssetChainDigest && /* @__PURE__ */ c.jsxs("span", { className: r2, children: [
              "chain · ",
              i.voiceAssetChainDigest.slice(0, 8)
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: `${a2} ${O ? V1 : q1}`,
              children: O ? "Mapped" : "Unmapped"
            }
          )
        ]
      }
    ),
    f && /* @__PURE__ */ c.jsxs("div", { className: s2, children: [
      O && s === 0 && w && /* @__PURE__ */ c.jsxs("div", { className: Jo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Wo, children: "Character name" }),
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
              const C = R.target.value.trim();
              C && C !== t && w(C);
            }
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: Jo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Wo, children: "Drop new audio" }),
        /* @__PURE__ */ c.jsxs(
          "label",
          {
            className: `${i2}${S ? ` ${l2}` : ""}`,
            onDragEnter: (R) => {
              R.preventDefault(), j(!0);
            },
            onDragOver: (R) => R.preventDefault(),
            onDragLeave: () => j(!1),
            onDrop: (R) => {
              R.preventDefault(), j(!1);
              const C = R.dataTransfer.files?.[0];
              C && b && b(C);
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
                    const C = R.target.files?.[0];
                    C && b && b(C);
                  }
                }
              )
            ]
          }
        )
      ] }),
      o.length > 0 && /* @__PURE__ */ c.jsxs("div", { className: Jo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Wo, children: "Reference library" }),
        /* @__PURE__ */ c.jsx("div", { className: D0, children: o.map((R) => /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: `${z0}${i?.speakerVoiceAssetId === R.voiceAssetId ? ` ${O0}` : ""}`,
            onClick: () => y(R.voiceAssetId),
            children: [
              /* @__PURE__ */ c.jsx("span", { className: L0, children: R.displayName }),
              /* @__PURE__ */ c.jsxs("span", { className: $0, children: [
                R.durationMs != null ? U0(R.durationMs) : "—",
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
      u.length > 0 && p && /* @__PURE__ */ c.jsxs("div", { className: Jo, children: [
        /* @__PURE__ */ c.jsx("span", { className: Wo, children: "Preset voices" }),
        /* @__PURE__ */ c.jsx("div", { className: D0, children: u.map((R) => /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: `${z0}${i?.defaultVectorPresetId === R.presetId ? ` ${O0}` : ""}`,
            onClick: () => p(R.presetId),
            children: [
              /* @__PURE__ */ c.jsx("span", { className: L0, children: R.presetName }),
              /* @__PURE__ */ c.jsx("span", { className: $0, children: "preset · vector" })
            ]
          },
          R.presetId
        )) })
      ] }),
      O && v && /* @__PURE__ */ c.jsx(Xe, { variant: "ghost", size: "sm", onClick: v, children: "Clear mapping →" })
    ] })
  ] });
}
function U0(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const a = Math.round(t / 1e3), s = Math.floor(a / 60), i = a % 60;
  return `${s}:${i.toString().padStart(2, "0")}`;
}
function h2({
  unmappedCount: t,
  totalCount: a,
  children: s,
  emptyHint: i
}) {
  if (a === 0)
    return /* @__PURE__ */ c.jsx("p", { className: d2, children: i ?? "Add at least one tagged dialogue line to populate the cast." });
  const o = t === 0;
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsx("header", { className: o2, children: /* @__PURE__ */ c.jsx(
      "span",
      {
        className: `${c2} ${o ? V1 : q1}`,
        children: o ? `All ${a} mapped` : `${t} of ${a} unmapped`
      }
    ) }),
    /* @__PURE__ */ c.jsx("ul", { className: u2, children: s })
  ] });
}
async function bl() {
  return vt("/runtime/health");
}
async function m2(t, a, s) {
  const i = {};
  t != null && (i.numWorkers = t), a != null && (i.warmup = a), s != null && (i.deploymentId = s), await vt("/runtime/start", {
    method: "POST",
    ...Object.keys(i).length > 0 ? { body: JSON.stringify(i) } : {}
  });
}
async function p2() {
  return vt("/runtime/stop", { method: "POST" });
}
function H1(t) {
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
let F1 = 1;
function g2() {
  return F1;
}
function I0(t) {
  F1 = Number.isFinite(t) ? Math.max(1, Math.floor(t)) : 1;
}
//! Whether the next runtime start should warm (preload models on) all active
//! workers. Default on; the header's "Preload models on start" toggle and the
let P1 = !0;
function G1() {
  return P1;
}
function v2(t) {
  P1 = t;
}
var y2 = "pz3uk70", b2 = "pz3uk71", x2 = "pz3uk72", S2 = "pz3uk73", w2 = "pz3uk74", j2 = "pz3uk75", E2 = "pz3uk76", N2 = "pz3uk77";
const Ml = g.forwardRef(
  function({ checked: a, onChange: s, label: i, hint: o, disabled: u, id: f, "aria-label": m, className: y, emphasis: p = !1 }, b) {
    const v = (w) => {
      s(w.currentTarget.checked);
    };
    return /* @__PURE__ */ c.jsxs(
      "label",
      {
        className: `${y2} ${p && a ? b2 : ""} ${y ?? ""}`,
        "data-disabled": u || void 0,
        children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              ref: b,
              id: f,
              "aria-label": m,
              type: "checkbox",
              className: x2,
              checked: a,
              onChange: v,
              disabled: u
            }
          ),
          /* @__PURE__ */ c.jsx("span", { className: S2, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${w2}`, children: "check" }) }),
          (i || o) && /* @__PURE__ */ c.jsxs("span", { className: j2, children: [
            i && /* @__PURE__ */ c.jsx("span", { className: E2, children: i }),
            o && /* @__PURE__ */ c.jsx("span", { className: N2, children: o })
          ] })
        ]
      }
    );
  }
);
var C2 = { warning: "_1kkikih1 _1kkikih0", error: "_1kkikih2 _1kkikih0", success: "_1kkikih3 _1kkikih0" };
function Hn({
  severity: t,
  children: a,
  role: s,
  ariaLive: i,
  className: o,
  style: u
}) {
  const f = [C2[t], o].filter(Boolean).join(" "), m = s ?? (t === "error" ? "alert" : "status"), y = i ?? (t === "error" ? "assertive" : "polite");
  return /* @__PURE__ */ c.jsx("div", { className: f, role: m, "aria-live": y, style: u, children: a });
}
var Y1 = { sm: "_13bb4nj2 _13bb4nj1", md: "_13bb4nj3 _13bb4nj1" }, K1 = { neutral: "_13bb4nj4", accent: "_13bb4nj5", success: "_13bb4nj6", danger: "_13bb4nj7", warning: "_13bb4nj8", secondary: "_13bb4nj9", faint: "_13bb4nja" }, T2 = "_13bb4njb";
function Tr({
  tone: t,
  size: a = "sm",
  pulse: s = !1,
  children: i,
  className: o,
  style: u,
  title: f
}) {
  const m = s && t !== "faint", y = [Y1[a], K1[t], m ? T2 : null, o].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx("span", { className: y, style: u, title: f, children: i });
}
const _2 = 4e3;
function R2({ deployment: t }) {
  const [a, s] = g.useState(null), [i, o] = g.useState(null), [u, f] = g.useState(1), m = g.useState({ done: !1 })[0], [y, p] = g.useState(G1());
  g.useEffect(() => {
    let T = !1;
    const O = async () => {
      try {
        const C = await bl();
        T || (s(C), o(null));
      } catch (C) {
        T || o(L2(C));
      }
    };
    O();
    const R = setInterval(O, _2);
    return () => {
      T = !0, clearInterval(R);
    };
  }, []), g.useEffect(() => {
    const T = a?.workersActive;
    T != null && !m.done && (m.done = !0, f(T), I0(T));
  }, [a?.workersActive, m]);
  const b = a?.badge ?? "not_installed", v = i?.includes("model_missing") ?? !1, w = a?.workersCeiling ?? 1, S = a?.workersActive ?? 1, j = b === "ready" || b === "running" || b === "starting", E = a?.workersWarming ?? 0, M = a?.workersWarm ?? 0;
  return /* @__PURE__ */ c.jsxs("output", { className: ER, "aria-live": "polite", children: [
    /* @__PURE__ */ c.jsx("span", { className: wr, children: "Runtime" }),
    /* @__PURE__ */ c.jsx("span", { children: t.backendRuntimePreference ?? "indextts.python" }),
    /* @__PURE__ */ c.jsx("span", { className: wr, children: "Badge" }),
    /* @__PURE__ */ c.jsx(Tr, { tone: z2(b), pulse: b === "starting" || b === "installing", children: H1(b) }),
    E > 0 && /* @__PURE__ */ c.jsxs("span", { style: D2, children: [
      "Warming ",
      M,
      "/",
      S,
      "…"
    ] }),
    a && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("span", { className: wr, children: "Uptime" }),
      /* @__PURE__ */ c.jsx("span", { children: O2(a.uptimeSeconds) }),
      /* @__PURE__ */ c.jsx("span", { className: wr, children: "VRAM" }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        a.vramUsedMb,
        " / ",
        a.vramTotalMb,
        " MB"
      ] })
    ] }),
    w > 1 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("span", { className: wr, children: "Workers" }),
      /* @__PURE__ */ c.jsxs("span", { style: M2, children: [
        /* @__PURE__ */ c.jsx(
          "select",
          {
            value: u,
            "aria-label": "Concurrent workers for the next runtime start",
            onChange: (T) => {
              const O = Number(T.target.value);
              f(O), I0(O);
            },
            style: A2,
            children: Array.from({ length: w }, (T, O) => O + 1).map((T) => /* @__PURE__ */ c.jsx("option", { value: T, children: T }, T))
          }
        ),
        /* @__PURE__ */ c.jsx("span", { style: k2, children: j && u !== S ? `restart to apply · active ${S}` : `~${u}× model VRAM` })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: wr, children: "Preload" }),
      /* @__PURE__ */ c.jsx(
        Ml,
        {
          checked: y,
          label: "Preload models on start",
          "aria-label": "Preload models on start",
          onChange: (T) => {
            p(T), v2(T);
          }
        }
      )
    ] }),
    v && /* @__PURE__ */ c.jsxs(Hn, { severity: "warning", children: [
      /* @__PURE__ */ c.jsx("strong", { children: "IndexTTS-2 model is not installed." }),
      " ",
      "Open ",
      /* @__PURE__ */ c.jsx("em", { children: "Settings → Dependencies → Install all" }),
      " to download the required artifacts, then retry."
    ] }),
    i && !v && /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: i })
  ] });
}
const M2 = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8
}, A2 = {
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
}, k2 = {
  fontSize: 11,
  color: "var(--on-surface-variant, #c4c7c5)"
}, D2 = {
  fontSize: 11,
  color: "var(--on-surface-variant, #c4c7c5)",
  fontFamily: "var(--font-mono)"
};
function z2(t) {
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
function O2(t) {
  if (t < 60) return `${t}s`;
  const a = Math.floor(t / 60);
  return a < 60 ? `${a}m ${t % 60}s` : `${Math.floor(a / 60)}h ${a % 60}m`;
}
function L2(t) {
  return t instanceof is || t instanceof Error ? t.message : "unknown error";
}
const kc = {
  flat: { low: 0, mid: 0, high: 0 },
  warm: { low: 3, mid: 0, high: -2 },
  bright: { low: -1, mid: 0, high: 4 },
  voice: { low: -2, mid: 3, high: 2 },
  telephone: { low: -8, mid: 6, high: -8 }
}, Wc = {
  volumeDb: 0,
  eq3: { low: 0, mid: 0, high: 0, preset: "flat" },
  speed: { mode: "audio", value: 1 },
  pitchSt: 0,
  normalize: { mode: "off", targetDbOrLufs: -16 },
  fade: { inS: 0, outS: 0, inCurve: "equal_power", outCurve: "equal_power" },
  silence: { enabled: !1, thresholdDb: -45 }
}, Ha = 1e-3;
function $2(t, a, s) {
  for (const i of Object.keys(kc)) {
    const o = kc[i];
    if (Math.abs(o.low - t) < Ha && Math.abs(o.mid - a) < Ha && Math.abs(o.high - s) < Ha)
      return i;
  }
  return "custom";
}
function U2(t) {
  let a = B2();
  for (const s of t.ops)
    a = I2(a, s);
  return a;
}
function I2(t, a) {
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
          preset: $2(a.low_db, a.mid_db, a.high_db)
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
function B2() {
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
function Mr(t, a) {
  return t.ops.filter((s) => s.mode !== a);
}
function Ar(t, a) {
  return [...t, a];
}
function V2(t, a) {
  const s = Mr(t, "gain");
  if (Math.abs(a) < Ha) return { ...t, ops: s };
  const i = { id: kn(), mode: "gain", gain_db: a };
  return { ...t, ops: Ar(s, i) };
}
function q2(t, a, s, i) {
  const o = Mr(t, "eq3");
  if (Math.abs(a) < Ha && Math.abs(s) < Ha && Math.abs(i) < Ha)
    return { ...t, ops: o };
  const u = {
    id: kn(),
    mode: "eq3",
    low_db: a,
    mid_db: s,
    high_db: i
  };
  return { ...t, ops: Ar(o, u) };
}
function H2(t, a) {
  const s = Mr(t, "speed");
  if (Math.abs(a - 1) < Ha) return { ...t, ops: s };
  const i = { id: kn(), mode: "speed", factor: a };
  return { ...t, ops: Ar(s, i) };
}
function F2(t, a) {
  const s = Mr(t, "pitch_shift");
  if (Math.abs(a) < Ha) return { ...t, ops: s };
  const i = {
    id: kn(),
    mode: "pitch_shift",
    semitones: a
  };
  return { ...t, ops: Ar(s, i) };
}
function P2(t, a, s) {
  const i = Mr(t, "normalize");
  if (a === "off") return { ...t, ops: i };
  const o = {
    id: kn(),
    mode: "normalize",
    target_lufs: s
  };
  return { ...t, ops: Ar(i, o) };
}
function G2(t, a) {
  const s = Mr(t, "fade_in");
  if (a <= 0) return { ...t, ops: s };
  const i = {
    id: kn(),
    mode: "fade_in",
    duration_ms: Math.round(a * 1e3)
  };
  return { ...t, ops: Ar(s, i) };
}
function Y2(t, a) {
  const s = Mr(t, "fade_out");
  if (a <= 0) return { ...t, ops: s };
  const i = {
    id: kn(),
    mode: "fade_out",
    duration_ms: Math.round(a * 1e3)
  };
  return { ...t, ops: Ar(s, i) };
}
function K2(t, a, s) {
  const i = Mr(t, "silence_strip");
  if (!a) return { ...t, ops: i };
  const o = {
    id: kn(),
    mode: "silence_strip",
    threshold_db: s
  };
  return { ...t, ops: Ar(i, o) };
}
const X1 = /* @__PURE__ */ new Set([
  "gain",
  "eq3",
  "speed",
  "pitch_shift",
  "normalize",
  "fade_in",
  "fade_out",
  "silence_strip"
]);
function Q1(t, a) {
  const s = {
    ...t,
    ops: t.ops.filter((u) => !X1.has(u.mode))
  };
  let o = V2({ version: 1, ops: [] }, a.volumeDb);
  return o = q2(
    o,
    a.eq3.low,
    a.eq3.mid,
    a.eq3.high
  ), a.speed.mode === "audio" && (o = H2(o, a.speed.value)), o = F2(o, a.pitchSt), o = P2(
    o,
    a.normalize.mode === "off" ? "off" : "loudness",
    a.normalize.targetDbOrLufs
  ), o = G2(o, a.fade.inS), o = Y2(o, a.fade.outS), o = K2(
    o,
    a.silence.enabled,
    a.silence.thresholdDb
  ), { ...s, ops: [...s.ops, ...o.ops] };
}
function Z1(t) {
  const a = {
    ...t,
    ops: t.ops.filter((s) => X1.has(s.mode))
  };
  return U2(a);
}
var X2 = "_1rsa80i0", Q2 = "_1rsa80i1", Z2 = "_1rsa80i2", J2 = "_1rsa80i3", W2 = "_1rsa80i4", eA = "_1rsa80i5", tA = "_1rsa80i6", nA = "_1rsa80i7", aA = "_1rsa80i8", rA = "_1rsa80i9";
const J1 = ["flat", "warm", "bright", "voice", "telephone"], rl = -12, ec = 12, sA = 0.5;
function iA(t) {
  const { low: a, mid: s, high: i, preset: o, onChange: u, disabled: f } = t, m = (p) => {
    const b = kc[p];
    u(b.low, b.mid, b.high, p);
  }, y = (p, b) => {
    const v = { low: a, mid: s, high: i, [p]: b }, w = oA(v.low, v.mid, v.high);
    u(v.low, v.mid, v.high, w);
  };
  return /* @__PURE__ */ c.jsxs("div", { className: X2, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Q2, role: "group", "aria-label": "EQ presets", children: [
      J1.map((p) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: Z2,
          "data-active": o === p,
          onClick: () => m(p),
          disabled: f,
          children: p
        },
        p
      )),
      o === "custom" ? /* @__PURE__ */ c.jsx("span", { className: J2, children: "custom" }) : null
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: W2, children: [
      /* @__PURE__ */ c.jsx(
        _f,
        {
          label: "Low",
          value: a,
          onChange: (p) => y("low", p),
          disabled: f
        }
      ),
      /* @__PURE__ */ c.jsx(
        _f,
        {
          label: "Mid",
          value: s,
          onChange: (p) => y("mid", p),
          disabled: f
        }
      ),
      /* @__PURE__ */ c.jsx(
        _f,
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
function _f({ label: t, value: a, onChange: s, disabled: i }) {
  const o = (a - rl) / (ec - rl) * 100, u = g.useId();
  return /* @__PURE__ */ c.jsxs("div", { className: eA, children: [
    /* @__PURE__ */ c.jsx("label", { htmlFor: u, className: tA, children: t }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        id: u,
        type: "range",
        min: rl,
        max: ec,
        step: sA,
        value: a,
        disabled: i,
        className: aA,
        style: { "--fill": `${o}%` },
        onChange: (f) => s(Number(f.target.value)),
        "aria-valuemin": rl,
        "aria-valuemax": ec,
        "aria-valuenow": a
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: nA, children: lA(a) }),
    /* @__PURE__ */ c.jsxs("span", { className: rA, "aria-hidden": "true", children: [
      /* @__PURE__ */ c.jsx("span", { children: rl }),
      /* @__PURE__ */ c.jsx("span", { children: "0" }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        "+",
        ec
      ] })
    ] })
  ] });
}
function lA(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(1)} dB`;
}
const Rf = 1e-3;
function oA(t, a, s) {
  for (const i of J1) {
    const o = kc[i];
    if (Math.abs(o.low - t) < Rf && Math.abs(o.mid - a) < Rf && Math.abs(o.high - s) < Rf)
      return i;
  }
  return "custom";
}
var cA = "_85bhwb0", uA = "_85bhwb1", B0 = "_85bhwb2", dA = "_85bhwb3", fA = "_85bhwb4", hA = "_85bhwb5", mA = "_85bhwb6", pA = "_85bhwb7";
const tc = 0.5, Mf = 2, gA = 0.05;
function vA(t) {
  const { mode: a, value: s, supportsSynthSpeed: i, onChange: o, onReRenderAtSynthTime: u, disabled: f } = t, m = (s - tc) / (Mf - tc) * 100, y = g.useId(), p = (v) => o(v, s), b = (v) => o(a, v);
  return /* @__PURE__ */ c.jsxs("div", { className: cA, children: [
    i ? /* @__PURE__ */ c.jsxs("div", { className: uA, role: "group", "aria-label": "Speed mode", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: B0,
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
          className: B0,
          "data-active": a === "synth",
          onClick: () => p("synth"),
          disabled: f,
          children: "Synth"
        }
      )
    ] }) : null,
    /* @__PURE__ */ c.jsxs("div", { className: dA, children: [
      /* @__PURE__ */ c.jsx(
        "input",
        {
          id: y,
          type: "range",
          min: tc,
          max: Mf,
          step: gA,
          value: s,
          disabled: f,
          className: fA,
          style: { "--fill": `${m}%` },
          onChange: (v) => b(Number(v.target.value)),
          "aria-valuemin": tc,
          "aria-valuemax": Mf,
          "aria-valuenow": s,
          "aria-label": "Speed factor"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: hA, children: `${s.toFixed(2)}×` })
    ] }),
    a === "synth" && i ? /* @__PURE__ */ c.jsxs("div", { className: mA, children: [
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "primary",
          size: "sm",
          onClick: u,
          disabled: f || !u,
          children: "Re-render at synth-time"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: pA, children: "Synth-time speed re-runs the worker for new utterances." })
    ] }) : null
  ] });
}
var yA = "kgszk50", bA = "kgszk51", V0 = "kgszk52", xA = "kgszk53", SA = "kgszk54", W1 = "kgszk55", wA = "kgszk56", jA = "kgszk58", lm = "kgszk59", eS = "kgszk5a", om = "kgszk5b", EA = "kgszk5c", NA = "kgszk5d", CA = "kgszk5e", q0 = "kgszk5f", H0 = "kgszk5g", F0 = "kgszk5h", TA = "kgszk5i", _A = "kgszk5k", xl = "kgszk5l", Sl = "kgszk5m";
const RA = -24, MA = 24, AA = 0.5, kA = -12, DA = 12, zA = 0.5, OA = -30, LA = -6, $A = -12, UA = 0, nc = -60, Af = -20;
function cm(t) {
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
  } = t, b = (S) => {
    s({ ...a, ...S });
  }, v = qA(a), w = (S) => {
    const j = S.target;
    j && (j.tagName === "INPUT" || j.tagName === "BUTTON" || j.closest("input, button")) && u?.();
  };
  return /* @__PURE__ */ c.jsxs("div", { className: yA, onPointerDownCapture: w, children: [
    /* @__PURE__ */ c.jsxs("div", { className: bA, children: [
      v.length === 0 ? /* @__PURE__ */ c.jsx("span", { className: xA, children: "No active edits" }) : /* @__PURE__ */ c.jsxs("span", { className: V0, children: [
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "Active:" }),
        /* @__PURE__ */ c.jsx("span", { children: v.join(" · ") })
      ] }),
      f ? /* @__PURE__ */ c.jsxs("span", { className: V0, "aria-live": "polite", children: [
        /* @__PURE__ */ c.jsx("span", { className: SA, "aria-hidden": "true" }),
        "Re-rendering"
      ] }) : null
    ] }),
    /* @__PURE__ */ c.jsx(
      P0,
      {
        label: "Volume",
        sub: "Pre-mix gain in dB",
        min: RA,
        max: MA,
        step: AA,
        format: HA,
        value: a.volumeDb,
        onChange: (S) => b({ volumeDb: S }),
        disabled: m
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sl, children: "3-band EQ" }),
      /* @__PURE__ */ c.jsx(
        iA,
        {
          low: a.eq3.low,
          mid: a.eq3.mid,
          high: a.eq3.high,
          preset: a.eq3.preset,
          disabled: m,
          onChange: (S, j, E, M) => b({ eq3: { low: S, mid: j, high: E, preset: M } })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Speed" }),
      /* @__PURE__ */ c.jsx(
        vA,
        {
          mode: a.speed.mode,
          value: a.speed.value,
          supportsSynthSpeed: i,
          ...o ? { onReRenderAtSynthTime: o } : {},
          disabled: m,
          onChange: (S, j) => b({ speed: { mode: S, value: j } })
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx(
      P0,
      {
        label: "Pitch",
        sub: "Semitone shift, duration-preserving",
        min: kA,
        max: DA,
        step: zA,
        format: FA,
        value: a.pitchSt,
        onChange: (S) => b({ pitchSt: S }),
        disabled: m
      }
    ),
    /* @__PURE__ */ c.jsx(
      IA,
      {
        normalize: a.normalize,
        disabled: m,
        onChange: (S) => b({ normalize: S })
      }
    ),
    /* @__PURE__ */ c.jsx(
      BA,
      {
        inS: a.fade.inS,
        outS: a.fade.outS,
        disabled: m,
        onChange: (S, j) => b({ fade: { ...a.fade, inS: S, outS: j } })
      }
    ),
    /* @__PURE__ */ c.jsx(
      VA,
      {
        enabled: a.silence.enabled,
        thresholdDb: a.silence.thresholdDb,
        disabled: m,
        onChange: (S, j) => b({ silence: { enabled: S, thresholdDb: j } })
      }
    ),
    y ? /* @__PURE__ */ c.jsxs("div", { className: _A, children: [
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => s(Wc),
          disabled: m,
          children: "Reset"
        }
      ),
      /* @__PURE__ */ c.jsx(Xe, { variant: "primary", size: "md", onClick: y, disabled: m, children: p })
    ] }) : null
  ] });
}
function P0(t) {
  const { label: a, sub: s, min: i, max: o, step: u, format: f, value: m, onChange: y, disabled: p } = t, b = (m - i) / (o - i) * 100, v = g.useId();
  return /* @__PURE__ */ c.jsxs("div", { className: W1, children: [
    /* @__PURE__ */ c.jsxs("div", { className: wA, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: v, className: jA, children: a }),
      /* @__PURE__ */ c.jsx("span", { className: eS, children: s })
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
        className: om,
        style: { "--fill": `${b}%` },
        onChange: (w) => y(Number(w.target.value)),
        "aria-valuemin": i,
        "aria-valuemax": o,
        "aria-valuenow": m
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: lm, children: f(m) })
  ] });
}
function IA({ normalize: t, onChange: a, disabled: s }) {
  const o = t.mode === "loudness" ? { min: OA, max: LA, step: 0.5, suffix: "LUFS" } : { min: $A, max: UA, step: 0.5, suffix: "dB" }, u = PA(t.targetDbOrLufs, o.min, o.max), f = (u - o.min) / (o.max - o.min) * 100, m = (y) => {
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
    /* @__PURE__ */ c.jsx("div", { className: EA, role: "group", "aria-label": "Normalize mode", children: ["off", "peak", "loudness"].map((y) => {
      const p = y === "peak";
      return /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: NA,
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
    t.mode !== "off" ? /* @__PURE__ */ c.jsxs("div", { className: W1, children: [
      /* @__PURE__ */ c.jsx("span", { className: eS, children: "Target" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: o.min,
          max: o.max,
          step: o.step,
          value: u,
          disabled: s,
          className: om,
          style: { "--fill": `${f}%` },
          onChange: (y) => a({ mode: t.mode, targetDbOrLufs: Number(y.target.value) }),
          "aria-valuemin": o.min,
          "aria-valuemax": o.max,
          "aria-valuenow": u,
          "aria-label": `Normalize target ${o.suffix}`
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { className: lm, children: [
        u.toFixed(1),
        " ",
        o.suffix
      ] })
    ] }) : null
  ] });
}
function BA({ inS: t, outS: a, onChange: s, disabled: i }) {
  const o = g.useId(), u = g.useId();
  return /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
    /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Fade" }),
    /* @__PURE__ */ c.jsxs("div", { className: CA, children: [
      /* @__PURE__ */ c.jsxs("div", { className: q0, children: [
        /* @__PURE__ */ c.jsx("label", { className: H0, htmlFor: o, children: "Fade in (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: o,
            type: "number",
            min: 0,
            step: 0.05,
            value: t,
            disabled: i,
            className: F0,
            onChange: (f) => s(Math.max(0, Number(f.target.value)), a)
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: q0, children: [
        /* @__PURE__ */ c.jsx("label", { className: H0, htmlFor: u, children: "Fade out (s)" }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: u,
            type: "number",
            min: 0,
            step: 0.05,
            value: a,
            disabled: i,
            className: F0,
            onChange: (f) => s(t, Math.max(0, Number(f.target.value)))
          }
        )
      ] })
    ] })
  ] });
}
function VA({ enabled: t, thresholdDb: a, onChange: s, disabled: i }) {
  const o = (a - nc) / (Af - nc) * 100;
  return /* @__PURE__ */ c.jsxs("div", { className: xl, children: [
    /* @__PURE__ */ c.jsx("span", { className: Sl, children: "Silence trim" }),
    /* @__PURE__ */ c.jsxs("div", { className: TA, children: [
      /* @__PURE__ */ c.jsx(
        Ml,
        {
          checked: t,
          disabled: i ?? !1,
          onChange: (u) => s(u, a),
          label: "Enabled"
        }
      ),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: nc,
          max: Af,
          step: 1,
          value: a,
          disabled: i || !t,
          className: om,
          style: { "--fill": `${o}%`, flex: 1 },
          onChange: (u) => s(t, Number(u.target.value)),
          "aria-valuemin": nc,
          "aria-valuemax": Af,
          "aria-valuenow": a,
          "aria-label": "Silence threshold dB"
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { className: lm, children: [
        a.toFixed(0),
        " dB"
      ] })
    ] })
  ] });
}
const Fs = 1e-3;
function qA(t) {
  const a = [];
  return Math.abs(t.volumeDb) >= Fs && a.push("gain"), (Math.abs(t.eq3.low) >= Fs || Math.abs(t.eq3.mid) >= Fs || Math.abs(t.eq3.high) >= Fs) && a.push("eq3"), t.speed.mode === "audio" && Math.abs(t.speed.value - 1) >= Fs && a.push("speed"), Math.abs(t.pitchSt) >= Fs && a.push("pitch"), t.normalize.mode !== "off" && a.push("normalize"), t.fade.inS > 0 && a.push("fade-in"), t.fade.outS > 0 && a.push("fade-out"), t.silence.enabled && a.push("silence"), a;
}
function HA(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(1)} dB`;
}
function FA(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(1)} st`;
}
function PA(t, a, s) {
  return Number.isFinite(t) ? Math.max(a, Math.min(s, t)) : a;
}
var GA = "skdk4g0", YA = "skdk4g1", G0 = "skdk4g2", KA = "skdk4g3", XA = "skdk4g4", QA = "skdk4g5", ZA = "skdk4g6", JA = "skdk4g7", WA = "skdk4g8", ek = "skdk4g9", tk = "skdk4ga", nk = "skdk4gb", ak = "skdk4gc", rk = "skdk4gd", Y0 = "skdk4ge", K0 = "skdk4gf", sk = "skdk4gg", X0 = "skdk4gh", Q0 = "skdk4gi", ik = "skdk4gj", lk = "skdk4gk", ok = "skdk4gl", Z0 = "skdk4gm", ck = "skdk4gn", uk = "skdk4gp", dk = "skdk4gq", fk = "skdk4gr", hk = "skdk4gs", mk = "skdk4gt", pk = "skdk4gu", gk = "skdk4gv", J0 = "skdk4gw", vk = "skdk4gx", yk = "skdk4gy", bk = "skdk4gz", xk = "skdk4g10", Sk = "cgsfgh1", wk = "cgsfgh2", jk = "cgsfgh3", Ek = "cgsfgh4", Nk = "cgsfgh5", Ck = "cgsfgh6", Tk = "cgsfgh7", _k = "cgsfgh8", Rk = "cgsfgh9", Mk = "cgsfgha", Ak = "cgsfghb", kk = "cgsfghc", Dk = "cgsfghd", zk = "cgsfghe", Ok = "cgsfghm", Lk = "cgsfghn", $k = "cgsfgho", Uk = "cgsfghp";
const nn = [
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
}, ai = {
  happy: 0,
  angry: 0,
  sad: 0,
  afraid: 0,
  disgusted: 0,
  melancholic: 0,
  surprised: 0,
  calm: 0
}, tS = 0.05;
function Ik(t) {
  let a = null, s = -1 / 0;
  for (const i of nn) {
    const o = t[i];
    o > s && (s = o, a = i);
  }
  return !a || s <= tS ? null : a;
}
function nS(t, a = 3) {
  return nn.map((s) => ({ key: s, label: wl[s], value: t[s] })).filter((s) => s.value > tS).sort((s, i) => i.value - s.value).slice(0, a);
}
function Bk(t) {
  let a = 0;
  for (const s of nn) a += t[s] * t[s];
  return Math.sqrt(a);
}
function W0(t) {
  const a = nS(t, 2), s = a[0];
  if (!s) return "";
  const i = a[1];
  return !i || s.value - i.value > 0.25 ? kf(s.label) : `${kf(s.label)} + ${i.label.toLowerCase()}`;
}
function kf(t) {
  if (!t) return t;
  const a = t[0];
  return a ? a.toUpperCase() + t.slice(1) : t;
}
function rs(t) {
  const a = { ...ai };
  for (const s of nn) {
    const i = t[s];
    a[s] = Number.isFinite(i) ? Math.max(0, Math.min(1, i)) : 0;
  }
  return a;
}
const eb = 0.05, tb = 0.2, Vk = 22, qk = 320, Df = 0.78;
function zf(t, a, s, i) {
  const o = Math.cos(s), u = Math.sin(s), f = t * o + a * u;
  return Math.max(0, Math.min(1, f / i));
}
function Hk(t) {
  const { vec: a, onChange: s, size: i, reduceMotion: o = !1 } = t, [u, f] = g.useState(a), [m, y] = g.useState(null), [p, b] = g.useState(null), v = g.useRef(null), w = g.useRef(a), S = g.useRef(o), j = g.useRef(null), E = g.useRef(0);
  S.current = o, g.useEffect(() => {
    f(a), w.current = a;
  }, [a]);
  const M = g.useCallback(
    (B) => {
      const z = rs(B);
      f(z), w.current = z, s(z);
    },
    [s]
  ), T = g.useCallback((B) => {
    const z = rs(B);
    f(z), w.current = z;
  }, []), O = g.useCallback(
    (B) => {
      const z = v.current;
      if (!z || S.current) return;
      const G = B.clientX - z.centerX, ee = B.clientY - z.centerY, Q = i / 2 * Df, Z = zf(G, ee, z.angle, Q), ne = { ...w.current, [z.axis]: Z };
      T(ne);
    },
    [i, T]
  ), R = g.useCallback(
    (B) => {
      const z = v.current;
      if (z) {
        if (window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), S.current) {
          const G = B.clientX - z.centerX, ee = B.clientY - z.centerY, Q = i / 2 * Df, Z = zf(G, ee, z.angle, Q), ne = { ...w.current, [z.axis]: Z };
          v.current = null, M(ne);
          return;
        }
        v.current = null, M(w.current);
      }
    },
    [M, O, i]
  );
  g.useEffect(() => () => {
    window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), v.current = null, j.current !== null && (window.clearTimeout(j.current), j.current = null);
  }, [O, R]);
  const C = g.useCallback((B, z) => {
    S.current || (E.current += 1, b({ x: B, y: z, key: E.current }), j.current !== null && window.clearTimeout(j.current), j.current = window.setTimeout(() => {
      b(null), j.current = null;
    }, qk));
  }, []), P = g.useCallback(
    (B, z, G, ee, Q) => {
      const Z = G.getBoundingClientRect(), ne = Z.left + Z.width / 2, A = Z.top + Z.height / 2, U = nn.indexOf(B) / nn.length * Math.PI * 2 - Math.PI / 2;
      if (v.current = {
        axis: B,
        pointerId: z,
        centerX: ne,
        centerY: A,
        angle: U
      }, y(B), ee !== void 0 && Q !== void 0) {
        const te = ee - ne, fe = Q - A, k = i / 2 * Df, ae = zf(te, fe, U, k), F = { ...w.current, [B]: ae };
        S.current ? M(F) : T(F);
      }
      window.addEventListener("pointermove", O), window.addEventListener("pointerup", R), window.addEventListener("pointercancel", R);
    },
    [M, O, R, i, T]
  ), K = g.useCallback(
    (B, z) => {
      z.preventDefault();
      const G = z.currentTarget, ee = G.ownerSVGElement ?? G;
      P(B, z.pointerId, ee);
    },
    [P]
  ), J = g.useCallback(
    (B) => {
      const z = B.currentTarget, G = z instanceof SVGSVGElement ? z : z.ownerSVGElement ?? z, ee = G.getBoundingClientRect(), Q = ee.left + ee.width / 2, Z = ee.top + ee.height / 2, ne = B.clientX - Q, A = B.clientY - Z;
      if (Math.sqrt(ne * ne + A * A) < 8) return;
      let U = Math.atan2(A, ne) * 180 / Math.PI;
      U = ((U + 90) % 360 + 360) % 360;
      let te = null, fe = 999;
      for (let F = 0; F < nn.length; F++) {
        const q = nn[F];
        if (!q) continue;
        const I = F / nn.length * 360, re = Math.abs((I - U + 540) % 360 - 180);
        re < fe && (fe = re, te = q);
      }
      if (!te || fe > Vk) return;
      B.preventDefault();
      const k = (B.clientX - ee.left) / ee.width * i, ae = (B.clientY - ee.top) / ee.height * i;
      C(k, ae), P(te, B.pointerId, G, B.clientX, B.clientY);
    },
    [P, i, C]
  ), D = g.useCallback(
    (B, z) => {
      const G = w.current[B];
      let ee = G;
      switch (z.key) {
        case "ArrowUp":
        case "ArrowRight":
          ee = G + eb;
          break;
        case "ArrowDown":
        case "ArrowLeft":
          ee = G - eb;
          break;
        case "PageUp":
          ee = G + tb;
          break;
        case "PageDown":
          ee = G - tb;
          break;
        case "Home":
          ee = 0;
          break;
        case "End":
          ee = 1;
          break;
        default:
          return;
      }
      z.preventDefault(), y(B), M({ ...w.current, [B]: ee });
    },
    [M]
  );
  return {
    liveVec: u,
    activeAxis: m,
    setActiveAxis: y,
    onPointerDown: K,
    onKeyDown: D,
    onSurfacePointerDown: J,
    surfacePing: p
  };
}
const Fk = [0.25, 0.5, 0.75, 1];
function Pk({
  vec: t,
  onChange: a,
  size: s = 360,
  readOnly: i = !1,
  reduceMotion: o = !1
}) {
  const u = Hk({ vec: t, onChange: a, size: s, reduceMotion: o }), f = s / 2, m = s / 2, y = s / 2 * 0.78, p = g.useMemo(() => Gk(f, m, y), [f, m, y]), b = g.useMemo(() => nn.map((v, w) => {
    const S = Ec(u.liveVec[v]), j = p[w];
    return j ? `${f + j.dx * S},${m + j.dy * S}` : "0,0";
  }).join(" "), [p, f, m, u.liveVec]);
  return /* @__PURE__ */ c.jsx("div", { className: Sk, children: /* @__PURE__ */ c.jsx("div", { className: wk, style: { width: s, height: s }, children: /* @__PURE__ */ c.jsxs(
    "svg",
    {
      className: jk,
      viewBox: `0 0 ${s} ${s}`,
      role: "img",
      "aria-label": "8-axis emotion radar",
      onPointerDown: i ? void 0 : u.onSurfacePointerDown,
      style: i ? void 0 : { cursor: "crosshair", touchAction: "none" },
      children: [
        Fk.map((v) => /* @__PURE__ */ c.jsx(
          "circle",
          {
            className: Ek,
            cx: f,
            cy: m,
            r: y * v
          },
          v
        )),
        nn.map((v, w) => {
          const S = p[w];
          if (!S) return null;
          const j = f + S.dx * 1.18, E = m + S.dy * 1.18, M = u.activeAxis === v;
          return /* @__PURE__ */ c.jsxs("g", { children: [
            /* @__PURE__ */ c.jsx(
              "line",
              {
                className: Nk,
                x1: f,
                y1: m,
                x2: f + S.dx,
                y2: m + S.dy
              }
            ),
            /* @__PURE__ */ c.jsx(
              "text",
              {
                className: `${Dk}${M ? ` ${zk}` : ""}`,
                x: j,
                y: E,
                textAnchor: "middle",
                dominantBaseline: "middle",
                children: wl[v]
              }
            )
          ] }, v);
        }),
        nn.map((v, w) => {
          const S = Ec(u.liveVec[v]);
          if (S <= 0.01) return null;
          const j = p[w];
          if (!j) return null;
          const E = u.activeAxis === v;
          return /* @__PURE__ */ c.jsx(
            "line",
            {
              className: `${Tk}${E ? ` ${_k}` : ""}`,
              x1: f,
              y1: m,
              x2: f + j.dx * S,
              y2: m + j.dy * S
            },
            `petal-${v}`
          );
        }),
        /* @__PURE__ */ c.jsx("polygon", { className: Ck, points: b }),
        u.surfacePing && /* @__PURE__ */ c.jsx(
          "circle",
          {
            className: kk,
            cx: u.surfacePing.x,
            cy: u.surfacePing.y,
            r: 10
          },
          u.surfacePing.key
        ),
        !i && nn.map((v, w) => {
          const S = Ec(u.liveVec[v]), j = p[w];
          if (!j) return null;
          const E = f + j.dx * S, M = m + j.dy * S, T = u.activeAxis === v;
          return /* @__PURE__ */ c.jsxs("g", { children: [
            /* @__PURE__ */ c.jsx(
              "circle",
              {
                className: Rk,
                cx: E,
                cy: M,
                r: 14,
                tabIndex: 0,
                role: "slider",
                "aria-label": `${wl[v]} axis`,
                "aria-valuemin": 0,
                "aria-valuemax": 1,
                "aria-valuenow": S,
                onPointerDown: (O) => u.onPointerDown(v, O),
                onKeyDown: (O) => u.onKeyDown(v, O),
                onFocus: () => u.setActiveAxis(v),
                onBlur: () => u.setActiveAxis(null)
              }
            ),
            /* @__PURE__ */ c.jsx(
              "circle",
              {
                className: `${Mk}${T ? ` ${Ak}` : ""}`,
                cx: E,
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
function Gk(t, a, s) {
  return nn.map((i, o) => {
    const u = o / nn.length * Math.PI * 2 - Math.PI / 2;
    return {
      dx: Math.cos(u) * s,
      dy: Math.sin(u) * s
    };
  });
}
function Ec(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Yk({ vec: t, size: a = 36 }) {
  const s = a / 2, i = a / 2, o = a / 2 * 0.86, u = g.useMemo(() => nn.map((f, m) => {
    const y = Ec(t[f]), p = m / nn.length * Math.PI * 2 - Math.PI / 2, b = s + Math.cos(p) * o * y, v = i + Math.sin(p) * o * y;
    return `${b},${v}`;
  }).join(" "), [s, i, o, t]);
  return /* @__PURE__ */ c.jsx("span", { className: Ok, "aria-hidden": "true", children: /* @__PURE__ */ c.jsxs(
    "svg",
    {
      className: Lk,
      width: a,
      height: a,
      viewBox: `0 0 ${a} ${a}`,
      children: [
        /* @__PURE__ */ c.jsx("circle", { className: $k, cx: s, cy: i, r: o }),
        /* @__PURE__ */ c.jsx("polygon", { className: Uk, points: u })
      ]
    }
  ) });
}
var Kk = "_1jqr3aj0", Xk = "_1jqr3aj1", Qk = "_1jqr3aj2", Zk = "_1jqr3aj3", Jk = "_1jqr3aj4", Wk = "_1jqr3aj5", e3 = "_1jqr3aj6", t3 = "_1jqr3aj7";
const nb = 0.05, ab = 0.2;
function n3({
  vec: t,
  onChange: a,
  readOnly: s = !1,
  reduceMotion: i = !1
}) {
  const [o, u] = g.useState(null), f = g.useRef(null), m = g.useRef(/* @__PURE__ */ new Map()), y = g.useCallback(
    (j, E) => {
      const M = Math.max(0, Math.min(1, E));
      a(rs({ ...t, [j]: M }));
    },
    [a, t]
  ), p = g.useCallback((j, E) => {
    const M = m.current.get(j);
    return !M || M.width <= 0 ? 0 : (E - M.left) / M.width;
  }, []), b = g.useCallback(
    (j, E) => {
      if (s) return;
      E.preventDefault();
      const M = E.currentTarget.querySelector("[data-track]");
      M instanceof HTMLElement && m.current.set(j, M.getBoundingClientRect()), E.currentTarget.setPointerCapture(E.pointerId), f.current = j, u(j), y(j, p(j, E.clientX));
    },
    [s, y, p]
  ), v = g.useCallback(
    (j, E) => {
      s || i || f.current === j && y(j, p(j, E.clientX));
    },
    [s, i, y, p]
  ), w = g.useCallback(
    (j, E) => {
      if (f.current === j) {
        try {
          E.currentTarget.releasePointerCapture(E.pointerId);
        } catch {
        }
        f.current = null, m.current.delete(j);
      }
    },
    []
  ), S = g.useCallback(
    (j, E) => {
      if (s) return;
      const M = t[j] ?? 0;
      let T = M;
      switch (E.key) {
        case "ArrowRight":
        case "ArrowUp":
          T = M + nb;
          break;
        case "ArrowLeft":
        case "ArrowDown":
          T = M - nb;
          break;
        case "PageUp":
          T = M + ab;
          break;
        case "PageDown":
          T = M - ab;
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
      E.preventDefault(), u(j), y(j, T);
    },
    [s, y, t]
  );
  return /* @__PURE__ */ c.jsx("div", { className: Kk, role: "group", "aria-label": "Emotion axis sliders", children: nn.map((j) => {
    const E = a3(t[j] ?? 0), M = E > 0.05, T = o === j, O = wl[j];
    return /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: `${Xk}${M ? ` ${Qk}` : ""}${T ? ` ${Zk}` : ""}`,
        role: "slider",
        "aria-label": `${O} intensity`,
        "aria-valuemin": 0,
        "aria-valuemax": 1,
        "aria-valuenow": Number(E.toFixed(2)),
        "aria-readonly": s,
        disabled: s,
        onPointerDown: (R) => b(j, R),
        onPointerMove: (R) => v(j, R),
        onPointerUp: (R) => w(j, R),
        onPointerCancel: (R) => w(j, R),
        onKeyDown: (R) => S(j, R),
        onFocus: () => u(j),
        onBlur: () => u(null),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: Jk, children: O }),
          /* @__PURE__ */ c.jsx("span", { className: Wk, "data-track": "true", children: /* @__PURE__ */ c.jsx(
            "span",
            {
              className: e3,
              style: { width: `${E * 100}%` },
              "aria-hidden": "true"
            }
          ) }),
          /* @__PURE__ */ c.jsx("span", { className: t3, children: E.toFixed(2) })
        ]
      },
      j
    );
  }) });
}
function a3(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
var rb = "gvwvwg0", r3 = "gvwvwg2", s3 = "gvwvwg3", i3 = "gvwvwg8", l3 = "gvwvwg9", o3 = "gvwvwga", c3 = "gvwvwgb", u3 = "gvwvwgc", d3 = "gvwvwgd", f3 = "gvwvwge";
function h3({
  presets: t,
  activePresetId: a,
  onSelect: s,
  onDelete: i
}) {
  return t.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: rb, children: [
    /* @__PURE__ */ c.jsx("span", { className: r3, children: "Preset library" }),
    /* @__PURE__ */ c.jsx("span", { className: s3, children: "No presets yet. Save your current vector to build the library." })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: rb, children: [
    /* @__PURE__ */ c.jsx("span", { className: f3, children: "Preset library" }),
    /* @__PURE__ */ c.jsx("div", { className: i3, children: t.map((o) => {
      const u = m3(o), f = o.presetId === a;
      return /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${l3}${f ? ` ${c3}` : ""}`,
          children: [
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                className: o3,
                onClick: () => s(o),
                "aria-pressed": f,
                children: [
                  /* @__PURE__ */ c.jsx(Yk, { vec: u, size: 28 }),
                  /* @__PURE__ */ c.jsx("span", { className: u3, children: o.presetName })
                ]
              }
            ),
            i && /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: d3,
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
const mh = [
  "happy",
  "angry",
  "sad",
  "afraid",
  "disgusted",
  "melancholic",
  "surprised",
  "calm"
];
function m3(t) {
  const a = mh.reduce(
    (i, o) => ({ ...i, [o]: 0 }),
    {}
  );
  if (!Array.isArray(t.vector)) return a;
  const s = mh.reduce(
    (i, o, u) => ({ ...i, [o]: t.vector[u] ?? 0 }),
    a
  );
  return rs(s);
}
function Of(t) {
  return mh.map((a) => t[a] ?? 0);
}
const p3 = [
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
], g3 = [
  "very",
  "extremely",
  "deeply",
  "intensely",
  "absolutely",
  "totally",
  "really",
  "so"
], v3 = [
  "slightly",
  "a bit",
  "a little",
  "kinda",
  "kind of",
  "somewhat",
  "barely"
], y3 = ["not", "no", "never", "without", "lack", "lacking", "free of"];
function b3(t) {
  const a = t.toLowerCase().trim();
  if (!a) return { ...ai };
  const i = a.split(/\s+/).some((f) => g3.includes(f)) ? 1.2 : 1, o = v3.some((f) => a.includes(f)) ? 0.55 : 1, u = { ...ai };
  for (const f of p3) {
    let m = 0;
    for (const y of f.keywords) {
      const p = y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"), v = new RegExp(`\\b${p}\\b`).exec(a);
      if (!v) continue;
      const w = v.index, S = a.slice(0, w), j = Math.max(
        S.lastIndexOf(","),
        S.lastIndexOf(";"),
        S.lastIndexOf(" but "),
        S.lastIndexOf(" yet ")
      ), M = S.slice(j >= 0 ? j : 0).slice(-30);
      y3.some((T) => new RegExp(`\\b${T}\\b`).test(M)) || (m += 1);
    }
    if (m > 0) {
      const y = f.weight * Math.min(1, 0.55 + 0.2 * (m - 1)) * i * o;
      u[f.axis] = Math.min(1, y);
    }
  }
  return nn.every((f) => u[f] === 0) && (u.calm = 0.4), rs(u);
}
const x3 = [
  { id: "emotion_vector", label: "Vector" },
  { id: "qwen_template", label: "Qwen" }
];
function S3({
  value: t,
  onChange: a,
  deploymentId: s,
  presets: i,
  onPresetsChange: o
}) {
  const u = t.mode ?? "emotion_vector", f = u === "none" || u === "audio_ref" ? "emotion_vector" : u, m = g.useMemo(() => w3(t.vector), [t.vector]), y = t.emotionAlpha ?? 1, [p, b] = g.useState(null), [v, w] = g.useState(!1), [S, j] = g.useState(null), [E, M] = g.useState(""), [T, O] = g.useState(!1), R = g.useRef(!0);
  g.useEffect(() => (R.current = !0, () => {
    R.current = !1;
  }), []), g.useEffect(() => {
    T || M(W0(m));
  }, [m, T]);
  const C = (U) => {
    a({ ...t, mode: U });
  }, P = (U) => {
    a({
      ...t,
      mode: "emotion_vector",
      vector: Of(U)
    }), S && j(null);
  }, K = () => {
    P(rs(ai));
  }, J = (U) => {
    const te = Math.max(0, Math.min(10, Number.isFinite(U) ? U : 1));
    a({ ...t, emotionAlpha: te });
  }, D = async () => {
    const U = E.trim();
    if (U) {
      w(!0), b(null);
      try {
        const te = await kM(s, U, Of(m));
        if (!R.current) return;
        o(
          j3([te, ...i.filter((fe) => fe.presetId !== te.presetId)])
        ), j(te.presetId), O(!1);
      } catch (te) {
        R.current && b(sb(te));
      } finally {
        R.current && w(!1);
      }
    }
  }, B = async (U) => {
    const te = [...i];
    o(i.filter((fe) => fe.presetId !== U)), S === U && j(null);
    try {
      await DM(s, U);
    } catch (fe) {
      R.current && (o(te), b(sb(fe)));
    }
  }, z = (U) => {
    j(U.presetId), a({
      ...t,
      mode: "emotion_vector",
      vector: U.vector
    });
  }, G = (U) => {
    a({ ...t, mode: "qwen_template", qwenTemplate: U });
  }, ee = Ik(m), Q = Bk(m), Z = nS(m, 3), ne = Z.length > 0 && E.trim().length > 0 && !v, A = W0(m) || "name your preset…", $ = f !== "emotion_vector";
  return /* @__PURE__ */ c.jsxs("div", { className: GA, children: [
    /* @__PURE__ */ c.jsxs("div", { className: YA, children: [
      /* @__PURE__ */ c.jsx("span", { className: G0, children: "Emotion mode" }),
      /* @__PURE__ */ c.jsx("div", { className: KA, role: "radiogroup", "aria-label": "Emotion mode", children: x3.map((U) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": f === U.id,
          className: `${XA}${f === U.id ? ` ${QA}` : ""}`,
          onClick: () => C(U.id),
          children: U.label
        },
        U.id
      )) })
    ] }),
    f === "qwen_template" && /* @__PURE__ */ c.jsxs("div", { className: ik, children: [
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          className: lk,
          placeholder: 'e.g. "Friendly teen, slightly skeptical"',
          value: t.qwenTemplate ?? "",
          onChange: (U) => G(U.target.value)
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: ok, children: [
        /* @__PURE__ */ c.jsx(
          Xe,
          {
            variant: "secondary",
            onClick: () => {
              const U = (t.qwenTemplate ?? "").trim();
              if (!U) return;
              const te = b3(U);
              a({
                ...t,
                mode: "emotion_vector",
                vector: Of(te)
              });
            },
            disabled: !(t.qwenTemplate ?? "").trim(),
            children: "Map to vector →"
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: Z0, children: "Heuristic v1: keyword-based mapping. Switches to vector mode on success." })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Z0, children: [
        "The Qwen prompt is mapped to a vector at synth time. Per-line",
        " ",
        /* @__PURE__ */ c.jsx("code", { children: "[Char|qwen:…]" }),
        " overrides take precedence."
      ] })
    ] }),
    f === "emotion_vector" && /* @__PURE__ */ c.jsxs("div", { className: rk, children: [
      /* @__PURE__ */ c.jsx("div", { className: `${w0} ${ZA}`, children: /* @__PURE__ */ c.jsx(
        Pk,
        {
          vec: m,
          onChange: P,
          readOnly: $
        }
      ) }),
      /* @__PURE__ */ c.jsxs("div", { className: `${w0} ${JA}`, children: [
        /* @__PURE__ */ c.jsxs("div", { className: WA, children: [
          /* @__PURE__ */ c.jsx("span", { className: G0, children: "Dominant" }),
          /* @__PURE__ */ c.jsx("span", { className: ek, children: ee ? wl[ee].toLowerCase() : "neutral" }),
          /* @__PURE__ */ c.jsxs("span", { className: tk, children: [
            "‖v‖ = ",
            Q.toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(n3, { vec: m, onChange: P, readOnly: $ }),
        /* @__PURE__ */ c.jsx("div", { className: nk, children: /* @__PURE__ */ c.jsxs(
          Xe,
          {
            variant: "ghost",
            size: "sm",
            onClick: K,
            disabled: $ || Q < 1e-3,
            "aria-label": "Reset emotion vector",
            children: [
              /* @__PURE__ */ c.jsxs(
                "svg",
                {
                  className: ak,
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
      /* @__PURE__ */ c.jsxs("div", { className: Y0, children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          /* @__PURE__ */ c.jsx("span", { className: K0, children: "Alpha" }),
          /* @__PURE__ */ c.jsx("br", {}),
          /* @__PURE__ */ c.jsx("span", { className: sk, children: "Global mix · per-line overrides bypass it" })
        ] }),
        /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 10,
            step: 0.01,
            value: y,
            className: X0,
            style: { "--fill": `${y * 10}%` },
            onChange: (U) => J(Number(U.target.value)),
            "aria-label": "Emotion alpha"
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: Q0, children: [
          (y * 100).toFixed(0),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${uk}${Z.length === 0 ? ` ${dk}` : ""}`,
          children: [
            /* @__PURE__ */ c.jsxs("div", { className: fk, children: [
              /* @__PURE__ */ c.jsx("span", { className: hk, children: "Save current as preset" }),
              Z.length === 0 && /* @__PURE__ */ c.jsx("span", { className: mk, children: "adjust the radar to enable" })
            ] }),
            /* @__PURE__ */ c.jsxs("div", { className: pk, children: [
              /* @__PURE__ */ c.jsx("div", { className: gk, children: Z.length === 0 ? /* @__PURE__ */ c.jsx("span", { className: `${J0} ${yk}`, children: "no axes set" }) : Z.map((U) => /* @__PURE__ */ c.jsxs("span", { className: J0, children: [
                U.label.toLowerCase(),
                /* @__PURE__ */ c.jsx("b", { className: vk, children: U.value.toFixed(2) })
              ] }, U.key)) }),
              /* @__PURE__ */ c.jsxs("div", { className: bk, children: [
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    type: "text",
                    className: xk,
                    placeholder: A,
                    value: E,
                    disabled: Z.length === 0 || v,
                    onChange: (U) => {
                      M(U.target.value), O(!0);
                    },
                    onKeyDown: (U) => {
                      U.key === "Enter" && ne && D();
                    },
                    "aria-label": "Preset name"
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  Xe,
                  {
                    variant: "primary",
                    disabled: !ne,
                    onClick: D,
                    children: v ? "Saving…" : "+ Save"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx(
        h3,
        {
          presets: i,
          activePresetId: S,
          onSelect: z,
          onDelete: B
        }
      )
    ] }),
    f === "qwen_template" && /* @__PURE__ */ c.jsxs("div", { className: Y0, children: [
      /* @__PURE__ */ c.jsx("span", { className: K0, children: "Alpha" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "range",
          min: 0,
          max: 10,
          step: 0.01,
          value: y,
          className: X0,
          style: { "--fill": `${y * 10}%` },
          onChange: (U) => J(Number(U.target.value)),
          "aria-label": "Emotion alpha"
        }
      ),
      /* @__PURE__ */ c.jsxs("span", { className: Q0, children: [
        (y * 100).toFixed(0),
        "%"
      ] })
    ] }),
    p && /* @__PURE__ */ c.jsx("div", { className: ck, children: p })
  ] });
}
function w3(t) {
  if (!t || !Array.isArray(t)) return rs(ai);
  const a = { ...ai };
  return nn.forEach((s, i) => {
    const o = t[i];
    a[s] = Number.isFinite(o) ? Math.max(0, Math.min(1, o)) : 0;
  }), a;
}
function j3(t) {
  return [...t].sort((a, s) => s.updatedAt - a.updatedAt);
}
function sb(t) {
  return t instanceof is || t instanceof Error ? t.message : "Unknown error";
}
var um = "_5u1uau0", Ba = "_5u1uau1", E3 = "_5u1uau2", Sa = "_5u1uau3", yr = "_5u1uau4", Lf = "_5u1uau5", ac = "_5u1uau6", N3 = "_5u1uau7", C3 = "_5u1uau8", T3 = "_5u1uau9", _3 = "_5u1uaua", Dc = "_5u1uaub", $f = "_5u1uauc", R3 = "_5u1uaud", ib = "_5u1uaue", rc = "_5u1uauf", sc = "_5u1uaug", M3 = "_5u1uauh";
const Uf = [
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
], A3 = ["mp3", "wav", "flac"], ic = 0.5, If = 2, k3 = 0.05, D3 = 0.8, z3 = 0.8, lb = 42, O3 = 80, L3 = 1, $3 = "Text token budget per phrase (40–120). Shorter phrases reduce peak memory; the complete Storyboard segment remains one audio clip.", ob = "The voice is mono. Stereo writes a dual-mono file (identical L/R) — twice the size, no extra audio — only for tools that reject mono input.";
function Ps(t, a, s) {
  const i = t[a];
  if (typeof i == "number" && Number.isFinite(i)) return i;
  if (typeof i == "string") {
    const o = Number(i);
    if (Number.isFinite(o)) return o;
  }
  return s;
}
function U3({
  outputFormat: t,
  onOutputFormatChange: a,
  speedFactor: s,
  onSpeedFactorChange: i,
  cachePolicy: o,
  onCachePolicyChange: u,
  generation: f,
  onGenerationChange: m,
  experimentalModel: y = !1,
  phraseRendering: p = f.speech_render_policy === "phrases-v1"
}) {
  const b = g.useId(), v = g.useId(), w = g.useId(), S = g.useId(), j = g.useId(), E = g.useId(), M = g.useId(), T = g.useId(), O = g.useId(), [R, C] = g.useState(null), P = (F, q) => {
    m({ ...f, [F]: q });
  }, K = f.seed === void 0 || f.seed === null ? "random" : "fixed", J = (F) => {
    if (F !== K)
      if (F === "random") {
        const q = { ...f };
        delete q.seed, m(q);
      } else {
        const q = Ps(f, "seed", lb);
        m({ ...f, seed: q });
      }
  }, D = Uf.find((F) => F.id === o) ?? Uf[0], B = (s - ic) / (If - ic) * 100, z = f.temperature === void 0 ? D3 : f.temperature, G = !hh(z), ee = Ps(f, "top_p", z3), Q = Ps(f, "seed", lb), Z = Ps(
    f,
    "max_text_tokens_per_segment",
    O3
  ), ne = Ps(f, "output_channels", 1) >= 2, A = Ps(f, "num_beams", 10), $ = f.num_beams !== void 0 && typeof f.num_beams != "number" || !Number.isInteger(A) || A < 5 || A > 10, U = p && (f.max_text_tokens_per_segment !== void 0 && typeof f.max_text_tokens_per_segment != "number" || !Number.isInteger(Z) || Z < 40 || Z > 120), te = p ? 40 : 1, fe = p ? 120 : 800, k = p ? $3 : "Max text tokens synthesized per chunk. Larger chunks mean fewer splits, but can hit the audio cap.", ae = (F) => {
    if (F !== ne)
      if (F)
        m({ ...f, output_channels: 2 });
      else {
        const q = { ...f };
        delete q.output_channels, m(q);
      }
  };
  return /* @__PURE__ */ c.jsxs("div", { className: um, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: T, className: Sa, children: "Beams" }),
      /* @__PURE__ */ c.jsxs("div", { className: yr, children: [
        /* @__PURE__ */ c.jsxs(
          "select",
          {
            id: T,
            className: Lf,
            value: $ ? "invalid" : A,
            "aria-invalid": $,
            "aria-describedby": R ? `${T}-error` : void 0,
            onChange: (F) => {
              const q = Number(F.currentTarget.value);
              if (!Number.isInteger(q) || q < 5 || q > 10) {
                C("Choose a whole number from 5 to 10.");
                return;
              }
              C(null), P("num_beams", q);
            },
            children: [
              $ && /* @__PURE__ */ c.jsxs("option", { value: "invalid", disabled: !0, children: [
                String(f.num_beams ?? A),
                " (choose 5–10)"
              ] }),
              [5, 6, 7, 8, 9, 10].map((F) => /* @__PURE__ */ c.jsx("option", { value: F, children: F }, F))
            ]
          }
        ),
        /* @__PURE__ */ c.jsx("span", { className: $f, children: "More beams use more memory." })
      ] })
    ] }),
    R && /* @__PURE__ */ c.jsx("p", { id: `${T}-error`, role: "alert", children: R }),
    ($ || U) && /* @__PURE__ */ c.jsxs("p", { role: "alert", children: [
      "Update the saved settings before generating: beams must be 5–10",
      p ? " and phrase chunk size must be 40–120" : "",
      "."
    ] }),
    y && /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: O, className: Sa, children: "Language" }),
      /* @__PURE__ */ c.jsxs(
        "select",
        {
          id: O,
          className: Lf,
          value: String(f.lang ?? "EN"),
          onChange: (F) => m({ ...f, lang: F.currentTarget.value }),
          children: [
            /* @__PURE__ */ c.jsx("option", { value: "EN", children: "English" }),
            /* @__PURE__ */ c.jsx("option", { value: "ZH", children: "Chinese" }),
            /* @__PURE__ */ c.jsx("option", { value: "JA", children: "Japanese" }),
            /* @__PURE__ */ c.jsx("option", { value: "ES", children: "Spanish" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: b, className: Sa, children: "Format" }),
      /* @__PURE__ */ c.jsx("div", { className: yr, children: /* @__PURE__ */ c.jsx(
        "select",
        {
          id: b,
          className: Lf,
          value: t,
          onChange: (F) => a(F.currentTarget.value),
          children: A3.map((F) => /* @__PURE__ */ c.jsx("option", { value: F, children: F }, F))
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: v, className: Sa, children: "Speed" }),
      /* @__PURE__ */ c.jsxs("div", { className: `${yr} ${N3}`, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: v,
            type: "range",
            className: C3,
            min: ic,
            max: If,
            step: k3,
            value: s,
            style: { "--range-pct": `${B}%` },
            onChange: (F) => i(Number(F.currentTarget.value)),
            "aria-valuemin": ic,
            "aria-valuemax": If,
            "aria-valuenow": s
          }
        ),
        /* @__PURE__ */ c.jsxs("span", { className: T3, children: [
          s.toFixed(2),
          "×"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: E3, role: "radiogroup", "aria-label": "Cache policy", children: [
      /* @__PURE__ */ c.jsx("span", { className: Sa, children: "Cache" }),
      /* @__PURE__ */ c.jsx("div", { className: _3, children: Uf.map((F) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": o === F.id,
          className: Dc,
          onClick: () => u(F.id),
          title: F.help,
          children: F.label
        },
        F.id
      )) }),
      /* @__PURE__ */ c.jsx("p", { className: $f, "aria-live": "polite", children: D.help })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: R3, "aria-hidden": "true" }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: w, className: Sa, children: "Temperature" }),
      /* @__PURE__ */ c.jsxs("div", { className: yr, children: [
        /* @__PURE__ */ c.jsx(
          "input",
          {
            id: w,
            type: "number",
            className: ac,
            min: 0,
            step: "any",
            value: typeof z == "string" || hh(z) || typeof z == "number" && Number.isFinite(z) ? z : "",
            "aria-invalid": G,
            "aria-describedby": G ? `${w}-error` : void 0,
            onChange: (F) => {
              const q = F.currentTarget.value;
              m({ ...f, temperature: q === "" ? "" : Number(q) });
            }
          }
        ),
        G && /* @__PURE__ */ c.jsx("span", { id: `${w}-error`, className: $f, role: "alert", children: "Enter a finite temperature greater than 0 before generating." })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: S, className: Sa, children: "Top-p" }),
      /* @__PURE__ */ c.jsx("div", { className: yr, children: /* @__PURE__ */ c.jsx(
        "input",
        {
          id: S,
          type: "number",
          className: ac,
          min: 0,
          max: 1,
          step: 0.05,
          value: ee,
          onChange: (F) => P("top_p", Number(F.currentTarget.value))
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: E, className: Sa, title: k, children: "Chunk size" }),
      /* @__PURE__ */ c.jsx("div", { className: yr, children: /* @__PURE__ */ c.jsx(
        "input",
        {
          id: E,
          type: "number",
          className: ac,
          min: te,
          max: fe,
          step: L3,
          value: Z,
          "aria-invalid": U,
          title: k,
          onChange: (F) => {
            const q = Number(F.currentTarget.value);
            Number.isFinite(q) && P(
              "max_text_tokens_per_segment",
              Math.min(fe, Math.max(te, Math.trunc(q)))
            );
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sa, id: `${M}-label`, title: ob, children: "Channels" }),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${yr} ${ib}`,
          role: "radiogroup",
          "aria-labelledby": `${M}-label`,
          children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": !ne,
                className: `${rc} ${ne ? "" : sc}`,
                onClick: () => ae(!1),
                children: "Mono"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": ne,
                className: `${rc} ${ne ? sc : ""}`,
                onClick: () => ae(!0),
                title: ob,
                children: "Stereo"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: Ba, children: [
      /* @__PURE__ */ c.jsx("span", { className: Sa, id: `${j}-label`, children: "Seed" }),
      /* @__PURE__ */ c.jsxs(
        "div",
        {
          className: `${yr} ${ib}`,
          role: "radiogroup",
          "aria-labelledby": `${j}-label`,
          children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": K === "fixed",
                className: `${rc} ${K === "fixed" ? sc : ""}`,
                onClick: () => J("fixed"),
                children: "Fixed"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": K === "random",
                className: `${rc} ${K === "random" ? sc : ""}`,
                onClick: () => J("random"),
                title: "A fresh seed is rolled for every run — output varies",
                children: "Random"
              }
            ),
            K === "fixed" ? /* @__PURE__ */ c.jsx(
              "input",
              {
                id: j,
                type: "number",
                className: ac,
                step: 1,
                value: Q,
                onChange: (F) => P("seed", Math.trunc(Number(F.currentTarget.value))),
                "aria-label": "Fixed seed value"
              }
            ) : /* @__PURE__ */ c.jsx("span", { className: M3, "aria-live": "polite", children: "auto · rolls each run" })
          ]
        }
      )
    ] })
  ] });
}
function cb(t) {
  return vt(`/deployments/${t}/engine-settings`);
}
function I3(t, a) {
  return vt(`/deployments/${t}/engine-settings`, {
    method: "PATCH",
    body: JSON.stringify({ modelFamily: a })
  });
}
async function B3(t) {
  const a = await vt("/families/indextts-2-5", { signal: t });
  if (!a || !["available", "not_installed", "partial", "incompatible"].includes(a.status))
    throw new Error("Could not determine whether IndexTTS-2.5 is installed.");
  return a;
}
async function V3(t, a) {
  const s = await fetch(`/api/v1/model-store/downloads/${encodeURIComponent(t)}`, { signal: a, headers: { accept: "application/json" } });
  if (!s.ok) throw new Error("Could not check the model download. Check Downloads for details.");
  const o = (await s.json())?.data?.state;
  if (!o || !["queued", "downloading", "paused", "downloaded", "failed", "incompatible", "auth_required", "not_downloaded"].includes(o))
    throw new Error("The model download status is unavailable. Check Downloads for details.");
  return o;
}
async function q3(t) {
  const a = "/families/indextts-2-5/install", s = await vt(`${a}-hint`, { signal: t });
  if (s.hostEndpoint !== `${sa}${a}` || !s.installRequest || typeof s.installRequest != "object" || Array.isArray(s.installRequest))
    throw new Error("The model download request is unavailable. Reload and try again.");
  const i = await vt(a, {
    method: "POST",
    body: JSON.stringify(s.installRequest),
    signal: t
  });
  if (typeof i.jobId != "string" || i.jobId.length === 0)
    throw new Error("The model download did not return a job. Check Downloads before retrying.");
  return i;
}
var aS = "udlddx0 _5u1uauc";
function H3({ disabled: t }) {
  const [a, s] = g.useState({ phase: "checking", message: "Checking IndexTTS-2.5 installation…" }), [i, o] = g.useState(null), [u, f] = g.useState(0), [m, y] = g.useState(!1), [p, b] = g.useState(null), v = g.useRef(null);
  g.useEffect(() => () => {
    v.current?.abort(), v.current = null;
  }, []), g.useEffect(() => {
    if (m) return;
    let S = !1, j = !1, E, M;
    const T = Date.now() + 1800 * 1e3, O = async () => {
      if (S || j) return;
      clearTimeout(E), j = !0, M = new AbortController();
      const C = setTimeout(() => M?.abort(), 15e3);
      try {
        const P = await B3(M.signal);
        if (S) return;
        if (P.status === "available") {
          s({ phase: "installed", message: "IndexTTS-2.5 installed." });
          return;
        }
        if (!i) {
          s(P.status === "not_installed" ? { phase: "absent", message: "IndexTTS-2.5 is not installed." } : { phase: "retry", message: P.statusDetail || "IndexTTS-2.5 installation is incomplete or incompatible. Retry the download." });
          return;
        }
        const K = await V3(i, M.signal);
        if (S) return;
        if (["failed", "incompatible", "auth_required", "not_downloaded"].includes(K)) {
          s({ phase: "retry", message: K === "not_downloaded" ? "IndexTTS-2.5 download was cancelled. Retry when ready." : "IndexTTS-2.5 download did not finish successfully. Check Downloads for details, then retry." });
          return;
        }
        if (Date.now() >= T) throw new Error("Installation is not ready yet. Check Downloads, then check installation again.");
        s({ phase: "active", message: K === "paused" ? "IndexTTS-2.5 download paused. Resume it in Downloads." : K === "downloaded" ? "Verifying IndexTTS-2.5 installation…" : "IndexTTS-2.5 download in progress. See Downloads for details." }), E = setTimeout(() => {
          O();
        }, 2e3);
      } catch (P) {
        S || s({ phase: "error", message: M.signal.aborted ? "Installation status check timed out. Check installation again." : P instanceof Error ? P.message : "Could not check the model installation." });
      } finally {
        clearTimeout(C), j = !1;
      }
    };
    p ? s(p) : (s({ phase: "checking", message: "Checking IndexTTS-2.5 installation…" }), O());
    const R = () => {
      O();
    };
    return window.addEventListener("focus", R), () => {
      S = !0, clearTimeout(E), M?.abort(), window.removeEventListener("focus", R);
    };
  }, [i, m, u, p]);
  const w = async () => {
    if (v.current) return;
    const S = new AbortController();
    v.current = S, b(null), y(!0), s({ phase: "queuing", message: "Queuing IndexTTS-2.5 download…" });
    const j = setTimeout(() => S.abort(), 15e3);
    try {
      const E = await q3(S.signal);
      S.signal.aborted || o(E.jobId);
    } catch (E) {
      v.current === S && b(S.signal.aborted ? { phase: "error", message: "Download request timed out. Check Downloads and check installation before retrying." } : { phase: "retry", message: E instanceof Error ? E.message : "Could not queue the model download." });
      return;
    } finally {
      clearTimeout(j), v.current === S && (v.current = null, y(!1));
    }
  };
  return /* @__PURE__ */ c.jsxs("div", { className: um, children: [
    /* @__PURE__ */ c.jsx("output", { className: aS, children: a.message }),
    (a.phase === "absent" || a.phase === "retry") && /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: Dc,
        disabled: t || m,
        onClick: () => {
          w();
        },
        children: a.phase === "retry" ? "Retry IndexTTS-2.5 download" : "Download IndexTTS-2.5"
      }
    ),
    a.phase === "error" && /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        className: Dc,
        disabled: t,
        onClick: () => {
          b(null), f((S) => S + 1);
        },
        children: "Check installation again"
      }
    )
  ] });
}
function F3({ deploymentId: t, onFamilyChange: a, onBusyChange: s }) {
  const [i, o] = g.useState(null), [u, f] = g.useState(!0), [m, y] = g.useState(null), [p, b] = g.useState(0), v = g.useRef(0);
  g.useEffect(() => {
    v.current += 1;
    let S = !1;
    return f(!0), o(null), y(null), a(null), s(!0), cb(t).then((j) => {
      if (!S) {
        if (j.modelFamily !== "indextts-2" && j.modelFamily !== "indextts-2-5")
          throw new Error("Unsupported speech model. Select a supported deployment.");
        o(j.modelFamily), a(j.modelFamily);
      }
    }).catch((j) => {
      S || y(j instanceof Error ? j.message : "Could not load the speech model.");
    }).finally(() => {
      S || (f(!1), s(!1));
    }), () => {
      S = !0, v.current += 1;
    };
  }, [t, a, s, p]);
  const w = g.useCallback(async (S) => {
    const j = v.current;
    f(!0), s(!0), y(null);
    try {
      const E = await I3(t, S);
      if (j !== v.current) return;
      if (E.modelFamily !== S) throw new Error("The speech model selection was not saved.");
      o(E.modelFamily), a(E.modelFamily);
    } catch (E) {
      if (j !== v.current) return;
      if (y(E instanceof Error ? E.message : "Could not change the speech model."), !(E instanceof is && E.status >= 400 && E.status < 500 && E.status !== 408)) {
        o(null), a(null);
        try {
          const T = await cb(t);
          if (j !== v.current) return;
          if (T.modelFamily !== "indextts-2" && T.modelFamily !== "indextts-2-5")
            throw new Error("Cannot confirm the selected speech model.");
          o(T.modelFamily), a(T.modelFamily);
        } catch (T) {
          j === v.current && y(T instanceof Error ? T.message : "Cannot confirm the selected speech model.");
        }
      }
    } finally {
      j === v.current && (f(!1), s(!1));
    }
  }, [t, a, s]);
  return /* @__PURE__ */ c.jsxs("div", { className: um, children: [
    /* @__PURE__ */ c.jsx(
      Ml,
      {
        checked: i === "indextts-2-5",
        disabled: u || i === null,
        onChange: (S) => {
          w(S ? "indextts-2-5" : "indextts-2");
        },
        label: "Use IndexTTS-2.5 (experimental)"
      }
    ),
    /* @__PURE__ */ c.jsx("output", { className: aS, children: u ? "Loading model settings…" : i === "indextts-2-5" ? "IndexTTS-2.5 selected. First start may download supporting models." : i === "indextts-2" ? "IndexTTS-2 selected for the next generation." : "Model selection unavailable." }),
    m && /* @__PURE__ */ c.jsx("p", { role: "alert", children: m }),
    m && i === null && /* @__PURE__ */ c.jsx("button", { type: "button", className: Dc, onClick: () => b((S) => S + 1), children: "Retry model settings" }),
    i === "indextts-2-5" && /* @__PURE__ */ c.jsx(H3, { disabled: u }, t)
  ] });
}
var P3 = "iv43qk0", ub = "iv43qk1", G3 = "iv43qk2", db = "iv43qk3", Y3 = "iv43qk4", K3 = "iv43qk5", X3 = "iv43qk6", Q3 = "iv43qk7", Z3 = { vector: "iv43qk8", qwen: "iv43qk9", preset: "iv43qka", audio: "iv43qkb", raw: "iv43qkc" }, J3 = "iv43qkd", W3 = "iv43qke", Bf = "iv43qkf", Vf = "iv43qkg";
function e5({
  lines: t,
  characterColors: a,
  onLineClick: s
}) {
  if (t.length === 0)
    return /* @__PURE__ */ c.jsx("p", { className: J3, children: "Paste dialogue above to see character-tagged lines, override badges, and per-line previews here." });
  const i = t.length, o = t.filter((f) => f.character !== null).length, u = i - o;
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { className: W3, children: [
      /* @__PURE__ */ c.jsxs("span", { className: Bf, children: [
        /* @__PURE__ */ c.jsx("span", { className: Vf, children: i }),
        "lines"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Bf, children: [
        /* @__PURE__ */ c.jsx("span", { className: Vf, children: o }),
        "spoken"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Bf, children: [
        /* @__PURE__ */ c.jsx("span", { className: Vf, children: u }),
        "narration"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("ol", { className: P3, children: t.map((f) => /* @__PURE__ */ c.jsx(
      t5,
      {
        line: f,
        ...f.character && a[f.character] ? { color: a[f.character] } : {},
        ...s ? { onClick: () => s(f.idx) } : {}
      },
      f.idx
    )) })
  ] });
}
function t5({ line: t, color: a, onClick: s }) {
  return t.character === null ? /* @__PURE__ */ c.jsxs("li", { className: `${ub} ${G3}`, children: [
    /* @__PURE__ */ c.jsx("span", { className: db, children: String(t.idx + 1).padStart(2, "0") }),
    /* @__PURE__ */ c.jsx("span", { className: X3, children: t.text })
  ] }) : /* @__PURE__ */ c.jsxs(
    "li",
    {
      className: ub,
      onClick: s,
      style: s ? { cursor: "pointer" } : void 0,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: db, children: String(t.idx + 1).padStart(2, "0") }),
        /* @__PURE__ */ c.jsx("span", { className: Y3, style: a ? { color: a } : void 0, children: t.character }),
        /* @__PURE__ */ c.jsxs("span", { className: K3, children: [
          t.text,
          t.override && /* @__PURE__ */ c.jsxs("span", { className: `${Q3} ${Z3[t.override.kind]}`, children: [
            t.override.kind,
            t.override.label ? ` · ${t.override.label}` : ""
          ] })
        ] })
      ]
    }
  );
}
var n5 = "_46z95i0", a5 = "_46z95i1", r5 = "_46z95i2", s5 = "_46z95i3", i5 = "_46z95i4", l5 = "_46z95i5", o5 = "_46z95i6";
const c5 = {
  intensity: 0.6,
  pace: 1,
  pitchSt: 0
};
function u5({ value: t, onChange: a }) {
  return /* @__PURE__ */ c.jsxs("div", { className: n5, children: [
    /* @__PURE__ */ c.jsx(
      qf,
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
      qf,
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
      qf,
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
function qf({ label: t, sub: a, min: s, max: i, step: o, format: u, value: f, onChange: m }) {
  const y = (f - s) / (i - s) * 100, p = `perf-${t.toLowerCase()}`;
  return /* @__PURE__ */ c.jsxs("div", { className: a5, children: [
    /* @__PURE__ */ c.jsxs("div", { className: r5, children: [
      /* @__PURE__ */ c.jsx("label", { htmlFor: p, className: s5, children: t }),
      /* @__PURE__ */ c.jsx("span", { className: i5, children: a })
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
        className: l5,
        style: { "--fill": `${y}%` },
        onChange: (b) => m(Number(b.target.value))
      }
    ),
    /* @__PURE__ */ c.jsx("span", { className: o5, children: u(f) })
  ] });
}
var d5 = "qe93dj0", f5 = "qe93dj1", h5 = "qe93dj2", m5 = "qe93dj3", p5 = "qe93dj4", g5 = "qe93dj5", v5 = "qe93dj6", y5 = { ok: "qe93dj7", warn: "qe93dj8", info: "qe93dj9" }, b5 = "qe93dja", x5 = "qe93djb";
function S5({ checks: t }) {
  const a = t.filter((s) => s.status === "ok").length;
  return /* @__PURE__ */ c.jsxs("div", { className: d5, children: [
    /* @__PURE__ */ c.jsxs("header", { className: f5, children: [
      /* @__PURE__ */ c.jsx("span", { className: h5, children: "Pre-flight" }),
      /* @__PURE__ */ c.jsxs("span", { className: m5, children: [
        a,
        "/",
        t.length,
        " OK"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("ul", { className: p5, children: t.map((s) => /* @__PURE__ */ c.jsxs("li", { className: g5, children: [
      /* @__PURE__ */ c.jsx(
        "span",
        {
          "aria-hidden": "true",
          className: `${v5} ${y5[s.status]}`
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: b5, children: s.label }),
      s.detail && /* @__PURE__ */ c.jsx("span", { className: x5, children: s.detail })
    ] }, s.id)) })
  ] });
}
var fb = "_17fbpt30", hb = "_17fbpt31", mb = "_17fbpt32", w5 = "_17fbpt33", j5 = "_17fbpt34", E5 = "_17fbpt35", pb = "_17fbpt36", N5 = "_17fbpt37", C5 = "_17fbpt38";
const T5 = {
  completed: "success",
  running: "accent",
  queued: "neutral",
  failed: "danger",
  cancelled: "faint",
  partial: "warning"
};
function _5({
  runs: t,
  deploymentId: a,
  onOpenQueue: s,
  onOpenRun: i,
  emptyHint: o
}) {
  return t.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: fb, children: [
    /* @__PURE__ */ c.jsx("header", { className: hb, children: /* @__PURE__ */ c.jsx(
      "a",
      {
        className: mb,
        href: `/#/extensions/nexus.audio.emotiontts/${encodeURIComponent(a)}/queue`,
        onClick: s ? (u) => {
          u.preventDefault(), s();
        } : void 0,
        children: "Open queue →"
      }
    ) }),
    /* @__PURE__ */ c.jsx("p", { className: N5, children: "No runs yet." }),
    /* @__PURE__ */ c.jsx("p", { className: C5, children: o ?? "Hit Generate to enqueue a batch." })
  ] }) : /* @__PURE__ */ c.jsxs("div", { className: fb, children: [
    /* @__PURE__ */ c.jsxs("header", { className: hb, children: [
      /* @__PURE__ */ c.jsx("span", {}),
      /* @__PURE__ */ c.jsx(
        "a",
        {
          className: mb,
          href: `/#/extensions/nexus.audio.emotiontts/${encodeURIComponent(a)}/queue`,
          onClick: s ? (u) => {
            u.preventDefault(), s();
          } : void 0,
          children: "Open queue →"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx("ul", { className: w5, children: t.slice(0, 5).map((u) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: j5,
        onClick: i ? () => i(u.runId) : void 0,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: E5, children: u.runId }),
          /* @__PURE__ */ c.jsx("span", { className: `${Y1.sm} ${K1[T5[u.status] ?? "neutral"]}`, children: u.status }),
          /* @__PURE__ */ c.jsx("span", { className: pb, children: R5(u.startedAt ?? u.queuedAt) }),
          /* @__PURE__ */ c.jsx("span", { className: pb, children: u.kind })
        ]
      }
    ) }, u.runId)) })
  ] });
}
function R5(t) {
  if (!t) return "—";
  const a = t > 1e12 ? Math.floor(t / 1e3) : t, s = new Date(a * 1e3);
  if (Number.isNaN(s.getTime())) return "—";
  const o = Date.now() - s.getTime();
  return o < 6e4 ? "just now" : o < 36e5 ? `${Math.floor(o / 6e4)}m ago` : o < 864e5 ? `${Math.floor(o / 36e5)}h ago` : s.toISOString().slice(0, 16).replace("T", " ");
}
const rS = g.createContext({});
function dm(t) {
  const a = g.useRef(null);
  return a.current === null && (a.current = t()), a.current;
}
const M5 = typeof window < "u", sS = M5 ? g.useLayoutEffect : g.useEffect, eu = /* @__PURE__ */ g.createContext(null);
function A5(t, a) {
  t.indexOf(a) === -1 && t.push(a);
}
function k5(t, a) {
  const s = t.indexOf(a);
  s > -1 && t.splice(s, 1);
}
const _r = (t, a, s) => s > a ? a : s < t ? t : s;
function gb(t, a) {
  return a ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${a}` : t;
}
let Al = () => {
}, ri = () => {
};
typeof process < "u" && process.env?.NODE_ENV !== "production" && (Al = (t, a, s) => {
  !t && typeof console < "u" && console.warn(gb(a, s));
}, ri = (t, a, s) => {
  if (!t)
    throw new Error(gb(a, s));
});
const Rr = {}, iS = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
function D5(t) {
  return typeof t == "object" && t !== null;
}
const lS = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function oS(t) {
  let a;
  return () => (a === void 0 && (a = t()), a);
}
const li = /* @__NO_SIDE_EFFECTS__ */ (t) => t, z5 = (t, a) => (s) => a(t(s)), tu = (...t) => t.reduce(z5), cS = /* @__NO_SIDE_EFFECTS__ */ (t, a, s) => {
  const i = a - t;
  return i === 0 ? 1 : (s - t) / i;
};
class uS {
  constructor() {
    this.subscriptions = [];
  }
  add(a) {
    return A5(this.subscriptions, a), () => k5(this.subscriptions, a);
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
const ta = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, da = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3;
function dS(t, a) {
  return a ? t * (1e3 / a) : 0;
}
const fS = (t, a, s) => (((1 - 3 * s + 3 * a) * t + (3 * s - 6 * a)) * t + 3 * a) * t, O5 = 1e-7, L5 = 12;
function $5(t, a, s, i, o) {
  let u, f, m = 0;
  do
    f = a + (s - a) / 2, u = fS(f, i, o) - t, u > 0 ? s = f : a = f;
  while (Math.abs(u) > O5 && ++m < L5);
  return f;
}
function kl(t, a, s, i) {
  if (t === a && s === i)
    return li;
  const o = (u) => $5(u, 0, 1, t, s);
  return (u) => u === 0 || u === 1 ? u : fS(o(u), a, i);
}
const hS = (t) => (a) => a <= 0.5 ? t(2 * a) / 2 : (2 - t(2 * (1 - a))) / 2, mS = (t) => (a) => 1 - t(1 - a), pS = /* @__PURE__ */ kl(0.33, 1.53, 0.69, 0.99), fm = /* @__PURE__ */ mS(pS), gS = /* @__PURE__ */ hS(fm), vS = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * fm(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), hm = (t) => 1 - Math.sin(Math.acos(t)), U5 = mS(hm), yS = hS(hm), I5 = /* @__PURE__ */ kl(0.42, 0, 1, 1), B5 = /* @__PURE__ */ kl(0, 0, 0.58, 1), bS = /* @__PURE__ */ kl(0.42, 0, 0.58, 1), V5 = (t) => Array.isArray(t) && typeof t[0] != "number", xS = (t) => Array.isArray(t) && typeof t[0] == "number", vb = {
  linear: li,
  easeIn: I5,
  easeInOut: bS,
  easeOut: B5,
  circIn: hm,
  circInOut: yS,
  circOut: U5,
  backIn: fm,
  backInOut: gS,
  backOut: pS,
  anticipate: vS
}, q5 = (t) => typeof t == "string", yb = (t) => {
  if (xS(t)) {
    ri(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [a, s, i, o] = t;
    return kl(a, s, i, o);
  } else if (q5(t))
    return ri(vb[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), vb[t];
  return t;
}, lc = [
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
function H5(t, a) {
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
    schedule: (b, v = !1, w = !1) => {
      const j = w && o ? s : i;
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
const F5 = 40;
function SS(t, a) {
  let s = !1, i = !0;
  const o = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, u = () => s = !0, f = lc.reduce((R, C) => (R[C] = H5(u), R), {}), { setup: m, read: y, resolveKeyframes: p, preUpdate: b, update: v, preRender: w, render: S, postRender: j } = f, E = () => {
    const R = Rr.useManualTiming, C = R ? o.timestamp : performance.now();
    s = !1, R || (o.delta = i ? 1e3 / 60 : Math.max(Math.min(C - o.timestamp, F5), 1)), o.timestamp = C, o.isProcessing = !0, m.process(o), y.process(o), p.process(o), b.process(o), v.process(o), w.process(o), S.process(o), j.process(o), o.isProcessing = !1, s && a && (i = !1, t(E));
  }, M = () => {
    s = !0, i = !0, o.isProcessing || t(E);
  };
  return { schedule: lc.reduce((R, C) => {
    const P = f[C];
    return R[C] = (K, J = !1, D = !1) => (s || M(), P.schedule(K, J, D)), R;
  }, {}), cancel: (R) => {
    for (let C = 0; C < lc.length; C++)
      f[lc[C]].cancel(R);
  }, state: o, steps: f };
}
const { schedule: na, cancel: ph, state: zc } = /* @__PURE__ */ SS(typeof requestAnimationFrame < "u" ? requestAnimationFrame : li, !0);
let Nc;
function P5() {
  Nc = void 0;
}
const qn = {
  now: () => (Nc === void 0 && qn.set(zc.isProcessing || Rr.useManualTiming ? zc.timestamp : performance.now()), Nc),
  set: (t) => {
    Nc = t, queueMicrotask(P5);
  }
}, wS = (t) => (a) => typeof a == "string" && a.startsWith(t), jS = /* @__PURE__ */ wS("--"), G5 = /* @__PURE__ */ wS("var(--"), mm = (t) => G5(t) ? Y5.test(t.split("/*")[0].trim()) : !1, Y5 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function bb(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const oi = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, jl = {
  ...oi,
  transform: (t) => _r(0, 1, t)
}, oc = {
  ...oi,
  default: 1
}, pl = (t) => Math.round(t * 1e5) / 1e5, pm = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function K5(t) {
  return t == null;
}
const X5 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, gm = (t, a) => (s) => !!(typeof s == "string" && X5.test(s) && s.startsWith(t) || a && !K5(s) && Object.prototype.hasOwnProperty.call(s, a)), ES = (t, a, s) => (i) => {
  if (typeof i != "string")
    return i;
  const [o, u, f, m] = i.match(pm);
  return {
    [t]: parseFloat(o),
    [a]: parseFloat(u),
    [s]: parseFloat(f),
    alpha: m !== void 0 ? parseFloat(m) : 1
  };
}, Q5 = (t) => _r(0, 255, t), Hf = {
  ...oi,
  transform: (t) => Math.round(Q5(t))
}, Wr = {
  test: /* @__PURE__ */ gm("rgb", "red"),
  parse: /* @__PURE__ */ ES("red", "green", "blue"),
  transform: ({ red: t, green: a, blue: s, alpha: i = 1 }) => "rgba(" + Hf.transform(t) + ", " + Hf.transform(a) + ", " + Hf.transform(s) + ", " + pl(jl.transform(i)) + ")"
};
function Z5(t) {
  let a = "", s = "", i = "", o = "";
  return t.length > 5 ? (a = t.substring(1, 3), s = t.substring(3, 5), i = t.substring(5, 7), o = t.substring(7, 9)) : (a = t.substring(1, 2), s = t.substring(2, 3), i = t.substring(3, 4), o = t.substring(4, 5), a += a, s += s, i += i, o += o), {
    red: parseInt(a, 16),
    green: parseInt(s, 16),
    blue: parseInt(i, 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const gh = {
  test: /* @__PURE__ */ gm("#"),
  parse: Z5,
  transform: Wr.transform
}, Dl = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (a) => typeof a == "string" && a.endsWith(t) && a.split(" ").length === 1,
  parse: parseFloat,
  transform: (a) => `${a}${t}`
}), Sr = /* @__PURE__ */ Dl("deg"), ei = /* @__PURE__ */ Dl("%"), Oe = /* @__PURE__ */ Dl("px"), J5 = /* @__PURE__ */ Dl("vh"), W5 = /* @__PURE__ */ Dl("vw"), xb = {
  ...ei,
  parse: (t) => ei.parse(t) / 100,
  transform: (t) => ei.transform(t * 100)
}, Js = {
  test: /* @__PURE__ */ gm("hsl", "hue"),
  parse: /* @__PURE__ */ ES("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: a, lightness: s, alpha: i = 1 }) => "hsla(" + Math.round(t) + ", " + ei.transform(pl(a)) + ", " + ei.transform(pl(s)) + ", " + pl(jl.transform(i)) + ")"
}, tn = {
  test: (t) => Wr.test(t) || gh.test(t) || Js.test(t),
  parse: (t) => Wr.test(t) ? Wr.parse(t) : Js.test(t) ? Js.parse(t) : gh.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Wr.transform(t) : Js.transform(t),
  getAnimatableNone: (t) => {
    const a = tn.parse(t);
    return a.alpha = 0, tn.transform(a);
  }
}, eD = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function tD(t) {
  return isNaN(t) && typeof t == "string" && (t.match(pm)?.length || 0) + (t.match(eD)?.length || 0) > 0;
}
const NS = "number", CS = "color", nD = "var", aD = "var(", Sb = "${}", rD = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function si(t) {
  const a = t.toString(), s = [], i = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let u = 0;
  const m = a.replace(rD, (y) => (tn.test(y) ? (i.color.push(u), o.push(CS), s.push(tn.parse(y))) : y.startsWith(aD) ? (i.var.push(u), o.push(nD), s.push(y)) : (i.number.push(u), o.push(NS), s.push(parseFloat(y))), ++u, Sb)).split(Sb);
  return { values: s, split: m, indexes: i, types: o };
}
function sD(t) {
  return si(t).values;
}
function TS({ split: t, types: a }) {
  const s = t.length;
  return (i) => {
    let o = "";
    for (let u = 0; u < s; u++)
      if (o += t[u], i[u] !== void 0) {
        const f = a[u];
        f === NS ? o += pl(i[u]) : f === CS ? o += tn.transform(i[u]) : o += i[u];
      }
    return o;
  };
}
function iD(t) {
  return TS(si(t));
}
const lD = (t) => typeof t == "number" ? 0 : tn.test(t) ? tn.getAnimatableNone(t) : t, oD = (t, a) => typeof t == "number" ? a?.trim().endsWith("/") ? t : 0 : lD(t);
function cD(t) {
  const a = si(t);
  return TS(a)(a.values.map((i, o) => oD(i, a.split[o])));
}
const fa = {
  test: tD,
  parse: sD,
  createTransformer: iD,
  getAnimatableNone: cD
};
function Ff(t, a, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? t + (a - t) * 6 * s : s < 1 / 2 ? a : s < 2 / 3 ? t + (a - t) * (2 / 3 - s) * 6 : t;
}
function uD({ hue: t, saturation: a, lightness: s, alpha: i }) {
  t /= 360, a /= 100, s /= 100;
  let o = 0, u = 0, f = 0;
  if (!a)
    o = u = f = s;
  else {
    const m = s < 0.5 ? s * (1 + a) : s + a - s * a, y = 2 * s - m;
    o = Ff(y, m, t + 1 / 3), u = Ff(y, m, t), f = Ff(y, m, t - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(u * 255),
    blue: Math.round(f * 255),
    alpha: i
  };
}
function Oc(t, a) {
  return (s) => s > 0 ? a : t;
}
const zl = (t, a, s) => t + (a - t) * s, Pf = (t, a, s) => {
  const i = t * t, o = s * (a * a - i) + i;
  return o < 0 ? 0 : Math.sqrt(o);
}, dD = [gh, Wr, Js], fD = (t) => dD.find((a) => a.test(t));
function wb(t) {
  const a = fD(t);
  if (Al(!!a, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !a)
    return !1;
  let s = a.parse(t);
  return a === Js && (s = uD(s)), s;
}
const jb = (t, a) => {
  const s = wb(t), i = wb(a);
  if (!s || !i)
    return Oc(t, a);
  const o = { ...s };
  return (u) => (o.red = Pf(s.red, i.red, u), o.green = Pf(s.green, i.green, u), o.blue = Pf(s.blue, i.blue, u), o.alpha = zl(s.alpha, i.alpha, u), Wr.transform(o));
}, vh = /* @__PURE__ */ new Set(["none", "hidden"]);
function hD(t, a) {
  return vh.has(t) ? (s) => s <= 0 ? t : a : (s) => s >= 1 ? a : t;
}
function mD(t, a) {
  return (s) => zl(t, a, s);
}
function vm(t) {
  return typeof t == "number" ? mD : typeof t == "string" ? mm(t) ? Oc : tn.test(t) ? jb : vD : Array.isArray(t) ? _S : typeof t == "object" ? tn.test(t) ? jb : pD : Oc;
}
function _S(t, a) {
  const s = [...t], i = s.length, o = t.map((u, f) => vm(u)(u, a[f]));
  return (u) => {
    for (let f = 0; f < i; f++)
      s[f] = o[f](u);
    return s;
  };
}
function pD(t, a) {
  const s = { ...t, ...a }, i = {};
  for (const o in s)
    t[o] !== void 0 && a[o] !== void 0 && (i[o] = vm(t[o])(t[o], a[o]));
  return (o) => {
    for (const u in i)
      s[u] = i[u](o);
    return s;
  };
}
function gD(t, a) {
  const s = [], i = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < a.values.length; o++) {
    const u = a.types[o], f = t.indexes[u][i[u]], m = t.values[f] ?? 0;
    s[o] = m, i[u]++;
  }
  return s;
}
const vD = (t, a) => {
  const s = fa.createTransformer(a), i = si(t), o = si(a);
  return i.indexes.var.length === o.indexes.var.length && i.indexes.color.length === o.indexes.color.length && i.indexes.number.length >= o.indexes.number.length ? vh.has(t) && !o.values.length || vh.has(a) && !i.values.length ? hD(t, a) : tu(_S(gD(i, o), o.values), s) : (Al(!0, `Complex values '${t}' and '${a}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Oc(t, a));
};
function RS(t, a, s) {
  return typeof t == "number" && typeof a == "number" && typeof s == "number" ? zl(t, a, s) : vm(t)(t, a);
}
const yD = (t) => {
  const a = ({ timestamp: s }) => t(s);
  return {
    start: (s = !0) => na.update(a, s),
    stop: () => ph(a),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => zc.isProcessing ? zc.timestamp : qn.now()
  };
}, MS = (t, a, s = 10) => {
  let i = "";
  const o = Math.max(Math.round(a / s), 2);
  for (let u = 0; u < o; u++)
    i += Math.round(t(u / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${i.substring(0, i.length - 2)})`;
}, Lc = 2e4;
function ym(t) {
  let a = 0;
  const s = 50;
  let i = t.next(a);
  for (; !i.done && a < Lc; )
    a += s, i = t.next(a);
  return a >= Lc ? 1 / 0 : a;
}
function bD(t, a = 100, s) {
  const i = s({ ...t, keyframes: [0, a] }), o = Math.min(ym(i), Lc);
  return {
    type: "keyframes",
    ease: (u) => i.next(o * u).value / a,
    duration: /* @__PURE__ */ da(o)
  };
}
const Bt = {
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
function yh(t, a) {
  return t * Math.sqrt(1 - a * a);
}
const xD = 12;
function SD(t, a, s) {
  let i = s;
  for (let o = 1; o < xD; o++)
    i = i - t(i) / a(i);
  return i;
}
const Gf = 1e-3;
function wD({ duration: t = Bt.duration, bounce: a = Bt.bounce, velocity: s = Bt.velocity, mass: i = Bt.mass }) {
  let o, u;
  Al(t <= /* @__PURE__ */ ta(Bt.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let f = 1 - a;
  f = _r(Bt.minDamping, Bt.maxDamping, f), t = _r(Bt.minDuration, Bt.maxDuration, /* @__PURE__ */ da(t)), f < 1 ? (o = (p) => {
    const b = p * f, v = b * t, w = b - s, S = yh(p, f), j = Math.exp(-v);
    return Gf - w / S * j;
  }, u = (p) => {
    const v = p * f * t, w = v * s + s, S = Math.pow(f, 2) * Math.pow(p, 2) * t, j = Math.exp(-v), E = yh(Math.pow(p, 2), f);
    return (-o(p) + Gf > 0 ? -1 : 1) * ((w - S) * j) / E;
  }) : (o = (p) => {
    const b = Math.exp(-p * t), v = (p - s) * t + 1;
    return -Gf + b * v;
  }, u = (p) => {
    const b = Math.exp(-p * t), v = (s - p) * (t * t);
    return b * v;
  });
  const m = 5 / t, y = SD(o, u, m);
  if (t = /* @__PURE__ */ ta(t), isNaN(y))
    return {
      stiffness: Bt.stiffness,
      damping: Bt.damping,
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
const jD = ["duration", "bounce"], ED = ["stiffness", "damping", "mass"];
function Eb(t, a) {
  return a.some((s) => t[s] !== void 0);
}
function ND(t) {
  let a = {
    velocity: Bt.velocity,
    stiffness: Bt.stiffness,
    damping: Bt.damping,
    mass: Bt.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!Eb(t, ED) && Eb(t, jD))
    if (a.velocity = 0, t.visualDuration) {
      const s = t.visualDuration, i = 2 * Math.PI / (s * 1.2), o = i * i, u = 2 * _r(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(o);
      a = {
        ...a,
        mass: Bt.mass,
        stiffness: o,
        damping: u
      };
    } else {
      const s = wD({ ...t, velocity: 0 });
      a = {
        ...a,
        ...s,
        mass: Bt.mass
      }, a.isResolvedFromDuration = !0;
    }
  return a;
}
function $c(t = Bt.visualDuration, a = Bt.bounce) {
  const s = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: a
  } : t;
  let { restSpeed: i, restDelta: o } = s;
  const u = s.keyframes[0], f = s.keyframes[s.keyframes.length - 1], m = { done: !1, value: u }, { stiffness: y, damping: p, mass: b, duration: v, velocity: w, isResolvedFromDuration: S } = ND({
    ...s,
    velocity: -/* @__PURE__ */ da(s.velocity || 0)
  }), j = w || 0, E = p / (2 * Math.sqrt(y * b)), M = f - u, T = /* @__PURE__ */ da(Math.sqrt(y / b)), O = Math.abs(M) < 5;
  i || (i = O ? Bt.restSpeed.granular : Bt.restSpeed.default), o || (o = O ? Bt.restDelta.granular : Bt.restDelta.default);
  let R, C, P, K, J, D;
  if (E < 1)
    P = yh(T, E), K = (j + E * T * M) / P, R = (z) => {
      const G = Math.exp(-E * T * z);
      return f - G * (K * Math.sin(P * z) + M * Math.cos(P * z));
    }, J = E * T * K + M * P, D = E * T * M - K * P, C = (z) => Math.exp(-E * T * z) * (J * Math.sin(P * z) + D * Math.cos(P * z));
  else if (E === 1) {
    R = (G) => f - Math.exp(-T * G) * (M + (j + T * M) * G);
    const z = j + T * M;
    C = (G) => Math.exp(-T * G) * (T * z * G - j);
  } else {
    const z = T * Math.sqrt(E * E - 1);
    R = (Z) => {
      const ne = Math.exp(-E * T * Z), A = Math.min(z * Z, 300);
      return f - ne * ((j + E * T * M) * Math.sinh(A) + z * M * Math.cosh(A)) / z;
    };
    const G = (j + E * T * M) / z, ee = E * T * G - M * z, Q = E * T * M - G * z;
    C = (Z) => {
      const ne = Math.exp(-E * T * Z), A = Math.min(z * Z, 300);
      return ne * (ee * Math.sinh(A) + Q * Math.cosh(A));
    };
  }
  const B = {
    calculatedDuration: S && v || null,
    velocity: (z) => /* @__PURE__ */ ta(C(z)),
    next: (z) => {
      if (!S && E < 1) {
        const ee = Math.exp(-E * T * z), Q = Math.sin(P * z), Z = Math.cos(P * z), ne = f - ee * (K * Q + M * Z), A = /* @__PURE__ */ ta(ee * (J * Q + D * Z));
        return m.done = Math.abs(A) <= i && Math.abs(f - ne) <= o, m.value = m.done ? f : ne, m;
      }
      const G = R(z);
      if (S)
        m.done = z >= v;
      else {
        const ee = /* @__PURE__ */ ta(C(z));
        m.done = Math.abs(ee) <= i && Math.abs(f - G) <= o;
      }
      return m.value = m.done ? f : G, m;
    },
    toString: () => {
      const z = Math.min(ym(B), Lc), G = MS((ee) => B.next(z * ee).value, z, 30);
      return z + "ms " + G;
    },
    toTransition: () => {
    }
  };
  return B;
}
$c.applyToOptions = (t) => {
  const a = bD(t, 100, $c);
  return t.ease = a.ease, t.duration = /* @__PURE__ */ ta(a.duration), t.type = "keyframes", t;
};
const CD = 5;
function AS(t, a, s) {
  const i = Math.max(a - CD, 0);
  return dS(s - t(i), a - i);
}
function bh({ keyframes: t, velocity: a = 0, power: s = 0.8, timeConstant: i = 325, bounceDamping: o = 10, bounceStiffness: u = 500, modifyTarget: f, min: m, max: y, restDelta: p = 0.5, restSpeed: b }) {
  const v = t[0], w = {
    done: !1,
    value: v
  }, S = (D) => m !== void 0 && D < m || y !== void 0 && D > y, j = (D) => m === void 0 ? y : y === void 0 || Math.abs(m - D) < Math.abs(y - D) ? m : y;
  let E = s * a;
  const M = v + E, T = f === void 0 ? M : f(M);
  T !== M && (E = T - v);
  const O = (D) => -E * Math.exp(-D / i), R = (D) => T + O(D), C = (D) => {
    const B = O(D), z = R(D);
    w.done = Math.abs(B) <= p, w.value = w.done ? T : z;
  };
  let P, K;
  const J = (D) => {
    S(w.value) && (P = D, K = $c({
      keyframes: [w.value, j(w.value)],
      velocity: AS(R, D, w.value),
      // TODO: This should be passing * 1000
      damping: o,
      stiffness: u,
      restDelta: p,
      restSpeed: b
    }));
  };
  return J(0), {
    calculatedDuration: null,
    next: (D) => {
      let B = !1;
      return !K && P === void 0 && (B = !0, C(D), J(D)), P !== void 0 && D >= P ? K.next(D - P) : (!B && C(D), w);
    }
  };
}
function TD(t, a, s) {
  const i = [], o = s || Rr.mix || RS, u = t.length - 1;
  for (let f = 0; f < u; f++) {
    let m = o(t[f], t[f + 1]);
    if (a) {
      const y = Array.isArray(a) ? a[f] || li : a;
      m = tu(y, m);
    }
    i.push(m);
  }
  return i;
}
function _D(t, a, { clamp: s = !0, ease: i, mixer: o } = {}) {
  const u = t.length;
  if (ri(u === a.length, "Both input and output ranges must be the same length", "range-length"), u === 1)
    return () => a[0];
  if (u === 2 && a[0] === a[1])
    return () => a[1];
  const f = t[0] === t[1];
  t[0] > t[u - 1] && (t = [...t].reverse(), a = [...a].reverse());
  const m = TD(a, i, o), y = m.length, p = (b) => {
    if (f && b < t[0])
      return a[0];
    let v = 0;
    if (y > 1)
      for (; v < t.length - 2 && !(b < t[v + 1]); v++)
        ;
    const w = /* @__PURE__ */ cS(t[v], t[v + 1], b);
    return m[v](w);
  };
  return s ? (b) => p(_r(t[0], t[u - 1], b)) : p;
}
function RD(t, a) {
  const s = t[t.length - 1];
  for (let i = 1; i <= a; i++) {
    const o = /* @__PURE__ */ cS(0, a, i);
    t.push(zl(s, 1, o));
  }
}
function MD(t) {
  const a = [0];
  return RD(a, t.length - 1), a;
}
function AD(t, a) {
  return t.map((s) => s * a);
}
function kD(t, a) {
  return t.map(() => a || bS).splice(0, t.length - 1);
}
function gl({ duration: t = 300, keyframes: a, times: s, ease: i = "easeInOut" }) {
  const o = V5(i) ? i.map(yb) : yb(i), u = {
    done: !1,
    value: a[0]
  }, f = AD(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    s && s.length === a.length ? s : MD(a),
    t
  ), m = _D(f, a, {
    ease: Array.isArray(o) ? o : kD(a, o)
  });
  return {
    calculatedDuration: t,
    next: (y) => (u.value = m(y), u.done = y >= t, u)
  };
}
const DD = (t) => t !== null;
function nu(t, { repeat: a, repeatType: s = "loop" }, i, o = 1) {
  const u = t.filter(DD), m = o < 0 || a && s !== "loop" && a % 2 === 1 ? 0 : u.length - 1;
  return !m || i === void 0 ? u[m] : i;
}
const zD = {
  decay: bh,
  inertia: bh,
  tween: gl,
  keyframes: gl,
  spring: $c
};
function kS(t) {
  typeof t.type == "string" && (t.type = zD[t.type]);
}
class bm {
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
const OD = (t) => t / 100;
class Uc extends bm {
  constructor(a) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: s } = this.options;
      s && s.updatedAt !== qn.now() && this.tick(qn.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = a, this.initAnimation(), this.play(), a.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: a } = this;
    kS(a);
    const { type: s = gl, repeat: i = 0, repeatDelay: o = 0, repeatType: u, velocity: f = 0 } = a;
    let { keyframes: m } = a;
    const y = s || gl;
    y !== gl && typeof m[0] != "number" && (this.mixKeyframes = tu(OD, RS(m[0], m[1])), m = [0, 100]);
    const p = y({ ...a, keyframes: m });
    u === "mirror" && (this.mirroredGenerator = y({
      ...a,
      keyframes: [...m].reverse(),
      velocity: -f
    })), p.calculatedDuration === null && (p.calculatedDuration = ym(p));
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
    const { delay: p = 0, keyframes: b, repeat: v, repeatType: w, repeatDelay: S, type: j, onUpdate: E, finalKeyframe: M } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, a) : this.speed < 0 && (this.startTime = Math.min(a - o / this.speed, this.startTime)), s ? this.currentTime = a : this.updateTime(a);
    const T = this.currentTime - p * (this.playbackSpeed >= 0 ? 1 : -1), O = this.playbackSpeed >= 0 ? T < 0 : T > o;
    this.currentTime = Math.max(T, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
    let R = this.currentTime, C = i;
    if (v) {
      const D = Math.min(this.currentTime, o) / m;
      let B = Math.floor(D), z = D % 1;
      !z && D >= 1 && (z = 1), z === 1 && B--, B = Math.min(B, v + 1), !!(B % 2) && (w === "reverse" ? (z = 1 - z, S && (z -= S / m)) : w === "mirror" && (C = f)), R = _r(0, 1, z) * m;
    }
    let P;
    O ? (this.delayState.value = b[0], P = this.delayState) : P = C.next(R), u && !O && (P.value = u(P.value));
    let { done: K } = P;
    !O && y !== null && (K = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const J = this.holdTime === null && (this.state === "finished" || this.state === "running" && K);
    return J && j !== bh && (P.value = nu(b, this.options, M, this.speed)), E && E(P.value), J && this.finish(), P;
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
    return /* @__PURE__ */ da(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ da(a);
  }
  get time() {
    return /* @__PURE__ */ da(this.currentTime);
  }
  set time(a) {
    a = /* @__PURE__ */ ta(a), this.currentTime = a, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = a : this.driver && (this.startTime = this.driver.now() - a / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = a, this.tick(a));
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
    return AS((i) => this.generator.next(i).value, a, s);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(a) {
    const s = this.playbackSpeed !== a;
    s && this.driver && this.updateTime(qn.now()), this.playbackSpeed = a, s && this.driver && (this.time = /* @__PURE__ */ da(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: a = yD, startTime: s } = this.options;
    this.driver || (this.driver = a((o) => this.tick(o))), this.options.onPlay?.();
    const i = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = i) : this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = s ?? i), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(qn.now()), this.holdTime = this.currentTime;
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
function LD(t) {
  for (let a = 1; a < t.length; a++)
    t[a] ?? (t[a] = t[a - 1]);
}
const es = (t) => t * 180 / Math.PI, xh = (t) => {
  const a = es(Math.atan2(t[1], t[0]));
  return Sh(a);
}, $D = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: xh,
  rotateZ: xh,
  skewX: (t) => es(Math.atan(t[1])),
  skewY: (t) => es(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, Sh = (t) => (t = t % 360, t < 0 && (t += 360), t), Nb = xh, Cb = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), Tb = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), UD = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Cb,
  scaleY: Tb,
  scale: (t) => (Cb(t) + Tb(t)) / 2,
  rotateX: (t) => Sh(es(Math.atan2(t[6], t[5]))),
  rotateY: (t) => Sh(es(Math.atan2(-t[2], t[0]))),
  rotateZ: Nb,
  rotate: Nb,
  skewX: (t) => es(Math.atan(t[4])),
  skewY: (t) => es(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function wh(t) {
  return t.includes("scale") ? 1 : 0;
}
function jh(t, a) {
  if (!t || t === "none")
    return wh(a);
  const s = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let i, o;
  if (s)
    i = UD, o = s;
  else {
    const m = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    i = $D, o = m;
  }
  if (!o)
    return wh(a);
  const u = i[a], f = o[1].split(",").map(BD);
  return typeof u == "function" ? u(f) : f[u];
}
const ID = (t, a) => {
  const { transform: s = "none" } = getComputedStyle(t);
  return jh(s, a);
};
function BD(t) {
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
], ui = new Set(ci), _b = (t) => t === oi || t === Oe, VD = /* @__PURE__ */ new Set(["x", "y", "z"]), qD = ci.filter((t) => !VD.has(t));
function HD(t) {
  const a = [];
  return qD.forEach((s) => {
    const i = t.getValue(s);
    i !== void 0 && (a.push([s, i.get()]), i.set(s.startsWith("scale") ? 1 : 0));
  }), a;
}
const Cr = {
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
  x: (t, { transform: a }) => jh(a, "x"),
  y: (t, { transform: a }) => jh(a, "y")
};
Cr.translateX = Cr.x;
Cr.translateY = Cr.y;
const ns = /* @__PURE__ */ new Set();
let Eh = !1, Nh = !1, Ch = !1;
function DS() {
  if (Nh) {
    const t = Array.from(ns).filter((i) => i.needsMeasurement), a = new Set(t.map((i) => i.element)), s = /* @__PURE__ */ new Map();
    a.forEach((i) => {
      const o = HD(i);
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
  Nh = !1, Eh = !1, ns.forEach((t) => t.complete(Ch)), ns.clear();
}
function zS() {
  ns.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (Nh = !0);
  });
}
function FD() {
  Ch = !0, zS(), DS(), Ch = !1;
}
class xm {
  constructor(a, s, i, o, u, f = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...a], this.onComplete = s, this.name = i, this.motionValue = o, this.element = u, this.isAsync = f;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (ns.add(this), Eh || (Eh = !0, na.read(zS), na.resolveKeyframes(DS))) : (this.readKeyframes(), this.complete());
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
    LD(a);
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
const PD = (t) => t.startsWith("--");
function OS(t, a, s) {
  PD(a) ? t.style.setProperty(a, s) : t.style[a] = s;
}
const GD = {};
function LS(t, a) {
  const s = /* @__PURE__ */ oS(t);
  return () => GD[a] ?? s();
}
const YD = /* @__PURE__ */ LS(() => window.ScrollTimeline !== void 0, "scrollTimeline"), $S = /* @__PURE__ */ LS(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), fl = ([t, a, s, i]) => `cubic-bezier(${t}, ${a}, ${s}, ${i})`, Rb = {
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
function US(t, a) {
  if (t)
    return typeof t == "function" ? $S() ? MS(t, a) : "ease-out" : xS(t) ? fl(t) : Array.isArray(t) ? t.map((s) => US(s, a) || Rb.easeOut) : Rb[t];
}
function KD(t, a, s, { delay: i = 0, duration: o = 300, repeat: u = 0, repeatType: f = "loop", ease: m = "easeOut", times: y } = {}, p = void 0) {
  const b = {
    [a]: s
  };
  y && (b.offset = y);
  const v = US(m, o);
  Array.isArray(v) && (b.easing = v);
  const w = {
    delay: i,
    duration: o,
    easing: Array.isArray(v) ? "linear" : v,
    fill: "both",
    iterations: u + 1,
    direction: f === "reverse" ? "alternate" : "normal"
  };
  return p && (w.pseudoElement = p), t.animate(b, w);
}
function IS(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function XD({ type: t, ...a }) {
  return IS(t) && $S() ? t.applyToOptions(a) : (a.duration ?? (a.duration = 300), a.ease ?? (a.ease = "easeOut"), a);
}
class BS extends bm {
  constructor(a) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !a)
      return;
    const { element: s, name: i, keyframes: o, pseudoElement: u, allowFlatten: f = !1, finalKeyframe: m, onComplete: y } = a;
    this.isPseudoElement = !!u, this.allowFlatten = f, this.options = a, ri(typeof a.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const p = XD(a);
    this.animation = KD(s, i, o, p, u), p.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !u) {
        const b = nu(o, this.options, m, this.speed);
        this.updateMotionValue && this.updateMotionValue(b), OS(s, i, b), this.animation.cancel();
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
    return /* @__PURE__ */ da(Number(a));
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ da(a);
  }
  get time() {
    return /* @__PURE__ */ da(Number(this.animation.currentTime) || 0);
  }
  set time(a) {
    const s = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ta(a), s && this.animation.pause();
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
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, a && YD() ? (this.animation.timeline = a, s && (this.animation.rangeStart = s), i && (this.animation.rangeEnd = i), li) : o(this);
  }
}
const VS = {
  anticipate: vS,
  backInOut: gS,
  circInOut: yS
};
function QD(t) {
  return t in VS;
}
function ZD(t) {
  typeof t.ease == "string" && QD(t.ease) && (t.ease = VS[t.ease]);
}
const Yf = 10;
class JD extends BS {
  constructor(a) {
    ZD(a), kS(a), super(a), a.startTime !== void 0 && a.autoplay !== !1 && (this.startTime = a.startTime), this.options = a;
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
    const m = new Uc({
      ...f,
      autoplay: !1
    }), y = Math.max(Yf, qn.now() - this.startTime), p = _r(0, Yf, y - Yf), b = m.sample(y).value, { name: v } = this.options;
    u && v && OS(u, v, b), s.setWithVelocity(m.sample(Math.max(0, y - p)).value, b, p), m.stop();
  }
}
const Mb = (t, a) => a === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(fa.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function WD(t) {
  const a = t[0];
  if (t.length === 1)
    return !0;
  for (let s = 0; s < t.length; s++)
    if (t[s] !== a)
      return !0;
}
function ez(t, a, s, i) {
  const o = t[0];
  if (o === null)
    return !1;
  if (a === "display" || a === "visibility")
    return !0;
  const u = t[t.length - 1], f = Mb(o, a), m = Mb(u, a);
  return Al(f === m, `You are trying to animate ${a} from "${o}" to "${u}". "${f ? u : o}" is not an animatable value.`, "value-not-animatable"), !f || !m ? !1 : WD(t) || (s === "spring" || IS(s)) && i;
}
function Th(t) {
  t.duration = 0, t.type = "keyframes";
}
const qS = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
  // TODO: Can be accelerated but currently disabled until https://issues.chromium.org/issues/41491098 is resolved
  // or until we implement support for linear() easing.
  // "background-color"
]), tz = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function nz(t) {
  for (let a = 0; a < t.length; a++)
    if (typeof t[a] == "string" && tz.test(t[a]))
      return !0;
  return !1;
}
const az = /* @__PURE__ */ new Set([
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
]), rz = /* @__PURE__ */ oS(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function sz(t) {
  const { motionValue: a, name: s, repeatDelay: i, repeatType: o, damping: u, type: f, keyframes: m } = t;
  if (!(a?.owner?.current instanceof HTMLElement))
    return !1;
  const { onUpdate: p, transformTemplate: b } = a.owner.getProps();
  return rz() && s && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (qS.has(s) || az.has(s) && nz(m)) && (s !== "transform" || !b) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !p && !i && o !== "mirror" && u !== 0 && f !== "inertia";
}
const iz = 40;
class lz extends bm {
  constructor({ autoplay: a = !0, delay: s = 0, type: i = "keyframes", repeat: o = 0, repeatDelay: u = 0, repeatType: f = "loop", keyframes: m, name: y, motionValue: p, element: b, ...v }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = qn.now();
    const w = {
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
    }, S = b?.KeyframeResolver || xm;
    this.keyframeResolver = new S(m, (j, E, M) => this.onKeyframesResolved(j, E, w, !M), y, p, b), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(a, s, i, o) {
    this.keyframeResolver = void 0;
    const { name: u, type: f, velocity: m, delay: y, isHandoff: p, onUpdate: b } = i;
    this.resolvedAt = qn.now();
    let v = !0;
    ez(a, u, f, m) || (v = !1, (Rr.instantAnimations || !y) && b?.(nu(a, i, s)), a[0] = a[a.length - 1], Th(i), i.repeat = 0);
    const S = {
      startTime: o ? this.resolvedAt ? this.resolvedAt - this.createdAt > iz ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: s,
      ...i,
      keyframes: a
    }, j = v && !p && sz(S), E = S.motionValue?.owner?.current;
    let M;
    if (j)
      try {
        M = new JD({
          ...S,
          element: E
        });
      } catch {
        M = new Uc(S);
      }
    else
      M = new Uc(S);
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
    return this._animation || (this.keyframeResolver?.resume(), FD()), this._animation;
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
function HS(t, a, s, i = 0, o = 1) {
  const u = Array.from(t).sort((p, b) => p.sortNodePosition(b)).indexOf(a), f = t.size, m = (f - 1) * i;
  return typeof s == "function" ? s(u, f) : o === 1 ? u * i : m - u * i;
}
const oz = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function cz(t) {
  const a = oz.exec(t);
  if (!a)
    return [,];
  const [, s, i, o] = a;
  return [`--${s ?? i}`, o];
}
const uz = 4;
function FS(t, a, s = 1) {
  ri(s <= uz, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [i, o] = cz(t);
  if (!i)
    return;
  const u = window.getComputedStyle(a).getPropertyValue(i);
  if (u) {
    const f = u.trim();
    return iS(f) ? parseFloat(f) : f;
  }
  return mm(o) ? FS(o, a, s + 1) : o;
}
const dz = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, fz = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), hz = {
  type: "keyframes",
  duration: 0.8
}, mz = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, pz = (t, { keyframes: a }) => a.length > 2 ? hz : ui.has(t) ? t.startsWith("scale") ? fz(a[1]) : dz : mz;
function PS(t, a) {
  if (t?.inherit && a) {
    const { inherit: s, ...i } = t;
    return { ...a, ...i };
  }
  return t;
}
function GS(t, a) {
  const s = t?.[a] ?? t?.default ?? t;
  return s !== t ? PS(s, t) : s;
}
const gz = /* @__PURE__ */ new Set([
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
function vz(t) {
  for (const a in t)
    if (!gz.has(a))
      return !0;
  return !1;
}
const yz = (t, a, s, i = {}, o, u) => (f) => {
  const m = GS(i, t) || {}, y = m.delay || i.delay || 0;
  let { elapsed: p = 0 } = i;
  p = p - /* @__PURE__ */ ta(y);
  const b = {
    keyframes: Array.isArray(s) ? s : [null, s],
    ease: "easeOut",
    velocity: a.getVelocity(),
    ...m,
    delay: -p,
    onUpdate: (w) => {
      a.set(w), m.onUpdate && m.onUpdate(w);
    },
    onComplete: () => {
      f(), m.onComplete && m.onComplete();
    },
    name: t,
    motionValue: a,
    element: u ? void 0 : o
  };
  vz(m) || Object.assign(b, pz(t, b)), b.duration && (b.duration = /* @__PURE__ */ ta(b.duration)), b.repeatDelay && (b.repeatDelay = /* @__PURE__ */ ta(b.repeatDelay)), b.from !== void 0 && (b.keyframes[0] = b.from);
  let v = !1;
  if ((b.type === !1 || b.duration === 0 && !b.repeatDelay) && (Th(b), b.delay === 0 && (v = !0)), (Rr.instantAnimations || Rr.skipAnimations || o?.shouldSkipAnimations) && (v = !0, Th(b), b.delay = 0), b.allowFlatten = !m.type && !m.ease, v && !u && a.get() !== void 0) {
    const w = nu(b.keyframes, m);
    if (w !== void 0) {
      na.update(() => {
        b.onUpdate(w), b.onComplete();
      });
      return;
    }
  }
  return m.isSync ? new Uc(b) : new lz(b);
};
function Ab(t) {
  const a = [{}, {}];
  return t?.values.forEach((s, i) => {
    a[0][i] = s.get(), a[1][i] = s.getVelocity();
  }), a;
}
function Sm(t, a, s, i) {
  if (typeof a == "function") {
    const [o, u] = Ab(i);
    a = a(s !== void 0 ? s : t.custom, o, u);
  }
  if (typeof a == "string" && (a = t.variants && t.variants[a]), typeof a == "function") {
    const [o, u] = Ab(i);
    a = a(s !== void 0 ? s : t.custom, o, u);
  }
  return a;
}
function as(t, a, s) {
  const i = t.getProps();
  return Sm(i, a, s !== void 0 ? s : i.custom, t);
}
const YS = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ci
]), kb = 30, bz = (t) => !isNaN(parseFloat(t));
class xz {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(a, s = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (i) => {
      const o = qn.now();
      if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(i), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const u of this.dependents)
          u.dirty();
    }, this.hasAnimated = !1, this.setCurrent(a), this.owner = s.owner;
  }
  setCurrent(a) {
    this.current = a, this.updatedAt = qn.now(), this.canTrackVelocity === null && a !== void 0 && (this.canTrackVelocity = bz(this.current));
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
    this.events[a] || (this.events[a] = new uS());
    const i = this.events[a].add(s);
    return a === "change" ? () => {
      i(), na.read(() => {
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
    const a = qn.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || a - this.updatedAt > kb)
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, kb);
    return dS(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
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
function Ic(t, a) {
  return new xz(t, a);
}
const _h = (t) => Array.isArray(t);
function Sz(t, a, s) {
  t.hasValue(a) ? t.getValue(a).set(s) : t.addValue(a, Ic(s));
}
function wz(t) {
  return _h(t) ? t[t.length - 1] || 0 : t;
}
function jz(t, a) {
  const s = as(t, a);
  let { transitionEnd: i = {}, transition: o = {}, ...u } = s || {};
  u = { ...u, ...i };
  for (const f in u) {
    const m = wz(u[f]);
    Sz(t, f, m);
  }
}
const wn = (t) => !!(t && t.getVelocity);
function Ez(t) {
  return !!(wn(t) && t.add);
}
function Nz(t, a) {
  const s = t.getValue("willChange");
  if (Ez(s))
    return s.add(a);
  if (!s && Rr.WillChange) {
    const i = new Rr.WillChange("auto");
    t.addValue("willChange", i), i.add(a);
  }
}
function wm(t) {
  return t.replace(/([A-Z])/g, (a) => `-${a.toLowerCase()}`);
}
const Cz = "framerAppearId", KS = "data-" + wm(Cz);
function Tz(t) {
  return t.props[KS];
}
function _z({ protectedKeys: t, needsAnimating: a }, s) {
  const i = t.hasOwnProperty(s) && a[s] !== !0;
  return a[s] = !1, i;
}
function XS(t, a, { delay: s = 0, transitionOverride: i, type: o } = {}) {
  let { transition: u, transitionEnd: f, ...m } = a;
  const y = t.getDefaultTransition();
  u = u ? PS(u, y) : y;
  const p = u?.reduceMotion;
  i && (u = i);
  const b = [], v = o && t.animationState && t.animationState.getState()[o];
  for (const w in m) {
    const S = t.getValue(w, t.latestValues[w] ?? null), j = m[w];
    if (j === void 0 || v && _z(v, w))
      continue;
    const E = {
      delay: s,
      ...GS(u || {}, w)
    }, M = S.get();
    if (M !== void 0 && !S.isAnimating() && !Array.isArray(j) && j === M && !E.velocity) {
      na.update(() => S.set(j));
      continue;
    }
    let T = !1;
    if (window.MotionHandoffAnimation) {
      const C = Tz(t);
      if (C) {
        const P = window.MotionHandoffAnimation(C, w, na);
        P !== null && (E.startTime = P, T = !0);
      }
    }
    Nz(t, w);
    const O = p ?? t.shouldReduceMotion;
    S.start(yz(w, S, j, O && YS.has(w) ? { type: !1 } : E, t, T));
    const R = S.animation;
    R && b.push(R);
  }
  if (f) {
    const w = () => na.update(() => {
      f && jz(t, f);
    });
    b.length ? Promise.all(b).then(w) : w();
  }
  return b;
}
function Rh(t, a, s = {}) {
  const i = as(t, a, s.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: o = t.getDefaultTransition() || {} } = i || {};
  s.transitionOverride && (o = s.transitionOverride);
  const u = i ? () => Promise.all(XS(t, i, s)) : () => Promise.resolve(), f = t.variantChildren && t.variantChildren.size ? (y = 0) => {
    const { delayChildren: p = 0, staggerChildren: b, staggerDirection: v } = o;
    return Rz(t, a, y, p, b, v, s);
  } : () => Promise.resolve(), { when: m } = o;
  if (m) {
    const [y, p] = m === "beforeChildren" ? [u, f] : [f, u];
    return y().then(() => p());
  } else
    return Promise.all([u(), f(s.delay)]);
}
function Rz(t, a, s = 0, i = 0, o = 0, u = 1, f) {
  const m = [];
  for (const y of t.variantChildren)
    y.notify("AnimationStart", a), m.push(Rh(y, a, {
      ...f,
      delay: s + (typeof i == "function" ? 0 : i) + HS(t.variantChildren, y, i, o, u)
    }).then(() => y.notify("AnimationComplete", a)));
  return Promise.all(m);
}
function Mz(t, a, s = {}) {
  t.notify("AnimationStart", a);
  let i;
  if (Array.isArray(a)) {
    const o = a.map((u) => Rh(t, u, s));
    i = Promise.all(o);
  } else if (typeof a == "string")
    i = Rh(t, a, s);
  else {
    const o = typeof a == "function" ? as(t, a, s.custom) : a;
    i = Promise.all(XS(t, o, s));
  }
  return i.then(() => {
    t.notify("AnimationComplete", a);
  });
}
const Az = {
  test: (t) => t === "auto",
  parse: (t) => t
}, QS = (t) => (a) => a.test(t), ZS = [oi, Oe, ei, Sr, W5, J5, Az], Db = (t) => ZS.find(QS(t));
function kz(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || lS(t) : !0;
}
const Dz = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function zz(t) {
  const [a, s] = t.slice(0, -1).split("(");
  if (a === "drop-shadow")
    return t;
  const [i] = s.match(pm) || [];
  if (!i)
    return t;
  const o = s.replace(i, "");
  let u = Dz.has(a) ? 1 : 0;
  return i !== s && (u *= 100), a + "(" + u + o + ")";
}
const Oz = /\b([a-z-]*)\(.*?\)/gu, Mh = {
  ...fa,
  getAnimatableNone: (t) => {
    const a = t.match(Oz);
    return a ? a.map(zz).join(" ") : t;
  }
}, Ah = {
  ...fa,
  getAnimatableNone: (t) => {
    const a = fa.parse(t);
    return fa.createTransformer(t)(a.map((i) => typeof i == "number" ? 0 : typeof i == "object" ? { ...i, alpha: 1 } : i));
  }
}, zb = {
  ...oi,
  transform: Math.round
}, Lz = {
  rotate: Sr,
  rotateX: Sr,
  rotateY: Sr,
  rotateZ: Sr,
  scale: oc,
  scaleX: oc,
  scaleY: oc,
  scaleZ: oc,
  skew: Sr,
  skewX: Sr,
  skewY: Sr,
  distance: Oe,
  translateX: Oe,
  translateY: Oe,
  translateZ: Oe,
  x: Oe,
  y: Oe,
  z: Oe,
  perspective: Oe,
  transformPerspective: Oe,
  opacity: jl,
  originX: xb,
  originY: xb,
  originZ: Oe
}, jm = {
  // Border props
  borderWidth: Oe,
  borderTopWidth: Oe,
  borderRightWidth: Oe,
  borderBottomWidth: Oe,
  borderLeftWidth: Oe,
  borderRadius: Oe,
  borderTopLeftRadius: Oe,
  borderTopRightRadius: Oe,
  borderBottomRightRadius: Oe,
  borderBottomLeftRadius: Oe,
  // Positioning props
  width: Oe,
  maxWidth: Oe,
  height: Oe,
  maxHeight: Oe,
  top: Oe,
  right: Oe,
  bottom: Oe,
  left: Oe,
  inset: Oe,
  insetBlock: Oe,
  insetBlockStart: Oe,
  insetBlockEnd: Oe,
  insetInline: Oe,
  insetInlineStart: Oe,
  insetInlineEnd: Oe,
  // Spacing props
  padding: Oe,
  paddingTop: Oe,
  paddingRight: Oe,
  paddingBottom: Oe,
  paddingLeft: Oe,
  paddingBlock: Oe,
  paddingBlockStart: Oe,
  paddingBlockEnd: Oe,
  paddingInline: Oe,
  paddingInlineStart: Oe,
  paddingInlineEnd: Oe,
  margin: Oe,
  marginTop: Oe,
  marginRight: Oe,
  marginBottom: Oe,
  marginLeft: Oe,
  marginBlock: Oe,
  marginBlockStart: Oe,
  marginBlockEnd: Oe,
  marginInline: Oe,
  marginInlineStart: Oe,
  marginInlineEnd: Oe,
  // Typography
  fontSize: Oe,
  // Misc
  backgroundPositionX: Oe,
  backgroundPositionY: Oe,
  ...Lz,
  zIndex: zb,
  // SVG
  fillOpacity: jl,
  strokeOpacity: jl,
  numOctaves: zb
}, $z = {
  ...jm,
  // Color props
  color: tn,
  backgroundColor: tn,
  outlineColor: tn,
  fill: tn,
  stroke: tn,
  // Border props
  borderColor: tn,
  borderTopColor: tn,
  borderRightColor: tn,
  borderBottomColor: tn,
  borderLeftColor: tn,
  filter: Mh,
  WebkitFilter: Mh,
  mask: Ah,
  WebkitMask: Ah
}, JS = (t) => $z[t], Uz = /* @__PURE__ */ new Set([Mh, Ah]);
function WS(t, a) {
  let s = JS(t);
  return Uz.has(s) || (s = fa), s.getAnimatableNone ? s.getAnimatableNone(a) : void 0;
}
const Iz = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Bz(t, a, s) {
  let i = 0, o;
  for (; i < t.length && !o; ) {
    const u = t[i];
    typeof u == "string" && !Iz.has(u) && si(u).values.length && (o = t[i]), i++;
  }
  if (o && s)
    for (const u of a)
      t[u] = WS(s, o);
}
class Vz extends xm {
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
      if (typeof v == "string" && (v = v.trim(), mm(v))) {
        const w = FS(v, s.current);
        w !== void 0 && (a[b] = w), b === a.length - 1 && (this.finalKeyframe = v);
      }
    }
    if (this.resolveNoneKeyframes(), !YS.has(i) || a.length !== 2)
      return;
    const [o, u] = a, f = Db(o), m = Db(u), y = bb(o), p = bb(u);
    if (y !== p && Cr[i]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== m)
      if (_b(f) && _b(m))
        for (let b = 0; b < a.length; b++) {
          const v = a[b];
          typeof v == "string" && (a[b] = parseFloat(v));
        }
      else Cr[i] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: a, name: s } = this, i = [];
    for (let o = 0; o < a.length; o++)
      (a[o] === null || kz(a[o])) && i.push(o);
    i.length && Bz(a, i, s);
  }
  measureInitialState() {
    const { element: a, unresolvedKeyframes: s, name: i } = this;
    if (!a || !a.current)
      return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Cr[i](a.measureViewportBox(), window.getComputedStyle(a.current)), s[0] = this.measuredOrigin;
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
    i[u] = Cr[s](a.measureViewportBox(), window.getComputedStyle(a.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), this.removedTransforms?.length && this.removedTransforms.forEach(([m, y]) => {
      a.getValue(m).set(y);
    }), this.resolveNoneKeyframes();
  }
}
function qz(t, a, s) {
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
const ew = (t, a) => a && typeof t == "number" ? a.transform(t) : t;
function Cc(t) {
  return D5(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: Hz } = /* @__PURE__ */ SS(queueMicrotask, !1), Fz = {
  y: !1
};
function Pz() {
  return Fz.y;
}
function tw(t, a) {
  const s = qz(t), i = new AbortController(), o = {
    passive: !0,
    ...a,
    signal: i.signal
  };
  return [s, o, () => i.abort()];
}
function Gz(t) {
  return !(t.pointerType === "touch" || Pz());
}
function Yz(t, a, s = {}) {
  const [i, o, u] = tw(t, s);
  return i.forEach((f) => {
    let m = !1, y = !1, p;
    const b = () => {
      f.removeEventListener("pointerleave", j);
    }, v = (M) => {
      p && (p(M), p = void 0), b();
    }, w = (M) => {
      m = !1, window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), y && (y = !1, v(M));
    }, S = () => {
      m = !0, window.addEventListener("pointerup", w, o), window.addEventListener("pointercancel", w, o);
    }, j = (M) => {
      if (M.pointerType !== "touch") {
        if (m) {
          y = !0;
          return;
        }
        v(M);
      }
    }, E = (M) => {
      if (!Gz(M))
        return;
      y = !1;
      const T = a(f, M);
      typeof T == "function" && (p = T, f.addEventListener("pointerleave", j, o));
    };
    f.addEventListener("pointerenter", E, o), f.addEventListener("pointerdown", S, o);
  }), u;
}
const nw = (t, a) => a ? t === a ? !0 : nw(t, a.parentElement) : !1, Kz = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Xz = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Qz(t) {
  return Xz.has(t.tagName) || t.isContentEditable === !0;
}
const Tc = /* @__PURE__ */ new WeakSet();
function Ob(t) {
  return (a) => {
    a.key === "Enter" && t(a);
  };
}
function Kf(t, a) {
  t.dispatchEvent(new PointerEvent("pointer" + a, { isPrimary: !0, bubbles: !0 }));
}
const Zz = (t, a) => {
  const s = t.currentTarget;
  if (!s)
    return;
  const i = Ob(() => {
    if (Tc.has(s))
      return;
    Kf(s, "down");
    const o = Ob(() => {
      Kf(s, "up");
    }), u = () => Kf(s, "cancel");
    s.addEventListener("keyup", o, a), s.addEventListener("blur", u, a);
  });
  s.addEventListener("keydown", i, a), s.addEventListener("blur", () => s.removeEventListener("keydown", i), a);
};
function Lb(t) {
  return Kz(t) && !0;
}
const $b = /* @__PURE__ */ new WeakSet();
function Jz(t, a, s = {}) {
  const [i, o, u] = tw(t, s), f = (m) => {
    const y = m.currentTarget;
    if (!Lb(m) || $b.has(m))
      return;
    Tc.add(y), s.stopPropagation && $b.add(m);
    const p = a(y, m), b = (S, j) => {
      window.removeEventListener("pointerup", v), window.removeEventListener("pointercancel", w), Tc.has(y) && Tc.delete(y), Lb(S) && typeof p == "function" && p(S, { success: j });
    }, v = (S) => {
      b(S, y === window || y === document || s.useGlobalTarget || nw(y, S.target));
    }, w = (S) => {
      b(S, !1);
    };
    window.addEventListener("pointerup", v, o), window.addEventListener("pointercancel", w, o);
  };
  return i.forEach((m) => {
    (s.useGlobalTarget ? window : m).addEventListener("pointerdown", f, o), Cc(m) && (m.addEventListener("focus", (p) => Zz(p, o)), !Qz(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0));
  }), u;
}
const Wz = [...ZS, tn, fa], e4 = (t) => Wz.find(QS(t)), Ub = () => ({ min: 0, max: 0 }), aw = () => ({
  x: Ub(),
  y: Ub()
}), t4 = /* @__PURE__ */ new WeakMap();
function au(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function El(t) {
  return typeof t == "string" || Array.isArray(t);
}
const Em = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Nm = ["initial", ...Em];
function ru(t) {
  return au(t.animate) || Nm.some((a) => El(t[a]));
}
function rw(t) {
  return !!(ru(t) || t.variants);
}
function n4(t, a, s) {
  for (const i in a) {
    const o = a[i], u = s[i];
    if (wn(o))
      t.addValue(i, o);
    else if (wn(u))
      t.addValue(i, Ic(o, { owner: t }));
    else if (u !== o)
      if (t.hasValue(i)) {
        const f = t.getValue(i);
        f.liveStyle === !0 ? f.jump(o) : f.hasAnimated || f.set(o);
      } else {
        const f = t.getStaticValue(i);
        t.addValue(i, Ic(f !== void 0 ? f : o, { owner: t }));
      }
  }
  for (const i in s)
    a[i] === void 0 && t.removeValue(i);
  return a;
}
const Bc = { current: null }, Cm = { current: !1 }, a4 = typeof window < "u";
function sw() {
  if (Cm.current = !0, !!a4)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), a = () => Bc.current = t.matches;
      t.addEventListener("change", a), a();
    } else
      Bc.current = !1;
}
const Ib = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Vc = {};
function iw(t) {
  Vc = t;
}
function r4() {
  return Vc;
}
class s4 {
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
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = xm, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const S = qn.now();
      this.renderScheduledAt < S && (this.renderScheduledAt = S, na.render(this.render, !1, !0));
    };
    const { latestValues: p, renderState: b } = m;
    this.latestValues = p, this.baseTarget = { ...p }, this.initialValues = s.initial ? { ...p } : {}, this.renderState = b, this.parent = a, this.props = s, this.presenceContext = i, this.depth = a ? a.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = u, this.options = y, this.blockInitialAnimation = !!f, this.isControllingVariants = ru(s), this.isVariantNode = rw(s), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(a && a.current);
    const { willChange: v, ...w } = this.scrapeMotionValuesFromProps(s, {}, this);
    for (const S in w) {
      const j = w[S];
      p[S] !== void 0 && wn(j) && j.set(p[S]);
    }
  }
  mount(a) {
    if (this.hasBeenMounted)
      for (const s in this.initialValues)
        this.values.get(s)?.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
    this.current = a, t4.set(a, this), this.projection && !this.projection.instance && this.projection.mount(a), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, i) => this.bindToMotionValue(i, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Cm.current || sw(), this.shouldReduceMotion = Bc.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), ph(this.notifyUpdate), ph(this.render), this.valueSubscriptions.forEach((a) => a()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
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
    if (this.valueSubscriptions.has(a) && this.valueSubscriptions.get(a)(), s.accelerate && qS.has(a) && this.current instanceof HTMLElement) {
      const { factory: f, keyframes: m, times: y, ease: p, duration: b } = s.accelerate, v = new BS({
        element: this.current,
        name: a,
        keyframes: m,
        times: y,
        ease: p,
        duration: /* @__PURE__ */ ta(b)
      }), w = f(v);
      this.valueSubscriptions.set(a, () => {
        w(), v.cancel();
      });
      return;
    }
    const i = ui.has(a);
    i && this.onBindTransform && this.onBindTransform();
    const o = s.on("change", (f) => {
      this.latestValues[a] = f, this.props.onUpdate && na.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (a in Vc) {
      const s = Vc[a];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : aw();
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
    for (let i = 0; i < Ib.length; i++) {
      const o = Ib[i];
      this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
      const u = "on" + o, f = a[u];
      f && (this.propEventSubscriptions[o] = this.on(o, f));
    }
    this.prevMotionValues = n4(this, this.scrapeMotionValuesFromProps(a, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return i === void 0 && s !== void 0 && (i = Ic(s === null ? void 0 : s, { owner: this }), this.addValue(a, i)), i;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(a, s) {
    let i = this.latestValues[a] !== void 0 || !this.current ? this.latestValues[a] : this.getBaseTargetFromProps(this.props, a) ?? this.readValueFromInstance(this.current, a, this.options);
    return i != null && (typeof i == "string" && (iS(i) || lS(i)) ? i = parseFloat(i) : !e4(i) && fa.test(s) && (i = WS(a, s)), this.setBaseTarget(a, wn(i) ? i.get() : i)), wn(i) ? i.get() : i;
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
      const u = Sm(this.props, s, this.presenceContext?.custom);
      u && (i = u[a]);
    }
    if (s && i !== void 0)
      return i;
    const o = this.getBaseTargetFromProps(this.props, a);
    return o !== void 0 && !wn(o) ? o : this.initialValues[a] !== void 0 && i === void 0 ? void 0 : this.baseTarget[a];
  }
  on(a, s) {
    return this.events[a] || (this.events[a] = new uS()), this.events[a].add(s);
  }
  notify(a, ...s) {
    this.events[a] && this.events[a].notify(...s);
  }
  scheduleRenderMicrotask() {
    Hz.render(this.render);
  }
}
class lw extends s4 {
  constructor() {
    super(...arguments), this.KeyframeResolver = Vz;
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
    wn(a) && (this.childSubscription = a.on("change", (s) => {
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
function i4({ top: t, left: a, right: s, bottom: i }) {
  return {
    x: { min: a, max: s },
    y: { min: t, max: i }
  };
}
function l4(t, a) {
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
function o4(t, a) {
  return i4(l4(t.getBoundingClientRect(), a));
}
const c4 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, u4 = ci.length;
function d4(t, a, s) {
  let i = "", o = !0;
  for (let u = 0; u < u4; u++) {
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
      const p = ew(m, jm[f]);
      if (!y) {
        o = !1;
        const b = c4[f] || f;
        i += `${b}(${p}) `;
      }
      s && (a[f] = p);
    }
  }
  return i = i.trim(), s ? i = s(a, o ? "" : i) : o && (i = "none"), i;
}
function Tm(t, a, s) {
  const { style: i, vars: o, transformOrigin: u } = t;
  let f = !1, m = !1;
  for (const y in a) {
    const p = a[y];
    if (ui.has(y)) {
      f = !0;
      continue;
    } else if (jS(y)) {
      o[y] = p;
      continue;
    } else {
      const b = ew(p, jm[y]);
      y.startsWith("origin") ? (m = !0, u[y] = b) : i[y] = b;
    }
  }
  if (a.transform || (f || s ? i.transform = d4(a, t.transform, s) : i.transform && (i.transform = "none")), m) {
    const { originX: y = "50%", originY: p = "50%", originZ: b = 0 } = u;
    i.transformOrigin = `${y} ${p} ${b}`;
  }
}
function ow(t, { style: a, vars: s }, i, o) {
  const u = t.style;
  let f;
  for (f in a)
    u[f] = a[f];
  o?.applyProjectionStyles(u, i);
  for (f in s)
    u.setProperty(f, s[f]);
}
function Bb(t, a) {
  return a.max === a.min ? 0 : t / (a.max - a.min) * 100;
}
const sl = {
  correct: (t, a) => {
    if (!a.target)
      return t;
    if (typeof t == "string")
      if (Oe.test(t))
        t = parseFloat(t);
      else
        return t;
    const s = Bb(t, a.target.x), i = Bb(t, a.target.y);
    return `${s}% ${i}%`;
  }
}, f4 = {
  correct: (t, { treeScale: a, projectionDelta: s }) => {
    const i = t, o = fa.parse(t);
    if (o.length > 5)
      return i;
    const u = fa.createTransformer(t), f = typeof o[0] != "number" ? 1 : 0, m = s.x.scale * a.x, y = s.y.scale * a.y;
    o[0 + f] /= m, o[1 + f] /= y;
    const p = zl(m, y, 0.5);
    return typeof o[2 + f] == "number" && (o[2 + f] /= p), typeof o[3 + f] == "number" && (o[3 + f] /= p), u(o);
  }
}, h4 = {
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
  boxShadow: f4
};
function cw(t, { layout: a, layoutId: s }) {
  return ui.has(t) || t.startsWith("origin") || (a || s !== void 0) && (!!h4[t] || t === "opacity");
}
function _m(t, a, s) {
  const i = t.style, o = a?.style, u = {};
  if (!i)
    return u;
  for (const f in i)
    (wn(i[f]) || o && wn(o[f]) || cw(f, t) || s?.getValue(f)?.liveStyle !== void 0) && (u[f] = i[f]);
  return u;
}
function m4(t) {
  return window.getComputedStyle(t);
}
class p4 extends lw {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = ow;
  }
  readValueFromInstance(a, s) {
    if (ui.has(s))
      return this.projection?.isProjecting ? wh(s) : ID(a, s);
    {
      const i = m4(a), o = (jS(s) ? i.getPropertyValue(s) : i[s]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(a, { transformPagePoint: s }) {
    return o4(a, s);
  }
  build(a, s, i) {
    Tm(a, s, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(a, s, i) {
    return _m(a, s, i);
  }
}
const g4 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, v4 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function y4(t, a, s = 1, i = 0, o = !0) {
  t.pathLength = 1;
  const u = o ? g4 : v4;
  t[u.offset] = `${-i}`, t[u.array] = `${a} ${s}`;
}
const b4 = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function uw(t, {
  attrX: a,
  attrY: s,
  attrScale: i,
  pathLength: o,
  pathSpacing: u = 1,
  pathOffset: f = 0,
  // This is object creation, which we try to avoid per-frame.
  ...m
}, y, p, b) {
  if (Tm(t, m, p), y) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: v, style: w } = t;
  v.transform && (w.transform = v.transform, delete v.transform), (w.transform || v.transformOrigin) && (w.transformOrigin = v.transformOrigin ?? "50% 50%", delete v.transformOrigin), w.transform && (w.transformBox = b?.transformBox ?? "fill-box", delete v.transformBox);
  for (const S of b4)
    v[S] !== void 0 && (w[S] = v[S], delete v[S]);
  a !== void 0 && (v.x = a), s !== void 0 && (v.y = s), i !== void 0 && (v.scale = i), o !== void 0 && y4(v, o, u, f, !1);
}
const dw = /* @__PURE__ */ new Set([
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
]), fw = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function x4(t, a, s, i) {
  ow(t, a, void 0, i);
  for (const o in a.attrs)
    t.setAttribute(dw.has(o) ? o : wm(o), a.attrs[o]);
}
function hw(t, a, s) {
  const i = _m(t, a, s);
  for (const o in t)
    if (wn(t[o]) || wn(a[o])) {
      const u = ci.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
      i[u] = t[o];
    }
  return i;
}
class S4 extends lw {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = aw;
  }
  getBaseTargetFromProps(a, s) {
    return a[s];
  }
  readValueFromInstance(a, s) {
    if (ui.has(s)) {
      const i = JS(s);
      return i && i.default || 0;
    }
    return s = dw.has(s) ? s : wm(s), a.getAttribute(s);
  }
  scrapeMotionValuesFromProps(a, s, i) {
    return hw(a, s, i);
  }
  build(a, s, i) {
    uw(a, s, this.isSVGTag, i.transformTemplate, i.style);
  }
  renderInstance(a, s, i, o) {
    x4(a, s, i, o);
  }
  mount(a) {
    this.isSVGTag = fw(a.tagName), super.mount(a);
  }
}
const w4 = Nm.length;
function mw(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const s = t.parent ? mw(t.parent) || {} : {};
    return t.props.initial !== void 0 && (s.initial = t.props.initial), s;
  }
  const a = {};
  for (let s = 0; s < w4; s++) {
    const i = Nm[s], o = t.props[i];
    (El(o) || o === !1) && (a[i] = o);
  }
  return a;
}
function pw(t, a) {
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
const j4 = [...Em].reverse(), E4 = Em.length;
function N4(t) {
  return (a) => Promise.all(a.map(({ animation: s, options: i }) => Mz(t, s, i)));
}
function C4(t) {
  let a = N4(t), s = Vb(), i = !0, o = !1;
  const u = (p) => (b, v) => {
    const w = as(t, v, p === "exit" ? t.presenceContext?.custom : void 0);
    if (w) {
      const { transition: S, transitionEnd: j, ...E } = w;
      b = { ...b, ...E, ...j };
    }
    return b;
  };
  function f(p) {
    a = p(t);
  }
  function m(p) {
    const { props: b } = t, v = mw(t.parent) || {}, w = [], S = /* @__PURE__ */ new Set();
    let j = {}, E = 1 / 0;
    for (let T = 0; T < E4; T++) {
      const O = j4[T], R = s[O], C = b[O] !== void 0 ? b[O] : v[O], P = El(C), K = O === p ? R.isActive : null;
      K === !1 && (E = T);
      let J = C === v[O] && C !== b[O] && P;
      if (J && (i || o) && t.manuallyAnimateOnMount && (J = !1), R.protectedKeys = { ...j }, // If it isn't active and hasn't *just* been set as inactive
      !R.isActive && K === null || // If we didn't and don't have any defined prop for this animation type
      !C && !R.prevProp || // Or if the prop doesn't define an animation
      au(C) || typeof C == "boolean")
        continue;
      if (O === "exit" && R.isActive && K !== !0) {
        R.prevResolvedValues && (j = {
          ...j,
          ...R.prevResolvedValues
        });
        continue;
      }
      const D = T4(R.prevProp, C);
      let B = D || // If we're making this variant active, we want to always make it active
      O === p && R.isActive && !J && P || // If we removed a higher-priority variant (i is in reverse order)
      T > E && P, z = !1;
      const G = Array.isArray(C) ? C : [C];
      let ee = G.reduce(u(O), {});
      K === !1 && (ee = {});
      const { prevResolvedValues: Q = {} } = R, Z = {
        ...Q,
        ...ee
      }, ne = (U) => {
        B = !0, S.has(U) && (z = !0, S.delete(U)), R.needsAnimating[U] = !0;
        const te = t.getValue(U);
        te && (te.liveStyle = !1);
      };
      for (const U in Z) {
        const te = ee[U], fe = Q[U];
        if (j.hasOwnProperty(U))
          continue;
        let k = !1;
        _h(te) && _h(fe) ? k = !pw(te, fe) : k = te !== fe, k ? te != null ? ne(U) : S.add(U) : te !== void 0 && S.has(U) ? ne(U) : R.protectedKeys[U] = !0;
      }
      R.prevProp = C, R.prevResolvedValues = ee, R.isActive && (j = { ...j, ...ee }), (i || o) && t.blockInitialAnimation && (B = !1);
      const A = J && D;
      B && (!A || z) && w.push(...G.map((U) => {
        const te = { type: O };
        if (typeof U == "string" && (i || o) && !A && t.manuallyAnimateOnMount && t.parent) {
          const { parent: fe } = t, k = as(fe, U);
          if (fe.enteringChildren && k) {
            const { delayChildren: ae } = k.transition || {};
            te.delay = HS(fe.enteringChildren, t, ae);
          }
        }
        return {
          animation: U,
          options: te
        };
      }));
    }
    if (S.size) {
      const T = {};
      if (typeof b.initial != "boolean") {
        const O = as(t, Array.isArray(b.initial) ? b.initial[0] : b.initial);
        O && O.transition && (T.transition = O.transition);
      }
      S.forEach((O) => {
        const R = t.getBaseTarget(O), C = t.getValue(O);
        C && (C.liveStyle = !0), T[O] = R ?? null;
      }), w.push({ animation: T });
    }
    let M = !!w.length;
    return i && (b.initial === !1 || b.initial === b.animate) && !t.manuallyAnimateOnMount && (M = !1), i = !1, o = !1, M ? a(w) : Promise.resolve();
  }
  function y(p, b) {
    if (s[p].isActive === b)
      return Promise.resolve();
    t.variantChildren?.forEach((w) => w.animationState?.setActive(p, b)), s[p].isActive = b;
    const v = m(p);
    for (const w in s)
      s[w].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: m,
    setActive: y,
    setAnimateFunction: f,
    getState: () => s,
    reset: () => {
      s = Vb(), o = !0;
    }
  };
}
function T4(t, a) {
  return typeof a == "string" ? a !== t : Array.isArray(a) ? !pw(a, t) : !1;
}
function Qr(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Vb() {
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
function qb(t, a, s, i = { passive: !0 }) {
  return t.addEventListener(a, s, i), () => t.removeEventListener(a, s);
}
function _4(t) {
  return wn(t) ? t.get() : t;
}
const Rm = g.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function Hb(t, a) {
  if (typeof t == "function")
    return t(a);
  t != null && (t.current = a);
}
function R4(...t) {
  return (a) => {
    let s = !1;
    const i = t.map((o) => {
      const u = Hb(o, a);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let o = 0; o < i.length; o++) {
          const u = i[o];
          typeof u == "function" ? u() : Hb(t[o], null);
        }
      };
  };
}
function M4(...t) {
  return g.useCallback(R4(...t), t);
}
class A4 extends g.Component {
  getSnapshotBeforeUpdate(a) {
    const s = this.props.childRef.current;
    if (Cc(s) && a.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const i = s.offsetParent, o = Cc(i) && i.offsetWidth || 0, u = Cc(i) && i.offsetHeight || 0, f = getComputedStyle(s), m = this.props.sizeRef.current;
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
function k4({ children: t, isPresent: a, anchorX: s, anchorY: i, root: o, pop: u }) {
  const f = g.useId(), m = g.useRef(null), y = g.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  }), { nonce: p } = g.useContext(Rm), b = t.props?.ref ?? t?.ref, v = M4(m, b);
  return g.useInsertionEffect(() => {
    const { width: w, height: S, top: j, left: E, right: M, bottom: T } = y.current;
    if (a || u === !1 || !m.current || !w || !S)
      return;
    const O = s === "left" ? `left: ${E}` : `right: ${M}`, R = i === "bottom" ? `bottom: ${T}` : `top: ${j}`;
    m.current.dataset.motionPopId = f;
    const C = document.createElement("style");
    p && (C.nonce = p);
    const P = o ?? document.head;
    return P.appendChild(C), C.sheet && C.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${w}px !important;
            height: ${S}px !important;
            ${O}px !important;
            ${R}px !important;
          }
        `), () => {
      m.current?.removeAttribute("data-motion-pop-id"), P.contains(C) && P.removeChild(C);
    };
  }, [a]), c.jsx(A4, { isPresent: a, childRef: m, sizeRef: y, pop: u, children: u === !1 ? t : g.cloneElement(t, { ref: v }) });
}
const D4 = ({ children: t, initial: a, isPresent: s, onExitComplete: i, custom: o, presenceAffectsLayout: u, mode: f, anchorX: m, anchorY: y, root: p }) => {
  const b = dm(z4), v = g.useId();
  let w = !0, S = g.useMemo(() => (w = !1, {
    id: v,
    initial: a,
    isPresent: s,
    custom: o,
    onExitComplete: (j) => {
      b.set(j, !0);
      for (const E of b.values())
        if (!E)
          return;
      i && i();
    },
    register: (j) => (b.set(j, !1), () => b.delete(j))
  }), [s, b, i]);
  return u && w && (S = { ...S }), g.useMemo(() => {
    b.forEach((j, E) => b.set(E, !1));
  }, [s]), g.useEffect(() => {
    !s && !b.size && i && i();
  }, [s]), t = c.jsx(k4, { pop: f === "popLayout", isPresent: s, anchorX: m, anchorY: y, root: p, children: t }), c.jsx(eu.Provider, { value: S, children: t });
};
function z4() {
  return /* @__PURE__ */ new Map();
}
function O4(t = !0) {
  const a = g.useContext(eu);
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
const cc = (t) => t.key || "";
function Fb(t) {
  const a = [];
  return g.Children.forEach(t, (s) => {
    g.isValidElement(s) && a.push(s);
  }), a;
}
const gw = ({ children: t, custom: a, initial: s = !0, onExitComplete: i, presenceAffectsLayout: o = !0, mode: u = "sync", propagate: f = !1, anchorX: m = "left", anchorY: y = "top", root: p }) => {
  const [b, v] = O4(f), w = g.useMemo(() => Fb(t), [t]), S = f && !b ? [] : w.map(cc), j = g.useRef(!0), E = g.useRef(w), M = dm(() => /* @__PURE__ */ new Map()), T = g.useRef(/* @__PURE__ */ new Set()), [O, R] = g.useState(w), [C, P] = g.useState(w);
  sS(() => {
    j.current = !1, E.current = w;
    for (let D = 0; D < C.length; D++) {
      const B = cc(C[D]);
      S.includes(B) ? (M.delete(B), T.current.delete(B)) : M.get(B) !== !0 && M.set(B, !1);
    }
  }, [C, S.length, S.join("-")]);
  const K = [];
  if (w !== O) {
    let D = [...w];
    for (let B = 0; B < C.length; B++) {
      const z = C[B], G = cc(z);
      S.includes(G) || (D.splice(B, 0, z), K.push(z));
    }
    return u === "wait" && K.length && (D = K), P(Fb(D)), R(w), null;
  }
  const { forceRender: J } = g.useContext(rS);
  return c.jsx(c.Fragment, { children: C.map((D) => {
    const B = cc(D), z = f && !b ? !1 : w === C || S.includes(B), G = () => {
      if (T.current.has(B))
        return;
      if (M.has(B))
        T.current.add(B), M.set(B, !0);
      else
        return;
      let ee = !0;
      M.forEach((Q) => {
        Q || (ee = !1);
      }), ee && (J?.(), P(E.current), f && v?.(), i && i());
    };
    return c.jsx(D4, { isPresent: z, initial: !j.current || s ? void 0 : !1, custom: a, presenceAffectsLayout: o, mode: u, root: p, onExitComplete: z ? void 0 : G, anchorX: m, anchorY: y, children: D }, B);
  }) });
}, Mm = g.createContext({ strict: !1 }), Pb = {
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
let Gb = !1;
function L4() {
  if (Gb)
    return;
  const t = {};
  for (const a in Pb)
    t[a] = {
      isEnabled: (s) => Pb[a].some((i) => !!s[i])
    };
  iw(t), Gb = !0;
}
function vw() {
  return L4(), r4();
}
function kh(t) {
  const a = vw();
  for (const s in t)
    a[s] = {
      ...a[s],
      ...t[s]
    };
  iw(a);
}
function Am({ children: t, features: a, strict: s = !1 }) {
  const [, i] = g.useState(!Xf(a)), o = g.useRef(void 0);
  if (!Xf(a)) {
    const { renderer: u, ...f } = a;
    o.current = u, kh(f);
  }
  return g.useEffect(() => {
    Xf(a) && a().then(({ renderer: u, ...f }) => {
      kh(f), o.current = u, i(!0);
    });
  }, []), c.jsx(Mm.Provider, { value: { renderer: o.current, strict: s }, children: t });
}
function Xf(t) {
  return typeof t == "function";
}
const $4 = /* @__PURE__ */ new Set([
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
function qc(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || $4.has(t);
}
let yw = (t) => !qc(t);
function U4(t) {
  typeof t == "function" && (yw = (a) => a.startsWith("on") ? !qc(a) : t(a));
}
try {
  U4(require("@emotion/is-prop-valid").default);
} catch {
}
function I4(t, a, s) {
  const i = {};
  for (const o in t)
    o === "values" && typeof t.values == "object" || wn(t[o]) || (yw(o) || s === !0 && qc(o) || !a && !qc(o) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && o.startsWith("onDrag")) && (i[o] = t[o]);
  return i;
}
const su = /* @__PURE__ */ g.createContext({});
function B4(t, a) {
  if (ru(t)) {
    const { initial: s, animate: i } = t;
    return {
      initial: s === !1 || El(s) ? s : void 0,
      animate: El(i) ? i : void 0
    };
  }
  return t.inherit !== !1 ? a : {};
}
function V4(t) {
  const { initial: a, animate: s } = B4(t, g.useContext(su));
  return g.useMemo(() => ({ initial: a, animate: s }), [Yb(a), Yb(s)]);
}
function Yb(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const km = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function bw(t, a, s) {
  for (const i in a)
    !wn(a[i]) && !cw(i, s) && (t[i] = a[i]);
}
function q4({ transformTemplate: t }, a) {
  return g.useMemo(() => {
    const s = km();
    return Tm(s, a, t), Object.assign({}, s.vars, s.style);
  }, [a]);
}
function H4(t, a) {
  const s = t.style || {}, i = {};
  return bw(i, s, t), Object.assign(i, q4(t, a)), i;
}
function F4(t, a) {
  const s = {}, i = H4(t, a);
  return t.drag && t.dragListener !== !1 && (s.draggable = !1, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (s.tabIndex = 0), s.style = i, s;
}
const xw = () => ({
  ...km(),
  attrs: {}
});
function P4(t, a, s, i) {
  const o = g.useMemo(() => {
    const u = xw();
    return uw(u, a, fw(i), t.transformTemplate, t.style), {
      ...u.attrs,
      style: { ...u.style }
    };
  }, [a]);
  if (t.style) {
    const u = {};
    bw(u, t.style, t), o.style = { ...u, ...o.style };
  }
  return o;
}
const G4 = [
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
function Dm(t) {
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
      !!(G4.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Y4(t, a, s, { latestValues: i }, o, u = !1, f) {
  const y = (f ?? Dm(t) ? P4 : F4)(a, i, o, t), p = I4(a, typeof t == "string", u), b = t !== g.Fragment ? { ...p, ...y, ref: s } : {}, { children: v } = a, w = g.useMemo(() => wn(v) ? v.get() : v, [v]);
  return g.createElement(t, {
    ...b,
    children: w
  });
}
function K4({ scrapeMotionValuesFromProps: t, createRenderState: a }, s, i, o) {
  return {
    latestValues: X4(s, i, o, t),
    renderState: a()
  };
}
function X4(t, a, s, i) {
  const o = {}, u = i(t, {});
  for (const w in u)
    o[w] = _4(u[w]);
  let { initial: f, animate: m } = t;
  const y = ru(t), p = rw(t);
  a && p && !y && t.inherit !== !1 && (f === void 0 && (f = a.initial), m === void 0 && (m = a.animate));
  let b = s ? s.initial === !1 : !1;
  b = b || f === !1;
  const v = b ? m : f;
  if (v && typeof v != "boolean" && !au(v)) {
    const w = Array.isArray(v) ? v : [v];
    for (let S = 0; S < w.length; S++) {
      const j = Sm(t, w[S]);
      if (j) {
        const { transitionEnd: E, transition: M, ...T } = j;
        for (const O in T) {
          let R = T[O];
          if (Array.isArray(R)) {
            const C = b ? R.length - 1 : 0;
            R = R[C];
          }
          R !== null && (o[O] = R);
        }
        for (const O in E)
          o[O] = E[O];
      }
    }
  }
  return o;
}
const Sw = (t) => (a, s) => {
  const i = g.useContext(su), o = g.useContext(eu), u = () => K4(t, a, i, o);
  return s ? u() : dm(u);
}, Q4 = /* @__PURE__ */ Sw({
  scrapeMotionValuesFromProps: _m,
  createRenderState: km
}), Z4 = /* @__PURE__ */ Sw({
  scrapeMotionValuesFromProps: hw,
  createRenderState: xw
}), J4 = Symbol.for("motionComponentSymbol");
function W4(t, a, s) {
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
const eO = g.createContext({});
function tO(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function nO(t, a, s, i, o, u) {
  const { visualElement: f } = g.useContext(su), m = g.useContext(Mm), y = g.useContext(eu), p = g.useContext(Rm), b = p.reducedMotion, v = p.skipAnimations, w = g.useRef(null), S = g.useRef(!1);
  i = i || m.renderer, !w.current && i && (w.current = i(t, {
    visualState: a,
    parent: f,
    props: s,
    presenceContext: y,
    blockInitialAnimation: y ? y.initial === !1 : !1,
    reducedMotionConfig: b,
    skipAnimations: v,
    isSVG: u
  }), S.current && w.current && (w.current.manuallyAnimateOnMount = !0));
  const j = w.current, E = g.useContext(eO);
  j && !j.projection && o && (j.type === "html" || j.type === "svg") && aO(w.current, s, o, E);
  const M = g.useRef(!1);
  g.useInsertionEffect(() => {
    j && M.current && j.update(s, y);
  });
  const T = s[KS], O = g.useRef(!!T && typeof window < "u" && !window.MotionHandoffIsComplete?.(T) && window.MotionHasOptimisedAnimation?.(T));
  return sS(() => {
    S.current = !0, j && (M.current = !0, window.MotionIsMounted = !0, j.updateFeatures(), j.scheduleRenderMicrotask(), O.current && j.animationState && j.animationState.animateChanges());
  }), g.useEffect(() => {
    j && (!O.current && j.animationState && j.animationState.animateChanges(), O.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(T);
    }), O.current = !1), j.enteringChildren = void 0);
  }), j;
}
function aO(t, a, s, i) {
  const { layoutId: o, layout: u, drag: f, dragConstraints: m, layoutScroll: y, layoutRoot: p, layoutAnchor: b, layoutCrossfade: v } = a;
  t.projection = new s(t.latestValues, a["data-framer-portal-id"] ? void 0 : ww(t.parent)), t.projection.setOptions({
    layoutId: o,
    layout: u,
    alwaysMeasureLayout: !!f || m && tO(m),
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
function ww(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : ww(t.parent);
}
function Qf(t, { forwardMotionProps: a = !1, type: s } = {}, i, o) {
  i && kh(i);
  const u = s ? s === "svg" : Dm(t), f = u ? Z4 : Q4;
  function m(p, b) {
    let v;
    const w = {
      ...g.useContext(Rm),
      ...p,
      layoutId: rO(p)
    }, { isStatic: S } = w, j = V4(p), E = f(p, S);
    if (!S && typeof window < "u") {
      sO();
      const M = iO(w);
      v = M.MeasureLayout, j.visualElement = nO(t, E, w, o, M.ProjectionNode, u);
    }
    return c.jsxs(su.Provider, { value: j, children: [v && j.visualElement ? c.jsx(v, { visualElement: j.visualElement, ...w }) : null, Y4(t, p, W4(E, j.visualElement, b), E, S, a, u)] });
  }
  m.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const y = g.forwardRef(m);
  return y[J4] = t, y;
}
function rO({ layoutId: t }) {
  const a = g.useContext(rS).id;
  return a && t !== void 0 ? a + "-" + t : t;
}
function sO(t, a) {
  g.useContext(Mm).strict;
}
function iO(t) {
  const a = vw(), { drag: s, layout: i } = a;
  if (!s && !i)
    return {};
  const o = { ...s, ...i };
  return {
    MeasureLayout: s?.isEnabled(t) || i?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function lO(t, a) {
  if (typeof Proxy > "u")
    return Qf;
  const s = /* @__PURE__ */ new Map(), i = (u, f) => Qf(u, f, t, a), o = (u, f) => i(u, f);
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (u, f) => f === "create" ? i : (s.has(f) || s.set(f, Qf(f, void 0, t, a)), s.get(f))
  });
}
const zm = /* @__PURE__ */ lO(), oO = (t, a) => a.isSVG ?? Dm(t) ? new S4(a) : new p4(a, {
  allowProjection: t !== g.Fragment
});
class cO extends di {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(a) {
    super(a), a.animationState || (a.animationState = C4(a));
  }
  updateAnimationControlsSubscription() {
    const { animate: a } = this.node.getProps();
    au(a) && (this.unmountControls = a.subscribe(this.node));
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
let uO = 0;
class dO extends di {
  constructor() {
    super(...arguments), this.id = uO++, this.isExitComplete = !1;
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
const fO = {
  animation: {
    Feature: cO
  },
  exit: {
    Feature: dO
  }
};
function jw(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
function Kb(t, a, s) {
  const { props: i } = t;
  t.animationState && i.whileHover && t.animationState.setActive("whileHover", s === "Start");
  const o = "onHover" + s, u = i[o];
  u && na.postRender(() => u(a, jw(a)));
}
class hO extends di {
  mount() {
    const { current: a } = this.node;
    a && (this.unmount = Yz(a, (s, i) => (Kb(this.node, i, "Start"), (o) => Kb(this.node, o, "End"))));
  }
  unmount() {
  }
}
class mO extends di {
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
    this.unmount = tu(qb(this.node.current, "focus", () => this.onFocus()), qb(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Xb(t, a, s) {
  const { props: i } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && i.whileTap && t.animationState.setActive("whileTap", s === "Start");
  const o = "onTap" + (s === "End" ? "" : s), u = i[o];
  u && na.postRender(() => u(a, jw(a)));
}
class pO extends di {
  mount() {
    const { current: a } = this.node;
    if (!a)
      return;
    const { globalTapTarget: s, propagate: i } = this.node.props;
    this.unmount = Jz(a, (o, u) => (Xb(this.node, u, "Start"), (f, { success: m }) => Xb(this.node, f, m ? "End" : "Cancel")), {
      useGlobalTarget: s,
      stopPropagation: i?.tap === !1
    });
  }
  unmount() {
  }
}
const Dh = /* @__PURE__ */ new WeakMap(), Zf = /* @__PURE__ */ new WeakMap(), gO = (t) => {
  const a = Dh.get(t.target);
  a && a(t);
}, vO = (t) => {
  t.forEach(gO);
};
function yO({ root: t, ...a }) {
  const s = t || document;
  Zf.has(s) || Zf.set(s, {});
  const i = Zf.get(s), o = JSON.stringify(a);
  return i[o] || (i[o] = new IntersectionObserver(vO, { root: t, ...a })), i[o];
}
function bO(t, a, s) {
  const i = yO(a);
  return Dh.set(t, s), i.observe(t), () => {
    Dh.delete(t), i.unobserve(t);
  };
}
const xO = {
  some: 0,
  all: 1
};
class SO extends di {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: a = {} } = this.node.getProps(), { root: s, margin: i, amount: o = "some", once: u } = a, f = {
      root: s ? s.current : void 0,
      rootMargin: i,
      threshold: typeof o == "number" ? o : xO[o]
    }, m = (y) => {
      const { isIntersecting: p } = y;
      if (this.isInView === p || (this.isInView = p, u && !p && this.hasEnteredView))
        return;
      p && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", p);
      const { onViewportEnter: b, onViewportLeave: v } = this.node.getProps(), w = p ? b : v;
      w && w(y);
    };
    this.stopObserver = bO(this.node.current, f, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: a, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(wO(a, s)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function wO({ viewport: t = {} }, { viewport: a = {} } = {}) {
  return (s) => t[s] !== a[s];
}
const jO = {
  inView: {
    Feature: SO
  },
  tap: {
    Feature: pO
  },
  focus: {
    Feature: mO
  },
  hover: {
    Feature: hO
  }
}, Om = {
  renderer: oO,
  ...fO,
  ...jO
};
function EO() {
  !Cm.current && sw();
  const [t] = g.useState(Bc.current);
  return t;
}
const zh = "emotion-tts:trigger-generate", Oh = "emotion-tts:run-state", Lh = "emotion-tts:run-completed";
function NO() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(zh));
}
function CO(t) {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Oh, { detail: t }));
}
function TO(t) {
  return typeof window > "u" ? () => {
  } : (window.addEventListener(zh, t), () => window.removeEventListener(zh, t));
}
function Ew(t) {
  if (typeof window > "u") return () => {
  };
  const a = (s) => {
    const i = s.detail;
    i && t(i);
  };
  return window.addEventListener(Oh, a), () => window.removeEventListener(Oh, a);
}
function Qb() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Lh));
}
function _O(t) {
  return typeof window > "u" ? () => {
  } : (window.addEventListener(Lh, t), () => window.removeEventListener(Lh, t));
}
var RO = "wksjad0", MO = "wksjad1", AO = "wksjad2", kO = "wksjad3", DO = "wksjad4", zO = "wksjad5", Zb = "wksjad6", OO = "wksjad7", LO = "wksjad8", $O = "wksjad9", UO = "wksjada", IO = "wksjadb", BO = "wksjadc", VO = "wksjadd", qO = "wksjade", HO = "wksjadf", FO = "wksjadg", Jf = "wksjadh", PO = "wksjadi", GO = "wksjadj", YO = "wksjadk", KO = "wksjadl", XO = "wksjadm", QO = "wksjadn";
const $h = 5, ZO = 5e-3;
function iu(t, a = "") {
  return `${sa}/deployments/${t}/artifacts${a}`;
}
async function JO(t, a, s) {
  const i = await fetch(iu(t, `/${a}/download`), {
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
async function WO(t, a) {
  const s = a.map((o) => encodeURIComponent(o)).join(","), i = await fetch(iu(t, `?utteranceIds=${s}`), {
    method: "DELETE",
    headers: { accept: "application/json" }
  });
  if (!i.ok) throw new Error(`clear failed: HTTP ${i.status}`);
}
function eL(t) {
  const [a, s] = g.useState([]), [i, o] = g.useState(!1), [u, f] = g.useState(null), [m, y] = g.useState(0), p = g.useRef(null), b = g.useRef(!1), v = g.useCallback(() => y((w) => w + 1), []);
  return g.useEffect(() => {
    p.current?.abort();
    const w = new AbortController();
    return p.current = w, o(!0), f(null), fetch(`${iu(t)}?limit=${$h}`, {
      headers: { accept: "application/json" },
      signal: w.signal
    }).then(async (S) => {
      if (!S.ok)
        throw new Error(`HTTP ${S.status}`);
      const j = await S.json();
      w.signal.aborted || s(j.artifacts.slice(0, $h));
    }).catch((S) => {
      if (w.signal.aborted) return;
      const j = S instanceof Error ? S.message : "fetch failed";
      f(j);
    }).finally(() => {
      w.signal.aborted || o(!1);
    }), () => w.abort();
  }, [t, m]), g.useEffect(() => Ew((w) => {
    const S = b.current;
    b.current = w.busy, S && !w.busy && v();
  }), [v]), { rows: a, loading: i, error: u, refetch: v, tick: m };
}
function tL(t, a) {
  const [s, i] = g.useState(() => /* @__PURE__ */ new Map());
  return g.useEffect(() => {
    let o = !1;
    return ti(t).then(({ voiceAssets: u }) => {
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
function nL({
  deploymentId: t,
  speedFactor: a
}) {
  const { rows: s, loading: i, error: o, refetch: u, tick: f } = eL(t), m = tL(t, f), [y, p] = g.useState(null), [b, v] = g.useState(null), [w, S] = g.useState(!1), j = EO(), E = g.useCallback(() => {
    p(null), v(null), u();
  }, [u]), M = g.useCallback(
    async (R, C) => {
      v(null);
      try {
        await JO(t, R, C);
      } catch (P) {
        v(P instanceof Error ? P.message : "download failed");
      }
    },
    [t]
  ), T = s, O = g.useCallback(async () => {
    const R = T.map((C) => C.utteranceId);
    if (R.length !== 0 && window.confirm(`Remove the ${R.length} shown generation${R.length === 1 ? "" : "s"} from this list?`)) {
      S(!0), v(null), p(null);
      try {
        await WO(t, R), u();
      } catch (C) {
        v(C instanceof Error ? C.message : "clear failed");
      } finally {
        S(!1);
      }
    }
  }, [T, t, u]);
  return !i && !o && T.length === 0 ? null : /* @__PURE__ */ c.jsxs("section", { className: RO, "aria-labelledby": "recent-gen-eyebrow", children: [
    /* @__PURE__ */ c.jsxs("header", { className: MO, children: [
      /* @__PURE__ */ c.jsx("span", { className: AO, id: "recent-gen-eyebrow", children: "Recent generations" }),
      /* @__PURE__ */ c.jsxs("span", { className: kO, children: [
        /* @__PURE__ */ c.jsx("span", { className: DO, children: T.length }),
        /* @__PURE__ */ c.jsxs("span", { className: zO, children: [
          "last ",
          $h
        ] }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Zb,
            onClick: E,
            "aria-label": "Refresh",
            title: "Refresh",
            children: "↻"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: Zb,
            onClick: () => void O(),
            disabled: w || T.length === 0,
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
    (o || b) && /* @__PURE__ */ c.jsx("div", { className: QO, role: "alert", children: o ?? b }),
    /* @__PURE__ */ c.jsx(Am, { features: Om, strict: !0, children: /* @__PURE__ */ c.jsx("ul", { className: OO, children: /* @__PURE__ */ c.jsx(gw, { initial: !1, children: T.map((R) => {
      const C = y === R.utteranceId, P = iu(
        t,
        `/${R.utteranceId}/download`
      ), K = R.voiceAssetId ? m.get(R.voiceAssetId) ?? null : null;
      return /* @__PURE__ */ c.jsxs(
        zm.li,
        {
          className: LO,
          initial: j ? { opacity: 1 } : { opacity: 0, y: -6 },
          animate: { opacity: 1, y: 0 },
          exit: j ? { opacity: 0 } : { opacity: 0, y: 6 },
          transition: {
            duration: j ? 0 : 0.18,
            ease: [0.2, 0, 0, 1]
          },
          "data-playing": C || void 0,
          children: [
            /* @__PURE__ */ c.jsxs("div", { className: $O, children: [
              /* @__PURE__ */ c.jsx(
                "button",
                {
                  type: "button",
                  className: UO,
                  onClick: () => p(
                    (J) => J === R.utteranceId ? null : R.utteranceId
                  ),
                  "aria-label": "Preview",
                  "aria-pressed": C,
                  children: C ? "■" : "▶"
                }
              ),
              /* @__PURE__ */ c.jsxs("div", { className: IO, children: [
                /* @__PURE__ */ c.jsxs("div", { className: BO, children: [
                  /* @__PURE__ */ c.jsx("span", { className: VO, children: R.characterDisplay }),
                  /* @__PURE__ */ c.jsx("span", { className: qO, title: R.text, children: R.text })
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: HO, children: [
                  /* @__PURE__ */ c.jsx("span", { className: FO, children: rL(R.finishedAt) }),
                  K && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                    /* @__PURE__ */ c.jsx("span", { className: Jf, "aria-hidden": "true", children: "·" }),
                    /* @__PURE__ */ c.jsx("span", { className: PO, children: K })
                  ] }),
                  /* @__PURE__ */ c.jsx("span", { className: Jf, "aria-hidden": "true", children: "·" }),
                  /* @__PURE__ */ c.jsx("span", { className: GO, children: aL(R.durationMs) }),
                  a !== void 0 && Math.abs(a - 1) > ZO && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                    /* @__PURE__ */ c.jsx("span", { className: Jf, "aria-hidden": "true", children: "·" }),
                    /* @__PURE__ */ c.jsxs("span", { className: YO, children: [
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
                  className: KO,
                  onClick: () => void M(R.utteranceId, R.filename),
                  "aria-label": `Download ${R.filename}`,
                  title: "Download",
                  children: "↓"
                }
              )
            ] }),
            C && /* @__PURE__ */ c.jsx(
              "audio",
              {
                className: XO,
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
function aL(t) {
  if (t == null || t <= 0) return "—";
  const a = Math.round(t / 1e3), s = Math.floor(a / 60), i = a % 60;
  return s > 0 ? `${s}:${i.toString().padStart(2, "0")}` : `${i}s`;
}
function rL(t) {
  if (!t) return "—";
  const s = Math.floor(Date.now() / 1e3) - t;
  return s < 0 ? "just now" : s < 60 ? `${s}s ago` : s < 3600 ? `${Math.floor(s / 60)}m ago` : s < 86400 ? `${Math.floor(s / 3600)}h ago` : s < 604800 ? `${Math.floor(s / 86400)}d ago` : new Date(t * 1e3).toLocaleDateString(void 0, { month: "short", day: "numeric" });
}
function sL(t, a) {
  return t.map((s) => ({
    ...s,
    segment: s.segment.emotion ? { ...s.segment, emotion: { ...s.segment.emotion, emotionAlpha: a } } : s.segment
  }));
}
const iL = 6e3;
function lL(t) {
  const a = /* @__PURE__ */ new Map();
  for (const s of t)
    a.set(s.jobId, { jobId: s.jobId, runId: null, label: s.label, status: "queued" });
  return a;
}
function oL(t, a, s) {
  const i = t.find((u) => u.runId === a);
  if (!i) return null;
  const o = s - 1;
  return o < 0 || o >= i.jobs.length ? null : i.jobs[o]?.jobId ?? null;
}
function cL(t, a, s) {
  if (s.type === "run_terminal") return t;
  const i = oL(a, s.runId, s.globalIndex);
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
function uL(t) {
  return t === "done" || t === "failed" || t === "cancelled";
}
function dL(t) {
  if (t.size === 0) return !1;
  for (const a of t.values())
    if (!uL(a.status)) return !1;
  return !0;
}
function fL(t) {
  let a = 0, s = 0;
  for (const i of t.values())
    i.status === "done" && typeof i.durationMs == "number" && (a += i.durationMs, s += 1);
  return s > 0 ? a / s : iL;
}
function Jb(t, a) {
  const s = fL(t), i = new Map(t);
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
function hL(t) {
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
function mL(t) {
  const a = { queued: 0, generating: 0, done: 0, failed: 0, cancelled: 0 };
  for (const s of t.values())
    a[s.status] += 1;
  return a;
}
function pL(t) {
  return t === window ? window.scrollY || document.documentElement.scrollTop || 0 : t.scrollTop;
}
function Nw() {
  const t = [window];
  if (typeof document > "u") return t;
  let a = document.querySelector("emotion-tts-app");
  for (; a; ) {
    const s = window.getComputedStyle(a);
    (/(auto|scroll|overlay)/.test(s.overflowY) || /(auto|scroll|overlay)/.test(s.overflow)) && t.push(a), a = a.parentElement;
  }
  return t;
}
function gL() {
  if (typeof window > "u") return;
  const t = Nw();
  for (const a of t)
    a === window ? window.scrollTo({ top: 0, behavior: "smooth" }) : a.scrollTo({ top: 0, behavior: "smooth" });
}
function Cw(t) {
  const [a, s] = g.useState(!1);
  return g.useEffect(() => {
    if (typeof window > "u") return;
    const i = Nw(), o = () => {
      const f = i.reduce((m, y) => {
        const p = pL(y);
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
const Tw = 360;
var vL = "_1s59p180", yL = "_1s59p181", bL = "_1s59p182", xL = "_1s59p183", SL = "_1s59p184", wL = "_1s59p185", jL = "_1s59p186", EL = "_1s59p188", NL = "_1s59p189", Wb = "_1s59p18a", CL = "_1s59p18c", TL = "_1s59p18d", _L = "_1s59p18e", RL = "_1s59p18f", ML = "_1s59p18g", AL = "_1s59p18i", kL = "_1s59p18j", DL = "_1s59p18k", zL = "_1s59p18l", OL = "_1s59p18n", LL = "_1s59p18o", $L = "_1s59p18p", UL = "_1s59p18q", IL = "_1s59p18r", BL = "_1s59p18s", VL = "_1s59p18t", ex = "_1s59p18u", qL = "_1s59p18v", HL = "_1s59p18x";
const FL = 4e3;
function PL(t) {
  const a = ii(), s = t.storyboardJobs, i = (s?.length ?? 0) > 0, [o, u] = g.useState("idle"), [f, m] = g.useState(null), [y, p] = g.useState(/* @__PURE__ */ new Map()), [b, v] = g.useState(/* @__PURE__ */ new Map()), [w, S] = g.useState([]), [j, E] = g.useState(null), [M, T] = g.useState(null), [O, R] = g.useState(null), C = O?.badge === "ready" || O?.badge === "running", P = g.useRef(null), K = g.useRef([]), J = g.useRef([]), D = g.useRef(!1);
  g.useEffect(() => {
    J.current = w;
  }, [w]);
  const B = g.useCallback(() => {
    P.current?.(), P.current = null;
    for (const je of K.current) je();
    K.current = [];
  }, []);
  g.useEffect(() => () => {
    B();
  }, [B]), g.useEffect(() => {
    let je = !1;
    const Ge = async () => {
      try {
        const Ct = await bl();
        je || R(Ct);
      } catch {
      }
    };
    Ge();
    const it = window.setInterval(Ge, FL);
    return () => {
      je = !0, window.clearInterval(it);
    };
  }, []), g.useEffect(() => {
    CO({ busy: o === "starting" || o === "running" });
  }, [o]), g.useEffect(() => {
    t.onJobProgressChange && t.onJobProgressChange(hL(b));
  }, [b, t.onJobProgressChange]);
  const z = g.useCallback(
    (je) => {
      const Ge = je.status;
      (Ge === "completed" || Ge === "partial") && (Qb(), pn.success(
        Ge === "completed" ? "Run complete — open the Artifacts tab to download" : "Partial run — open the Artifacts tab for what was produced",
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
  ), G = g.useCallback(async () => {
    const je = s ?? [];
    u("starting"), E(null), p(/* @__PURE__ */ new Map()), T(null), m(null), D.current = !1, B();
    const Ge = Math.max(1, O?.workersActive ?? 1), it = IT([...je], Ge), Ct = it.map((Mt) => ({
      ...t.createPayload,
      prebuiltSegments: Mt.map((Ye) => Ye.segment)
    }));
    try {
      const Ye = (await UT(t.deploymentId, Ct)).map((ht, Ee) => ({
        runId: ht.runId,
        jobs: it[Ee] ?? []
      }));
      J.current = Ye, S(Ye), v(Jb(lL(je), Ye)), u("running");
      const St = Ye.map(
        (ht) => Cf(
          t.deploymentId,
          ht.runId,
          (Ee) => {
            v((De) => {
              const He = cL(De, J.current, Ee), Je = Jb(He, J.current);
              return dL(Je) && !D.current && (D.current = !0, B(), u("terminal"), Qb()), Je;
            });
          },
          () => u("error")
        )
      );
      K.current = St;
    } catch (Mt) {
      u("error"), E(uc(Mt));
    }
  }, [
    s,
    O?.workersActive,
    t.deploymentId,
    t.createPayload,
    B
  ]), ee = g.useCallback(async () => {
    u("starting"), E(null), p(/* @__PURE__ */ new Map()), T(null);
    try {
      const je = await O1(t.deploymentId, t.createPayload);
      m(je.runId), u("running"), B(), P.current = Cf(
        t.deploymentId,
        je.runId,
        (Ge) => nx(
          Ge,
          p,
          u,
          (it) => {
            T(it), z(it);
          },
          t.deploymentId,
          je.runId
        ),
        () => u("error")
      );
    } catch (je) {
      u("error"), E(uc(je));
    }
  }, [t.deploymentId, t.createPayload, z, B]), Q = g.useCallback(async () => {
    !t.canGenerate || !C || o === "starting" || o === "running" || (i ? await G() : await ee());
  }, [t.canGenerate, C, o, i, G, ee]);
  g.useEffect(() => TO(() => {
    Q();
  }), [Q]);
  const Z = g.useCallback(async () => {
    if (i) {
      const je = J.current.map((Ge) => Ge.runId);
      await Promise.all(
        je.map(
          (Ge) => i0(t.deploymentId, Ge).catch(() => {
          })
        )
      ), D.current = !0, B(), v((Ge) => {
        const it = new Map(Ge);
        for (const [Ct, Mt] of Ge)
          (Mt.status === "queued" || Mt.status === "generating") && it.set(Ct, {
            ...Mt,
            status: "cancelled",
            queuePosition: void 0,
            etaMs: void 0
          });
        return it;
      }), u("terminal");
      return;
    }
    if (f)
      try {
        await i0(t.deploymentId, f);
      } catch (je) {
        E(uc(je));
      }
  }, [i, t.deploymentId, f, B]), ne = Array.from(y.values()).sort((je, Ge) => je.globalIndex - Ge.globalIndex), A = g.useMemo(
    () => (s ?? []).map((je) => b.get(je.jobId)).filter((je) => je != null),
    [s, b]
  ), $ = g.useMemo(() => mL(b), [b]), U = o === "starting" || o === "running", te = M?.status === "partial", fe = i ? $.generating : ne.filter((je) => je.status === "running").length, k = i ? $.done : ne.filter((je) => je.status === "completed").length, ae = i ? o === "starting" || o === "running" || A.length > 0 : o === "starting" || o === "running" || ne.length > 0, F = ne.filter((je) => je.status === "failed"), q = g.useMemo(() => {
    if (o !== "terminal") return null;
    const je = i ? A.filter((Ye) => Ye.status === "failed").map((Ye) => Ye.failureCategory ?? "unknown") : F.map((Ye) => Ye.failureCategory ?? "unknown");
    if (je.length === 0) return null;
    const Ge = /* @__PURE__ */ new Map();
    for (const Ye of je) Ge.set(Ye, (Ge.get(Ye) ?? 0) + 1);
    let it = "unknown", Ct = 0;
    for (const [Ye, St] of Ge)
      St > Ct && (it = Ye, Ct = St);
    const Mt = i ? A.length : ne.length;
    return { category: it, count: Ct, total: Mt };
  }, [o, i, A, F, ne]), I = {
    missing_voice_mapping: "One or more characters in the script have no voice mapping. Click Mappings in the header to upload a voice sample and map the character.",
    voice_file_missing: "A mapping points at a voice file that no longer exists on disk. Re-upload the voice in the Mappings editor.",
    synthesis_failed: "IndexTTS2 raised an error during inference. Check the host log for the [synth ...] checkpoints to see which step failed.",
    cancelled: "Run was cancelled. Click Generate to retry."
  }, re = "Check the run detail page for the per-segment error log.", ue = j?.toLowerCase().includes("unmapped") ?? !1, ve = t.diagnostics ?? [], _e = s?.length ?? 0, st = C ? t.canGenerate ? null : "Nothing to generate yet" : "Start runtime to generate", Ce = o === "starting" ? "Starting…" : o === "running" ? i ? `Generating ${_e} segment${_e === 1 ? "" : "s"}…` : "Generating…" : st ?? "Generate", Ze = !t.canGenerate || U || !C, $e = o === "starting" || o === "running", Pe = $e ? "running" : Ze ? "blocked" : "idle", Ot = !Cw(Tw) || $e;
  return /* @__PURE__ */ c.jsxs("div", { className: vL, children: [
    /* @__PURE__ */ c.jsxs("div", { className: yL, children: [
      /* @__PURE__ */ c.jsxs("div", { className: xL, "aria-live": "polite", children: [
        /* @__PURE__ */ c.jsxs("span", { className: SL, children: [
          /* @__PURE__ */ c.jsx("span", { className: bL, "aria-hidden": "true", children: "01" }),
          "Pre-flight",
          ae && /* @__PURE__ */ c.jsxs("span", { className: ML, children: [
            /* @__PURE__ */ c.jsx("span", { className: AL, "aria-hidden": "true" }),
            fe > 0 ? `${fe} generating` : `${k} done`
          ] })
        ] }),
        ve.length > 0 ? /* @__PURE__ */ c.jsx("ul", { className: wL, "aria-label": "Pre-flight checks", children: ve.map((je) => /* @__PURE__ */ c.jsxs("li", { className: jL, children: [
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: EL,
              "data-status": je.status,
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ c.jsx("span", { className: NL, children: je.label }),
          je.detail && /* @__PURE__ */ c.jsx("span", { className: Wb, children: je.detail })
        ] }, je.label)) }) : /* @__PURE__ */ c.jsx("span", { className: Wb, children: "Ready when you are." })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: CL, "data-state": Pe, children: [
        Ot ? /* @__PURE__ */ c.jsxs(
          Xe,
          {
            variant: "primary",
            size: "sm",
            onClick: Q,
            disabled: Ze,
            loading: $e,
            title: st ?? void 0,
            children: [
              !$e && /* @__PURE__ */ c.jsx("span", { className: TL, "aria-hidden": "true", children: "▶" }),
              Ce
            ]
          }
        ) : /* @__PURE__ */ c.jsxs("span", { className: _L, "aria-hidden": "true", children: [
          "Generate available in toolbar",
          /* @__PURE__ */ c.jsx("span", { className: RL, children: "↑" })
        ] }),
        U && /* @__PURE__ */ c.jsx(
          Xe,
          {
            variant: "ghost",
            size: "xs",
            onClick: Z,
            "aria-label": i ? "Cancel all running segments" : "Cancel current run",
            children: "Cancel"
          }
        )
      ] })
    ] }),
    j && /* @__PURE__ */ c.jsxs(
      Hn,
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
          ue && /* @__PURE__ */ c.jsx(
            Xe,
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
    q && /* @__PURE__ */ c.jsxs(Hn, { severity: "error", style: { flexDirection: "column", alignItems: "flex-start" }, children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        "Run failed — ",
        q.count,
        " of ",
        q.total,
        " segments failed with ",
        /* @__PURE__ */ c.jsx("code", { children: q.category })
      ] }),
      /* @__PURE__ */ c.jsx("div", { style: { marginTop: 6, fontWeight: 400 }, children: I[q.category] ?? re })
    ] }),
    M?.exportArtifactRef && // audit-allow: download anchor — Button primitive lacks <a> polymorphic
    /* @__PURE__ */ c.jsx(
      "a",
      {
        href: `/api/v1/extensions/nexus.audio.emotiontts/exports/${M.exportArtifactRef}/download`,
        download: !0,
        className: `${I1.secondary} ${B1.md}`,
        style: { textDecoration: "none" },
        children: "Download ZIP"
      }
    ),
    te && M && /* @__PURE__ */ c.jsxs(Hn, { severity: "warning", children: [
      /* @__PURE__ */ c.jsx("span", { style: { flex: 1 }, children: "Partial run — some segments failed or were cancelled." }),
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "secondary",
          disabled: !1,
          onClick: async () => {
            try {
              const je = await L1(t.deploymentId, M.runId);
              m(je.runId), p(/* @__PURE__ */ new Map()), T(null), u("running"), B(), P.current = Cf(
                t.deploymentId,
                je.runId,
                (Ge) => nx(Ge, p, u, T, t.deploymentId, je.runId),
                () => u("error")
              );
            } catch (je) {
              E(uc(je)), u("error");
            }
          },
          children: "Resume run"
        }
      )
    ] }),
    i && A.length > 0 && /* @__PURE__ */ c.jsx(XL, { items: A, counts: $ }),
    !i && ne.length > 0 && /* @__PURE__ */ c.jsxs("table", { className: NR, children: [
      /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
        /* @__PURE__ */ c.jsx("th", { className: vr, children: "#" }),
        /* @__PURE__ */ c.jsx("th", { className: vr, children: "Status" }),
        /* @__PURE__ */ c.jsx("th", { className: vr, children: "Duration" }),
        /* @__PURE__ */ c.jsx("th", { className: vr, children: "Failure" })
      ] }) }),
      /* @__PURE__ */ c.jsx("tbody", { children: ne.map((je) => /* @__PURE__ */ c.jsxs("tr", { className: CR, children: [
        /* @__PURE__ */ c.jsx("td", { className: vr, children: je.globalIndex.toString().padStart(3, "0") }),
        /* @__PURE__ */ c.jsx("td", { className: vr, children: /* @__PURE__ */ c.jsx(Tr, { tone: QL(je.status), children: je.status }) }),
        /* @__PURE__ */ c.jsx("td", { className: vr, children: je.durationMs ? `${je.durationMs} ms` : "—" }),
        /* @__PURE__ */ c.jsx("td", { className: vr, children: je.failureCategory ?? "" })
      ] }, je.globalIndex)) })
    ] })
  ] });
}
function GL(t) {
  return `~${Math.max(1, Math.round(t / 1e3))}s`;
}
function YL(t) {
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
function tx(t) {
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
function KL(t) {
  if (t.generating > 0) return `${t.generating} generating`;
  const a = [`${t.done} done`];
  return t.failed > 0 && a.push(`${t.failed} failed`), t.cancelled > 0 && a.push(`${t.cancelled} cancelled`), a.join(" · ");
}
function XL({ items: t, counts: a }) {
  return /* @__PURE__ */ c.jsxs("div", { className: kL, role: "list", "aria-label": "Per-segment generation progress", children: [
    /* @__PURE__ */ c.jsxs("div", { className: DL, children: [
      /* @__PURE__ */ c.jsx("span", { className: zL, children: "Segments" }),
      /* @__PURE__ */ c.jsxs("span", { className: OL, "data-tone": a.generating > 0 ? "live" : "idle", children: [
        /* @__PURE__ */ c.jsx("span", { className: LL, "aria-hidden": "true" }),
        KL(a)
      ] })
    ] }),
    t.map((s) => /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: $L,
        role: "listitem",
        "data-status": s.status,
        "aria-label": `${s.label} — ${tx(s.status)}`,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: UL, children: s.label }),
          /* @__PURE__ */ c.jsx("span", { className: IL, children: /* @__PURE__ */ c.jsx(Tr, { tone: YL(s.status), pulse: s.status === "generating", children: tx(s.status) }) }),
          /* @__PURE__ */ c.jsxs("span", { className: BL, children: [
            s.status === "generating" && /* @__PURE__ */ c.jsx("span", { className: HL, "aria-hidden": "true" }),
            s.status === "done" && typeof s.durationMs == "number" ? /* @__PURE__ */ c.jsxs("span", { className: VL, children: [
              (s.durationMs / 1e3).toFixed(1),
              "s"
            ] }) : s.status === "queued" && typeof s.etaMs == "number" ? /* @__PURE__ */ c.jsxs("span", { className: ex, children: [
              s.queuePosition && s.queueTotal ? `#${s.queuePosition} · ` : "",
              GL(s.etaMs)
            ] }) : s.status === "generating" ? /* @__PURE__ */ c.jsx("span", { className: ex, children: "working…" }) : null
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: qL, children: s.status === "failed" ? s.failureCategory ?? "error" : "" })
        ]
      },
      s.jobId
    ))
  ] });
}
async function nx(t, a, s, i, o, u) {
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
        const f = await sm(o, u);
        i(f);
      } catch {
      }
      return;
  }
}
function QL(t) {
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
function uc(t) {
  return t instanceof is || t instanceof Error ? t.message : "unknown error";
}
function ZL(t) {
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
const JL = {
  queued: { label: "Queued", color: "var(--outline, #747578)", glow: "rgba(116,117,120,0)", pulse: !1 },
  rendering: { label: "Rendering", color: "var(--primary, #ba9eff)", glow: "rgba(186,158,255,0.6)", pulse: !0 },
  ready: { label: "Ready", color: "var(--acid-green, #22c55e)", glow: "rgba(34,197,94,0.6)", pulse: !1 },
  failed: { label: "Failed", color: "var(--error, #ff6e84)", glow: "rgba(255,110,132,0.5)", pulse: !1 }
}, ax = [
  { color: "#ba9eff", rgb: "186,158,255", onColor: "#2b006e" },
  { color: "#9093ff", rgb: "144,147,255", onColor: "#080079" },
  { color: "#ff8439", rgb: "255,132,57", onColor: "#471a00" },
  { color: "#21c7d9", rgb: "33,199,217", onColor: "#00363c" },
  { color: "#34d399", rgb: "52,211,153", onColor: "#003824" },
  { color: "#e879f9", rgb: "232,121,249", onColor: "#3b0a45" }
], rx = [
  "record_voice_over",
  "graphic_eq",
  "mic_external_on",
  "interpreter_mode",
  "voice_chat",
  "spatial_audio"
];
function WL(t) {
  return t === 0 ? "Lead" : t === 1 ? "Support" : "Voice";
}
function e6(t) {
  const a = t.trim().charAt(0);
  return a ? a.toUpperCase() : "?";
}
function t6(t) {
  const a = t.filter((s) => s.isActive && (s.kind === "speaker" || s.kind === "mixed"));
  return a.length === 0 ? [] : a.map((s, i) => {
    const o = ax[i % ax.length], u = rx[i % rx.length];
    return {
      id: s.voiceAssetId,
      name: s.displayName || `Voice ${i + 1}`,
      role: WL(i),
      icon: u,
      color: o.color,
      rgb: o.rgb,
      onColor: o.onColor,
      initial: e6(s.displayName || "V"),
      lib: s.displayName || s.voiceAssetId
    };
  });
}
function _w(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "preset";
}
function n6(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of t) {
    const o = _w(i.presetName);
    a.has(o) || (a.add(o), s.push({ id: o, label: i.presetName }));
  }
  return s;
}
function a6(t, a) {
  const s = t.find((o) => _w(o.presetName) === a);
  if (!s) return null;
  const i = s.vector;
  return Array.isArray(i) && i.length === 8 ? i : null;
}
function r6(t) {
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
function Uh(t) {
  const a = [];
  for (const s of t) for (const i of s.segs) a.push(i);
  return a;
}
function Ih(t, a) {
  let s = 0;
  for (const i of t)
    for (const o of i.segs) {
      if (o.id === a) return s;
      s += 1;
    }
  return Number.MAX_SAFE_INTEGER;
}
function s6(t, a, s) {
  const i = [];
  let o = 0;
  for (const u of t)
    for (const f of u.segs)
      o >= a && o <= s && i.push(f.id), o += 1;
  return i;
}
function i6(t, a) {
  for (const s of t) for (const i of s.segs) if (i.id === a) return i.text;
  return "";
}
function il(t, a) {
  return [...a].sort((s, i) => Ih(t, s) - Ih(t, i)).map((s) => i6(t, s)).join("").trim();
}
function sx(t, a) {
  return Math.min(...a.segIds.map((s) => Ih(t, s)));
}
function Rw(t, a) {
  return t.find((s) => s.segIds.includes(a));
}
function ix(t, a) {
  return a.every((s) => !Rw(t, s));
}
function Mw(t, a) {
  return [...a].sort((s, i) => sx(t, s) - sx(t, i));
}
function l6(t, a) {
  const s = {};
  return Mw(t, a).forEach((i, o) => {
    s[i.id] = `SEG-${String(o + 1).padStart(3, "0")}`;
  }), s;
}
function o6(t) {
  return Uh(t).reduce(
    (a, s) => a + s.text.trim().split(/\s+/).filter(Boolean).length,
    0
  );
}
function c6(t) {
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
function dc(t, a) {
  return t.find((s) => s.id === a) ?? t[0] ?? hl;
}
function u6(t, a) {
  return t.find((s) => s.id === a)?.label ?? a;
}
var d6 = "_171z55w1", f6 = "_171z55w2", h6 = "_171z55w3", lx = "_171z55w4", m6 = "_171z55w5", p6 = "_171z55w6", g6 = "_171z55w7", v6 = "_171z55w8", y6 = "_171z55w9", b6 = "_171z55wa", x6 = "_171z55wb", S6 = "_171z55wc", w6 = "_171z55wd", j6 = "_171z55we", E6 = "_171z55wh", N6 = "_171z55wi", ox = "_171z55wj", cx = "_171z55wk _171z55wj", C6 = "_171z55wl", T6 = "_171z55wm", _6 = "_171z55wn", R6 = "_171z55wo", ux = "_171z55wp", dx = "_171z55wq", M6 = "_171z55wr", A6 = "_171z55ws", k6 = "_171z55wt", D6 = "_171z55wu", z6 = "_171z55wv", O6 = "_171z55ww", L6 = "_171z55wx", $6 = "_171z55wy", U6 = "_171z55wz", I6 = "_171z55w10", B6 = "_171z55w11", V6 = "_171z55w12", q6 = "_171z55w13", H6 = "_171z55w14", fx = "_171z55w15", F6 = "_171z55w16", P6 = "_171z55w17", G6 = "_171z55w18", Y6 = "_171z55w19", K6 = "_171z55w1a", X6 = "_171z55w1b", Q6 = "_171z55w1c", Z6 = "_171z55w1d", J6 = "_171z55w1e", W6 = "_171z55w1f", e8 = "_171z55w1g", t8 = "_171z55w1h", n8 = "_171z55w1i", a8 = "_171z55w1j", r8 = "_171z55w1k", s8 = "_171z55w1l";
function i8(t, a) {
  return !t || !a ? null : `${sa}/deployments/${t}/artifacts/${a}/download`;
}
function l8({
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
  const p = g.useMemo(() => t6(t), [t]), b = g.useMemo(() => n6(a), [a]), v = s, w = g.useMemo(() => r6(v), [v]), S = p[0]?.id ?? "", j = b[0]?.id ?? "", [E, M] = g.useState("voice"), [T, O] = g.useState(""), R = g.useMemo(
    () => m8(o, p),
    [o, p]
  ), [C, P] = g.useState([]), [K, J] = g.useState([]), [D, B] = g.useState(null), [z, G] = g.useState(null), [ee, Q] = g.useState(S), [Z, ne] = g.useState(j), [A, $] = g.useState(null), [U, te] = g.useState(null), [fe, k] = g.useState(null), [ae, F] = g.useState(null), [q, I] = g.useState(!1), re = g.useRef(null), ue = g.useRef(null), ve = g.useRef(/* @__PURE__ */ new Map()), _e = g.useRef(null), st = g.useRef(1e3), Ce = g.useCallback(() => (st.current += 1, `job-${st.current}`), []), Ze = g.useMemo(() => {
    const W = /* @__PURE__ */ new Map();
    return Uh(w).forEach((ge, Ue) => W.set(ge.id, Ue)), W;
  }, [w]), $e = g.useCallback((W) => Ze.get(W) ?? Number.MAX_SAFE_INTEGER, [Ze]);
  g.useEffect(() => {
    const W = new Set(Uh(w).map((ge) => ge.id));
    P((ge) => {
      const Ue = ge.filter((Me) => Me.segIds.every((oe) => W.has(oe)));
      return Ue.length === ge.length ? ge : Ue;
    });
  }, [w]), g.useEffect(() => _O(() => P([])), []), g.useEffect(() => {
    if (p.length !== 0 && (Q((W) => p.some((ge) => ge.id === W) ? W : p[0].id), p.length === 1)) {
      const W = p[0].id;
      P((ge) => {
        let Ue = !1;
        const Me = ge.map((oe) => p.some((Ne) => Ne.id === oe.voiceId) ? oe : (Ue = !0, { ...oe, voiceId: W }));
        return Ue ? Me : ge;
      });
    }
  }, [p]);
  const Pe = g.useMemo(() => new Set(p.map((W) => W.id)), [p]), sn = g.useCallback(
    (W) => !Pe.has(W.voiceId),
    [Pe]
  ), Ot = g.useCallback((W) => {
    const ge = re.current;
    if (!ge || !W) return { top: 60, left: 0 };
    const Ue = W.getBoundingClientRect(), Me = ge.getBoundingClientRect();
    let oe = Ue.left - Me.left + ge.scrollLeft;
    const Ne = Ue.bottom - Me.top + ge.scrollTop + 10, xe = Math.max(0, ge.clientWidth - 318);
    return oe = Math.max(0, Math.min(oe, xe)), { top: Ne, left: oe };
  }, []), je = g.useCallback(() => {
    J([]), B(null), G(null), $(null);
  }, []), Ge = g.useCallback(
    (W, ge) => {
      const Ue = [...W.segIds].sort((oe, Ne) => $e(oe) - $e(Ne))[0];
      if (!Ue) return;
      const Me = ge ?? ve.current.get(Ue) ?? null;
      G(W.id), J([...W.segIds]), B(Ue), Q(W.voiceId), ne(W.emotion), $(Ot(Me)), k(W.id);
    },
    [$e, Ot]
  ), it = g.useCallback(
    (W, ge, Ue) => {
      const Me = Rw(C, W);
      if (Me) {
        Ge(Me, ge);
        return;
      }
      const oe = Ot(ge);
      if (Ue && D != null && z == null) {
        const Ne = $e(D), xe = $e(W), _ = s6(w, Math.min(Ne, xe), Math.max(Ne, xe));
        if (ix(C, _)) {
          J(_), G(null), $(oe);
          return;
        }
      }
      J([W]), B(W), G(null), $(oe);
    },
    [C, w, D, z, Ot, Ge, $e]
  ), Ct = g.useCallback(() => {
    if (z) {
      P(
        (Ue) => Ue.map(
          (Me) => Me.id === z ? { ...Me, voiceId: ee, emotion: Z, status: "queued" } : Me
        )
      ), k(z), J([]), B(null), G(null), $(null);
      return;
    }
    if (K.length === 0 || il(w, K).trim() === "" || !ix(C, K)) return;
    const W = Ce(), ge = { id: W, segIds: [...K], voiceId: ee, emotion: Z, status: "queued" };
    P((Ue) => [...Ue, ge]), k(W), J([]), B(null), $(null);
  }, [z, K, C, w, ee, Z, Ce]), Mt = g.useCallback((W) => {
    P((ge) => ge.filter((Ue) => Ue.id !== W)), k((ge) => ge === W ? null : ge), F((ge) => ge === W ? null : ge), J([]), B(null), G(null), $(null);
  }, []), Ye = g.useCallback((W) => {
    F((ge) => ge === W ? null : W);
  }, []), St = g.useCallback((W) => {
    ue.current?.scrollBy({ left: W * 280, behavior: "smooth" });
  }, []), ht = g.useCallback(
    (W) => {
      if (b.length === 0) return;
      const ge = b.findIndex((Me) => Me.id === Z), Ue = b[(ge + W + b.length) % b.length];
      ne(Ue.id), _e.current?.querySelector(`[data-emotion="${Ue.id}"]`)?.focus();
    },
    [b, Z]
  ), Ee = A ? z ?? K[0] ?? "new" : null;
  g.useEffect(() => {
    if (Ee == null) return;
    const W = requestAnimationFrame(() => {
      _e.current?.querySelector(`[data-voice="${ee}"]`)?.focus();
    });
    return () => cancelAnimationFrame(W);
  }, [Ee]);
  const De = g.useCallback(
    (W) => {
      W.key === "Escape" && (W.preventDefault(), je());
    },
    [je]
  ), He = g.useMemo(() => {
    const W = /* @__PURE__ */ new Map();
    for (const ge of C) for (const Ue of ge.segIds) W.set(Ue, ge);
    return W;
  }, [C]), Je = g.useMemo(() => Mw(w, C), [w, C]), dt = g.useMemo(() => l6(w, C), [w, C]), yt = g.useMemo(
    () => Je.filter((W) => p.some((ge) => ge.id === W.voiceId)).filter((W) => il(w, W.segIds).trim() !== "").map((W) => {
      const ge = a6(a, W.emotion);
      return {
        jobId: W.id,
        label: dt[W.id] ?? W.id,
        segment: {
          text: il(w, W.segIds),
          voice_asset_id: W.voiceId,
          speaker_label: (dc(p, W.voiceId) ?? hl).name,
          emotion: ge ? { mode: "emotion_vector", vector: ge } : null
        }
      };
    }),
    [Je, w, p, a, dt]
  ), ln = g.useMemo(
    () => yt.map((W) => W.segment),
    [yt]
  ), jn = g.useRef(null);
  g.useEffect(() => {
    const W = JSON.stringify(ln);
    W !== jn.current && (jn.current = W, u?.(ln));
  }, [ln, u]);
  const gn = g.useRef(null);
  g.useEffect(() => {
    const W = JSON.stringify(yt);
    W !== gn.current && (gn.current = W, f?.(yt));
  }, [yt, f]);
  const Ht = g.useMemo(() => {
    const W = /* @__PURE__ */ new Map();
    for (const ge of C) {
      const Ue = [...ge.segIds].sort((Me, oe) => $e(Me) - $e(oe))[0];
      Ue && W.set(ge.id, Ue);
    }
    return W;
  }, [C, $e]), At = g.useMemo(() => {
    const W = /* @__PURE__ */ new Set();
    for (const ge of C) for (const Ue of ge.segIds) W.add(Ue);
    return W.size;
  }, [C]), Ut = g.useMemo(() => o6(w), [w]), ia = c6(C), Dn = dc(p, ee) ?? hl, [un, vn] = g.useState(null), It = T.trim().toLowerCase(), an = g.useMemo(
    () => p.filter(
      (W) => !It || W.name.toLowerCase().includes(It) || W.role.toLowerCase().includes(It)
    ),
    [p, It]
  ), Ft = g.useMemo(
    () => R.filter(
      (W) => !It || W.name.toLowerCase().includes(It) || (W.voice?.name.toLowerCase().includes(It) ?? !1)
    ),
    [R, It]
  ), Ve = E === "character" ? `${Ft.length} character${Ft.length === 1 ? "" : "s"}` : `${an.length} voice${an.length === 1 ? "" : "s"}`, ct = (W) => W.stopPropagation();
  return /* @__PURE__ */ c.jsxs("div", { className: h6, children: [
    /* @__PURE__ */ c.jsxs("div", { style: c8, children: [
      /* @__PURE__ */ c.jsxs("span", { className: m6, children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          /* @__PURE__ */ c.jsx("strong", { children: At }),
          " cast"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { children: [
          /* @__PURE__ */ c.jsx("strong", { children: Ut }),
          " words"
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: g6,
          "aria-pressed": q,
          onClick: () => I((W) => !W),
          children: [
            /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 16 }, "aria-hidden": "true", children: q ? "check" : "edit" }),
            q ? "Done" : "Edit text"
          ]
        }
      )
    ] }),
    q ? /* @__PURE__ */ c.jsx(
      "textarea",
      {
        value: s,
        onChange: (W) => i(W.target.value),
        placeholder: "Paste or write your script, then switch back to cast each phrase.",
        "aria-label": "Storyboard script text",
        style: d8
      }
    ) : /* @__PURE__ */ c.jsxs(
      "div",
      {
        ref: re,
        className: p6,
        role: "group",
        "aria-label": "Story script — select a phrase to cast a voice",
        onMouseDown: (W) => {
          W.shiftKey && W.preventDefault();
        },
        onClick: () => {
          A && je();
        },
        children: [
          w.map((W) => /* @__PURE__ */ c.jsx("p", { className: v6, children: W.segs.map((ge, Ue) => {
            const Me = He.get(ge.id), oe = K.includes(ge.id), Ne = !!Me && (U === Me.id || fe === Me.id), xe = !!Me && Ht.get(Me.id) === ge.id, _ = Me ? dc(p, Me.voiceId) : null, V = Wf(ge.id, He, K), Y = Wf(W.segs[Ue - 1]?.id, He, K), pe = Wf(W.segs[Ue + 1]?.id, He, K), ye = V != null && Y !== V, Re = V != null && pe !== V;
            return /* @__PURE__ */ c.jsxs("span", { children: [
              xe && _ && /* @__PURE__ */ c.jsx("span", { className: b6, style: h8(_), "aria-hidden": "true", children: _.initial }),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  ref: (be) => {
                    be && ve.current.set(ge.id, be);
                  },
                  role: "button",
                  tabIndex: 0,
                  "aria-pressed": oe || !!Me,
                  "aria-label": Me ? `${_?.name ?? "voice"} · ${ge.text.trim()}` : ge.text.trim(),
                  className: y6,
                  style: f8(oe, _, Ne, ge.kind, ye, Re),
                  onClick: (be) => {
                    be.stopPropagation(), it(ge.id, be.currentTarget, be.shiftKey);
                  },
                  onKeyDown: (be) => {
                    (be.key === "Enter" || be.key === " ") && (be.preventDefault(), it(ge.id, be.currentTarget, be.shiftKey));
                  },
                  onMouseEnter: Me ? () => te(Me.id) : void 0,
                  onMouseLeave: Me ? () => te(null) : void 0,
                  children: ge.text
                }
              )
            ] }, ge.id);
          }) }, W.id)),
          A && /* @__PURE__ */ c.jsxs(
            "div",
            {
              ref: _e,
              className: x6,
              role: "dialog",
              "aria-label": z ? "Edit casting" : "Cast voice",
              style: { top: A.top, left: A.left },
              onClick: ct,
              onMouseDown: ct,
              onKeyDown: De,
              children: [
                /* @__PURE__ */ c.jsxs("div", { className: S6, children: [
                  /* @__PURE__ */ c.jsx("span", { className: w6, children: z ? "Edit casting" : "Cast voice" }),
                  /* @__PURE__ */ c.jsx(
                    "button",
                    {
                      type: "button",
                      className: j6,
                      style: { width: 24, height: 24 },
                      "aria-label": "Cancel",
                      onClick: je,
                      children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 17 }, "aria-hidden": "true", children: "close" })
                    }
                  )
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: E6, children: [
                  /* @__PURE__ */ c.jsxs("div", { className: N6, role: "radiogroup", "aria-label": "Cast source", children: [
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": E === "voice",
                        className: E === "voice" ? cx : ox,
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
                        "aria-checked": E === "character",
                        className: E === "character" ? cx : ox,
                        onClick: () => {
                          M("character"), O("");
                        },
                        children: "Characters"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ c.jsx("span", { className: C6, children: Ve })
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: T6, children: [
                  /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: p8, children: "search" }),
                  /* @__PURE__ */ c.jsx(
                    "input",
                    {
                      className: _6,
                      value: T,
                      onChange: (W) => O(W.target.value),
                      placeholder: E === "character" ? "Search characters…" : "Search voices…",
                      "aria-label": E === "character" ? "Search characters" : "Search voices"
                    }
                  )
                ] }),
                /* @__PURE__ */ c.jsxs("div", { className: R6, role: "radiogroup", "aria-label": E === "character" ? "Character" : "Voice", children: [
                  E === "voice" && an.map((W) => {
                    const ge = un == null && ee === W.id;
                    return /* @__PURE__ */ c.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": ge,
                        className: ux,
                        style: mx(W, ge),
                        onClick: () => {
                          Q(W.id), vn(null);
                        },
                        children: [
                          /* @__PURE__ */ c.jsx("span", { style: px(W), children: W.initial }),
                          /* @__PURE__ */ c.jsxs("span", { className: dx, children: [
                            /* @__PURE__ */ c.jsx("span", { style: gx(ge), children: W.name }),
                            /* @__PURE__ */ c.jsx("span", { style: g8, children: W.role })
                          ] }),
                          ge && /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 18, color: W.color, flexShrink: 0 }, children: "check" })
                        ]
                      },
                      W.id
                    );
                  }),
                  E === "character" && Ft.map((W) => {
                    const ge = W.voice ?? hl, Ue = un === W.id;
                    return /* @__PURE__ */ c.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": Ue,
                        className: ux,
                        style: mx(ge, Ue),
                        onClick: () => {
                          Q(W.voiceId), vn(W.id);
                        },
                        children: [
                          /* @__PURE__ */ c.jsx("span", { style: px(ge), children: ge.initial }),
                          /* @__PURE__ */ c.jsxs("span", { className: dx, children: [
                            /* @__PURE__ */ c.jsx("span", { style: gx(Ue), children: W.name }),
                            /* @__PURE__ */ c.jsx("span", { style: v8, children: ge.name })
                          ] }),
                          Ue && /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 18, color: ge.color, flexShrink: 0 }, children: "check" })
                        ]
                      },
                      W.id
                    );
                  }),
                  (E === "voice" && an.length === 0 || E === "character" && Ft.length === 0) && /* @__PURE__ */ c.jsx("div", { className: M6, children: E === "character" ? R.length === 0 ? "No characters mapped yet." : `No matches for “${T}”` : p.length === 0 ? "No voices yet — add voice assets." : `No matches for “${T}”` })
                ] }),
                /* @__PURE__ */ c.jsx("div", { className: A6 }),
                /* @__PURE__ */ c.jsxs("div", { className: k6, children: [
                  /* @__PURE__ */ c.jsx("span", { className: lx, style: { fontSize: 9.5, marginBottom: 0 }, children: "Emotion" }),
                  /* @__PURE__ */ c.jsx(
                    "div",
                    {
                      className: D6,
                      role: "radiogroup",
                      "aria-label": "Emotion",
                      onKeyDown: (W) => {
                        W.key === "ArrowRight" || W.key === "ArrowDown" ? (W.preventDefault(), ht(1)) : (W.key === "ArrowLeft" || W.key === "ArrowUp") && (W.preventDefault(), ht(-1));
                      },
                      children: b.map((W) => {
                        const ge = Z === W.id;
                        return /* @__PURE__ */ c.jsx(
                          "button",
                          {
                            type: "button",
                            role: "radio",
                            "aria-checked": ge,
                            "data-emotion": W.id,
                            tabIndex: ge ? 0 : -1,
                            className: z6,
                            style: y8(Dn, ge),
                            onClick: () => ne(W.id),
                            children: W.label
                          },
                          W.id
                        );
                      })
                    }
                  )
                ] }),
                /* @__PURE__ */ c.jsx("div", { className: O6, children: /* @__PURE__ */ c.jsx("span", { className: L6, children: il(w, K) }) }),
                /* @__PURE__ */ c.jsxs("div", { className: $6, children: [
                  z && /* @__PURE__ */ c.jsx(
                    "button",
                    {
                      type: "button",
                      className: U6,
                      "aria-label": "Remove casting",
                      onClick: () => z && Mt(z),
                      children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 16 }, "aria-hidden": "true", children: "delete" })
                    }
                  ),
                  /* @__PURE__ */ c.jsxs(
                    "button",
                    {
                      type: "button",
                      style: b8(Dn),
                      onClick: Ct,
                      children: [
                        /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 17 }, "aria-hidden": "true", children: "check" }),
                        z ? "Update" : "Cast"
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
    /* @__PURE__ */ c.jsxs("div", { className: I6, children: [
      /* @__PURE__ */ c.jsxs("div", { className: B6, children: [
        /* @__PURE__ */ c.jsxs("div", { className: V6, children: [
          /* @__PURE__ */ c.jsx("span", { className: lx, style: { marginBottom: 0 }, children: "Assigned segments" }),
          /* @__PURE__ */ c.jsx("span", { className: q6, children: C.length }),
          ia && /* @__PURE__ */ c.jsx("span", { className: H6, children: ia })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", className: fx, "aria-label": "Scroll segments left", onClick: () => St(-1), disabled: C.length === 0, children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 18 }, "aria-hidden": "true", children: "chevron_left" }) }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: fx, "aria-label": "Scroll segments right", onClick: () => St(1), disabled: C.length === 0, children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 18 }, "aria-hidden": "true", children: "chevron_right" }) })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { ref: ue, className: F6, children: [
        Je.map((W) => {
          const ge = dc(p, W.voiceId) ?? hl, Ue = sn(W), Me = m?.get(W.id), oe = Me ? ZL(Me) : W.status, Ne = fe === W.id || U === W.id, xe = ae === W.id, _ = oe === "ready" ? i8(y, Me?.utteranceId) : null;
          return /* @__PURE__ */ c.jsx(
            o8,
            {
              job: W,
              voice: ge,
              voiceMissing: Ue,
              visualStatus: oe,
              active: Ne,
              playing: xe,
              label: dt[W.id] ?? W.id,
              emotionText: u6(b, W.emotion),
              text: il(w, W.segIds),
              previewUrl: _,
              onOpen: Ge,
              onRemove: Mt,
              onTogglePlay: Ye,
              onHover: te,
              onFocusJob: k,
              onPlaybackEnded: F
            },
            W.id
          );
        }),
        C.length === 0 && /* @__PURE__ */ c.jsxs("div", { className: a8, children: [
          /* @__PURE__ */ c.jsx("span", { className: r8, children: "0" }),
          /* @__PURE__ */ c.jsx("span", { className: s8, children: "No segments cast yet. Select a phrase above to begin." })
        ] })
      ] })
    ] })
  ] });
}
const o8 = g.memo(function({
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
  onRemove: w,
  onTogglePlay: S,
  onHover: j,
  onFocusJob: E,
  onPlaybackEnded: M
}) {
  const T = JL[o], O = b != null;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      role: "button",
      tabIndex: 0,
      "aria-label": `${s.name} ${m} — ${y} — ${i ? "voice removed — recast" : T.label}`,
      className: P6,
      "data-broken": i ? "true" : "false",
      style: i ? S8(u) : x8(s, u),
      onClick: () => v(a),
      onKeyDown: (R) => {
        (R.key === "Enter" || R.key === " ") && (R.preventDefault(), v(a));
      },
      onMouseEnter: () => j(a.id),
      onMouseLeave: () => j(null),
      onFocus: () => E(a.id),
      children: [
        /* @__PURE__ */ c.jsxs("div", { className: G6, children: [
          /* @__PURE__ */ c.jsxs("div", { className: Y6, children: [
            /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 17, color: s.color }, children: s.icon }),
            /* @__PURE__ */ c.jsx("span", { className: K6, children: s.name })
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: X6, children: m })
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: Q6, children: p }),
        /* @__PURE__ */ c.jsxs("div", { className: Z6, children: [
          /* @__PURE__ */ c.jsx("span", { style: j8(s), children: y }),
          /* @__PURE__ */ c.jsxs("span", { className: J6, children: [
            /* @__PURE__ */ c.jsx("span", { style: E8(T) }),
            /* @__PURE__ */ c.jsx("span", { style: N8(T, o), children: T.label })
          ] })
        ] }),
        i && /* @__PURE__ */ c.jsxs("span", { style: w8, role: "status", children: [
          /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", style: { fontSize: 14 }, "aria-hidden": "true", children: "error" }),
          "voice removed — recast"
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: W6, children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "button",
              className: e8,
              "aria-label": f ? "Pause preview" : "Preview audio",
              disabled: !O && !f,
              onClick: (R) => {
                R.stopPropagation(), (O || f) && S(a.id);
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
              className: t8,
              "aria-label": `Remove ${m}`,
              onClick: (R) => {
                R.stopPropagation(), w(a.id);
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
              style: u8,
              onEnded: () => M((R) => R === a.id ? null : R),
              children: /* @__PURE__ */ c.jsx("track", { kind: "captions" })
            }
          ),
          /* @__PURE__ */ c.jsx("div", { className: n8, children: /* @__PURE__ */ c.jsx("div", { style: C8(s) }) })
        ] })
      ]
    }
  );
}), c8 = { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }, u8 = { width: "100%", height: 32, marginTop: 8, display: "block" }, d8 = {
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
function Wf(t, a, s) {
  if (t == null) return null;
  const i = a.get(t);
  return i ? `job:${i.id}` : s.includes(t) ? "sel" : null;
}
function hx(t, a) {
  return {
    borderTopLeftRadius: t ? 4 : 0,
    borderBottomLeftRadius: t ? 4 : 0,
    borderTopRightRadius: a ? 4 : 0,
    borderBottomRightRadius: a ? 4 : 0
  };
}
function f8(t, a, s, i, o, u) {
  const f = { padding: "2px 0", cursor: "pointer", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }, m = "186,158,255";
  return t ? { ...f, ...hx(o, u), background: `rgba(${m},0.16)`, boxShadow: `inset 0 -2px 0 rgba(${m},0.7)`, color: "var(--on-surface)" } : a ? { ...f, ...hx(o, u), background: `rgba(${a.rgb},${s ? 0.2 : 0.11})`, boxShadow: `inset 0 -2px 0 ${a.color}`, color: "var(--on-surface)" } : { ...f, color: i === "dialogue" ? "var(--on-surface)" : "var(--on-surface-variant)" };
}
function h8(t) {
  return { color: t.color, background: `rgba(${t.rgb},0.18)`, boxShadow: `inset 0 0 0 1px rgba(${t.rgb},0.45)` };
}
function m8(t, a) {
  return t ? [...t.values()].filter((s) => s.isActive).map((s) => ({
    id: s.mappingId,
    name: s.characterName,
    voiceId: s.speakerVoiceAssetId,
    voice: a.find((i) => i.id === s.speakerVoiceAssetId) ?? null
  })) : [];
}
function mx(t, a) {
  return a ? {
    border: `1px solid rgba(${t.rgb},0.5)`,
    background: `rgba(${t.rgb},0.12)`
  } : {};
}
function px(t) {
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
function gx(t) {
  return {
    fontSize: 12,
    fontWeight: 600,
    color: t ? "var(--on-surface, #e3e3e3)" : "var(--on-surface-variant, #c4c7c5)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  };
}
const p8 = { position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 15, color: "var(--on-surface-muted)", pointerEvents: "none" }, g8 = { fontFamily: "var(--font-mono)", fontSize: 8.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--on-surface-muted)" }, v8 = { fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.02em", color: "var(--on-surface-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };
function y8(t, a) {
  return {
    border: `1px solid ${a ? `rgba(${t.rgb},0.45)` : "rgba(120,124,128,0.35)"}`,
    background: a ? `rgba(${t.rgb},0.14)` : "var(--surface-raised, rgba(255,255,255,0.05))",
    color: a ? t.color : "var(--on-surface-variant, #c4c7c5)"
  };
}
function b8(t) {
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
function x8(t, a) {
  return {
    background: a ? "var(--surface-high, #1d2023)" : "var(--surface-low, #111416)",
    transform: a ? "translateY(-2px)" : "none",
    boxShadow: a ? `inset 3px 0 0 ${t.color}, 0 0 0 1px rgba(${t.rgb},0.4), 0 12px 28px rgba(0,0,0,0.5)` : `inset 3px 0 0 ${t.color}`
  };
}
function S8(t) {
  const a = "var(--error, #ff6e84)";
  return {
    background: t ? "var(--surface-high, #1d2023)" : "var(--surface-low, #111416)",
    transform: t ? "translateY(-2px)" : "none",
    boxShadow: t ? `inset 3px 0 0 ${a}, 0 0 0 1px rgba(255,110,132,0.45), 0 12px 28px rgba(0,0,0,0.5)` : `inset 3px 0 0 ${a}, 0 0 0 1px rgba(255,110,132,0.32)`
  };
}
const w8 = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginTop: 6,
  fontFamily: "var(--font-ui)",
  fontSize: 10.5,
  fontWeight: 500,
  color: "var(--error, #ff6e84)"
};
function j8(t) {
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
function E8(t) {
  return {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: t.color,
    boxShadow: `0 0 8px ${t.glow}`,
    animation: t.pulse ? `${f6} 1.5s ease-in-out infinite` : "none",
    flexShrink: 0
  };
}
function N8(t, a) {
  return { fontFamily: "var(--font-ui)", fontSize: 10.5, fontWeight: 500, color: a === "queued" ? "var(--on-surface-variant)" : t.color };
}
function C8(t) {
  return { position: "absolute", top: 0, bottom: 0, width: "30%", background: `linear-gradient(90deg, transparent, ${t.color}, transparent)`, animation: `${d6} 1.1s linear infinite` };
}
var T8 = "xq3iim0", _8 = "xq3iim1", R8 = "xq3iim2", M8 = "xq3iim3", A8 = "xq3iim4", k8 = "xq3iim5", D8 = "xq3iim6", z8 = "xq3iim7", O8 = "xq3iim8", L8 = "xq3iim9", $8 = "xq3iima", U8 = "xq3iimb", I8 = "xq3iimc", B8 = "xq3iimd", V8 = "xq3iime", q8 = "xq3iimf", H8 = "xq3iimg", F8 = "xq3iimh", P8 = "xq3iimi", G8 = "xq3iimj", Y8 = "xq3iimk", vx = "xq3iiml";
function K8({
  deploymentId: t,
  initialVoiceAssetId: a,
  onChange: s
}) {
  const [i, o] = g.useState([]), [u, f] = g.useState(a), [m, y] = g.useState(!0), [p, b] = g.useState(!1), [v, w] = g.useState(null), [S, j] = g.useState(!1), E = g.useRef(null), M = g.useRef(null);
  g.useEffect(() => {
    let C = !1;
    return y(!0), ti(t).then(({ voiceAssets: P }) => {
      C || o(P);
    }).catch((P) => {
      C || w(P instanceof Error ? P.message : "Failed to load voices");
    }).finally(() => {
      C || y(!1);
    }), () => {
      C = !0;
    };
  }, [t]), g.useEffect(() => {
    if (!S) return;
    const C = (K) => {
      E.current && (K.target instanceof Node && E.current.contains(K.target) || j(!1));
    }, P = (K) => {
      K.key === "Escape" && (j(!1), M.current?.focus());
    };
    return document.addEventListener("mousedown", C), document.addEventListener("keydown", P), () => {
      document.removeEventListener("mousedown", C), document.removeEventListener("keydown", P);
    };
  }, [S]);
  const T = g.useCallback(
    async (C) => {
      b(!0), w(null);
      const P = u, K = C === u ? null : C;
      f(K), j(!1);
      try {
        await AT(t, K), s?.(K);
      } catch (J) {
        f(P), w(J instanceof Error ? J.message : "Failed to update default voice");
      } finally {
        b(!1);
      }
    },
    [t, s, u]
  ), O = g.useMemo(
    () => i.find((C) => C.voiceAssetId === u) ?? null,
    [i, u]
  ), R = g.useMemo(() => {
    const C = [], P = [];
    for (const K of i)
      K.kind === "speaker" || K.kind === "mixed" ? C.push(K) : P.push(K);
    return { uploaded: C, other: P };
  }, [i]);
  return m ? /* @__PURE__ */ c.jsx("span", { className: vx, children: "Loading voices…" }) : i.length === 0 ? /* @__PURE__ */ c.jsx("span", { className: vx, children: "No voices yet. Upload a reference in Mappings to enable Quick mode." }) : /* @__PURE__ */ c.jsxs("div", { ref: E, className: T8, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        ref: M,
        type: "button",
        className: `${_8} ${S ? R8 : ""}`,
        "aria-haspopup": "listbox",
        "aria-expanded": S,
        disabled: p,
        onClick: () => j((C) => !C),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: M8, "aria-hidden": "true", children: /* @__PURE__ */ c.jsx("span", { className: "material-symbols-outlined", children: "graphic_eq" }) }),
          /* @__PURE__ */ c.jsxs("span", { className: A8, children: [
            /* @__PURE__ */ c.jsx("span", { className: k8, children: O ? O.displayName : "Pick a voice" }),
            /* @__PURE__ */ c.jsx("span", { className: D8, children: O ? Aw(O) : `${i.length} voice${i.length === 1 ? "" : "s"} in library` })
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: z8, "aria-hidden": "true", children: X8.map((C, P) => /* @__PURE__ */ c.jsx("i", { style: { height: `${C * 100}%` } }, P)) }),
          /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${O8}`, "aria-hidden": "true", children: S ? "expand_less" : "expand_more" })
        ]
      }
    ),
    S && /* @__PURE__ */ c.jsxs(
      "div",
      {
        role: "listbox",
        "aria-label": "Quick mode voice",
        className: L8,
        children: [
          /* @__PURE__ */ c.jsx("div", { className: $8, children: /* @__PURE__ */ c.jsx("span", { className: U8, children: "Select voice" }) }),
          v && /* @__PURE__ */ c.jsx("div", { className: I8, role: "alert", children: v }),
          R.uploaded.length > 0 && /* @__PURE__ */ c.jsx(yx, { label: "Uploaded", children: R.uploaded.map((C) => /* @__PURE__ */ c.jsx(
            bx,
            {
              voice: C,
              selected: u === C.voiceAssetId,
              onSelect: () => void T(C.voiceAssetId)
            },
            C.voiceAssetId
          )) }),
          R.other.length > 0 && /* @__PURE__ */ c.jsx(yx, { label: "Other", children: R.other.map((C) => /* @__PURE__ */ c.jsx(
            bx,
            {
              voice: C,
              selected: u === C.voiceAssetId,
              onSelect: () => void T(C.voiceAssetId)
            },
            C.voiceAssetId
          )) })
        ]
      }
    )
  ] });
}
function yx({ label: t, children: a }) {
  return /* @__PURE__ */ c.jsxs("div", { className: B8, children: [
    /* @__PURE__ */ c.jsx("div", { className: V8, children: t }),
    a
  ] });
}
function bx({ voice: t, selected: a, onSelect: s }) {
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: `${q8} ${a ? H8 : ""}`,
      onClick: s,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: F8, "aria-hidden": "true" }),
        /* @__PURE__ */ c.jsx("span", { className: P8, children: t.displayName }),
        /* @__PURE__ */ c.jsx("span", { className: G8, children: Aw(t) }),
        a && /* @__PURE__ */ c.jsx("span", { className: `material-symbols-outlined ${Y8}`, "aria-hidden": "true", children: "check" })
      ]
    }
  );
}
const X8 = [0.35, 0.7, 0.5, 0.85, 0.45, 0.6, 0.32, 0.78, 0.4, 0.55, 0.7, 0.36];
function Aw(t) {
  const a = [];
  return t.durationMs != null && a.push(Q8(t.durationMs)), t.sampleRate != null && a.push(`${(t.sampleRate / 1e3).toFixed(1)} kHz`), t.kind && t.kind !== "speaker" && a.push(t.kind), a.length > 0 ? a.join(" · ") : "—";
}
function Q8(t) {
  const a = t / 1e3;
  if (a < 60) return `${a.toFixed(1)}s`;
  const s = Math.floor(a / 60), i = Math.round(a - s * 60);
  return `${s}:${i.toString().padStart(2, "0")}`;
}
const xx = [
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
function Z8(t) {
  const a = ii(), s = g.useRef(null), { tokens: i, attributions: o, unresolved: u, predictedFilenames: f, characterColor: m } = g.useMemo(
    () => W8(t.value, t.outputFormat, t.mappings),
    [t.value, t.outputFormat, t.mappings]
  ), y = (b) => {
    const v = s.current;
    v && (v.scrollTop = b.currentTarget.scrollTop, v.scrollLeft = b.currentTarget.scrollLeft);
  }, p = t.quickMode === !0;
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { className: p ? xR : vR, children: [
      !p && /* @__PURE__ */ c.jsx("div", { ref: s, className: yR, "aria-hidden": "true", children: i.map((b, v) => J8(b, v, m)) }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          className: p ? SR : bR,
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
    u.length > 0 && /* @__PURE__ */ c.jsxs(Hn, { severity: "error", children: [
      /* @__PURE__ */ c.jsx("strong", { children: "Unresolved characters:" }),
      " ",
      u.map((b) => /* @__PURE__ */ c.jsxs(
        Xe,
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
      /* @__PURE__ */ c.jsx("span", { className: wr, children: "Parsed lines" }),
      /* @__PURE__ */ c.jsx("ul", { className: N0, children: o.map((b) => /* @__PURE__ */ c.jsxs("li", { children: [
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
      /* @__PURE__ */ c.jsx("span", { className: wr, children: "Predicted filenames" }),
      /* @__PURE__ */ c.jsx("ul", { className: N0, children: f.map((b) => /* @__PURE__ */ c.jsx("li", { children: b }, b)) })
    ] })
  ] });
}
function J8(t, a, s) {
  if (t.kind === "blank")
    return /* @__PURE__ */ c.jsxs("span", { children: [
      t.raw,
      `
`
    ] }, a);
  if (t.kind === "narrator")
    return /* @__PURE__ */ c.jsxs("span", { children: [
      /* @__PURE__ */ c.jsx("span", { className: E0, children: t.raw }),
      `
`
    ] }, a);
  const i = s.get(t.character?.toLowerCase() ?? "") ?? "currentColor", o = t.hasMapping ? j0 : `${j0} ${wR}`;
  return /* @__PURE__ */ c.jsxs("span", { children: [
    /* @__PURE__ */ c.jsxs("span", { className: o, style: { color: i }, children: [
      "[",
      t.character,
      t.override && /* @__PURE__ */ c.jsxs("span", { className: jR, children: [
        "|",
        t.override
      ] }),
      "]"
    ] }),
    /* @__PURE__ */ c.jsxs("span", { className: E0, children: [
      " ",
      t.text ?? ""
    ] }),
    `
`
  ] }, a);
}
function W8(t, a, s) {
  const i = /^\[(?<body>[^\]]*)\](?<rest>.*)$/, o = [], u = [], f = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Map(), y = [], p = /* @__PURE__ */ new Map();
  let b = 0;
  const v = t.split(/\r?\n/);
  let w = 0;
  return v.forEach((S, j) => {
    const E = S.trim();
    if (!E) {
      o.push({ kind: "blank", raw: S });
      return;
    }
    const M = j + 1, T = E.match(i);
    let O = "Narrator", R = E, C, P = !1;
    if (T?.groups) {
      P = !0;
      const B = (T.groups.body ?? "").trim(), z = (T.groups.rest ?? "").trim();
      O = ((B.split("|")[0] ?? "").split(":")[0] ?? "").trim() || "Narrator", C = (B.includes("|") ? B.slice(B.indexOf("|") + 1) : "").trim() || void 0, R = z;
    }
    w += 1;
    const K = O.toLowerCase(), J = (m.get(K) ?? 0) + 1;
    m.set(K, J);
    const D = O === "Narrator" || s.has(K);
    if (D || f.add(O), O !== "Narrator" && !p.has(K) && (p.set(K, xx[b % xx.length] ?? "currentColor"), b += 1), P) {
      const B = { kind: "character", raw: S, character: O, text: R, hasMapping: D };
      C !== void 0 && (B.override = C), o.push(B);
    } else
      o.push({ kind: "narrator", raw: S });
    u.push({ lineNumber: M, character: O, text: R, hasMapping: D }), y.push(
      `${w.toString().padStart(3, "0")}_${e$(O)}_${J.toString().padStart(3, "0")}.${a}`
    );
  }), {
    tokens: o,
    attributions: u,
    unresolved: Array.from(f),
    predictedFilenames: y,
    characterColor: p
  };
}
function e$(t) {
  const a = t.replace(/[^A-Za-z0-9._-]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
  return a.length === 0 ? "Narrator" : a.slice(0, 48);
}
const Sx = [
  "happy",
  "angry",
  "sad",
  "afraid",
  "disgusted",
  "melancholic",
  "surprised",
  "calm"
], kw = 1e-3;
function t$(t) {
  return t.replace(/[\[\]|\r\n]/g, "").trim();
}
function n$() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? `row_${crypto.randomUUID()}` : `row_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function a$(t) {
  return t.replace(/[\r\n]/g, " ").trim();
}
function Dw(t) {
  return Number.isNaN(t) ? 1 : t < 0 ? 0 : t > 1 ? 1 : t;
}
function zw(t) {
  const a = Math.round(t * 1e3) / 1e3;
  return Number.isInteger(a) ? a.toFixed(1) : String(a);
}
function r$(t) {
  const a = [];
  for (let s = 0; s < Sx.length; s += 1) {
    const i = t[s];
    typeof i == "number" && (Math.abs(i) < kw || a.push(`${Sx[s]}=${zw(Dw(i))}`));
  }
  return a.length === 0 ? null : a.join(",");
}
function s$(t, a) {
  const s = t$(t.character) || "Narrator", i = a$(t.text);
  if (!i) return null;
  const o = [];
  if (t.presetId) {
    const m = a.get(t.presetId);
    if (m) {
      const y = r$(m.vector);
      y && o.push(`emotion_vector:${y}`);
    }
  }
  const u = Dw(t.alpha);
  return Math.abs(u - 1) >= kw && o.push(`emotion_alpha:${zw(u)}`), `${o.length > 0 ? `[${s}|${o.join("|")}]` : `[${s}]`} ${i}`;
}
function Ow(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of a) s.set(o.presetId, o);
  const i = [];
  for (const o of t) {
    const u = s$(o, s);
    u && i.push(u);
  }
  return i.join(`
`);
}
function Zr() {
  return {
    id: n$(),
    character: "",
    presetId: null,
    alpha: 1,
    text: ""
  };
}
var i$ = "_1827s3t2", l$ = "_1827s3t3", o$ = "_1827s3t4", c$ = "_1827s3t5", u$ = "_1827s3t6", d$ = "_1827s3t7", f$ = "_1827s3t8", h$ = "_1827s3t9", m$ = "_1827s3ta", p$ = "_1827s3tb", g$ = "_1827s3td _1827s3tc", v$ = "_1827s3te _1827s3tc", y$ = "_1827s3tf", b$ = "_1827s3tg", x$ = "_1827s3th", S$ = "_1827s3ti _1827s3tc", w$ = "_1827s3tj", j$ = "_1827s3tk", E$ = "_1827s3tl", N$ = "_1827s3tm", C$ = "_1827s3tn", T$ = "_1827s3to", _$ = "_1827s3tp", R$ = "_1827s3tq", M$ = "_1827s3tr", A$ = "_1827s3ts", k$ = "_1827s3tt", D$ = "_1827s3tu";
function z$({
  rows: t,
  onRowsChange: a,
  presets: s,
  mappingsByLower: i
}) {
  const o = g.useId(), u = g.useId(), f = g.useId(), m = g.useRef(null), y = g.useRef(/* @__PURE__ */ new Map()), p = g.useRef(/* @__PURE__ */ new Map()), b = g.useRef(/* @__PURE__ */ new Map()), [v, w] = g.useState(null), [S, j] = g.useState(!1), E = g.useRef(null), M = g.useRef(null), [T, O] = g.useState(null), [R, C] = g.useState(null), [P, K] = g.useState("");
  g.useEffect(() => {
    v && (v.kind === "addBtn" ? m.current?.focus() : v.kind === "text" && v.rowId ? y.current.get(v.rowId)?.focus() : v.kind === "remove" && v.rowId ? p.current.get(v.rowId)?.focus() : v.kind === "character" && v.rowId ? b.current.get(v.rowId)?.focus() : v.kind === "unmappedFirstItem" && M.current?.querySelector("button")?.focus(), w(null));
  }, [v]);
  const J = t.filter((I) => I.text.trim().length > 0).length, D = g.useMemo(() => {
    const I = /* @__PURE__ */ new Map();
    for (const re of t) {
      const ue = re.character.trim(), ve = ue.toLowerCase();
      !ve || ve === "narrator" || i.has(ve) || I.has(ve) || I.set(ve, ue);
    }
    return Array.from(I.values()).sort((re, ue) => re.localeCompare(ue));
  }, [t, i]), B = D.length, z = g.useRef(B), [G, ee] = g.useState(0);
  g.useEffect(() => {
    B > z.current && ee((I) => I + 1), z.current = B;
  }, [B]), g.useEffect(() => {
    if (!S) return;
    w({ kind: "unmappedFirstItem" });
    const I = (ue) => {
      if (!M.current || !E.current) return;
      const ve = ue.target;
      M.current.contains(ve) || E.current.contains(ve) || j(!1);
    }, re = (ue) => {
      ue.key === "Escape" && (j(!1), E.current?.focus());
    };
    return document.addEventListener("mousedown", I), document.addEventListener("keydown", re), () => {
      document.removeEventListener("mousedown", I), document.removeEventListener("keydown", re);
    };
  }, [S]);
  const Q = g.useMemo(() => {
    const I = /* @__PURE__ */ new Set();
    return i.forEach((re) => I.add(re.characterName)), Array.from(I).sort((re, ue) => re.localeCompare(ue));
  }, [i]), Z = g.useCallback(
    (I, re) => {
      a(t.map((ue) => ue.id === I ? { ...ue, ...re } : ue));
    },
    [t, a]
  ), ne = g.useRef(t);
  g.useEffect(() => {
    ne.current = t;
  }, [t]);
  const A = g.useCallback(
    (I) => {
      const re = t.findIndex((Ze) => Ze.id === I);
      if (re < 0) return;
      const ue = t[re];
      if (!ue) return;
      const ve = re > 0 ? t[re - 1]?.id ?? null : null, _e = t.filter((Ze) => Ze.id !== I);
      a(_e);
      const st = ue.character.trim() || `Line ${re + 1}`;
      pn(`Removed ${st}`, {
        action: {
          label: "Undo",
          onClick: () => {
            const Ze = ne.current;
            if (Ze.some((Ot) => Ot.id === ue.id)) return;
            const $e = [...Ze], Pe = ve ? Ze.findIndex((Ot) => Ot.id === ve) : -1, sn = Pe >= 0 ? Pe + 1 : 0;
            $e.splice(sn, 0, ue), a($e);
          }
        },
        duration: 5e3
      });
      const Ce = `Removed line ${re + 1}, now ${_e.length} ${_e.length === 1 ? "line" : "lines"}`;
      if (K((Ze) => Ze === Ce ? `${Ce}​` : Ce), _e.length === 0)
        w({ kind: "addBtn" });
      else {
        const Ze = re < _e.length ? re : _e.length - 1, $e = _e[Ze];
        w($e ? { kind: "remove", rowId: $e.id } : { kind: "addBtn" });
      }
    },
    [t, a]
  ), $ = g.useCallback(
    (I) => {
      const re = Zr();
      let ue;
      if (I === null)
        ue = [...t, re];
      else {
        const ve = t.findIndex((_e) => _e.id === I);
        ue = ve < 0 ? [...t, re] : [...t.slice(0, ve + 1), re, ...t.slice(ve + 1)];
      }
      a(ue), w({ kind: "text", rowId: re.id });
    },
    [t, a]
  ), U = g.useCallback(
    (I, re) => {
      const ue = t.findIndex((Pe) => Pe.id === I);
      if (ue < 0) return;
      const ve = ue + re;
      if (ve < 0 || ve >= t.length) return;
      const _e = [...t], st = _e[ue], Ce = _e[ve];
      if (!st || !Ce) return;
      _e[ue] = Ce, _e[ve] = st, a(_e);
      const $e = `Moved ${st.character.trim() || `Line ${ue + 1}`} to position ${ve + 1} of ${_e.length}`;
      K((Pe) => Pe === $e ? `${$e}​` : $e);
    },
    [t, a]
  ), te = g.useCallback(
    (I, re) => {
      I.key === "Enter" && !I.shiftKey ? (I.preventDefault(), $(re)) : I.altKey && I.key === "ArrowUp" ? (I.preventDefault(), U(re, -1)) : I.altKey && I.key === "ArrowDown" && (I.preventDefault(), U(re, 1));
    },
    [$, U]
  ), fe = g.useCallback((I, re) => {
    O(re), I.dataTransfer.effectAllowed = "move", I.dataTransfer.setData("text/plain", re);
  }, []), k = g.useCallback((I, re) => {
    T && (I.preventDefault(), I.dataTransfer.dropEffect = "move", R !== re && C(re));
  }, [T, R]), ae = g.useCallback(
    (I, re) => {
      I.preventDefault();
      const ue = T ?? I.dataTransfer.getData("text/plain");
      if (O(null), C(null), !ue || ue === re) return;
      const ve = t.findIndex((Pe) => Pe.id === ue), _e = t.findIndex((Pe) => Pe.id === re);
      if (ve < 0 || _e < 0) return;
      const st = [...t], [Ce] = st.splice(ve, 1);
      if (!Ce) return;
      st.splice(_e, 0, Ce), a(st);
      const $e = `Moved ${Ce.character.trim() || `Line ${ve + 1}`} to position ${_e + 1} of ${st.length}`;
      K((Pe) => Pe === $e ? `${$e}​` : $e);
    },
    [t, a, T]
  ), F = g.useCallback(() => {
    O(null), C(null);
  }, []), q = g.useCallback(
    (I) => {
      const re = t.find((ue) => ue.character.trim().toLowerCase() === I.toLowerCase());
      re && w({ kind: "character", rowId: re.id }), j(!1);
    },
    [t]
  );
  return /* @__PURE__ */ c.jsxs("section", { className: i$, "aria-labelledby": u, children: [
    /* @__PURE__ */ c.jsxs("header", { className: l$, children: [
      /* @__PURE__ */ c.jsxs("span", { className: o$, id: u, children: [
        "02 / Per-character lines",
        t.length > 1 && /* @__PURE__ */ c.jsx("span", { className: k$, children: "· Alt+↑↓ to reorder" })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: c$, "aria-live": "polite", children: [
        /* @__PURE__ */ c.jsx("span", { className: u$, children: J.toString().padStart(2, "0") }),
        " lines",
        B > 0 && /* @__PURE__ */ c.jsxs("span", { className: j$, children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              ref: E,
              type: "button",
              className: D$,
              "aria-haspopup": "dialog",
              "aria-expanded": S,
              "aria-controls": f,
              title: "Click to see unmapped characters",
              onClick: () => j((I) => !I),
              children: [
                "⚠ ",
                B,
                " unmapped"
              ]
            },
            G
          ),
          S && /* @__PURE__ */ c.jsxs(
            "div",
            {
              ref: M,
              id: f,
              role: "dialog",
              "aria-label": "Unmapped characters",
              className: E$,
              children: [
                /* @__PURE__ */ c.jsx("p", { className: N$, children: "These characters have no voice mapping. Click a name to jump to its row." }),
                /* @__PURE__ */ c.jsx("ul", { className: C$, children: D.map((I) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    className: T$,
                    onClick: () => q(I),
                    children: I
                  }
                ) }, I)) })
              ]
            }
          )
        ] })
      ] })
    ] }),
    t.length === 0 ? /* @__PURE__ */ c.jsx("p", { className: M$, children: "No lines yet — add a character line to start. Each row produces one utterance." }) : /* @__PURE__ */ c.jsx("ul", { className: d$, children: t.map((I, re) => {
      const ue = I.character.trim() || `line ${re + 1}`, ve = i.has(I.character.trim().toLowerCase()), _e = T === I.id, st = R === I.id && T !== I.id;
      return /* @__PURE__ */ c.jsxs(
        "li",
        {
          className: f$,
          "data-mapped": ve || void 0,
          "data-dragging": _e || void 0,
          "data-drag-over": st || void 0,
          onDragOver: (Ce) => k(Ce, I.id),
          onDrop: (Ce) => ae(Ce, I.id),
          onDragEnd: F,
          children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: h$,
                draggable: !0,
                "aria-label": `Drag to reorder ${ue}. Use Alt+ArrowUp / Alt+ArrowDown for keyboard reorder.`,
                title: "Drag to reorder · Alt+↑ / Alt+↓",
                onDragStart: (Ce) => fe(Ce, I.id),
                onKeyDown: (Ce) => {
                  Ce.altKey && Ce.key === "ArrowUp" ? (Ce.preventDefault(), U(I.id, -1)) : Ce.altKey && Ce.key === "ArrowDown" && (Ce.preventDefault(), U(I.id, 1));
                },
                children: "⋮⋮"
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: p$, "aria-hidden": "true", children: (re + 1).toString().padStart(2, "0") }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                ref: (Ce) => {
                  Ce ? b.current.set(I.id, Ce) : b.current.delete(I.id);
                },
                type: "text",
                value: I.character,
                onChange: (Ce) => Z(I.id, { character: Ce.target.value }),
                placeholder: "Character",
                className: g$,
                "aria-label": `Character name for ${ue}`,
                list: Q.length > 0 ? o : void 0,
                autoComplete: "off",
                spellCheck: !1
              }
            ),
            /* @__PURE__ */ c.jsxs(
              "select",
              {
                value: I.presetId ?? "",
                onChange: (Ce) => Z(I.id, { presetId: Ce.target.value === "" ? null : Ce.target.value }),
                className: v$,
                "aria-label": `Emotion preset for ${ue}`,
                children: [
                  /* @__PURE__ */ c.jsx("option", { value: "", children: "No emotion" }),
                  s.map((Ce) => /* @__PURE__ */ c.jsx("option", { value: Ce.presetId, children: Ce.presetName }, Ce.presetId))
                ]
              }
            ),
            /* @__PURE__ */ c.jsxs("span", { className: y$, children: [
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 1,
                  step: 0.05,
                  value: I.alpha,
                  onChange: (Ce) => Z(I.id, { alpha: Number.parseFloat(Ce.target.value) }),
                  className: b$,
                  "aria-label": `Emotion intensity for ${ue}`,
                  "aria-valuetext": `${Math.round(I.alpha * 100)} percent`
                }
              ),
              /* @__PURE__ */ c.jsx(
                "span",
                {
                  className: x$,
                  "aria-hidden": "true",
                  "data-hot": I.alpha >= 0.85 || void 0,
                  children: (Math.round(I.alpha * 100) / 100).toFixed(2)
                }
              )
            ] }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                ref: (Ce) => {
                  Ce ? y.current.set(I.id, Ce) : y.current.delete(I.id);
                },
                type: "text",
                value: I.text,
                onChange: (Ce) => Z(I.id, { text: Ce.target.value }),
                onKeyDown: (Ce) => te(Ce, I.id),
                placeholder: "Line text…",
                className: S$,
                "aria-label": `Line text for ${ue}`
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                ref: (Ce) => {
                  Ce ? p.current.set(I.id, Ce) : p.current.delete(I.id);
                },
                type: "button",
                className: w$,
                "aria-label": `Remove ${ue}`,
                title: "Remove this line",
                onClick: () => A(I.id),
                children: "✕"
              }
            ),
            re < t.length - 1 && /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: m$,
                "aria-label": `Insert line after ${ue}`,
                title: "Insert line below",
                onClick: () => $(I.id),
                tabIndex: -1,
                children: /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "＋" })
              }
            )
          ]
        },
        I.id
      );
    }) }),
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        ref: m,
        type: "button",
        className: _$,
        onClick: () => $(null),
        "aria-label": "Add character line",
        children: [
          /* @__PURE__ */ c.jsx("span", { className: R$, "aria-hidden": "true", children: "＋" }),
          "Add line"
        ]
      }
    ),
    Q.length > 0 && /* @__PURE__ */ c.jsx("datalist", { id: o, children: Q.map((I) => /* @__PURE__ */ c.jsx("option", { value: I }, I)) }),
    /* @__PURE__ */ c.jsx("div", { className: A$, role: "status", "aria-live": "polite", "aria-atomic": "true", children: P })
  ] });
}
var O$ = "fmg0gf0", L$ = "fmg0gf1", wx = { idle: "fmg0gf3 fmg0gf2", active: "fmg0gf4 fmg0gf2" };
const Ks = [
  { id: "quick", label: "Quick", glyph: "01", description: "Single voice · plain prose" },
  { id: "rows", label: "Per-character", glyph: "02", description: "One row per line · multi-voice" },
  { id: "story", label: "Story", glyph: "03", description: "Free-form text with @character and /emotion commands" },
  { id: "storyboard", label: "Storyboard", glyph: "04", description: "Click words to cast voice + emotion in bulk · shift-click to extend a range" }
], $$ = Ks;
function U$({
  value: t,
  onChange: a,
  storyDisabled: s = !1
}) {
  const i = g.useRef([]), o = g.useCallback(
    (f, m) => {
      const y = Ks.length;
      let p = f;
      for (let v = 1; v <= y; v += 1) {
        const w = (f + m * v + y) % y, S = Ks[w];
        if (!S) continue;
        if (!(S.id === "story" && s)) {
          p = w;
          break;
        }
      }
      const b = Ks[p];
      b && (a(b.id), i.current[p]?.focus());
    },
    [a, s]
  ), u = g.useCallback(
    (f, m) => {
      f.key === "ArrowRight" || f.key === "ArrowDown" ? (f.preventDefault(), o(m, 1)) : f.key === "ArrowLeft" || f.key === "ArrowUp" ? (f.preventDefault(), o(m, -1)) : f.key === "Home" ? (f.preventDefault(), o(-1, 1)) : f.key === "End" && (f.preventDefault(), o(Ks.length, -1));
    },
    [o]
  );
  return /* @__PURE__ */ c.jsx("div", { className: O$, role: "radiogroup", "aria-label": "Editor mode", children: Ks.map((f, m) => {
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
        className: y ? wx.active : wx.idle,
        onClick: () => {
          p || a(f.id);
        },
        onKeyDown: (v) => u(v, m),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: L$, "aria-hidden": "true", children: f.glyph }),
          /* @__PURE__ */ c.jsx("span", { children: b })
        ]
      },
      f.id
    );
  }) });
}
const I$ = [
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
function B$(t, a) {
  const s = t.ownerDocument;
  if (!s) return { top: 0, left: 0, height: 0 };
  const i = s.createElement("div"), o = s.defaultView?.getComputedStyle(t);
  if (!o) return { top: 0, left: 0, height: 0 };
  const u = i.style, f = o;
  for (const E of I$) {
    const M = f[E];
    typeof M == "string" && (u[E] = M);
  }
  i.style.position = "absolute", i.style.visibility = "hidden", i.style.overflow = "hidden", i.style.top = "0", i.style.left = "-9999px", i.style.whiteSpace = "pre-wrap", i.style.wordWrap = "break-word";
  const m = t.value.slice(0, a), y = s.createTextNode(m.replace(/ /g, " ")), p = s.createElement("span");
  p.textContent = t.value.slice(a, a + 1) || ".", i.appendChild(y), i.appendChild(p), s.body.appendChild(i);
  const b = p.getBoundingClientRect(), v = i.getBoundingClientRect(), w = b.top - v.top - t.scrollTop, S = b.left - v.left - t.scrollLeft, j = b.height || parseFloat(o.lineHeight) || 16;
  return s.body.removeChild(i), { top: w, left: S, height: j };
}
const Lw = {
  character: "@",
  emotion: "/"
}, $w = /* @__PURE__ */ new Set([" ", "	", `
`, "\r"]), V$ = /[\p{L}\p{N}_-]/u, q$ = /[^\p{L}\p{N}_-]+/gu;
function Uw(t) {
  return t ? V$.test(t) : !1;
}
function H$(t) {
  return t.replace(q$, "_").replace(/_+/g, "_").replace(/^[_-]+|[_-]+$/g, "");
}
function F$(t, a) {
  if (a >= t.length) return 0;
  const s = t.charCodeAt(a);
  if (s >= 55296 && s <= 56319 && a + 1 < t.length) {
    const i = t.charCodeAt(a + 1);
    if (i >= 56320 && i <= 57343) return 2;
  }
  return 1;
}
function Hc(t, a) {
  const s = F$(t, a);
  return s === 0 ? "" : t.slice(a, a + s);
}
function Fc(t) {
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
    const f = t[i], m = f === "@" || f === "/", y = i === 0 ? "" : Hc(t, _c(t, i)), p = i === 0 || y !== "" && $w.has(y);
    if (m && p) {
      let b = i + 1, v = "";
      for (; b < o; ) {
        const w = Hc(t, b);
        if (w && Uw(w))
          v += w, b += w.length;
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
function _c(t, a) {
  if (a <= 0) return -1;
  const s = t.charCodeAt(a - 1);
  if (s >= 56320 && s <= 57343 && a >= 2) {
    const i = t.charCodeAt(a - 2);
    if (i >= 55296 && i <= 56319) return a - 2;
  }
  return a - 1;
}
function P$(t, a) {
  if (a <= 0 || a > t.length) return null;
  let s = _c(t, a), i = "";
  for (; s >= 0; ) {
    const o = Hc(t, s);
    if (!o) break;
    if (o === "@" || o === "/") {
      const f = s === 0 ? "" : Hc(t, _c(t, s));
      return s === 0 || f !== "" && $w.has(f) ? {
        kind: o === "@" ? "character" : "emotion",
        start: s,
        query: i
      } : null;
    }
    if (!Uw(o)) return null;
    i = o + i;
    const u = _c(t, s);
    if (u < 0) break;
    s = u;
  }
  return null;
}
var G$ = "_1d2ofoy5", Y$ = "_1d2ofoy6", K$ = "_1d2ofoy8 _1d2ofoy7", X$ = "_1d2ofoy9 _1d2ofoy7", Q$ = "_1d2ofoya", Z$ = "_1d2ofoyb", J$ = "_1d2ofoyc", W$ = "_1d2ofoye", eU = "_1d2ofoyf", tU = "_1d2ofoyg", nU = "_1d2ofoyh", aU = "_1d2ofoyi", rU = "_1d2ofoyj", fc = "_1d2ofoyk", sU = "_1d2ofoyl";
const iU = `Type @character to set the speaker, /emotion to set the emotion preset.

@bob /happy I love mornings!
@alice /melancholic I prefer evenings.`;
function lU({
  value: t,
  onChange: a,
  characters: s,
  presets: i,
  mappingsByLower: o
}) {
  const u = g.useRef(null), f = g.useRef(null), m = g.useId(), y = `${m}-opt`, [p, b] = g.useState(null), v = g.useMemo(() => Fc(t), [t]), w = g.useMemo(() => {
    const z = /* @__PURE__ */ new Map();
    o.forEach((G) => z.set(G.characterName.toLowerCase(), G.characterName));
    for (const G of s) {
      const ee = G.toLowerCase();
      z.has(ee) || z.set(ee, G);
    }
    return Array.from(z.values()).sort((G, ee) => G.localeCompare(ee));
  }, [s, o]), S = g.useMemo(() => {
    if (!p) return [];
    const z = p.query.toLowerCase();
    if (p.kind === "character")
      return w.filter((Q) => Q.toLowerCase().includes(z)).slice(0, 8).map((Q) => {
        const Z = o.get(Q.toLowerCase());
        return { value: Q, hint: Z ? "mapped" : "unmapped" };
      });
    const G = /* @__PURE__ */ new Set(), ee = [];
    for (const Q of i) {
      const Z = Q.presetName.toLowerCase();
      if (Z.includes(z) && !G.has(Z) && (G.add(Z), ee.push({ value: Q.presetName, hint: "vector" }), ee.length >= 8))
        break;
    }
    return ee;
  }, [p, w, o, i]), j = g.useCallback((z, G, ee) => {
    if (G < 0) return null;
    const Q = P$(z, G);
    if (!Q) return null;
    const Z = u.current, ne = Z ? B$(Z, G) : { top: 0, left: 0, height: 0 };
    return {
      triggerStart: Q.start,
      query: Q.query,
      kind: Q.kind,
      selected: ee && ee.kind === Q.kind ? ee.selected : 0,
      caretTop: ne.top,
      caretLeft: ne.left,
      caretHeight: ne.height
    };
  }, []), E = g.useCallback(() => {
    const z = u.current;
    if (!z) {
      b(null);
      return;
    }
    const G = z.selectionStart;
    if (G !== z.selectionEnd) {
      b(null);
      return;
    }
    b((ee) => j(t, G, ee));
  }, [t, j]);
  g.useEffect(() => {
    if (!p) return;
    const z = S.length, G = z === 0 ? 0 : Math.min(p.selected, z - 1);
    p.selected !== G && b({ ...p, selected: G });
  }, [p, S]), g.useLayoutEffect(() => {
    const z = f.current, G = u.current;
    !z || !G || (z.scrollTop = G.scrollTop, z.scrollLeft = G.scrollLeft);
  }), g.useEffect(() => {
    const z = u.current, G = f.current;
    if (!z || !G) return;
    const ee = () => {
      G.scrollTop = z.scrollTop, G.scrollLeft = z.scrollLeft;
    };
    return z.addEventListener("scroll", ee, { passive: !0 }), () => z.removeEventListener("scroll", ee);
  }, []);
  const M = g.useCallback(
    (z) => {
      const G = z.target.value;
      a(G);
      const ee = z.target;
      requestAnimationFrame(() => {
        const Q = ee.selectionStart;
        if (Q !== ee.selectionEnd) {
          b(null);
          return;
        }
        b((Z) => j(G, Q, Z));
      });
    },
    [a, j]
  ), T = g.useCallback(() => {
    E();
  }, [E]), O = g.useCallback(
    (z, G) => {
      if (!p) return;
      const ee = Lw[p.kind], Q = p.triggerStart + 1 + p.query.length, Z = t.slice(0, p.triggerStart), ne = t.slice(Q), A = H$(z);
      if (!A) return;
      const $ = `${ee}${A} `, U = `${Z}${$}${ne}`;
      a(U);
      const te = Z.length + $.length;
      b(null), G.advanceFocus || requestAnimationFrame(() => {
        u.current && (u.current.focus(), u.current.setSelectionRange(te, te));
      });
    },
    [p, t, a]
  ), R = g.useCallback(
    (z) => {
      if (p) {
        if (z.key === "Escape") {
          z.preventDefault(), b(null);
          return;
        }
        if (S.length !== 0) {
          if (z.key === "ArrowDown")
            z.preventDefault(), b((G) => G && { ...G, selected: (G.selected + 1) % S.length });
          else if (z.key === "ArrowUp")
            z.preventDefault(), b(
              (G) => G && { ...G, selected: (G.selected - 1 + S.length) % S.length }
            );
          else if (z.key === "Enter") {
            const G = S[p.selected];
            G && (z.preventDefault(), O(G.value, { advanceFocus: !1 }));
          } else if (z.key === "Tab") {
            const G = S[p.selected];
            G && O(G.value, { advanceFocus: !0 });
          }
        }
      }
    },
    [p, S, O]
  ), C = g.useRef(null), [P, K] = g.useState(null);
  g.useLayoutEffect(() => {
    if (!p) {
      K(null);
      return;
    }
    const z = C.current, G = u.current;
    if (!z || !G) return;
    const ee = z.offsetWidth, Q = G.clientWidth, Z = Math.max(0, Q - ee - 8), ne = Math.max(0, p.caretLeft);
    K(Math.min(ne, Z));
  }, [p]);
  const J = p?.kind === "character" ? "Character" : "Emotion preset", D = p && S.length > 0 ? `${y}-${p.selected}` : void 0, B = !p || S.length > 0 ? null : p.kind === "emotion" ? i.length === 0 ? "No emotion presets yet — create one in Mappings." : `No preset matches "${p.query}". Type a different name or pick from Mappings.` : p.query.length === 0 ? "Type a name — we'll create a new character on the fly." : `No character "${p.query}" yet — keep typing to define a new one.`;
  return /* @__PURE__ */ c.jsxs("div", { className: G$, children: [
    /* @__PURE__ */ c.jsxs("div", { className: Y$, children: [
      /* @__PURE__ */ c.jsx("div", { ref: f, className: K$, "aria-hidden": "true", children: oU(v, p?.triggerStart ?? null) }),
      /* @__PURE__ */ c.jsx(
        "textarea",
        {
          ref: u,
          className: X$,
          value: t,
          onChange: M,
          onSelect: T,
          onKeyDown: R,
          placeholder: iU,
          rows: 10,
          spellCheck: !0,
          "aria-label": "Story script",
          "aria-controls": p && S.length > 0 ? m : void 0,
          "aria-autocomplete": "list",
          "aria-activedescendant": D
        }
      ),
      p && (S.length > 0 || B) && /* @__PURE__ */ c.jsxs(
        "div",
        {
          ref: C,
          className: W$,
          style: {
            top: `${p.caretTop + p.caretHeight + 6}px`,
            left: `${P ?? Math.max(0, p.caretLeft)}px`
          },
          children: [
            /* @__PURE__ */ c.jsx("div", { className: eU, "aria-hidden": "true", children: J }),
            S.length > 0 ? /* @__PURE__ */ c.jsx(
              "ul",
              {
                id: m,
                role: "listbox",
                "aria-label": J,
                className: tU,
                children: S.map((z, G) => {
                  const ee = `${y}-${G}`, Q = G === p.selected;
                  return /* @__PURE__ */ c.jsxs(
                    "li",
                    {
                      id: ee,
                      role: "option",
                      "aria-selected": Q,
                      "data-active": Q || void 0,
                      className: nU,
                      onMouseDown: (Z) => {
                        Z.preventDefault(), O(z.value, { advanceFocus: !1 });
                      },
                      children: [
                        /* @__PURE__ */ c.jsx("span", { children: z.value }),
                        z.hint && /* @__PURE__ */ c.jsx("span", { className: aU, children: z.hint })
                      ]
                    },
                    `${z.value}-${G}`
                  );
                })
              }
            ) : /* @__PURE__ */ c.jsx("div", { id: m, role: "status", className: sU, children: B })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: rU, children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: fc, children: "@" }),
        " character"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: fc, children: "/" }),
        " emotion"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: fc, children: "⏎" }),
        " commits"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx("kbd", { className: fc, children: "⇥" }),
        " commits + advance"
      ] })
    ] })
  ] });
}
function oU(t, a) {
  return t.map((s, i) => {
    if (s.kind === "text")
      return /* @__PURE__ */ c.jsx("span", { className: Q$, children: s.value }, `${s.start}-${i}`);
    const o = s.kind, u = a !== null && s.start === a, f = s.value.replace(/_/g, " ");
    return /* @__PURE__ */ c.jsxs(
      "span",
      {
        className: J$,
        "data-kind": o,
        "data-active": u ? "true" : void 0,
        children: [
          /* @__PURE__ */ c.jsx("span", { className: Z$, children: Lw[o] }),
          f
        ]
      },
      `${s.start}-${i}`
    );
  });
}
var cU = "_5o8xvy0", uU = "_5o8xvy1", dU = "_5o8xvy2", fU = "_5o8xvy3", eh = "_5o8xvy4", hU = "_5o8xvy5", mU = "_3f2ar0", pU = "_3f2ar1", gU = "_3f2ar2", vU = "_3f2ar3", yU = "_3f2ar4", bU = "_3f2ar6", ll = "_3f2ar7", ol = "_3f2ar8", cl = "_3f2ar9", jx = "_3f2ara", Ex = "_3f2arb";
function xU({ label: t, glyph: a = "?", children: s }) {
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
  }, [i, y]), /* @__PURE__ */ c.jsxs("span", { ref: u, className: mU, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        id: f,
        className: pU,
        "aria-expanded": i,
        "aria-controls": m,
        onClick: () => o((p) => !p),
        children: [
          /* @__PURE__ */ c.jsx("span", { className: gU, "aria-hidden": "true", children: a }),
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
        className: vU,
        children: s
      }
    )
  ] });
}
var SU = "_1dxb1dg0", Nx = "_1dxb1dg1", wU = "_1dxb1dg2", jU = "_1dxb1dg3", EU = "_1dxb1dg4";
function NU() {
  return /* @__PURE__ */ c.jsxs(xU, { label: "Syntax", glyph: "?", children: [
    /* @__PURE__ */ c.jsx("h3", { className: yU, children: "Script syntax" }),
    /* @__PURE__ */ c.jsxs("ul", { className: bU, children: [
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
    /* @__PURE__ */ c.jsxs("p", { className: jx, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ex, children: "Quick mode" }),
      ": when enabled no [Char] tags are required — every line uses the deployment's default voice. Toggle it above the editor."
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: jx, children: [
      /* @__PURE__ */ c.jsx("span", { className: Ex, children: "Mappings" }),
      ": assign characters to voices in the Cast section below. Unmapped characters in non-quick mode trigger a pre-flight warning."
    ] })
  ] });
}
function CU() {
  return /* @__PURE__ */ c.jsxs("ul", { className: SU, children: [
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: Nx, children: "[Char]" }),
      " plain line"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: Nx, children: "[Char|emotion_vector:happy=0.7]" }),
      " per-line vector"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: wU, children: "[Char|qwen:warm]" }),
      " AI prompt mapping"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: jU, children: "[Char|preset:Bittersweet]" }),
      " saved preset"
    ] }),
    /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("code", { className: EU, children: "[Char|audio:slow_breath.wav]" }),
      " audio reference"
    ] })
  ] });
}
function TU({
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
  defaultVoiceAssetId: w,
  onDefaultVoiceAssetIdChange: S,
  presets: j,
  voiceAssets: E,
  onQueueChange: M,
  onStoryboardJobsChange: T,
  jobProgress: O
}) {
  const R = t === "quick", C = t === "rows", P = t === "story", K = t === "storyboard", J = P || K, D = $$.find((Q) => Q.id === t)?.description ?? "", B = C ? u.reduce((Q, Z) => Q + Z.text.length, 0) : J ? m.length : i.length, z = C ? u.map((Q) => Q.text).join(" ") : J ? m : i, G = z.trim() ? z.trim().split(/\s+/).length : 0, ee = C ? u.filter((Q) => Q.text.trim().length > 0).length : (J ? m : i).trim() ? (J ? m : i).trim().split(/\r?\n/).filter((Q) => Q.trim()).length : 0;
  return /* @__PURE__ */ c.jsxs("div", { className: cU, children: [
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: `${uU} ${R ? dU : ""}`,
        "data-quick-on": R || void 0,
        children: [
          /* @__PURE__ */ c.jsx(U$, { value: t, onChange: a }),
          R && /* @__PURE__ */ c.jsx(
            K8,
            {
              deploymentId: s.deploymentId,
              initialVoiceAssetId: w,
              onChange: S
            }
          ),
          /* @__PURE__ */ c.jsxs("div", { className: fU, "aria-live": "polite", children: [
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { className: eh, children: B.toString().padStart(3, "0") }),
              " ",
              "chars"
            ] }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { className: eh, children: ee.toString().padStart(2, "0") }),
              " ",
              "lines"
            ] }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { className: eh, children: G.toString().padStart(3, "0") }),
              " ",
              "words"
            ] }),
            !C && /* @__PURE__ */ c.jsx(NU, {})
          ] })
        ]
      }
    ),
    /* @__PURE__ */ c.jsx("p", { className: hU, "aria-live": "polite", children: D }),
    K ? /* @__PURE__ */ c.jsx(
      l8,
      {
        voiceAssets: E,
        presets: j,
        storyText: m,
        onStoryTextChange: y,
        mappings: v,
        onQueueChange: M,
        onJobsChange: T,
        jobProgress: O,
        deploymentId: s.deploymentId
      }
    ) : C ? /* @__PURE__ */ c.jsx(
      z$,
      {
        rows: u,
        onRowsChange: f,
        presets: j,
        mappingsByLower: v
      }
    ) : P ? /* @__PURE__ */ c.jsx(
      lU,
      {
        value: m,
        onChange: y,
        characters: p,
        presets: j,
        mappingsByLower: v
      }
    ) : /* @__PURE__ */ c.jsx(
      Z8,
      {
        value: i,
        onChange: o,
        outputFormat: b,
        mappings: v,
        deploymentId: s.deploymentId,
        quickMode: R
      }
    ),
    !R && !C && !P && !K && /* @__PURE__ */ c.jsx(CU, {})
  ] });
}
function _U({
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
function Cx(t, a) {
  return t === "quick" ? a.script.trim().length > 0 : t === "rows" ? a.rows.some((s) => s.text.trim().length > 0 || s.character.trim().length > 0) : a.storyText.trim().length > 0;
}
function RU(t, a, s, i) {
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
    return { script: Ow(s.rows, i) };
  if (t === "rows" && a === "story") {
    const o = /* @__PURE__ */ new Map();
    for (const f of i) o.set(f.presetId, f);
    const u = [];
    for (const f of s.rows) {
      const m = f.text.trim();
      if (!m) continue;
      const y = f.character.trim(), p = f.presetId ? o.get(f.presetId) : null, b = [];
      y && b.push(`@${Tx(y)}`), p && b.push(`/${Tx(p.presetName)}`), b.push(m), u.push(b.join(" "));
    }
    return { storyText: u.join(`
`) };
  }
  if (t === "story" && a === "quick") {
    const o = Fc(s.storyText), u = [];
    for (const m of o)
      m.kind === "text" && u.push(m.value);
    return { script: u.join("").split(/\r?\n/).map((m) => m.replace(/[ \t]+/g, " ").trim()).filter((m) => m.length > 0).join(`
`) };
  }
  if (t === "story" && a === "rows") {
    const o = Fc(s.storyText), u = /* @__PURE__ */ new Map();
    for (const w of i) u.set(w.presetName.toLowerCase(), w);
    const f = [];
    let m = "", y = null, p = "", b = !1;
    const v = () => {
      const w = p.split(/\r?\n/).map((j) => j.replace(/[ \t]+/g, " ").trim()).filter((j) => j.length > 0);
      if (p = "", w.length === 0) return;
      const S = w[0];
      if (S !== void 0) {
        f.push({
          ...Zr(),
          character: m,
          presetId: y,
          alpha: 1,
          text: S
        });
        for (let j = 1; j < w.length; j += 1) {
          const E = w[j];
          E !== void 0 && f.push({
            ...Zr(),
            character: "",
            presetId: null,
            alpha: 1,
            text: E
          });
        }
      }
    };
    for (const w of o)
      if (w.kind === "character")
        b && v(), m = w.value, y = null, b = !0;
      else if (w.kind === "emotion") {
        b && v();
        const S = u.get(w.value.toLowerCase());
        y = S ? S.presetId : null, b = !0;
      } else
        p += w.value, b = !0;
    return v(), { rows: f.length > 0 ? f : [Zr()] };
  }
  return null;
}
function Tx(t) {
  return t.replace(/[^\p{L}\p{N}_-]/gu, "_");
}
const th = [
  "#ba9eff",
  "#9093ff",
  "#ff8439",
  "#22c55e",
  "#ffd34a",
  "#ff7aa8"
], MU = /^\[(?<body>[^\]]*)\]\s?(?<rest>.*)$/;
function AU(t) {
  const a = [];
  if (!t) return a;
  const s = t.split(/\r?\n/);
  for (let i = 0; i < s.length; i += 1) {
    const u = (s[i] ?? "").trim();
    if (u.length === 0) continue;
    const f = u.match(MU);
    if (!f || !f.groups) {
      a.push({ idx: i, character: null, text: u, override: null });
      continue;
    }
    const m = f.groups.body ?? "", y = (f.groups.rest ?? "").trim(), [p = "", ...b] = m.split("|"), v = p.trim();
    if (!v) {
      a.push({ idx: i, character: null, text: y || u, override: null });
      continue;
    }
    const w = v.split(":")[0]?.trim() || null, S = b.join("|").trim(), j = S ? kU(S) : null;
    a.push({
      idx: i,
      character: w,
      text: y,
      override: j
    });
  }
  return a;
}
function kU(t) {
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
function DU(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const i of t) {
    if (!i.character) continue;
    const o = i.character.toLowerCase();
    a.has(o) || (a.add(o), s.push(i.character));
  }
  return s;
}
function zU(t) {
  const a = {};
  for (let s = 0; s < t.length; s += 1) {
    const i = t[s];
    i && (a[i] = th[s % th.length] ?? th[0]);
  }
  return a;
}
function OU(t) {
  const a = {};
  for (const s of t)
    s.character && (a[s.character] = (a[s.character] ?? 0) + 1);
  return a;
}
var LU = "_1snzz30", $U = "_1snzz31", UU = "_1snzz33", IU = "_1snzz34", BU = "_1snzz36", _x = "_1snzz3b", Rx = "_1snzz3c", Mx = "_1snzz3d";
const VU = "ext-action-invoke", qU = "emotion-tts.run";
function HU() {
  if (typeof document > "u") return !1;
  const t = document.querySelector("emotion-tts-app");
  return t ? (t.dispatchEvent(
    new CustomEvent(VU, {
      detail: { id: qU },
      bubbles: !1
    })
  ), !0) : !1;
}
const FU = 4e3;
function PU({ visible: t, canGenerate: a }) {
  const [s, i] = g.useState(null), [o, u] = g.useState(!1), [f, m] = g.useState(!1), y = g.useRef(null), p = g.useRef(null);
  g.useEffect(() => {
    let te = !1;
    const fe = async () => {
      try {
        const ae = await bl();
        te || (y.current = ae, i(ae));
      } catch {
      }
    };
    fe();
    const k = window.setInterval(fe, FU);
    return () => {
      te = !0, window.clearInterval(k);
    };
  }, []), g.useEffect(() => Ew((te) => {
    m(!!te.busy);
  }), []);
  const b = g.useCallback(() => {
    NO();
  }, []), v = s?.badge ?? "not_installed", w = v === "ready" || v === "running", S = v === "stopping", j = v === "starting" || v === "installing" || v === "stopping", E = w;
  g.useEffect(() => {
    o && p.current !== null && v !== p.current && (p.current = null, u(!1));
  }, [o, v]);
  const M = g.useCallback(() => {
    p.current = y.current?.badge ?? "not_installed", u(!0), HU();
  }, []), T = S || o && w ? "Stopping…" : o ? "Starting…" : w ? "Stop runtime" : j ? "Runtime starting…" : "Start runtime", O = o || j, R = o || j, C = R ? "transitioning" : w ? "running" : "stopped", P = !a || f || !E, K = E ? a ? f ? "Generating…" : "Generate" : "Add a script to generate" : "Start runtime to generate", J = E && a && !f, D = o || j ? "busy" : w ? "ready" : "off", B = S ? "Stopping…" : o ? "Working…" : w ? "Runtime ready" : j ? "Starting…" : "Runtime off", z = D === "busy";
  if (typeof document > "u") return /* @__PURE__ */ c.jsx(c.Fragment, {});
  const G = "rgba(28, 30, 34, 0.94)", ee = "#ba9eff", Q = "#8455ef", Z = "#1a0a3a", ne = "#f0f0f3", A = "#aaabae", $ = "#22c55e", U = w ? "◼" : "⏻";
  return im.createPortal(
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: LU,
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
          background: G,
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
              className: $U,
              "data-tone": D,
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
                color: D === "ready" ? $ : D === "busy" ? ee : A,
                background: "rgba(255, 255, 255, 0.04)",
                boxShadow: `inset 0 0 0 1px ${D === "ready" ? "rgba(34, 197, 94, 0.4)" : D === "busy" ? "rgba(186, 158, 255, 0.42)" : "rgba(255, 255, 255, 0.08)"}`,
                whiteSpace: "nowrap"
              },
              children: [
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: UU,
                    "data-pulse": z ? "true" : "false",
                    "aria-hidden": "true",
                    style: {
                      width: "6px",
                      height: "6px",
                      borderRadius: "999px",
                      background: "currentColor",
                      boxShadow: D === "ready" ? `0 0 8px ${$}` : D === "busy" ? `0 0 8px ${ee}` : "none",
                      flexShrink: 0
                    }
                  }
                ),
                B
              ]
            }
          ),
          /* @__PURE__ */ c.jsxs("span", { className: Rx, children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                className: IU,
                "data-state": C,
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
                  background: C === "running" ? "rgba(34, 197, 94, 0.18)" : "rgba(255, 255, 255, 0.05)",
                  color: C === "running" ? $ : ne,
                  fontSize: "16px",
                  cursor: O ? "not-allowed" : "pointer",
                  opacity: O ? 0.6 : 1,
                  boxShadow: `inset 0 0 0 1px ${C === "running" ? "rgba(34, 197, 94, 0.42)" : "rgba(255, 255, 255, 0.08)"}`,
                  transition: "background 160ms ease, color 160ms ease, box-shadow 160ms ease, transform 160ms ease"
                },
                children: R ? /* @__PURE__ */ c.jsx("span", { className: _x, "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: U })
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: Mx, role: "tooltip", children: T })
          ] }),
          /* @__PURE__ */ c.jsxs("span", { className: Rx, children: [
            /* @__PURE__ */ c.jsxs(
              "button",
              {
                type: "button",
                className: BU,
                "data-ready": J ? "true" : "false",
                onClick: b,
                disabled: P,
                "aria-label": K,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  paddingInline: "18px",
                  height: "36px",
                  border: "none",
                  borderRadius: "999px",
                  background: P ? "rgba(186, 158, 255, 0.18)" : `linear-gradient(180deg, ${ee} 0%, ${Q} 100%)`,
                  color: P ? A : Z,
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
                  f ? /* @__PURE__ */ c.jsx("span", { className: _x, "aria-hidden": "true" }) : /* @__PURE__ */ c.jsx("span", { style: { fontSize: "11px" }, "aria-hidden": "true", children: "▶" }),
                  /* @__PURE__ */ c.jsx("span", { children: f ? "Running" : "Generate" })
                ]
              }
            ),
            /* @__PURE__ */ c.jsx("span", { className: Mx, role: "tooltip", children: K })
          ] })
        ]
      }
    ),
    document.body
  );
}
function GU(t) {
  const a = YU(t.deployment.displayName, t.deployment.deploymentId), s = Cw(Tw), i = t.canGenerate ?? !1;
  return /* @__PURE__ */ c.jsxs("div", { className: Z_, children: [
    /* @__PURE__ */ c.jsxs("header", { className: J_, children: [
      /* @__PURE__ */ c.jsx("div", { className: eR, children: "EmotionTTS · Recipe Studio" }),
      /* @__PURE__ */ c.jsx("div", { className: W_, children: /* @__PURE__ */ c.jsx("h1", { className: tR, children: a }) }),
      /* @__PURE__ */ c.jsx("p", { className: nR, children: "Author the script, cast the voices, sculpt the emotion, and modulate every utterance — all from a single screen, with cache-bound previews and a non-destructive edit chain." }),
      t.hero
    ] }),
    t.quickActions && /* @__PURE__ */ c.jsx("div", { className: hR, "aria-label": "Quick actions", children: t.quickActions }),
    t.recentGenerations,
    /* @__PURE__ */ c.jsxs("div", { className: aR, children: [
      /* @__PURE__ */ c.jsx(
        br,
        {
          number: "01",
          title: "Script",
          id: "recipe-section-script",
          variant: "default",
          children: t.scriptSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        br,
        {
          number: "02",
          title: "Parsed dialogue",
          id: "recipe-section-parsed",
          variant: "default",
          children: t.parsedDialogueSection
        }
      ),
      t.voiceLibrarySection && /* @__PURE__ */ c.jsx(
        br,
        {
          number: "03",
          title: "Voice library",
          id: "recipe-section-voice-library",
          variant: "default",
          children: t.voiceLibrarySection
        }
      ),
      /* @__PURE__ */ c.jsx(
        br,
        {
          number: t.voiceLibrarySection ? "04" : "03",
          title: "Cast",
          id: "recipe-section-cast",
          variant: "default",
          children: t.castSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        br,
        {
          number: t.voiceLibrarySection ? "05" : "04",
          title: "Emotion",
          id: "recipe-section-emotion",
          variant: "split",
          children: t.emotionSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        br,
        {
          number: t.voiceLibrarySection ? "06" : "05",
          title: "Performance",
          id: "recipe-section-performance",
          variant: "default",
          children: t.performanceSection
        }
      ),
      /* @__PURE__ */ c.jsx(
        br,
        {
          number: t.voiceLibrarySection ? "07" : "06",
          title: "Recent runs",
          id: "recipe-section-runs",
          variant: "default",
          children: t.recentRunsSection
        }
      ),
      t.auditSection && /* @__PURE__ */ c.jsx(
        br,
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
    /* @__PURE__ */ c.jsx(PU, { visible: s, canGenerate: i }),
    typeof document < "u" && im.createPortal(
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: mR,
          "data-visible": s ? "true" : "false",
          "aria-label": "Scroll to top",
          title: "Scroll to top",
          onClick: gL,
          children: "↑"
        }
      ),
      document.body
    )
  ] });
}
function YU(t, a) {
  const s = (t ?? "").trim();
  return !s || s === a ? "Recipe Studio" : s;
}
function br({
  number: t,
  title: a,
  id: s,
  variant: i,
  defaultCollapsed: o = !1,
  children: u
}) {
  const [f, m] = g.useState(o), y = `${s}-body`;
  return /* @__PURE__ */ c.jsxs("section", { className: rR, "aria-labelledby": s, children: [
    /* @__PURE__ */ c.jsx("header", { className: sR, children: /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        className: oR,
        "aria-expanded": !f,
        "aria-controls": y,
        onClick: () => m((p) => !p),
        children: [
          /* @__PURE__ */ c.jsxs("span", { className: iR, children: [
            /* @__PURE__ */ c.jsx("span", { className: cR, children: t }),
            /* @__PURE__ */ c.jsx("span", { className: uR, "aria-hidden": "true", children: "/" }),
            /* @__PURE__ */ c.jsx("span", { className: dR, children: a })
          ] }),
          /* @__PURE__ */ c.jsx("h2", { id: s, className: lR, children: a }),
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: fR,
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
        className: i === "split" ? gR : pR,
        children: u
      }
    )
  ] });
}
const xn = {
  success(t) {
    pn.success(t);
  },
  error(t) {
    pn.error(t);
  }
}, Bh = "__recipe";
function KU(t) {
  try {
    const a = JSON.parse(t);
    return typeof a == "object" && a !== null ? a : {};
  } catch {
    return {};
  }
}
function XU(t) {
  const a = {};
  for (const s of Object.keys(t))
    s !== Bh && (a[s] = t[s]);
  return a;
}
function QU() {
  const { deployment: t, mappings: a, runs: s } = Rl(), [i, o] = g.useState(a), [u, f] = g.useState([]), [m, y] = g.useState([]), [p, b] = g.useState(null), [v, w] = g.useState(Wc), S = g.useMemo(
    () => t.defaultGenerationOverridesJson ? KU(t.defaultGenerationOverridesJson) : {},
    [t.defaultGenerationOverridesJson]
  ), j = g.useMemo(() => {
    const oe = S[Bh];
    return typeof oe == "object" && oe !== null ? oe : {};
  }, [S]), [E, M] = g.useState(""), [T, O] = g.useState(
    t.defaultOutputFormat ?? "mp3"
  ), [R, C] = g.useState(t.defaultSpeedFactor ?? 1), [P, K] = g.useState({
    mode: "none",
    emotionAlpha: 1
  }), [J, D] = g.useState(() => ({
    temperature: 0.8,
    top_p: 0.8,
    seed: 42,
    num_beams: 10,
    max_text_tokens_per_segment: 80,
    lang: "EN",
    ...XU(S)
  })), [B, z] = g.useState(null), [G, ee] = g.useState(!0), [Q, Z] = g.useState(() => {
    const oe = j.cachePolicy;
    return oe === "use_cache" || oe === "force_regenerate" || oe === "read_only_cache" ? oe : "force_regenerate";
  }), [ne, A] = g.useState(
    t.defaultVoiceAssetId ?? null
  ), [$, U] = g.useState(() => {
    const oe = j.editorMode;
    return oe === "quick" || oe === "rows" || oe === "story" || oe === "storyboard" ? oe : typeof j.quickMode == "boolean" || t.defaultVoiceAssetId != null ? "quick" : "rows";
  }), te = $ === "quick", [fe, k] = g.useState(() => [Zr()]), ae = 1e5, [F, q] = g.useState(() => {
    const oe = j.storyText;
    return typeof oe == "string" ? oe : "";
  }), I = g.useRef(!1), re = g.useCallback((oe) => {
    oe.length > ae && !I.current && (I.current = !0, xn.error(
      `Story text is over ${Math.round(ae / 1e3)} KB — large scripts may slow down save and rendering.`
    )), oe.length <= ae && (I.current = !1), q(oe);
  }, []), [ue, ve] = g.useState(c5), [_e, st] = g.useState([]), [Ce, Ze] = g.useState([]), [$e, Pe] = g.useState(
    () => /* @__PURE__ */ new Map()
  ), sn = g.useRef(E), Ot = g.useRef(fe), je = g.useRef(F), Ge = g.useRef(m);
  g.useEffect(() => {
    sn.current = E;
  }, [E]), g.useEffect(() => {
    Ot.current = fe;
  }, [fe]), g.useEffect(() => {
    je.current = F;
  }, [F]), g.useEffect(() => {
    Ge.current = m;
  }, [m]);
  const [it, Ct] = g.useState(""), Mt = g.useCallback(
    (oe) => {
      U((Ne) => {
        if (oe === Ne) return Ne;
        const xe = {
          script: sn.current,
          rows: Ot.current,
          storyText: je.current
        }, _ = Cx(oe, xe), V = Cx(Ne, xe);
        if (!_ && V) {
          const Y = RU(Ne, oe, xe, Ge.current);
          if (Y) {
            const pe = { ...xe }, ye = document.activeElement;
            Y.script !== void 0 && M(Y.script), Y.rows !== void 0 && k(Y.rows), Y.storyText !== void 0 && re(Y.storyText);
            const Re = {
              quick: "Quick",
              rows: "Per-character",
              story: "Story",
              storyboard: "Storyboard"
            }, be = (ze) => ze.split(/\r?\n/).filter((ft) => ft.trim().length > 0).length, we = Y.rows !== void 0 ? Y.rows.length : Y.script !== void 0 ? be(Y.script) : Y.storyText !== void 0 ? be(Y.storyText) : 0, Ae = we === 1 ? "line" : "lines", Te = we > 0 ? ` (${we} ${Ae})` : "", Ie = `Switched to ${Re[oe]} mode${we > 0 ? `, ${we} ${Ae}` : ""}.`;
            Ct((ze) => ze === Ie ? `${Ie}​` : Ie), pn(`Switched to ${Re[oe]}${Te} — content kept`, {
              action: {
                label: "Undo",
                onClick: () => {
                  M(pe.script), k([...pe.rows]), re(pe.storyText), U(Ne), ye && typeof ye.focus == "function" && requestAnimationFrame(() => ye.focus());
                }
              },
              duration: 5e3
            });
          }
        }
        return oe;
      });
    },
    [re]
  );
  g.useEffect(() => {
    let oe = !1;
    return ti(t.deploymentId).then((Ne) => {
      oe || f(Ne.voiceAssets);
    }).catch(() => {
    }), AM(t.deploymentId).then((Ne) => {
      oe || y(
        [...Ne.presets].sort((xe, _) => _.updatedAt - xe.updatedAt)
      );
    }).catch(() => {
    }), () => {
      oe = !0;
    };
  }, [t.deploymentId]);
  const Ye = g.useRef(!0);
  g.useEffect(() => {
    if (Ye.current) {
      Ye.current = !1;
      return;
    }
    const oe = window.setTimeout(() => {
      const Ne = {
        ...J,
        [Bh]: {
          editorMode: $,
          quickMode: te,
          cachePolicy: Q,
          storyText: F
        }
      };
      vt(`/deployments/${t.deploymentId}`, {
        method: "PATCH",
        body: JSON.stringify({
          defaultOutputFormat: T,
          defaultSpeedFactor: R,
          defaultGenerationOverrides: Ne
        })
      }).catch(() => {
      });
    }, 600);
    return () => window.clearTimeout(oe);
  }, [
    t.deploymentId,
    T,
    R,
    Q,
    $,
    te,
    F,
    J
  ]);
  const St = g.useMemo(() => $ === "rows" ? Ow(fe, m) : $ === "story" ? F : E, [$, fe, m, E, F]), ht = g.useMemo(() => AU(St), [St]), Ee = g.useMemo(() => {
    if ($ !== "story") return DU(ht);
    const oe = /* @__PURE__ */ new Set(), Ne = [];
    for (const xe of Fc(F))
      xe.kind === "character" && (oe.has(xe.value) || (oe.add(xe.value), Ne.push(xe.value)));
    return Ne;
  }, [$, ht, F]), De = g.useMemo(() => {
    const oe = new Set(Ee.map((xe) => xe.toLowerCase())), Ne = [...Ee];
    for (const xe of i) {
      if (!xe.isActive) continue;
      const _ = xe.characterName.toLowerCase();
      oe.has(_) || (oe.add(_), Ne.push(xe.characterName));
    }
    return Ne;
  }, [Ee, i]), He = g.useMemo(() => zU(De), [De]), Je = g.useMemo(() => OU(ht), [ht]), dt = g.useMemo(() => {
    const oe = /* @__PURE__ */ new Map();
    for (const Ne of i)
      oe.set(Ne.characterName.toLowerCase(), Ne);
    return oe;
  }, [i]), yt = g.useMemo(() => te && ne ? 0 : De.filter((oe) => !dt.has(oe.toLowerCase())).length, [De, dt, te, ne]), ln = g.useCallback(
    async (oe, Ne) => {
      const xe = dt.get(oe.toLowerCase());
      try {
        if (xe) {
          const _ = await Zs(t.deploymentId, xe.mappingId, Ne);
          o(
            (V) => V.map((Y) => Y.mappingId === _.mappingId ? _ : Y)
          ), xn.success(`Updated mapping for ${xe.characterName}`);
        } else if (Ne.speakerVoiceAssetId) {
          const _ = await rm(t.deploymentId, {
            ...Ne,
            characterName: oe,
            speakerVoiceAssetId: Ne.speakerVoiceAssetId
          });
          o((V) => [...V, _]), xn.success(`Mapped ${oe} to voice`);
        }
      } catch (_) {
        xn.error(_ instanceof Error ? _.message : "mapping failed");
      }
    },
    [dt, t.deploymentId]
  ), jn = g.useCallback(
    async (oe, Ne) => {
      const xe = Ne.trim(), _ = dt.get(oe.toLowerCase());
      if (!(!_ || !xe || xe === _.characterName))
        try {
          const V = await Zs(t.deploymentId, _.mappingId, {
            characterName: xe
          });
          o(
            (Y) => Y.map((pe) => pe.mappingId === V.mappingId ? V : pe)
          ), xn.success(`Renamed character to ${xe}`);
        } catch (V) {
          xn.error(V instanceof Error ? V.message : "rename failed");
        }
    },
    [dt, t.deploymentId]
  ), gn = g.useCallback(
    async (oe) => {
      const Ne = dt.get(oe.toLowerCase());
      if (Ne)
        try {
          await z1(t.deploymentId, Ne.mappingId), o((xe) => xe.filter((_) => _.mappingId !== Ne.mappingId)), xn.success(`Cleared mapping for ${oe}`);
        } catch (xe) {
          xn.error(xe instanceof Error ? xe.message : "clear failed");
        }
    },
    [dt, t.deploymentId]
  ), Ht = g.useCallback(
    async (oe, Ne) => {
      try {
        const xe = await Ac(
          t.deploymentId,
          Ne,
          Ne.name.replace(/\.[^.]+$/, ""),
          "speaker"
        );
        f((_) => [xe, ..._]), await ln(oe, { speakerVoiceAssetId: xe.voiceAssetId });
      } catch (xe) {
        xn.error(xe instanceof Error ? xe.message : "upload failed");
      }
    },
    [t.deploymentId, ln]
  ), At = g.useCallback(
    (oe, Ne) => {
      ln(Ne, { speakerVoiceAssetId: oe.voiceAssetId });
    },
    [ln]
  ), Ut = g.useCallback((oe) => {
    w(oe);
  }, []), ia = g.useMemo(() => {
    const oe = [], Ne = /* @__PURE__ */ new Set();
    for (const xe of i) {
      const _ = xe.speakerVoiceAssetId;
      if (!_ || Ne.has(_)) continue;
      Ne.add(_);
      const Y = u.find((pe) => pe.voiceAssetId === _)?.displayName ?? `${xe.characterName} · ${_.slice(0, 8)}`;
      oe.push({ kind: "voice_asset", id: _, label: Y });
    }
    for (const xe of u)
      Ne.has(xe.voiceAssetId) || (Ne.add(xe.voiceAssetId), oe.push({ kind: "voice_asset", id: xe.voiceAssetId, label: xe.displayName }));
    return oe;
  }, [i, u]), Dn = g.useCallback(
    async (oe, Ne) => {
      if (oe.kind !== "voice_asset") {
        xn.error("Targeted revert is only supported for voice assets in v1.");
        return;
      }
      let xe;
      try {
        const _ = JSON.parse(Ne);
        if (typeof _ != "object" || _ === null || _.version !== 1 || !Array.isArray(_.ops))
          throw new Error("snapshot is not a valid EditChain");
        xe = _;
      } catch (_) {
        xn.error(
          _ instanceof Error ? `Audit snapshot is malformed: ${_.message}` : "Audit snapshot is malformed; cannot revert."
        );
        return;
      }
      try {
        const _ = await $1(oe.id, t.deploymentId, {
          chain: xe
        }), V = i.filter((Y) => Y.speakerVoiceAssetId === oe.id);
        await Promise.all(
          V.map(
            (Y) => Zs(t.deploymentId, Y.mappingId, {
              voiceAssetChainDigest: _.chain_digest
            }).catch(() => null)
          )
        ), o(
          (Y) => Y.map(
            (pe) => pe.speakerVoiceAssetId === oe.id ? { ...pe, voiceAssetChainDigest: _.chain_digest } : pe
          )
        ), xn.success(`Reverted ${oe.label} to a prior chain`);
      } catch (_) {
        xn.error(_ instanceof Error ? _.message : "revert failed");
      }
    },
    [t.deploymentId, i]
  ), un = g.useCallback(
    async (oe) => {
      if (oe.kind !== "voice_asset") {
        xn.error("Revert is only supported for voice assets in v1.");
        return;
      }
      try {
        await Y_(oe.id, t.deploymentId);
        const Ne = i.filter((xe) => xe.speakerVoiceAssetId === oe.id);
        await Promise.all(
          Ne.map(
            (xe) => Zs(t.deploymentId, xe.mappingId, {
              voiceAssetChainDigest: null
            }).catch(() => null)
          )
        ), o(
          (xe) => xe.map(
            (_) => _.speakerVoiceAssetId === oe.id ? { ..._, voiceAssetChainDigest: null } : _
          )
        ), xn.success(`Cleared edit chain on ${oe.label}`);
      } catch (Ne) {
        xn.error(Ne instanceof Error ? Ne.message : "revert failed");
      }
    },
    [t.deploymentId, i]
  ), vn = g.useMemo(
    () => sL(Ce, ue.intensity),
    [Ce, ue.intensity]
  ), It = g.useMemo(
    () => ({
      script: St,
      parserMode: $ === "quick" ? "raw_text" : $ === "story" ? "story" : "dialogue",
      outputFormat: T,
      speedFactor: R,
      globalEmotion: { ...P, emotionAlpha: ue.intensity },
      generation: $ === "storyboard" ? { ...J, speech_render_policy: "phrases-v1" } : J,
      cachePolicy: Q,
      ...$ === "storyboard" && _e.length > 0 ? {
        prebuiltSegments: vn.map((oe) => oe.segment)
      } : {}
    }),
    [St, $, T, R, ue.intensity, P, J, Q, _e, vn]
  ), an = g.useMemo(
    () => _U({
      script: St,
      quickMode: te,
      defaultVoiceAssetId: ne,
      characters: De,
      unmappedCount: yt,
      globalEmotion: P,
      performance: ue
    }),
    [St, te, ne, De, yt, P, ue]
  ), Ft = g.useMemo(
    () => an.filter((oe) => oe.id !== "performance").map((oe) => ({
      label: oe.label,
      status: oe.status === "ok" ? "ok" : oe.status === "warn" ? "warn" : "ok",
      detail: oe.detail
    })),
    [an]
  ), Ve = $ === "storyboard" && _e.length > 0, ct = J.num_beams, W = J.max_text_tokens_per_segment, ge = It.generation?.speech_render_policy === "phrases-v1", Ue = typeof ct == "number" && Number.isInteger(ct) && ct >= 5 && ct <= 10 && hh(J.temperature) && (!ge || typeof W == "number" && Number.isInteger(W) && W >= 40 && W <= 120), Me = (St.trim().length > 0 || Ve) && B !== null && !G && Ue;
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(P_, { position: "bottom-right", richColors: !0, theme: "dark" }),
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
        children: it
      }
    ),
    /* @__PURE__ */ c.jsx(
      GU,
      {
        deployment: t,
        canGenerate: Me,
        hero: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(R2, { deployment: t }),
          /* @__PURE__ */ c.jsx(
            F3,
            {
              deploymentId: t.deploymentId,
              onFamilyChange: z,
              onBusyChange: ee
            }
          )
        ] }),
        quickActions: /* @__PURE__ */ c.jsx(
          PL,
          {
            deploymentId: t.deploymentId,
            createPayload: It,
            canGenerate: Me,
            diagnostics: Ft,
            storyboardJobs: $ === "storyboard" ? vn : void 0,
            onJobProgressChange: Pe
          }
        ),
        recentGenerations: /* @__PURE__ */ c.jsx(
          nL,
          {
            deploymentId: t.deploymentId,
            speedFactor: R
          }
        ),
        scriptSection: /* @__PURE__ */ c.jsx(
          TU,
          {
            editorMode: $,
            onEditorModeChange: Mt,
            deployment: t,
            script: E,
            onScriptChange: M,
            rows: fe,
            onRowsChange: k,
            storyText: F,
            onStoryTextChange: re,
            storyCharacters: De,
            outputFormat: T,
            mappingsByLower: dt,
            defaultVoiceAssetId: ne,
            onDefaultVoiceAssetIdChange: A,
            presets: m,
            voiceAssets: u,
            onQueueChange: st,
            onStoryboardJobsChange: Ze,
            jobProgress: $ === "storyboard" ? $e : void 0
          }
        ),
        parsedDialogueSection: /* @__PURE__ */ c.jsx(e5, { lines: ht, characterColors: He }),
        voiceLibrarySection: /* @__PURE__ */ c.jsx(
          MM,
          {
            deploymentId: t.deploymentId,
            voiceAssets: u,
            mappings: i,
            characterColors: He,
            onVoiceAssetsChange: f,
            onCreateCharacterFromVoice: At
          }
        ),
        castSection: /* @__PURE__ */ c.jsx(h2, { unmappedCount: yt, totalCount: De.length, children: De.map((oe) => {
          const Ne = dt.get(oe.toLowerCase()) ?? null, xe = He[oe] ?? "#ba9eff";
          return /* @__PURE__ */ c.jsx("li", { className: TR, children: /* @__PURE__ */ c.jsx(
            f2,
            {
              characterName: oe,
              color: xe,
              lineCount: Je[oe] ?? 0,
              mapping: Ne,
              voiceAssets: u,
              presets: m,
              active: p === oe,
              onToggle: () => b((_) => _ === oe ? null : oe),
              onAssignVoiceAsset: (_) => ln(oe, { speakerVoiceAssetId: _ }),
              onAssignPreset: (_) => ln(oe, { defaultVectorPresetId: _ }),
              onUploadFile: (_) => Ht(oe, _),
              onClearMapping: () => gn(oe),
              onRename: (_) => jn(oe, _)
            }
          ) }, oe);
        }) }),
        emotionSection: /* @__PURE__ */ c.jsx(
          S3,
          {
            value: P,
            onChange: K,
            deploymentId: t.deploymentId,
            presets: m,
            onPresetsChange: y
          }
        ),
        performanceSection: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(
            u5,
            {
              value: { ...ue, pace: R },
              onChange: (oe) => {
                ve(oe), oe.pace !== R && C(oe.pace);
              }
            }
          ),
          /* @__PURE__ */ c.jsx(
            cm,
            {
              state: v,
              onChange: Ut,
              supportsSynthSpeed: !1
            }
          ),
          /* @__PURE__ */ c.jsx(S5, { checks: an }),
          /* @__PURE__ */ c.jsx(
            U3,
            {
              outputFormat: T,
              onOutputFormatChange: O,
              speedFactor: R,
              onSpeedFactorChange: C,
              cachePolicy: Q,
              onCachePolicyChange: Z,
              generation: J,
              onGenerationChange: D,
              experimentalModel: B === "indextts-2-5",
              phraseRendering: ge
            }
          )
        ] }),
        recentRunsSection: /* @__PURE__ */ c.jsx(_5, { runs: s, deploymentId: t.deploymentId }),
        auditSection: /* @__PURE__ */ c.jsx(
          YM,
          {
            deploymentId: t.deploymentId,
            targets: ia,
            onRevertToIdentity: un,
            onRevertToChain: Dn
          }
        )
      }
    )
  ] });
}
const Ax = /* @__PURE__ */ new Map();
function ZU(t, a) {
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
    const o = `${t}::${a}`, u = Ax.get(o);
    if (u) {
      i({ peaks: u, isLoading: !1, error: null });
      return;
    }
    const f = new AbortController();
    return i({ peaks: null, isLoading: !0, error: null }), JU(t, a, f.signal).then((m) => {
      f.signal.aborted || (Ax.set(o, m), i({ peaks: m, isLoading: !1, error: null }));
    }).catch((m) => {
      if (f.signal.aborted) return;
      const y = m instanceof Error ? m.message : "decode failed";
      i({ peaks: null, isLoading: !1, error: y });
    }), () => f.abort();
  }, [t, a]), s;
}
async function JU(t, a, s) {
  const i = await fetch(t, { signal: s });
  if (!i.ok) throw new Error(`failed to load audio (${i.status})`);
  const o = await i.arrayBuffer();
  if (s.aborted) throw new DOMException("aborted", "AbortError");
  const f = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(o.slice(0));
  return WU(f, a);
}
function WU(t, a) {
  const s = t.numberOfChannels, i = t.length, o = Math.max(1, Math.floor(i / a)), u = new Float32Array(a), f = [];
  for (let m = 0; m < s; m += 1) f.push(t.getChannelData(m));
  for (let m = 0; m < a; m += 1) {
    const y = m * o, p = Math.min(i, y + o);
    let b = 0;
    for (let v = y; v < p; v += 1) {
      let w = 0;
      for (let j = 0; j < s; j += 1) {
        const E = f[j];
        E && (w += Math.abs(E[v] ?? 0));
      }
      const S = w / s;
      S > b && (b = S);
    }
    u[m] = b;
  }
  return u;
}
const kx = "(prefers-reduced-motion: reduce)";
function eI() {
  const [t, a] = g.useState(() => typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(kx).matches);
  return g.useEffect(() => {
    if (typeof window > "u" || typeof window.matchMedia != "function")
      return;
    const s = window.matchMedia(kx), i = (o) => a(o.matches);
    return s.addEventListener("change", i), () => s.removeEventListener("change", i);
  }, []), t;
}
var tI = "mquzal0", nI = "mquzal1", Dx = "mquzal2", zx = "mquzal3", Ox = "mquzal4", aI = "mquzal5", Lx = "mquzal6", $x = "mquzal7";
const rI = 120, sI = 720;
function Iw(t) {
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
    width: b = sI,
    height: v = rI
  } = t, w = g.useRef(null), S = g.useRef(null), j = g.useRef(null), E = ZU(a, b), M = eI();
  g.useEffect(() => {
    iI(w.current, E.peaks, b, v);
  }, [E.peaks, b, v]);
  const T = g.useCallback(
    (D) => {
      const B = S.current?.getBoundingClientRect();
      if (!B || B.width <= 0) return 0;
      const z = Math.max(0, Math.min(1, (D - B.left) / B.width));
      return Math.round(z * s);
    },
    [s]
  );
  g.useEffect(() => {
    const D = (z) => {
      if (!j.current) return;
      const G = T(z.clientX);
      j.current === "start" ? u(hc(G, 0, o - 1)) : f(hc(G, i + 1, s));
    }, B = () => {
      j.current = null;
    };
    return window.addEventListener("pointermove", D), window.addEventListener("pointerup", B), () => {
      window.removeEventListener("pointermove", D), window.removeEventListener("pointerup", B);
    };
  }, [T, s, o, i, u, f]);
  const O = (D) => (B) => {
    B.preventDefault(), B.stopPropagation(), j.current = D;
  }, R = (D) => {
    !p || D.target.closest("[data-handle]") || p(T(D.clientX));
  }, C = (D) => (B) => {
    const z = B.shiftKey ? 100 : B.ctrlKey ? 1 : 10;
    let G = 0;
    if (B.key === "ArrowLeft") G = -z;
    else if (B.key === "ArrowRight") G = z;
    else return;
    B.preventDefault(), D === "start" ? u(hc(i + G, 0, o - 1)) : f(hc(o + G, i + 1, s));
  }, P = nh(i, s), K = nh(o, s), J = nh(y, s);
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: S,
      className: tI,
      style: { height: v },
      onPointerDown: R,
      children: [
        /* @__PURE__ */ c.jsx(
          "canvas",
          {
            ref: w,
            width: b,
            height: v,
            className: nI,
            "aria-label": "Audio waveform"
          }
        ),
        E.isLoading && /* @__PURE__ */ c.jsx("div", { className: $x, children: "Decoding waveform…" }),
        E.error && /* @__PURE__ */ c.jsx("div", { className: $x, role: "alert", children: E.error }),
        /* @__PURE__ */ c.jsx("div", { className: Lx, style: { left: 0, width: `${P}%` } }),
        /* @__PURE__ */ c.jsx(
          "div",
          {
            className: Lx,
            style: { left: `${K}%`, right: 0, width: `${100 - K}%` }
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: Dx,
            style: { left: `${P}%` },
            role: "slider",
            "aria-label": "Region start",
            "aria-valuemin": 0,
            "aria-valuemax": s,
            "aria-valuenow": i,
            tabIndex: 0,
            onPointerDown: O("start"),
            onKeyDown: C("start"),
            "data-handle": "start",
            children: [
              /* @__PURE__ */ c.jsx("span", { className: zx, "aria-hidden": "true" }),
              /* @__PURE__ */ c.jsx("span", { className: Ox, "aria-hidden": "true" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: Dx,
            style: { left: `${K}%` },
            role: "slider",
            "aria-label": "Region end",
            "aria-valuemin": 0,
            "aria-valuemax": s,
            "aria-valuenow": o,
            tabIndex: 0,
            onPointerDown: O("end"),
            onKeyDown: C("end"),
            "data-handle": "end",
            children: [
              /* @__PURE__ */ c.jsx("span", { className: zx, "aria-hidden": "true" }),
              /* @__PURE__ */ c.jsx("span", { className: Ox, "aria-hidden": "true" })
            ]
          }
        ),
        m && /* @__PURE__ */ c.jsx(
          "div",
          {
            className: aI,
            style: {
              left: `${J}%`,
              transition: M ? "none" : void 0
            },
            "aria-hidden": "true"
          }
        )
      ]
    }
  );
}
function nh(t, a) {
  return a <= 0 ? 0 : Math.max(0, Math.min(100, t / a * 100));
}
function hc(t, a, s) {
  return Math.max(a, Math.min(s, t));
}
function iI(t, a, s, i) {
  if (!t) return;
  const o = t.getContext("2d");
  if (!o || (o.clearRect(0, 0, s, i), !a || a.length === 0)) return;
  const u = i / 2;
  o.fillStyle = lI(t, "--color-primary", "#ba9eff");
  const f = Math.min(a.length, s);
  for (let m = 0; m < f; m += 1) {
    const y = a[m] ?? 0, p = Math.max(1, y * (i - 4));
    o.fillRect(m, u - p / 2, 1, p);
  }
}
function lI(t, a, s) {
  return getComputedStyle(t).getPropertyValue(a).trim() || s;
}
var oI = "r8lfsm0", cI = "r8lfsm1", uI = "r8lfsm2", dI = "r8lfsm3", fI = { standalone: "_1b1zchy1 _1b1zchy0", nested: "_1b1zchy2 _1b1zchy0" }, hI = "_1b1zchy3", mI = { standalone: "_1b1zchy4", nested: "_1b1zchy5" }, pI = "_1b1zchy6", gI = "_1b1zchy7";
const Bw = g.createContext("standalone");
function Vw({
  variant: t = "standalone",
  children: a,
  className: s,
  style: i,
  ...o
}) {
  const u = [fI[t], s].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx(Bw.Provider, { value: t, children: /* @__PURE__ */ c.jsx("div", { className: u, style: i, ...o, children: a }) });
}
function qw({
  title: t,
  meta: a,
  children: s,
  className: i,
  titleId: o
}) {
  const u = g.useContext(Bw), f = [hI, i].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsxs("div", { className: f, children: [
    /* @__PURE__ */ c.jsx("h3", { id: o, className: mI[u], children: t }),
    a ? /* @__PURE__ */ c.jsx("span", { className: pI, children: a }) : null,
    s
  ] });
}
function Hw({
  children: t,
  className: a,
  role: s = "group"
}) {
  const i = [gI, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: i, role: s, children: t });
}
const Ux = -16, vI = 80, yI = 720;
function bI(t) {
  const { deploymentId: a, runId: s, utterance: i, audioUrl: o, onApplied: u, onError: f, onCancel: m } = t, y = i.durationMs ?? 0, [p, b] = g.useState(() => Ix(y)), [v, w] = g.useState(Wc), [S, j] = g.useState(!1), [E, M] = g.useState(!1), [T, O] = g.useState(null), [R, C] = g.useState(!1), P = g.useRef(null), K = g.useRef(null), J = g.useRef(null);
  g.useEffect(() => {
    const U = Ix(y);
    b(U), w(Z1(U)), M(!1), O(null), J.current = null;
  }, [i.utteranceId, y]);
  const D = g.useCallback((U) => {
    w(U), b((te) => Q1(te, U));
  }, []);
  g.useEffect(() => () => K.current?.abort(), []), g.useEffect(() => {
    P.current?.querySelector(
      "button:not([disabled]), [tabindex='0']"
    )?.focus();
  }, [i.utteranceId]);
  const B = g.useCallback(
    (U) => {
      U.key === "Escape" && (U.stopPropagation(), m());
    },
    [m]
  ), z = g.useMemo(
    () => p.ops.find((U) => U.mode === "trim"),
    [p.ops]
  ), G = z?.start_ms ?? 0, ee = z?.end_ms ?? Math.max(1, y), Q = g.useCallback((U, te) => {
    b((fe) => xI(fe, "trim", (k) => ({
      ...k,
      mode: "trim",
      start_ms: Math.max(0, Math.floor(U)),
      end_ms: Math.max(Math.floor(U) + 1, Math.floor(te))
    })));
  }, []), Z = g.useCallback((U) => Q(U, ee), [ee, Q]), ne = g.useCallback((U) => Q(G, U), [G, Q]), A = g.useCallback((U) => {
    M(U), b((te) => {
      const fe = te.ops.filter((k) => k.mode !== "normalize");
      if (U) {
        const k = {
          id: kn(),
          mode: "normalize",
          target_lufs: Ux
        };
        return { ...te, ops: [...fe, k] };
      }
      return { ...te, ops: fe };
    });
  }, []), $ = g.useCallback(async () => {
    const U = U1(p, y);
    if (U) {
      O(U.message);
      return;
    }
    if (O(null), R) return;
    K.current?.abort();
    const te = new AbortController();
    K.current = te, C(!0);
    try {
      const fe = J.current ?? void 0, k = await G_(
        a,
        s,
        i.utteranceId,
        fe ? { chain: p, digest_before: fe } : { chain: p },
        { signal: te.signal }
      );
      if (te.signal.aborted) return;
      J.current = k.chain_digest, u(k);
    } catch (fe) {
      if (te.signal.aborted) return;
      fe instanceof ni && (J.current = fe.currentDigest || null);
      const k = fe instanceof ni ? "Edit chain has changed in another tab. Reload to continue." : fe instanceof Error ? fe.message : "apply failed";
      O(k), f(k);
    } finally {
      te.signal.aborted || C(!1);
    }
  }, [p, y, R, a, s, i.utteranceId, u, f]);
  return /* @__PURE__ */ c.jsx(Vw, { variant: "nested", children: /* @__PURE__ */ c.jsxs("div", { ref: P, onKeyDown: B, children: [
    /* @__PURE__ */ c.jsx(qw, { title: "Edit segment", meta: `Source · ${mc(y)}` }),
    /* @__PURE__ */ c.jsx(
      Iw,
      {
        audioUrl: o,
        durationMs: Math.max(1, y),
        startMs: G,
        endMs: ee,
        onChangeStart: Z,
        onChangeEnd: ne,
        height: vI,
        width: yI
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: oI, children: [
      /* @__PURE__ */ c.jsx("span", { children: "Trim region" }),
      /* @__PURE__ */ c.jsxs("span", { className: cI, children: [
        mc(G),
        " → ",
        mc(ee),
        " · ",
        mc(ee - G)
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: uI, children: [
      /* @__PURE__ */ c.jsx(
        Ml,
        {
          checked: E,
          onChange: A,
          "aria-label": "Toggle loudness normalization",
          label: `Normalize to ${Ux.toFixed(0)} LUFS (broadcast-friendly)`
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          className: dI,
          onClick: () => j((U) => !U),
          "aria-expanded": S,
          children: [
            S ? "▾" : "▸",
            " Advanced effects · gain · eq · pitch · fade · silence trim"
          ]
        }
      )
    ] }),
    S && /* @__PURE__ */ c.jsx(
      cm,
      {
        state: v,
        onChange: D,
        supportsSynthSpeed: !1
      }
    ),
    /* @__PURE__ */ c.jsxs(Hw, { children: [
      /* @__PURE__ */ c.jsx(Xe, { size: "sm", onClick: () => void $(), disabled: R, children: R ? "Applying…" : "Apply" }),
      /* @__PURE__ */ c.jsx(Xe, { variant: "ghost", size: "sm", onClick: m, disabled: R, children: "Cancel" })
    ] }),
    T && /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: T })
  ] }) });
}
function Ix(t) {
  return t <= 0 ? { version: 1, ops: [] } : { version: 1, ops: [{
    id: kn(),
    mode: "trim",
    start_ms: 0,
    end_ms: t
  }] };
}
function xI(t, a, s) {
  const i = t.ops.findIndex((u) => u.mode === a);
  if (i === -1) {
    const u = { id: kn(), mode: a };
    return { ...t, ops: [...t.ops, s(u)] };
  }
  const o = [...t.ops];
  return o[i] = s(o[i]), { ...t, ops: o };
}
function mc(t) {
  return !Number.isFinite(t) || t < 0 ? "0.0s" : t < 1e3 ? `${Math.round(t)} ms` : `${(Math.round(t / 100) / 10).toFixed(1)}s`;
}
var SI = "jq2zyb2", wI = "jq2zyb3", jI = "jq2zyb4", EI = "jq2zyb5", NI = "jq2zyb6", CI = "jq2zyb7", TI = "jq2zyb8", _I = "jq2zyb9", RI = "jq2zyba", MI = "jq2zybb", AI = "jq2zybc", kI = "jq2zybd", DI = "jq2zybe", zI = "jq2zybf jq2zybe", OI = "jq2zybg", LI = "jq2zybh", $I = "jq2zybi", UI = "jq2zybj", II = "jq2zybk", BI = "jq2zybl", VI = "jq2zybm", qI = "jq2zybn", HI = "jq2zybo", FI = "jq2zybp", PI = "jq2zybq", GI = "jq2zybr", YI = "jq2zybs", KI = "jq2zybt", XI = "jq2zybu", QI = "jq2zybv", ZI = "jq2zybw", JI = "jq2zybx", WI = "jq2zyby", Bx = "jq2zybz", eB = "jq2zyb10", tB = "jq2zyb11", nB = "jq2zyb12";
const aB = ["cancelled", "failed", "partial"], rB = 2600;
function sB() {
  const { run: t } = Rl(), a = ii(), [s, i] = g.useState(t), [o, u] = g.useState(!1), [f, m] = g.useState(null), [y, p] = g.useState(null), [b, v] = g.useState(
    null
  );
  g.useEffect(() => {
    i(t);
  }, [t]), g.useEffect(() => {
    if (!b) return;
    const C = setTimeout(() => v(null), rB);
    return () => clearTimeout(C);
  }, [b]);
  const w = g.useMemo(() => oB(s), [s]), S = aB.includes(s.status) && s.kind === "batch", j = (s.exportZipStaleAt ?? null) !== null, E = async () => {
    if (s.deploymentId) {
      u(!0), m(null);
      try {
        const { runId: C } = await L1(s.deploymentId, s.runId);
        a(`/${s.deploymentId}/runs/${C}`);
      } catch (C) {
        m(dB(C));
      } finally {
        u(!1);
      }
    }
  }, M = g.useCallback((C) => {
    p((P) => P === C ? null : C);
  }, []), T = g.useCallback(() => {
    p(null);
  }, []), O = (C, P) => {
    i((K) => lB(K, C, P)), p(null), v({ message: "Segment edited", severity: "success" });
  }, R = g.useCallback((C) => {
    v({ message: C, severity: "error" });
  }, []);
  return /* @__PURE__ */ c.jsxs("main", { className: SI, children: [
    /* @__PURE__ */ c.jsxs("div", { className: wI, children: [
      /* @__PURE__ */ c.jsxs("header", { className: jI, children: [
        /* @__PURE__ */ c.jsxs("p", { className: EI, children: [
          s.deploymentId ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(am, { to: `/${s.deploymentId}/recipe`, className: NI, children: "← Back to recipe" }),
            /* @__PURE__ */ c.jsx("span", { className: CI, children: "·" })
          ] }) : null,
          /* @__PURE__ */ c.jsx("span", { children: "Run detail" })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: TI, children: [
          /* @__PURE__ */ c.jsxs("h1", { className: _I, children: [
            cB(s.kind),
            /* @__PURE__ */ c.jsx("span", { className: RI, children: s.runId })
          ] }),
          /* @__PURE__ */ c.jsx(Tr, { size: "md", tone: fB(s.status), pulse: s.status === "running", children: s.status })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("section", { className: MI, "aria-label": "Run statistics", children: [
        /* @__PURE__ */ c.jsx(pc, { label: "Format", value: s.outputFormat.toUpperCase(), mono: !0 }),
        /* @__PURE__ */ c.jsx(pc, { label: "Speed", value: `${s.speedFactor.toFixed(2)}×`, mono: !0 }),
        /* @__PURE__ */ c.jsx(
          pc,
          {
            label: "Completed",
            value: `${w.completed} / ${w.total}`,
            progress: w.total > 0 ? w.completed / w.total : 0
          }
        ),
        /* @__PURE__ */ c.jsx(
          pc,
          {
            label: "Cache hit",
            value: `${w.cacheRatio}%`,
            progress: w.cacheRatio / 100
          }
        )
      ] }),
      S && /* @__PURE__ */ c.jsxs("section", { className: LI, "aria-labelledby": "run-detail-resume-title", children: [
        /* @__PURE__ */ c.jsxs("div", { className: $I, children: [
          /* @__PURE__ */ c.jsx("h2", { id: "run-detail-resume-title", className: UI, children: w.failed > 0 ? `${w.failed} line${w.failed === 1 ? "" : "s"} did not complete` : "Run was interrupted before completion" }),
          /* @__PURE__ */ c.jsx("p", { className: II, children: "Resume picks up where the last attempt left off — completed audio is re-used from cache." })
        ] }),
        /* @__PURE__ */ c.jsx(Xe, { size: "lg", disabled: o, onClick: () => void E(), children: o ? "Resuming…" : w.failed > 0 ? "Rerun failed lines" : "Resume run" }),
        f && /* @__PURE__ */ c.jsx("p", { className: BI, role: "alert", children: f })
      ] }),
      /* @__PURE__ */ c.jsxs(qa, { "aria-labelledby": "run-detail-utterances", children: [
        /* @__PURE__ */ c.jsxs(JT, { children: [
          /* @__PURE__ */ c.jsx("h2", { id: "run-detail-utterances", className: ts, children: "01 / Utterances" }),
          w.completed > 0 && /* @__PURE__ */ c.jsxs("span", { className: VI, children: [
            /* @__PURE__ */ c.jsx("span", { className: qI, children: w.cached }),
            "/",
            w.completed,
            " from cache"
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("ul", { className: HI, children: s.utterances.map((C) => {
          const P = y === C.utteranceId, K = C.status === "completed" && C.audioArtifactRef !== null && C.audioArtifactRef !== void 0, J = C.derivedArtifactRef ?? C.audioArtifactRef ?? null, D = J ? `/api/v1/artifacts/${encodeURIComponent(J)}/download` : "", B = (C.derivedArtifactRef ?? null) !== null;
          return /* @__PURE__ */ c.jsxs("li", { className: PI, children: [
            /* @__PURE__ */ c.jsxs("div", { className: FI, children: [
              /* @__PURE__ */ c.jsxs("span", { className: YI, children: [
                "#",
                C.globalIndex.toString().padStart(3, "0")
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: KI, title: C.characterDisplay, children: C.characterDisplay }),
              /* @__PURE__ */ c.jsx("span", { className: XI, title: C.text, children: C.text }),
              /* @__PURE__ */ c.jsxs("span", { className: QI, children: [
                C.cacheHit && /* @__PURE__ */ c.jsx("span", { className: ZI, children: "cached" }),
                B && /* @__PURE__ */ c.jsx("span", { className: GI, children: "edited" }),
                C.durationMs ? /* @__PURE__ */ c.jsx("span", { children: uB(C.durationMs) }) : null,
                /* @__PURE__ */ c.jsx(Tr, { tone: hB(C.status), children: C.status }),
                K && /* @__PURE__ */ c.jsx(
                  Xe,
                  {
                    variant: "ghost",
                    size: "xs",
                    onClick: () => M(C.utteranceId),
                    "aria-expanded": P,
                    "aria-label": P ? "Close segment editor" : "Edit segment",
                    children: P ? "Close" : "Edit"
                  }
                )
              ] })
            ] }),
            P && D && s.deploymentId && /* @__PURE__ */ c.jsx(
              bI,
              {
                deploymentId: s.deploymentId,
                runId: s.runId,
                utterance: C,
                audioUrl: D,
                onApplied: (z) => O(C.utteranceId, z),
                onError: R,
                onCancel: T
              }
            )
          ] }, C.utteranceId);
        }) })
      ] }),
      iB(s, j)
    ] }),
    b && /* @__PURE__ */ c.jsx(
      "div",
      {
        className: nB,
        role: b.severity === "error" ? "alert" : "status",
        "aria-live": b.severity === "error" ? "assertive" : "polite",
        children: b.message
      }
    )
  ] });
}
function iB(t, a) {
  if (!t.exportArtifactRef && !a) return null;
  const i = !!t.exportArtifactRef ? "Edits since last export" : "Edits pending export";
  return /* @__PURE__ */ c.jsx("div", { className: JI, children: a ? /* @__PURE__ */ c.jsxs("div", { className: eB, children: [
    /* @__PURE__ */ c.jsx("p", { className: tB, children: i }),
    /* @__PURE__ */ c.jsxs(
      Xe,
      {
        variant: "secondary",
        size: "md",
        disabled: !0,
        "aria-disabled": "true",
        title: "Rebuild required (backend rebuild endpoint pending)",
        children: [
          "Rebuild required ",
          /* @__PURE__ */ c.jsx("span", { className: Bx, children: "↻" })
        ]
      }
    )
  ] }) : t.exportArtifactRef ? /* @__PURE__ */ c.jsxs(
    "a",
    {
      href: `/api/v1/artifacts/${t.exportArtifactRef}/download`,
      download: !0,
      className: WI,
      children: [
        "Download ZIP ",
        /* @__PURE__ */ c.jsx("span", { className: Bx, children: "↓" })
      ]
    }
  ) : null });
}
function lB(t, a, s) {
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
function pc({ label: t, value: a, mono: s, progress: i }) {
  const o = i !== void 0 ? Math.min(1, Math.max(0, i)) : void 0;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: AI,
      style: o !== void 0 ? { "--progress": String(o) } : void 0,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: kI, children: t }),
        /* @__PURE__ */ c.jsx("span", { className: s ? zI : DI, children: a }),
        o !== void 0 && /* @__PURE__ */ c.jsx("span", { className: OI, "aria-hidden": "true" })
      ]
    }
  );
}
function oB(t) {
  const a = t.utterances.length, s = t.utterances.filter((f) => f.status === "completed").length, i = t.utterances.filter(
    (f) => f.status === "failed" || f.status === "cancelled"
  ).length, o = t.utterances.filter((f) => f.cacheHit).length, u = s > 0 ? Math.round(o / s * 100) : 0;
  return { total: a, completed: s, failed: i, cached: o, cacheRatio: u };
}
function cB(t) {
  switch (t) {
    case "test_line":
      return "Test line";
    case "resume":
      return "Resumed run";
    default:
      return "Batch run";
  }
}
function uB(t) {
  return t < 1e3 ? `${t} ms` : `${(t / 1e3).toFixed(t < 1e4 ? 2 : 1)} s`;
}
function dB(t) {
  return t instanceof is ? `${t.category}: ${t.message}` : t instanceof Error ? t.message : "Unexpected error";
}
function fB(t) {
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
function hB(t) {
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
var mB = "pcphqj2", pB = "pcphqj3", gB = "pcphqj4", vB = "pcphqj5", yB = "pcphqj6", bB = "pcphqj7", xB = "pcphqj8", SB = "pcphqj9", wB = "pcphqja", Vx = "pcphqjb", jB = "pcphqjc", EB = "pcphqjd", NB = "pcphqje pcphqjd", CB = "pcphqjf", TB = "pcphqjg", _B = "pcphqjh", RB = "pcphqji", MB = "pcphqjj pcphqji", AB = "pcphqjk pcphqji", kB = "pcphqjl pcphqji", DB = "pcphqjm", ah = "pcphqjn", rh = "pcphqjo";
function zB() {
  const [t, a] = g.useState(null), [s, i] = g.useState(null);
  return g.useEffect(() => {
    let o = !1;
    const u = async () => {
      try {
        const m = await vt("/runtime/queue");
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
  }, []), /* @__PURE__ */ c.jsx("main", { className: mB, children: /* @__PURE__ */ c.jsxs("div", { className: pB, children: [
    /* @__PURE__ */ c.jsxs("header", { className: gB, children: [
      /* @__PURE__ */ c.jsx("p", { className: vB, children: "EmotionTTS · Runtime queue" }),
      /* @__PURE__ */ c.jsxs("div", { className: yB, children: [
        /* @__PURE__ */ c.jsx("h1", { className: bB, children: "Queue" }),
        /* @__PURE__ */ c.jsx("span", { className: xB, children: "live · 3 s" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: SB, children: "Work in flight on this host's backend lease. Position 1 is running now; the rest are waiting for GPU. Polls every three seconds." })
    ] }),
    s ? /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: s }) : t === null ? null : t.length === 0 ? /* @__PURE__ */ c.jsx(qa, { density: "compact", children: /* @__PURE__ */ c.jsx(Zc, { title: "Queue is quiet.", hint: "Recipe → Generate" }) }) : /* @__PURE__ */ c.jsxs(qa, { density: "compact", "aria-labelledby": "runtime-queue-section", children: [
      /* @__PURE__ */ c.jsx("h2", { id: "runtime-queue-section", className: ts, children: "01 / In flight" }),
      /* @__PURE__ */ c.jsx("ul", { className: wB, children: t.map((o) => {
        const u = o.position === 1;
        return /* @__PURE__ */ c.jsxs(
          "li",
          {
            className: u ? `${Vx} ${jB}` : Vx,
            children: [
              /* @__PURE__ */ c.jsx("span", { className: u ? NB : EB, children: o.position }),
              /* @__PURE__ */ c.jsxs("span", { className: CB, children: [
                /* @__PURE__ */ c.jsx("span", { className: TB, children: o.deploymentName ?? o.deploymentId }),
                /* @__PURE__ */ c.jsx("span", { className: _B, children: o.runId })
              ] }),
              /* @__PURE__ */ c.jsx("span", { className: OB(o.kind), children: LB(o.kind) }),
              /* @__PURE__ */ c.jsx("span", { className: DB, children: o.etaSeconds !== void 0 && o.etaSeconds !== null ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx("span", { className: ah, children: $B(o.etaSeconds) }),
                /* @__PURE__ */ c.jsx("span", { className: rh, children: "eta" })
              ] }) : o.utteranceTotal !== void 0 && o.utteranceTotal !== null ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx("span", { className: ah, children: o.utteranceTotal }),
                /* @__PURE__ */ c.jsx("span", { className: rh, children: "lines" })
              ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx("span", { className: ah, children: "—" }),
                /* @__PURE__ */ c.jsx("span", { className: rh, children: "pending" })
              ] }) })
            ]
          },
          o.runId
        );
      }) })
    ] })
  ] }) });
}
function OB(t) {
  switch (t) {
    case "batch":
      return MB;
    case "test_line":
      return AB;
    case "resume":
      return kB;
    default:
      return RB;
  }
}
function LB(t) {
  switch (t) {
    case "test_line":
      return "test line";
    default:
      return t;
  }
}
function $B(t) {
  if (t < 60) return `${t}s`;
  const a = Math.floor(t / 60), s = t % 60;
  return s === 0 ? `${a}m` : `${a}m ${s}s`;
}
function UB() {
  const { deploymentId: t, prefillCharacterName: a } = Rl(), s = ii(), [i, o] = g.useState(a), [u, f] = g.useState(""), [m, y] = g.useState("none"), [p, b] = g.useState(!1), [v, w] = g.useState(null), S = g.useRef(null);
  g.useEffect(() => {
    S.current?.scrollIntoView({ behavior: "smooth", block: "center" }), S.current?.focus();
  }, []);
  const j = async (E) => {
    E.preventDefault(), b(!0), w(null);
    try {
      await rm(t, {
        characterName: i,
        speakerVoiceAssetId: u,
        defaultEmotionMode: m
      }), s(`/${t}/recipe`);
    } catch (M) {
      w(M instanceof Error ? M.message : "failed");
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
            ref: S,
            value: i,
            onChange: (E) => o(E.currentTarget.value),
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
            onChange: (E) => f(E.currentTarget.value),
            required: !0
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("label", { children: [
        "Emotion mode",
        /* @__PURE__ */ c.jsxs("select", { value: m, onChange: (E) => y(E.currentTarget.value), children: [
          /* @__PURE__ */ c.jsx("option", { value: "none", children: "None" }),
          /* @__PURE__ */ c.jsx("option", { value: "audio_ref", children: "Audio ref" }),
          /* @__PURE__ */ c.jsx("option", { value: "vector_preset", children: "Vector preset" }),
          /* @__PURE__ */ c.jsx("option", { value: "qwen_template", children: "Qwen template" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(Xe, { type: "submit", variant: "primary", disabled: p, children: "Save mapping" }),
      v && /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: v })
    ] })
  ] });
}
var IB = "_1oor31e0", BB = "_1oor31e1", VB = "_1oor31e2", qB = "_1oor31e3", HB = "_1oor31e4", FB = "_1oor31e5", PB = "_1oor31e6", GB = "_1oor31e7", YB = "_1oor31e8";
const KB = 8;
function XB(t) {
  const { entries: a, loading: s, error: i } = t;
  return /* @__PURE__ */ c.jsxs("div", { className: IB, "aria-busy": !!s, children: [
    i && /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: i }),
    s && !i && /* @__PURE__ */ c.jsx("div", { className: YB, "aria-live": "polite", children: "Loading edit history…" }),
    !s && !i && a.length === 0 && /* @__PURE__ */ c.jsx("div", { className: GB, children: "No edits yet" }),
    !s && !i && a.length > 0 && /* @__PURE__ */ c.jsx("ul", { className: BB, children: a.map((o) => /* @__PURE__ */ c.jsxs("li", { className: VB, children: [
      /* @__PURE__ */ c.jsx("span", { className: qB, children: ZB(o.recorded_at) }),
      /* @__PURE__ */ c.jsx("span", { className: HB, children: o.operation_count === 0 ? "cleared" : `${o.operation_count} op${o.operation_count === 1 ? "" : "s"}` }),
      /* @__PURE__ */ c.jsx("span", { className: FB, title: o.digest_after, children: QB(o.digest_after) }),
      /* @__PURE__ */ c.jsx("span", { className: PB, children: o.actor })
    ] }, o.entry_id)) })
  ] });
}
function QB(t) {
  return t ? `${t.slice(0, KB)}…` : "—";
}
function ZB(t) {
  const a = new Date(t);
  return Number.isNaN(a.getTime()) ? t : a.toLocaleString();
}
var qx = "_1c63kaw0", JB = "_1c63kaw1", WB = "_1c63kaw2", e9 = "_1c63kaw3", t9 = "_1c63kaw4", n9 = "_1c63kaw5", a9 = "_1c63kaw6";
function r9({ chain: t, onRemoveOp: a }) {
  return t.ops.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: qx, "data-testid": "edit-chain-list-empty", children: /* @__PURE__ */ c.jsx("span", { className: JB, children: "No edits yet" }) }) : /* @__PURE__ */ c.jsx("ol", { className: qx, "data-testid": "edit-chain-list", children: t.ops.map((s, i) => /* @__PURE__ */ c.jsxs("li", { className: WB, children: [
    /* @__PURE__ */ c.jsxs("span", { className: e9, "aria-hidden": "true", children: [
      i + 1,
      "."
    ] }),
    /* @__PURE__ */ c.jsxs("span", { className: t9, children: [
      /* @__PURE__ */ c.jsx("span", { className: n9, children: Hx(s) }),
      /* @__PURE__ */ c.jsx("span", { className: a9, children: s9(s) })
    ] }),
    /* @__PURE__ */ c.jsx(
      Xe,
      {
        variant: "ghost",
        size: "xs",
        iconOnly: !0,
        onClick: () => a(s.id),
        "aria-label": `Remove ${Hx(s)} (position ${i + 1})`,
        title: "Remove operation",
        children: "×"
      }
    )
  ] }, s.id)) });
}
function Hx(t) {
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
function s9(t) {
  switch (t.mode) {
    case "trim":
    case "crop":
    case "mute":
      return `${Fx(t.start_ms)} → ${Fx(t.end_ms)}`;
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
      return `${sh(t.low_db)} / ${sh(t.mid_db)} / ${sh(t.high_db)}`;
    case "pitch_shift":
      return `${t.semitones >= 0 ? "+" : ""}${t.semitones.toFixed(1)} st`;
    case "silence_strip":
      return `${t.threshold_db.toFixed(0)} dB`;
    default:
      return "—";
  }
}
function sh(t) {
  return `${t >= 0 ? "+" : ""}${t.toFixed(0)}`;
}
function Fx(t) {
  return !Number.isFinite(t) || t < 0 ? "0.00s" : `${(t / 1e3).toFixed(2)}s`;
}
var gc = "_1o3ytop0", ih = "_1o3ytop1", Px = "_1o3ytop2", i9 = "_1o3ytop3", l9 = "_1o3ytop4", o9 = "_1o3ytop5", c9 = "_1o3ytop6", u9 = "_1o3ytop7", vc = "_1o3ytop8", d9 = "_1o3ytope", f9 = "_1o3ytopf", h9 = "_1o3ytopg", m9 = "_1o3ytoph", p9 = "_1o3ytopi", g9 = "_1o3ytopj", v9 = "_1t0zy2f0", y9 = "_1t0zy2f1", b9 = "_1t0zy2f2";
function x9({ content: t, children: a, delayMs: s = 350 }) {
  const [i, o] = g.useState(!1), u = g.useId(), f = g.useRef(null), m = g.useCallback(() => {
    f.current != null && (window.clearTimeout(f.current), f.current = null);
  }, []), y = g.useCallback(() => {
    m(), f.current = window.setTimeout(() => o(!0), s);
  }, [m, s]), p = g.useCallback(() => {
    m(), o(!1);
  }, [m]);
  if (g.useEffect(() => () => m(), [m]), g.useEffect(() => {
    if (!i) return;
    const v = (w) => {
      w.key === "Escape" && o(!1);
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
  return /* @__PURE__ */ c.jsxs("span", { className: v9, children: [
    g.cloneElement(a, b),
    i && /* @__PURE__ */ c.jsx("span", { role: "tooltip", id: u, className: b9, children: t })
  ] });
}
function yc({ label: t, content: a }) {
  return /* @__PURE__ */ c.jsx(x9, { content: a, children: /* @__PURE__ */ c.jsx("button", { type: "button", "aria-label": `What is ${t}?`, className: y9, children: "?" }) });
}
const Gx = -16;
function S9(t) {
  const {
    voiceAsset: a,
    deploymentId: s,
    affectedCharacterNames: i = [],
    onChainPersisted: o,
    onError: u
  } = t, f = a.durationMs ?? 0, m = g.useMemo(
    () => w9(a.audioArtifactRef),
    [a.audioArtifactRef]
  ), [y, p] = g.useState(() => lh(f)), [b, v] = g.useState(Wc), [w, S] = g.useState(!1), [j, E] = g.useState(null), [M, T] = g.useState(null), [O, R] = g.useState(!1), [C, P] = g.useState(!1), [K, J] = g.useState(!1), [D, B] = g.useState(null), [z, G] = g.useState([]), [ee, Q] = g.useState(null), [Z, ne] = g.useState([]), [A, $] = g.useState(!1), [U, te] = g.useState(null), [fe, k] = g.useState(0), ae = g.useRef(null), F = g.useRef(null), q = g.useRef(null), I = g.useRef(null), re = g.useRef(null), ue = g.useRef(0), ve = g.useMemo(
    () => y.ops.some((Ee) => Ee.mode === "normalize"),
    [y.ops]
  );
  g.useEffect(() => {
    const Ee = lh(f);
    p(Ee), v(Z1(Ee)), E(null), J(!1), G([]), Q(null), re.current = null;
  }, [a.voiceAssetId, f]);
  const _e = g.useCallback((Ee) => {
    v(Ee), p((De) => Q1(De, Ee));
  }, []);
  g.useEffect(() => {
    I.current?.abort();
    const Ee = new AbortController();
    return I.current = Ee, $(!0), te(null), jc(s, "voice_asset", a.voiceAssetId, 50, {
      signal: Ee.signal
    }).then((De) => {
      Ee.signal.aborted || ne(De.entries);
    }).catch((De) => {
      if (Ee.signal.aborted) return;
      const He = De instanceof Error ? De.message : "audit fetch failed";
      te(He);
    }).finally(() => {
      Ee.signal.aborted || $(!1);
    }), () => Ee.abort();
  }, [s, a.voiceAssetId, fe]), g.useEffect(() => () => {
    M && URL.revokeObjectURL(M);
  }, [M]), g.useEffect(() => () => {
    F.current?.abort(), q.current?.abort(), I.current?.abort();
  }, []);
  const st = y.ops.find((Ee) => Ee.mode === "trim"), Ce = y.ops.find((Ee) => Ee.mode === "normalize"), Ze = st?.start_ms ?? 0, $e = st?.end_ms ?? Math.max(1, f), Pe = g.useCallback((Ee, De) => {
    p(
      (He) => Yx(
        He,
        "trim",
        (Je) => ({
          ...Je,
          mode: "trim",
          start_ms: Math.max(0, Math.floor(Ee)),
          end_ms: Math.max(Math.floor(Ee) + 1, Math.floor(De))
        })
      )
    );
  }, []), sn = g.useCallback(
    (Ee) => Pe(Ee, $e),
    [$e, Pe]
  ), Ot = g.useCallback(
    (Ee) => Pe(Ze, Ee),
    [Ze, Pe]
  ), je = g.useCallback((Ee) => {
    p((De) => {
      const He = De.ops.filter((Je) => Je.mode !== "normalize");
      if (Ee) {
        const Je = {
          id: kn(),
          mode: "normalize",
          target_lufs: Gx
        };
        return { ...De, ops: [...He, Je] };
      }
      return { ...De, ops: He };
    });
  }, []), Ge = g.useCallback(
    (Ee) => {
      const De = y.ops.findIndex((dt) => dt.id === Ee);
      if (De === -1) return;
      const He = y.ops[De];
      if (!He) return;
      const Je = [...y.ops.slice(0, De), ...y.ops.slice(De + 1)];
      p({ ...y, ops: Je }), G((dt) => [...dt, { op: He, index: De }]);
    },
    [y]
  ), it = g.useCallback(() => {
    const Ee = z[z.length - 1];
    if (!Ee) return;
    const De = Math.min(Ee.index, y.ops.length), He = [...y.ops.slice(0, De), Ee.op, ...y.ops.slice(De)];
    p({ ...y, ops: He }), G(z.slice(0, -1));
  }, [y, z]), Ct = g.useCallback(() => {
    const Ee = U1(y, f);
    return Ee ? (E(Ee.message), !1) : (E(null), !0);
  }, [y, f]), Mt = g.useCallback(async () => {
    if (!Ct() || O) return;
    F.current?.abort();
    const Ee = new AbortController();
    F.current = Ee;
    const De = ++ue.current;
    P(!0);
    try {
      const He = await K_(a.voiceAssetId, s, y, {
        signal: Ee.signal
      });
      if (Ee.signal.aborted || De !== ue.current) return;
      M && URL.revokeObjectURL(M);
      const Je = URL.createObjectURL(He);
      T(Je), J(!0), requestAnimationFrame(() => ae.current?.play().catch(() => {
      }));
    } catch (He) {
      if (Ee.signal.aborted) return;
      const Je = He instanceof Error ? He.message : "preview failed";
      E(Je), u(Je);
    } finally {
      Ee.signal.aborted || P(!1);
    }
  }, [Ct, O, a.voiceAssetId, s, y, M, u]), Ye = g.useCallback(async () => {
    if (!Ct() || C || O) return;
    if (i.length > 1) {
      const De = i.join(", ");
      if (!window.confirm(
        `This voice asset is referenced by ${i.length} characters: ${De}.

Applying this edit chain will affect every line they speak in the next batch.

Continue?`
      )) return;
    }
    F.current?.abort(), q.current?.abort();
    const Ee = new AbortController();
    q.current = Ee, R(!0);
    try {
      const De = re.current ?? void 0, He = await $1(
        a.voiceAssetId,
        s,
        De ? { chain: y, digest_before: De } : { chain: y },
        { signal: Ee.signal }
      );
      if (Ee.signal.aborted) return;
      re.current = He.chain_digest, Q(He.chain_digest), E(null), B(He.measured_lufs ?? null), G([]), o(He), k((Je) => Je + 1);
    } catch (De) {
      if (Ee.signal.aborted) return;
      const He = De instanceof ni;
      De instanceof ni && (re.current = De.currentDigest || null);
      const Je = He ? "Edit chain has changed in another tab. Reload to continue." : De instanceof Error ? De.message : "apply failed";
      E(Je), u(Je);
    } finally {
      Ee.signal.aborted || R(!1);
    }
  }, [
    Ct,
    C,
    O,
    i,
    a.voiceAssetId,
    s,
    y,
    o,
    u
  ]), St = g.useCallback(() => {
    F.current?.abort(), p(lh(f)), E(null), B(null), J(!1), G([]), k((Ee) => Ee + 1), M && (URL.revokeObjectURL(M), T(null));
  }, [f, M]), ht = g.useCallback((Ee) => {
    p(
      (De) => Yx(
        De,
        "normalize",
        (He) => ({
          ...He,
          mode: "normalize",
          target_lufs: Ee
        })
      )
    );
  }, []);
  return /* @__PURE__ */ c.jsxs(Vw, { variant: "standalone", children: [
    /* @__PURE__ */ c.jsx(
      qw,
      {
        title: `Edit · ${a.displayName}`,
        meta: `Source · ${bc(f)}`
      }
    ),
    /* @__PURE__ */ c.jsx(
      Iw,
      {
        audioUrl: m,
        durationMs: Math.max(1, f),
        startMs: Ze,
        endMs: $e,
        onChangeStart: sn,
        onChangeEnd: Ot
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: gc, children: [
      /* @__PURE__ */ c.jsxs("span", { className: ih, children: [
        /* @__PURE__ */ c.jsx("span", { children: "Trim region" }),
        /* @__PURE__ */ c.jsx(
          yc,
          {
            label: "trim",
            content: "Cuts the start and end of the clip so only the middle plays. Non-destructive — drag the handles on the waveform to change it later, or remove the trim op entirely."
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: Px, children: [
        bc(Ze),
        " → ",
        bc($e),
        " · ",
        bc($e - Ze)
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: u9, children: [
      /* @__PURE__ */ c.jsxs("div", { className: vc, children: [
        /* @__PURE__ */ c.jsxs("span", { className: gc, children: [
          /* @__PURE__ */ c.jsxs("span", { className: ih, children: [
            /* @__PURE__ */ c.jsx("span", { children: "Normalize loudness" }),
            /* @__PURE__ */ c.jsx(
              yc,
              {
                label: "loudness normalization",
                content: "Rescales the whole clip so it lands on a target perceived loudness (LUFS — the broadcast / streaming standard). −16 LUFS is a comfortable spoken-word level; lower numbers are louder."
              }
            )
          ] }),
          ve && Ce && /* @__PURE__ */ c.jsxs("span", { className: d9, children: [
            "target ",
            Ce.target_lufs.toFixed(1),
            " LUFS",
            D !== null && ` · measured ${D.toFixed(1)}`
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(
          Ml,
          {
            checked: ve,
            onChange: je,
            "aria-label": "Toggle loudness normalization",
            label: `Target ${Gx.toFixed(0)} LUFS (broadcast-friendly)`
          }
        ),
        ve && Ce && /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "range",
            className: h9,
            min: -30,
            max: -6,
            step: 0.5,
            value: Ce.target_lufs,
            onChange: (Ee) => ht(Number(Ee.currentTarget.value)),
            "aria-label": "Target LUFS"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: vc, children: [
        /* @__PURE__ */ c.jsxs("span", { className: gc, children: [
          /* @__PURE__ */ c.jsxs("span", { className: ih, children: [
            /* @__PURE__ */ c.jsx("span", { children: "Operations" }),
            /* @__PURE__ */ c.jsx(
              yc,
              {
                label: "operations",
                content: "The ordered list of edits applied to this voice asset. They run top-to-bottom each time the clip is rendered. Click × on any row to remove it."
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx("span", { className: Px, children: y.ops.length })
        ] }),
        /* @__PURE__ */ c.jsx(r9, { chain: y, onRemoveOp: Ge })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: vc, children: [
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: i9,
            onClick: () => S((Ee) => !Ee),
            "aria-expanded": w,
            children: [
              /* @__PURE__ */ c.jsx("span", { className: l9, "aria-hidden": "true", children: w ? "▾" : "▸" }),
              /* @__PURE__ */ c.jsx("span", { children: "Advanced effects" }),
              /* @__PURE__ */ c.jsx("span", { className: o9, children: "gain · EQ · pitch · fade · silence trim" }),
              /* @__PURE__ */ c.jsx(
                yc,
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
        w && /* @__PURE__ */ c.jsx(
          cm,
          {
            state: b,
            onChange: _e,
            supportsSynthSpeed: !1
          }
        )
      ] }),
      ee && /* @__PURE__ */ c.jsx("div", { className: vc, children: /* @__PURE__ */ c.jsxs("span", { className: gc, children: [
        /* @__PURE__ */ c.jsx("span", { children: "Chain digest" }),
        /* @__PURE__ */ c.jsxs("span", { className: c9, title: ee, children: [
          ee.slice(0, 12),
          "…"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ c.jsxs(Hw, { children: [
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "secondary",
          onClick: () => void Mt(),
          disabled: C || O,
          loading: C,
          children: C ? "Rendering preview…" : "Preview"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          onClick: () => void Ye(),
          disabled: O || C,
          loading: O,
          children: O ? "Applying…" : "Apply"
        }
      ),
      /* @__PURE__ */ c.jsx(
        Xe,
        {
          variant: "ghost",
          onClick: St,
          disabled: O || C,
          children: "Reset"
        }
      ),
      z.length > 0 && /* @__PURE__ */ c.jsxs(
        Xe,
        {
          variant: "ghost",
          size: "sm",
          onClick: it,
          disabled: O || C,
          "data-testid": "undo-last-removal",
          "aria-label": "Undo last removal",
          children: [
            "Undo last removal (",
            z.length,
            ")"
          ]
        }
      ),
      K && /* @__PURE__ */ c.jsx(
        "span",
        {
          className: g9,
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
        ref: ae,
        src: M,
        controls: !0,
        className: f9,
        "aria-label": "Edit preview"
      }
    ),
    j && /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: j }),
    /* @__PURE__ */ c.jsxs("details", { className: m9, children: [
      /* @__PURE__ */ c.jsxs("summary", { className: p9, children: [
        "Edit history",
        Z.length > 0 ? ` · ${Z.length}` : ""
      ] }),
      /* @__PURE__ */ c.jsx(
        XB,
        {
          entries: Z,
          loading: A,
          error: U
        }
      )
    ] })
  ] });
}
function lh(t) {
  return t <= 0 ? { version: 1, ops: [] } : { version: 1, ops: [{
    id: kn(),
    mode: "trim",
    start_ms: 0,
    end_ms: t
  }] };
}
function Yx(t, a, s) {
  const i = t.ops.findIndex((u) => u.mode === a);
  if (i === -1) {
    const u = { id: kn(), mode: a };
    return { ...t, ops: [...t.ops, s(u)] };
  }
  const o = [...t.ops];
  return o[i] = s(o[i]), { ...t, ops: o };
}
function bc(t) {
  return !Number.isFinite(t) || t < 0 ? "0.0s" : t < 1e3 ? `${Math.round(t)} ms` : `${(Math.round(t / 100) / 10).toFixed(1)}s`;
}
function w9(t) {
  return t.startsWith("http://") || t.startsWith("https://") || t.startsWith("/") ? t : `/api/v1/artifacts/${encodeURIComponent(t)}`;
}
var j9 = "go9vi12", E9 = "go9vi13", N9 = "go9vi14", C9 = "go9vi15", T9 = "go9vi16", _9 = "go9vi17", R9 = "go9vi18", M9 = "go9vi19", A9 = "go9vi1a", k9 = "go9vi1b go9vi1a", D9 = "go9vi1c", z9 = "go9vi1d", O9 = "go9vi1e", L9 = "go9vi1f", $9 = "go9vi1g", U9 = "go9vi1h", I9 = "go9vi1i", B9 = "go9vi1j", Kx = "go9vi1k", V9 = "go9vi1l", q9 = "go9vi1m", H9 = "go9vi1n", Pc = "go9vi1o", F9 = "go9vi1q", P9 = "go9vi1r go9vi1q", G9 = "go9vi1s go9vi1q", Y9 = "go9vi1t", K9 = "go9vi1u", X9 = "go9vi1v", Q9 = "go9vi1w", Fw = "go9vi1x", Z9 = "go9vi1y", J9 = "go9vi1z", W9 = "go9vi110 go9vi1o", e7 = "go9vi111", t7 = "go9vi112", n7 = "go9vi113", a7 = "go9vi114", r7 = "go9vi115", s7 = "go9vi116";
function i7() {
  const { deployment: t, mappings: a, voiceAssets: s } = Rl(), i = ii(), [o, u] = g.useState(a), [f, m] = g.useState(s), [y, p] = g.useState(
    a[0]?.mappingId ?? null
  ), [b, v] = g.useState(""), [w, S] = g.useState(null), [j, E] = g.useState(null), [M, T] = g.useState(null), [O, R] = g.useState(null), [C, P] = g.useState(0), K = g.useCallback(() => {
    i(`/${t.deploymentId}/recipe`);
  }, [i, t.deploymentId]), J = g.useCallback((q) => {
    R(q), window.setTimeout(() => {
      R((I) => I === q ? null : I);
    }, 1600);
  }, []), D = g.useMemo(() => {
    const q = /* @__PURE__ */ new Map();
    for (const I of f) q.set(I.voiceAssetId, I);
    return q;
  }, [f]), B = g.useMemo(() => {
    const q = b.trim().toLowerCase();
    return q ? o.filter((I) => I.characterName.toLowerCase().includes(q)) : o;
  }, [o, b]), z = g.useMemo(
    () => o.find((q) => q.mappingId === y) ?? null,
    [o, y]
  );
  g.useEffect(() => {
    u(a), m(s), p(a[0]?.mappingId ?? null);
  }, [a, s]), g.useEffect(() => {
    if (!j) return;
    const q = setTimeout(() => E(null), 2600);
    return () => clearTimeout(q);
  }, [j]);
  const G = g.useCallback(async () => {
    const q = await ti(t.deploymentId);
    m(q.voiceAssets);
  }, [t.deploymentId]), ee = g.useCallback(
    (q) => {
      u(
        (I) => I.map((re) => re.mappingId === y ? { ...re, ...q } : re)
      );
    },
    [y]
  ), Q = g.useCallback(
    async (q) => {
      if (!z) return;
      const I = z;
      try {
        const re = await Zs(t.deploymentId, z.mappingId, q);
        u((ue) => ue.map((ve) => ve.mappingId === re.mappingId ? re : ve)), Object.prototype.hasOwnProperty.call(q, "characterName") && J(re.mappingId);
      } catch (re) {
        u(
          (ue) => ue.map((ve) => ve.mappingId === I.mappingId ? I : ve)
        ), S(xr(re));
      }
    },
    [z, t.deploymentId, J]
  ), Z = g.useCallback(async () => {
    const q = f[0];
    if (!q) {
      S("Upload a voice asset first so the mapping has a speaker reference.");
      return;
    }
    try {
      const I = h7(o), re = await rm(t.deploymentId, {
        characterName: I,
        speakerVoiceAssetId: q.voiceAssetId
      });
      u((ue) => [...ue, re]), p(re.mappingId), P((ue) => ue + 1);
    } catch (I) {
      S(xr(I));
    }
  }, [t.deploymentId, f, o]), ne = g.useCallback(() => {
    z && T({ id: z.mappingId, name: z.characterName });
  }, [z]), A = g.useCallback(async () => {
    if (!M) return;
    const { id: q, name: I } = M;
    T(null);
    try {
      await z1(t.deploymentId, q), u((re) => re.filter((ue) => ue.mappingId !== q)), p(null), E(`Mapping for ${I} deactivated.`);
    } catch (re) {
      S(xr(re));
    }
  }, [t.deploymentId, M]), $ = g.useCallback(
    async (q, I, re) => {
      try {
        const ue = await Ac(t.deploymentId, q, I, re);
        return m((ve) => [ue, ...ve]), E(`${ue.displayName} uploaded.`), ue;
      } catch (ue) {
        return S(xr(ue)), null;
      }
    },
    [t.deploymentId]
  ), U = g.useCallback(async () => {
    try {
      const q = await kT(t.deploymentId);
      y7(q, `${t.deploymentId}-mappings.json`), E("Mappings exported to JSON.");
    } catch (q) {
      S(xr(q));
    }
  }, [t.deploymentId]), te = g.useCallback(
    async (q, I) => {
      try {
        const re = await DT(
          t.deploymentId,
          q.mappings,
          I
        );
        E(
          `Imported ${re.created.length} • skipped ${re.skipped.length} • replaced ${re.replaced.length}.`
        );
        const ue = await ti(t.deploymentId);
        m(ue.voiceAssets);
      } catch (re) {
        S(xr(re));
      }
    },
    [t.deploymentId]
  ), fe = g.useCallback(
    async (q) => {
      if (await G(), z && q.chain_digest)
        try {
          const I = await Zs(t.deploymentId, z.mappingId, {
            voiceAssetChainDigest: q.chain_digest
          });
          u(
            (re) => re.map((ue) => ue.mappingId === I.mappingId ? I : ue)
          );
        } catch (I) {
          S(xr(I));
        }
      E("Edit applied.");
    },
    [G, z, t.deploymentId]
  ), k = g.useCallback((q) => {
    S(q);
  }, []), ae = g.useCallback(
    async (q, I) => {
      if (!z) return null;
      const re = q.trim() || `[${z.characterName}] This is a test of the voice.`;
      try {
        return { runId: (await BT(t.deploymentId, {
          line: re,
          outputFormat: I
        })).runId };
      } catch (ue) {
        return S(xr(ue)), null;
      }
    },
    [t.deploymentId, z]
  ), F = f.length === 1 ? "voice" : "voices";
  return /* @__PURE__ */ c.jsxs("div", { className: j9, children: [
    /* @__PURE__ */ c.jsxs("aside", { className: E9, "aria-labelledby": "mapping-sidebar-heading", children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          className: N9,
          onClick: K,
          children: "← Back to recipe"
        }
      ),
      /* @__PURE__ */ c.jsxs("header", { className: C9, children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h1", { id: "mapping-sidebar-heading", className: T9, children: "Cast" }),
          /* @__PURE__ */ c.jsxs("span", { className: _9, children: [
            o.length,
            " active · ",
            f.length,
            " ",
            F
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(Xe, { variant: "primary", size: "sm", onClick: Z, children: "+ Add" })
      ] }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "search",
          className: R9,
          placeholder: "Search characters",
          value: b,
          onChange: (q) => v(q.currentTarget.value),
          "aria-label": "Search characters"
        }
      ),
      /* @__PURE__ */ c.jsx(f7, { onExport: U, onImport: te, onParseError: S }),
      /* @__PURE__ */ c.jsx("div", { className: M9, children: B.length === 0 ? /* @__PURE__ */ c.jsx(
        Zc,
        {
          title: "No mappings yet.",
          hint: "Click + Add to create one."
        }
      ) : B.map((q) => {
        const I = D.get(q.speakerVoiceAssetId), re = q.mappingId === y;
        return /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            className: re ? k9 : A9,
            onClick: () => p(q.mappingId),
            "aria-pressed": re,
            "data-testid": "mapping-row",
            children: [
              /* @__PURE__ */ c.jsx("span", { className: D9, "aria-hidden": "true", children: m7(q.characterName) }),
              /* @__PURE__ */ c.jsxs("span", { className: z9, children: [
                /* @__PURE__ */ c.jsx("span", { className: O9, children: q.characterName }),
                /* @__PURE__ */ c.jsx("span", { className: L9, children: I?.displayName ?? "no voice" })
              ] })
            ]
          },
          q.mappingId
        );
      }) })
    ] }),
    /* @__PURE__ */ c.jsxs("section", { className: $9, "aria-label": "Mapping detail", children: [
      /* @__PURE__ */ c.jsx(Am, { features: Om, children: /* @__PURE__ */ c.jsx(gw, { children: j && /* @__PURE__ */ c.jsx(
        zm.div,
        {
          className: Z9,
          initial: { opacity: 0, y: -6 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -6 },
          role: "status",
          children: j
        },
        j
      ) }) }),
      w && /* @__PURE__ */ c.jsx(Hn, { severity: "error", children: w }),
      M && /* @__PURE__ */ c.jsxs(Hn, { severity: "warning", children: [
        /* @__PURE__ */ c.jsxs("span", { style: { flex: 1 }, children: [
          "Deactivate mapping for ",
          M.name,
          "?"
        ] }),
        /* @__PURE__ */ c.jsx(Xe, { variant: "danger", size: "sm", onClick: () => void A(), children: "Delete" }),
        /* @__PURE__ */ c.jsx(Xe, { variant: "ghost", size: "sm", onClick: () => T(null), children: "Cancel" })
      ] }),
      z ? /* @__PURE__ */ c.jsx(
        o7,
        {
          deploymentId: t.deploymentId,
          mapping: z,
          voiceAssets: f,
          allMappings: o,
          onNameChange: (q) => {
            ee({ characterName: q });
          },
          onNameSave: (q) => {
            const I = q.trim();
            I && Q({ characterName: I });
          },
          savedHint: O === z.mappingId,
          autoFocusNonce: C,
          onSpeakerChange: (q) => {
            ee({ speakerVoiceAssetId: q }), Q({ speakerVoiceAssetId: q });
          },
          onDelete: ne,
          onUploadVoice: async (q, I, re) => {
            const ue = await $(q, I, re);
            return ue && re === "speaker" && (ee({ speakerVoiceAssetId: ue.voiceAssetId }), Q({ speakerVoiceAssetId: ue.voiceAssetId })), await G(), ue;
          },
          onTestLine: ae,
          onEditChainPersisted: fe,
          onEditError: k
        },
        z.mappingId
      ) : /* @__PURE__ */ c.jsx(
        l7,
        {
          voiceCount: f.length,
          onUploadVoice: async (q) => {
            await $(q, q.name.replace(/\..+$/, ""), "speaker");
          }
        }
      )
    ] })
  ] });
}
function l7({ voiceCount: t, onUploadVoice: a }) {
  return t === 0 ? /* @__PURE__ */ c.jsxs(qa, { density: "airy", elevation: "raised", "aria-labelledby": "onboarding-heading", children: [
    /* @__PURE__ */ c.jsxs("div", { className: n7, children: [
      /* @__PURE__ */ c.jsx("p", { className: ts, children: "01 / Onboarding" }),
      /* @__PURE__ */ c.jsx("h2", { id: "onboarding-heading", className: a7, children: "Upload your first voice" }),
      /* @__PURE__ */ c.jsxs("p", { className: r7, children: [
        "EmotionTTS clones the voice from a short audio sample (5–30 s clean mp3 or wav). Drop one in below, then click ",
        /* @__PURE__ */ c.jsx("strong", { children: "+ Add" }),
        " on the left to map a character to it."
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      Pw,
      {
        label: "Drop or click to upload your first voice (mp3 / wav)",
        onFile: async (s) => (await a(s), null)
      }
    )
  ] }) : /* @__PURE__ */ c.jsx(qa, { density: "airy", children: /* @__PURE__ */ c.jsx(
    Zc,
    {
      title: "No character selected.",
      hint: "Pick one on the left or + Add"
    }
  ) });
}
function o7(t) {
  const { mapping: a, voiceAssets: s, allMappings: i } = t, o = s.find((T) => T.voiceAssetId === a.speakerVoiceAssetId) ?? null, u = g.useMemo(
    () => i.filter(
      (T) => T.isActive && T.speakerVoiceAssetId === a.speakerVoiceAssetId
    ).map((T) => T.characterName),
    [i, a.speakerVoiceAssetId]
  ), [f, m] = g.useState(""), [y, p] = g.useState("mp3"), [b, v] = g.useState("idle"), [w, S] = g.useState(null), j = g.useRef(!1), E = g.useRef(null);
  g.useEffect(() => (j.current = !1, () => {
    j.current = !0;
  }), []), g.useEffect(() => {
    if (t.autoFocusNonce === 0) return;
    const T = E.current;
    T && (T.focus(), T.select());
  }, [t.autoFocusNonce]);
  const M = g.useCallback(async () => {
    j.current = !1, v("running"), S(null);
    const T = await t.onTestLine(f, y);
    if (j.current) return;
    if (!T) {
      v("error"), S("Failed to enqueue test-line run.");
      return;
    }
    const { runId: O } = T;
    for (let R = 0; R < 60; R += 1) {
      if (await new Promise((C) => setTimeout(C, 500)), j.current) return;
      try {
        const C = await sm(t.deploymentId, O);
        if (j.current) return;
        if (C.status === "completed") {
          v("done");
          return;
        }
        if (C.status === "failed" || C.status === "cancelled") {
          v("error"), S(`Run ${C.status}.`);
          return;
        }
      } catch (C) {
        if (j.current) return;
        v("error"), S(C instanceof Error ? C.message : "unknown error");
        return;
      }
    }
    j.current || (v("error"), S("test-line timed out after 30s"));
  }, [t.onTestLine, t.deploymentId, f, y]);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("header", { className: U9, children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("p", { className: ts, children: "Character" }),
        /* @__PURE__ */ c.jsx("h2", { className: I9, children: a.characterName })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: Fw, children: /* @__PURE__ */ c.jsx(Xe, { variant: "danger", size: "sm", onClick: t.onDelete, children: "Deactivate" }) })
    ] }),
    /* @__PURE__ */ c.jsxs(
      qa,
      {
        tone: "muted",
        density: "compact",
        elevation: "none",
        className: J9,
        "aria-label": "Test line synthesis",
        children: [
          /* @__PURE__ */ c.jsx(
            "input",
            {
              type: "text",
              className: W9,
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
              className: Pc,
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
            Xe,
            {
              variant: "primary",
              size: "sm",
              onClick: () => void M(),
              disabled: b === "running",
              children: b === "running" ? "Synthesising…" : "Test this line"
            }
          ),
          b === "done" && /* @__PURE__ */ c.jsx(Tr, { tone: "success", children: "Synthesised — see host logs for output path." }),
          b === "error" && w && /* @__PURE__ */ c.jsx(Tr, { tone: "danger", children: w })
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: B9, children: [
      /* @__PURE__ */ c.jsxs(qa, { density: "comfortable", "aria-labelledby": "identity-heading", children: [
        /* @__PURE__ */ c.jsx("h3", { id: "identity-heading", className: ts, children: "01 / Identity" }),
        /* @__PURE__ */ c.jsxs("label", { className: H9, children: [
          /* @__PURE__ */ c.jsxs("span", { className: V9, children: [
            /* @__PURE__ */ c.jsx("span", { className: Kx, children: "Character name" }),
            t.savedHint && /* @__PURE__ */ c.jsx(
              "span",
              {
                className: q9,
                role: "status",
                "aria-live": "polite",
                children: "✓ Saved"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              ref: E,
              className: Pc,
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
      /* @__PURE__ */ c.jsxs(qa, { density: "comfortable", "aria-labelledby": "voice-heading", children: [
        /* @__PURE__ */ c.jsx("h3", { id: "voice-heading", className: ts, children: "02 / Voice Reference" }),
        /* @__PURE__ */ c.jsx("span", { className: Kx, children: "Speaker reference" }),
        /* @__PURE__ */ c.jsx(
          c7,
          {
            value: a.speakerVoiceAssetId,
            voices: s,
            onChange: t.onSpeakerChange
          }
        ),
        o && /* @__PURE__ */ c.jsx(u7, { voice: o }),
        /* @__PURE__ */ c.jsx(
          Pw,
          {
            label: o ? "Replace speaker audio" : "Drop or click to upload speaker audio",
            onFile: (T) => t.onUploadVoice(T, T.name.replace(/\..+$/, ""), "speaker")
          }
        ),
        o && /* @__PURE__ */ c.jsx(
          S9,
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
function c7({
  value: t,
  voices: a,
  onChange: s
}) {
  return /* @__PURE__ */ c.jsxs(
    "select",
    {
      className: Pc,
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
function u7({ voice: t }) {
  const a = p7(t.durationMs ?? null);
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { className: Y9, children: [
      /* @__PURE__ */ c.jsx("span", { children: t.displayName }),
      /* @__PURE__ */ c.jsx("span", { children: t.kind }),
      t.durationMs != null && /* @__PURE__ */ c.jsx("span", { children: g7(t.durationMs) }),
      t.sampleRate && /* @__PURE__ */ c.jsxs("span", { children: [
        t.sampleRate,
        " Hz"
      ] })
    ] }),
    t.durationMs != null && /* @__PURE__ */ c.jsxs("div", { className: K9, children: [
      /* @__PURE__ */ c.jsx("div", { className: X9, children: /* @__PURE__ */ c.jsx(Am, { features: Om, children: /* @__PURE__ */ c.jsx(
        zm.div,
        {
          className: Q9,
          initial: { width: 0 },
          animate: {
            width: `${Math.min(100, t.durationMs / 6e4 * 100)}%`
          },
          transition: { duration: 0.35 }
        }
      ) }) }),
      a && /* @__PURE__ */ c.jsx(Tr, { tone: a.level === "warn" ? "warning" : "danger", children: a.message })
    ] }),
    /* @__PURE__ */ c.jsx(d7, { seed: t.contentSha256 })
  ] });
}
function d7({ seed: t }) {
  const a = g.useMemo(() => v7(t, 48), [t]);
  return /* @__PURE__ */ c.jsx("div", { className: e7, "aria-hidden": "true", children: a.map((s, i) => /* @__PURE__ */ c.jsx(
    "span",
    {
      className: t7,
      style: { height: `${Math.max(6, s * 100)}%` }
    },
    `${t}-${i}`
  )) });
}
function Pw({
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
      className: o ? G9 : s ? P9 : F9,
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
function f7({
  onExport: t,
  onImport: a,
  onParseError: s
}) {
  const [i, o] = g.useState("error"), u = g.useRef(null);
  return /* @__PURE__ */ c.jsxs("div", { className: Fw, children: [
    /* @__PURE__ */ c.jsx(Xe, { variant: "secondary", size: "sm", onClick: t, children: "Export JSON" }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        ref: u,
        type: "file",
        accept: "application/json,.json",
        className: s7,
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
    /* @__PURE__ */ c.jsx(Xe, { variant: "secondary", size: "sm", onClick: () => u.current?.click(), children: "Import JSON" }),
    /* @__PURE__ */ c.jsxs(
      "select",
      {
        className: Pc,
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
function h7(t) {
  const a = new Set(t.map((i) => i.characterName.toLowerCase()));
  let s = 1;
  for (; a.has(`character ${s}`); ) s += 1;
  return `Character ${s}`;
}
function m7(t) {
  const a = t.trim().charAt(0);
  return a ? a.toUpperCase() : "?";
}
function p7(t) {
  return t == null ? null : t < 1e3 ? { level: "danger", message: "Clip is under 1 s — IndexTTS needs more reference." } : t > 6e4 ? {
    level: "danger",
    message: "Over 60 s — IndexTTS works best with 10–30 s clips."
  } : t > 3e4 ? { level: "warn", message: "Over 30 s — consider trimming for faster encoding." } : null;
}
function g7(t) {
  return t < 1e3 ? `${t} ms` : `${Math.round(t / 100) / 10}s`;
}
function v7(t, a) {
  const s = [];
  for (let i = 0; i < a; i += 1) {
    const o = t.charCodeAt(i % t.length);
    s.push((o * 31 + i * 7) % 100 / 100);
  }
  return s;
}
function y7(t, a) {
  const s = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), i = URL.createObjectURL(s), o = document.createElement("a");
  o.href = i, o.download = a, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL(i);
}
function xr(t) {
  return t instanceof is || t instanceof Error ? t.message : "unknown error";
}
function b7() {
  return [
    {
      path: "/",
      loader: async () => {
        const { deployments: t } = await MT();
        return { deployments: t };
      },
      Component: g_
    },
    {
      path: "/:deploymentId",
      loader: async ({ params: t }) => {
        const a = Gs(t, "deploymentId");
        return $N(`/${a}/recipe`);
      }
    },
    {
      path: "/:deploymentId/recipe",
      loader: async ({ params: t }) => {
        const a = Gs(t, "deploymentId"), [s, { mappings: i }, { runs: o }] = await Promise.all([
          a0(a),
          r0(a),
          $T(a, { limit: 10 })
        ]);
        return { deployment: s, mappings: i, runs: o };
      },
      Component: QU
    },
    {
      path: "/:deploymentId/runs/:runId",
      loader: async ({ params: t }) => {
        const a = Gs(t, "deploymentId"), s = Gs(t, "runId");
        return { run: await sm(a, s) };
      },
      Component: sB
    },
    {
      path: "/:deploymentId/mappings",
      loader: async ({ params: t }) => {
        const a = Gs(t, "deploymentId"), [s, { mappings: i }, { voiceAssets: o }] = await Promise.all([
          a0(a),
          r0(a),
          ti(a)
        ]);
        return { deployment: s, mappings: i, voiceAssets: o };
      },
      Component: i7
    },
    {
      path: "/:deploymentId/mappings/new",
      loader: ({ params: t, request: a }) => {
        const s = Gs(t, "deploymentId"), i = new URL(a.url);
        return {
          deploymentId: s,
          prefillCharacterName: i.searchParams.get("character") ?? ""
        };
      },
      Component: UB
    },
    {
      path: "/runtime/queue",
      Component: zB
    }
  ];
}
function Gs(t, a) {
  const s = t[a];
  if (!s)
    throw new Response(`Missing path parameter: ${a}`, { status: 400 });
  return s;
}
const Xx = "ext-actions-request", x7 = "ext-actions-declare", S7 = "ext-action-state", Qx = "ext-action-invoke", Vh = "emotion-tts:navigate", Xs = "emotion-tts.run", Zx = "emotion-tts.mappings", w7 = 4e3;
function j7(t, a) {
  let s = null, i = !1;
  const o = () => {
    const j = s?.badge ?? "not_installed";
    return E7(j, i);
  }, u = () => ({
    primary: o(),
    secondary: {
      id: Zx,
      label: "Mappings",
      icon: "tune",
      tone: "secondary",
      tooltip: "Manage character → voice mappings"
    }
  }), f = () => {
    t.dispatchEvent(
      new CustomEvent(x7, {
        detail: { actions: u() },
        bubbles: !1
      })
    );
  }, m = () => {
    t.dispatchEvent(
      new CustomEvent(S7, {
        detail: { action: o() },
        bubbles: !1
      })
    );
  }, y = () => f(), p = (j) => {
    const E = j.detail?.id;
    E === Xs ? b() : E === Zx && t.dispatchEvent(
      new CustomEvent(Vh, {
        detail: { path: `/${a}/mappings` },
        bubbles: !1
      })
    );
  }, b = async () => {
    const j = s?.badge ?? "not_installed", E = j === "ready" || j === "running" || j === "starting";
    i = !0, m();
    try {
      E ? await p2() : await m2(g2(), G1(), a);
      try {
        s = await bl();
      } catch {
      }
    } catch {
    } finally {
      i = !1, m();
    }
  };
  t.addEventListener(Xx, y), t.addEventListener(Qx, p);
  let v = !1;
  const w = async () => {
    try {
      const j = await bl();
      if (v) return;
      s = j, m();
    } catch {
    }
  };
  w();
  const S = window.setInterval(() => void w(), w7);
  return f(), {
    dispose: () => {
      v = !0, window.clearInterval(S), t.removeEventListener(Xx, y), t.removeEventListener(Qx, p);
    }
  };
}
function E7(t, a) {
  const s = t === "ready" || t === "running" || t === "starting", i = t === "stopped" || t === "not_installed" || t === "failed";
  return a ? {
    id: Xs,
    label: s ? "Stopping…" : "Starting…",
    icon: s ? "stop" : "play_arrow",
    tone: "primary",
    state: "loading"
  } : t === "starting" || t === "installing" || t === "stopping" ? {
    id: Xs,
    label: H1(t),
    icon: "hourglass_top",
    tone: "primary",
    state: "loading"
  } : s ? {
    id: Xs,
    label: "Stop runtime",
    icon: "stop",
    tone: "primary",
    state: "idle",
    tooltip: "Stop the EmotionTTS worker"
  } : i ? {
    id: Xs,
    label: t === "not_installed" ? "Install / Start runtime" : "Start runtime",
    icon: "play_arrow",
    tone: "primary",
    state: "idle",
    tooltip: "Start the EmotionTTS worker for this deployment"
  } : {
    id: Xs,
    label: "Start runtime",
    icon: "play_arrow",
    tone: "primary",
    state: "idle"
  };
}
const qh = "emotion-tts-app", N7 = "ext-event", Jx = "emotion-tts-stylesheet", Wx = ["accent", "density", "card"];
function C7(t) {
  if (!(typeof document > "u" || !document.body))
    return document.body.dataset[t];
}
function T7() {
  if (typeof document > "u" || document.getElementById(Jx)) return;
  const t = new URL("./emotion-tts.css", import.meta.url).href, a = document.createElement("link");
  a.id = Jx, a.rel = "stylesheet", a.href = t, document.head.appendChild(a);
}
T7();
class _7 extends HTMLElement {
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
    this.root = oN.createRoot(this), this.syncTweaksFromBody(), this.observeBodyTweaks(), this.installNavigateListener(), this.paint(), this.refreshActionBridge();
  }
  attributeChangedCallback() {
    this.paint(), this.refreshActionBridge();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null, this.observer?.disconnect(), this.observer = null, this.actionBridge?.dispose(), this.actionBridge = null, this.actionBridgeDeploymentId = null, this.navigateListener && (this.removeEventListener(Vh, this.navigateListener), this.navigateListener = null), this.router = null;
  }
  refreshActionBridge() {
    const a = this.getAttribute("deployment-id");
    a && a !== this.actionBridgeDeploymentId ? (this.actionBridge?.dispose(), this.actionBridge = j7(this, a), this.actionBridgeDeploymentId = a) : !a && this.actionBridge && (this.actionBridge.dispose(), this.actionBridge = null, this.actionBridgeDeploymentId = null);
  }
  installNavigateListener() {
    if (this.navigateListener) return;
    const a = (s) => {
      const i = s.detail?.path;
      i && this.router && this.router.navigate(i);
    };
    this.navigateListener = a, this.addEventListener(Vh, a);
  }
  syncTweaksFromBody() {
    for (const a of Wx) {
      const s = C7(a);
      s === void 0 ? delete this.dataset[a] : this.dataset[a] !== s && (this.dataset[a] = s);
    }
  }
  observeBodyTweaks() {
    typeof MutationObserver > "u" || !document.body || (this.observer && this.observer.disconnect(), this.observer = new MutationObserver(() => this.syncTweaksFromBody()), this.observer.observe(document.body, {
      attributes: !0,
      attributeFilter: Wx.map((a) => `data-${a}`)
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
    const a = this.resolveInitialEntry(), s = FC(b7(), { initialEntries: [a] });
    this.router = s, this.root.render(
      /* @__PURE__ */ c.jsx(g.StrictMode, { children: /* @__PURE__ */ c.jsx(GC, { router: s }) })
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
      new CustomEvent(N7, {
        detail: { topic: a, payload: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
}
function R7() {
  typeof customElements > "u" || customElements.get(qh) || customElements.define(qh, _7);
}
typeof customElements < "u" && !customElements.get(qh) && R7();
export {
  R7 as register
};
//# sourceMappingURL=emotion-tts.js.map
