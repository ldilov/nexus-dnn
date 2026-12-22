function a1(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var eo = { exports: {} }, Ri = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ag;
function i1() {
  if (ag) return Ri;
  ag = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function c(o, d, h) {
    var g = null;
    if (h !== void 0 && (g = "" + h), d.key !== void 0 && (g = "" + d.key), "key" in d) {
      h = {};
      for (var v in d)
        v !== "key" && (h[v] = d[v]);
    } else h = d;
    return d = h.ref, {
      $$typeof: a,
      type: o,
      key: g,
      ref: d !== void 0 ? d : null,
      props: h
    };
  }
  return Ri.Fragment = i, Ri.jsx = c, Ri.jsxs = c, Ri;
}
var ig;
function s1() {
  return ig || (ig = 1, eo.exports = i1()), eo.exports;
}
var r = s1(), to = { exports: {} }, ue = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sg;
function u1() {
  if (sg) return ue;
  sg = 1;
  var a = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), h = Symbol.for("react.consumer"), g = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), N = Symbol.iterator;
  function w(_) {
    return _ === null || typeof _ != "object" ? null : (_ = N && _[N] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var H = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, O = Object.assign, $ = {};
  function K(_, L, k) {
    this.props = _, this.context = L, this.refs = $, this.updater = k || H;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(_, L) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, L, "setState");
  }, K.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = K.prototype;
  function F(_, L, k) {
    this.props = _, this.context = L, this.refs = $, this.updater = k || H;
  }
  var q = F.prototype = new Y();
  q.constructor = F, O(q, K.prototype), q.isPureReactComponent = !0;
  var P = Array.isArray;
  function ae() {
  }
  var G = { H: null, A: null, T: null, S: null }, te = Object.prototype.hasOwnProperty;
  function I(_, L, k) {
    var Q = k.ref;
    return {
      $$typeof: a,
      type: _,
      key: L,
      ref: Q !== void 0 ? Q : null,
      props: k
    };
  }
  function fe(_, L) {
    return I(_.type, L, _.props);
  }
  function V(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === a;
  }
  function me(_) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(k) {
      return L[k];
    });
  }
  var Fe = /\/+/g;
  function ne(_, L) {
    return typeof _ == "object" && _ !== null && _.key != null ? me("" + _.key) : L.toString(36);
  }
  function Ne(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(ae, ae) : (_.status = "pending", _.then(
          function(L) {
            _.status === "pending" && (_.status = "fulfilled", _.value = L);
          },
          function(L) {
            _.status === "pending" && (_.status = "rejected", _.reason = L);
          }
        )), _.status) {
          case "fulfilled":
            return _.value;
          case "rejected":
            throw _.reason;
        }
    }
    throw _;
  }
  function D(_, L, k, Q, ie) {
    var ce = typeof _;
    (ce === "undefined" || ce === "boolean") && (_ = null);
    var de = !1;
    if (_ === null) de = !0;
    else
      switch (ce) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case a:
            case i:
              de = !0;
              break;
            case x:
              return de = _._init, D(
                de(_._payload),
                L,
                k,
                Q,
                ie
              );
          }
      }
    if (de)
      return ie = ie(_), de = Q === "" ? "." + ne(_, 0) : Q, P(ie) ? (k = "", de != null && (k = de.replace(Fe, "$&/") + "/"), D(ie, L, k, "", function(Ln) {
        return Ln;
      })) : ie != null && (V(ie) && (ie = fe(
        ie,
        k + (ie.key == null || _ && _.key === ie.key ? "" : ("" + ie.key).replace(
          Fe,
          "$&/"
        ) + "/") + de
      )), L.push(ie)), 1;
    de = 0;
    var Je = Q === "" ? "." : Q + ":";
    if (P(_))
      for (var Ve = 0; Ve < _.length; Ve++)
        Q = _[Ve], ce = Je + ne(Q, Ve), de += D(
          Q,
          L,
          k,
          ce,
          ie
        );
    else if (Ve = w(_), typeof Ve == "function")
      for (_ = Ve.call(_), Ve = 0; !(Q = _.next()).done; )
        Q = Q.value, ce = Je + ne(Q, Ve++), de += D(
          Q,
          L,
          k,
          ce,
          ie
        );
    else if (ce === "object") {
      if (typeof _.then == "function")
        return D(
          Ne(_),
          L,
          k,
          Q,
          ie
        );
      throw L = String(_), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return de;
  }
  function X(_, L, k) {
    if (_ == null) return _;
    var Q = [], ie = 0;
    return D(_, Q, "", "", function(ce) {
      return L.call(k, ce, ie++);
    }), Q;
  }
  function ee(_) {
    if (_._status === -1) {
      var L = _._result;
      L = L(), L.then(
        function(k) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = k);
        },
        function(k) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = k);
        }
      ), _._status === -1 && (_._status = 0, _._result = L);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var Te = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  }, xe = {
    map: X,
    forEach: function(_, L, k) {
      X(
        _,
        function() {
          L.apply(this, arguments);
        },
        k
      );
    },
    count: function(_) {
      var L = 0;
      return X(_, function() {
        L++;
      }), L;
    },
    toArray: function(_) {
      return X(_, function(L) {
        return L;
      }) || [];
    },
    only: function(_) {
      if (!V(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return ue.Activity = T, ue.Children = xe, ue.Component = K, ue.Fragment = c, ue.Profiler = d, ue.PureComponent = F, ue.StrictMode = o, ue.Suspense = p, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, ue.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return G.H.useMemoCache(_);
    }
  }, ue.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, ue.cacheSignal = function() {
    return null;
  }, ue.cloneElement = function(_, L, k) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var Q = O({}, _.props), ie = _.key;
    if (L != null)
      for (ce in L.key !== void 0 && (ie = "" + L.key), L)
        !te.call(L, ce) || ce === "key" || ce === "__self" || ce === "__source" || ce === "ref" && L.ref === void 0 || (Q[ce] = L[ce]);
    var ce = arguments.length - 2;
    if (ce === 1) Q.children = k;
    else if (1 < ce) {
      for (var de = Array(ce), Je = 0; Je < ce; Je++)
        de[Je] = arguments[Je + 2];
      Q.children = de;
    }
    return I(_.type, ie, Q);
  }, ue.createContext = function(_) {
    return _ = {
      $$typeof: g,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, _.Provider = _, _.Consumer = {
      $$typeof: h,
      _context: _
    }, _;
  }, ue.createElement = function(_, L, k) {
    var Q, ie = {}, ce = null;
    if (L != null)
      for (Q in L.key !== void 0 && (ce = "" + L.key), L)
        te.call(L, Q) && Q !== "key" && Q !== "__self" && Q !== "__source" && (ie[Q] = L[Q]);
    var de = arguments.length - 2;
    if (de === 1) ie.children = k;
    else if (1 < de) {
      for (var Je = Array(de), Ve = 0; Ve < de; Ve++)
        Je[Ve] = arguments[Ve + 2];
      ie.children = Je;
    }
    if (_ && _.defaultProps)
      for (Q in de = _.defaultProps, de)
        ie[Q] === void 0 && (ie[Q] = de[Q]);
    return I(_, ce, ie);
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(_) {
    return { $$typeof: v, render: _ };
  }, ue.isValidElement = V, ue.lazy = function(_) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: _ },
      _init: ee
    };
  }, ue.memo = function(_, L) {
    return {
      $$typeof: y,
      type: _,
      compare: L === void 0 ? null : L
    };
  }, ue.startTransition = function(_) {
    var L = G.T, k = {};
    G.T = k;
    try {
      var Q = _(), ie = G.S;
      ie !== null && ie(k, Q), typeof Q == "object" && Q !== null && typeof Q.then == "function" && Q.then(ae, Te);
    } catch (ce) {
      Te(ce);
    } finally {
      L !== null && k.types !== null && (L.types = k.types), G.T = L;
    }
  }, ue.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, ue.use = function(_) {
    return G.H.use(_);
  }, ue.useActionState = function(_, L, k) {
    return G.H.useActionState(_, L, k);
  }, ue.useCallback = function(_, L) {
    return G.H.useCallback(_, L);
  }, ue.useContext = function(_) {
    return G.H.useContext(_);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(_, L) {
    return G.H.useDeferredValue(_, L);
  }, ue.useEffect = function(_, L) {
    return G.H.useEffect(_, L);
  }, ue.useEffectEvent = function(_) {
    return G.H.useEffectEvent(_);
  }, ue.useId = function() {
    return G.H.useId();
  }, ue.useImperativeHandle = function(_, L, k) {
    return G.H.useImperativeHandle(_, L, k);
  }, ue.useInsertionEffect = function(_, L) {
    return G.H.useInsertionEffect(_, L);
  }, ue.useLayoutEffect = function(_, L) {
    return G.H.useLayoutEffect(_, L);
  }, ue.useMemo = function(_, L) {
    return G.H.useMemo(_, L);
  }, ue.useOptimistic = function(_, L) {
    return G.H.useOptimistic(_, L);
  }, ue.useReducer = function(_, L, k) {
    return G.H.useReducer(_, L, k);
  }, ue.useRef = function(_) {
    return G.H.useRef(_);
  }, ue.useState = function(_) {
    return G.H.useState(_);
  }, ue.useSyncExternalStore = function(_, L, k) {
    return G.H.useSyncExternalStore(
      _,
      L,
      k
    );
  }, ue.useTransition = function() {
    return G.H.useTransition();
  }, ue.version = "19.2.6", ue;
}
var ug;
function Ru() {
  return ug || (ug = 1, to.exports = u1()), to.exports;
}
var j = Ru();
const Yo = /* @__PURE__ */ a1(j);
var no = { exports: {} }, Mi = {}, lo = { exports: {} }, ao = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cg;
function c1() {
  return cg || (cg = 1, (function(a) {
    function i(D, X) {
      var ee = D.length;
      D.push(X);
      e: for (; 0 < ee; ) {
        var Te = ee - 1 >>> 1, xe = D[Te];
        if (0 < d(xe, X))
          D[Te] = X, D[ee] = xe, ee = Te;
        else break e;
      }
    }
    function c(D) {
      return D.length === 0 ? null : D[0];
    }
    function o(D) {
      if (D.length === 0) return null;
      var X = D[0], ee = D.pop();
      if (ee !== X) {
        D[0] = ee;
        e: for (var Te = 0, xe = D.length, _ = xe >>> 1; Te < _; ) {
          var L = 2 * (Te + 1) - 1, k = D[L], Q = L + 1, ie = D[Q];
          if (0 > d(k, ee))
            Q < xe && 0 > d(ie, k) ? (D[Te] = ie, D[Q] = ee, Te = Q) : (D[Te] = k, D[L] = ee, Te = L);
          else if (Q < xe && 0 > d(ie, ee))
            D[Te] = ie, D[Q] = ee, Te = Q;
          else break e;
        }
      }
      return X;
    }
    function d(D, X) {
      var ee = D.sortIndex - X.sortIndex;
      return ee !== 0 ? ee : D.id - X.id;
    }
    if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      a.unstable_now = function() {
        return h.now();
      };
    } else {
      var g = Date, v = g.now();
      a.unstable_now = function() {
        return g.now() - v;
      };
    }
    var p = [], y = [], x = 1, T = null, N = 3, w = !1, H = !1, O = !1, $ = !1, K = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, F = typeof setImmediate < "u" ? setImmediate : null;
    function q(D) {
      for (var X = c(y); X !== null; ) {
        if (X.callback === null) o(y);
        else if (X.startTime <= D)
          o(y), X.sortIndex = X.expirationTime, i(p, X);
        else break;
        X = c(y);
      }
    }
    function P(D) {
      if (O = !1, q(D), !H)
        if (c(p) !== null)
          H = !0, ae || (ae = !0, me());
        else {
          var X = c(y);
          X !== null && Ne(P, X.startTime - D);
        }
    }
    var ae = !1, G = -1, te = 5, I = -1;
    function fe() {
      return $ ? !0 : !(a.unstable_now() - I < te);
    }
    function V() {
      if ($ = !1, ae) {
        var D = a.unstable_now();
        I = D;
        var X = !0;
        try {
          e: {
            H = !1, O && (O = !1, Y(G), G = -1), w = !0;
            var ee = N;
            try {
              t: {
                for (q(D), T = c(p); T !== null && !(T.expirationTime > D && fe()); ) {
                  var Te = T.callback;
                  if (typeof Te == "function") {
                    T.callback = null, N = T.priorityLevel;
                    var xe = Te(
                      T.expirationTime <= D
                    );
                    if (D = a.unstable_now(), typeof xe == "function") {
                      T.callback = xe, q(D), X = !0;
                      break t;
                    }
                    T === c(p) && o(p), q(D);
                  } else o(p);
                  T = c(p);
                }
                if (T !== null) X = !0;
                else {
                  var _ = c(y);
                  _ !== null && Ne(
                    P,
                    _.startTime - D
                  ), X = !1;
                }
              }
              break e;
            } finally {
              T = null, N = ee, w = !1;
            }
            X = void 0;
          }
        } finally {
          X ? me() : ae = !1;
        }
      }
    }
    var me;
    if (typeof F == "function")
      me = function() {
        F(V);
      };
    else if (typeof MessageChannel < "u") {
      var Fe = new MessageChannel(), ne = Fe.port2;
      Fe.port1.onmessage = V, me = function() {
        ne.postMessage(null);
      };
    } else
      me = function() {
        K(V, 0);
      };
    function Ne(D, X) {
      G = K(function() {
        D(a.unstable_now());
      }, X);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, a.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : te = 0 < D ? Math.floor(1e3 / D) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return N;
    }, a.unstable_next = function(D) {
      switch (N) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = N;
      }
      var ee = N;
      N = X;
      try {
        return D();
      } finally {
        N = ee;
      }
    }, a.unstable_requestPaint = function() {
      $ = !0;
    }, a.unstable_runWithPriority = function(D, X) {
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
        return X();
      } finally {
        N = ee;
      }
    }, a.unstable_scheduleCallback = function(D, X, ee) {
      var Te = a.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? Te + ee : Te) : ee = Te, D) {
        case 1:
          var xe = -1;
          break;
        case 2:
          xe = 250;
          break;
        case 5:
          xe = 1073741823;
          break;
        case 4:
          xe = 1e4;
          break;
        default:
          xe = 5e3;
      }
      return xe = ee + xe, D = {
        id: x++,
        callback: X,
        priorityLevel: D,
        startTime: ee,
        expirationTime: xe,
        sortIndex: -1
      }, ee > Te ? (D.sortIndex = ee, i(y, D), c(p) === null && D === c(y) && (O ? (Y(G), G = -1) : O = !0, Ne(P, ee - Te))) : (D.sortIndex = xe, i(p, D), H || w || (H = !0, ae || (ae = !0, me()))), D;
    }, a.unstable_shouldYield = fe, a.unstable_wrapCallback = function(D) {
      var X = N;
      return function() {
        var ee = N;
        N = X;
        try {
          return D.apply(this, arguments);
        } finally {
          N = ee;
        }
      };
    };
  })(ao)), ao;
}
var rg;
function r1() {
  return rg || (rg = 1, lo.exports = c1()), lo.exports;
}
var io = { exports: {} }, gt = {};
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
function o1() {
  if (og) return gt;
  og = 1;
  var a = Ru();
  function i(p) {
    var y = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        y += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + p + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var o = {
    d: {
      f: c,
      r: function() {
        throw Error(i(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal");
  function h(p, y, x) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: T == null ? null : "" + T,
      children: p,
      containerInfo: y,
      implementation: x
    };
  }
  var g = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(p, y) {
    if (p === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, gt.createPortal = function(p, y) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return h(p, y, null, x);
  }, gt.flushSync = function(p) {
    var y = g.T, x = o.p;
    try {
      if (g.T = null, o.p = 2, p) return p();
    } finally {
      g.T = y, o.p = x, o.d.f();
    }
  }, gt.preconnect = function(p, y) {
    typeof p == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, o.d.C(p, y));
  }, gt.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, gt.preinit = function(p, y) {
    if (typeof p == "string" && y && typeof y.as == "string") {
      var x = y.as, T = v(x, y.crossOrigin), N = typeof y.integrity == "string" ? y.integrity : void 0, w = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      x === "style" ? o.d.S(
        p,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: T,
          integrity: N,
          fetchPriority: w
        }
      ) : x === "script" && o.d.X(p, {
        crossOrigin: T,
        integrity: N,
        fetchPriority: w,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, gt.preinitModule = function(p, y) {
    if (typeof p == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var x = v(
            y.as,
            y.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: x,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0
          });
        }
      } else y == null && o.d.M(p);
  }, gt.preload = function(p, y) {
    if (typeof p == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var x = y.as, T = v(x, y.crossOrigin);
      o.d.L(p, x, {
        crossOrigin: T,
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
  }, gt.preloadModule = function(p, y) {
    if (typeof p == "string")
      if (y) {
        var x = v(y.as, y.crossOrigin);
        o.d.m(p, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: x,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0
        });
      } else o.d.m(p);
  }, gt.requestFormReset = function(p) {
    o.d.r(p);
  }, gt.unstable_batchedUpdates = function(p, y) {
    return p(y);
  }, gt.useFormState = function(p, y, x) {
    return g.H.useFormState(p, y, x);
  }, gt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, gt.version = "19.2.6", gt;
}
var fg;
function f1() {
  if (fg) return io.exports;
  fg = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), io.exports = o1(), io.exports;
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
var dg;
function d1() {
  if (dg) return Mi;
  dg = 1;
  var a = r1(), i = Ru(), c = f1();
  function o(e) {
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
  function h(e) {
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
  function g(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (h(e) !== e)
      throw Error(o(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = h(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, l = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var u = s.alternate;
      if (u === null) {
        if (l = s.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (s.child === u.child) {
        for (u = s.child; u; ) {
          if (u === n) return p(s), e;
          if (u === l) return p(s), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== l.return) n = s, l = u;
      else {
        for (var f = !1, m = s.child; m; ) {
          if (m === n) {
            f = !0, n = s, l = u;
            break;
          }
          if (m === l) {
            f = !0, l = s, n = u;
            break;
          }
          m = m.sibling;
        }
        if (!f) {
          for (m = u.child; m; ) {
            if (m === n) {
              f = !0, n = u, l = s;
              break;
            }
            if (m === l) {
              f = !0, l = u, n = s;
              break;
            }
            m = m.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (n.alternate !== l) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = x(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var T = Object.assign, N = Symbol.for("react.element"), w = Symbol.for("react.transitional.element"), H = Symbol.for("react.portal"), O = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), K = Symbol.for("react.profiler"), Y = Symbol.for("react.consumer"), F = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), G = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), fe = Symbol.for("react.memo_cache_sentinel"), V = Symbol.iterator;
  function me(e) {
    return e === null || typeof e != "object" ? null : (e = V && e[V] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Fe = Symbol.for("react.client.reference");
  function ne(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Fe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case O:
        return "Fragment";
      case K:
        return "Profiler";
      case $:
        return "StrictMode";
      case P:
        return "Suspense";
      case ae:
        return "SuspenseList";
      case I:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case H:
          return "Portal";
        case F:
          return e.displayName || "Context";
        case Y:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case G:
          return t = e.displayName || null, t !== null ? t : ne(e.type) || "Memo";
        case te:
          t = e._payload, e = e._init;
          try {
            return ne(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ne = Array.isArray, D = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Te = [], xe = -1;
  function _(e) {
    return { current: e };
  }
  function L(e) {
    0 > xe || (e.current = Te[xe], Te[xe] = null, xe--);
  }
  function k(e, t) {
    xe++, Te[xe] = e.current, e.current = t;
  }
  var Q = _(null), ie = _(null), ce = _(null), de = _(null);
  function Je(e, t) {
    switch (k(ce, t), k(ie, e), k(Q, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Rh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Rh(t), e = Mh(t, e);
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
    L(Q), k(Q, e);
  }
  function Ve() {
    L(Q), L(ie), L(ce);
  }
  function Ln(e) {
    e.memoizedState !== null && k(de, e);
    var t = Q.current, n = Mh(t, e.type);
    t !== n && (k(ie, e), k(Q, n));
  }
  function pl(e) {
    ie.current === e && (L(Q), L(ie)), de.current === e && (L(de), Ni._currentValue = ee);
  }
  var za, Ki;
  function Ct(e) {
    if (za === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        za = t && t[1] || "", Ki = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + za + e + Ki;
  }
  var Yl = !1;
  function Fi(e, t) {
    if (!e || Yl) return "";
    Yl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (C) {
                  var A = C;
                }
                Reflect.construct(e, [], B);
              } else {
                try {
                  B.call();
                } catch (C) {
                  A = C;
                }
                e.call(B.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (C) {
                A = C;
              }
              (B = e()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (C) {
            if (C && A && typeof C.stack == "string")
              return [C.stack, A.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), f = u[0], m = u[1];
      if (f && m) {
        var b = f.split(`
`), M = m.split(`
`);
        for (s = l = 0; l < b.length && !b[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < M.length && !M[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === b.length || s === M.length)
          for (l = b.length - 1, s = M.length - 1; 1 <= l && 0 <= s && b[l] !== M[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (b[l] !== M[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || b[l] !== M[s]) {
                  var z = `
` + b[l].replace(" at new ", " at ");
                  return e.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", e.displayName)), z;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      Yl = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Ct(n) : "";
  }
  function Oe(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ct(e.type);
      case 16:
        return Ct("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ct("Suspense Fallback") : Ct("Suspense");
      case 19:
        return Ct("SuspenseList");
      case 0:
      case 15:
        return Fi(e.type, !1);
      case 11:
        return Fi(e.type.render, !1);
      case 1:
        return Fi(e.type, !0);
      case 31:
        return Ct("Activity");
      default:
        return "";
    }
  }
  function Xe(e) {
    try {
      var t = "", n = null;
      do
        t += Oe(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var He = Object.prototype.hasOwnProperty, qe = a.unstable_scheduleCallback, yt = a.unstable_cancelCallback, bt = a.unstable_shouldYield, Ie = a.unstable_requestPaint, ke = a.unstable_now, vl = a.unstable_getCurrentPriorityLevel, Bn = a.unstable_ImmediatePriority, wa = a.unstable_UserBlockingPriority, yl = a.unstable_NormalPriority, xt = a.unstable_LowPriority, Yt = a.unstable_IdlePriority, Ua = a.log, Gu = a.unstable_setDisableYieldValue, dn = null, Ot = null;
  function Hn(e) {
    if (typeof Ua == "function" && Gu(e), Ot && typeof Ot.setStrictMode == "function")
      try {
        Ot.setStrictMode(dn, e);
      } catch {
      }
  }
  var Dt = Math.clz32 ? Math.clz32 : $v, Yv = Math.log, Xv = Math.LN2;
  function $v(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Yv(e) / Xv | 0) | 0;
  }
  var Ji = 256, Ii = 262144, Wi = 4194304;
  function bl(e) {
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
  function Pi(e, t, n) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, u = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var m = l & 134217727;
    return m !== 0 ? (l = m & ~u, l !== 0 ? s = bl(l) : (f &= m, f !== 0 ? s = bl(f) : n || (n = m & ~e, n !== 0 && (s = bl(n))))) : (m = l & ~u, m !== 0 ? s = bl(m) : f !== 0 ? s = bl(f) : n || (n = l & ~e, n !== 0 && (s = bl(n)))), s === 0 ? 0 : t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, n = t & -t, u >= n || u === 32 && (n & 4194048) !== 0) ? t : s;
  }
  function La(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Vv(e, t) {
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
  function cf() {
    var e = Wi;
    return Wi <<= 1, (Wi & 62914560) === 0 && (Wi = 4194304), e;
  }
  function Yu(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ba(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Qv(e, t, n, l, s, u) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var m = e.entanglements, b = e.expirationTimes, M = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var z = 31 - Dt(n), B = 1 << z;
      m[z] = 0, b[z] = -1;
      var A = M[z];
      if (A !== null)
        for (M[z] = null, z = 0; z < A.length; z++) {
          var C = A[z];
          C !== null && (C.lane &= -536870913);
        }
      n &= ~B;
    }
    l !== 0 && rf(e, l, 0), u !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(f & ~t));
  }
  function rf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Dt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930;
  }
  function of(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var l = 31 - Dt(n), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), n &= ~s;
    }
  }
  function ff(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Xu(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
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
  function $u(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function df() {
    var e = X.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ih(e.type));
  }
  function mf(e, t) {
    var n = X.p;
    try {
      return X.p = e, t();
    } finally {
      X.p = n;
    }
  }
  var qn = Math.random().toString(36).slice(2), ct = "__reactFiber$" + qn, St = "__reactProps$" + qn, Xl = "__reactContainer$" + qn, Vu = "__reactEvents$" + qn, Zv = "__reactListeners$" + qn, Kv = "__reactHandles$" + qn, hf = "__reactResources$" + qn, Ha = "__reactMarker$" + qn;
  function Qu(e) {
    delete e[ct], delete e[St], delete e[Vu], delete e[Zv], delete e[Kv];
  }
  function $l(e) {
    var t = e[ct];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Xl] || n[ct]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Uh(e); e !== null; ) {
            if (n = e[ct]) return n;
            e = Uh(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Vl(e) {
    if (e = e[ct] || e[Xl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function qa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ql(e) {
    var t = e[hf];
    return t || (t = e[hf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function it(e) {
    e[Ha] = !0;
  }
  var gf = /* @__PURE__ */ new Set(), pf = {};
  function xl(e, t) {
    Zl(e, t), Zl(e + "Capture", t);
  }
  function Zl(e, t) {
    for (pf[e] = t, e = 0; e < t.length; e++)
      gf.add(t[e]);
  }
  var Fv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vf = {}, yf = {};
  function Jv(e) {
    return He.call(yf, e) ? !0 : He.call(vf, e) ? !1 : Fv.test(e) ? yf[e] = !0 : (vf[e] = !0, !1);
  }
  function es(e, t, n) {
    if (Jv(t))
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
  function ts(e, t, n) {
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
  function mn(e, t, n, l) {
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
  function Xt(e) {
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
  function bf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Iv(e, t, n) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var s = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(f) {
          n = "" + f, u.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Zu(e) {
    if (!e._valueTracker) {
      var t = bf(e) ? "checked" : "value";
      e._valueTracker = Iv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function xf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), l = "";
    return e && (l = bf(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ns(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Wv = /[\n"\\]/g;
  function $t(e) {
    return e.replace(
      Wv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ku(e, t, n, l, s, u, f, m) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Xt(t)) : e.value !== "" + Xt(t) && (e.value = "" + Xt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? Fu(e, f, Xt(t)) : n != null ? Fu(e, f, Xt(n)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + Xt(m) : e.removeAttribute("name");
  }
  function Sf(e, t, n, l, s, u, f, m) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Zu(e);
        return;
      }
      n = n != null ? "" + Xt(n) : "", t = t != null ? "" + Xt(t) : n, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = m ? e.checked : !!l, e.defaultChecked = !!l, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Zu(e);
  }
  function Fu(e, t, n) {
    t === "number" && ns(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
  }
  function Kl(e, t, n, l) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++)
        t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++)
        s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && l && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Xt(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _f(e, t, n) {
    if (t != null && (t = "" + Xt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Xt(n) : "";
  }
  function Nf(e, t, n, l) {
    if (t == null) {
      if (l != null) {
        if (n != null) throw Error(o(92));
        if (Ne(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), t = n;
    }
    n = Xt(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), Zu(e);
  }
  function Fl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Pv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function jf(e, t, n) {
    var l = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Pv.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function Ef(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && n[s] !== l && jf(e, s, l);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && jf(e, u, t[u]);
  }
  function Ju(e) {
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
  var e0 = /* @__PURE__ */ new Map([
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
  ]), t0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ls(e) {
    return t0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function hn() {
  }
  var Iu = null;
  function Wu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Jl = null, Il = null;
  function Tf(e) {
    var t = Vl(e);
    if (t && (e = t.stateNode)) {
      var n = e[St] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ku(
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
              'input[name="' + $t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var l = n[t];
              if (l !== e && l.form === e.form) {
                var s = l[St] || null;
                if (!s) throw Error(o(90));
                Ku(
                  l,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              l = n[t], l.form === e.form && xf(l);
          }
          break e;
        case "textarea":
          _f(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Kl(e, !!n.multiple, t, !1);
      }
    }
  }
  var Pu = !1;
  function Rf(e, t, n) {
    if (Pu) return e(t, n);
    Pu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Pu = !1, (Jl !== null || Il !== null) && ($s(), Jl && (t = Jl, e = Il, Il = Jl = null, Tf(t), e)))
        for (t = 0; t < e.length; t++) Tf(e[t]);
    }
  }
  function ka(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var l = n[St] || null;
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
        o(231, t, typeof n)
      );
    return n;
  }
  var gn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ec = !1;
  if (gn)
    try {
      var Ga = {};
      Object.defineProperty(Ga, "passive", {
        get: function() {
          ec = !0;
        }
      }), window.addEventListener("test", Ga, Ga), window.removeEventListener("test", Ga, Ga);
    } catch {
      ec = !1;
    }
  var kn = null, tc = null, as = null;
  function Mf() {
    if (as) return as;
    var e, t = tc, n = t.length, l, s = "value" in kn ? kn.value : kn.textContent, u = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var f = n - e;
    for (l = 1; l <= f && t[n - l] === s[u - l]; l++) ;
    return as = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function is(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ss() {
    return !0;
  }
  function Af() {
    return !1;
  }
  function _t(e) {
    function t(n, l, s, u, f) {
      this._reactName = n, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(u) : u[m]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ss : Af, this.isPropagationStopped = Af, this;
    }
    return T(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ss);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ss);
      },
      persist: function() {
      },
      isPersistent: ss
    }), t;
  }
  var Sl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, us = _t(Sl), Ya = T({}, Sl, { view: 0, detail: 0 }), n0 = _t(Ya), nc, lc, Xa, cs = T({}, Ya, {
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
    getModifierState: ic,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Xa && (Xa && e.type === "mousemove" ? (nc = e.screenX - Xa.screenX, lc = e.screenY - Xa.screenY) : lc = nc = 0, Xa = e), nc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : lc;
    }
  }), Cf = _t(cs), l0 = T({}, cs, { dataTransfer: 0 }), a0 = _t(l0), i0 = T({}, Ya, { relatedTarget: 0 }), ac = _t(i0), s0 = T({}, Sl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u0 = _t(s0), c0 = T({}, Sl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), r0 = _t(c0), o0 = T({}, Sl, { data: 0 }), Of = _t(o0), f0 = {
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
  }, d0 = {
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
  }, m0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function h0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = m0[e]) ? !!t[e] : !1;
  }
  function ic() {
    return h0;
  }
  var g0 = T({}, Ya, {
    key: function(e) {
      if (e.key) {
        var t = f0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = is(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? d0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ic,
    charCode: function(e) {
      return e.type === "keypress" ? is(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? is(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), p0 = _t(g0), v0 = T({}, cs, {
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
  }), Df = _t(v0), y0 = T({}, Ya, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ic
  }), b0 = _t(y0), x0 = T({}, Sl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), S0 = _t(x0), _0 = T({}, cs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), N0 = _t(_0), j0 = T({}, Sl, {
    newState: 0,
    oldState: 0
  }), E0 = _t(j0), T0 = [9, 13, 27, 32], sc = gn && "CompositionEvent" in window, $a = null;
  gn && "documentMode" in document && ($a = document.documentMode);
  var R0 = gn && "TextEvent" in window && !$a, zf = gn && (!sc || $a && 8 < $a && 11 >= $a), wf = " ", Uf = !1;
  function Lf(e, t) {
    switch (e) {
      case "keyup":
        return T0.indexOf(t.keyCode) !== -1;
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
  var Wl = !1;
  function M0(e, t) {
    switch (e) {
      case "compositionend":
        return Bf(t);
      case "keypress":
        return t.which !== 32 ? null : (Uf = !0, wf);
      case "textInput":
        return e = t.data, e === wf && Uf ? null : e;
      default:
        return null;
    }
  }
  function A0(e, t) {
    if (Wl)
      return e === "compositionend" || !sc && Lf(e, t) ? (e = Mf(), as = tc = kn = null, Wl = !1, e) : null;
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
        return zf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var C0 = {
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
  function Hf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!C0[e.type] : t === "textarea";
  }
  function qf(e, t, n, l) {
    Jl ? Il ? Il.push(l) : Il = [l] : Jl = l, t = Is(t, "onChange"), 0 < t.length && (n = new us(
      "onChange",
      "change",
      null,
      n,
      l
    ), e.push({ event: n, listeners: t }));
  }
  var Va = null, Qa = null;
  function O0(e) {
    Sh(e, 0);
  }
  function rs(e) {
    var t = qa(e);
    if (xf(t)) return e;
  }
  function kf(e, t) {
    if (e === "change") return t;
  }
  var Gf = !1;
  if (gn) {
    var uc;
    if (gn) {
      var cc = "oninput" in document;
      if (!cc) {
        var Yf = document.createElement("div");
        Yf.setAttribute("oninput", "return;"), cc = typeof Yf.oninput == "function";
      }
      uc = cc;
    } else uc = !1;
    Gf = uc && (!document.documentMode || 9 < document.documentMode);
  }
  function Xf() {
    Va && (Va.detachEvent("onpropertychange", $f), Qa = Va = null);
  }
  function $f(e) {
    if (e.propertyName === "value" && rs(Qa)) {
      var t = [];
      qf(
        t,
        Qa,
        e,
        Wu(e)
      ), Rf(O0, t);
    }
  }
  function D0(e, t, n) {
    e === "focusin" ? (Xf(), Va = t, Qa = n, Va.attachEvent("onpropertychange", $f)) : e === "focusout" && Xf();
  }
  function z0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return rs(Qa);
  }
  function w0(e, t) {
    if (e === "click") return rs(t);
  }
  function U0(e, t) {
    if (e === "input" || e === "change")
      return rs(t);
  }
  function L0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : L0;
  function Za(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), l = Object.keys(t);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var s = n[l];
      if (!He.call(t, s) || !zt(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function Vf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Qf(e, t) {
    var n = Vf(e);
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
      n = Vf(n);
    }
  }
  function Zf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Zf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Kf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ns(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ns(e.document);
    }
    return t;
  }
  function rc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var B0 = gn && "documentMode" in document && 11 >= document.documentMode, Pl = null, oc = null, Ka = null, fc = !1;
  function Ff(e, t, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    fc || Pl == null || Pl !== ns(l) || (l = Pl, "selectionStart" in l && rc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Ka && Za(Ka, l) || (Ka = l, l = Is(oc, "onSelect"), 0 < l.length && (t = new us(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: l }), t.target = Pl)));
  }
  function _l(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ea = {
    animationend: _l("Animation", "AnimationEnd"),
    animationiteration: _l("Animation", "AnimationIteration"),
    animationstart: _l("Animation", "AnimationStart"),
    transitionrun: _l("Transition", "TransitionRun"),
    transitionstart: _l("Transition", "TransitionStart"),
    transitioncancel: _l("Transition", "TransitionCancel"),
    transitionend: _l("Transition", "TransitionEnd")
  }, dc = {}, Jf = {};
  gn && (Jf = document.createElement("div").style, "AnimationEvent" in window || (delete ea.animationend.animation, delete ea.animationiteration.animation, delete ea.animationstart.animation), "TransitionEvent" in window || delete ea.transitionend.transition);
  function Nl(e) {
    if (dc[e]) return dc[e];
    if (!ea[e]) return e;
    var t = ea[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Jf)
        return dc[e] = t[n];
    return e;
  }
  var If = Nl("animationend"), Wf = Nl("animationiteration"), Pf = Nl("animationstart"), H0 = Nl("transitionrun"), q0 = Nl("transitionstart"), k0 = Nl("transitioncancel"), ed = Nl("transitionend"), td = /* @__PURE__ */ new Map(), mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  mc.push("scrollEnd");
  function Pt(e, t) {
    td.set(e, t), xl(t, [e]);
  }
  var os = typeof reportError == "function" ? reportError : function(e) {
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
  }, Vt = [], ta = 0, hc = 0;
  function fs() {
    for (var e = ta, t = hc = ta = 0; t < e; ) {
      var n = Vt[t];
      Vt[t++] = null;
      var l = Vt[t];
      Vt[t++] = null;
      var s = Vt[t];
      Vt[t++] = null;
      var u = Vt[t];
      if (Vt[t++] = null, l !== null && s !== null) {
        var f = l.pending;
        f === null ? s.next = s : (s.next = f.next, f.next = s), l.pending = s;
      }
      u !== 0 && nd(n, s, u);
    }
  }
  function ds(e, t, n, l) {
    Vt[ta++] = e, Vt[ta++] = t, Vt[ta++] = n, Vt[ta++] = l, hc |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function gc(e, t, n, l) {
    return ds(e, t, n, l), ms(e);
  }
  function jl(e, t) {
    return ds(e, null, null, t), ms(e);
  }
  function nd(e, t, n) {
    e.lanes |= n;
    var l = e.alternate;
    l !== null && (l.lanes |= n);
    for (var s = !1, u = e.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (s = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, s && t !== null && (s = 31 - Dt(n), e = u.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = n | 536870912), u) : null;
  }
  function ms(e) {
    if (50 < pi)
      throw pi = 0, jr = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var na = {};
  function G0(e, t, n, l) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function wt(e, t, n, l) {
    return new G0(e, t, n, l);
  }
  function pc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function pn(e, t) {
    var n = e.alternate;
    return n === null ? (n = wt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function ld(e, t) {
    e.flags &= 65011714;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function hs(e, t, n, l, s, u) {
    var f = 0;
    if (l = e, typeof e == "function") pc(e) && (f = 1);
    else if (typeof e == "string")
      f = Qy(
        e,
        n,
        Q.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case I:
          return e = wt(31, n, t, s), e.elementType = I, e.lanes = u, e;
        case O:
          return El(n.children, s, u, t);
        case $:
          f = 8, s |= 24;
          break;
        case K:
          return e = wt(12, n, t, s | 2), e.elementType = K, e.lanes = u, e;
        case P:
          return e = wt(13, n, t, s), e.elementType = P, e.lanes = u, e;
        case ae:
          return e = wt(19, n, t, s), e.elementType = ae, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case F:
                f = 10;
                break e;
              case Y:
                f = 9;
                break e;
              case q:
                f = 11;
                break e;
              case G:
                f = 14;
                break e;
              case te:
                f = 16, l = null;
                break e;
            }
          f = 29, n = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = wt(f, n, t, s), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function El(e, t, n, l) {
    return e = wt(7, e, l, t), e.lanes = n, e;
  }
  function vc(e, t, n) {
    return e = wt(6, e, null, t), e.lanes = n, e;
  }
  function ad(e) {
    var t = wt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function yc(e, t, n) {
    return t = wt(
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
  var id = /* @__PURE__ */ new WeakMap();
  function Qt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = id.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Xe(t)
      }, id.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Xe(t)
    };
  }
  var la = [], aa = 0, gs = null, Fa = 0, Zt = [], Kt = 0, Gn = null, an = 1, sn = "";
  function vn(e, t) {
    la[aa++] = Fa, la[aa++] = gs, gs = e, Fa = t;
  }
  function sd(e, t, n) {
    Zt[Kt++] = an, Zt[Kt++] = sn, Zt[Kt++] = Gn, Gn = e;
    var l = an;
    e = sn;
    var s = 32 - Dt(l) - 1;
    l &= ~(1 << s), n += 1;
    var u = 32 - Dt(t) + s;
    if (30 < u) {
      var f = s - s % 5;
      u = (l & (1 << f) - 1).toString(32), l >>= f, s -= f, an = 1 << 32 - Dt(t) + s | n << s | l, sn = u + e;
    } else
      an = 1 << u | n << s | l, sn = e;
  }
  function bc(e) {
    e.return !== null && (vn(e, 1), sd(e, 1, 0));
  }
  function xc(e) {
    for (; e === gs; )
      gs = la[--aa], la[aa] = null, Fa = la[--aa], la[aa] = null;
    for (; e === Gn; )
      Gn = Zt[--Kt], Zt[Kt] = null, sn = Zt[--Kt], Zt[Kt] = null, an = Zt[--Kt], Zt[Kt] = null;
  }
  function ud(e, t) {
    Zt[Kt++] = an, Zt[Kt++] = sn, Zt[Kt++] = Gn, an = t.id, sn = t.overflow, Gn = e;
  }
  var rt = null, Ge = null, be = !1, Yn = null, Ft = !1, Sc = Error(o(519));
  function Xn(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ja(Qt(t, e)), Sc;
  }
  function cd(e) {
    var t = e.stateNode, n = e.type, l = e.memoizedProps;
    switch (t[ct] = e, t[St] = l, n) {
      case "dialog":
        ge("cancel", t), ge("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ge("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < yi.length; n++)
          ge(yi[n], t);
        break;
      case "source":
        ge("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ge("error", t), ge("load", t);
        break;
      case "details":
        ge("toggle", t);
        break;
      case "input":
        ge("invalid", t), Sf(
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
        ge("invalid", t);
        break;
      case "textarea":
        ge("invalid", t), Nf(t, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || Eh(t.textContent, n) ? (l.popover != null && (ge("beforetoggle", t), ge("toggle", t)), l.onScroll != null && ge("scroll", t), l.onScrollEnd != null && ge("scrollend", t), l.onClick != null && (t.onclick = hn), t = !0) : t = !1, t || Xn(e, !0);
  }
  function rd(e) {
    for (rt = e.return; rt; )
      switch (rt.tag) {
        case 5:
        case 31:
        case 13:
          Ft = !1;
          return;
        case 27:
        case 3:
          Ft = !0;
          return;
        default:
          rt = rt.return;
      }
  }
  function ia(e) {
    if (e !== rt) return !1;
    if (!be) return rd(e), be = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || qr(e.type, e.memoizedProps)), n = !n), n && Ge && Xn(e), rd(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = wh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = wh(e);
    } else
      t === 27 ? (t = Ge, ll(e.type) ? (e = $r, $r = null, Ge = e) : Ge = t) : Ge = rt ? It(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Tl() {
    Ge = rt = null, be = !1;
  }
  function _c() {
    var e = Yn;
    return e !== null && (Tt === null ? Tt = e : Tt.push.apply(
      Tt,
      e
    ), Yn = null), e;
  }
  function Ja(e) {
    Yn === null ? Yn = [e] : Yn.push(e);
  }
  var Nc = _(null), Rl = null, yn = null;
  function $n(e, t, n) {
    k(Nc, t._currentValue), t._currentValue = n;
  }
  function bn(e) {
    e._currentValue = Nc.current, L(Nc);
  }
  function jc(e, t, n) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ec(e, t, n, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var f = s.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var m = u;
          u = s;
          for (var b = 0; b < t.length; b++)
            if (m.context === t[b]) {
              u.lanes |= n, m = u.alternate, m !== null && (m.lanes |= n), jc(
                u.return,
                n,
                e
              ), l || (f = null);
              break e;
            }
          u = m.next;
        }
      } else if (s.tag === 18) {
        if (f = s.return, f === null) throw Error(o(341));
        f.lanes |= n, u = f.alternate, u !== null && (u.lanes |= n), jc(f, n, e), f = null;
      } else f = s.child;
      if (f !== null) f.return = s;
      else
        for (f = s; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (s = f.sibling, s !== null) {
            s.return = f.return, f = s;
            break;
          }
          f = f.return;
        }
      s = f;
    }
  }
  function sa(e, t, n, l) {
    e = null;
    for (var s = t, u = !1; s !== null; ) {
      if (!u) {
        if ((s.flags & 524288) !== 0) u = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var f = s.alternate;
        if (f === null) throw Error(o(387));
        if (f = f.memoizedProps, f !== null) {
          var m = s.type;
          zt(s.pendingProps.value, f.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (s === de.current) {
        if (f = s.alternate, f === null) throw Error(o(387));
        f.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(Ni) : e = [Ni]);
      }
      s = s.return;
    }
    e !== null && Ec(
      t,
      e,
      n,
      l
    ), t.flags |= 262144;
  }
  function ps(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!zt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ml(e) {
    Rl = e, yn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ot(e) {
    return od(Rl, e);
  }
  function vs(e, t) {
    return Rl === null && Ml(e), od(e, t);
  }
  function od(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, yn === null) {
      if (e === null) throw Error(o(308));
      yn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else yn = yn.next = t;
    return n;
  }
  var Y0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, X0 = a.unstable_scheduleCallback, $0 = a.unstable_NormalPriority, et = {
    $$typeof: F,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Tc() {
    return {
      controller: new Y0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ia(e) {
    e.refCount--, e.refCount === 0 && X0($0, function() {
      e.controller.abort();
    });
  }
  var Wa = null, Rc = 0, ua = 0, ca = null;
  function V0(e, t) {
    if (Wa === null) {
      var n = Wa = [];
      Rc = 0, ua = Cr(), ca = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return Rc++, t.then(fd, fd), t;
  }
  function fd() {
    if (--Rc === 0 && Wa !== null) {
      ca !== null && (ca.status = "fulfilled");
      var e = Wa;
      Wa = null, ua = 0, ca = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Q0(e, t) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        n.push(s);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var s = 0; s < n.length; s++) (0, n[s])(t);
      },
      function(s) {
        for (l.status = "rejected", l.reason = s, s = 0; s < n.length; s++)
          (0, n[s])(void 0);
      }
    ), l;
  }
  var dd = D.S;
  D.S = function(e, t) {
    Fm = ke(), typeof t == "object" && t !== null && typeof t.then == "function" && V0(e, t), dd !== null && dd(e, t);
  };
  var Al = _(null);
  function Mc() {
    var e = Al.current;
    return e !== null ? e : Ue.pooledCache;
  }
  function ys(e, t) {
    t === null ? k(Al, Al.current) : k(Al, t.pool);
  }
  function md() {
    var e = Mc();
    return e === null ? null : { parent: et._currentValue, pool: e };
  }
  var ra = Error(o(460)), Ac = Error(o(474)), bs = Error(o(542)), xs = { then: function() {
  } };
  function hd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function gd(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(hn, hn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, vd(e), e;
      default:
        if (typeof t.status == "string") t.then(hn, hn);
        else {
          if (e = Ue, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var s = t;
                s.status = "fulfilled", s.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var s = t;
                s.status = "rejected", s.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, vd(e), e;
        }
        throw Ol = t, ra;
    }
  }
  function Cl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ol = n, ra) : n;
    }
  }
  var Ol = null;
  function pd() {
    if (Ol === null) throw Error(o(459));
    var e = Ol;
    return Ol = null, e;
  }
  function vd(e) {
    if (e === ra || e === bs)
      throw Error(o(483));
  }
  var oa = null, Pa = 0;
  function Ss(e) {
    var t = Pa;
    return Pa += 1, oa === null && (oa = []), gd(oa, e, t);
  }
  function ei(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function _s(e, t) {
    throw t.$$typeof === N ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function yd(e) {
    function t(E, S) {
      if (e) {
        var R = E.deletions;
        R === null ? (E.deletions = [S], E.flags |= 16) : R.push(S);
      }
    }
    function n(E, S) {
      if (!e) return null;
      for (; S !== null; )
        t(E, S), S = S.sibling;
      return null;
    }
    function l(E) {
      for (var S = /* @__PURE__ */ new Map(); E !== null; )
        E.key !== null ? S.set(E.key, E) : S.set(E.index, E), E = E.sibling;
      return S;
    }
    function s(E, S) {
      return E = pn(E, S), E.index = 0, E.sibling = null, E;
    }
    function u(E, S, R) {
      return E.index = R, e ? (R = E.alternate, R !== null ? (R = R.index, R < S ? (E.flags |= 67108866, S) : R) : (E.flags |= 67108866, S)) : (E.flags |= 1048576, S);
    }
    function f(E) {
      return e && E.alternate === null && (E.flags |= 67108866), E;
    }
    function m(E, S, R, U) {
      return S === null || S.tag !== 6 ? (S = vc(R, E.mode, U), S.return = E, S) : (S = s(S, R), S.return = E, S);
    }
    function b(E, S, R, U) {
      var W = R.type;
      return W === O ? z(
        E,
        S,
        R.props.children,
        U,
        R.key
      ) : S !== null && (S.elementType === W || typeof W == "object" && W !== null && W.$$typeof === te && Cl(W) === S.type) ? (S = s(S, R.props), ei(S, R), S.return = E, S) : (S = hs(
        R.type,
        R.key,
        R.props,
        null,
        E.mode,
        U
      ), ei(S, R), S.return = E, S);
    }
    function M(E, S, R, U) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== R.containerInfo || S.stateNode.implementation !== R.implementation ? (S = yc(R, E.mode, U), S.return = E, S) : (S = s(S, R.children || []), S.return = E, S);
    }
    function z(E, S, R, U, W) {
      return S === null || S.tag !== 7 ? (S = El(
        R,
        E.mode,
        U,
        W
      ), S.return = E, S) : (S = s(S, R), S.return = E, S);
    }
    function B(E, S, R) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return S = vc(
          "" + S,
          E.mode,
          R
        ), S.return = E, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case w:
            return R = hs(
              S.type,
              S.key,
              S.props,
              null,
              E.mode,
              R
            ), ei(R, S), R.return = E, R;
          case H:
            return S = yc(
              S,
              E.mode,
              R
            ), S.return = E, S;
          case te:
            return S = Cl(S), B(E, S, R);
        }
        if (Ne(S) || me(S))
          return S = El(
            S,
            E.mode,
            R,
            null
          ), S.return = E, S;
        if (typeof S.then == "function")
          return B(E, Ss(S), R);
        if (S.$$typeof === F)
          return B(
            E,
            vs(E, S),
            R
          );
        _s(E, S);
      }
      return null;
    }
    function A(E, S, R, U) {
      var W = S !== null ? S.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return W !== null ? null : m(E, S, "" + R, U);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case w:
            return R.key === W ? b(E, S, R, U) : null;
          case H:
            return R.key === W ? M(E, S, R, U) : null;
          case te:
            return R = Cl(R), A(E, S, R, U);
        }
        if (Ne(R) || me(R))
          return W !== null ? null : z(E, S, R, U, null);
        if (typeof R.then == "function")
          return A(
            E,
            S,
            Ss(R),
            U
          );
        if (R.$$typeof === F)
          return A(
            E,
            S,
            vs(E, R),
            U
          );
        _s(E, R);
      }
      return null;
    }
    function C(E, S, R, U, W) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return E = E.get(R) || null, m(S, E, "" + U, W);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case w:
            return E = E.get(
              U.key === null ? R : U.key
            ) || null, b(S, E, U, W);
          case H:
            return E = E.get(
              U.key === null ? R : U.key
            ) || null, M(S, E, U, W);
          case te:
            return U = Cl(U), C(
              E,
              S,
              R,
              U,
              W
            );
        }
        if (Ne(U) || me(U))
          return E = E.get(R) || null, z(S, E, U, W, null);
        if (typeof U.then == "function")
          return C(
            E,
            S,
            R,
            Ss(U),
            W
          );
        if (U.$$typeof === F)
          return C(
            E,
            S,
            R,
            vs(S, U),
            W
          );
        _s(S, U);
      }
      return null;
    }
    function Z(E, S, R, U) {
      for (var W = null, je = null, J = S, oe = S = 0, ve = null; J !== null && oe < R.length; oe++) {
        J.index > oe ? (ve = J, J = null) : ve = J.sibling;
        var Ee = A(
          E,
          J,
          R[oe],
          U
        );
        if (Ee === null) {
          J === null && (J = ve);
          break;
        }
        e && J && Ee.alternate === null && t(E, J), S = u(Ee, S, oe), je === null ? W = Ee : je.sibling = Ee, je = Ee, J = ve;
      }
      if (oe === R.length)
        return n(E, J), be && vn(E, oe), W;
      if (J === null) {
        for (; oe < R.length; oe++)
          J = B(E, R[oe], U), J !== null && (S = u(
            J,
            S,
            oe
          ), je === null ? W = J : je.sibling = J, je = J);
        return be && vn(E, oe), W;
      }
      for (J = l(J); oe < R.length; oe++)
        ve = C(
          J,
          E,
          oe,
          R[oe],
          U
        ), ve !== null && (e && ve.alternate !== null && J.delete(
          ve.key === null ? oe : ve.key
        ), S = u(
          ve,
          S,
          oe
        ), je === null ? W = ve : je.sibling = ve, je = ve);
      return e && J.forEach(function(cl) {
        return t(E, cl);
      }), be && vn(E, oe), W;
    }
    function le(E, S, R, U) {
      if (R == null) throw Error(o(151));
      for (var W = null, je = null, J = S, oe = S = 0, ve = null, Ee = R.next(); J !== null && !Ee.done; oe++, Ee = R.next()) {
        J.index > oe ? (ve = J, J = null) : ve = J.sibling;
        var cl = A(E, J, Ee.value, U);
        if (cl === null) {
          J === null && (J = ve);
          break;
        }
        e && J && cl.alternate === null && t(E, J), S = u(cl, S, oe), je === null ? W = cl : je.sibling = cl, je = cl, J = ve;
      }
      if (Ee.done)
        return n(E, J), be && vn(E, oe), W;
      if (J === null) {
        for (; !Ee.done; oe++, Ee = R.next())
          Ee = B(E, Ee.value, U), Ee !== null && (S = u(Ee, S, oe), je === null ? W = Ee : je.sibling = Ee, je = Ee);
        return be && vn(E, oe), W;
      }
      for (J = l(J); !Ee.done; oe++, Ee = R.next())
        Ee = C(J, E, oe, Ee.value, U), Ee !== null && (e && Ee.alternate !== null && J.delete(Ee.key === null ? oe : Ee.key), S = u(Ee, S, oe), je === null ? W = Ee : je.sibling = Ee, je = Ee);
      return e && J.forEach(function(l1) {
        return t(E, l1);
      }), be && vn(E, oe), W;
    }
    function we(E, S, R, U) {
      if (typeof R == "object" && R !== null && R.type === O && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case w:
            e: {
              for (var W = R.key; S !== null; ) {
                if (S.key === W) {
                  if (W = R.type, W === O) {
                    if (S.tag === 7) {
                      n(
                        E,
                        S.sibling
                      ), U = s(
                        S,
                        R.props.children
                      ), U.return = E, E = U;
                      break e;
                    }
                  } else if (S.elementType === W || typeof W == "object" && W !== null && W.$$typeof === te && Cl(W) === S.type) {
                    n(
                      E,
                      S.sibling
                    ), U = s(S, R.props), ei(U, R), U.return = E, E = U;
                    break e;
                  }
                  n(E, S);
                  break;
                } else t(E, S);
                S = S.sibling;
              }
              R.type === O ? (U = El(
                R.props.children,
                E.mode,
                U,
                R.key
              ), U.return = E, E = U) : (U = hs(
                R.type,
                R.key,
                R.props,
                null,
                E.mode,
                U
              ), ei(U, R), U.return = E, E = U);
            }
            return f(E);
          case H:
            e: {
              for (W = R.key; S !== null; ) {
                if (S.key === W)
                  if (S.tag === 4 && S.stateNode.containerInfo === R.containerInfo && S.stateNode.implementation === R.implementation) {
                    n(
                      E,
                      S.sibling
                    ), U = s(S, R.children || []), U.return = E, E = U;
                    break e;
                  } else {
                    n(E, S);
                    break;
                  }
                else t(E, S);
                S = S.sibling;
              }
              U = yc(R, E.mode, U), U.return = E, E = U;
            }
            return f(E);
          case te:
            return R = Cl(R), we(
              E,
              S,
              R,
              U
            );
        }
        if (Ne(R))
          return Z(
            E,
            S,
            R,
            U
          );
        if (me(R)) {
          if (W = me(R), typeof W != "function") throw Error(o(150));
          return R = W.call(R), le(
            E,
            S,
            R,
            U
          );
        }
        if (typeof R.then == "function")
          return we(
            E,
            S,
            Ss(R),
            U
          );
        if (R.$$typeof === F)
          return we(
            E,
            S,
            vs(E, R),
            U
          );
        _s(E, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, S !== null && S.tag === 6 ? (n(E, S.sibling), U = s(S, R), U.return = E, E = U) : (n(E, S), U = vc(R, E.mode, U), U.return = E, E = U), f(E)) : n(E, S);
    }
    return function(E, S, R, U) {
      try {
        Pa = 0;
        var W = we(
          E,
          S,
          R,
          U
        );
        return oa = null, W;
      } catch (J) {
        if (J === ra || J === bs) throw J;
        var je = wt(29, J, null, E.mode);
        return je.lanes = U, je.return = E, je;
      } finally {
      }
    };
  }
  var Dl = yd(!0), bd = yd(!1), Vn = !1;
  function Cc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Oc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Qn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Zn(e, t, n) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Re & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = ms(e), nd(e, null, n), t;
    }
    return ds(e, l, t, n), ms(e);
  }
  function ti(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, of(e, n);
    }
  }
  function Dc(e, t) {
    var n = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var s = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? s = u = f : u = u.next = f, n = n.next;
        } while (n !== null);
        u === null ? s = u = t : u = u.next = t;
      } else s = u = t;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var zc = !1;
  function ni() {
    if (zc) {
      var e = ca;
      if (e !== null) throw e;
    }
  }
  function li(e, t, n, l) {
    zc = !1;
    var s = e.updateQueue;
    Vn = !1;
    var u = s.firstBaseUpdate, f = s.lastBaseUpdate, m = s.shared.pending;
    if (m !== null) {
      s.shared.pending = null;
      var b = m, M = b.next;
      b.next = null, f === null ? u = M : f.next = M, f = b;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, m = z.lastBaseUpdate, m !== f && (m === null ? z.firstBaseUpdate = M : m.next = M, z.lastBaseUpdate = b));
    }
    if (u !== null) {
      var B = s.baseState;
      f = 0, z = M = b = null, m = u;
      do {
        var A = m.lane & -536870913, C = A !== m.lane;
        if (C ? (pe & A) === A : (l & A) === A) {
          A !== 0 && A === ua && (zc = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          e: {
            var Z = e, le = m;
            A = t;
            var we = n;
            switch (le.tag) {
              case 1:
                if (Z = le.payload, typeof Z == "function") {
                  B = Z.call(we, B, A);
                  break e;
                }
                B = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = le.payload, A = typeof Z == "function" ? Z.call(we, B, A) : Z, A == null) break e;
                B = T({}, B, A);
                break e;
              case 2:
                Vn = !0;
            }
          }
          A = m.callback, A !== null && (e.flags |= 64, C && (e.flags |= 8192), C = s.callbacks, C === null ? s.callbacks = [A] : C.push(A));
        } else
          C = {
            lane: A,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, z === null ? (M = z = C, b = B) : z = z.next = C, f |= A;
        if (m = m.next, m === null) {
          if (m = s.shared.pending, m === null)
            break;
          C = m, m = C.next, C.next = null, s.lastBaseUpdate = C, s.shared.pending = null;
        }
      } while (!0);
      z === null && (b = B), s.baseState = b, s.firstBaseUpdate = M, s.lastBaseUpdate = z, u === null && (s.shared.lanes = 0), Wn |= f, e.lanes = f, e.memoizedState = B;
    }
  }
  function xd(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Sd(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        xd(n[e], t);
  }
  var fa = _(null), Ns = _(0);
  function _d(e, t) {
    e = Mn, k(Ns, e), k(fa, t), Mn = e | t.baseLanes;
  }
  function wc() {
    k(Ns, Mn), k(fa, fa.current);
  }
  function Uc() {
    Mn = Ns.current, L(fa), L(Ns);
  }
  var Ut = _(null), Jt = null;
  function Kn(e) {
    var t = e.alternate;
    k(We, We.current & 1), k(Ut, e), Jt === null && (t === null || fa.current !== null || t.memoizedState !== null) && (Jt = e);
  }
  function Lc(e) {
    k(We, We.current), k(Ut, e), Jt === null && (Jt = e);
  }
  function Nd(e) {
    e.tag === 22 ? (k(We, We.current), k(Ut, e), Jt === null && (Jt = e)) : Fn();
  }
  function Fn() {
    k(We, We.current), k(Ut, Ut.current);
  }
  function Lt(e) {
    L(Ut), Jt === e && (Jt = null), L(We);
  }
  var We = _(0);
  function js(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Yr(n) || Xr(n)))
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
  var xn = 0, re = null, De = null, tt = null, Es = !1, da = !1, zl = !1, Ts = 0, ai = 0, ma = null, Z0 = 0;
  function Ze() {
    throw Error(o(321));
  }
  function Bc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function Hc(e, t, n, l, s, u) {
    return xn = u, re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? sm : Pc, zl = !1, u = n(l, s), zl = !1, da && (u = Ed(
      t,
      n,
      l,
      s
    )), jd(e), u;
  }
  function jd(e) {
    D.H = ui;
    var t = De !== null && De.next !== null;
    if (xn = 0, tt = De = re = null, Es = !1, ai = 0, ma = null, t) throw Error(o(300));
    e === null || nt || (e = e.dependencies, e !== null && ps(e) && (nt = !0));
  }
  function Ed(e, t, n, l) {
    re = e;
    var s = 0;
    do {
      if (da && (ma = null), ai = 0, da = !1, 25 <= s) throw Error(o(301));
      if (s += 1, tt = De = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      D.H = um, u = t(n, l);
    } while (da);
    return u;
  }
  function K0() {
    var e = D.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? ii(t) : t, e = e.useState()[0], (De !== null ? De.memoizedState : null) !== e && (re.flags |= 1024), t;
  }
  function qc() {
    var e = Ts !== 0;
    return Ts = 0, e;
  }
  function kc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Gc(e) {
    if (Es) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Es = !1;
    }
    xn = 0, tt = De = re = null, da = !1, ai = Ts = 0, ma = null;
  }
  function vt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return tt === null ? re.memoizedState = tt = e : tt = tt.next = e, tt;
  }
  function Pe() {
    if (De === null) {
      var e = re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = De.next;
    var t = tt === null ? re.memoizedState : tt.next;
    if (t !== null)
      tt = t, De = e;
    else {
      if (e === null)
        throw re.alternate === null ? Error(o(467)) : Error(o(310));
      De = e, e = {
        memoizedState: De.memoizedState,
        baseState: De.baseState,
        baseQueue: De.baseQueue,
        queue: De.queue,
        next: null
      }, tt === null ? re.memoizedState = tt = e : tt = tt.next = e;
    }
    return tt;
  }
  function Rs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ii(e) {
    var t = ai;
    return ai += 1, ma === null && (ma = []), e = gd(ma, e, t), t = re, (tt === null ? t.memoizedState : tt.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? sm : Pc), e;
  }
  function Ms(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ii(e);
      if (e.$$typeof === F) return ot(e);
    }
    throw Error(o(438, String(e)));
  }
  function Yc(e) {
    var t = null, n = re.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var l = re.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Rs(), re.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), l = 0; l < e; l++)
        n[l] = fe;
    return t.index++, n;
  }
  function Sn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function As(e) {
    var t = Pe();
    return Xc(t, De, e);
  }
  function Xc(e, t, n) {
    var l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = n;
    var s = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (s !== null) {
        var f = s.next;
        s.next = u.next, u.next = f;
      }
      t.baseQueue = s = u, l.pending = null;
    }
    if (u = e.baseState, s === null) e.memoizedState = u;
    else {
      t = s.next;
      var m = f = null, b = null, M = t, z = !1;
      do {
        var B = M.lane & -536870913;
        if (B !== M.lane ? (pe & B) === B : (xn & B) === B) {
          var A = M.revertLane;
          if (A === 0)
            b !== null && (b = b.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), B === ua && (z = !0);
          else if ((xn & A) === A) {
            M = M.next, A === ua && (z = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, b === null ? (m = b = B, f = u) : b = b.next = B, re.lanes |= A, Wn |= A;
          B = M.action, zl && n(u, B), u = M.hasEagerState ? M.eagerState : n(u, B);
        } else
          A = {
            lane: B,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, b === null ? (m = b = A, f = u) : b = b.next = A, re.lanes |= B, Wn |= B;
        M = M.next;
      } while (M !== null && M !== t);
      if (b === null ? f = u : b.next = m, !zt(u, e.memoizedState) && (nt = !0, z && (n = ca, n !== null)))
        throw n;
      e.memoizedState = u, e.baseState = f, e.baseQueue = b, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function $c(e) {
    var t = Pe(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var l = n.dispatch, s = n.pending, u = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var f = s = s.next;
      do
        u = e(u, f.action), f = f.next;
      while (f !== s);
      zt(u, t.memoizedState) || (nt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function Td(e, t, n) {
    var l = re, s = Pe(), u = be;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var f = !zt(
      (De || s).memoizedState,
      n
    );
    if (f && (s.memoizedState = n, nt = !0), s = s.queue, Zc(Ad.bind(null, l, s, e), [
      e
    ]), s.getSnapshot !== t || f || tt !== null && tt.memoizedState.tag & 1) {
      if (l.flags |= 2048, ha(
        9,
        { destroy: void 0 },
        Md.bind(
          null,
          l,
          s,
          n,
          t
        ),
        null
      ), Ue === null) throw Error(o(349));
      u || (xn & 127) !== 0 || Rd(l, t, n);
    }
    return n;
  }
  function Rd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = re.updateQueue, t === null ? (t = Rs(), re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Md(e, t, n, l) {
    t.value = n, t.getSnapshot = l, Cd(t) && Od(e);
  }
  function Ad(e, t, n) {
    return n(function() {
      Cd(t) && Od(e);
    });
  }
  function Cd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function Od(e) {
    var t = jl(e, 2);
    t !== null && Rt(t, e, 2);
  }
  function Vc(e) {
    var t = vt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), zl) {
        Hn(!0);
        try {
          n();
        } finally {
          Hn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Sn,
      lastRenderedState: e
    }, t;
  }
  function Dd(e, t, n, l) {
    return e.baseState = n, Xc(
      e,
      De,
      typeof l == "function" ? l : Sn
    );
  }
  function F0(e, t, n, l, s) {
    if (Ds(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: s,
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
      D.T !== null ? n(!0) : u.isTransition = !1, l(u), n = t.pending, n === null ? (u.next = t.pending = u, zd(t, u)) : (u.next = n.next, t.pending = n.next = u);
    }
  }
  function zd(e, t) {
    var n = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = D.T, f = {};
      D.T = f;
      try {
        var m = n(s, l), b = D.S;
        b !== null && b(f, m), wd(e, t, m);
      } catch (M) {
        Qc(e, t, M);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), D.T = u;
      }
    } else
      try {
        u = n(s, l), wd(e, t, u);
      } catch (M) {
        Qc(e, t, M);
      }
  }
  function wd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        Ud(e, t, l);
      },
      function(l) {
        return Qc(e, t, l);
      }
    ) : Ud(e, t, n);
  }
  function Ud(e, t, n) {
    t.status = "fulfilled", t.value = n, Ld(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, zd(e, n)));
  }
  function Qc(e, t, n) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = n, Ld(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function Ld(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Bd(e, t) {
    return t;
  }
  function Hd(e, t) {
    if (be) {
      var n = Ue.formState;
      if (n !== null) {
        e: {
          var l = re;
          if (be) {
            if (Ge) {
              t: {
                for (var s = Ge, u = Ft; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break t;
                  }
                  if (s = It(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                Ge = It(
                  s.nextSibling
                ), l = s.data === "F!";
                break e;
              }
            }
            Xn(l);
          }
          l = !1;
        }
        l && (t = n[0]);
      }
    }
    return n = vt(), n.memoizedState = n.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bd,
      lastRenderedState: t
    }, n.queue = l, n = lm.bind(
      null,
      re,
      l
    ), l.dispatch = n, l = Vc(!1), u = Wc.bind(
      null,
      re,
      !1,
      l.queue
    ), l = vt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, n = F0.bind(
      null,
      re,
      s,
      u,
      n
    ), s.dispatch = n, l.memoizedState = e, [t, n, !1];
  }
  function qd(e) {
    var t = Pe();
    return kd(t, De, e);
  }
  function kd(e, t, n) {
    if (t = Xc(
      e,
      t,
      Bd
    )[0], e = As(Sn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = ii(t);
      } catch (f) {
        throw f === ra ? bs : f;
      }
    else l = t;
    t = Pe();
    var s = t.queue, u = s.dispatch;
    return n !== t.memoizedState && (re.flags |= 2048, ha(
      9,
      { destroy: void 0 },
      J0.bind(null, s, n),
      null
    )), [l, u, e];
  }
  function J0(e, t) {
    e.action = t;
  }
  function Gd(e) {
    var t = Pe(), n = De;
    if (n !== null)
      return kd(t, n, e);
    Pe(), t = t.memoizedState, n = Pe();
    var l = n.queue.dispatch;
    return n.memoizedState = e, [t, l, !1];
  }
  function ha(e, t, n, l) {
    return e = { tag: e, create: n, deps: l, inst: t, next: null }, t = re.updateQueue, t === null && (t = Rs(), re.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Yd() {
    return Pe().memoizedState;
  }
  function Cs(e, t, n, l) {
    var s = vt();
    re.flags |= e, s.memoizedState = ha(
      1 | t,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Os(e, t, n, l) {
    var s = Pe();
    l = l === void 0 ? null : l;
    var u = s.memoizedState.inst;
    De !== null && l !== null && Bc(l, De.memoizedState.deps) ? s.memoizedState = ha(t, u, n, l) : (re.flags |= e, s.memoizedState = ha(
      1 | t,
      u,
      n,
      l
    ));
  }
  function Xd(e, t) {
    Cs(8390656, 8, e, t);
  }
  function Zc(e, t) {
    Os(2048, 8, e, t);
  }
  function I0(e) {
    re.flags |= 4;
    var t = re.updateQueue;
    if (t === null)
      t = Rs(), re.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function $d(e) {
    var t = Pe().memoizedState;
    return I0({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Vd(e, t) {
    return Os(4, 2, e, t);
  }
  function Qd(e, t) {
    return Os(4, 4, e, t);
  }
  function Zd(e, t) {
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
  function Kd(e, t, n) {
    n = n != null ? n.concat([e]) : null, Os(4, 4, Zd.bind(null, t, e), n);
  }
  function Kc() {
  }
  function Fd(e, t) {
    var n = Pe();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    return t !== null && Bc(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e);
  }
  function Jd(e, t) {
    var n = Pe();
    t = t === void 0 ? null : t;
    var l = n.memoizedState;
    if (t !== null && Bc(t, l[1]))
      return l[0];
    if (l = e(), zl) {
      Hn(!0);
      try {
        e();
      } finally {
        Hn(!1);
      }
    }
    return n.memoizedState = [l, t], l;
  }
  function Fc(e, t, n) {
    return n === void 0 || (xn & 1073741824) !== 0 && (pe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Im(), re.lanes |= e, Wn |= e, n);
  }
  function Id(e, t, n, l) {
    return zt(n, t) ? n : fa.current !== null ? (e = Fc(e, n, l), zt(e, t) || (nt = !0), e) : (xn & 42) === 0 || (xn & 1073741824) !== 0 && (pe & 261930) === 0 ? (nt = !0, e.memoizedState = n) : (e = Im(), re.lanes |= e, Wn |= e, t);
  }
  function Wd(e, t, n, l, s) {
    var u = X.p;
    X.p = u !== 0 && 8 > u ? u : 8;
    var f = D.T, m = {};
    D.T = m, Wc(e, !1, t, n);
    try {
      var b = s(), M = D.S;
      if (M !== null && M(m, b), b !== null && typeof b == "object" && typeof b.then == "function") {
        var z = Q0(
          b,
          l
        );
        si(
          e,
          t,
          z,
          qt(e)
        );
      } else
        si(
          e,
          t,
          l,
          qt(e)
        );
    } catch (B) {
      si(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: B },
        qt()
      );
    } finally {
      X.p = u, f !== null && m.types !== null && (f.types = m.types), D.T = f;
    }
  }
  function W0() {
  }
  function Jc(e, t, n, l) {
    if (e.tag !== 5) throw Error(o(476));
    var s = Pd(e).queue;
    Wd(
      e,
      s,
      t,
      ee,
      n === null ? W0 : function() {
        return em(e), n(l);
      }
    );
  }
  function Pd(e) {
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
        lastRenderedReducer: Sn,
        lastRenderedState: ee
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
        lastRenderedReducer: Sn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function em(e) {
    var t = Pd(e);
    t.next === null && (t = e.alternate.memoizedState), si(
      e,
      t.next.queue,
      {},
      qt()
    );
  }
  function Ic() {
    return ot(Ni);
  }
  function tm() {
    return Pe().memoizedState;
  }
  function nm() {
    return Pe().memoizedState;
  }
  function P0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = qt();
          e = Qn(n);
          var l = Zn(t, e, n);
          l !== null && (Rt(l, t, n), ti(l, t, n)), t = { cache: Tc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ey(e, t, n) {
    var l = qt();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ds(e) ? am(t, n) : (n = gc(e, t, n, l), n !== null && (Rt(n, e, l), im(n, t, l)));
  }
  function lm(e, t, n) {
    var l = qt();
    si(e, t, n, l);
  }
  function si(e, t, n, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ds(e)) am(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var f = t.lastRenderedState, m = u(f, n);
          if (s.hasEagerState = !0, s.eagerState = m, zt(m, f))
            return ds(e, t, s, 0), Ue === null && fs(), !1;
        } catch {
        } finally {
        }
      if (n = gc(e, t, s, l), n !== null)
        return Rt(n, e, l), im(n, t, l), !0;
    }
    return !1;
  }
  function Wc(e, t, n, l) {
    if (l = {
      lane: 2,
      revertLane: Cr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ds(e)) {
      if (t) throw Error(o(479));
    } else
      t = gc(
        e,
        n,
        l,
        2
      ), t !== null && Rt(t, e, 2);
  }
  function Ds(e) {
    var t = e.alternate;
    return e === re || t !== null && t === re;
  }
  function am(e, t) {
    da = Es = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function im(e, t, n) {
    if ((n & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, n |= l, t.lanes = n, of(e, n);
    }
  }
  var ui = {
    readContext: ot,
    use: Ms,
    useCallback: Ze,
    useContext: Ze,
    useEffect: Ze,
    useImperativeHandle: Ze,
    useLayoutEffect: Ze,
    useInsertionEffect: Ze,
    useMemo: Ze,
    useReducer: Ze,
    useRef: Ze,
    useState: Ze,
    useDebugValue: Ze,
    useDeferredValue: Ze,
    useTransition: Ze,
    useSyncExternalStore: Ze,
    useId: Ze,
    useHostTransitionStatus: Ze,
    useFormState: Ze,
    useActionState: Ze,
    useOptimistic: Ze,
    useMemoCache: Ze,
    useCacheRefresh: Ze
  };
  ui.useEffectEvent = Ze;
  var sm = {
    readContext: ot,
    use: Ms,
    useCallback: function(e, t) {
      return vt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ot,
    useEffect: Xd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Cs(
        4194308,
        4,
        Zd.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Cs(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Cs(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = vt();
      t = t === void 0 ? null : t;
      var l = e();
      if (zl) {
        Hn(!0);
        try {
          e();
        } finally {
          Hn(!1);
        }
      }
      return n.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, n) {
      var l = vt();
      if (n !== void 0) {
        var s = n(t);
        if (zl) {
          Hn(!0);
          try {
            n(t);
          } finally {
            Hn(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = ey.bind(
        null,
        re,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = vt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Vc(e);
      var t = e.queue, n = lm.bind(null, re, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Kc,
    useDeferredValue: function(e, t) {
      var n = vt();
      return Fc(n, e, t);
    },
    useTransition: function() {
      var e = Vc(!1);
      return e = Wd.bind(
        null,
        re,
        e.queue,
        !0,
        !1
      ), vt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var l = re, s = vt();
      if (be) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = t(), Ue === null)
          throw Error(o(349));
        (pe & 127) !== 0 || Rd(l, t, n);
      }
      s.memoizedState = n;
      var u = { value: n, getSnapshot: t };
      return s.queue = u, Xd(Ad.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, ha(
        9,
        { destroy: void 0 },
        Md.bind(
          null,
          l,
          u,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = vt(), t = Ue.identifierPrefix;
      if (be) {
        var n = sn, l = an;
        n = (l & ~(1 << 32 - Dt(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ts++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Z0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ic,
    useFormState: Hd,
    useActionState: Hd,
    useOptimistic: function(e) {
      var t = vt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = Wc.bind(
        null,
        re,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Yc,
    useCacheRefresh: function() {
      return vt().memoizedState = P0.bind(
        null,
        re
      );
    },
    useEffectEvent: function(e) {
      var t = vt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Re & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Pc = {
    readContext: ot,
    use: Ms,
    useCallback: Fd,
    useContext: ot,
    useEffect: Zc,
    useImperativeHandle: Kd,
    useInsertionEffect: Vd,
    useLayoutEffect: Qd,
    useMemo: Jd,
    useReducer: As,
    useRef: Yd,
    useState: function() {
      return As(Sn);
    },
    useDebugValue: Kc,
    useDeferredValue: function(e, t) {
      var n = Pe();
      return Id(
        n,
        De.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = As(Sn)[0], t = Pe().memoizedState;
      return [
        typeof e == "boolean" ? e : ii(e),
        t
      ];
    },
    useSyncExternalStore: Td,
    useId: tm,
    useHostTransitionStatus: Ic,
    useFormState: qd,
    useActionState: qd,
    useOptimistic: function(e, t) {
      var n = Pe();
      return Dd(n, De, e, t);
    },
    useMemoCache: Yc,
    useCacheRefresh: nm
  };
  Pc.useEffectEvent = $d;
  var um = {
    readContext: ot,
    use: Ms,
    useCallback: Fd,
    useContext: ot,
    useEffect: Zc,
    useImperativeHandle: Kd,
    useInsertionEffect: Vd,
    useLayoutEffect: Qd,
    useMemo: Jd,
    useReducer: $c,
    useRef: Yd,
    useState: function() {
      return $c(Sn);
    },
    useDebugValue: Kc,
    useDeferredValue: function(e, t) {
      var n = Pe();
      return De === null ? Fc(n, e, t) : Id(
        n,
        De.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = $c(Sn)[0], t = Pe().memoizedState;
      return [
        typeof e == "boolean" ? e : ii(e),
        t
      ];
    },
    useSyncExternalStore: Td,
    useId: tm,
    useHostTransitionStatus: Ic,
    useFormState: Gd,
    useActionState: Gd,
    useOptimistic: function(e, t) {
      var n = Pe();
      return De !== null ? Dd(n, De, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Yc,
    useCacheRefresh: nm
  };
  um.useEffectEvent = $d;
  function er(e, t, n, l) {
    t = e.memoizedState, n = n(l, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var tr = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var l = qt(), s = Qn(l);
      s.payload = t, n != null && (s.callback = n), t = Zn(e, s, l), t !== null && (Rt(t, e, l), ti(t, e, l));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var l = qt(), s = Qn(l);
      s.tag = 1, s.payload = t, n != null && (s.callback = n), t = Zn(e, s, l), t !== null && (Rt(t, e, l), ti(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = qt(), l = Qn(n);
      l.tag = 2, t != null && (l.callback = t), t = Zn(e, l, n), t !== null && (Rt(t, e, n), ti(t, e, n));
    }
  };
  function cm(e, t, n, l, s, u, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, f) : t.prototype && t.prototype.isPureReactComponent ? !Za(n, l) || !Za(s, u) : !0;
  }
  function rm(e, t, n, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && tr.enqueueReplaceState(t, t.state, null);
  }
  function wl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var l in t)
        l !== "ref" && (n[l] = t[l]);
    }
    if (e = e.defaultProps) {
      n === t && (n = T({}, n));
      for (var s in e)
        n[s] === void 0 && (n[s] = e[s]);
    }
    return n;
  }
  function om(e) {
    os(e);
  }
  function fm(e) {
    console.error(e);
  }
  function dm(e) {
    os(e);
  }
  function zs(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function mm(e, t, n) {
    try {
      var l = e.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function nr(e, t, n) {
    return n = Qn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      zs(e, t);
    }, n;
  }
  function hm(e) {
    return e = Qn(e), e.tag = 3, e;
  }
  function gm(e, t, n, l) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        mm(t, n, l);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      mm(t, n, l), typeof s != "function" && (Pn === null ? Pn = /* @__PURE__ */ new Set([this]) : Pn.add(this));
      var m = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function ty(e, t, n, l, s) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = n.alternate, t !== null && sa(
        t,
        n,
        s,
        !0
      ), n = Ut.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
            return Jt === null ? Vs() : n.alternate === null && Ke === 0 && (Ke = 3), n.flags &= -257, n.flags |= 65536, n.lanes = s, l === xs ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Rr(e, l, s)), !1;
          case 22:
            return n.flags |= 65536, l === xs ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Rr(e, l, s)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return Rr(e, l, s), Vs(), !1;
    }
    if (be)
      return t = Ut.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Sc && (e = Error(o(422), { cause: l }), Ja(Qt(e, n)))) : (l !== Sc && (t = Error(o(423), {
        cause: l
      }), Ja(
        Qt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = Qt(l, n), s = nr(
        e.stateNode,
        l,
        s
      ), Dc(e, s), Ke !== 4 && (Ke = 2)), !1;
    var u = Error(o(520), { cause: l });
    if (u = Qt(u, n), gi === null ? gi = [u] : gi.push(u), Ke !== 4 && (Ke = 2), t === null) return !0;
    l = Qt(l, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = s & -s, n.lanes |= e, e = nr(n.stateNode, l, e), Dc(n, e), !1;
        case 1:
          if (t = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Pn === null || !Pn.has(u))))
            return n.flags |= 65536, s &= -s, n.lanes |= s, s = hm(s), gm(
              s,
              e,
              n,
              l
            ), Dc(n, s), !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var lr = Error(o(461)), nt = !1;
  function ft(e, t, n, l) {
    t.child = e === null ? bd(t, null, n, l) : Dl(
      t,
      e.child,
      n,
      l
    );
  }
  function pm(e, t, n, l, s) {
    n = n.render;
    var u = t.ref;
    if ("ref" in l) {
      var f = {};
      for (var m in l)
        m !== "ref" && (f[m] = l[m]);
    } else f = l;
    return Ml(t), l = Hc(
      e,
      t,
      n,
      f,
      u,
      s
    ), m = qc(), e !== null && !nt ? (kc(e, t, s), _n(e, t, s)) : (be && m && bc(t), t.flags |= 1, ft(e, t, l, s), t.child);
  }
  function vm(e, t, n, l, s) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !pc(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = u, ym(
        e,
        t,
        u,
        l,
        s
      )) : (e = hs(
        n.type,
        null,
        l,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !fr(e, s)) {
      var f = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Za, n(f, l) && e.ref === t.ref)
        return _n(e, t, s);
    }
    return t.flags |= 1, e = pn(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ym(e, t, n, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Za(u, l) && e.ref === t.ref)
        if (nt = !1, t.pendingProps = l = u, fr(e, s))
          (e.flags & 131072) !== 0 && (nt = !0);
        else
          return t.lanes = e.lanes, _n(e, t, s);
    }
    return ar(
      e,
      t,
      n,
      l,
      s
    );
  }
  function bm(e, t, n, l) {
    var s = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, e !== null) {
          for (l = t.child = e.child, s = 0; l !== null; )
            s = s | l.lanes | l.childLanes, l = l.sibling;
          l = s & ~u;
        } else l = 0, t.child = null;
        return xm(
          e,
          t,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ys(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? _d(t, u) : wc(), Nd(t);
      else
        return l = t.lanes = 536870912, xm(
          e,
          t,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (ys(t, u.cachePool), _d(t, u), Fn(), t.memoizedState = null) : (e !== null && ys(t, null), wc(), Fn());
    return ft(e, t, s, n), t.child;
  }
  function ci(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function xm(e, t, n, l, s) {
    var u = Mc();
    return u = u === null ? null : { parent: et._currentValue, pool: u }, t.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, e !== null && ys(t, null), wc(), Nd(t), e !== null && sa(e, t, l, !0), t.childLanes = s, null;
  }
  function ws(e, t) {
    return t = Ls(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Sm(e, t, n) {
    return Dl(t, e.child, null, n), e = ws(t, t.pendingProps), e.flags |= 2, Lt(t), t.memoizedState = null, e;
  }
  function ny(e, t, n) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (be) {
        if (l.mode === "hidden")
          return e = ws(t, l), t.lanes = 536870912, ci(null, e);
        if (Lc(t), (e = Ge) ? (e = zh(
          e,
          Ft
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Gn !== null ? { id: an, overflow: sn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = ad(e), n.return = t, t.child = n, rt = t, Ge = null)) : e = null, e === null) throw Xn(t);
        return t.lanes = 536870912, null;
      }
      return ws(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (Lc(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Sm(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (nt || sa(e, t, n, !1), s = (n & e.childLanes) !== 0, nt || s) {
        if (l = Ue, l !== null && (f = ff(l, n), f !== 0 && f !== u.retryLane))
          throw u.retryLane = f, jl(e, f), Rt(l, e, f), lr;
        Vs(), t = Sm(
          e,
          t,
          n
        );
      } else
        e = u.treeContext, Ge = It(f.nextSibling), rt = t, be = !0, Yn = null, Ft = !1, e !== null && ud(t, e), t = ws(t, l), t.flags |= 4096;
      return t;
    }
    return e = pn(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Us(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function ar(e, t, n, l, s) {
    return Ml(t), n = Hc(
      e,
      t,
      n,
      l,
      void 0,
      s
    ), l = qc(), e !== null && !nt ? (kc(e, t, s), _n(e, t, s)) : (be && l && bc(t), t.flags |= 1, ft(e, t, n, s), t.child);
  }
  function _m(e, t, n, l, s, u) {
    return Ml(t), t.updateQueue = null, n = Ed(
      t,
      l,
      n,
      s
    ), jd(e), l = qc(), e !== null && !nt ? (kc(e, t, u), _n(e, t, u)) : (be && l && bc(t), t.flags |= 1, ft(e, t, n, u), t.child);
  }
  function Nm(e, t, n, l, s) {
    if (Ml(t), t.stateNode === null) {
      var u = na, f = n.contextType;
      typeof f == "object" && f !== null && (u = ot(f)), u = new n(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = tr, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, Cc(t), f = n.contextType, u.context = typeof f == "object" && f !== null ? ot(f) : na, u.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (er(
        t,
        n,
        f,
        l
      ), u.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && tr.enqueueReplaceState(u, u.state, null), li(t, l, u, s), ni(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var m = t.memoizedProps, b = wl(n, m);
      u.props = b;
      var M = u.context, z = n.contextType;
      f = na, typeof z == "object" && z !== null && (f = ot(z));
      var B = n.getDerivedStateFromProps;
      z = typeof B == "function" || typeof u.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (m || M !== f) && rm(
        t,
        u,
        l,
        f
      ), Vn = !1;
      var A = t.memoizedState;
      u.state = A, li(t, l, u, s), ni(), M = t.memoizedState, m || A !== M || Vn ? (typeof B == "function" && (er(
        t,
        n,
        B,
        l
      ), M = t.memoizedState), (b = Vn || cm(
        t,
        n,
        b,
        l,
        A,
        M,
        f
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = M), u.props = l, u.state = M, u.context = f, l = b) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, Oc(e, t), f = t.memoizedProps, z = wl(n, f), u.props = z, B = t.pendingProps, A = u.context, M = n.contextType, b = na, typeof M == "object" && M !== null && (b = ot(M)), m = n.getDerivedStateFromProps, (M = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== B || A !== b) && rm(
        t,
        u,
        l,
        b
      ), Vn = !1, A = t.memoizedState, u.state = A, li(t, l, u, s), ni();
      var C = t.memoizedState;
      f !== B || A !== C || Vn || e !== null && e.dependencies !== null && ps(e.dependencies) ? (typeof m == "function" && (er(
        t,
        n,
        m,
        l
      ), C = t.memoizedState), (z = Vn || cm(
        t,
        n,
        z,
        l,
        A,
        C,
        b
      ) || e !== null && e.dependencies !== null && ps(e.dependencies)) ? (M || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, C, b), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        C,
        b
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = C), u.props = l, u.state = C, u.context = b, l = z) : (typeof u.componentDidUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, Us(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = Dl(
      t,
      e.child,
      null,
      s
    ), t.child = Dl(
      t,
      null,
      n,
      s
    )) : ft(e, t, n, s), t.memoizedState = u.state, e = t.child) : e = _n(
      e,
      t,
      s
    ), e;
  }
  function jm(e, t, n, l) {
    return Tl(), t.flags |= 256, ft(e, t, n, l), t.child;
  }
  var ir = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function sr(e) {
    return { baseLanes: e, cachePool: md() };
  }
  function ur(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Ht), e;
  }
  function Em(e, t, n) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, f;
    if ((f = u) || (f = e !== null && e.memoizedState === null ? !1 : (We.current & 2) !== 0), f && (s = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (be) {
        if (s ? Kn(t) : Fn(), (e = Ge) ? (e = zh(
          e,
          Ft
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Gn !== null ? { id: an, overflow: sn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = ad(e), n.return = t, t.child = n, rt = t, Ge = null)) : e = null, e === null) throw Xn(t);
        return Xr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var m = l.children;
      return l = l.fallback, s ? (Fn(), s = t.mode, m = Ls(
        { mode: "hidden", children: m },
        s
      ), l = El(
        l,
        s,
        n,
        null
      ), m.return = t, l.return = t, m.sibling = l, t.child = m, l = t.child, l.memoizedState = sr(n), l.childLanes = ur(
        e,
        f,
        n
      ), t.memoizedState = ir, ci(null, l)) : (Kn(t), cr(t, m));
    }
    var b = e.memoizedState;
    if (b !== null && (m = b.dehydrated, m !== null)) {
      if (u)
        t.flags & 256 ? (Kn(t), t.flags &= -257, t = rr(
          e,
          t,
          n
        )) : t.memoizedState !== null ? (Fn(), t.child = e.child, t.flags |= 128, t = null) : (Fn(), m = l.fallback, s = t.mode, l = Ls(
          { mode: "visible", children: l.children },
          s
        ), m = El(
          m,
          s,
          n,
          null
        ), m.flags |= 2, l.return = t, m.return = t, l.sibling = m, t.child = l, Dl(
          t,
          e.child,
          null,
          n
        ), l = t.child, l.memoizedState = sr(n), l.childLanes = ur(
          e,
          f,
          n
        ), t.memoizedState = ir, t = ci(null, l));
      else if (Kn(t), Xr(m)) {
        if (f = m.nextSibling && m.nextSibling.dataset, f) var M = f.dgst;
        f = M, l = Error(o(419)), l.stack = "", l.digest = f, Ja({ value: l, source: null, stack: null }), t = rr(
          e,
          t,
          n
        );
      } else if (nt || sa(e, t, n, !1), f = (n & e.childLanes) !== 0, nt || f) {
        if (f = Ue, f !== null && (l = ff(f, n), l !== 0 && l !== b.retryLane))
          throw b.retryLane = l, jl(e, l), Rt(f, e, l), lr;
        Yr(m) || Vs(), t = rr(
          e,
          t,
          n
        );
      } else
        Yr(m) ? (t.flags |= 192, t.child = e.child, t = null) : (e = b.treeContext, Ge = It(
          m.nextSibling
        ), rt = t, be = !0, Yn = null, Ft = !1, e !== null && ud(t, e), t = cr(
          t,
          l.children
        ), t.flags |= 4096);
      return t;
    }
    return s ? (Fn(), m = l.fallback, s = t.mode, b = e.child, M = b.sibling, l = pn(b, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = b.subtreeFlags & 65011712, M !== null ? m = pn(
      M,
      m
    ) : (m = El(
      m,
      s,
      n,
      null
    ), m.flags |= 2), m.return = t, l.return = t, l.sibling = m, t.child = l, ci(null, l), l = t.child, m = e.child.memoizedState, m === null ? m = sr(n) : (s = m.cachePool, s !== null ? (b = et._currentValue, s = s.parent !== b ? { parent: b, pool: b } : s) : s = md(), m = {
      baseLanes: m.baseLanes | n,
      cachePool: s
    }), l.memoizedState = m, l.childLanes = ur(
      e,
      f,
      n
    ), t.memoizedState = ir, ci(e.child, l)) : (Kn(t), n = e.child, e = n.sibling, n = pn(n, {
      mode: "visible",
      children: l.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function cr(e, t) {
    return t = Ls(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ls(e, t) {
    return e = wt(22, e, null, t), e.lanes = 0, e;
  }
  function rr(e, t, n) {
    return Dl(t, e.child, null, n), e = cr(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Tm(e, t, n) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), jc(e.return, t, n);
  }
  function or(e, t, n, l, s, u) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: s,
      treeForkCount: u
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = l, f.tail = n, f.tailMode = s, f.treeForkCount = u);
  }
  function Rm(e, t, n) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var f = We.current, m = (f & 2) !== 0;
    if (m ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, k(We, f), ft(e, t, l, n), l = be ? Fa : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Tm(e, n, t);
        else if (e.tag === 19)
          Tm(e, n, t);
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
    switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; )
          e = n.alternate, e !== null && js(e) === null && (s = n), n = n.sibling;
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), or(
          t,
          !1,
          s,
          n,
          u,
          l
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && js(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        or(
          t,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        or(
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
  function _n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Wn |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (sa(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = pn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = pn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function fr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ps(e)));
  }
  function ly(e, t, n) {
    switch (t.tag) {
      case 3:
        Je(t, t.stateNode.containerInfo), $n(t, et, e.memoizedState.cache), Tl();
        break;
      case 27:
      case 5:
        Ln(t);
        break;
      case 4:
        Je(t, t.stateNode.containerInfo);
        break;
      case 10:
        $n(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Lc(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null ? (Kn(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Em(e, t, n) : (Kn(t), e = _n(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        Kn(t);
        break;
      case 19:
        var s = (e.flags & 128) !== 0;
        if (l = (n & t.childLanes) !== 0, l || (sa(
          e,
          t,
          n,
          !1
        ), l = (n & t.childLanes) !== 0), s) {
          if (l)
            return Rm(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), k(We, We.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, bm(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        $n(t, et, e.memoizedState.cache);
    }
    return _n(e, t, n);
  }
  function Mm(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        nt = !0;
      else {
        if (!fr(e, n) && (t.flags & 128) === 0)
          return nt = !1, ly(
            e,
            t,
            n
          );
        nt = (e.flags & 131072) !== 0;
      }
    else
      nt = !1, be && (t.flags & 1048576) !== 0 && sd(t, Fa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = Cl(t.elementType), t.type = e, typeof e == "function")
            pc(e) ? (l = wl(e, l), t.tag = 1, t = Nm(
              null,
              t,
              e,
              l,
              n
            )) : (t.tag = 0, t = ar(
              null,
              t,
              e,
              l,
              n
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === q) {
                t.tag = 11, t = pm(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              } else if (s === G) {
                t.tag = 14, t = vm(
                  null,
                  t,
                  e,
                  l,
                  n
                );
                break e;
              }
            }
            throw t = ne(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return ar(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return l = t.type, s = wl(
          l,
          t.pendingProps
        ), Nm(
          e,
          t,
          l,
          s,
          n
        );
      case 3:
        e: {
          if (Je(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          s = u.element, Oc(e, t), li(t, l, null, n);
          var f = t.memoizedState;
          if (l = f.cache, $n(t, et, l), l !== u.cache && Ec(
            t,
            [et],
            n,
            !0
          ), ni(), l = f.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = jm(
                e,
                t,
                l,
                n
              );
              break e;
            } else if (l !== s) {
              s = Qt(
                Error(o(424)),
                t
              ), Ja(s), t = jm(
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
              for (Ge = It(e.firstChild), rt = t, be = !0, Yn = null, Ft = !0, n = bd(
                t,
                null,
                l,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 4096, n = n.sibling;
            }
          else {
            if (Tl(), l === s) {
              t = _n(
                e,
                t,
                n
              );
              break e;
            }
            ft(e, t, l, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Us(e, t), e === null ? (n = qh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : be || (n = t.type, e = t.pendingProps, l = Ws(
          ce.current
        ).createElement(n), l[ct] = t, l[St] = e, dt(l, n, e), it(l), t.stateNode = l) : t.memoizedState = qh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ln(t), e === null && be && (l = t.stateNode = Lh(
          t.type,
          t.pendingProps,
          ce.current
        ), rt = t, Ft = !0, s = Ge, ll(t.type) ? ($r = s, Ge = It(l.firstChild)) : Ge = s), ft(
          e,
          t,
          t.pendingProps.children,
          n
        ), Us(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && be && ((s = l = Ge) && (l = zy(
          l,
          t.type,
          t.pendingProps,
          Ft
        ), l !== null ? (t.stateNode = l, rt = t, Ge = It(l.firstChild), Ft = !1, s = !0) : s = !1), s || Xn(t)), Ln(t), s = t.type, u = t.pendingProps, f = e !== null ? e.memoizedProps : null, l = u.children, qr(s, u) ? l = null : f !== null && qr(s, f) && (t.flags |= 32), t.memoizedState !== null && (s = Hc(
          e,
          t,
          K0,
          null,
          null,
          n
        ), Ni._currentValue = s), Us(e, t), ft(e, t, l, n), t.child;
      case 6:
        return e === null && be && ((e = n = Ge) && (n = wy(
          n,
          t.pendingProps,
          Ft
        ), n !== null ? (t.stateNode = n, rt = t, Ge = null, e = !0) : e = !1), e || Xn(t)), null;
      case 13:
        return Em(e, t, n);
      case 4:
        return Je(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = Dl(
          t,
          null,
          l,
          n
        ) : ft(e, t, l, n), t.child;
      case 11:
        return pm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return ft(
          e,
          t,
          t.pendingProps,
          n
        ), t.child;
      case 8:
        return ft(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return ft(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return l = t.pendingProps, $n(t, t.type, l.value), ft(e, t, l.children, n), t.child;
      case 9:
        return s = t.type._context, l = t.pendingProps.children, Ml(t), s = ot(s), l = l(s), t.flags |= 1, ft(e, t, l, n), t.child;
      case 14:
        return vm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return ym(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Rm(e, t, n);
      case 31:
        return ny(e, t, n);
      case 22:
        return bm(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Ml(t), l = ot(et), e === null ? (s = Mc(), s === null && (s = Ue, u = Tc(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= n), s = u), t.memoizedState = { parent: l, cache: s }, Cc(t), $n(t, et, s)) : ((e.lanes & n) !== 0 && (Oc(e, t), li(t, null, null, n), ni()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), $n(t, et, l)) : (l = u.cache, $n(t, et, l), l !== s.cache && Ec(
          t,
          [et],
          n,
          !0
        ))), ft(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Nn(e) {
    e.flags |= 4;
  }
  function dr(e, t, n, l, s) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (th()) e.flags |= 8192;
        else
          throw Ol = xs, Ac;
    } else e.flags &= -16777217;
  }
  function Am(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !$h(t))
      if (th()) e.flags |= 8192;
      else
        throw Ol = xs, Ac;
  }
  function Bs(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? cf() : 536870912, e.lanes |= t, ya |= t);
  }
  function ri(e, t) {
    if (!be)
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
  function Ye(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, l = 0;
    if (t)
      for (var s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, l |= s.subtreeFlags & 65011712, l |= s.flags & 65011712, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        n |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = n, t;
  }
  function ay(e, t, n) {
    var l = t.pendingProps;
    switch (xc(t), t.tag) {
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
        return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), bn(et), Ve(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ia(t) ? Nn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, _c())), Ye(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (Nn(t), u !== null ? (Ye(t), Am(t, u)) : (Ye(t), dr(
          t,
          s,
          null,
          l,
          n
        ))) : u ? u !== e.memoizedState ? (Nn(t), Ye(t), Am(t, u)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Nn(t), Ye(t), dr(
          t,
          s,
          e,
          l,
          n
        )), null;
      case 27:
        if (pl(t), n = ce.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Nn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          e = Q.current, ia(t) ? cd(t) : (e = Lh(s, l, n), t.stateNode = e, Nn(t));
        }
        return Ye(t), null;
      case 5:
        if (pl(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && Nn(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ye(t), null;
          }
          if (u = Q.current, ia(t))
            cd(t);
          else {
            var f = Ws(
              ce.current
            );
            switch (u) {
              case 1:
                u = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                u = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    u = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    u = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    u = f.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? f.createElement("select", {
                      is: l.is
                    }) : f.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? f.createElement(s, { is: l.is }) : f.createElement(s);
                }
            }
            u[ct] = t, u[St] = l;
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
            e: switch (dt(u, s, l), s) {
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
            l && Nn(t);
          }
        }
        return Ye(t), dr(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && Nn(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ce.current, ia(t)) {
            if (e = t.stateNode, n = t.memoizedProps, l = null, s = rt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[ct] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Eh(e.nodeValue, n)), e || Xn(t, !0);
          } else
            e = Ws(e).createTextNode(
              l
            ), e[ct] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = ia(t), n !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[ct] = t;
            } else
              Tl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            n = _c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ye(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = ia(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(o(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(o(317));
              s[ct] = t;
            } else
              Tl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), s = !1;
          } else
            s = _c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
        }
        return Lt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Bs(t, t.updateQueue), Ye(t), null);
      case 4:
        return Ve(), e === null && wr(t.stateNode.containerInfo), Ye(t), null;
      case 10:
        return bn(t.type), Ye(t), null;
      case 19:
        if (L(We), l = t.memoizedState, l === null) return Ye(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) ri(l, !1);
          else {
            if (Ke !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = js(e), u !== null) {
                  for (t.flags |= 128, ri(l, !1), e = u.updateQueue, t.updateQueue = e, Bs(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    ld(n, e), n = n.sibling;
                  return k(
                    We,
                    We.current & 1 | 2
                  ), be && vn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && ke() > Ys && (t.flags |= 128, s = !0, ri(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = js(u), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, Bs(t, e), ri(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !be)
                return Ye(t), null;
            } else
              2 * ke() - l.renderingStartTime > Ys && n !== 536870912 && (t.flags |= 128, s = !0, ri(l, !1), t.lanes = 4194304);
          l.isBackwards ? (u.sibling = t.child, t.child = u) : (e = l.last, e !== null ? e.sibling = u : t.child = u, l.last = u);
        }
        return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = ke(), e.sibling = null, n = We.current, k(
          We,
          s ? n & 1 | 2 : n & 1
        ), be && vn(t, l.treeForkCount), e) : (Ye(t), null);
      case 22:
      case 23:
        return Lt(t), Uc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), n = t.updateQueue, n !== null && Bs(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && L(Al), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), bn(et), Ye(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function iy(e, t) {
    switch (xc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return bn(et), Ve(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return pl(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Lt(t), t.alternate === null)
            throw Error(o(340));
          Tl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Lt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Tl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return L(We), null;
      case 4:
        return Ve(), null;
      case 10:
        return bn(t.type), null;
      case 22:
      case 23:
        return Lt(t), Uc(), e !== null && L(Al), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return bn(et), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Cm(e, t) {
    switch (xc(t), t.tag) {
      case 3:
        bn(et), Ve();
        break;
      case 26:
      case 27:
      case 5:
        pl(t);
        break;
      case 4:
        Ve();
        break;
      case 31:
        t.memoizedState !== null && Lt(t);
        break;
      case 13:
        Lt(t);
        break;
      case 19:
        L(We);
        break;
      case 10:
        bn(t.type);
        break;
      case 22:
      case 23:
        Lt(t), Uc(), e !== null && L(Al);
        break;
      case 24:
        bn(et);
    }
  }
  function oi(e, t) {
    try {
      var n = t.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        n = s;
        do {
          if ((n.tag & e) === e) {
            l = void 0;
            var u = n.create, f = n.inst;
            l = u(), f.destroy = l;
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (m) {
      Ae(t, t.return, m);
    }
  }
  function Jn(e, t, n) {
    try {
      var l = t.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var f = l.inst, m = f.destroy;
            if (m !== void 0) {
              f.destroy = void 0, s = t;
              var b = n, M = m;
              try {
                M();
              } catch (z) {
                Ae(
                  s,
                  b,
                  z
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (z) {
      Ae(t, t.return, z);
    }
  }
  function Om(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Sd(t, n);
      } catch (l) {
        Ae(e, e.return, l);
      }
    }
  }
  function Dm(e, t, n) {
    n.props = wl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      Ae(e, t, l);
    }
  }
  function fi(e, t) {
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
    } catch (s) {
      Ae(e, t, s);
    }
  }
  function un(e, t) {
    var n = e.ref, l = e.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Ae(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Ae(e, t, s);
        }
      else n.current = null;
  }
  function zm(e) {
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
    } catch (s) {
      Ae(e, e.return, s);
    }
  }
  function mr(e, t, n) {
    try {
      var l = e.stateNode;
      Ry(l, e.type, n, t), l[St] = t;
    } catch (s) {
      Ae(e, e.return, s);
    }
  }
  function wm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ll(e.type) || e.tag === 4;
  }
  function hr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || wm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ll(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gr(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = hn));
    else if (l !== 4 && (l === 27 && ll(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
      for (gr(e, t, n), e = e.sibling; e !== null; )
        gr(e, t, n), e = e.sibling;
  }
  function Hs(e, t, n) {
    var l = e.tag;
    if (l === 5 || l === 6)
      e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (l !== 4 && (l === 27 && ll(e.type) && (n = e.stateNode), e = e.child, e !== null))
      for (Hs(e, t, n), e = e.sibling; e !== null; )
        Hs(e, t, n), e = e.sibling;
  }
  function Um(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      dt(t, l, n), t[ct] = e, t[St] = n;
    } catch (u) {
      Ae(e, e.return, u);
    }
  }
  var jn = !1, lt = !1, pr = !1, Lm = typeof WeakSet == "function" ? WeakSet : Set, st = null;
  function sy(e, t) {
    if (e = e.containerInfo, Br = iu, e = Kf(e), rc(e)) {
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
            var s = l.anchorOffset, u = l.focusNode;
            l = l.focusOffset;
            try {
              n.nodeType, u.nodeType;
            } catch {
              n = null;
              break e;
            }
            var f = 0, m = -1, b = -1, M = 0, z = 0, B = e, A = null;
            t: for (; ; ) {
              for (var C; B !== n || s !== 0 && B.nodeType !== 3 || (m = f + s), B !== u || l !== 0 && B.nodeType !== 3 || (b = f + l), B.nodeType === 3 && (f += B.nodeValue.length), (C = B.firstChild) !== null; )
                A = B, B = C;
              for (; ; ) {
                if (B === e) break t;
                if (A === n && ++M === s && (m = f), A === u && ++z === l && (b = f), (C = B.nextSibling) !== null) break;
                B = A, A = B.parentNode;
              }
              B = C;
            }
            n = m === -1 || b === -1 ? null : { start: m, end: b };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Hr = { focusedElem: e, selectionRange: n }, iu = !1, st = t; st !== null; )
      if (t = st, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, st = e;
      else
        for (; st !== null; ) {
          switch (t = st, u = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (n = 0; n < e.length; n++)
                  s = e[n], s.ref.impl = s.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                e = void 0, n = t, s = u.memoizedProps, u = u.memoizedState, l = n.stateNode;
                try {
                  var Z = wl(
                    n.type,
                    s
                  );
                  e = l.getSnapshotBeforeUpdate(
                    Z,
                    u
                  ), l.__reactInternalSnapshotBeforeUpdate = e;
                } catch (le) {
                  Ae(
                    n,
                    n.return,
                    le
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9)
                  Gr(e);
                else if (n === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Gr(e);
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
            e.return = t.return, st = e;
            break;
          }
          st = t.return;
        }
  }
  function Bm(e, t, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Tn(e, n), l & 4 && oi(5, n);
        break;
      case 1:
        if (Tn(e, n), l & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Ae(n, n.return, f);
            }
          else {
            var s = wl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                s,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Ae(
                n,
                n.return,
                f
              );
            }
          }
        l & 64 && Om(n), l & 512 && fi(n, n.return);
        break;
      case 3:
        if (Tn(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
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
            Sd(e, t);
          } catch (f) {
            Ae(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Um(n);
      case 26:
      case 5:
        Tn(e, n), t === null && l & 4 && zm(n), l & 512 && fi(n, n.return);
        break;
      case 12:
        Tn(e, n);
        break;
      case 31:
        Tn(e, n), l & 4 && km(e, n);
        break;
      case 13:
        Tn(e, n), l & 4 && Gm(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gy.bind(
          null,
          n
        ), Uy(e, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || jn, !l) {
          t = t !== null && t.memoizedState !== null || lt, s = jn;
          var u = lt;
          jn = l, (lt = t) && !u ? Rn(
            e,
            n,
            (n.subtreeFlags & 8772) !== 0
          ) : Tn(e, n), jn = s, lt = u;
        }
        break;
      case 30:
        break;
      default:
        Tn(e, n);
    }
  }
  function Hm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Hm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Qu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $e = null, Nt = !1;
  function En(e, t, n) {
    for (n = n.child; n !== null; )
      qm(e, t, n), n = n.sibling;
  }
  function qm(e, t, n) {
    if (Ot && typeof Ot.onCommitFiberUnmount == "function")
      try {
        Ot.onCommitFiberUnmount(dn, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        lt || un(n, t), En(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        lt || un(n, t);
        var l = $e, s = Nt;
        ll(n.type) && ($e = n.stateNode, Nt = !1), En(
          e,
          t,
          n
        ), xi(n.stateNode), $e = l, Nt = s;
        break;
      case 5:
        lt || un(n, t);
      case 6:
        if (l = $e, s = Nt, $e = null, En(
          e,
          t,
          n
        ), $e = l, Nt = s, $e !== null)
          if (Nt)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(n.stateNode);
            } catch (u) {
              Ae(
                n,
                t,
                u
              );
            }
          else
            try {
              $e.removeChild(n.stateNode);
            } catch (u) {
              Ae(
                n,
                t,
                u
              );
            }
        break;
      case 18:
        $e !== null && (Nt ? (e = $e, Oh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ta(e)) : Oh($e, n.stateNode));
        break;
      case 4:
        l = $e, s = Nt, $e = n.stateNode.containerInfo, Nt = !0, En(
          e,
          t,
          n
        ), $e = l, Nt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Jn(2, n, t), lt || Jn(4, n, t), En(
          e,
          t,
          n
        );
        break;
      case 1:
        lt || (un(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && Dm(
          n,
          t,
          l
        )), En(
          e,
          t,
          n
        );
        break;
      case 21:
        En(
          e,
          t,
          n
        );
        break;
      case 22:
        lt = (l = lt) || n.memoizedState !== null, En(
          e,
          t,
          n
        ), lt = l;
        break;
      default:
        En(
          e,
          t,
          n
        );
    }
  }
  function km(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ta(e);
      } catch (n) {
        Ae(t, t.return, n);
      }
    }
  }
  function Gm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ta(e);
      } catch (n) {
        Ae(t, t.return, n);
      }
  }
  function uy(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Lm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Lm()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function qs(e, t) {
    var n = uy(e);
    t.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var s = py.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function jt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var s = n[l], u = e, f = t, m = f;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (ll(m.type)) {
                $e = m.stateNode, Nt = !1;
                break e;
              }
              break;
            case 5:
              $e = m.stateNode, Nt = !1;
              break e;
            case 3:
            case 4:
              $e = m.stateNode.containerInfo, Nt = !0;
              break e;
          }
          m = m.return;
        }
        if ($e === null) throw Error(o(160));
        qm(u, f, s), $e = null, Nt = !1, u = s.alternate, u !== null && (u.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ym(t, e), t = t.sibling;
  }
  var en = null;
  function Ym(e, t) {
    var n = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        jt(t, e), Et(e), l & 4 && (Jn(3, e, e.return), oi(3, e), Jn(5, e, e.return));
        break;
      case 1:
        jt(t, e), Et(e), l & 512 && (lt || n === null || un(n, n.return)), l & 64 && jn && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
        break;
      case 26:
        var s = en;
        if (jt(t, e), Et(e), l & 512 && (lt || n === null || un(n, n.return)), l & 4) {
          var u = n !== null ? n.memoizedState : null;
          if (l = e.memoizedState, n === null)
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  l = e.type, n = e.memoizedProps, s = s.ownerDocument || s;
                  t: switch (l) {
                    case "title":
                      u = s.getElementsByTagName("title")[0], (!u || u[Ha] || u[ct] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = s.createElement(l), s.head.insertBefore(
                        u,
                        s.querySelector("head > title")
                      )), dt(u, l, n), u[ct] = e, it(u), l = u;
                      break e;
                    case "link":
                      var f = Yh(
                        "link",
                        "href",
                        s
                      ).get(l + (n.href || ""));
                      if (f) {
                        for (var m = 0; m < f.length; m++)
                          if (u = f[m], u.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && u.getAttribute("rel") === (n.rel == null ? null : n.rel) && u.getAttribute("title") === (n.title == null ? null : n.title) && u.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                            f.splice(m, 1);
                            break t;
                          }
                      }
                      u = s.createElement(l), dt(u, l, n), s.head.appendChild(u);
                      break;
                    case "meta":
                      if (f = Yh(
                        "meta",
                        "content",
                        s
                      ).get(l + (n.content || ""))) {
                        for (m = 0; m < f.length; m++)
                          if (u = f[m], u.getAttribute("content") === (n.content == null ? null : "" + n.content) && u.getAttribute("name") === (n.name == null ? null : n.name) && u.getAttribute("property") === (n.property == null ? null : n.property) && u.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && u.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                            f.splice(m, 1);
                            break t;
                          }
                      }
                      u = s.createElement(l), dt(u, l, n), s.head.appendChild(u);
                      break;
                    default:
                      throw Error(o(468, l));
                  }
                  u[ct] = e, it(u), l = u;
                }
                e.stateNode = l;
              } else
                Xh(
                  s,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = Gh(
                s,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : u.count--, l === null ? Xh(
              s,
              e.type,
              e.stateNode
            ) : Gh(
              s,
              l,
              e.memoizedProps
            )) : l === null && e.stateNode !== null && mr(
              e,
              e.memoizedProps,
              n.memoizedProps
            );
        }
        break;
      case 27:
        jt(t, e), Et(e), l & 512 && (lt || n === null || un(n, n.return)), n !== null && l & 4 && mr(
          e,
          e.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (jt(t, e), Et(e), l & 512 && (lt || n === null || un(n, n.return)), e.flags & 32) {
          s = e.stateNode;
          try {
            Fl(s, "");
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        }
        l & 4 && e.stateNode != null && (s = e.memoizedProps, mr(
          e,
          s,
          n !== null ? n.memoizedProps : s
        )), l & 1024 && (pr = !0);
        break;
      case 6:
        if (jt(t, e), Et(e), l & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          l = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = l;
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        }
        break;
      case 3:
        if (tu = null, s = en, en = Ps(t.containerInfo), jt(t, e), en = s, Et(e), l & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            Ta(t.containerInfo);
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        pr && (pr = !1, Xm(e));
        break;
      case 4:
        l = en, en = Ps(
          e.stateNode.containerInfo
        ), jt(t, e), Et(e), en = l;
        break;
      case 12:
        jt(t, e), Et(e);
        break;
      case 31:
        jt(t, e), Et(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, qs(e, l)));
        break;
      case 13:
        jt(t, e), Et(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Gs = ke()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, qs(e, l)));
        break;
      case 22:
        s = e.memoizedState !== null;
        var b = n !== null && n.memoizedState !== null, M = jn, z = lt;
        if (jn = M || s, lt = z || b, jt(t, e), lt = z, jn = M, Et(e), l & 8192)
          e: for (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, s && (n === null || b || jn || lt || Ul(e)), n = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                b = n = t;
                try {
                  if (u = b.stateNode, s)
                    f = u.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                  else {
                    m = b.stateNode;
                    var B = b.memoizedProps.style, A = B != null && B.hasOwnProperty("display") ? B.display : null;
                    m.style.display = A == null || typeof A == "boolean" ? "" : ("" + A).trim();
                  }
                } catch (Z) {
                  Ae(b, b.return, Z);
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                b = t;
                try {
                  b.stateNode.nodeValue = s ? "" : b.memoizedProps;
                } catch (Z) {
                  Ae(b, b.return, Z);
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                b = t;
                try {
                  var C = b.stateNode;
                  s ? Dh(C, !0) : Dh(b.stateNode, !1);
                } catch (Z) {
                  Ae(b, b.return, Z);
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
        l & 4 && (l = e.updateQueue, l !== null && (n = l.retryQueue, n !== null && (l.retryQueue = null, qs(e, n))));
        break;
      case 19:
        jt(t, e), Et(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, qs(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        jt(t, e), Et(e);
    }
  }
  function Et(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, l = e.return; l !== null; ) {
          if (wm(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var s = n.stateNode, u = hr(e);
            Hs(e, u, s);
            break;
          case 5:
            var f = n.stateNode;
            n.flags & 32 && (Fl(f, ""), n.flags &= -33);
            var m = hr(e);
            Hs(e, m, f);
            break;
          case 3:
          case 4:
            var b = n.stateNode.containerInfo, M = hr(e);
            gr(
              e,
              M,
              b
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (z) {
        Ae(e, e.return, z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Xm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Xm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Tn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Bm(e, t.alternate, t), t = t.sibling;
  }
  function Ul(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Jn(4, t, t.return), Ul(t);
          break;
        case 1:
          un(t, t.return);
          var n = t.stateNode;
          typeof n.componentWillUnmount == "function" && Dm(
            t,
            t.return,
            n
          ), Ul(t);
          break;
        case 27:
          xi(t.stateNode);
        case 26:
        case 5:
          un(t, t.return), Ul(t);
          break;
        case 22:
          t.memoizedState === null && Ul(t);
          break;
        case 30:
          Ul(t);
          break;
        default:
          Ul(t);
      }
      e = e.sibling;
    }
  }
  function Rn(e, t, n) {
    for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, u = t, f = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Rn(
            s,
            u,
            n
          ), oi(4, u);
          break;
        case 1:
          if (Rn(
            s,
            u,
            n
          ), l = u, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (M) {
              Ae(l, l.return, M);
            }
          if (l = u, s = l.updateQueue, s !== null) {
            var m = l.stateNode;
            try {
              var b = s.shared.hiddenCallbacks;
              if (b !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < b.length; s++)
                  xd(b[s], m);
            } catch (M) {
              Ae(l, l.return, M);
            }
          }
          n && f & 64 && Om(u), fi(u, u.return);
          break;
        case 27:
          Um(u);
        case 26:
        case 5:
          Rn(
            s,
            u,
            n
          ), n && l === null && f & 4 && zm(u), fi(u, u.return);
          break;
        case 12:
          Rn(
            s,
            u,
            n
          );
          break;
        case 31:
          Rn(
            s,
            u,
            n
          ), n && f & 4 && km(s, u);
          break;
        case 13:
          Rn(
            s,
            u,
            n
          ), n && f & 4 && Gm(s, u);
          break;
        case 22:
          u.memoizedState === null && Rn(
            s,
            u,
            n
          ), fi(u, u.return);
          break;
        case 30:
          break;
        default:
          Rn(
            s,
            u,
            n
          );
      }
      t = t.sibling;
    }
  }
  function vr(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ia(n));
  }
  function yr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ia(e));
  }
  function tn(e, t, n, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        $m(
          e,
          t,
          n,
          l
        ), t = t.sibling;
  }
  function $m(e, t, n, l) {
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tn(
          e,
          t,
          n,
          l
        ), s & 2048 && oi(9, t);
        break;
      case 1:
        tn(
          e,
          t,
          n,
          l
        );
        break;
      case 3:
        tn(
          e,
          t,
          n,
          l
        ), s & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ia(e)));
        break;
      case 12:
        if (s & 2048) {
          tn(
            e,
            t,
            n,
            l
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, f = u.id, m = u.onPostCommit;
            typeof m == "function" && m(
              f,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (b) {
            Ae(t, t.return, b);
          }
        } else
          tn(
            e,
            t,
            n,
            l
          );
        break;
      case 31:
        tn(
          e,
          t,
          n,
          l
        );
        break;
      case 13:
        tn(
          e,
          t,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, f = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? tn(
          e,
          t,
          n,
          l
        ) : di(e, t) : u._visibility & 2 ? tn(
          e,
          t,
          n,
          l
        ) : (u._visibility |= 2, ga(
          e,
          t,
          n,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), s & 2048 && vr(f, t);
        break;
      case 24:
        tn(
          e,
          t,
          n,
          l
        ), s & 2048 && yr(t.alternate, t);
        break;
      default:
        tn(
          e,
          t,
          n,
          l
        );
    }
  }
  function ga(e, t, n, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, f = t, m = n, b = l, M = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          ga(
            u,
            f,
            m,
            b,
            s
          ), oi(8, f);
          break;
        case 23:
          break;
        case 22:
          var z = f.stateNode;
          f.memoizedState !== null ? z._visibility & 2 ? ga(
            u,
            f,
            m,
            b,
            s
          ) : di(
            u,
            f
          ) : (z._visibility |= 2, ga(
            u,
            f,
            m,
            b,
            s
          )), s && M & 2048 && vr(
            f.alternate,
            f
          );
          break;
        case 24:
          ga(
            u,
            f,
            m,
            b,
            s
          ), s && M & 2048 && yr(f.alternate, f);
          break;
        default:
          ga(
            u,
            f,
            m,
            b,
            s
          );
      }
      t = t.sibling;
    }
  }
  function di(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            di(n, l), s & 2048 && vr(
              l.alternate,
              l
            );
            break;
          case 24:
            di(n, l), s & 2048 && yr(l.alternate, l);
            break;
          default:
            di(n, l);
        }
        t = t.sibling;
      }
  }
  var mi = 8192;
  function pa(e, t, n) {
    if (e.subtreeFlags & mi)
      for (e = e.child; e !== null; )
        Vm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Vm(e, t, n) {
    switch (e.tag) {
      case 26:
        pa(
          e,
          t,
          n
        ), e.flags & mi && e.memoizedState !== null && Zy(
          n,
          en,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        pa(
          e,
          t,
          n
        );
        break;
      case 3:
      case 4:
        var l = en;
        en = Ps(e.stateNode.containerInfo), pa(
          e,
          t,
          n
        ), en = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = mi, mi = 16777216, pa(
          e,
          t,
          n
        ), mi = l) : pa(
          e,
          t,
          n
        ));
        break;
      default:
        pa(
          e,
          t,
          n
        );
    }
  }
  function Qm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function hi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          st = l, Km(
            l,
            e
          );
        }
      Qm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Zm(e), e = e.sibling;
  }
  function Zm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        hi(e), e.flags & 2048 && Jn(9, e, e.return);
        break;
      case 3:
        hi(e);
        break;
      case 12:
        hi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ks(e)) : hi(e);
        break;
      default:
        hi(e);
    }
  }
  function ks(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var l = t[n];
          st = l, Km(
            l,
            e
          );
        }
      Qm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Jn(8, t, t.return), ks(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ks(t));
          break;
        default:
          ks(t);
      }
      e = e.sibling;
    }
  }
  function Km(e, t) {
    for (; st !== null; ) {
      var n = st;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Jn(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Ia(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, st = l;
      else
        e: for (n = e; st !== null; ) {
          l = st;
          var s = l.sibling, u = l.return;
          if (Hm(l), l === n) {
            st = null;
            break e;
          }
          if (s !== null) {
            s.return = u, st = s;
            break e;
          }
          st = u;
        }
    }
  }
  var cy = {
    getCacheForType: function(e) {
      var t = ot(et), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return ot(et).controller.signal;
    }
  }, ry = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, Ue = null, he = null, pe = 0, Me = 0, Bt = null, In = !1, va = !1, br = !1, Mn = 0, Ke = 0, Wn = 0, Ll = 0, xr = 0, Ht = 0, ya = 0, gi = null, Tt = null, Sr = !1, Gs = 0, Fm = 0, Ys = 1 / 0, Xs = null, Pn = null, at = 0, el = null, ba = null, An = 0, _r = 0, Nr = null, Jm = null, pi = 0, jr = null;
  function qt() {
    return (Re & 2) !== 0 && pe !== 0 ? pe & -pe : D.T !== null ? Cr() : df();
  }
  function Im() {
    if (Ht === 0)
      if ((pe & 536870912) === 0 || be) {
        var e = Ii;
        Ii <<= 1, (Ii & 3932160) === 0 && (Ii = 262144), Ht = e;
      } else Ht = 536870912;
    return e = Ut.current, e !== null && (e.flags |= 32), Ht;
  }
  function Rt(e, t, n) {
    (e === Ue && (Me === 2 || Me === 9) || e.cancelPendingCommit !== null) && (xa(e, 0), tl(
      e,
      pe,
      Ht,
      !1
    )), Ba(e, n), ((Re & 2) === 0 || e !== Ue) && (e === Ue && ((Re & 2) === 0 && (Ll |= n), Ke === 4 && tl(
      e,
      pe,
      Ht,
      !1
    )), cn(e));
  }
  function Wm(e, t, n) {
    if ((Re & 6) !== 0) throw Error(o(327));
    var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || La(e, t), s = l ? dy(e, t) : Tr(e, t, !0), u = l;
    do {
      if (s === 0) {
        va && !l && tl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, u && !oy(n)) {
          s = Tr(e, t, !1), u = !1;
          continue;
        }
        if (s === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var m = e;
              s = gi;
              var b = m.current.memoizedState.isDehydrated;
              if (b && (xa(m, f).flags |= 256), f = Tr(
                m,
                f,
                !1
              ), f !== 2) {
                if (br && !b) {
                  m.errorRecoveryDisabledLanes |= u, Ll |= u, s = 4;
                  break e;
                }
                u = Tt, Tt = s, u !== null && (Tt === null ? Tt = u : Tt.push.apply(
                  Tt,
                  u
                ));
              }
              s = f;
            }
            if (u = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          xa(e, 0), tl(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = s, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              tl(
                l,
                t,
                Ht,
                !In
              );
              break e;
            case 2:
              Tt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (s = Gs + 300 - ke(), 10 < s)) {
            if (tl(
              l,
              t,
              Ht,
              !In
            ), Pi(l, 0, !0) !== 0) break e;
            An = t, l.timeoutHandle = Ah(
              Pm.bind(
                null,
                l,
                n,
                Tt,
                Xs,
                Sr,
                t,
                Ht,
                Ll,
                ya,
                In,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Pm(
            l,
            n,
            Tt,
            Xs,
            Sr,
            t,
            Ht,
            Ll,
            ya,
            In,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    cn(e);
  }
  function Pm(e, t, n, l, s, u, f, m, b, M, z, B, A, C) {
    if (e.timeoutHandle = -1, B = t.subtreeFlags, B & 8192 || (B & 16785408) === 16785408) {
      B = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: hn
      }, Vm(
        t,
        u,
        B
      );
      var Z = (u & 62914560) === u ? Gs - ke() : (u & 4194048) === u ? Fm - ke() : 0;
      if (Z = Ky(
        B,
        Z
      ), Z !== null) {
        An = u, e.cancelPendingCommit = Z(
          uh.bind(
            null,
            e,
            t,
            u,
            n,
            l,
            s,
            f,
            m,
            b,
            z,
            B,
            null,
            A,
            C
          )
        ), tl(e, u, f, !M);
        return;
      }
    }
    uh(
      e,
      t,
      u,
      n,
      l,
      s,
      f,
      m,
      b
    );
  }
  function oy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var s = n[l], u = s.getSnapshot;
          s = s.value;
          try {
            if (!zt(u(), s)) return !1;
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
  function tl(e, t, n, l) {
    t &= ~xr, t &= ~Ll, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var u = 31 - Dt(s), f = 1 << u;
      l[u] = -1, s &= ~f;
    }
    n !== 0 && rf(e, n, t);
  }
  function $s() {
    return (Re & 6) === 0 ? (vi(0), !1) : !0;
  }
  function Er() {
    if (he !== null) {
      if (Me === 0)
        var e = he.return;
      else
        e = he, yn = Rl = null, Gc(e), oa = null, Pa = 0, e = he;
      for (; e !== null; )
        Cm(e.alternate, e), e = e.return;
      he = null;
    }
  }
  function xa(e, t) {
    var n = e.timeoutHandle;
    n !== -1 && (e.timeoutHandle = -1, Cy(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), An = 0, Er(), Ue = e, he = n = pn(e.current, null), pe = t, Me = 0, Bt = null, In = !1, va = La(e, t), br = !1, ya = Ht = xr = Ll = Wn = Ke = 0, Tt = gi = null, Sr = !1, (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var s = 31 - Dt(l), u = 1 << s;
        t |= e[s], l &= ~u;
      }
    return Mn = t, fs(), n;
  }
  function eh(e, t) {
    re = null, D.H = ui, t === ra || t === bs ? (t = pd(), Me = 3) : t === Ac ? (t = pd(), Me = 4) : Me = t === lr ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Bt = t, he === null && (Ke = 1, zs(
      e,
      Qt(t, e.current)
    ));
  }
  function th() {
    var e = Ut.current;
    return e === null ? !0 : (pe & 4194048) === pe ? Jt === null : (pe & 62914560) === pe || (pe & 536870912) !== 0 ? e === Jt : !1;
  }
  function nh() {
    var e = D.H;
    return D.H = ui, e === null ? ui : e;
  }
  function lh() {
    var e = D.A;
    return D.A = cy, e;
  }
  function Vs() {
    Ke = 4, In || (pe & 4194048) !== pe && Ut.current !== null || (va = !0), (Wn & 134217727) === 0 && (Ll & 134217727) === 0 || Ue === null || tl(
      Ue,
      pe,
      Ht,
      !1
    );
  }
  function Tr(e, t, n) {
    var l = Re;
    Re |= 2;
    var s = nh(), u = lh();
    (Ue !== e || pe !== t) && (Xs = null, xa(e, t)), t = !1;
    var f = Ke;
    e: do
      try {
        if (Me !== 0 && he !== null) {
          var m = he, b = Bt;
          switch (Me) {
            case 8:
              Er(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ut.current === null && (t = !0);
              var M = Me;
              if (Me = 0, Bt = null, Sa(e, m, b, M), n && va) {
                f = 0;
                break e;
              }
              break;
            default:
              M = Me, Me = 0, Bt = null, Sa(e, m, b, M);
          }
        }
        fy(), f = Ke;
        break;
      } catch (z) {
        eh(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, yn = Rl = null, Re = l, D.H = s, D.A = u, he === null && (Ue = null, pe = 0, fs()), f;
  }
  function fy() {
    for (; he !== null; ) ah(he);
  }
  function dy(e, t) {
    var n = Re;
    Re |= 2;
    var l = nh(), s = lh();
    Ue !== e || pe !== t ? (Xs = null, Ys = ke() + 500, xa(e, t)) : va = La(
      e,
      t
    );
    e: do
      try {
        if (Me !== 0 && he !== null) {
          t = he;
          var u = Bt;
          t: switch (Me) {
            case 1:
              Me = 0, Bt = null, Sa(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (hd(u)) {
                Me = 0, Bt = null, ih(t);
                break;
              }
              t = function() {
                Me !== 2 && Me !== 9 || Ue !== e || (Me = 7), cn(e);
              }, u.then(t, t);
              break e;
            case 3:
              Me = 7;
              break e;
            case 4:
              Me = 5;
              break e;
            case 7:
              hd(u) ? (Me = 0, Bt = null, ih(t)) : (Me = 0, Bt = null, Sa(e, t, u, 7));
              break;
            case 5:
              var f = null;
              switch (he.tag) {
                case 26:
                  f = he.memoizedState;
                case 5:
                case 27:
                  var m = he;
                  if (f ? $h(f) : m.stateNode.complete) {
                    Me = 0, Bt = null;
                    var b = m.sibling;
                    if (b !== null) he = b;
                    else {
                      var M = m.return;
                      M !== null ? (he = M, Qs(M)) : he = null;
                    }
                    break t;
                  }
              }
              Me = 0, Bt = null, Sa(e, t, u, 5);
              break;
            case 6:
              Me = 0, Bt = null, Sa(e, t, u, 6);
              break;
            case 8:
              Er(), Ke = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        my();
        break;
      } catch (z) {
        eh(e, z);
      }
    while (!0);
    return yn = Rl = null, D.H = l, D.A = s, Re = n, he !== null ? 0 : (Ue = null, pe = 0, fs(), Ke);
  }
  function my() {
    for (; he !== null && !bt(); )
      ah(he);
  }
  function ah(e) {
    var t = Mm(e.alternate, e, Mn);
    e.memoizedProps = e.pendingProps, t === null ? Qs(e) : he = t;
  }
  function ih(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = _m(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          pe
        );
        break;
      case 11:
        t = _m(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          pe
        );
        break;
      case 5:
        Gc(t);
      default:
        Cm(n, t), t = he = ld(t, Mn), t = Mm(n, t, Mn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Qs(e) : he = t;
  }
  function Sa(e, t, n, l) {
    yn = Rl = null, Gc(t), oa = null, Pa = 0;
    var s = t.return;
    try {
      if (ty(
        e,
        s,
        t,
        n,
        pe
      )) {
        Ke = 1, zs(
          e,
          Qt(n, e.current)
        ), he = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw he = s, u;
      Ke = 1, zs(
        e,
        Qt(n, e.current)
      ), he = null;
      return;
    }
    t.flags & 32768 ? (be || l === 1 ? e = !0 : va || (pe & 536870912) !== 0 ? e = !1 : (In = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Ut.current, l !== null && l.tag === 13 && (l.flags |= 16384))), sh(t, e)) : Qs(t);
  }
  function Qs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        sh(
          t,
          In
        );
        return;
      }
      e = t.return;
      var n = ay(
        t.alternate,
        t,
        Mn
      );
      if (n !== null) {
        he = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        he = t;
        return;
      }
      he = t = e;
    } while (t !== null);
    Ke === 0 && (Ke = 5);
  }
  function sh(e, t) {
    do {
      var n = iy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, he = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        he = e;
        return;
      }
      he = e = n;
    } while (e !== null);
    Ke = 6, he = null;
  }
  function uh(e, t, n, l, s, u, f, m, b) {
    e.cancelPendingCommit = null;
    do
      Zs();
    while (at !== 0);
    if ((Re & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (u = t.lanes | t.childLanes, u |= hc, Qv(
        e,
        n,
        u,
        f,
        m,
        b
      ), e === Ue && (he = Ue = null, pe = 0), ba = t, el = e, An = n, _r = u, Nr = s, Jm = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vy(yl, function() {
        return dh(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
        l = D.T, D.T = null, s = X.p, X.p = 2, f = Re, Re |= 4;
        try {
          sy(e, t, n);
        } finally {
          Re = f, X.p = s, D.T = l;
        }
      }
      at = 1, ch(), rh(), oh();
    }
  }
  function ch() {
    if (at === 1) {
      at = 0;
      var e = el, t = ba, n = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || n) {
        n = D.T, D.T = null;
        var l = X.p;
        X.p = 2;
        var s = Re;
        Re |= 4;
        try {
          Ym(t, e);
          var u = Hr, f = Kf(e.containerInfo), m = u.focusedElem, b = u.selectionRange;
          if (f !== m && m && m.ownerDocument && Zf(
            m.ownerDocument.documentElement,
            m
          )) {
            if (b !== null && rc(m)) {
              var M = b.start, z = b.end;
              if (z === void 0 && (z = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  z,
                  m.value.length
                );
              else {
                var B = m.ownerDocument || document, A = B && B.defaultView || window;
                if (A.getSelection) {
                  var C = A.getSelection(), Z = m.textContent.length, le = Math.min(b.start, Z), we = b.end === void 0 ? le : Math.min(b.end, Z);
                  !C.extend && le > we && (f = we, we = le, le = f);
                  var E = Qf(
                    m,
                    le
                  ), S = Qf(
                    m,
                    we
                  );
                  if (E && S && (C.rangeCount !== 1 || C.anchorNode !== E.node || C.anchorOffset !== E.offset || C.focusNode !== S.node || C.focusOffset !== S.offset)) {
                    var R = B.createRange();
                    R.setStart(E.node, E.offset), C.removeAllRanges(), le > we ? (C.addRange(R), C.extend(S.node, S.offset)) : (R.setEnd(S.node, S.offset), C.addRange(R));
                  }
                }
              }
            }
            for (B = [], C = m; C = C.parentNode; )
              C.nodeType === 1 && B.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < B.length; m++) {
              var U = B[m];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          iu = !!Br, Hr = Br = null;
        } finally {
          Re = s, X.p = l, D.T = n;
        }
      }
      e.current = t, at = 2;
    }
  }
  function rh() {
    if (at === 2) {
      at = 0;
      var e = el, t = ba, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = D.T, D.T = null;
        var l = X.p;
        X.p = 2;
        var s = Re;
        Re |= 4;
        try {
          Bm(e, t.alternate, t);
        } finally {
          Re = s, X.p = l, D.T = n;
        }
      }
      at = 3;
    }
  }
  function oh() {
    if (at === 4 || at === 3) {
      at = 0, Ie();
      var e = el, t = ba, n = An, l = Jm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? at = 5 : (at = 0, ba = el = null, fh(e, e.pendingLanes));
      var s = e.pendingLanes;
      if (s === 0 && (Pn = null), $u(n), t = t.stateNode, Ot && typeof Ot.onCommitFiberRoot == "function")
        try {
          Ot.onCommitFiberRoot(
            dn,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        t = D.T, s = X.p, X.p = 2, D.T = null;
        try {
          for (var u = e.onRecoverableError, f = 0; f < l.length; f++) {
            var m = l[f];
            u(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          D.T = t, X.p = s;
        }
      }
      (An & 3) !== 0 && Zs(), cn(e), s = e.pendingLanes, (n & 261930) !== 0 && (s & 42) !== 0 ? e === jr ? pi++ : (pi = 0, jr = e) : pi = 0, vi(0);
    }
  }
  function fh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ia(t)));
  }
  function Zs() {
    return ch(), rh(), oh(), dh();
  }
  function dh() {
    if (at !== 5) return !1;
    var e = el, t = _r;
    _r = 0;
    var n = $u(An), l = D.T, s = X.p;
    try {
      X.p = 32 > n ? 32 : n, D.T = null, n = Nr, Nr = null;
      var u = el, f = An;
      if (at = 0, ba = el = null, An = 0, (Re & 6) !== 0) throw Error(o(331));
      var m = Re;
      if (Re |= 4, Zm(u.current), $m(
        u,
        u.current,
        f,
        n
      ), Re = m, vi(0, !1), Ot && typeof Ot.onPostCommitFiberRoot == "function")
        try {
          Ot.onPostCommitFiberRoot(dn, u);
        } catch {
        }
      return !0;
    } finally {
      X.p = s, D.T = l, fh(e, t);
    }
  }
  function mh(e, t, n) {
    t = Qt(n, t), t = nr(e.stateNode, t, 2), e = Zn(e, t, 2), e !== null && (Ba(e, 2), cn(e));
  }
  function Ae(e, t, n) {
    if (e.tag === 3)
      mh(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          mh(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Pn === null || !Pn.has(l))) {
            e = Qt(n, e), n = hm(2), l = Zn(t, n, 2), l !== null && (gm(
              n,
              l,
              t,
              e
            ), Ba(l, 2), cn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Rr(e, t, n) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new ry();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(n) || (br = !0, s.add(n), e = hy.bind(null, e, t, n), t.then(e, e));
  }
  function hy(e, t, n) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Ue === e && (pe & n) === n && (Ke === 4 || Ke === 3 && (pe & 62914560) === pe && 300 > ke() - Gs ? (Re & 2) === 0 && xa(e, 0) : xr |= n, ya === pe && (ya = 0)), cn(e);
  }
  function hh(e, t) {
    t === 0 && (t = cf()), e = jl(e, t), e !== null && (Ba(e, t), cn(e));
  }
  function gy(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), hh(e, n);
  }
  function py(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(t), hh(e, n);
  }
  function vy(e, t) {
    return qe(e, t);
  }
  var Ks = null, _a = null, Mr = !1, Fs = !1, Ar = !1, nl = 0;
  function cn(e) {
    e !== _a && e.next === null && (_a === null ? Ks = _a = e : _a = _a.next = e), Fs = !0, Mr || (Mr = !0, by());
  }
  function vi(e, t) {
    if (!Ar && Fs) {
      Ar = !0;
      do
        for (var n = !1, l = Ks; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var f = l.suspendedLanes, m = l.pingedLanes;
              u = (1 << 31 - Dt(42 | e) + 1) - 1, u &= s & ~(f & ~m), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, yh(l, u));
          } else
            u = pe, u = Pi(
              l,
              l === Ue ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || La(l, u) || (n = !0, yh(l, u));
          l = l.next;
        }
      while (n);
      Ar = !1;
    }
  }
  function yy() {
    gh();
  }
  function gh() {
    Fs = Mr = !1;
    var e = 0;
    nl !== 0 && Ay() && (e = nl);
    for (var t = ke(), n = null, l = Ks; l !== null; ) {
      var s = l.next, u = ph(l, t);
      u === 0 ? (l.next = null, n === null ? Ks = s : n.next = s, s === null && (_a = n)) : (n = l, (e !== 0 || (u & 3) !== 0) && (Fs = !0)), l = s;
    }
    at !== 0 && at !== 5 || vi(e), nl !== 0 && (nl = 0);
  }
  function ph(e, t) {
    for (var n = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - Dt(u), m = 1 << f, b = s[f];
      b === -1 ? ((m & n) === 0 || (m & l) !== 0) && (s[f] = Vv(m, t)) : b <= t && (e.expiredLanes |= m), u &= ~m;
    }
    if (t = Ue, n = pe, n = Pi(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, n === 0 || e === t && (Me === 2 || Me === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && yt(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || La(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (l !== null && yt(l), $u(n)) {
        case 2:
        case 8:
          n = wa;
          break;
        case 32:
          n = yl;
          break;
        case 268435456:
          n = Yt;
          break;
        default:
          n = yl;
      }
      return l = vh.bind(null, e), n = qe(n, l), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return l !== null && l !== null && yt(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function vh(e, t) {
    if (at !== 0 && at !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Zs() && e.callbackNode !== n)
      return null;
    var l = pe;
    return l = Pi(
      e,
      e === Ue ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Wm(e, l, t), ph(e, ke()), e.callbackNode != null && e.callbackNode === n ? vh.bind(null, e) : null);
  }
  function yh(e, t) {
    if (Zs()) return null;
    Wm(e, t, !0);
  }
  function by() {
    Oy(function() {
      (Re & 6) !== 0 ? qe(
        Bn,
        yy
      ) : gh();
    });
  }
  function Cr() {
    if (nl === 0) {
      var e = ua;
      e === 0 && (e = Ji, Ji <<= 1, (Ji & 261888) === 0 && (Ji = 256)), nl = e;
    }
    return nl;
  }
  function bh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ls("" + e);
  }
  function xh(e, t) {
    var n = t.ownerDocument.createElement("input");
    return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
  }
  function xy(e, t, n, l, s) {
    if (t === "submit" && n && n.stateNode === s) {
      var u = bh(
        (s[St] || null).action
      ), f = l.submitter;
      f && (t = (t = f[St] || null) ? bh(t.formAction) : f.getAttribute("formAction"), t !== null && (u = t, f = null));
      var m = new us(
        "action",
        "action",
        null,
        l,
        s
      );
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (nl !== 0) {
                  var b = f ? xh(s, f) : new FormData(s);
                  Jc(
                    n,
                    {
                      pending: !0,
                      data: b,
                      method: s.method,
                      action: u
                    },
                    null,
                    b
                  );
                }
              } else
                typeof u == "function" && (m.preventDefault(), b = f ? xh(s, f) : new FormData(s), Jc(
                  n,
                  {
                    pending: !0,
                    data: b,
                    method: s.method,
                    action: u
                  },
                  u,
                  b
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Or = 0; Or < mc.length; Or++) {
    var Dr = mc[Or], Sy = Dr.toLowerCase(), _y = Dr[0].toUpperCase() + Dr.slice(1);
    Pt(
      Sy,
      "on" + _y
    );
  }
  Pt(If, "onAnimationEnd"), Pt(Wf, "onAnimationIteration"), Pt(Pf, "onAnimationStart"), Pt("dblclick", "onDoubleClick"), Pt("focusin", "onFocus"), Pt("focusout", "onBlur"), Pt(H0, "onTransitionRun"), Pt(q0, "onTransitionStart"), Pt(k0, "onTransitionCancel"), Pt(ed, "onTransitionEnd"), Zl("onMouseEnter", ["mouseout", "mouseover"]), Zl("onMouseLeave", ["mouseout", "mouseover"]), Zl("onPointerEnter", ["pointerout", "pointerover"]), Zl("onPointerLeave", ["pointerout", "pointerover"]), xl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), xl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), xl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), xl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), xl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), xl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var yi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ny = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yi)
  );
  function Sh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var l = e[n], s = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var f = l.length - 1; 0 <= f; f--) {
            var m = l[f], b = m.instance, M = m.currentTarget;
            if (m = m.listener, b !== u && s.isPropagationStopped())
              break e;
            u = m, s.currentTarget = M;
            try {
              u(s);
            } catch (z) {
              os(z);
            }
            s.currentTarget = null, u = b;
          }
        else
          for (f = 0; f < l.length; f++) {
            if (m = l[f], b = m.instance, M = m.currentTarget, m = m.listener, b !== u && s.isPropagationStopped())
              break e;
            u = m, s.currentTarget = M;
            try {
              u(s);
            } catch (z) {
              os(z);
            }
            s.currentTarget = null, u = b;
          }
      }
    }
  }
  function ge(e, t) {
    var n = t[Vu];
    n === void 0 && (n = t[Vu] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    n.has(l) || (_h(t, e, 2, !1), n.add(l));
  }
  function zr(e, t, n) {
    var l = 0;
    t && (l |= 4), _h(
      n,
      e,
      l,
      t
    );
  }
  var Js = "_reactListening" + Math.random().toString(36).slice(2);
  function wr(e) {
    if (!e[Js]) {
      e[Js] = !0, gf.forEach(function(n) {
        n !== "selectionchange" && (Ny.has(n) || zr(n, !1, e), zr(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Js] || (t[Js] = !0, zr("selectionchange", !1, t));
    }
  }
  function _h(e, t, n, l) {
    switch (Ih(t)) {
      case 2:
        var s = Iy;
        break;
      case 8:
        s = Wy;
        break;
      default:
        s = Fr;
    }
    n = s.bind(
      null,
      t,
      n,
      e
    ), s = void 0, !ec || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
      passive: s
    }) : e.addEventListener(t, n, !1);
  }
  function Ur(e, t, n, l, s) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var f = l.tag;
        if (f === 3 || f === 4) {
          var m = l.stateNode.containerInfo;
          if (m === s) break;
          if (f === 4)
            for (f = l.return; f !== null; ) {
              var b = f.tag;
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === s)
                return;
              f = f.return;
            }
          for (; m !== null; ) {
            if (f = $l(m), f === null) return;
            if (b = f.tag, b === 5 || b === 6 || b === 26 || b === 27) {
              l = u = f;
              continue e;
            }
            m = m.parentNode;
          }
        }
        l = l.return;
      }
    Rf(function() {
      var M = u, z = Wu(n), B = [];
      e: {
        var A = td.get(e);
        if (A !== void 0) {
          var C = us, Z = e;
          switch (e) {
            case "keypress":
              if (is(n) === 0) break e;
            case "keydown":
            case "keyup":
              C = p0;
              break;
            case "focusin":
              Z = "focus", C = ac;
              break;
            case "focusout":
              Z = "blur", C = ac;
              break;
            case "beforeblur":
            case "afterblur":
              C = ac;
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
              C = Cf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = a0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = b0;
              break;
            case If:
            case Wf:
            case Pf:
              C = u0;
              break;
            case ed:
              C = S0;
              break;
            case "scroll":
            case "scrollend":
              C = n0;
              break;
            case "wheel":
              C = N0;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = r0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Df;
              break;
            case "toggle":
            case "beforetoggle":
              C = E0;
          }
          var le = (t & 4) !== 0, we = !le && (e === "scroll" || e === "scrollend"), E = le ? A !== null ? A + "Capture" : null : A;
          le = [];
          for (var S = M, R; S !== null; ) {
            var U = S;
            if (R = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || R === null || E === null || (U = ka(S, E), U != null && le.push(
              bi(S, U, R)
            )), we) break;
            S = S.return;
          }
          0 < le.length && (A = new C(
            A,
            Z,
            null,
            n,
            z
          ), B.push({ event: A, listeners: le }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (A = e === "mouseover" || e === "pointerover", C = e === "mouseout" || e === "pointerout", A && n !== Iu && (Z = n.relatedTarget || n.fromElement) && ($l(Z) || Z[Xl]))
            break e;
          if ((C || A) && (A = z.window === z ? z : (A = z.ownerDocument) ? A.defaultView || A.parentWindow : window, C ? (Z = n.relatedTarget || n.toElement, C = M, Z = Z ? $l(Z) : null, Z !== null && (we = h(Z), le = Z.tag, Z !== we || le !== 5 && le !== 27 && le !== 6) && (Z = null)) : (C = null, Z = M), C !== Z)) {
            if (le = Cf, U = "onMouseLeave", E = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (le = Df, U = "onPointerLeave", E = "onPointerEnter", S = "pointer"), we = C == null ? A : qa(C), R = Z == null ? A : qa(Z), A = new le(
              U,
              S + "leave",
              C,
              n,
              z
            ), A.target = we, A.relatedTarget = R, U = null, $l(z) === M && (le = new le(
              E,
              S + "enter",
              Z,
              n,
              z
            ), le.target = R, le.relatedTarget = we, U = le), we = U, C && Z)
              t: {
                for (le = jy, E = C, S = Z, R = 0, U = E; U; U = le(U))
                  R++;
                U = 0;
                for (var W = S; W; W = le(W))
                  U++;
                for (; 0 < R - U; )
                  E = le(E), R--;
                for (; 0 < U - R; )
                  S = le(S), U--;
                for (; R--; ) {
                  if (E === S || S !== null && E === S.alternate) {
                    le = E;
                    break t;
                  }
                  E = le(E), S = le(S);
                }
                le = null;
              }
            else le = null;
            C !== null && Nh(
              B,
              A,
              C,
              le,
              !1
            ), Z !== null && we !== null && Nh(
              B,
              we,
              Z,
              le,
              !0
            );
          }
        }
        e: {
          if (A = M ? qa(M) : window, C = A.nodeName && A.nodeName.toLowerCase(), C === "select" || C === "input" && A.type === "file")
            var je = kf;
          else if (Hf(A))
            if (Gf)
              je = U0;
            else {
              je = z0;
              var J = D0;
            }
          else
            C = A.nodeName, !C || C.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? M && Ju(M.elementType) && (je = kf) : je = w0;
          if (je && (je = je(e, M))) {
            qf(
              B,
              je,
              n,
              z
            );
            break e;
          }
          J && J(e, A, M), e === "focusout" && M && A.type === "number" && M.memoizedProps.value != null && Fu(A, "number", A.value);
        }
        switch (J = M ? qa(M) : window, e) {
          case "focusin":
            (Hf(J) || J.contentEditable === "true") && (Pl = J, oc = M, Ka = null);
            break;
          case "focusout":
            Ka = oc = Pl = null;
            break;
          case "mousedown":
            fc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            fc = !1, Ff(B, n, z);
            break;
          case "selectionchange":
            if (B0) break;
          case "keydown":
          case "keyup":
            Ff(B, n, z);
        }
        var oe;
        if (sc)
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
          Wl ? Lf(e, n) && (ve = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ve = "onCompositionStart");
        ve && (zf && n.locale !== "ko" && (Wl || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Wl && (oe = Mf()) : (kn = z, tc = "value" in kn ? kn.value : kn.textContent, Wl = !0)), J = Is(M, ve), 0 < J.length && (ve = new Of(
          ve,
          e,
          null,
          n,
          z
        ), B.push({ event: ve, listeners: J }), oe ? ve.data = oe : (oe = Bf(n), oe !== null && (ve.data = oe)))), (oe = R0 ? M0(e, n) : A0(e, n)) && (ve = Is(M, "onBeforeInput"), 0 < ve.length && (J = new Of(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          z
        ), B.push({
          event: J,
          listeners: ve
        }), J.data = oe)), xy(
          B,
          e,
          M,
          n,
          z
        );
      }
      Sh(B, t);
    });
  }
  function bi(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Is(e, t) {
    for (var n = t + "Capture", l = []; e !== null; ) {
      var s = e, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = ka(e, n), s != null && l.unshift(
        bi(e, s, u)
      ), s = ka(e, t), s != null && l.push(
        bi(e, s, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function jy(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nh(e, t, n, l, s) {
    for (var u = t._reactName, f = []; n !== null && n !== l; ) {
      var m = n, b = m.alternate, M = m.stateNode;
      if (m = m.tag, b !== null && b === l) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (b = M, s ? (M = ka(n, u), M != null && f.unshift(
        bi(n, M, b)
      )) : s || (M = ka(n, u), M != null && f.push(
        bi(n, M, b)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Ey = /\r\n?/g, Ty = /\u0000|\uFFFD/g;
  function jh(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ey, `
`).replace(Ty, "");
  }
  function Eh(e, t) {
    return t = jh(t), jh(e) === t;
  }
  function ze(e, t, n, l, s, u) {
    switch (n) {
      case "children":
        typeof l == "string" ? t === "body" || t === "textarea" && l === "" || Fl(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Fl(e, "" + l);
        break;
      case "className":
        ts(e, "class", l);
        break;
      case "tabIndex":
        ts(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ts(e, n, l);
        break;
      case "style":
        Ef(e, l, u);
        break;
      case "data":
        if (t !== "object") {
          ts(e, "data", l);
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
        l = ls("" + l), e.setAttribute(n, l);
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
          typeof u == "function" && (n === "formAction" ? (t !== "input" && ze(e, t, "name", s.name, s, null), ze(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), ze(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), ze(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (ze(e, t, "encType", s.encType, s, null), ze(e, t, "method", s.method, s, null), ze(e, t, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(n);
          break;
        }
        l = ls("" + l), e.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (e.onclick = hn);
        break;
      case "onScroll":
        l != null && ge("scroll", e);
        break;
      case "onScrollEnd":
        l != null && ge("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (n = l.__html, n != null) {
            if (s.children != null) throw Error(o(60));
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
        n = ls("" + l), e.setAttributeNS(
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
        ge("beforetoggle", e), ge("toggle", e), es(e, "popover", l);
        break;
      case "xlinkActuate":
        mn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        mn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        mn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        mn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        mn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        mn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        mn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        mn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        mn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        es(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = e0.get(n) || n, es(e, n, l));
    }
  }
  function Lr(e, t, n, l, s, u) {
    switch (n) {
      case "style":
        Ef(e, l, u);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (n = l.__html, n != null) {
            if (s.children != null) throw Error(o(60));
            e.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof l == "string" ? Fl(e, l) : (typeof l == "number" || typeof l == "bigint") && Fl(e, "" + l);
        break;
      case "onScroll":
        l != null && ge("scroll", e);
        break;
      case "onScrollEnd":
        l != null && ge("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = hn);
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
        if (!pf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"), t = n.slice(2, s ? n.length - 7 : void 0), u = e[St] || null, u = u != null ? u[n] : null, typeof u == "function" && e.removeEventListener(t, u, s), typeof l == "function")) {
              typeof u != "function" && u !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, l, s);
              break e;
            }
            n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : es(e, n, l);
          }
    }
  }
  function dt(e, t, n) {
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
        ge("error", e), ge("load", e);
        var l = !1, s = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var f = n[u];
            if (f != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  ze(e, t, u, f, n, null);
              }
          }
        s && ze(e, t, "srcSet", n.srcSet, n, null), l && ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        ge("invalid", e);
        var m = u = f = s = null, b = null, M = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var z = n[l];
            if (z != null)
              switch (l) {
                case "name":
                  s = z;
                  break;
                case "type":
                  f = z;
                  break;
                case "checked":
                  b = z;
                  break;
                case "defaultChecked":
                  M = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  m = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(o(137, t));
                  break;
                default:
                  ze(e, t, l, z, n, null);
              }
          }
        Sf(
          e,
          u,
          m,
          b,
          M,
          f,
          s,
          !1
        );
        return;
      case "select":
        ge("invalid", e), l = f = u = null;
        for (s in n)
          if (n.hasOwnProperty(s) && (m = n[s], m != null))
            switch (s) {
              case "value":
                u = m;
                break;
              case "defaultValue":
                f = m;
                break;
              case "multiple":
                l = m;
              default:
                ze(e, t, s, m, n, null);
            }
        t = u, n = f, e.multiple = !!l, t != null ? Kl(e, !!l, t, !1) : n != null && Kl(e, !!l, n, !0);
        return;
      case "textarea":
        ge("invalid", e), u = s = l = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (m = n[f], m != null))
            switch (f) {
              case "value":
                l = m;
                break;
              case "defaultValue":
                s = m;
                break;
              case "children":
                u = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(o(91));
                break;
              default:
                ze(e, t, f, m, n, null);
            }
        Nf(e, l, s, u);
        return;
      case "option":
        for (b in n)
          if (n.hasOwnProperty(b) && (l = n[b], l != null))
            switch (b) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                ze(e, t, b, l, n, null);
            }
        return;
      case "dialog":
        ge("beforetoggle", e), ge("toggle", e), ge("cancel", e), ge("close", e);
        break;
      case "iframe":
      case "object":
        ge("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < yi.length; l++)
          ge(yi[l], e);
        break;
      case "image":
        ge("error", e), ge("load", e);
        break;
      case "details":
        ge("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ge("error", e), ge("load", e);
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
        for (M in n)
          if (n.hasOwnProperty(M) && (l = n[M], l != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                ze(e, t, M, l, n, null);
            }
        return;
      default:
        if (Ju(t)) {
          for (z in n)
            n.hasOwnProperty(z) && (l = n[z], l !== void 0 && Lr(
              e,
              t,
              z,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && (l = n[m], l != null && ze(e, t, m, l, n, null));
  }
  function Ry(e, t, n, l) {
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
        var s = null, u = null, f = null, m = null, b = null, M = null, z = null;
        for (C in n) {
          var B = n[C];
          if (n.hasOwnProperty(C) && B != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = B;
              default:
                l.hasOwnProperty(C) || ze(e, t, C, null, l, B);
            }
        }
        for (var A in l) {
          var C = l[A];
          if (B = n[A], l.hasOwnProperty(A) && (C != null || B != null))
            switch (A) {
              case "type":
                u = C;
                break;
              case "name":
                s = C;
                break;
              case "checked":
                M = C;
                break;
              case "defaultChecked":
                z = C;
                break;
              case "value":
                f = C;
                break;
              case "defaultValue":
                m = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(o(137, t));
                break;
              default:
                C !== B && ze(
                  e,
                  t,
                  A,
                  C,
                  l,
                  B
                );
            }
        }
        Ku(
          e,
          f,
          m,
          b,
          M,
          z,
          u,
          s
        );
        return;
      case "select":
        C = f = m = A = null;
        for (u in n)
          if (b = n[u], n.hasOwnProperty(u) && b != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                C = b;
              default:
                l.hasOwnProperty(u) || ze(
                  e,
                  t,
                  u,
                  null,
                  l,
                  b
                );
            }
        for (s in l)
          if (u = l[s], b = n[s], l.hasOwnProperty(s) && (u != null || b != null))
            switch (s) {
              case "value":
                A = u;
                break;
              case "defaultValue":
                m = u;
                break;
              case "multiple":
                f = u;
              default:
                u !== b && ze(
                  e,
                  t,
                  s,
                  u,
                  l,
                  b
                );
            }
        t = m, n = f, l = C, A != null ? Kl(e, !!n, A, !1) : !!l != !!n && (t != null ? Kl(e, !!n, t, !0) : Kl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        C = A = null;
        for (m in n)
          if (s = n[m], n.hasOwnProperty(m) && s != null && !l.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                ze(e, t, m, null, l, s);
            }
        for (f in l)
          if (s = l[f], u = n[f], l.hasOwnProperty(f) && (s != null || u != null))
            switch (f) {
              case "value":
                A = s;
                break;
              case "defaultValue":
                C = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                s !== u && ze(e, t, f, s, l, u);
            }
        _f(e, A, C);
        return;
      case "option":
        for (var Z in n)
          if (A = n[Z], n.hasOwnProperty(Z) && A != null && !l.hasOwnProperty(Z))
            switch (Z) {
              case "selected":
                e.selected = !1;
                break;
              default:
                ze(
                  e,
                  t,
                  Z,
                  null,
                  l,
                  A
                );
            }
        for (b in l)
          if (A = l[b], C = n[b], l.hasOwnProperty(b) && A !== C && (A != null || C != null))
            switch (b) {
              case "selected":
                e.selected = A && typeof A != "function" && typeof A != "symbol";
                break;
              default:
                ze(
                  e,
                  t,
                  b,
                  A,
                  l,
                  C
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
        for (var le in n)
          A = n[le], n.hasOwnProperty(le) && A != null && !l.hasOwnProperty(le) && ze(e, t, le, null, l, A);
        for (M in l)
          if (A = l[M], C = n[M], l.hasOwnProperty(M) && A !== C && (A != null || C != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(o(137, t));
                break;
              default:
                ze(
                  e,
                  t,
                  M,
                  A,
                  l,
                  C
                );
            }
        return;
      default:
        if (Ju(t)) {
          for (var we in n)
            A = n[we], n.hasOwnProperty(we) && A !== void 0 && !l.hasOwnProperty(we) && Lr(
              e,
              t,
              we,
              void 0,
              l,
              A
            );
          for (z in l)
            A = l[z], C = n[z], !l.hasOwnProperty(z) || A === C || A === void 0 && C === void 0 || Lr(
              e,
              t,
              z,
              A,
              l,
              C
            );
          return;
        }
    }
    for (var E in n)
      A = n[E], n.hasOwnProperty(E) && A != null && !l.hasOwnProperty(E) && ze(e, t, E, null, l, A);
    for (B in l)
      A = l[B], C = n[B], !l.hasOwnProperty(B) || A === C || A == null && C == null || ze(e, t, B, A, l, C);
  }
  function Th(e) {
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
  function My() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var s = n[l], u = s.transferSize, f = s.initiatorType, m = s.duration;
        if (u && m && Th(f)) {
          for (f = 0, m = s.responseEnd, l += 1; l < n.length; l++) {
            var b = n[l], M = b.startTime;
            if (M > m) break;
            var z = b.transferSize, B = b.initiatorType;
            z && Th(B) && (b = b.responseEnd, f += z * (b < m ? 1 : (m - M) / (b - M)));
          }
          if (--l, t += 8 * (u + f) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Br = null, Hr = null;
  function Ws(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Rh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Mh(e, t) {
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
  function qr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var kr = null;
  function Ay() {
    var e = window.event;
    return e && e.type === "popstate" ? e === kr ? !1 : (kr = e, !0) : (kr = null, !1);
  }
  var Ah = typeof setTimeout == "function" ? setTimeout : void 0, Cy = typeof clearTimeout == "function" ? clearTimeout : void 0, Ch = typeof Promise == "function" ? Promise : void 0, Oy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ch < "u" ? function(e) {
    return Ch.resolve(null).then(e).catch(Dy);
  } : Ah;
  function Dy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ll(e) {
    return e === "head";
  }
  function Oh(e, t) {
    var n = t, l = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8)
        if (n = s.data, n === "/$" || n === "/&") {
          if (l === 0) {
            e.removeChild(s), Ta(t);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          xi(e.ownerDocument.documentElement);
        else if (n === "head") {
          n = e.ownerDocument.head, xi(n);
          for (var u = n.firstChild; u; ) {
            var f = u.nextSibling, m = u.nodeName;
            u[Ha] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = f;
          }
        } else
          n === "body" && xi(e.ownerDocument.body);
      n = s;
    } while (n);
    Ta(t);
  }
  function Dh(e, t) {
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
  function Gr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Gr(n), Qu(n);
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
  function zy(e, t, n, l) {
    for (; e.nodeType === 1; ) {
      var s = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ha])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = It(e.nextSibling), e === null) break;
    }
    return null;
  }
  function wy(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = It(e.nextSibling), e === null)) return null;
    return e;
  }
  function zh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = It(e.nextSibling), e === null)) return null;
    return e;
  }
  function Yr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Xr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Uy(e, t) {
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
  function It(e) {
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
  var $r = null;
  function wh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return It(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Uh(e) {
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
  function Lh(e, t, n) {
    switch (t = Ws(n), e) {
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
  function xi(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Qu(e);
  }
  var Wt = /* @__PURE__ */ new Map(), Bh = /* @__PURE__ */ new Set();
  function Ps(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Cn = X.d;
  X.d = {
    f: Ly,
    r: By,
    D: Hy,
    C: qy,
    L: ky,
    m: Gy,
    X: Xy,
    S: Yy,
    M: $y
  };
  function Ly() {
    var e = Cn.f(), t = $s();
    return e || t;
  }
  function By(e) {
    var t = Vl(e);
    t !== null && t.tag === 5 && t.type === "form" ? em(t) : Cn.r(e);
  }
  var Na = typeof document > "u" ? null : document;
  function Hh(e, t, n) {
    var l = Na;
    if (l && typeof t == "string" && t) {
      var s = $t(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof n == "string" && (s += '[crossorigin="' + n + '"]'), Bh.has(s) || (Bh.add(s), e = { rel: e, crossOrigin: n, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), dt(t, "link", e), it(t), l.head.appendChild(t)));
    }
  }
  function Hy(e) {
    Cn.D(e), Hh("dns-prefetch", e, null);
  }
  function qy(e, t) {
    Cn.C(e, t), Hh("preconnect", e, t);
  }
  function ky(e, t, n) {
    Cn.L(e, t, n);
    var l = Na;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + $t(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + $t(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (s += '[imagesizes="' + $t(
        n.imageSizes
      ) + '"]')) : s += '[href="' + $t(e) + '"]';
      var u = s;
      switch (t) {
        case "style":
          u = ja(e);
          break;
        case "script":
          u = Ea(e);
      }
      Wt.has(u) || (e = T(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Wt.set(u, e), l.querySelector(s) !== null || t === "style" && l.querySelector(Si(u)) || t === "script" && l.querySelector(_i(u)) || (t = l.createElement("link"), dt(t, "link", e), it(t), l.head.appendChild(t)));
    }
  }
  function Gy(e, t) {
    Cn.m(e, t);
    var n = Na;
    if (n && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + $t(l) + '"][href="' + $t(e) + '"]', u = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ea(e);
      }
      if (!Wt.has(u) && (e = T({ rel: "modulepreload", href: e }, t), Wt.set(u, e), n.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(_i(u)))
              return;
        }
        l = n.createElement("link"), dt(l, "link", e), it(l), n.head.appendChild(l);
      }
    }
  }
  function Yy(e, t, n) {
    Cn.S(e, t, n);
    var l = Na;
    if (l && e) {
      var s = Ql(l).hoistableStyles, u = ja(e);
      t = t || "default";
      var f = s.get(u);
      if (!f) {
        var m = { loading: 0, preload: null };
        if (f = l.querySelector(
          Si(u)
        ))
          m.loading = 5;
        else {
          e = T(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Wt.get(u)) && Vr(e, n);
          var b = f = l.createElement("link");
          it(b), dt(b, "link", e), b._p = new Promise(function(M, z) {
            b.onload = M, b.onerror = z;
          }), b.addEventListener("load", function() {
            m.loading |= 1;
          }), b.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, eu(f, t, l);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: m
        }, s.set(u, f);
      }
    }
  }
  function Xy(e, t) {
    Cn.X(e, t);
    var n = Na;
    if (n && e) {
      var l = Ql(n).hoistableScripts, s = Ea(e), u = l.get(s);
      u || (u = n.querySelector(_i(s)), u || (e = T({ src: e, async: !0 }, t), (t = Wt.get(s)) && Qr(e, t), u = n.createElement("script"), it(u), dt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function $y(e, t) {
    Cn.M(e, t);
    var n = Na;
    if (n && e) {
      var l = Ql(n).hoistableScripts, s = Ea(e), u = l.get(s);
      u || (u = n.querySelector(_i(s)), u || (e = T({ src: e, async: !0, type: "module" }, t), (t = Wt.get(s)) && Qr(e, t), u = n.createElement("script"), it(u), dt(u, "link", e), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function qh(e, t, n, l) {
    var s = (s = ce.current) ? Ps(s) : null;
    if (!s) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (t = ja(n.href), n = Ql(
          s
        ).hoistableStyles, l = n.get(t), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = ja(n.href);
          var u = Ql(
            s
          ).hoistableStyles, f = u.get(e);
          if (f || (s = s.ownerDocument || s, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, f), (u = s.querySelector(
            Si(e)
          )) && !u._p && (f.instance = u, f.state.loading = 5), Wt.has(e) || (n = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Wt.set(e, n), u || Vy(
            s,
            e,
            n,
            f.state
          ))), t && l === null)
            throw Error(o(528, ""));
          return f;
        }
        if (t && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Ea(n), n = Ql(
          s
        ).hoistableScripts, l = n.get(t), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function ja(e) {
    return 'href="' + $t(e) + '"';
  }
  function Si(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function kh(e) {
    return T({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Vy(e, t, n, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    }), dt(t, "link", n), it(t), e.head.appendChild(t));
  }
  function Ea(e) {
    return '[src="' + $t(e) + '"]';
  }
  function _i(e) {
    return "script[async]" + e;
  }
  function Gh(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + $t(n.href) + '"]'
          );
          if (l)
            return t.instance = l, it(l), l;
          var s = T({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), it(l), dt(l, "style", s), eu(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          s = ja(n.href);
          var u = e.querySelector(
            Si(s)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, it(u), u;
          l = kh(n), (s = Wt.get(s)) && Vr(l, s), u = (e.ownerDocument || e).createElement("link"), it(u);
          var f = u;
          return f._p = new Promise(function(m, b) {
            f.onload = m, f.onerror = b;
          }), dt(u, "link", l), t.state.loading |= 4, eu(u, n.precedence, e), t.instance = u;
        case "script":
          return u = Ea(n.src), (s = e.querySelector(
            _i(u)
          )) ? (t.instance = s, it(s), s) : (l = n, (s = Wt.get(u)) && (l = T({}, n), Qr(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), it(s), dt(s, "link", l), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, eu(l, n.precedence, e));
    return t.instance;
  }
  function eu(e, t, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, u = s, f = 0; f < l.length; f++) {
      var m = l[f];
      if (m.dataset.precedence === t) u = m;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Vr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Qr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var tu = null;
  function Yh(e, t, n) {
    if (tu === null) {
      var l = /* @__PURE__ */ new Map(), s = tu = /* @__PURE__ */ new Map();
      s.set(n, l);
    } else
      s = tu, l = s.get(n), l || (l = /* @__PURE__ */ new Map(), s.set(n, l));
    if (l.has(e)) return l;
    for (l.set(e, null), n = n.getElementsByTagName(e), s = 0; s < n.length; s++) {
      var u = n[s];
      if (!(u[Ha] || u[ct] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(t) || "";
        f = e + f;
        var m = l.get(f);
        m ? m.push(u) : l.set(f, [u]);
      }
    }
    return l;
  }
  function Xh(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Qy(e, t, n) {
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
  function $h(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Zy(e, t, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var s = ja(l.href), u = t.querySelector(
          Si(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = nu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = u, it(u);
          return;
        }
        u = t.ownerDocument || t, l = kh(l), (s = Wt.get(s)) && Vr(l, s), u = u.createElement("link"), it(u);
        var f = u;
        f._p = new Promise(function(m, b) {
          f.onload = m, f.onerror = b;
        }), dt(u, "link", l), n.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = nu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Zr = 0;
  function Ky(e, t) {
    return e.stylesheets && e.count === 0 && au(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (e.stylesheets && au(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Zr === 0 && (Zr = 62500 * My());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && au(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Zr ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function nu() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) au(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var lu = null;
  function au(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, lu = /* @__PURE__ */ new Map(), t.forEach(Fy, e), lu = null, nu.call(e));
  }
  function Fy(e, t) {
    if (!(t.state.loading & 4)) {
      var n = lu.get(e);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), lu.set(e, n);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var f = s[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), l = f);
        }
        l && n.set(null, l);
      }
      s = t.instance, f = s.getAttribute("data-precedence"), u = n.get(f) || l, u === l && n.set(null, s), n.set(f, s), this.count++, l = nu.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), u ? u.parentNode.insertBefore(s, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ni = {
    $$typeof: F,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function Jy(e, t, n, l, s, u, f, m, b) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Yu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Yu(0), this.hiddenUpdates = Yu(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = b, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vh(e, t, n, l, s, u, f, m, b, M, z, B) {
    return e = new Jy(
      e,
      t,
      n,
      f,
      b,
      M,
      z,
      B,
      m
    ), t = 1, u === !0 && (t |= 24), u = wt(3, null, null, t), e.current = u, u.stateNode = e, t = Tc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: t
    }, Cc(u), e;
  }
  function Qh(e) {
    return e ? (e = na, e) : na;
  }
  function Zh(e, t, n, l, s, u) {
    s = Qh(s), l.context === null ? l.context = s : l.pendingContext = s, l = Qn(t), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Zn(e, l, t), n !== null && (Rt(n, e, t), ti(n, e, t));
  }
  function Kh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Kr(e, t) {
    Kh(e, t), (e = e.alternate) && Kh(e, t);
  }
  function Fh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = jl(e, 67108864);
      t !== null && Rt(t, e, 67108864), Kr(e, 67108864);
    }
  }
  function Jh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = qt();
      t = Xu(t);
      var n = jl(e, t);
      n !== null && Rt(n, e, t), Kr(e, t);
    }
  }
  var iu = !0;
  function Iy(e, t, n, l) {
    var s = D.T;
    D.T = null;
    var u = X.p;
    try {
      X.p = 2, Fr(e, t, n, l);
    } finally {
      X.p = u, D.T = s;
    }
  }
  function Wy(e, t, n, l) {
    var s = D.T;
    D.T = null;
    var u = X.p;
    try {
      X.p = 8, Fr(e, t, n, l);
    } finally {
      X.p = u, D.T = s;
    }
  }
  function Fr(e, t, n, l) {
    if (iu) {
      var s = Jr(l);
      if (s === null)
        Ur(
          e,
          t,
          l,
          su,
          n
        ), Wh(e, l);
      else if (e1(
        s,
        e,
        t,
        n,
        l
      ))
        l.stopPropagation();
      else if (Wh(e, l), t & 4 && -1 < Py.indexOf(e)) {
        for (; s !== null; ) {
          var u = Vl(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = bl(u.pendingLanes);
                  if (f !== 0) {
                    var m = u;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; f; ) {
                      var b = 1 << 31 - Dt(f);
                      m.entanglements[1] |= b, f &= ~b;
                    }
                    cn(u), (Re & 6) === 0 && (Ys = ke() + 500, vi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = jl(u, 2), m !== null && Rt(m, u, 2), $s(), Kr(u, 2);
            }
          if (u = Jr(l), u === null && Ur(
            e,
            t,
            l,
            su,
            n
          ), u === s) break;
          s = u;
        }
        s !== null && l.stopPropagation();
      } else
        Ur(
          e,
          t,
          l,
          null,
          n
        );
    }
  }
  function Jr(e) {
    return e = Wu(e), Ir(e);
  }
  var su = null;
  function Ir(e) {
    if (su = null, e = $l(e), e !== null) {
      var t = h(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = v(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return su = e, null;
  }
  function Ih(e) {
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
        switch (vl()) {
          case Bn:
            return 2;
          case wa:
            return 8;
          case yl:
          case xt:
            return 32;
          case Yt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Wr = !1, al = null, il = null, sl = null, ji = /* @__PURE__ */ new Map(), Ei = /* @__PURE__ */ new Map(), ul = [], Py = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Wh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        al = null;
        break;
      case "dragenter":
      case "dragleave":
        il = null;
        break;
      case "mouseover":
      case "mouseout":
        sl = null;
        break;
      case "pointerover":
      case "pointerout":
        ji.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ei.delete(t.pointerId);
    }
  }
  function Ti(e, t, n, l, s, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [s]
    }, t !== null && (t = Vl(t), t !== null && Fh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function e1(e, t, n, l, s) {
    switch (t) {
      case "focusin":
        return al = Ti(
          al,
          e,
          t,
          n,
          l,
          s
        ), !0;
      case "dragenter":
        return il = Ti(
          il,
          e,
          t,
          n,
          l,
          s
        ), !0;
      case "mouseover":
        return sl = Ti(
          sl,
          e,
          t,
          n,
          l,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return ji.set(
          u,
          Ti(
            ji.get(u) || null,
            e,
            t,
            n,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, Ei.set(
          u,
          Ti(
            Ei.get(u) || null,
            e,
            t,
            n,
            l,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Ph(e) {
    var t = $l(e.target);
    if (t !== null) {
      var n = h(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, mf(e.priority, function() {
              Jh(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, mf(e.priority, function() {
              Jh(n);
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
  function uu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Jr(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        Iu = l, n.target.dispatchEvent(l), Iu = null;
      } else
        return t = Vl(n), t !== null && Fh(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function eg(e, t, n) {
    uu(e) && n.delete(t);
  }
  function t1() {
    Wr = !1, al !== null && uu(al) && (al = null), il !== null && uu(il) && (il = null), sl !== null && uu(sl) && (sl = null), ji.forEach(eg), Ei.forEach(eg);
  }
  function cu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Wr || (Wr = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      t1
    )));
  }
  var ru = null;
  function tg(e) {
    ru !== e && (ru = e, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        ru === e && (ru = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Ir(l || n) === null)
              continue;
            break;
          }
          var u = Vl(n);
          u !== null && (e.splice(t, 3), t -= 3, Jc(
            u,
            {
              pending: !0,
              data: s,
              method: n.method,
              action: l
            },
            l,
            s
          ));
        }
      }
    ));
  }
  function Ta(e) {
    function t(b) {
      return cu(b, e);
    }
    al !== null && cu(al, e), il !== null && cu(il, e), sl !== null && cu(sl, e), ji.forEach(t), Ei.forEach(t);
    for (var n = 0; n < ul.length; n++) {
      var l = ul[n];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < ul.length && (n = ul[0], n.blockedOn === null); )
      Ph(n), n.blockedOn === null && ul.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var s = n[l], u = n[l + 1], f = s[St] || null;
        if (typeof u == "function")
          f || tg(n);
        else if (f) {
          var m = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, f = u[St] || null)
              m = f.formAction;
            else if (Ir(s) !== null) continue;
          } else m = f.action;
          typeof m == "function" ? n[l + 1] = m : (n.splice(l, 3), l -= 3), tg(n);
        }
      }
  }
  function ng() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(f) {
            return s = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      s !== null && (s(), s = null), l || setTimeout(n, 20);
    }
    function n() {
      if (!l && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function Pr(e) {
    this._internalRoot = e;
  }
  ou.prototype.render = Pr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var n = t.current, l = qt();
    Zh(n, l, e, t, null, null);
  }, ou.prototype.unmount = Pr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Zh(e.current, 2, null, e, null, null), $s(), t[Xl] = null;
    }
  };
  function ou(e) {
    this._internalRoot = e;
  }
  ou.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = df();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < ul.length && t !== 0 && t < ul[n].priority; n++) ;
      ul.splice(n, 0, e), n === 0 && Ph(e);
    }
  };
  var lg = i.version;
  if (lg !== "19.2.6")
    throw Error(
      o(
        527,
        lg,
        "19.2.6"
      )
    );
  X.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var n1 = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: D,
    reconcilerVersion: "19.2.6"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fu.isDisabled && fu.supportsFiber)
      try {
        dn = fu.inject(
          n1
        ), Ot = fu;
      } catch {
      }
  }
  return Mi.createRoot = function(e, t) {
    if (!d(e)) throw Error(o(299));
    var n = !1, l = "", s = om, u = fm, f = dm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Vh(
      e,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      s,
      u,
      f,
      ng
    ), e[Xl] = t.current, wr(e), new Pr(t);
  }, Mi.hydrateRoot = function(e, t, n) {
    if (!d(e)) throw Error(o(299));
    var l = !1, s = "", u = om, f = fm, m = dm, b = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (b = n.formState)), t = Vh(
      e,
      1,
      !0,
      t,
      n ?? null,
      l,
      s,
      b,
      u,
      f,
      m,
      ng
    ), t.context = Qh(null), n = t.current, l = qt(), l = Xu(l), s = Qn(l), s.callback = null, Zn(n, s, l), n = l, t.current.lanes = n, Ba(t, n), cn(t), e[Xl] = t.current, wr(e), new ou(t);
  }, Mi.version = "19.2.6", Mi;
}
var mg;
function m1() {
  if (mg) return no.exports;
  mg = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), no.exports = d1(), no.exports;
}
var h1 = m1(), so = { exports: {} }, uo = {};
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
function g1() {
  if (hg) return uo;
  hg = 1;
  var a = Ru();
  function i(T, N) {
    return T === N && (T !== 0 || 1 / T === 1 / N) || T !== T && N !== N;
  }
  var c = typeof Object.is == "function" ? Object.is : i, o = a.useState, d = a.useEffect, h = a.useLayoutEffect, g = a.useDebugValue;
  function v(T, N) {
    var w = N(), H = o({ inst: { value: w, getSnapshot: N } }), O = H[0].inst, $ = H[1];
    return h(
      function() {
        O.value = w, O.getSnapshot = N, p(O) && $({ inst: O });
      },
      [T, w, N]
    ), d(
      function() {
        return p(O) && $({ inst: O }), T(function() {
          p(O) && $({ inst: O });
        });
      },
      [T]
    ), g(w), w;
  }
  function p(T) {
    var N = T.getSnapshot;
    T = T.value;
    try {
      var w = N();
      return !c(T, w);
    } catch {
      return !0;
    }
  }
  function y(T, N) {
    return N();
  }
  var x = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? y : v;
  return uo.useSyncExternalStore = a.useSyncExternalStore !== void 0 ? a.useSyncExternalStore : x, uo;
}
var gg;
function p1() {
  return gg || (gg = 1, so.exports = g1()), so.exports;
}
var pg = p1();
const rp = 0, op = 1, fp = 2, vg = 3;
var yg = Object.prototype.hasOwnProperty;
function So(a, i) {
  var c, o;
  if (a === i) return !0;
  if (a && i && (c = a.constructor) === i.constructor) {
    if (c === Date) return a.getTime() === i.getTime();
    if (c === RegExp) return a.toString() === i.toString();
    if (c === Array) {
      if ((o = a.length) === i.length)
        for (; o-- && So(a[o], i[o]); ) ;
      return o === -1;
    }
    if (!c || typeof a == "object") {
      o = 0;
      for (c in a)
        if (yg.call(a, c) && ++o && !yg.call(i, c) || !(c in i) || !So(a[c], i[c])) return !1;
      return Object.keys(i).length === o;
    }
  }
  return a !== a && i !== i;
}
const Dn = /* @__PURE__ */ new WeakMap(), zn = () => {
}, pt = (
  /*#__NOINLINE__*/
  zn()
), _o = Object, ye = (a) => a === pt, fn = (a) => typeof a == "function", dl = (a, i) => ({
  ...a,
  ...i
}), dp = (a) => fn(a.then), co = {}, du = {}, Xo = "undefined", Xi = typeof window != Xo, No = typeof document != Xo, v1 = Xi && "Deno" in window, y1 = () => Xi && typeof window.requestAnimationFrame != Xo, mp = (a, i) => {
  const c = Dn.get(a);
  return [
    // Getter
    () => !ye(i) && a.get(i) || co,
    // Setter
    (o) => {
      if (!ye(i)) {
        const d = a.get(i);
        i in du || (du[i] = d), c[5](i, dl(d, o), d || co);
      }
    },
    // Subscriber
    c[6],
    // Get server cache snapshot
    () => !ye(i) && i in du ? du[i] : !ye(i) && a.get(i) || co
  ];
};
let jo = !0;
const b1 = () => jo, [Eo, To] = Xi && window.addEventListener ? [
  window.addEventListener.bind(window),
  window.removeEventListener.bind(window)
] : [
  zn,
  zn
], x1 = () => {
  const a = No && document.visibilityState;
  return ye(a) || a !== "hidden";
}, S1 = (a) => (No && document.addEventListener("visibilitychange", a), Eo("focus", a), () => {
  No && document.removeEventListener("visibilitychange", a), To("focus", a);
}), _1 = (a) => {
  const i = () => {
    jo = !0, a();
  }, c = () => {
    jo = !1;
  };
  return Eo("online", i), Eo("offline", c), () => {
    To("online", i), To("offline", c);
  };
}, N1 = {
  isOnline: b1,
  isVisible: x1
}, j1 = {
  initFocus: S1,
  initReconnect: _1
}, bg = !Yo.useId, Ma = !Xi || v1, E1 = (a) => y1() ? window.requestAnimationFrame(a) : setTimeout(a, 1), ro = Ma ? j.useEffect : j.useLayoutEffect, oo = typeof navigator < "u" && navigator.connection, xg = !Ma && oo && ([
  "slow-2g",
  "2g"
].includes(oo.effectiveType) || oo.saveData), mu = /* @__PURE__ */ new WeakMap(), T1 = (a) => _o.prototype.toString.call(a), fo = (a, i) => a === `[object ${i}]`;
let R1 = 0;
const Ro = (a) => {
  const i = typeof a, c = T1(a), o = fo(c, "Date"), d = fo(c, "RegExp"), h = fo(c, "Object");
  let g, v;
  if (_o(a) === a && !o && !d) {
    if (g = mu.get(a), g) return g;
    if (g = ++R1 + "~", mu.set(a, g), Array.isArray(a)) {
      for (g = "@", v = 0; v < a.length; v++)
        g += Ro(a[v]) + ",";
      mu.set(a, g);
    }
    if (h) {
      g = "#";
      const p = _o.keys(a).sort();
      for (; !ye(v = p.pop()); )
        ye(a[v]) || (g += v + ":" + Ro(a[v]) + ",");
      mu.set(a, g);
    }
  } else
    g = o ? a.toJSON() : i == "symbol" ? a.toString() : i == "string" ? JSON.stringify(a) : "" + a;
  return g;
}, $o = (a) => {
  if (fn(a))
    try {
      a = a();
    } catch {
      a = "";
    }
  const i = a;
  return a = typeof a == "string" ? a : (Array.isArray(a) ? a.length : a) ? Ro(a) : "", [
    a,
    i
  ];
};
let M1 = 0;
const Mo = () => ++M1;
async function hp(...a) {
  const [i, c, o, d] = a, h = dl({
    populateCache: !0,
    throwOnError: !0
  }, typeof d == "boolean" ? {
    revalidate: d
  } : d || {});
  let g = h.populateCache;
  const v = h.rollbackOnError;
  let p = h.optimisticData;
  const y = (N) => typeof v == "function" ? v(N) : v !== !1, x = h.throwOnError;
  if (fn(c)) {
    const N = c, w = [], H = i.keys();
    for (const O of H)
      // Skip the special useSWRInfinite and useSWRSubscription keys.
      !/^\$(inf|sub)\$/.test(O) && N(i.get(O)._k) && w.push(O);
    return Promise.all(w.map(T));
  }
  return T(c);
  async function T(N) {
    const [w] = $o(N);
    if (!w) return;
    const [H, O] = mp(i, w), [$, K, Y, F] = Dn.get(i), q = () => {
      const ne = $[w];
      return (fn(h.revalidate) ? h.revalidate(H().data, N) : h.revalidate !== !1) && (delete Y[w], delete F[w], ne && ne[0]) ? ne[0](fp).then(() => H().data) : H().data;
    };
    if (a.length < 3)
      return q();
    let P = o, ae, G = !1;
    const te = Mo();
    K[w] = [
      te,
      0
    ];
    const I = !ye(p), fe = H(), V = fe.data, me = fe._c, Fe = ye(me) ? V : me;
    if (I && (p = fn(p) ? p(Fe, V) : p, O({
      data: p,
      _c: Fe
    })), fn(P))
      try {
        P = P(Fe);
      } catch (ne) {
        ae = ne, G = !0;
      }
    if (P && dp(P))
      if (P = await P.catch((ne) => {
        ae = ne, G = !0;
      }), te !== K[w][0]) {
        if (G) throw ae;
        return P;
      } else G && I && y(ae) && (g = !0, O({
        data: Fe,
        _c: pt
      }));
    if (g && !G)
      if (fn(g)) {
        const ne = g(P, Fe);
        O({
          data: ne,
          error: pt,
          _c: pt
        });
      } else
        O({
          data: P,
          error: pt,
          _c: pt
        });
    if (K[w][1] = Mo(), Promise.resolve(q()).then(() => {
      O({
        _c: pt
      });
    }), G) {
      if (x) throw ae;
      return;
    }
    return P;
  }
}
const Sg = (a, i) => {
  for (const c in a)
    a[c][0] && a[c][0](i);
}, A1 = (a, i) => {
  if (!Dn.has(a)) {
    const c = dl(j1, i), o = /* @__PURE__ */ Object.create(null), d = hp.bind(pt, a);
    let h = zn;
    const g = /* @__PURE__ */ Object.create(null), v = (x, T) => {
      const N = g[x] || [];
      return g[x] = N, N.push(T), () => N.splice(N.indexOf(T), 1);
    }, p = (x, T, N) => {
      a.set(x, T);
      const w = g[x];
      if (w)
        for (const H of w)
          H(T, N);
    }, y = () => {
      if (!Dn.has(a) && (Dn.set(a, [
        o,
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        /* @__PURE__ */ Object.create(null),
        d,
        p,
        v
      ]), !Ma)) {
        const x = c.initFocus(setTimeout.bind(pt, Sg.bind(pt, o, rp))), T = c.initReconnect(setTimeout.bind(pt, Sg.bind(pt, o, op)));
        h = () => {
          x && x(), T && T(), Dn.delete(a);
        };
      }
    };
    return y(), [
      a,
      d,
      y,
      h
    ];
  }
  return [
    a,
    Dn.get(a)[4]
  ];
}, C1 = (a, i, c, o, d) => {
  const h = c.errorRetryCount, g = d.retryCount, v = ~~((Math.random() + 0.5) * (1 << (g < 8 ? g : 8))) * c.errorRetryInterval;
  !ye(h) && g > h || setTimeout(o, v, d);
}, O1 = So, [gp, D1] = A1(/* @__PURE__ */ new Map()), z1 = dl(
  {
    // events
    onLoadingSlow: zn,
    onSuccess: zn,
    onError: zn,
    onErrorRetry: C1,
    onDiscarded: zn,
    // switches
    revalidateOnFocus: !0,
    revalidateOnReconnect: !0,
    revalidateIfStale: !0,
    shouldRetryOnError: !0,
    // timeouts
    errorRetryInterval: xg ? 1e4 : 5e3,
    focusThrottleInterval: 5 * 1e3,
    dedupingInterval: 2 * 1e3,
    loadingTimeout: xg ? 5e3 : 3e3,
    // providers
    compare: O1,
    isPaused: () => !1,
    cache: gp,
    mutate: D1,
    fallback: {}
  },
  // use web preset by default
  N1
), w1 = (a, i) => {
  const c = dl(a, i);
  if (i) {
    const { use: o, fallback: d } = a, { use: h, fallback: g } = i;
    o && h && (c.use = o.concat(h)), d && g && (c.fallback = dl(d, g));
  }
  return c;
}, U1 = j.createContext({}), L1 = "$inf$", pp = Xi && window.__SWR_DEVTOOLS_USE__, B1 = pp ? window.__SWR_DEVTOOLS_USE__ : [], H1 = () => {
  pp && (window.__SWR_DEVTOOLS_REACT__ = Yo);
}, q1 = (a) => fn(a[1]) ? [
  a[0],
  a[1],
  a[2] || {}
] : [
  a[0],
  null,
  (a[1] === null ? a[2] : a[1]) || {}
], k1 = () => {
  const a = j.useContext(U1);
  return j.useMemo(() => dl(z1, a), [
    a
  ]);
}, G1 = (a) => (i, c, o) => a(i, c && ((...h) => {
  const [g] = $o(i), [, , , v] = Dn.get(gp);
  if (g.startsWith(L1))
    return c(...h);
  const p = v[g];
  return ye(p) ? c(...h) : (delete v[g], p);
}), o), Y1 = B1.concat(G1), X1 = (a) => function(...c) {
  const o = k1(), [d, h, g] = q1(c), v = w1(o, g);
  let p = a;
  const { use: y } = v, x = (y || []).concat(Y1);
  for (let T = x.length; T--; )
    p = x[T](p);
  return p(d, h || v.fetcher || null, v);
}, $1 = (a, i, c) => {
  const o = i[a] || (i[a] = []);
  return o.push(c), () => {
    const d = o.indexOf(c);
    d >= 0 && (o[d] = o[o.length - 1], o.pop());
  };
};
H1();
const mo = Yo.use || // This extra generic is to avoid TypeScript mixing up the generic and JSX sytax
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
      throw a.status = "pending", a.then((i) => {
        a.status = "fulfilled", a.value = i;
      }, (i) => {
        a.status = "rejected", a.reason = i;
      }), a;
  }
}), ho = {
  dedupe: !0
}, _g = Promise.resolve(pt), V1 = () => zn, Q1 = (a, i, c) => {
  const { cache: o, compare: d, suspense: h, fallbackData: g, revalidateOnMount: v, revalidateIfStale: p, refreshInterval: y, refreshWhenHidden: x, refreshWhenOffline: T, keepPreviousData: N, strictServerPrefetchWarning: w } = c, [H, O, $, K] = Dn.get(o), [Y, F] = $o(a), q = j.useRef(!1), P = j.useRef(!1), ae = j.useRef(Y), G = j.useRef(i), te = j.useRef(c), I = () => te.current, fe = () => I().isVisible() && I().isOnline(), [V, me, Fe, ne] = mp(o, Y), Ne = j.useRef({}).current, D = ye(g) ? ye(c.fallback) ? pt : c.fallback[Y] : g, X = (Oe, Xe) => {
    for (const He in Ne) {
      const qe = He;
      if (qe === "data") {
        if (!d(Oe[qe], Xe[qe]) && (!ye(Oe[qe]) || !d(ce, Xe[qe])))
          return !1;
      } else if (Xe[qe] !== Oe[qe])
        return !1;
    }
    return !0;
  }, ee = !q.current, Te = j.useMemo(() => {
    const Oe = V(), Xe = ne(), He = (Ie) => {
      const ke = dl(Ie);
      return delete ke._k, (() => {
        if (!Y || !i || I().isPaused()) return !1;
        if (ee && !ye(v)) return v;
        const Bn = ye(D) ? ke.data : D;
        return ye(Bn) || p;
      })() ? {
        isValidating: !0,
        isLoading: !0,
        ...ke
      } : ke;
    }, qe = He(Oe), yt = Oe === Xe ? qe : He(Xe);
    let bt = qe;
    return [
      () => {
        const Ie = He(V());
        return X(Ie, bt) ? (bt.data = Ie.data, bt.isLoading = Ie.isLoading, bt.isValidating = Ie.isValidating, bt.error = Ie.error, bt) : (bt = Ie, Ie);
      },
      () => yt
    ];
  }, [
    o,
    Y
  ]), xe = pg.useSyncExternalStore(j.useCallback(
    (Oe) => Fe(Y, (Xe, He) => {
      X(He, Xe) || Oe();
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      o,
      Y
    ]
  ), Te[0], Te[1]), _ = H[Y] && H[Y].length > 0, L = xe.data, k = ye(L) ? D && dp(D) ? mo(D) : D : L, Q = xe.error, ie = j.useRef(k), ce = N ? ye(L) ? ye(ie.current) ? k : ie.current : L : k, de = Y && ye(k), Je = j.useRef(null);
  !Ma && // getServerSnapshot is only called during hydration
  // eslint-disable-next-line react-hooks/rules-of-hooks
  pg.useSyncExternalStore(V1, () => (Je.current = !1, Je), () => (Je.current = !0, Je));
  const Ve = Je.current;
  w && Ve && !h && de && console.warn(`Missing pre-initiated data for serialized key "${Y}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
  const Ln = !Y || !i || I().isPaused() || _ && !ye(Q) ? !1 : ee && !ye(v) ? v : h ? ye(k) ? !1 : p : ye(k) || p, pl = ee && Ln, za = ye(xe.isValidating) ? pl : xe.isValidating, Ki = ye(xe.isLoading) ? pl : xe.isLoading, Ct = j.useCallback(
    async (Oe) => {
      const Xe = G.current;
      if (!Y || !Xe || P.current || I().isPaused())
        return !1;
      let He, qe, yt = !0;
      const bt = Oe || {}, Ie = !$[Y] || !bt.dedupe, ke = () => bg ? !P.current && Y === ae.current && q.current : Y === ae.current, vl = {
        isValidating: !1,
        isLoading: !1
      }, Bn = () => {
        me(vl);
      }, wa = () => {
        const xt = $[Y];
        xt && xt[1] === qe && delete $[Y];
      }, yl = {
        isValidating: !0
      };
      ye(V().data) && (yl.isLoading = !0);
      try {
        if (Ie && (me(yl), c.loadingTimeout && ye(V().data) && setTimeout(() => {
          yt && ke() && I().onLoadingSlow(Y, c);
        }, c.loadingTimeout), $[Y] = [
          Xe(F),
          Mo()
        ]), [He, qe] = $[Y], He = await He, Ie && setTimeout(wa, c.dedupingInterval), !$[Y] || $[Y][1] !== qe)
          return Ie && ke() && I().onDiscarded(Y), !1;
        vl.error = pt;
        const xt = O[Y];
        if (!ye(xt) && // case 1
        (qe <= xt[0] || // case 2
        qe <= xt[1] || // case 3
        xt[1] === 0))
          return Bn(), Ie && ke() && I().onDiscarded(Y), !1;
        const Yt = V().data;
        vl.data = d(Yt, He) ? Yt : He, Ie && ke() && I().onSuccess(He, Y, c);
      } catch (xt) {
        wa();
        const Yt = I(), { shouldRetryOnError: Ua } = Yt;
        Yt.isPaused() || (vl.error = xt, Ie && ke() && (Yt.onError(xt, Y, Yt), (Ua === !0 || fn(Ua) && Ua(xt)) && (!I().revalidateOnFocus || !I().revalidateOnReconnect || fe()) && Yt.onErrorRetry(xt, Y, Yt, (Gu) => {
          const dn = H[Y];
          dn && dn[0] && dn[0](vg, Gu);
        }, {
          retryCount: (bt.retryCount || 0) + 1,
          dedupe: !0
        })));
      }
      return yt = !1, Bn(), !0;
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
      Y,
      o
    ]
  ), Yl = j.useCallback(
    // Use callback to make sure `keyRef.current` returns latest result every time
    (...Oe) => hp(o, ae.current, ...Oe),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (ro(() => {
    G.current = i, te.current = c, ye(L) || (ie.current = L);
  }), ro(() => {
    if (!Y) return;
    const Oe = Ct.bind(pt, ho);
    let Xe = 0;
    I().revalidateOnFocus && (Xe = Date.now() + I().focusThrottleInterval);
    const qe = $1(Y, H, (yt, bt = {}) => {
      if (yt == rp) {
        const Ie = Date.now();
        I().revalidateOnFocus && Ie > Xe && fe() && (Xe = Ie + I().focusThrottleInterval, Oe());
      } else if (yt == op)
        I().revalidateOnReconnect && fe() && Oe();
      else {
        if (yt == fp)
          return Ct();
        if (yt == vg)
          return Ct(bt);
      }
    });
    return P.current = !1, ae.current = Y, q.current = !0, me({
      _k: F
    }), Ln && ($[Y] || (ye(k) || Ma ? Oe() : E1(Oe))), () => {
      P.current = !0, qe();
    };
  }, [
    Y
  ]), ro(() => {
    let Oe;
    function Xe() {
      const qe = fn(y) ? y(V().data) : y;
      qe && Oe !== -1 && (Oe = setTimeout(He, qe));
    }
    function He() {
      !V().error && (x || I().isVisible()) && (T || I().isOnline()) ? Ct(ho).then(Xe) : Xe();
    }
    return Xe(), () => {
      Oe && (clearTimeout(Oe), Oe = -1);
    };
  }, [
    y,
    x,
    T,
    Y
  ]), j.useDebugValue(ce), h) {
    if (!bg && Ma && de)
      throw new Error("Fallback data is required when using Suspense in SSR.");
    de && (G.current = i, te.current = c, P.current = !1);
    const Oe = K[Y], Xe = !ye(Oe) && de ? Yl(Oe) : _g;
    if (mo(Xe), !ye(Q) && de)
      throw Q;
    const He = de ? Ct(ho) : _g;
    !ye(ce) && de && (He.status = "fulfilled", He.value = !0), mo(He);
  }
  return {
    mutate: Yl,
    get data() {
      return Ne.data = !0, ce;
    },
    get error() {
      return Ne.error = !0, Q;
    },
    get isValidating() {
      return Ne.isValidating = !0, za;
    },
    get isLoading() {
      return Ne.isLoading = !0, Ki;
    }
  };
}, Un = X1(Q1), Mu = "/api/v1/extensions/nexus.video.ltx23", zi = 8 * 1024 * 1024, Au = [
  "image/png",
  "image/jpeg",
  "image/webp"
], Z1 = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF", K1 = "/models", F1 = [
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
async function rn(a, i) {
  const c = await fetch(`${Mu}${a}`, {
    headers: { "Content-Type": "application/json", ...i?.headers ?? {} },
    ...i
  });
  if (!c.ok) {
    const d = await c.text();
    throw new Error(`${c.status} ${c.statusText}: ${d}`);
  }
  const o = await c.text();
  if (!(c.status === 204 || o.trim() === ""))
    try {
      return JSON.parse(o);
    } catch {
      return;
    }
}
const mt = {
  health: () => rn("/health"),
  listProfiles: () => rn("/runtime-profiles"),
  listModels: async () => {
    const { installs: a } = await I1(
      `/host-models?repo=${encodeURIComponent(Z1)}`
    );
    return a.length > 0 ? [...F1] : [];
  },
  plan: (a) => rn("/recipe/plan", {
    method: "POST",
    body: JSON.stringify(a)
  }),
  createRender: (a) => rn(
    "/renders",
    { method: "POST", body: JSON.stringify(a) }
  ),
  getRender: (a) => rn(`/renders/${a}`),
  listRenders: (a, i) => rn(
    `/renders?limit=${a}${i ? `&before=${encodeURIComponent(i)}` : ""}`
  ),
  cancel: (a) => rn(`/renders/${a}/cancel`, { method: "POST" }),
  retrySegment: (a, i) => rn(`/renders/${a}/retry-segment`, {
    method: "POST",
    body: JSON.stringify({ segment_index: i })
  }),
  uploadInputImage: async (a) => {
    const i = new FormData();
    i.append("image", a, a.name);
    const c = await fetch(`${Mu}/input-images`, {
      method: "POST",
      body: i
    });
    if (!c.ok) {
      const o = await c.text();
      throw new Error(`${c.status} ${c.statusText}: ${o}`);
    }
    return await c.json();
  }
};
function vp(a) {
  return `${Mu}/artifacts/${a}`;
}
function Vo(a) {
  return `${Mu}/input-images/${encodeURIComponent(a)}`;
}
const J1 = "/api/v1";
async function I1(a, i) {
  const c = await fetch(`${J1}${a}`, {
    headers: { "Content-Type": "application/json" },
    ...i
  });
  if (!c.ok) {
    const d = await c.text();
    throw new Error(`${c.status}: ${d}`);
  }
  return (await c.json()).data;
}
const xu = {
  status: (a) => rn(`/profiles/${a}/install`),
  start: (a) => rn(`/profiles/${a}/install`, {
    method: "POST"
  })
};
var W1 = "_1vmg9ib0", wi = "_1vmg9ib1", Su = "_1vmg9ib2", P1 = "_1vmg9ib3", Se = "_1vmg9ib4", _e = "_1vmg9ib5", Le = "_1vmg9ib6", yp = "_1vmg9ib7 _1vmg9ib6", Ng = "_1vmg9ib8 _1vmg9ib6", Ui = "_1vmg9ib9", bp = "_1vmg9iba", xp = "_1vmg9ibb _1vmg9iba", eb = "_1vmg9ibc _1vmg9iba", yu = "_1vmg9ibd _1vmg9iba", Cu = "_1vmg9ibe", rl = "_1vmg9ibf", ol = "_1vmg9ibg", Bl = "_1vmg9ibh", tb = "_1vmg9ibj _1vmg9ibi", nb = "_1vmg9ibk _1vmg9ibi", lb = "_1vmg9ibl _1vmg9ibi", ab = "_1vmg9ibm _1vmg9ibi", Li = "_1vmg9ibn", Bi = "_1vmg9ibo", ib = "_1vmg9ibp", sb = "_1vmg9ibq", jg = "_1vmg9ibs _1vmg9ibr", ub = "_1vmg9ibt _1vmg9ibr", cb = "_1vmg9ibu _1vmg9ibr", rb = "_1vmg9ibv _1vmg9ibr", ob = "_1vmg9ibw", fb = "_1vmg9ibx", db = "_1vmg9iby", mb = "_1vmg9ibz", hb = "_1vmg9ib10 _1vmg9iba", se = "_1vmg9ib11", gb = "_1vmg9ib12", pb = "_1vmg9ib13", Ou = "_1vmg9ib14", Du = "_1vmg9ib15", Eg = "_1vmg9ib16", vb = "_1vmg9ib17", yb = "_1vmg9ib18", bb = "_1vmg9ib19", xb = "_1vmg9ib1a _1vmg9ibd _1vmg9iba", Sb = "_1vmg9ib1b";
function _u(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${(a / 1024).toFixed(1)} KB` : `${(a / (1024 * 1024)).toFixed(2)} MB`;
}
function _b(a) {
  return Au.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > zi ? `Image is ${_u(a.size)} — limit is ${_u(
    zi
  )}.` : null : `Unsupported type ${a.type || "unknown"}. Use PNG, JPEG, or WEBP.`;
}
function Nb({
  artifactId: a,
  onChange: i
}) {
  const c = j.useId(), o = j.useRef(null), [d, h] = j.useState(null), [g, v] = j.useState(!1), [p, y] = j.useState(null), [x, T] = j.useState(!1);
  j.useEffect(() => {
    a === void 0 && d !== null && (URL.revokeObjectURL(d.url), h(null), y(null));
  }, [a, d]), j.useEffect(
    () => () => {
      d !== null && URL.revokeObjectURL(d.url);
    },
    [d]
  );
  const N = j.useCallback(
    async (q) => {
      const P = _b(q);
      if (P !== null) {
        y(P);
        return;
      }
      const ae = URL.createObjectURL(q), G = d;
      h({
        url: ae,
        fileName: q.name,
        byteLength: q.size,
        mime: q.type
      }), v(!0), y(null);
      let te;
      try {
        te = await mt.uploadInputImage(q);
      } catch (I) {
        URL.revokeObjectURL(ae), h(G), y(I instanceof Error ? I.message : String(I)), v(!1);
        return;
      }
      G !== null && URL.revokeObjectURL(G.url), i(te.artifact_id), v(!1);
    },
    [i, d]
  ), w = j.useCallback(
    (q) => {
      const P = q.target.files?.[0];
      q.target.value = "", P !== void 0 && N(P);
    },
    [N]
  ), H = j.useCallback(
    (q) => {
      q.preventDefault(), q.stopPropagation(), T(!1);
      const P = q.dataTransfer.files?.[0];
      P !== void 0 && N(P);
    },
    [N]
  ), O = j.useCallback((q) => {
    q.preventDefault(), q.stopPropagation(), T(!0);
  }, []), $ = j.useCallback((q) => {
    q.preventDefault(), q.stopPropagation(), T(!1);
  }, []), K = j.useCallback(
    (q) => {
      (q.key === " " || q.key === "Enter") && (q.preventDefault(), o.current?.click());
    },
    []
  );
  j.useEffect(() => {
    const q = (P) => {
      if (g) return;
      const ae = P.clipboardData?.items;
      if (ae) {
        for (const G of ae)
          if (G.kind === "file" && G.type.startsWith("image/")) {
            const te = G.getAsFile();
            if (te !== null) {
              P.preventDefault(), N(te);
              return;
            }
          }
      }
    };
    return window.addEventListener("paste", q), () => window.removeEventListener("paste", q);
  }, [N, g]);
  const Y = j.useCallback(() => {
    d !== null && URL.revokeObjectURL(d.url), h(null), y(null), i(void 0);
  }, [i, d]);
  if (d !== null && a !== void 0 && !g)
    return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: c, children: "Reference image" }),
      /* @__PURE__ */ r.jsxs("div", { className: yb, children: [
        /* @__PURE__ */ r.jsx(
          "img",
          {
            className: bb,
            src: d.url,
            alt: "Reference frame to condition the first segment of the render."
          }
        ),
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("div", { style: { color: "inherit", fontSize: 13 }, children: d.fileName }),
          /* @__PURE__ */ r.jsxs("div", { className: se, children: [
            d.mime,
            " · ",
            _u(d.byteLength)
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: se, style: { marginTop: 2 }, children: [
            "artifact: ",
            a
          ] })
        ] }),
        /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: xb,
            onClick: Y,
            "aria-label": "Remove reference image",
            title: "Remove reference image",
            children: "✕"
          }
        )
      ] })
    ] });
  const F = x ? `${Eg} ${vb}` : Eg;
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: c, children: "Reference image (optional)" }),
    /* @__PURE__ */ r.jsxs(
      "label",
      {
        className: F,
        htmlFor: c,
        onDrop: H,
        onDragOver: O,
        onDragLeave: $,
        onKeyDown: K,
        tabIndex: 0,
        role: "button",
        "aria-label": "Upload reference image (drag, paste, or click)",
        "aria-busy": g,
        children: [
          /* @__PURE__ */ r.jsx(
            "input",
            {
              ref: o,
              id: c,
              type: "file",
              accept: Au.join(","),
              style: { display: "none" },
              onChange: w,
              disabled: g
            }
          ),
          /* @__PURE__ */ r.jsx("strong", { style: { color: "inherit" }, children: g ? "Uploading…" : x ? "Drop to upload" : "Drag, paste, or click" }),
          /* @__PURE__ */ r.jsxs("span", { className: se, children: [
            "PNG · JPEG · WEBP, up to ",
            _u(zi),
            ". Anchors the first segment's identity; later segments still chain off the prior segment's last frame."
          ] })
        ]
      }
    ),
    p !== null ? /* @__PURE__ */ r.jsx("div", { className: Bi, role: "alert", children: p }) : null
  ] });
}
const $i = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"], jb = ["standard", "draft"], Sp = 1536 * 896, Ao = "16:9", Eb = 1216 * 512, Tg = 64, hu = 256, Rg = 2048, go = 999, Mg = 8, _p = { w: 4, h: 5 }, Hi = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } }
}, Np = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9
}, Co = {
  "16:9": { w: 16, h: 9 },
  "9:16": { w: 9, h: 16 },
  "1:1": { w: 1, h: 1 },
  "4:3": { w: 4, h: 3 },
  "3:4": { w: 3, h: 4 },
  "21:9": { w: 21, h: 9 }
}, Tb = 0.01, Ag = 1e-12;
function Oo(a) {
  if (!a) return null;
  const { width: i, height: c } = a;
  return Number.isFinite(i) && Number.isFinite(c) && i > 0 && c > 0 ? i / c : null;
}
function zu(a) {
  const i = Oo(a);
  if (i === null) return Ao;
  const c = (o) => Math.abs(Math.log(i / Np[o]));
  return $i.reduce((o, d) => c(d) < c(o) ? d : o, Ao);
}
function Rb(a) {
  return Co[a];
}
function jp(a) {
  return Np[a];
}
function Ep(a, i) {
  return i === 0 ? a : Ep(i, a % i);
}
function Qo({ w: a, h: i }) {
  const c = Ep(a, i) || 1;
  return { w: a / c, h: i / c };
}
function Tp(a) {
  return $i.find((i) => Co[i].w * a.h === Co[i].h * a.w) ?? null;
}
function qi(a, i) {
  return Number.isInteger(a) && Number.isInteger(i) && a >= 1 && i >= 1 ? a > go || i > go ? `Ratio terms go up to ${go}.` : Math.max(a, i) / Math.min(a, i) > Mg ? `Ratio can be at most ${Mg}:1 either way.` : null : "Ratio needs whole numbers of at least 1.";
}
function Rp(a, i) {
  const c = Tp(a);
  if (c) return Hi[c][i];
  const o = i === "draft" ? Eb : Sp, d = Math.log(a.w / a.h);
  let h = { width: hu, height: hu, err: Number.POSITIVE_INFINITY };
  for (let g = hu; g <= Rg; g += Tg)
    for (let v = hu; v <= Rg; v += Tg) {
      if (g * v > o) continue;
      const p = Math.abs(Math.log(g / v) - d), y = Math.abs(p - h.err) < Ag && g * v > h.width * h.height;
      (p < h.err - Ag || y) && (h = { width: g, height: v, err: p });
    }
  return { width: h.width, height: h.height };
}
function Zo(a, i, c, o = _p) {
  if (a === "custom") return { aspect: a, tier: i, auto: !1, ...Rp(Qo(o), i) };
  const d = a === "auto", h = d ? zu(c) : a;
  return { aspect: h, tier: i, auto: d, ...Hi[h][i] };
}
function Mb(a, i) {
  const c = Oo(i), o = Oo(a);
  if (c === null || o === null) return { axis: null, percent: 0 };
  const d = c > o ? 1 - o / c : 1 - c / o;
  return d < Tb ? { axis: null, percent: 0 } : { axis: c > o ? "sides" : "top-bottom", percent: Math.round(d * 100) };
}
const Do = 256, Ci = 2560, zo = 1440, Ab = ["1080p", "1440p"], Cb = { "1080p": 1080 }, Ob = 2e-3;
function wo(a) {
  return Math.floor(a / 2 + 0.5) * 2;
}
function Mp(a) {
  return Math.floor(a / 2) * 2;
}
function Ko(a, i) {
  const c = Math.max(a, 1 / a), o = wo(i * c) > Ci ? Mp(Ci / c) : i, d = Math.min(Ci, wo(o * c));
  return a >= 1 ? { width: d, height: o } : { width: o, height: d };
}
function Db(a) {
  return Math.min(a.width, a.height) > Cb["1080p"] ? "1440p" : "1080p";
}
function Nu(a, i) {
  if (!Number.isInteger(a) || !Number.isInteger(i)) return "Width and height must be whole numbers.";
  if (a % 2 !== 0) return "Width must be an even number.";
  if (i % 2 !== 0) return "Height must be an even number.";
  const [c, o] = a <= i ? ["Width", a] : ["Height", i];
  return o > zo ? `Largest delivered size is ${zo} on the short side (${c}).` : Math.min(a, i) < Do ? `Smallest delivered side is ${Do}.` : Math.max(a, i) > Ci ? `Largest delivered side is ${Ci}.` : null;
}
function zb(a) {
  return a.upscale ? a.deliveredExact ? "exact" : a.upscaleTarget : "native";
}
function wb(a, i) {
  return a.aspect === "custom" ? a.customRatio.w / a.customRatio.h : i.aspect && i.aspect !== "custom" ? jp(i.aspect) : null;
}
function Ub(a, i) {
  const c = a.width / a.height, o = i.width / i.height, d = c > o ? 1 - o / c : 1 - c / o;
  return d >= Ob ? { axis: c > o ? "sides" : "top-bottom", fraction: d } : null;
}
function Lb(a, i) {
  return Math.min(i.width, i.height) > Math.min(a.width, a.height);
}
function Ap(a) {
  return `${(Math.round(a * 1e3) / 10).toFixed(1)}%`;
}
function po(a, i) {
  return i === "trim" ? a.axis : a.axis === "sides" ? "top-bottom" : "sides";
}
const Fo = [
  { id: "shorts", label: "Shorts / Reels / TikTok", aspect: "9:16", size: { width: 1080, height: 1920 } },
  { id: "youtube", label: "YouTube 1080p", aspect: "16:9", size: { width: 1920, height: 1080 } }
];
function Bb(a) {
  return { aspect: a.aspect, tier: "standard", upscale: !0, upscaleTarget: "1080p", deliveredExact: !1 };
}
function Hb(a) {
  return a.tier === "standard" && a.upscale && !a.deliveredExact && a.upscaleTarget === "1080p" ? Fo.find((c) => c.aspect === a.aspect)?.id ?? null : null;
}
function Cp(a, i) {
  const c = Math.min(i, zo);
  return Ko(a, Math.max(Do, Mp(c)));
}
function qb(a, i, c, o) {
  const d = i === "auto" ? zu(o) : i === "custom" ? kb(c) : i, h = d === null ? null : Rb(d), g = { aspect: i };
  if (i === "custom" && a.aspect !== "custom" && h && (g.customRatio = h), a.deliveredExact && h) {
    const v = Cp(h.w / h.h, Math.min(a.exactWidth, a.exactHeight));
    g.exactWidth = v.width, g.exactHeight = v.height;
  }
  return g;
}
function kb(a) {
  return a.aspect === "custom" ? null : a.aspect;
}
function Cg(a, i) {
  const c = { aspect: "custom", customRatio: i };
  if (a.deliveredExact && qi(i.w, i.h) === null) {
    const o = Cp(i.w / i.h, Math.min(a.exactWidth, a.exactHeight));
    c.exactWidth = o.width, c.exactHeight = o.height;
  }
  return c;
}
function Og(a, i) {
  const c = Qo({ w: a, h: i }), o = Tp(c), d = { upscale: !0, deliveredExact: !0, exactWidth: a, exactHeight: i };
  return o ? d.aspect = o : qi(c.w, c.h) === null && Object.assign(d, { aspect: "custom", customRatio: c }), d;
}
function Gb(a, i) {
  return a === "native" ? { upscale: !1, deliveredExact: !1 } : a === "exact" ? { upscale: !0, deliveredExact: !0, exactWidth: i.width, exactHeight: i.height } : { upscale: !0, deliveredExact: !1, upscaleTarget: a };
}
const wn = 5, Yb = 121, ml = 24, Dg = [5, 10, 20, 30, 60], kl = 5, Ra = 300, zg = { low: 1.7, high: 2.5 }, gu = { low: 0.15, high: 0.65 }, Xb = { low: 1.17, high: 1.68 }, wg = { low: 0.14, high: 0.2 }, $b = { low: 3.6, high: 4.3 }, Vb = { low: 0.01, high: 0.03 }, Qb = 1.5, Zb = 1.1, Ug = { low: 0.25, high: 0.5 }, Kb = "2160p";
function Jo(a) {
  const i = Number.isFinite(a) ? a : kl;
  return Math.min(Ra, Math.max(kl, i));
}
const Lg = 60;
function ki(a) {
  const i = Math.max(0, Math.round(a));
  return `${Math.floor(i / Lg)}:${String(i % Lg).padStart(2, "0")}`;
}
function Fb(a, i) {
  return `${ki(a)}–${ki(i)}`;
}
function Jb(a) {
  const i = Math.max(1, Math.round(a * ml));
  return 8 * Math.ceil((i - 1) / 8) + 1;
}
function Op(a) {
  let i = 0;
  return a.map((c, o) => {
    const d = {
      index: o,
      startS: i,
      endS: i + c,
      seconds: c,
      frames: Jb(c),
      label: Fb(i, i + c),
      startLabel: ki(i),
      ariaLabel: `${Math.round(i)} to ${Math.round(i + c)} seconds`
    };
    return i += c, d;
  });
}
function hl(a) {
  return Op([...a].sort((i, c) => i.index - c.index).map((i) => i.duration_seconds));
}
function Dp(a) {
  return a.reduce((i, c) => i + c.frames, 0) / Yb;
}
function zp(a, i, c = 0) {
  const o = a >= i && c > 0 ? c : a * wn;
  return ki(o);
}
function Io(a, i) {
  return ki(a.slice(0, Math.max(0, i)).reduce((c, o) => c + o, 0));
}
function wu(a) {
  return Number.isInteger(a) ? `${a} s` : `${a.toFixed(1)} s`;
}
const wp = 4;
function Ib(a, i = wp) {
  if (a.length <= i) return { visible: [...a], hidden: 0 };
  const c = a[0], o = a[a.length - 1];
  return { visible: c && o ? [c, o] : [], hidden: a.length - 2 };
}
function Wb(a, i) {
  const c = a.trim(), o = Number(c);
  if (c === "" || !Number.isFinite(o))
    return { value: i, note: `Enter whole seconds, ${kl}–${Ra}.` };
  const d = Math.round(o);
  return d < kl ? { value: kl, note: `Shortest length is ${kl} s.` } : d > Ra ? { value: Ra, note: `Longest length is ${Ra} s.` } : { value: d, note: null };
}
function Vi(a) {
  const i = Math.round(Jo(a)), c = Math.floor(i / wn), o = i - c * wn, d = [...Array.from({ length: c }, () => wn), ...o > 0 ? [o] : []], h = Op(d);
  return {
    segmentCount: h.length,
    totalFrames: i * ml,
    actualSeconds: i,
    ranges: h,
    weightedSegments: Dp(h)
  };
}
function Uu(a) {
  return !a || !(a.width > 0) || !(a.height > 0) ? 1 : a.width * a.height / Sp;
}
function Up(a) {
  return {
    low: gu.low + (zg.low - gu.low) * a,
    high: gu.high + (zg.high - gu.high) * a
  };
}
function Pb(a, i) {
  if (!a || !i) return 1;
  const c = Math.min(a.width, a.height);
  return c > 0 ? Math.min(i.width, i.height) / c : 1;
}
function Uo(a, i) {
  const c = a.outputFps ?? 2 * ml, o = a.rife ? Math.max(0, c / ml - 1) : 0, d = a.delivered ? Uu(a.delivered) : i, h = !!a.delivered && Pb(a.frame, a.delivered) < Qb, g = a.upscaleTarget === Kb ? Zb : 1, v = h ? Vb : $b, p = a.upscale ? h ? 1 : d * g : 0;
  return {
    low: wg.low * o * d + v.low * p,
    high: wg.high * o * d + v.high * p
  };
}
function Lp(a, i, c) {
  const o = c === "extend" ? Math.max(0, i - 1) : 0;
  return { low: a.low * Ug.low * o, high: a.high * Ug.high * o };
}
function Bg(a, i) {
  return { low: a.low + i.low, high: a.high + i.high };
}
function Oi(a, i, c = { low: 0, high: 0 }) {
  const o = i > 0 ? c : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(a.low * i + o.low + 1e-9)),
    high: Math.max(0, Math.ceil(a.high * i + o.high - 1e-9))
  };
}
function Bp(a, i) {
  const c = Math.max(0, a), o = c > 0 ? Math.max(0, i.weightedSegments ?? c) : 0, d = Uu(i.frame), h = Up(d), g = Uo(i, d), v = Bg(Xb, Lp(h, c, i.joinMode));
  return {
    segments: Oi(h, o, v),
    finishing: Oi(g, o),
    total: Oi(Bg(h, g), o, v)
  };
}
function ex(a, i) {
  const c = Math.max(0, a);
  return Oi(Lp(Up(Uu(i)), c, "extend"), 1);
}
function Hp(a, i, c = {}) {
  const o = Math.max(0, a), d = o > 0 ? Math.max(0, c.weightedSegments ?? o) : 0, h = Uu(c.frame), g = { ...c, rife: c.rife ?? !1, upscale: c.upscale ?? !1 }, v = Uo({ ...g, [i]: !0 }, h), p = Uo({ ...g, [i]: !1 }, h);
  return Oi({ low: v.low - p.low, high: v.high - p.high }, d);
}
const tx = ["extend", "handoff"], Lo = "extend", Wo = "handoff", nx = ["temporal", "width"], Bo = "temporal", qp = "width", lx = ["native", "sol_refine", "sage_refine", "sage"], kp = "native", ax = !0, ix = ["standard", "dfr"], Gp = "standard", Yp = {
  x1t: { joinMode: Lo, extendContextTiling: Bo },
  x1: { joinMode: Lo, extendContextTiling: qp },
  handoff: { joinMode: Wo, extendContextTiling: Bo }
};
function sx(a) {
  return a.joinMode === "handoff" ? "handoff" : a.extendContextTiling === Yp.x1.extendContextTiling ? "x1" : "x1t";
}
const ux = {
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
}, Ai = ["x1t", "x1", "handoff"];
function cx(a) {
  const { joinMode: i, extendContextTiling: c } = Yp[a];
  return { joinMode: i, extendContextTiling: c };
}
const Xp = 9, $p = 97, Ho = 8, Vp = 73;
function Qp(a, i = Vp) {
  if (typeof a != "number" || !Number.isFinite(a)) return i;
  const c = Math.min($p, Math.max(Xp, a));
  return Math.round((c - 1) / Ho) * Ho + 1;
}
function Zp(a, i) {
  if (a === "handoff") return "starting from the last frame of the previous range";
  const c = i / ml;
  return `continuing from the last ~${c >= 1 ? String(Math.round(c)) : c.toFixed(1)} s of the previous range`;
}
function Kp(a) {
  return a.joinMode === "extend" ? "cut" : a.seamMode;
}
const rx = 24, Fp = { "1080p": 1080, "1440p": 1440, "2160p": 2160 }, ox = 0.1, fx = Hi["16:9"].standard;
function dx(a, i) {
  const c = Fp[i], o = a.width >= a.height, [d, h] = o ? [a.height, a.width] : [a.width, a.height];
  if (d >= c) return { width: a.width, height: a.height };
  const g = wo(c * h / d);
  return o ? { width: g, height: c } : { width: c, height: g };
}
const mx = { w: 1, h: 1 };
function hx(a, i) {
  if (!a.upscale) return { width: i.width, height: i.height };
  if (a.deliveredExact && a.exactWidth !== void 0 && a.exactHeight !== void 0)
    return { width: a.exactWidth, height: a.exactHeight };
  const c = wb({ aspect: a.aspect ?? "auto", customRatio: a.customRatio ?? mx }, i);
  return c === null ? dx(i, a.upscaleTarget) : Ko(c, Fp[a.upscaleTarget]);
}
function Jp(a, i = fx) {
  const { width: c, height: o } = hx(a, i), d = a.rife ? a.outputFps : rx, h = { width: i.width, height: i.height };
  return {
    width: c,
    height: o,
    fps: d,
    label: `${c}x${o} @ ${d} fps`,
    render: h,
    upscaled: Lb(h, { width: c, height: o }),
    fit: Ub(h, { width: c, height: o })
  };
}
function gx(a, i) {
  if (i <= 0) return 0;
  const c = a.width * a.height * a.fps * ox * i;
  return Math.round(c / 8 / 1e6 * 10) / 10;
}
const Gi = "ltx25-i2v-official", nn = {
  keyframeStrength: 1,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1
}, Qe = {
  imageArtifactId: null,
  prompt: "",
  negativePrompt: "",
  durationSeconds: 10,
  aspect: "auto",
  customRatio: _p,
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
  joinMode: Lo,
  extendContextFrames: Vp,
  extendContextTiling: Bo,
  attentionBackend: kp,
  generateAudio: !1,
  classicLook: !1,
  refineMode: Gp,
  colorLock: !1,
  presetId: Gi,
  knobs: nn
}, Lu = 2 ** 31 - 1, px = ["keep", "new"];
function Ip(a) {
  return typeof a == "number" && Number.isInteger(a) && a >= 0 && a <= Lu;
}
function Wp(a = Math.random) {
  const i = a(), c = Number.isFinite(i) ? Math.min(Math.max(i, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(c * (Lu + 1));
}
function vx(a) {
  const i = a.trim();
  if (!/^\d+$/.test(i)) return null;
  const c = Number(i);
  return Ip(c) ? c : null;
}
function yx(a, i = Math.random) {
  return a.seedMode === "new" ? Wp(i) : Ip(a.seed) ? a.seed : 0;
}
const Hg = ["euler", "euler_ancestral"], bx = ["1080p", "1440p"], xx = ["trim", "pad"], Sx = "2160p", _x = ["cut", "rife_bridge"], Nx = [48, 60], jx = ["auto", ...$i, "custom"];
function Pp(a, i, c, o = !1) {
  return typeof a == "number" && Number.isFinite(a) && a >= i && a <= c && (!o || Number.isInteger(a));
}
function kt(a, i, c) {
  return i.includes(a) ? a : c;
}
function On(a, i, c, o, d = !1) {
  return Pp(a, i, c, d) ? a : o;
}
function Ex(a, i) {
  const c = typeof a == "object" && a !== null ? a : {};
  return typeof c.w == "number" && typeof c.h == "number" && qi(c.w, c.h) === null ? { w: c.w, h: c.h } : i;
}
function Tx(a, i) {
  return a === Sx ? "1440p" : kt(a, bx, i);
}
function ev(a) {
  return Array.isArray(a) ? a.flatMap((i) => {
    const c = i;
    return typeof c == "object" && c !== null && Pp(c.index, 0, Number.MAX_SAFE_INTEGER, !0) && typeof c.action == "string" ? [{ index: c.index, action: c.action }] : [];
  }) : [];
}
function tv(a) {
  const i = Qe.knobs;
  return {
    keyframeStrength: On(a.keyframeStrength, 0, 1, i.keyframeStrength),
    referenceStrength: On(a.referenceStrength, 0, 1, i.referenceStrength),
    stillSpanFrames: On(a.stillSpanFrames, 0, 16, i.stillSpanFrames, !0),
    sampler: kt(a.sampler, Hg, i.sampler),
    stage2Sampler: kt(a.stage2Sampler, Hg, i.stage2Sampler),
    eta: On(a.eta, 0, 2, i.eta),
    sNoise: On(a.sNoise, 0, 2, i.sNoise),
    keepResidentBlocks: On(a.keepResidentBlocks, -1, 48, i.keepResidentBlocks, !0),
    keepResidentBlocksStage2: On(a.keepResidentBlocksStage2, -1, 48, i.keepResidentBlocksStage2, !0)
  };
}
function nv(a) {
  const i = Qe, c = (g, v) => typeof g == "string" ? g : v, o = (g, v) => typeof g == "boolean" ? g : v, d = typeof a.exactWidth == "number" && typeof a.exactHeight == "number" && Nu(a.exactWidth, a.exactHeight) === null, h = typeof a.knobs == "object" && a.knobs !== null ? a.knobs : {};
  return {
    imageArtifactId: typeof a.imageArtifactId == "string" ? a.imageArtifactId : null,
    prompt: c(a.prompt, i.prompt),
    negativePrompt: c(a.negativePrompt, i.negativePrompt),
    durationSeconds: On(a.durationSeconds, kl, Ra, i.durationSeconds),
    aspect: kt(a.aspect, jx, i.aspect),
    customRatio: Ex(a.customRatio, i.customRatio),
    tier: kt(a.tier, jb, i.tier),
    seed: On(a.seed, 0, Lu, i.seed, !0),
    seedMode: kt(a.seedMode, px, i.seedMode),
    overrides: ev(a.overrides),
    rife: o(a.rife, i.rife),
    outputFps: kt(a.outputFps, Nx, i.outputFps),
    upscale: o(a.upscale, i.upscale),
    upscaleTarget: Tx(a.upscaleTarget, i.upscaleTarget),
    deliveredExact: d && o(a.deliveredExact, i.deliveredExact),
    exactWidth: d ? a.exactWidth : i.exactWidth,
    exactHeight: d ? a.exactHeight : i.exactHeight,
    fitMode: kt(a.fitMode, xx, i.fitMode),
    seamMode: kt(a.seamMode, _x, i.seamMode),
    joinMode: kt(a.joinMode, tx, i.joinMode),
    extendContextFrames: Qp(a.extendContextFrames, i.extendContextFrames),
    extendContextTiling: kt(a.extendContextTiling, nx, i.extendContextTiling),
    attentionBackend: kt(a.attentionBackend, lx, i.attentionBackend),
    generateAudio: o(a.generateAudio, i.generateAudio),
    classicLook: o(a.classicLook, i.classicLook),
    refineMode: kt(a.refineMode, ix, i.refineMode),
    colorLock: o(a.colorLock, i.colorLock),
    presetId: c(a.presetId, i.presetId),
    knobs: tv(h)
  };
}
function Hl(a, i, c, o, d = !1) {
  if (typeof a != "number" || !Number.isFinite(a)) return o;
  const h = Math.min(c, Math.max(i, a));
  return d ? Math.round(h) : h;
}
function Rx(a) {
  const i = tv(a);
  return {
    ...i,
    keyframeStrength: Hl(a.keyframeStrength, 0, 1, i.keyframeStrength),
    referenceStrength: Hl(a.referenceStrength, 0, 1, i.referenceStrength),
    stillSpanFrames: Hl(a.stillSpanFrames, 0, 16, i.stillSpanFrames, !0),
    eta: Hl(a.eta, 0, 2, i.eta),
    sNoise: Hl(a.sNoise, 0, 2, i.sNoise),
    keepResidentBlocks: Hl(a.keepResidentBlocks, -1, 48, i.keepResidentBlocks, !0),
    keepResidentBlocksStage2: Hl(a.keepResidentBlocksStage2, -1, 48, i.keepResidentBlocksStage2, !0)
  };
}
function Mx(a, i, c) {
  const o = /* @__PURE__ */ new Map();
  for (const d of a) {
    const h = d.action.trim();
    d.index >= 0 && d.index < i && h && o.set(d.index, h);
  }
  return o.size === 0 ? [] : Array.from({ length: i }, (d, h) => ({
    prompt: o.get(h) ?? "",
    duration_seconds: c !== void 0 && h === i - 1 ? Math.min(wn, Math.max(1, c - wn * (i - 1))) : wn
  }));
}
const Ax = "rtx50-ltx25-nvfp4";
function Po(a) {
  return typeof a == "string" && a.includes("ltx25");
}
function Cx(a, i) {
  return a.upscale ? { output_width: i.width, output_height: i.height, fit_mode: a.fitMode } : {};
}
function Ox(a, i) {
  const c = Rx(a.knobs);
  return {
    keyframe_strength: c.keyframeStrength,
    reference_strength: c.referenceStrength,
    still_span_frames: c.stillSpanFrames,
    sampler: c.sampler,
    stage2_sampler: c.stage2Sampler,
    eta: c.eta,
    s_noise: c.sNoise,
    keep_resident_blocks: c.keepResidentBlocks,
    keep_resident_blocks_stage2: c.keepResidentBlocksStage2,
    output_fps: i.fps,
    upscale_engine: i.upscaled ? "realesrgan" : "off",
    upscale_target: a.deliveredExact ? Db(i) : a.upscaleTarget,
    ...Cx(a, i),
    seam_mode: Kp(a),
    join_mode: a.joinMode,
    extend_context_frames: Qp(a.extendContextFrames),
    ...a.joinMode === "extend" ? { extend_context_tiling: a.extendContextTiling } : {},
    attention_backend: a.attentionBackend,
    generate_audio: a.generateAudio,
    classic_look: a.classicLook,
    refine_mode: a.refineMode,
    color_lock: a.colorLock
  };
}
function Dx(a) {
  return a.upscaleTarget === "2160p" ? { ...a, upscaleTarget: "1440p" } : a;
}
function zx(a, i) {
  const c = Dx(a), o = Zo(c.aspect, c.tier, i, c.customRatio), { width: d, height: h } = o, g = Jp(c, o), { segmentCount: v, actualSeconds: p } = Vi(c.durationSeconds), y = Mx(ev(c.overrides), v, p), x = {
    prompt: c.prompt,
    duration_seconds: Jo(c.durationSeconds),
    runtime_profile: Ax,
    quality_preset: "high",
    width: d,
    height: h,
    seed: Number.isInteger(c.seed) && c.seed >= 0 ? c.seed : 0,
    advanced: Ox(c, g)
  };
  return y.length > 0 && (x.scenes = y), c.imageArtifactId && (x.input_image_artifact_id = c.imageArtifactId), x;
}
const ef = "ltx25.studio.v1";
function wx(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function Ux(a) {
  return nv(a);
}
function lv() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function Lx(a = lv()) {
  try {
    const i = a?.getItem(ef);
    if (!i) return Qe;
    const c = JSON.parse(i);
    return wx(c) ? Ux(c) : Qe;
  } catch {
    return Qe;
  }
}
function Bx(a, i = lv()) {
  try {
    i?.setItem(ef, JSON.stringify(a));
  } catch {
    return;
  }
}
const Hx = {
  presetId: Gi,
  negativePrompt: Qe.negativePrompt,
  seamMode: Qe.seamMode,
  colorLock: Qe.colorLock,
  extendContextFrames: Qe.extendContextFrames,
  joinMode: Qe.joinMode,
  extendContextTiling: Qe.extendContextTiling,
  attentionBackend: Qe.attentionBackend,
  refineMode: Qe.refineMode,
  classicLook: Qe.classicLook,
  knobs: nn
};
function qx(a) {
  const i = Object.keys(nn);
  return a.presetId === Gi && a.seamMode === Qe.seamMode && a.colorLock === Qe.colorLock && a.extendContextFrames === Qe.extendContextFrames && a.extendContextTiling === Qe.extendContextTiling && a.joinMode === Qe.joinMode && a.attentionBackend === Qe.attentionBackend && a.refineMode === Qe.refineMode && a.classicLook === Qe.classicLook && i.every((c) => a.knobs[c] === nn[c]);
}
const kx = ["standard", "draft"];
function Gx(a) {
  const i = Qo({ w: a.width, h: a.height });
  for (const c of kx) {
    const o = Rp(i, c);
    if (o.width === a.width && o.height === a.height) return { aspect: "custom", tier: c, customRatio: i };
  }
  return null;
}
function Yx(a) {
  for (const h of $i)
    for (const g of ["standard", "draft"]) {
      const v = Hi[h][g];
      if (v.width === a.width && v.height === a.height) return { aspect: h, tier: g };
    }
  const i = Gx(a);
  if (i) return i;
  const c = zu(a), o = a.width * a.height, d = (h) => {
    const g = Hi[c][h];
    return Math.abs(g.width * g.height - o);
  };
  return { aspect: c, tier: d("draft") < d("standard") ? "draft" : "standard" };
}
function Xx(a) {
  return (a.scenes ?? []).flatMap((i, c) => {
    const o = typeof i?.prompt == "string" ? i.prompt.trim() : "";
    return o ? [{ index: c, action: o }] : [];
  });
}
function $x(a, i) {
  const { width: c, height: o } = a;
  return typeof c != "number" || typeof o != "number" || !(c > 0) || !(o > 0) ? { aspect: i.aspect, tier: i.tier } : Yx({ width: c, height: o });
}
function Vx(a, i) {
  if (a.aspect === "custom") {
    const { w: c, h: o } = a.customRatio ?? i.customRatio;
    return c / o;
  }
  return jp(a.aspect === "auto" ? Ao : a.aspect);
}
function Qx(a, i, c) {
  const o = a.fit_mode === "pad" || a.fit_mode === "trim" ? a.fit_mode : c.fitMode, d = a.output_width, h = a.output_height;
  if (typeof d != "number" || typeof h != "number" || Nu(d, h) !== null)
    return { upscale: a.upscale_engine === "realesrgan", deliveredExact: !1, fitMode: o };
  const g = Vx(i, c), v = Ab.find((p) => {
    const y = Ko(g, p === "1440p" ? 1440 : 1080);
    return y.width === d && y.height === h;
  });
  return v ? { upscale: !0, upscaleTarget: v, deliveredExact: !1, fitMode: o } : { upscale: !0, deliveredExact: !0, exactWidth: d, exactHeight: h, fitMode: o };
}
function Zx(a, i) {
  const c = a.advanced ?? {}, o = typeof c.output_fps == "number" ? c.output_fps : ml, d = o > ml, h = $x(a, i);
  return nv({
    ...i,
    imageArtifactId: a.input_image_artifact_id ?? null,
    prompt: a.prompt,
    durationSeconds: Jo(a.duration_seconds),
    ...h,
    seed: a.seed ?? i.seed,
    seedMode: "keep",
    overrides: Xx(a),
    rife: d,
    outputFps: d ? o : i.outputFps,
    upscaleTarget: c.upscale_target ?? i.upscaleTarget,
    ...Qx(c, h, i),
    seamMode: c.seam_mode ?? i.seamMode,
    joinMode: c.join_mode ?? Wo,
    extendContextFrames: c.extend_context_frames ?? i.extendContextFrames,
    extendContextTiling: c.extend_context_tiling ?? (c.join_mode === "extend" ? qp : i.extendContextTiling),
    attentionBackend: c.attention_backend ?? kp,
    generateAudio: c.generate_audio ?? !1,
    classicLook: c.classic_look ?? ax,
    refineMode: c.refine_mode ?? Gp,
    colorLock: c.color_lock ?? i.colorLock,
    knobs: {
      keyframeStrength: c.keyframe_strength,
      referenceStrength: c.reference_strength,
      stillSpanFrames: c.still_span_frames,
      sampler: c.sampler,
      stage2Sampler: c.stage2_sampler,
      eta: c.eta,
      sNoise: c.s_noise,
      keepResidentBlocks: c.keep_resident_blocks,
      keepResidentBlocksStage2: c.keep_resident_blocks_stage2
    }
  });
}
var av = "_18tn8m30", Kx = "_18tn8m31", Fx = "_18tn8m32", Jx = "_18tn8m33", Ix = "_18tn8m34", Wx = "_18tn8m35", Px = "_18tn8m36", eS = "_18tn8m37", tS = "_18tn8m38", Ca = "_18tn8m39", ht = "_18tn8m3a", Mt = "_18tn8m3b", ut = "_18tn8m3c", on = "_18tn8m3d", nS = "_18tn8m3e", iv = "_18tn8m3f", lS = "_18tn8m3g _18tn8m3f", sv = "_18tn8m3h _18tn8m3f", Be = { ghost: "_18tn8m3j _18tn8m3i", quiet: "_18tn8m3k _18tn8m3i", accent: "_18tn8m3l _18tn8m3i", icon: "_18tn8m3m _18tn8m3i", write: "_18tn8m3n _18tn8m3i", danger: "_18tn8m3o _18tn8m3i" }, aS = "_18tn8m3p", iS = "_18tn8m3q", Yi = "_18tn8m3r", gl = { idle: "_18tn8m3t _18tn8m3s", running: "_18tn8m3u _18tn8m3s", ok: "_18tn8m3v _18tn8m3s", warn: "_18tn8m3w _18tn8m3s", failed: "_18tn8m3x _18tn8m3s" }, sS = "_18tn8m3y", uS = { warn: "_18tn8m3z", error: "_18tn8m310", info: "_18tn8m311" }, uv = "_18tn8m312", Oa = "_18tn8m313", cS = "mdhfsr0", rS = "mdhfsr1", oS = "mdhfsr2", fS = "mdhfsr3", qg = "mdhfsr7", dS = "mdhfsr8", mS = "mdhfsr9", hS = "mdhfsra", gS = "mdhfsrb", pS = "mdhfsrc", vS = "mdhfsrd", yS = "mdhfsre", bS = "mdhfsrf", xS = "mdhfsrg";
function fl({
  label: a,
  hint: i,
  value: c,
  min: o,
  max: d,
  step: h,
  profileValue: g,
  format: v = (y) => String(y),
  onChange: p
}) {
  const y = j.useId(), x = j.useId(), T = c !== g, N = `${(c - o) / (d - o) * 100}%`;
  return /* @__PURE__ */ r.jsxs("div", { className: mS, children: [
    /* @__PURE__ */ r.jsxs("div", { className: hS, children: [
      /* @__PURE__ */ r.jsx("label", { className: ht, htmlFor: y, children: a }),
      /* @__PURE__ */ r.jsx("output", { htmlFor: y, className: `${ut} ${T ? pS : gS}`, children: v(c) })
    ] }),
    /* @__PURE__ */ r.jsx(
      "input",
      {
        id: y,
        className: bS,
        style: { "--fill": N },
        type: "range",
        min: o,
        max: d,
        step: h,
        value: c,
        "aria-valuetext": v(c),
        "aria-describedby": x,
        onChange: (w) => p(Number(w.target.value))
      }
    ),
    /* @__PURE__ */ r.jsx("span", { className: yS, id: x, children: i }),
    /* @__PURE__ */ r.jsxs("span", { className: `${ut} ${vS}`, children: [
      "recommended ",
      v(g)
    ] })
  ] });
}
var SS = "_1qvk5k60", _S = "_1qvk5k61", NS = "_1qvk5k62", jS = "_1qvk5k63", ES = "_1qvk5k64", TS = "_1qvk5k65", RS = "_1qvk5k66", MS = "_1qvk5k67", AS = "_1qvk5k68", CS = "_1qvk5k69", OS = { ready: "_1qvk5k6a", pending: "_1qvk5k6b", running: "_1qvk5k6c", done: "_1qvk5k6d" }, DS = "_1qvk5k6e", zS = { ready: "_1qvk5k6f", pending: "_1qvk5k6g", running: "_1qvk5k6h", done: "_1qvk5k6i" };
function Ce({ name: a }) {
  return /* @__PURE__ */ r.jsx("span", { className: `material-symbols-outlined ${Kx}`, "aria-hidden": "true", children: a });
}
function Qi({ index: a, title: i, aside: c, children: o }) {
  const d = j.useId();
  return /* @__PURE__ */ r.jsxs("section", { className: Wx, "aria-labelledby": d, children: [
    /* @__PURE__ */ r.jsxs("header", { className: Px, children: [
      /* @__PURE__ */ r.jsxs("h2", { className: eS, id: d, children: [
        /* @__PURE__ */ r.jsx("span", { className: tS, "aria-hidden": "true", children: a }),
        i
      ] }),
      c
    ] }),
    o
  ] });
}
function Gt({
  label: a,
  options: i,
  value: c,
  onChange: o,
  disabled: d = !1
}) {
  const h = (v, p, y) => {
    const x = (v + p + i.length) % i.length, T = i[x];
    T !== void 0 && (o(T.value), y?.children[x]?.focus());
  }, g = Math.max(
    0,
    i.findIndex((v) => v.value === c)
  );
  return /* @__PURE__ */ r.jsx("div", { className: aS, role: "radiogroup", "aria-label": a, "aria-disabled": d, children: i.map((v, p) => /* @__PURE__ */ r.jsx(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": v.value === c,
      tabIndex: p === g ? 0 : -1,
      className: iS,
      disabled: d,
      onClick: () => o(v.value),
      onKeyDown: (y) => {
        y.key === "ArrowRight" || y.key === "ArrowDown" ? (y.preventDefault(), h(p, 1, y.currentTarget.parentElement)) : (y.key === "ArrowLeft" || y.key === "ArrowUp") && (y.preventDefault(), h(p, -1, y.currentTarget.parentElement));
      },
      children: v.label
    },
    String(v.value)
  )) });
}
function ju({ label: a, description: i, checked: c, onChange: o }) {
  const d = j.useId();
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": c,
      "aria-describedby": i ? d : void 0,
      className: SS,
      onClick: () => o(!c),
      children: [
        /* @__PURE__ */ r.jsx("span", { className: _S, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("span", { className: NS }) }),
        /* @__PURE__ */ r.jsxs("span", { className: jS, children: [
          /* @__PURE__ */ r.jsx("span", { className: ES, children: a }),
          i ? /* @__PURE__ */ r.jsx("span", { className: TS, id: d, children: i }) : null
        ] })
      ]
    }
  );
}
const wS = { warn: "warning", error: "error", info: "info" };
function Gl({ tone: a, icon: i, children: c }) {
  return /* @__PURE__ */ r.jsxs("div", { className: `${sS} ${uS[a]}`, role: a === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ r.jsx(Ce, { name: i ?? wS[a] }),
    /* @__PURE__ */ r.jsx("div", { children: c })
  ] });
}
function cv({ ranges: a, states: i }) {
  const c = a.length <= wp;
  return /* @__PURE__ */ r.jsx("ol", { className: RS, "aria-hidden": c ? void 0 : !0, "aria-label": "Timeline", children: a.map((o, d) => {
    const h = i?.[d] ?? "ready";
    return /* @__PURE__ */ r.jsxs("li", { className: `${MS} ${c ? AS : ""}`, style: { flexGrow: o.seconds }, "data-state": h, children: [
      /* @__PURE__ */ r.jsx("span", { className: `${CS} ${OS[h]}` }),
      c ? /* @__PURE__ */ r.jsx("span", { className: `${DS} ${zS[h]}`, "aria-label": o.ariaLabel, children: o.label }) : null
    ] }, o.index);
  }) });
}
const kg = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" }
], US = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" }
], LS = [
  { value: "native", label: "Native (BF16)" },
  { value: "sol_refine", label: "Sol · refine only" },
  { value: "sage_refine", label: "Sage · refine only" },
  { value: "sage", label: "Sage · full" }
], BS = [
  { value: "standard", label: "Standard" },
  { value: "dfr", label: "High detail" }
], pu = (a) => a.toFixed(2), Gg = (a) => a < 0 ? "all" : String(a);
function HS({ value: a, onChange: i }) {
  const c = j.useId(), o = j.useId(), d = j.useId(), [h, g] = j.useState(!1), v = qx(a), p = a.joinMode === "extend", y = (x, T) => i({ knobs: { ...a.knobs, [x]: T } });
  return /* @__PURE__ */ r.jsxs("section", { className: cS, "aria-labelledby": `${c}-h`, children: [
    /* @__PURE__ */ r.jsx("h2", { className: uv, id: `${c}-h`, children: /* @__PURE__ */ r.jsxs("button", { type: "button", className: rS, "aria-expanded": h, "aria-controls": c, onClick: () => g((x) => !x), children: [
      /* @__PURE__ */ r.jsx("span", { className: oS, children: "Advanced" }),
      /* @__PURE__ */ r.jsxs("span", { className: Yi, title: `Preset ${Gi}`, children: [
        /* @__PURE__ */ r.jsx("span", { className: gl[v ? "ok" : "idle"], "aria-hidden": "true" }),
        v ? "Recommended recipe" : "Custom"
      ] }),
      /* @__PURE__ */ r.jsx(Ce, { name: h ? "expand_less" : "expand_more" })
    ] }) }),
    /* @__PURE__ */ r.jsxs("div", { id: c, className: fS, hidden: !h, children: [
      /* @__PURE__ */ r.jsxs("p", { className: Mt, children: [
        "The recommended recipe (preset ",
        /* @__PURE__ */ r.jsx("span", { className: ut, children: Gi }),
        ") is validated for smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams."
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: on, children: [
        /* @__PURE__ */ r.jsx("label", { className: ht, htmlFor: o, children: "Negative prompt" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: o,
            className: iv,
            value: "",
            disabled: !0,
            placeholder: "Off for this recipe",
            "aria-describedby": d,
            readOnly: !0
          }
        ),
        /* @__PURE__ */ r.jsx("p", { className: Mt, id: d, children: "Not used: the recipe renders at guidance 1.0, where a negative prompt has no effect." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: qg, children: [
        /* @__PURE__ */ r.jsxs("div", { className: on, children: [
          /* @__PURE__ */ r.jsx("span", { className: ht, children: "Range seam" }),
          /* @__PURE__ */ r.jsx(
            Gt,
            {
              label: "Range seam",
              options: US,
              value: Kp(a),
              disabled: p,
              onChange: (x) => i({ seamMode: x })
            }
          ),
          p ? /* @__PURE__ */ r.jsx("p", { className: Mt, children: "Best and Balanced joins always cut: the next range already continues the motion. RIFE bridge applies to Fast joins." }) : null
        ] }),
        /* @__PURE__ */ r.jsx(
          ju,
          {
            label: "Color lock",
            description: "Match each range's color to the first frame.",
            checked: a.colorLock,
            onChange: (x) => i({ colorLock: x })
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: on, children: [
        /* @__PURE__ */ r.jsx("span", { className: ht, children: "Detail pass" }),
        /* @__PURE__ */ r.jsx(Gt, { label: "Detail pass", options: BS, value: a.refineMode, onChange: (x) => i({ refineMode: x }) }),
        /* @__PURE__ */ r.jsx("p", { className: Mt, children: "High detail re-renders each range from generated keyframes. Slower and uses more memory." })
      ] }),
      /* @__PURE__ */ r.jsx(
        ju,
        {
          label: "Classic look",
          description: "The look of older renders: the camera tends to push in to the face. Off follows the prompt more closely.",
          checked: a.classicLook,
          onChange: (x) => i({ classicLook: x })
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: on, children: [
        /* @__PURE__ */ r.jsx("span", { className: ht, children: "Attention" }),
        /* @__PURE__ */ r.jsx(Gt, { label: "Attention", options: LS, value: a.attentionBackend, onChange: (x) => i({ attentionBackend: x }) }),
        /* @__PURE__ */ r.jsx("p", { className: Mt, children: "Refine only = faster, keeps pacing. Sol skips low-impact detail links; Sage uses lower precision. Sage full may rush motion on busy prompts. Falls back to Native if unavailable." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: qg, children: [
        /* @__PURE__ */ r.jsxs("div", { className: on, children: [
          /* @__PURE__ */ r.jsx("span", { className: ht, children: "Stage 1 sampler" }),
          /* @__PURE__ */ r.jsx(Gt, { label: "Stage 1 sampler", options: kg, value: a.knobs.sampler, onChange: (x) => y("sampler", x) })
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: on, children: [
          /* @__PURE__ */ r.jsx("span", { className: ht, children: "Stage 2 sampler" }),
          /* @__PURE__ */ r.jsx(Gt, { label: "Stage 2 sampler", options: kg, value: a.knobs.stage2Sampler, onChange: (x) => y("stage2Sampler", x) })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: dS, children: [
        p ? /* @__PURE__ */ r.jsx(fl, { label: "Context frames", hint: "Frames of the previous range each join continues from. More context = steadier look, slower.", value: a.extendContextFrames, min: Xp, max: $p, step: Ho, profileValue: Qe.extendContextFrames, onChange: (x) => i({ extendContextFrames: x }) }) : null,
        /* @__PURE__ */ r.jsx(fl, { label: "Keyframe strength", hint: "How firmly frame 0 holds the seed image. Lower lets the start drift.", value: a.knobs.keyframeStrength, min: 0, max: 1, step: 0.05, profileValue: nn.keyframeStrength, format: pu, onChange: (x) => y("keyframeStrength", x) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Reference strength", hint: "Extra pull toward the seed image across the video. Higher = steadier look, less motion.", value: a.knobs.referenceStrength, min: 0, max: 1, step: 0.05, profileValue: nn.referenceStrength, format: pu, onChange: (x) => y("referenceStrength", x) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Still span frames", hint: "Leading frames conditioned toward a still. Higher = slower take-off.", value: a.knobs.stillSpanFrames, min: 0, max: 16, step: 1, profileValue: nn.stillSpanFrames, onChange: (x) => y("stillSpanFrames", x) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Eta", hint: "Fresh noise per ancestral step. Higher = livelier motion, more drift.", value: a.knobs.eta, min: 0, max: 2, step: 0.05, profileValue: nn.eta, format: pu, onChange: (x) => y("eta", x) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Noise scale", hint: "Size of that injected noise. Above 1 adds grain and drift.", value: a.knobs.sNoise, min: 0, max: 2, step: 0.05, profileValue: nn.sNoise, format: pu, onChange: (x) => y("sNoise", x) }),
        /* @__PURE__ */ r.jsx(fl, { label: "Resident blocks", hint: "VRAM placement only; the output stays byte-identical.", value: a.knobs.keepResidentBlocks, min: -1, max: 48, step: 1, profileValue: nn.keepResidentBlocks, format: Gg, onChange: (x) => y("keepResidentBlocks", x) }),
        /* @__PURE__ */ r.jsx(fl, { label: "GPU blocks · refine pass", hint: "Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above.", value: a.knobs.keepResidentBlocksStage2, min: -1, max: 48, step: 1, profileValue: nn.keepResidentBlocksStage2, format: Gg, onChange: (x) => y("keepResidentBlocksStage2", x) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: xS, children: [
        /* @__PURE__ */ r.jsx("p", { className: Mt, children: "Reset restores every setting in this panel, and the Best recipe. Seed lives under Length and seed." }),
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.ghost, "aria-disabled": v, onClick: v ? void 0 : () => i(Hx), children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "restart_alt" }),
          "Reset to recommended"
        ] })
      ] })
    ] })
  ] });
}
const Yg = 5, rv = 6e4, qS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function ln(a) {
  const i = Math.max(1, Math.round(a));
  if (i < 60) return `${i} min`;
  const c = Math.round(i / Yg) * Yg, o = Math.floor(c / 60), d = c % 60;
  return d === 0 ? `${o} h` : `${o} h ${d} min`;
}
function Aa(a) {
  return (a.low + a.high) / 2;
}
function qo(a, i) {
  return a.getFullYear() === i.getFullYear() && a.getMonth() === i.getMonth() && a.getDate() === i.getDate();
}
function Bu(a, i) {
  const c = new Date(a), o = new Date(a + Math.max(0, i) * rv), d = `${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}`;
  if (qo(c, o)) return d;
  const h = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1);
  return qo(h, o) ? `tomorrow ${d}` : `${qS[o.getDay()]} ${d}`;
}
function ov(a, i) {
  const c = i && i.high > 0 ? ` incl. ≈ ${ln(Aa(i))} finishing` : "";
  return `≈ ${ln(Aa(a))}${c}`;
}
function fv(a, i, c) {
  return `${ov(a, c)} · done ≈ ${Bu(i, Aa(a))}`;
}
function dv(a, i) {
  const c = a / rv;
  return `~${ln(c)} left · done ≈ ${Bu(i, c)}`;
}
function tf(a) {
  return a.high <= 0 ? "+0 min" : a.low <= 0 ? `+≤${ln(a.high)}` : a.low === a.high ? `+${ln(a.high)}` : a.high < 60 ? `+${a.low}–${a.high} min` : `+${ln(a.low)}–${ln(a.high)}`;
}
const kS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function GS(a, i) {
  const c = Date.parse(a);
  if (!Number.isFinite(c)) return "";
  const o = Bu(c, 0), d = new Date(c);
  return qo(d, new Date(i)) ? o : `${kS[d.getMonth()]} ${d.getDate()} ${o}`;
}
var YS = "var(--ts352b0)", XS = "ts352b1", vo = "ts352b3", mv = "ts352b4", $S = "ts352b5", Xg = "ts352b6", $g = "ts352b7", VS = "ts352b8", QS = "ts352b9", ZS = "ts352ba _18tn8m3h _18tn8m3f", KS = "ts352bb", FS = "ts352bc", JS = "ts352be", IS = "ts352bf", WS = "ts352bg", PS = "ts352bh", e_ = "ts352bi", t_ = "ts352bj", n_ = "ts352bl", l_ = "ts352bm", a_ = "ts352bn", i_ = "ts352bo", s_ = "ts352bp", u_ = "ts352bq", c_ = "ts352br", r_ = "ts352bs", o_ = "ts352bt", f_ = "ts352bu", d_ = "ts352bv", m_ = "ts352bw", hv = "ts352bx", gv = "ts352by", pv = "ts352bz", vv = "ts352b10", h_ = "ts352b11", g_ = "ts352b12", p_ = "ts352b14", v_ = "ts352b16", y_ = "ts352b17";
function b_(a) {
  return a === "sides" ? "the sides" : "the top and bottom";
}
function x_(a, i) {
  return i === "pad" ? "Adds bars, nothing is cut." : `Trims ${Ap(a.fraction)} from ${b_(a.axis)}.`;
}
function S_(a, i) {
  const c = [];
  return a.upscaled && c.push({ label: "upscaled", dot: null }), a.fit && c.push(
    i === "pad" ? { label: "padded", dot: "idle" } : { label: `trims ~${Ap(a.fit.fraction)}`, dot: "warn" }
  ), c;
}
function Eu(a) {
  return `${a.width}×${a.height}`;
}
function __(a) {
  return `Renders at ${Eu(a.render)} · delivered at ${Eu(a)}`;
}
function N_(a) {
  const { render: i } = a;
  return a.upscaled ? null : a.width === i.width && a.height === i.height ? "Renders at this size, no upscale." : "Scaled down from the render, no upscale.";
}
function j_(a, i) {
  const c = (o, d) => ({
    value: o,
    label: `${d} · ${Eu(Zo(a.aspect, o, i, a.customRatio))}`
  });
  return [c("standard", "Standard"), c("draft", "Draft")];
}
function E_(a) {
  return [
    { value: "auto", label: a ? `Match source · ${zu(a)}` : "Match source" },
    ...$i.map((c) => ({ value: c, label: c })),
    { value: "custom", label: "Custom" }
  ];
}
function vu({ label: a, value: i, validate: c, onCommit: o, onError: d }) {
  const h = j.useId(), g = j.useId(), [v, p] = j.useState(String(i)), [y, x] = j.useState(null);
  j.useEffect(() => {
    p(String(i)), x(null);
  }, [i]), j.useEffect(() => d(y), [y, d]), j.useEffect(() => () => d(null), [d]);
  const T = () => {
    p(String(i)), x(null);
  }, N = () => {
    const H = v.trim(), O = /^\d+$/.test(H) ? Number(H) : Number.NaN, $ = Number.isNaN(O) ? `${a} needs a whole number.` : c(O);
    x($), $ === null && O !== i && o(O);
  }, w = v !== String(i) || y !== null;
  return /* @__PURE__ */ r.jsxs("div", { className: VS, children: [
    /* @__PURE__ */ r.jsx("label", { className: ht, htmlFor: h, children: a }),
    /* @__PURE__ */ r.jsxs("div", { className: QS, children: [
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: h,
          className: ZS,
          type: "text",
          inputMode: "numeric",
          pattern: "[0-9]*",
          enterKeyHint: "done",
          autoComplete: "off",
          value: v,
          "aria-invalid": y !== null,
          "aria-describedby": y ? g : void 0,
          onChange: (H) => p(H.target.value),
          onFocus: (H) => H.currentTarget.select(),
          onBlur: N,
          onKeyDown: (H) => {
            H.key === "Enter" ? H.currentTarget.blur() : H.key === "Escape" && T();
          }
        }
      ),
      w ? /* @__PURE__ */ r.jsx("button", { type: "button", className: `${Be.quiet} ${KS}`, onMouseDown: (H) => H.preventDefault(), onClick: T, children: "Revert" }) : null
    ] }),
    y ? /* @__PURE__ */ r.jsx("p", { className: FS, id: g, children: y }) : null
  ] });
}
function T_(a) {
  return Au.includes(a.type) ? a.size === 0 ? "The selected file is empty." : a.size > zi ? `Image exceeds the ${zi / (1024 * 1024)} MB upload limit.` : null : "Use a PNG, JPEG or WEBP image.";
}
function R_(a) {
  const i = a.composedPath()[0];
  return i instanceof HTMLElement ? i.isContentEditable || i.tagName === "INPUT" || i.tagName === "TEXTAREA" : !1;
}
function M_(a, i) {
  const c = a.axis === "sides" ? "the sides" : "the top and bottom", o = i.aspect === "custom" ? "the custom shape" : i.aspect;
  return i.auto ? `Trims ${a.percent}% from ${c}. The viewfinder shows exactly what is kept.` : `Crops ${a.percent}% from ${c} to fill ${o}. Choose Match source to keep more of the image.`;
}
function A_(a, i, c) {
  return a ? "Uploading…" : i ? "Drop to use as the first frame" : c ? "Image attached · click to replace" : "Add a source image";
}
const C_ = 5, yv = 100;
function O_(a, i) {
  return { aspectRatio: `${a} / ${i}`, width: `min(100%, calc(${YS} * ${a / i}))` };
}
function Vg(a, i) {
  const c = `${i / 2 * yv}%`;
  return a === "sides" ? { top: 0, bottom: 0, left: c, right: c } : { left: 0, right: 0, top: c, bottom: c };
}
function bv({ axis: a, fraction: i, className: c, extra: o }) {
  const d = `${i / 2 * yv}%`, h = a === "sides";
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx("span", { className: `${c} ${o[0]}`, style: h ? { width: d } : { height: d } }),
    /* @__PURE__ */ r.jsx("span", { className: `${c} ${o[1]}`, style: h ? { width: d } : { height: d } })
  ] });
}
function Qg({ axis: a, fraction: i }) {
  const o = a === "sides" ? [pv, vv] : [hv, gv];
  return /* @__PURE__ */ r.jsx(bv, { axis: a, fraction: i, className: m_, extra: o });
}
function D_({ axis: a, fraction: i }) {
  const c = a === "sides" ? [pv, vv] : [hv, gv];
  return /* @__PURE__ */ r.jsx(bv, { axis: a, fraction: i, className: v_, extra: c });
}
function Zg(a, i, c) {
  const o = i.width / i.height, d = a.width / a.height;
  return c === "sides" ? 1 - d / o : 1 - o / d;
}
function z_({ frame: a, spec: i, fitMode: c, imageUrl: o, crop: d, source: h }) {
  const [g, v] = j.useState(null), p = o !== null && o !== g ? o : null, y = p !== null && h !== null && d?.axis ? { axis: d.axis, source: h } : null, x = i.fit !== null && c === "pad", T = y ? y.source : x ? i : a, N = `Viewfinder ${a.width}×${a.height}${i.fit ? x ? ", bars added" : ", trimmed edges shaded" : ""}`, w = i.fit, H = w ? x ? /* @__PURE__ */ r.jsx(D_, { axis: po(w, "pad"), fraction: w.fraction }) : /* @__PURE__ */ r.jsx(Qg, { axis: po(w, "trim"), fraction: w.fraction }) : null;
  return /* @__PURE__ */ r.jsxs("div", { className: a_, children: [
    /* @__PURE__ */ r.jsxs(
      "div",
      {
        className: `${i_} ${p ? "" : s_} ${x && !y ? u_ : ""}`,
        style: O_(T.width, T.height),
        role: "img",
        "aria-label": N,
        children: [
          /* @__PURE__ */ r.jsx(
            "div",
            {
              className: `${c_} ${x && !y ? r_ : ""}`,
              style: x && !y && w ? Vg(po(w, "pad"), w.fraction) : void 0,
              children: p ? /* @__PURE__ */ r.jsx("img", { className: y ? y_ : o_, src: p, alt: "", onError: () => v(p) }) : /* @__PURE__ */ r.jsxs("span", { className: f_, children: [
                /* @__PURE__ */ r.jsx("strong", { children: "Add a source image in 01" }),
                /* @__PURE__ */ r.jsx("span", { className: d_, children: "the frame shows here" })
              ] })
            }
          ),
          y ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
            /* @__PURE__ */ r.jsx(Qg, { axis: y.axis, fraction: Zg(a, y.source, y.axis) }),
            /* @__PURE__ */ r.jsx("div", { className: p_, style: Vg(y.axis, Zg(a, y.source, y.axis)), children: H })
          ] }) : H && !x && H,
          /* @__PURE__ */ r.jsx("span", { className: h_, "aria-hidden": "true" })
        ]
      }
    ),
    d?.axis ? /* @__PURE__ */ r.jsxs("div", { className: g_, children: [
      /* @__PURE__ */ r.jsxs("span", { className: Yi, children: [
        /* @__PURE__ */ r.jsx("span", { className: gl[d.percent > C_ ? "warn" : "ok"], "aria-hidden": "true" }),
        `crops ${d.percent}%`
      ] }),
      /* @__PURE__ */ r.jsx("p", { className: Mt, children: M_(d, a) })
    ] }) : null
  ] });
}
const w_ = [
  { value: "native", label: "Native" },
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "exact", label: "Exact" }
], U_ = [
  { value: "trim", label: "Trim edges" },
  { value: "pad", label: "Pad" }
], L_ = Fo.map((a) => ({ value: a.id, label: `${a.label} · ${Eu(a.size)}` }));
function B_(a) {
  const i = j.useRef({}), c = j.useCallback(
    (o) => (d) => {
      i.current = { ...i.current, [o]: d }, a(Object.values(i.current).find((h) => h) ?? null);
    },
    [a]
  );
  return {
    ratioW: j.useMemo(() => c("ratio-w"), [c]),
    ratioH: j.useMemo(() => c("ratio-h"), [c]),
    width: j.useMemo(() => c("width"), [c]),
    height: j.useMemo(() => c("height"), [c])
  };
}
function H_(a) {
  const { value: i, frame: c, spec: o, source: d, imageUrl: h, segmentCount: g, onChange: v, onInvalid: p } = a, y = B_(p), x = zb(i), T = Hb(i), N = d ? Mb(c, d) : null, w = o.upscaled ? tf(Hp(g, "upscale", {
    frame: c,
    delivered: o,
    outputFps: i.outputFps,
    rife: i.rife,
    upscaleTarget: i.upscaleTarget
  })) : null, H = i.upscale ? N_(o) : null;
  return /* @__PURE__ */ r.jsx(Qi, { index: "03", title: "Frame & size", children: /* @__PURE__ */ r.jsxs("div", { className: XS, children: [
    /* @__PURE__ */ r.jsx(z_, { frame: c, spec: o, fitMode: i.fitMode, imageUrl: h, crop: N, source: d }),
    /* @__PURE__ */ r.jsxs("div", { className: vo, children: [
      /* @__PURE__ */ r.jsx("span", { className: ht, children: "Named targets" }),
      /* @__PURE__ */ r.jsx(
        Gt,
        {
          label: "Named targets",
          options: L_,
          value: T,
          onChange: (O) => {
            const $ = Fo.find((K) => K.id === O);
            $ && v(Bb($));
          }
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: vo, children: [
      /* @__PURE__ */ r.jsx("span", { className: ht, children: "Aspect" }),
      /* @__PURE__ */ r.jsx(
        Gt,
        {
          label: "Aspect",
          options: E_(d),
          value: i.aspect,
          onChange: (O) => v(qb(i, O, c, d))
        }
      ),
      i.aspect === "auto" && !d ? /* @__PURE__ */ r.jsx("p", { className: Mt, children: "Match source uses 16:9 until you add an image." }) : null,
      i.aspect === "custom" ? /* @__PURE__ */ r.jsx("div", { className: $S, children: /* @__PURE__ */ r.jsxs("div", { className: Xg, children: [
        /* @__PURE__ */ r.jsx(
          vu,
          {
            label: "Ratio width",
            value: i.customRatio.w,
            validate: (O) => qi(O, i.customRatio.h),
            onCommit: (O) => v(Cg(i, { w: O, h: i.customRatio.h })),
            onError: y.ratioW
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: $g, "aria-hidden": "true", children: ":" }),
        /* @__PURE__ */ r.jsx(
          vu,
          {
            label: "Ratio height",
            value: i.customRatio.h,
            validate: (O) => qi(i.customRatio.w, O),
            onCommit: (O) => v(Cg(i, { w: i.customRatio.w, h: O })),
            onError: y.ratioH
          }
        )
      ] }) }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: vo, children: [
      /* @__PURE__ */ r.jsx("span", { className: ht, children: "Render size" }),
      /* @__PURE__ */ r.jsx(
        Gt,
        {
          label: "Render size",
          options: j_(i, d),
          value: i.tier,
          onChange: (O) => v({ tier: O })
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: mv, children: [
      /* @__PURE__ */ r.jsx("span", { className: ht, children: "Delivered size" }),
      /* @__PURE__ */ r.jsxs("div", { className: IS, children: [
        /* @__PURE__ */ r.jsx(
          Gt,
          {
            label: "Delivered size",
            options: w_,
            value: x,
            onChange: (O) => v(Gb(O, o))
          }
        ),
        w ? /* @__PURE__ */ r.jsxs("span", { className: JS, children: [
          w,
          /* @__PURE__ */ r.jsx("span", { className: Oa, children: " of render time" })
        ] }) : null
      ] }),
      x === "exact" ? /* @__PURE__ */ r.jsxs("div", { className: Xg, children: [
        /* @__PURE__ */ r.jsx(
          vu,
          {
            label: "Width",
            value: i.exactWidth,
            validate: (O) => Nu(O, i.exactHeight),
            onCommit: (O) => v(Og(O, i.exactHeight)),
            onError: y.width
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: $g, "aria-hidden": "true", children: "×" }),
        /* @__PURE__ */ r.jsx(
          vu,
          {
            label: "Height",
            value: i.exactHeight,
            validate: (O) => Nu(i.exactWidth, O),
            onCommit: (O) => v(Og(i.exactWidth, O)),
            onError: y.height
          }
        )
      ] }) : null,
      H ? /* @__PURE__ */ r.jsx("p", { className: Mt, children: H }) : null
    ] }),
    o.fit ? /* @__PURE__ */ r.jsx(q_, { spec: o, mode: i.fitMode, informational: T !== null, onChange: v }) : null,
    /* @__PURE__ */ r.jsx(k_, { spec: o, mode: i.fitMode })
  ] }) });
}
function q_({ spec: a, mode: i, informational: c, onChange: o }) {
  if (!a.fit) return null;
  const d = i === "trim" && !c;
  return /* @__PURE__ */ r.jsxs("div", { className: WS, children: [
    /* @__PURE__ */ r.jsxs("p", { className: `${PS} ${d ? e_ : t_}`, children: [
      d ? /* @__PURE__ */ r.jsx("span", { className: gl.warn, "aria-hidden": "true" }) : null,
      x_(a.fit, i)
    ] }),
    /* @__PURE__ */ r.jsx(Gt, { label: "Fit", options: U_, value: i, onChange: (h) => o({ fitMode: h }) })
  ] });
}
function k_({ spec: a, mode: i }) {
  const c = S_(a, i);
  return /* @__PURE__ */ r.jsxs("div", { className: mv, "aria-live": "polite", children: [
    /* @__PURE__ */ r.jsx("p", { className: n_, children: __(a) }),
    c.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: l_, children: c.map((o) => /* @__PURE__ */ r.jsxs("span", { className: Yi, children: [
      o.dot ? /* @__PURE__ */ r.jsx("span", { className: gl[o.dot], "aria-hidden": "true" }) : null,
      o.label
    ] }, o.label)) }) : null
  ] });
}
var G_ = "_1qj8d100", Y_ = "_1qj8d101", X_ = "_1qj8d102", $_ = "_1qj8d103", V_ = "_1qj8d104", Q_ = "_1qj8d105", Z_ = "_1qj8d106", Kg = "_1qj8d107", Fg = "_1qj8d108";
const K_ = /* @__PURE__ */ new Set(["completed", "failed", "cancelled"]), F_ = /* @__PURE__ */ new Set(["failed", "cancelled"]), J_ = 1e3, I_ = 2e3, nf = /* @__PURE__ */ new Set(["rendering", "running", "in_progress", "post_processing"]), ko = "nexus.ltx23.studio.activeRun";
function At(a) {
  return K_.has(a);
}
function W_(a) {
  return a ? At(a.status) ? 0 : I_ : J_;
}
function P_(a, i) {
  return a ? `ltx:studio:renders:${a}#${i}` : null;
}
function Da(a) {
  if (!F_.has(a.status)) return null;
  const i = [...a.segments].sort((c, o) => c.index - o.index).find((c) => c.status !== "completed");
  return i ? i.index : a.segments.length > 0 ? a.segment_count : null;
}
function Hu(a, i) {
  return a >= i;
}
const xv = "Finish video (re-stitch)";
function eN(a, i, c) {
  return Hu(a, i) ? xv : `Resume from ${c}`;
}
const tN = "Saved ranges expired; start a new render.";
function lf(a) {
  return a === "completed" ? "ok" : a === "failed" ? "failed" : nf.has(a) ? "running" : "idle";
}
function Zi(a) {
  return a.segments.find((i) => nf.has(i.status)) ?? a.segments.find((i) => i.status !== "completed");
}
function nN(a) {
  const i = a.started_at ? Date.parse(a.started_at) : Number.NaN, c = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(i) && Number.isFinite(c) && c > i ? c - i : null;
}
function lN(a) {
  const i = a.segments.map((c) => c.completed_at ? Date.parse(c.completed_at) : Number.NaN);
  return Math.max(Number.NEGATIVE_INFINITY, ...i.filter(Number.isFinite));
}
function Sv(a, i, c, o = 0) {
  if (At(a.status)) return null;
  const d = a.segment_count - a.completed_segments;
  if (d <= 0) {
    const x = lN(a), T = Number.isFinite(x) ? Math.max(0, i - x) : 0;
    return o > 0 ? Math.max(0, o - T) : null;
  }
  const h = a.segments.map(nN).filter((x) => x !== null), g = h.length > 0 ? h.reduce((x, T) => x + T, 0) / h.length : c, v = Zi(a), p = v?.started_at ? Date.parse(v.started_at) : Number.NaN, y = Number.isFinite(p) ? Math.min(g, Math.max(0, i - p)) : 0;
  return d * g - y + o;
}
function aN(a, i) {
  if (!a?.started_at || !nf.has(a.status)) return null;
  const c = Date.parse(a.started_at);
  return Number.isFinite(c) ? Math.max(0, i - c) : null;
}
function _v(a) {
  const i = a.post_fallbacks;
  return Array.isArray(i) ? i.filter((c) => typeof c == "string") : [];
}
function Nv(a) {
  const i = a.current_step, c = a.total_steps;
  return typeof i == "number" && typeof c == "number" && c > 0 ? { step: i, total: c } : null;
}
function iN(a, i) {
  return a === "rife:unavailable" ? `RIFE unavailable — delivered at ${i.base_fps} fps` : a === "esrgan:unavailable" ? "Real-ESRGAN unavailable — upscaled with Lanczos instead" : a === "lanczos:failed" ? "Upscale unavailable — delivered at the native render resolution" : a === "audio:unavailable" ? "Soundtrack unavailable — delivered without sound" : a === "dfr:lora_missing" ? "High-detail model not installed — used the standard detail pass" : a === "reference:ignored_by_dfr" ? "High detail ignores a final-pass-only reference" : a === "reference_lora:missing" ? "Reference model not installed — rendered without it" : a.replace(/[:_]/g, " ");
}
function sN(a) {
  const i = a.tail_frame_url;
  return typeof i != "string" || i === "" ? null : a.completed_at ? `${i}${i.includes("?") ? "&" : "?"}v=${encodeURIComponent(a.completed_at)}` : i;
}
function uN(a) {
  const i = a ? Da(a) : null;
  return i === null ? { kind: "generate" } : { kind: "resume", index: i };
}
function cN(a, i) {
  const c = _v(a), o = c.includes("rife:unavailable") ? a.base_fps : i?.fps ?? a.output_fps;
  return !i || c.includes("lanczos:failed") ? { width: a.width, height: a.height, fps: o } : { width: i.width, height: i.height, fps: o };
}
const rN = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled"
};
function jv(a, i) {
  const c = rN[a.status];
  if (c) return `${c} · ${i}`;
  const o = hl(a.segments ?? [])[Zi(a)?.index ?? a.completed_segments]?.label;
  return o ? `[${o}] ${i}` : `Rendering · ${i}`;
}
function oN(a, i) {
  return a !== void 0 && i !== void 0 && !At(a) && At(i);
}
function fN(a) {
  const i = Date.parse(a.started_at ?? a.created_at), c = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  return Number.isFinite(i) && Number.isFinite(c) && c > i ? c - i : null;
}
function dN() {
  try {
    return globalThis.localStorage?.getItem(ko) ?? null;
  } catch {
    return null;
  }
}
function mN(a) {
  try {
    a === null ? globalThis.localStorage?.removeItem(ko) : globalThis.localStorage?.setItem(ko, a);
  } catch {
  }
}
function hN(a) {
  if (a.finalize) return "Every range finished; the final video did not complete. A new render starts over.";
  const i = a.finished > 0 ? `0:00–${a.from} kept` : "nothing finished yet";
  return `Stopped at ${a.range} · ${i}. A new render starts over; this one stays in Recent renders.`;
}
const Jg = "--generate-bar-h", gN = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]), pN = /* @__PURE__ */ new Set(["range", "checkbox", "radio", "file", "button", "submit", "reset", "color", "image"]);
function vN(a) {
  return !(a instanceof HTMLElement) || a instanceof HTMLInputElement && pN.has(a.type) ? !1 : gN.has(a.tagName) || a.isContentEditable;
}
function yN(a) {
  const [i, c] = j.useState(!1);
  return j.useEffect(() => {
    const o = a.current;
    if (!o || typeof ResizeObserver > "u") return;
    const d = o.ownerDocument.documentElement, h = () => d.style.setProperty(Jg, `${Math.ceil(o.getBoundingClientRect().height)}px`);
    h();
    const g = new ResizeObserver(h);
    return g.observe(o), () => {
      g.disconnect(), d.style.removeProperty(Jg);
    };
  }, [a]), j.useEffect(() => {
    const o = (h) => c(vN(h.target) && !a.current?.contains(h.target)), d = (h) => {
      const g = a.current;
      if (g && h.relatedTarget instanceof Node && g.contains(h.relatedTarget)) {
        g.addEventListener("click", () => c(!1), { once: !0 });
        return;
      }
      c(!1);
    };
    return document.addEventListener("focusin", o), document.addEventListener("focusout", d), () => {
      document.removeEventListener("focusin", o), document.removeEventListener("focusout", d);
    };
  }, [a]), i;
}
function bN(a, i) {
  return i ? i.blocked ?? hN(i) : a.length > 0 ? a.join(" · ") : "Ready to render";
}
function xN(a) {
  const { summary: i, eta: c, blockers: o, warning: d, submitting: h, resume: g, onGenerate: v, onResume: p } = a, y = j.useId(), x = j.useRef(null), T = yN(x), N = o.length > 0 || h, w = (g ? g.blocked : o.length > 0) ? Kg : Q_;
  return /* @__PURE__ */ r.jsxs("div", { ref: x, className: `${G_} ${T ? Y_ : ""}`, "data-unstuck": T || void 0, children: [
    /* @__PURE__ */ r.jsxs("div", { className: X_, children: [
      /* @__PURE__ */ r.jsx("span", { className: `${ut} ${$_}`, children: i }),
      /* @__PURE__ */ r.jsx("span", { className: `${ut} ${V_}`, children: c }),
      /* @__PURE__ */ r.jsx("span", { id: y, className: w, "aria-live": "polite", children: bN(o, g) }),
      d ? /* @__PURE__ */ r.jsx("span", { className: Kg, children: d }) : null
    ] }),
    /* @__PURE__ */ r.jsx("div", { className: Z_, children: g ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: Be.ghost,
          "aria-disabled": N,
          "aria-describedby": y,
          onClick: N ? void 0 : v,
          children: "Start new render"
        }
      ),
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Fg,
          "aria-disabled": g.pending || g.blocked !== null,
          "aria-busy": g.pending,
          "aria-describedby": y,
          onClick: g.pending || g.blocked !== null ? void 0 : p,
          children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "play_arrow" }),
            g.pending ? "Resuming…" : g.finalize ? xv : `Resume from ${g.from}`
          ]
        }
      )
    ] }) : /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Fg,
        "aria-disabled": N,
        "aria-describedby": y,
        "aria-busy": h,
        onClick: N ? void 0 : v,
        children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "movie" }),
          h ? "Starting…" : "Generate"
        ]
      }
    ) })
  ] });
}
var SN = "i0a4ui0", _N = "i0a4ui1", NN = "i0a4ui2", jN = "i0a4ui3", EN = "i0a4ui4", TN = "i0a4ui5", RN = "i0a4ui6", MN = "i0a4ui7", AN = "i0a4ui8", CN = "i0a4ui9", ON = "i0a4uia", DN = "i0a4uib i0a4uia", zN = "i0a4uid i0a4uia", wN = "i0a4uie", UN = "i0a4uif", LN = "i0a4uig", BN = "i0a4uih", HN = "i0a4uii", qN = "i0a4uij", kN = "i0a4uik", Ig = "i0a4uil", GN = "i0a4uim";
function YN(a, i, c) {
  return a === "handoff" ? "fastest" : c ? "+0 min" : `${tf(i)} vs Fast`;
}
function XN({ recipe: a, segmentCount: i, extendCost: c, onChange: o }) {
  const d = j.useId(), h = i <= 1, g = Math.max(0, Ai.indexOf(a)), v = (p, y, x) => {
    const T = (p + y + Ai.length) % Ai.length, N = Ai[T];
    N !== void 0 && (o(N), x?.children[T]?.focus());
  };
  return /* @__PURE__ */ r.jsxs("div", { className: on, children: [
    /* @__PURE__ */ r.jsx("span", { className: ht, id: d, children: "Recipe" }),
    /* @__PURE__ */ r.jsx("div", { className: HN, role: "radiogroup", "aria-labelledby": d, children: Ai.map((p, y) => {
      const x = ux[p];
      return /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": p === a,
          tabIndex: y === g ? 0 : -1,
          className: qN,
          onClick: () => o(p),
          onKeyDown: (T) => {
            T.key === "ArrowRight" || T.key === "ArrowDown" ? (T.preventDefault(), v(y, 1, T.currentTarget.parentElement)) : (T.key === "ArrowLeft" || T.key === "ArrowUp") && (T.preventDefault(), v(y, -1, T.currentTarget.parentElement));
          },
          children: [
            /* @__PURE__ */ r.jsx("span", { className: kN, children: x.label }),
            /* @__PURE__ */ r.jsx("span", { className: Ig, children: x.gloss }),
            /* @__PURE__ */ r.jsx("span", { className: GN, children: YN(p, c, h) }),
            x.hint ? /* @__PURE__ */ r.jsx("span", { className: Ig, children: x.hint }) : null
          ]
        },
        p
      );
    }) }),
    h ? /* @__PURE__ */ r.jsx("p", { className: zN, children: `One range, nothing to join yet. Applies once the length passes ${wn} s.` }) : null
  ] });
}
const $N = 45, Wg = 60;
function VN({ durationSeconds: a, phases: i, now: c, onDuration: o, children: d }) {
  const h = i.total, g = j.useId(), v = j.useId(), p = j.useRef(null), [y, x] = j.useState(String(a)), [T, N] = j.useState(null);
  j.useEffect(() => x(String(a)), [a]);
  const w = Vi(a), H = Dg.includes(a) ? a : null, O = w.weightedSegments > 0 ? Aa(i.segments) / w.weightedSegments : 0, $ = y !== String(a), K = () => {
    const F = Wb(y, a);
    x(String(F.value)), N(F.note), F.value !== a && o(F.value);
  }, Y = () => {
    x(String(a)), N(null), p.current?.focus();
  };
  return /* @__PURE__ */ r.jsxs(Qi, { index: "04", title: "Length & recipe", children: [
    /* @__PURE__ */ r.jsxs("div", { className: SN, children: [
      /* @__PURE__ */ r.jsx(
        Gt,
        {
          label: "Length preset",
          options: Dg.map((F) => ({ value: F, label: `${F} s` })),
          value: H,
          onChange: (F) => {
            N(null), o(F);
          }
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: _N, children: [
        /* @__PURE__ */ r.jsx("label", { className: ht, htmlFor: g, children: "Custom" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: g,
            ref: p,
            className: `${sv} ${NN}`,
            type: "text",
            inputMode: "numeric",
            pattern: "[0-9]*",
            enterKeyHint: "done",
            autoComplete: "off",
            "aria-describedby": T ? v : void 0,
            "aria-invalid": T ? !0 : void 0,
            value: y,
            onChange: (F) => {
              x(F.target.value), N(null);
            },
            onFocus: (F) => F.currentTarget.select(),
            onBlur: K,
            onKeyDown: (F) => {
              F.key === "Enter" ? K() : F.key === "Escape" && Y();
            }
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: jN, children: "s" }),
        $ ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Be.quiet, onMouseDown: (F) => F.preventDefault(), onClick: Y, children: "Revert" }) : null
      ] })
    ] }),
    T ? /* @__PURE__ */ r.jsx("p", { className: wN, id: v, "aria-live": "polite", children: T }) : null,
    /* @__PURE__ */ r.jsx(cv, { ranges: w.ranges }),
    /* @__PURE__ */ r.jsx(QN, { ranges: w.ranges }),
    /* @__PURE__ */ r.jsxs("dl", { className: EN, children: [
      /* @__PURE__ */ r.jsx(yo, { term: "length", value: wu(w.actualSeconds) }),
      /* @__PURE__ */ r.jsx(yo, { term: "est. render", value: `≈ ${ln(Aa(h))}`, strong: !0 }),
      i.finishing.high > 0 ? /* @__PURE__ */ r.jsx(yo, { term: "of which finishing", value: `≈ ${ln(Aa(i.finishing))}` }) : null
    ] }),
    h.high >= $N || a > Wg ? /* @__PURE__ */ r.jsxs(Gl, { tone: "warn", icon: "schedule", children: [
      /* @__PURE__ */ r.jsxs("strong", { children: [
        a > Wg ? "Beyond the validated 60 s: " : "Long render: ",
        fv(h, c, i.finishing),
        "."
      ] }),
      " ",
      "Every 5 s of video takes about ",
      ln(O),
      " on this frame",
      i.finishing.high > 0 ? "; RIFE and upscale then run once over the finished video" : "",
      ". The run continues on the host if you leave this page. Cancel any time; finished work is kept."
    ] }) : null,
    d
  ] });
}
function QN({ ranges: a }) {
  const i = j.useId(), [c, o] = j.useState(!1), { visible: d, hidden: h } = Ib(a);
  if (h === 0) return null;
  const g = c ? a : d;
  return /* @__PURE__ */ r.jsxs("ul", { id: i, className: UN, "aria-label": "Time ranges", children: [
    g.map((v, p) => /* @__PURE__ */ r.jsxs("li", { children: [
      /* @__PURE__ */ r.jsx("span", { "aria-label": v.ariaLabel, children: v.label }),
      !c && p === 0 ? /* @__PURE__ */ r.jsx("span", { className: LN, children: " …" }) : null
    ] }, v.index)),
    /* @__PURE__ */ r.jsx("li", { children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: BN,
        "aria-expanded": c,
        "aria-controls": i,
        onClick: () => o((v) => !v),
        children: c ? "show fewer" : `${h} more`
      }
    ) })
  ] });
}
function yo({ term: a, value: i, strong: c = !1 }) {
  return /* @__PURE__ */ r.jsxs("div", { className: TN, children: [
    /* @__PURE__ */ r.jsx("dt", { className: Ca, children: a }),
    /* @__PURE__ */ r.jsx("dd", { className: `${ut} ${c ? MN : RN}`, children: i })
  ] });
}
var ZN = "_1l01k6r0", KN = "_1l01k6r1", Pg = "_1l01k6r2", FN = "_1l01k6r3", JN = "_1l01k6r4", IN = "_1l01k6r5", ep = "_1l01k6r6", af = "_1l01k6r7", WN = "_1l01k6r8", bo = "_1l01k6r9", Ev = "_1l01k6ra", PN = "_1l01k6rb";
const Tv = "nexus.ltx23.studio.recentRuns", Rv = 8, ej = 140, tj = 40;
function sf(a, i = ej) {
  const c = a.trim().replace(/\s+/g, " ");
  return c.length <= i ? c : `${c.slice(0, i - 1).trimEnd()}…`;
}
function tp(a) {
  const i = a;
  return typeof i == "object" && i !== null && Number(i.width) > 0 && Number(i.height) > 0 ? { width: Number(i.width), height: Number(i.height) } : null;
}
function nj(a) {
  const i = a;
  if (typeof i != "object" || i === null || typeof i.id != "string" || i.id === "") return null;
  const c = tp(i.frame), o = tp(i.output), d = Number(i.output?.fps);
  return !c || !o || !(d > 0) ? null : {
    id: i.id,
    createdAt: typeof i.createdAt == "string" ? i.createdAt : "",
    prompt: typeof i.prompt == "string" ? sf(i.prompt) : "",
    seconds: Number(i.seconds) > 0 ? Number(i.seconds) : 0,
    frame: c,
    output: { ...o, fps: d },
    seed: Number.isInteger(i.seed) && Number(i.seed) >= 0 ? Number(i.seed) : null,
    thumb: typeof i.thumb == "string" && i.thumb.startsWith("data:image/") ? i.thumb : null
  };
}
function lj(a) {
  if (!Array.isArray(a)) return [];
  const i = /* @__PURE__ */ new Set();
  return a.flatMap((c) => {
    const o = nj(c);
    return !o || i.has(o.id) ? [] : (i.add(o.id), [o]);
  }).slice(0, Rv);
}
function aj(a, i, c = Rv) {
  return [i, ...a.filter((d) => d.id !== i.id)].sort((d, h) => h.createdAt.localeCompare(d.createdAt)).slice(0, c);
}
function ij(a) {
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
function sj(a, i, c) {
  return a.map((o) => o.id === i ? { ...o, ...c } : o);
}
function uj(a, i) {
  return a.filter((c) => c.id !== i);
}
function Mv() {
  try {
    return globalThis.localStorage ?? void 0;
  } catch {
    return;
  }
}
function cj(a = Mv()) {
  try {
    const i = a?.getItem(Tv);
    return i ? lj(JSON.parse(i)) : [];
  } catch {
    return [];
  }
}
function rj(a, i = Mv()) {
  try {
    i?.setItem(Tv, JSON.stringify(a));
  } catch {
    return;
  }
}
function Av(a) {
  return a instanceof Error && /^404\b/.test(a.message);
}
function oj(a, i) {
  const c = (a?.prompt ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, tj).replace(/^-+|-+$/g, ""), o = a?.createdAt.slice(0, 10).replace(/-/g, "") ?? "", d = a && a.seconds > 0 ? `${Math.round(a.seconds)}s` : "", h = [c || "ltx25", /^\d{8}$/.test(o) ? o : "", d].filter(Boolean);
  return h.length > 1 ? `${h.join("-")}.mp4` : `ltx25-${i}.mp4`;
}
function fj({ notice: a, onUndo: i, onDismiss: c }) {
  const o = a.prompt ? `“${sf(a.prompt, 60)}”` : a.runId;
  return /* @__PURE__ */ r.jsx(Gl, { tone: a.failure ? "warn" : "info", icon: a.failure ? "info" : "history", children: /* @__PURE__ */ r.jsxs("div", { className: PN, children: [
    /* @__PURE__ */ r.jsx("span", { children: a.failure ?? `Loaded the settings of ${o}. Your previous form is kept until you dismiss this.` }),
    /* @__PURE__ */ r.jsxs("span", { className: af, children: [
      a.previous ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.ghost, onClick: i, children: [
        /* @__PURE__ */ r.jsx(Ce, { name: "undo" }),
        "Undo"
      ] }) : null,
      /* @__PURE__ */ r.jsx("button", { type: "button", className: Be.icon, "aria-label": "Dismiss", onClick: c, children: /* @__PURE__ */ r.jsx(Ce, { name: "close" }) })
    ] })
  ] }) });
}
function dj(a) {
  const i = Math.max(0, Math.round(a / 1e3)), c = Math.floor(i / 3600), o = Math.floor(i % 3600 / 60), d = i % 60;
  return c > 0 ? `${c}h ${String(o).padStart(2, "0")}m` : o > 0 ? `${o}m ${String(d).padStart(2, "0")}s` : `${d}s`;
}
function mj(a) {
  return a >= 1024 ? `${(a / 1024).toFixed(1)} GB` : `${Math.max(1, Math.round(a))} MB`;
}
function ql(a) {
  return a instanceof Error ? a.message : String(a);
}
var hj = "kgbiw30", gj = "kgbiw31", pj = "kgbiw32", vj = "kgbiw33", yj = "kgbiw34", bj = "kgbiw35", xj = "kgbiw36";
const Sj = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" }
];
function _j({ value: a, frame: i, spec: c, segmentCount: o, eta: d, onChange: h }) {
  const g = Vi(a.durationSeconds), v = tf(
    Hp(o, "rife", {
      frame: i,
      delivered: c,
      outputFps: a.outputFps,
      upscale: c.upscaled,
      weightedSegments: g.weightedSegments
    })
  );
  return /* @__PURE__ */ r.jsxs(Qi, { index: "05", title: "Output", children: [
    /* @__PURE__ */ r.jsxs("div", { className: hj, children: [
      /* @__PURE__ */ r.jsx(
        ju,
        {
          label: "Frame interpolation",
          description: "RIFE lifts the native 24 fps to a smoother rate.",
          checked: a.rife,
          onChange: (p) => h({ rife: p })
        }
      ),
      /* @__PURE__ */ r.jsxs("span", { className: gj, children: [
        v,
        /* @__PURE__ */ r.jsx("span", { className: Oa, children: " of render time" })
      ] }),
      a.rife ? /* @__PURE__ */ r.jsx(
        Gt,
        {
          label: "Output frame rate",
          options: Sj,
          value: a.outputFps,
          onChange: (p) => h({ outputFps: p })
        }
      ) : null
    ] }),
    /* @__PURE__ */ r.jsx(
      ju,
      {
        label: "Soundtrack",
        description: "Generate matching sound together with the video. Describe the sounds you want in the prompt.",
        checked: a.generateAudio,
        onChange: (p) => h({ generateAudio: p })
      }
    ),
    /* @__PURE__ */ r.jsx(Nj, { seconds: g.actualSeconds, spec: c, eta: d })
  ] });
}
function Nj({ seconds: a, spec: i, eta: c }) {
  const o = gx(i, a), d = [
    ["resolution", `${i.width}×${i.height}`],
    ["frame rate", `${i.fps} fps`],
    ["length", wu(a)],
    ["est. size", `~${mj(o)}`],
    ["est. render time", c]
  ];
  return /* @__PURE__ */ r.jsxs("div", { className: pj, "aria-label": "Output specification", children: [
    /* @__PURE__ */ r.jsx("span", { className: vj, children: "final file" }),
    /* @__PURE__ */ r.jsx("dl", { className: yj, children: d.map(([h, g]) => /* @__PURE__ */ r.jsxs("div", { className: bj, children: [
      /* @__PURE__ */ r.jsx("dt", { className: Oa, children: h }),
      /* @__PURE__ */ r.jsx("dd", { className: xj, children: g })
    ] }, h)) })
  ] });
}
var jj = "rkh4kr0", Ej = "rkh4kr1", Tj = "rkh4kr2", Rj = "rkh4kr3", Mj = "rkh4kr4", Aj = "rkh4kr5", Cj = "rkh4kr6", Oj = "rkh4kr7", Dj = "rkh4kr8", zj = "rkh4kr9", np = "rkh4kra", lp = "rkh4krb", wj = "rkh4krc";
const Di = "rtx50-ltx25-nvfp4", Uj = `nexus.video.ltx23.${Di}`;
function Lj(a, i, c, o) {
  return a?.in_flight || c ? "installing" : a === void 0 ? o ? "unknown" : "checking" : a.installed ? i && !i.healthy ? "degraded" : "ready" : "missing";
}
function Bj() {
  const [a, i] = j.useState(!1), [c, o] = j.useState(null), { data: d } = Un(
    "ltx:runtime-profiles",
    () => mt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: h, error: g, mutate: v } = Un(
    `profile-install:${Di}`,
    () => xu.status(Di),
    { refreshInterval: (x) => x?.in_flight ? 2e3 : 0 }
  ), p = j.useCallback(() => {
    i(!0), o(null), xu.start(Di).then(() => v()).catch((x) => o(x instanceof Error ? x.message : String(x))).finally(() => i(!1));
  }, [v]), y = d?.find((x) => x.runtime_id === Uj);
  return {
    state: Lj(h, y, a, g !== void 0),
    summary: y,
    install: h,
    actionError: c,
    startInstall: p
  };
}
const Hj = {
  checking: "Checking runtime",
  ready: "Runtime ready",
  degraded: "Runtime unhealthy",
  missing: "Runtime not installed",
  installing: "Installing runtime",
  unknown: "Runtime status unavailable"
}, qj = {
  checking: "idle",
  ready: "ok",
  degraded: "warn",
  missing: "failed",
  installing: "running",
  unknown: "idle"
};
function kj({ readiness: a }) {
  const { state: i, install: c, summary: o, actionError: d, startInstall: h } = a, g = c?.last_error ?? (i === "degraded" ? o?.status_message : null), v = c?.phase ?? null, p = c?.recent_progress?.at(-1) ?? null;
  return /* @__PURE__ */ r.jsxs("div", { className: Cj, "aria-live": "polite", children: [
    /* @__PURE__ */ r.jsxs("div", { className: Oj, children: [
      /* @__PURE__ */ r.jsx("span", { className: gl[qj[i]], "aria-hidden": "true" }),
      /* @__PURE__ */ r.jsx("span", { className: Dj, children: Hj[i] }),
      /* @__PURE__ */ r.jsx("span", { className: `${ut} ${zj}`, children: Di })
    ] }),
    i === "installing" && v ? /* @__PURE__ */ r.jsx("span", { className: `${ut} ${np}`, children: v }) : null,
    i === "installing" && p ? /* @__PURE__ */ r.jsx("span", { className: `${ut} ${np}`, children: p }) : null,
    g ? /* @__PURE__ */ r.jsx("span", { className: lp, children: g }) : null,
    d ? /* @__PURE__ */ r.jsx("span", { className: lp, children: d }) : null,
    i === "missing" ? /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.ghost, onClick: h, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "download" }),
      "Install runtime and weights"
    ] }) : null
  ] });
}
var Gj = "_10ipynx0", Yj = "_10ipynx1", Xj = "_10ipynx2", $j = "_10ipynx3", Vj = "_10ipynx4", Qj = "_10ipynx5", Zj = "_10ipynx6", Kj = "_10ipynx7", Fj = "_10ipynx8", Jj = "_10ipynx9", Ij = "_10ipynxa", Wj = "_10ipynxb", Pj = "_10ipynxc", eE = "_10ipynxd", tE = "_10ipynxf";
const nE = 5;
function ap(a, i, c) {
  const o = a.filter((h) => h.index !== i);
  return (c === "" ? o : [...o, { index: i, action: c }]).sort((h, g) => h.index - g.index);
}
function lE({
  overrides: a,
  segmentCount: i,
  ranges: c,
  fallbackPrompt: o,
  onChange: d
}) {
  const h = j.useId(), [g, v] = j.useState(() => a.length > 0), p = j.useRef([]), y = new Map(a.map((O) => [O.index, O.action])), x = a.filter((O) => O.index < i && O.action.trim() !== "").length, T = a.filter((O) => O.index >= i).length, N = c ?? Vi(i * nE).ranges, w = N.map((O) => O.index), H = (O) => {
    v(!0), requestAnimationFrame(() => p.current[O]?.focus());
  };
  return /* @__PURE__ */ r.jsxs("div", { className: Xj, children: [
    /* @__PURE__ */ r.jsxs("div", { className: $j, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Vj,
          "aria-expanded": g,
          "aria-controls": h,
          onClick: () => v((O) => !O),
          children: [
            /* @__PURE__ */ r.jsx(Ce, { name: g ? "expand_less" : "expand_more" }),
            "Per-range prompts",
            /* @__PURE__ */ r.jsxs("span", { className: `${ut} ${Qj}`, children: [
              x,
              " set"
            ] })
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("ol", { className: Zj, "aria-label": "Time ranges; select one to edit its prompt", children: w.map((O) => /* @__PURE__ */ r.jsx("li", { className: Kj, children: /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: `${Fj} ${y.get(O)?.trim() ? Jj : ""}`,
          "aria-label": `Prompt for ${N[O]?.label ?? ""}${y.get(O)?.trim() ? ", custom" : ""}`,
          onClick: () => H(O)
        }
      ) }, O)) })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { id: h, className: Ij, hidden: !g, children: [
      w.map((O) => {
        const $ = y.get(O) ?? "", K = N[O];
        return /* @__PURE__ */ r.jsxs("div", { className: `${Wj} ${$.trim() ? Pj : ""}`, children: [
          /* @__PURE__ */ r.jsx("label", { className: eE, htmlFor: `${h}-${O}`, children: /* @__PURE__ */ r.jsx("span", { className: ut, "aria-label": `Prompt for ${K?.ariaLabel ?? ""}`, children: K?.label }) }),
          /* @__PURE__ */ r.jsx(
            "input",
            {
              id: `${h}-${O}`,
              ref: (Y) => {
                p.current[O] = Y;
              },
              className: iv,
              value: $,
              placeholder: o.trim() ? "Follows the prompt" : "Prompt for this range",
              onChange: (Y) => d(ap(a, O, Y.target.value))
            }
          ),
          $ ? /* @__PURE__ */ r.jsx(
            "button",
            {
              type: "button",
              className: Be.icon,
              "aria-label": `Clear prompt for ${K?.label ?? ""}`,
              onClick: () => d(ap(a, O, "")),
              children: /* @__PURE__ */ r.jsx(Ce, { name: "backspace" })
            }
          ) : /* @__PURE__ */ r.jsx("span", { className: tE, "aria-hidden": "true" })
        ] }, O);
      }),
      T > 0 ? /* @__PURE__ */ r.jsxs("p", { className: Mt, children: [
        T,
        " prompt",
        T === 1 ? "" : "s",
        " past the current length ",
        T === 1 ? "is" : "are",
        " kept but not rendered."
      ] }) : null
    ] })
  ] });
}
function aE({
  prompt: a,
  overrides: i,
  segmentCount: c,
  ranges: o,
  onPrompt: d,
  onOverrides: h,
  onSubmitShortcut: g
}) {
  const v = j.useId(), p = j.useId();
  return /* @__PURE__ */ r.jsxs(Qi, { index: "02", title: "Direction", children: [
    /* @__PURE__ */ r.jsxs("div", { className: on, children: [
      /* @__PURE__ */ r.jsx("label", { className: ht, htmlFor: v, children: "Prompt" }),
      /* @__PURE__ */ r.jsx(
        "textarea",
        {
          id: v,
          className: lS,
          value: a,
          "aria-describedby": p,
          placeholder: "Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…",
          onChange: (y) => d(y.target.value),
          onKeyDown: (y) => {
            y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g());
          }
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { className: Gj, children: [
        /* @__PURE__ */ r.jsx("p", { className: Mt, id: p, children: "Drives the whole video unless a time range below sets its own prompt." }),
        /* @__PURE__ */ r.jsx("kbd", { className: Yj, children: "Ctrl ↵ generate" })
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(
      lE,
      {
        overrides: i,
        segmentCount: c,
        ranges: o,
        fallbackPrompt: a,
        onChange: h
      }
    )
  ] });
}
const iE = 18e4, bu = { phase: "idle" };
function sE(a, i) {
  switch (i.type) {
    case "open":
      return a.phase === "idle" ? { phase: "confirming" } : a;
    case "keep":
      return a.phase === "confirming" || i.at !== void 0 && Cv(a, i.at) ? bu : a;
    case "submit":
      return a.phase === "confirming" ? { phase: "sending", at: i.at } : a;
    case "accepted":
      return a.phase === "sending" ? { phase: "stopping", since: i.at } : a;
    case "rejected":
      return a.phase === "sending" ? { phase: "confirming", error: i.message } : a;
    case "terminal":
      return bu;
  }
}
function Cv(a, i) {
  return a.phase === "stopping" && i - a.since >= iE;
}
function uE(a, i) {
  return a.phase === "sending" && i.phase === "confirming";
}
async function cE(a, i, c, o) {
  if (c.current) return !1;
  c.current = !0, i({ type: "submit", at: o() });
  try {
    const d = await a();
    return i(d === null ? { type: "accepted", at: o() } : { type: "rejected", message: d }), d === null;
  } finally {
    c.current = !1;
  }
}
function qu(a, i = 1e3) {
  const [c, o] = j.useState(() => Date.now());
  return j.useEffect(() => {
    if (!a) return;
    o(Date.now());
    const d = window.setInterval(() => o(Date.now()), i);
    return () => window.clearInterval(d);
  }, [a, i]), c;
}
const rE = "Stopping… the current stage finishes first (up to ~1 min).", oE = "Still stopping — the worker is finishing a long stage.";
function fE(a) {
  return a === null ? "Nothing has finished yet, so nothing is kept." : `Everything up to ${a} is kept and you can resume from ${a} later.`;
}
function Ov({ keptClock: a, state: i, onStop: c, onKeep: o }) {
  const d = j.useRef(null), h = j.useRef(null), g = j.useRef(i);
  j.useEffect(() => d.current?.focus(), []), j.useEffect(() => {
    uE(g.current, i) && h.current?.focus(), g.current = i;
  }, [i]);
  const v = qu(i.phase === "stopping"), p = Cv(i, v), y = i.phase === "sending" || i.phase === "stopping", x = i.phase === "confirming" ? i.error : void 0;
  return /* @__PURE__ */ r.jsxs("fieldset", { className: WN, "aria-busy": y, children: [
    /* @__PURE__ */ r.jsx("legend", { className: Oa, children: "Confirm cancel" }),
    /* @__PURE__ */ r.jsxs("p", { className: bo, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Stop this render now?" }),
      " ",
      fE(a)
    ] }),
    /* @__PURE__ */ r.jsx("output", { className: bo, "aria-live": "polite", children: i.phase === "stopping" ? rE : null }),
    p ? /* @__PURE__ */ r.jsx("p", { className: Ev, children: oE }) : null,
    x ? /* @__PURE__ */ r.jsxs("p", { className: bo, role: "alert", children: [
      "Cancel failed: ",
      x
    ] }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: af, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          ref: h,
          type: "button",
          className: Be.danger,
          disabled: y,
          "aria-busy": y,
          onClick: c,
          children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "stop_circle" }),
            y ? "Stopping…" : "Stop render"
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("button", { ref: d, type: "button", className: Be.ghost, disabled: y && !p, onClick: o, children: p ? "Close" : "Keep rendering" })
    ] })
  ] });
}
function Dv(a, i) {
  const [c, o] = j.useReducer(sE, bu), d = j.useRef(!1);
  j.useEffect(() => {
    i || o({ type: "terminal" });
  }, [i]);
  const h = j.useCallback(() => cE(a, o, d, Date.now), [a]), g = j.useCallback(() => o({ type: "open" }), []), v = j.useCallback(() => o({ type: "keep", at: Date.now() }), []);
  return { state: c, open: g, keep: v, stop: h };
}
const dE = 8, mE = /* @__PURE__ */ new Set(["failed", "cancelled"]);
function hE(a, i) {
  const c = !At(a.status);
  return {
    id: a.id,
    prompt: a.prompt_excerpt || i?.prompt || "",
    status: a.status,
    completed: a.completed_segments,
    segments: a.segment_count,
    seconds: a.requested_duration_seconds,
    createdAt: a.created_at,
    thumb: i?.thumb ?? (a.input_image_artifact_id ? Vo(a.input_image_artifact_id) : null),
    legacy: !Po(a.runtime_profile),
    missing: !1,
    unreachable: !1,
    live: c,
    resumable: mE.has(a.status) && a.segment_count > 0
  };
}
function gE(a, i) {
  const c = i?.kind === "ok" ? i.run : null;
  return {
    id: a.id,
    prompt: a.prompt,
    status: c?.status ?? null,
    completed: c?.completed_segments ?? 0,
    segments: c?.segment_count ?? 0,
    seconds: a.seconds,
    createdAt: a.createdAt,
    thumb: a.thumb,
    legacy: !!(c?.runtime_profile && !Po(c.runtime_profile)),
    missing: i?.kind === "missing",
    unreachable: i?.kind === "error",
    live: c ? !At(c.status) : !1,
    resumable: c ? Da(c) !== null : !1
  };
}
function pE(a, i) {
  return !i || i.id !== a.id ? a : {
    ...a,
    status: i.status,
    completed: i.completed_segments,
    segments: i.segment_count,
    live: !At(i.status),
    resumable: Da(i) !== null
  };
}
function vE(a) {
  if (a.missing) return "expired · no longer on the host";
  if (a.status === null) return a.unreachable ? "status unavailable" : "checking…";
  const i = zp(a.completed, a.segments, a.seconds), c = `${a.status.replace(/_/g, " ")}${a.resumable ? ` at ${i} · resumable` : ` · ${i}`}`;
  return a.legacy ? `${c} · view only` : c;
}
var yE = "_18llawu0", bE = "_18llawu1", xE = "_18llawu2", SE = "_18llawu3", ip = "_18llawu4", _E = "_18llawu5", NE = "_18llawu6", jE = "_18llawu7", EE = "_18llawu8";
const TE = 15e3, RE = 3e4;
async function ME(a) {
  const i = await Promise.all(
    a.map(async (c) => {
      try {
        return [c, { kind: "ok", run: await mt.getRender(c) }];
      } catch (o) {
        return [c, Av(o) ? { kind: "missing" } : { kind: "error" }];
      }
    })
  );
  return Object.fromEntries(i);
}
function AE(a, i) {
  const c = i ? `${i.id}:${i.status}` : "", o = { revalidateOnFocus: !1, keepPreviousData: !0, shouldRetryOnError: !1 }, d = Un(`ltx:studio:history:${c}`, () => mt.listRenders(dE), {
    ...o,
    refreshInterval: TE
  }), h = d.error !== void 0, g = h ? a.map((N) => N.id).filter((N) => N !== i?.id) : [], v = Un(g.length > 0 ? `ltx:studio:recent:${g.join(",")}:${c}` : null, () => ME(g), {
    ...o,
    refreshInterval: RE
  }), p = new Map(a.map((N) => [N.id, N])), y = (N) => i?.id === N ? { kind: "ok", run: i } : v.data?.[N], x = h ? a.map((N) => gE(N, y(N.id))) : (d.data?.runs ?? []).map((N) => hE(N, p.get(N.id))), T = h && !Av(d.error) ? `History unavailable (${ql(d.error)}); showing renders started in this browser.` : null;
  return {
    rows: x.map((N) => pE(N, i)),
    source: h ? "local" : "server",
    note: T,
    refresh: () => {
      d.mutate(), v.mutate();
    }
  };
}
function CE({ studioRun: a, onOpen: i }) {
  const c = j.useId(), o = AE(a.recent, a.run), [d, h] = j.useState([]);
  if (o.rows.length === 0 && !o.note) return null;
  const g = Date.now(), v = (p) => h((y) => y.filter((x) => x !== p));
  return /* @__PURE__ */ r.jsxs("section", { className: yE, "aria-labelledby": c, children: [
    /* @__PURE__ */ r.jsx("h2", { id: c, className: `${Ca} ${uv}`, children: "Recent renders" }),
    o.note ? /* @__PURE__ */ r.jsx("p", { className: Mt, children: o.note }) : null,
    /* @__PURE__ */ r.jsx("ul", { className: bE, children: o.rows.map((p) => /* @__PURE__ */ r.jsxs("li", { className: EE, children: [
      /* @__PURE__ */ r.jsxs("div", { className: xE, children: [
        /* @__PURE__ */ r.jsx(DE, { row: p, current: p.id === a.runId, now: g, onOpen: () => i(p) }),
        p.live && p.id !== a.runId && !p.legacy ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Be.icon,
            "aria-label": `Cancel ${p.prompt || p.id}`,
            onClick: () => h((y) => y.includes(p.id) ? y : [...y, p.id]),
            children: /* @__PURE__ */ r.jsx(Ce, { name: "stop_circle" })
          }
        ) : null,
        o.source === "local" && p.id !== a.runId ? /* @__PURE__ */ r.jsx(
          "button",
          {
            type: "button",
            className: Be.icon,
            "aria-label": `Forget ${p.prompt || p.id}`,
            onClick: () => a.forget(p.id),
            children: /* @__PURE__ */ r.jsx(Ce, { name: "close" })
          }
        ) : null
      ] }),
      d.includes(p.id) ? /* @__PURE__ */ r.jsx(OE, { row: p, refresh: o.refresh, onClose: () => v(p.id) }) : null
    ] }, p.id)) })
  ] });
}
function OE({ row: a, refresh: i, onClose: c }) {
  const { id: o } = a, d = j.useCallback(async () => {
    try {
      return await mt.cancel(o), i(), null;
    } catch (p) {
      return ql(p);
    }
  }, [o, i]), h = Dv(d, a.live), { open: g, state: v } = h;
  return j.useEffect(() => g(), [g]), j.useEffect(() => {
    a.live || c();
  }, [a.live, c]), v.phase === "idle" ? null : /* @__PURE__ */ r.jsx(
    Ov,
    {
      keptClock: a.completed > 0 ? zp(a.completed, a.segments, a.seconds) : null,
      state: v,
      onStop: () => void h.stop(),
      onKeep: () => {
        h.keep(), c();
      }
    }
  );
}
function DE({ row: a, current: i, now: c, onOpen: o }) {
  const d = i || a.missing, h = [
    i ? "watching" : null,
    vE(a),
    a.seconds > 0 ? `${Math.round(a.seconds)} s` : null,
    GS(a.createdAt, c)
  ];
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      className: SE,
      "aria-current": i,
      "aria-disabled": d,
      title: a.legacy ? "Rendered by the legacy LTX-2.3 path: view only" : void 0,
      onClick: d ? void 0 : o,
      children: [
        a.thumb ? /* @__PURE__ */ r.jsx("img", { className: ip, src: a.thumb, alt: "", width: 40, height: 28, loading: "lazy" }) : /* @__PURE__ */ r.jsx("span", { className: ip, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx(Ce, { name: "movie" }) }),
        /* @__PURE__ */ r.jsxs("span", { className: _E, children: [
          /* @__PURE__ */ r.jsx("span", { className: NE, children: a.prompt || "Untitled render" }),
          /* @__PURE__ */ r.jsx("span", { className: jE, children: h.filter(Boolean).join(" · ") })
        ] })
      ]
    }
  );
}
var zE = "_6rufpa0", wE = "_6rufpa1", UE = "_6rufpa2", LE = "_6rufpa3", BE = "_6rufpa4", HE = "_6rufpa5", qE = "_6rufpa6", kE = "_6rufpa7", GE = "_6rufpa8", YE = "_6rufpa9", XE = "_6rufpaa", $E = "_6rufpab", VE = "_6rufpac", QE = "_6rufpad", ZE = "_6rufpae", KE = "_6rufpaf", FE = "_6rufpag", JE = "_6rufpai _6rufpah", zv = "_6rufpaj _6rufpah", IE = "_6rufpak", WE = { idle: "_6rufpal", running: "_6rufpam", ok: "_6rufpan", failed: "_6rufpao" }, PE = "_6rufpap", e2 = "_6rufpaq", t2 = "_6rufpar", n2 = "_6rufpas", l2 = "_6rufpat", a2 = "_6rufpau", i2 = "_6rufpav", s2 = "_6rufpaw", u2 = "_6rufpax";
const c2 = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser"
};
function r2(a, i) {
  const c = hl(a.segments).map((o) => o.seconds);
  return eN(i, a.segment_count, Io(c, i));
}
function o2(a) {
  const { run: i, studioRun: c, resumeIndex: o, notify: d, onToggleNotify: h, onFocusMonitor: g } = a, v = At(i.status), p = j.useRef(null), y = Dv(c.cancel, !v);
  if (y.state.phase !== "idle" && !v)
    return /* @__PURE__ */ r.jsx(
      Ov,
      {
        keptClock: i.completed_segments > 0 ? Io(hl(i.segments).map((N) => N.seconds), i.completed_segments) : null,
        state: y.state,
        onStop: async () => {
          await y.stop() && g();
        },
        onKeep: () => {
          y.keep(), requestAnimationFrame(() => p.current?.focus());
        }
      }
    );
  const x = c.resumingIndex !== null, T = !v && d !== "unsupported";
  return o === null && v ? null : /* @__PURE__ */ r.jsxs("div", { className: af, children: [
    o !== null ? /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Be.write,
        "aria-disabled": x,
        "aria-busy": x,
        onClick: x ? void 0 : () => void c.resume(o).then(g),
        children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "play_arrow" }),
          x ? "Resuming…" : r2(i, o)
        ]
      }
    ) : null,
    v ? null : /* @__PURE__ */ r.jsxs("button", { ref: p, type: "button", className: Be.danger, onClick: y.open, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "stop_circle" }),
      "Cancel render…"
    ] }),
    T ? /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        className: Be.quiet,
        "aria-pressed": d === "on",
        "aria-disabled": d === "blocked",
        onClick: d === "blocked" ? void 0 : h,
        children: [
          /* @__PURE__ */ r.jsx(Ce, { name: d === "on" ? "notifications_active" : "notifications" }),
          c2[d]
        ]
      }
    ) : null
  ] });
}
function f2({ run: a, recent: i, onReuseSeed: c, onLoadSettings: o }) {
  const d = i?.seconds || a.planned_duration_seconds || a.requested_duration_seconds, h = i?.frame ?? { width: a.width, height: a.height }, g = i?.seed ?? a.request?.seed ?? null, v = i?.prompt || a.request?.prompt || "";
  return /* @__PURE__ */ r.jsxs("div", { className: KN, children: [
    i?.thumb ? /* @__PURE__ */ r.jsx("img", { className: Pg, src: i.thumb, alt: "", width: 56, height: 40 }) : /* @__PURE__ */ r.jsx("span", { className: Pg, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx(Ce, { name: "image" }) }),
    /* @__PURE__ */ r.jsxs("div", { className: FN, children: [
      /* @__PURE__ */ r.jsx("p", { className: JN, title: v || void 0, children: v || "Prompt not recorded for this run" }),
      /* @__PURE__ */ r.jsxs("span", { className: IN, children: [
        /* @__PURE__ */ r.jsx("span", { children: wu(d) }),
        /* @__PURE__ */ r.jsx("span", { children: `${h.width}×${h.height}` }),
        g !== null ? /* @__PURE__ */ r.jsx("span", { children: `seed ${g}` }) : null,
        g !== null && c ? /* @__PURE__ */ r.jsx("button", { type: "button", className: ep, onClick: () => c(g), children: "Reuse this seed" }) : null,
        o ? /* @__PURE__ */ r.jsx("button", { type: "button", className: ep, onClick: o, children: "Load settings" }) : null
      ] })
    ] })
  ] });
}
const sp = 8;
function d2(a, i) {
  j.useEffect(() => {
    const c = a.current;
    if (!c || i === null) return;
    const o = c.querySelector(`[data-seg="${i}"]`);
    if (!o) return;
    const d = c.getBoundingClientRect(), h = o.getBoundingClientRect();
    h.top < d.top ? c.scrollTop -= d.top - h.top + sp : h.bottom > d.bottom && (c.scrollTop += h.bottom - d.bottom + sp);
  }, [a, i]);
}
function m2({ url: a, label: i }) {
  const [c, o] = j.useState(!1);
  return c ? /* @__PURE__ */ r.jsx("span", { className: zv, title: "Tail frame unavailable", "aria-hidden": "true" }) : /* @__PURE__ */ r.jsx(
    "img",
    {
      className: JE,
      src: a,
      alt: i,
      title: i,
      width: 64,
      height: 36,
      loading: "lazy",
      decoding: "async",
      onError: () => o(!0)
    }
  );
}
function h2({ segments: a, resumeIndex: i, resumingIndex: c, focusIndex: o, onResume: d }) {
  const h = j.useRef(null);
  d2(h, o);
  const g = hl(a);
  return /* @__PURE__ */ r.jsx("ol", { ref: h, className: KE, "aria-label": "Time ranges", children: a.map((v) => {
    const p = g[v.index], y = lf(v.status), x = v.index === i, T = sN(v);
    return /* @__PURE__ */ r.jsxs("li", { "data-seg": v.index, className: `${FE} ${WE[y]}`, children: [
      /* @__PURE__ */ r.jsx("span", { className: gl[y], "aria-hidden": "true" }),
      T ? /* @__PURE__ */ r.jsx(m2, { url: T, label: `Last frame of ${p?.label ?? "this range"}` }, T) : /* @__PURE__ */ r.jsx("span", { className: zv, "aria-hidden": "true" }),
      /* @__PURE__ */ r.jsx("span", { className: `${ut} ${PE}`, "aria-label": p?.ariaLabel, children: p?.label }),
      /* @__PURE__ */ r.jsx("span", { className: e2, children: v.status.replace(/_/g, " ") }),
      x ? /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          className: Be.ghost,
          "aria-disabled": c !== null,
          "aria-busy": c === v.index,
          onClick: c !== null ? void 0 : () => d(v.index),
          children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "play_arrow" }),
            c === v.index ? "Resuming…" : `Resume from ${p?.startLabel}`
          ]
        }
      ) : null
    ] }, v.index);
  }) });
}
function g2({ artifactId: a, fileName: i, spec: c, finished: o, notices: d = [] }) {
  const h = vp(a);
  return /* @__PURE__ */ r.jsxs("figure", { className: t2, children: [
    d.length > 0 ? /* @__PURE__ */ r.jsx("div", { className: IE, children: d.map((g) => /* @__PURE__ */ r.jsx(Gl, { tone: "warn", children: g }, g)) }) : null,
    /* @__PURE__ */ r.jsx(
      "video",
      {
        className: n2,
        style: { aspectRatio: `${c.width} / ${c.height}` },
        src: h,
        controls: !0,
        preload: "metadata",
        playsInline: !0
      }
    ),
    /* @__PURE__ */ r.jsxs("figcaption", { className: l2, children: [
      /* @__PURE__ */ r.jsxs("span", { className: a2, children: [
        /* @__PURE__ */ r.jsx("span", { className: `${ut} ${s2}`, children: i }),
        /* @__PURE__ */ r.jsx("span", { className: `${ut} ${i2}`, children: [`${c.width}×${c.height} · ${c.fps} fps`, o].filter(Boolean).join(" · ") })
      ] }),
      /* @__PURE__ */ r.jsxs("a", { className: Be.accent, href: h, download: i, children: [
        /* @__PURE__ */ r.jsx(Ce, { name: "download" }),
        "Download MP4"
      ] })
    ] })
  ] });
}
function p2(a) {
  const i = a.completed_at ? Date.parse(a.completed_at) : Number.NaN;
  if (!Number.isFinite(i)) return null;
  const c = fN(a), o = `finished ${Bu(i, 0)}`;
  return c === null ? o : `${o} · took ${ln(c / 6e4)}`;
}
function v2(a, i, c) {
  const o = i[i.length - 1]?.endS ?? 0;
  if (a.status === "completed") return { label: "length", value: `${Math.round(o)} s` };
  const d = c ?? Zi(a)?.index ?? a.completed_segments, h = i[d]?.label ?? "finishing";
  return { label: At(a.status) ? "stopped at" : "now", value: h };
}
function y2(a, i) {
  const c = new Map(a.segments.map((o) => [o.index, lf(o.status)]));
  return i.map((o) => {
    const d = c.get(o.index);
    return d === "ok" ? "done" : d === "running" ? "running" : "pending";
  });
}
function b2(a) {
  const { run: i, studioRun: c, estimate: o, signals: d, onFocusMonitor: h, onReuseSeed: g } = a, v = At(i.status), p = qu(!v), y = Zi(i), x = aN(y, p), T = Sv(i, p, o.segmentMs, o.finishingMs), N = Nv(i), w = _v(i).map((q) => iN(q, i)), H = cN(i, c.current?.output), O = i.status === "completed" && i.final_artifact_id ? i.final_artifact_id : null, $ = Da(i), K = Math.max(0, Math.min(100, i.progress_percent)), Y = hl(i.segments), F = v2(i, Y, $);
  return /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    /* @__PURE__ */ r.jsx(
      f2,
      {
        run: i,
        recent: c.current,
        onReuseSeed: v ? g : void 0,
        onLoadSettings: a.onLoadSettings
      }
    ),
    /* @__PURE__ */ r.jsxs("div", { className: kE, "aria-live": "polite", children: [
      /* @__PURE__ */ r.jsxs("span", { className: Yi, children: [
        /* @__PURE__ */ r.jsx("span", { className: gl[x2(i.status)], "aria-hidden": "true" }),
        i.status.replace(/_/g, " ")
      ] }),
      i.restart_count > 0 ? /* @__PURE__ */ r.jsx("span", { className: Yi, children: `recovered ×${i.restart_count} (VRAM)` }) : null
    ] }),
    i.restart_count > 0 ? /* @__PURE__ */ r.jsxs("p", { className: Ev, children: [
      `The VRAM supervisor restarted the chain ${i.restart_count} of ${i.max_restart_count || i.restart_count} allowed times`,
      i.last_breach_reason ? `: ${i.last_breach_reason}` : "."
    ] }) : null,
    /* @__PURE__ */ r.jsxs("div", { className: GE, children: [
      /* @__PURE__ */ r.jsx("span", { className: YE, children: F.label }),
      /* @__PURE__ */ r.jsx("span", { className: `${XE} ${$E}`, children: F.value })
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: `${ut} ${VE}`, children: [
      N ? `step ${N.step}/${N.total}` : null,
      x !== null ? `${dj(x)} in this range` : null,
      T !== null ? dv(T, p) : null,
      `${O ? "delivered " : ""}${H.width}×${H.height} · ${H.fps} fps`
    ].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ r.jsx("progress", { className: Oa, "aria-label": "Render progress", max: 100, value: Math.round(K) }),
    /* @__PURE__ */ r.jsx("div", { className: QE, "aria-hidden": "true", children: /* @__PURE__ */ r.jsx("span", { className: ZE, style: { width: `${Math.max(2, K)}%` } }) }),
    /* @__PURE__ */ r.jsx(cv, { ranges: Y, states: y2(i, Y) }),
    i.error_code ? /* @__PURE__ */ r.jsxs(Gl, { tone: "error", children: [
      /* @__PURE__ */ r.jsx("strong", { className: ut, children: i.error_code }),
      " ",
      i.error_message ?? ""
    ] }) : null,
    /* @__PURE__ */ r.jsx(
      o2,
      {
        run: i,
        studioRun: c,
        resumeIndex: $,
        notify: d.notify,
        onToggleNotify: d.toggleNotify,
        onFocusMonitor: h
      }
    ),
    O ? /* @__PURE__ */ r.jsx(
      g2,
      {
        artifactId: O,
        fileName: oj(c.current, O),
        spec: H,
        finished: p2(i),
        notices: w
      }
    ) : w.map((q) => /* @__PURE__ */ r.jsx(Gl, { tone: "warn", children: q }, q)),
    /* @__PURE__ */ r.jsx(
      h2,
      {
        segments: i.segments,
        resumeIndex: $,
        resumingIndex: c.resumingIndex,
        focusIndex: $ ?? y?.index ?? null,
        onResume: (q) => void c.resume(q).then(h)
      }
    ),
    v ? /* @__PURE__ */ r.jsx("div", { className: u2, children: /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.quiet, onClick: c.dismiss, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "close" }),
      "Clear monitor"
    ] }) }) : null
  ] });
}
function x2(a) {
  if (a === "cancelled") return "idle";
  const i = lf(a);
  return i === "idle" && !At(a) ? "running" : i;
}
function S2(a) {
  const { studioRun: i, plannedSegments: c, headingRef: o } = a, { run: d, runId: h, error: g } = i, v = j.useId();
  return /* @__PURE__ */ r.jsxs("aside", { className: zE, "aria-labelledby": v, children: [
    /* @__PURE__ */ r.jsxs("div", { className: wE, children: [
      /* @__PURE__ */ r.jsx("h2", { id: v, ref: o, tabIndex: -1, className: `${Ca} ${ZN}`, children: "Render monitor" }),
      h ? /* @__PURE__ */ r.jsx("span", { className: `${ut} ${UE}`, children: h }) : null
    ] }),
    d ? /* @__PURE__ */ r.jsx(
      b2,
      {
        run: d,
        studioRun: i,
        estimate: a.estimate,
        signals: a.signals,
        onFocusMonitor: a.onFocusMonitor,
        onReuseSeed: a.onReuseSeed,
        onLoadSettings: a.onLoadSettings
      }
    ) : /* @__PURE__ */ r.jsx(
      N2,
      {
        plannedSegments: c,
        carry: Zp(a.joinMode, a.contextFrames),
        loading: h !== null && g === null
      }
    ),
    g ? /* @__PURE__ */ r.jsx(Gl, { tone: "error", children: g }) : null,
    h && !d && g ? /* @__PURE__ */ r.jsx("button", { type: "button", className: Be.ghost, onClick: i.dismiss, children: "Clear" }) : null
  ] });
}
function _2(a, i) {
  return a <= 1 ? "The next run renders one 5 s range." : `The next run renders in 5 s ranges, each ${i}.`;
}
function N2({ plannedSegments: a, carry: i, loading: c }) {
  return /* @__PURE__ */ r.jsxs("div", { className: LE, children: [
    /* @__PURE__ */ r.jsx("div", { className: BE, "aria-hidden": "true", children: Array.from({ length: a }, (o, d) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
      /* @__PURE__ */ r.jsx("span", { className: HE }, d)
    )) }),
    /* @__PURE__ */ r.jsx("p", { className: qE, children: c ? "Reconnecting to the last render…" : "Nothing rendering" }),
    /* @__PURE__ */ r.jsx("p", { className: Mt, children: c ? "Fetching its status from the host." : _2(a, i) })
  ] });
}
var j2 = "ozeyh60", E2 = "ozeyh61";
function T2(a, i, c) {
  const o = hl(a.segments), d = Da(a);
  if (d !== null && Hu(d, a.segment_count)) return `${a.status} · every range done · finish available`;
  if (d !== null) return `${a.status} at ${o[d]?.label ?? ""} · resumable`;
  const h = Nv(a), g = Sv(a, i, c.segmentMs, c.finishingMs);
  return [
    a.segment_count > 0 && a.completed_segments >= a.segment_count ? "finishing" : o[Zi(a)?.index ?? a.completed_segments]?.label,
    h ? `step ${h.step}/${h.total}` : null,
    g !== null ? dv(g, i) : a.status.replace(/_/g, " ")
  ].filter(Boolean).join(" · ");
}
function R2({ run: a, estimate: i, onView: c }) {
  const o = a !== void 0 && !At(a.status), d = qu(o);
  return !a || !(o || Da(a) !== null) ? null : /* @__PURE__ */ r.jsxs("div", { className: j2, children: [
    /* @__PURE__ */ r.jsx("span", { className: gl[o ? "running" : "failed"], "aria-hidden": "true" }),
    /* @__PURE__ */ r.jsx("span", { className: E2, children: T2(a, d, i) }),
    /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.ghost, onClick: c, children: [
      /* @__PURE__ */ r.jsx(Ce, { name: "south" }),
      "View"
    ] })
  ] });
}
const M2 = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" }
];
function A2(a, i) {
  return a === "new" ? `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${i}).` : "The same seed with the same settings reproduces the same shot.";
}
function C2({ value: a, onChange: i }) {
  const c = j.useId(), o = j.useId(), [d, h] = j.useState(String(a.seed));
  j.useEffect(() => h(String(a.seed)), [a.seed]);
  const g = vx(d), v = g === null, p = a.seedMode === "new", y = () => {
    g === null ? h(String(a.seed)) : g !== a.seed && i({ seed: g });
  };
  return /* @__PURE__ */ r.jsxs("div", { className: AN, children: [
    /* @__PURE__ */ r.jsxs("div", { className: on, children: [
      /* @__PURE__ */ r.jsx("label", { className: ht, htmlFor: c, children: "Seed" }),
      /* @__PURE__ */ r.jsxs("div", { className: nS, children: [
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: c,
            className: `${sv} ${CN}`,
            type: "text",
            inputMode: "numeric",
            autoComplete: "off",
            value: d,
            disabled: p,
            "aria-invalid": v,
            "aria-describedby": o,
            onChange: (x) => h(x.target.value),
            onBlur: y,
            onKeyDown: (x) => {
              x.key === "Enter" && y();
            }
          }
        ),
        /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            className: Be.ghost,
            disabled: p,
            onClick: () => i({ seed: Wp() }),
            children: [
              /* @__PURE__ */ r.jsx(Ce, { name: "casino" }),
              "Randomize"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: on, children: [
      /* @__PURE__ */ r.jsx("span", { className: ht, children: "Each render" }),
      /* @__PURE__ */ r.jsx(
        Gt,
        {
          label: "Seed for each render",
          options: M2,
          value: a.seedMode,
          onChange: (x) => i({ seedMode: x })
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx("p", { id: o, className: v && !p ? DN : ON, children: v && !p ? `Use a whole number from 0 to ${Lu}.` : A2(a.seedMode, a.seed) })
  ] });
}
var O2 = "_1qpxnsx0", D2 = "_1qpxnsx1", z2 = "_1qpxnsx2", w2 = "_1qpxnsx3", U2 = "_1qpxnsx4", L2 = "_1qpxnsx5", B2 = "_1qpxnsx6", H2 = "_1qpxnsx7", q2 = "_1qpxnsx8", k2 = "_1qpxnsx9";
const wv = "nexus.ltx23.studio.source", G2 = 480;
function ku(a) {
  if (a === null) return null;
  try {
    const i = globalThis.localStorage?.getItem(wv), c = i ? JSON.parse(i) : null;
    return c?.artifactId === a && typeof c.dataUrl == "string" ? c : null;
  } catch {
    return null;
  }
}
function Y2(a) {
  try {
    globalThis.localStorage?.setItem(wv, JSON.stringify(a));
  } catch {
  }
}
async function X2(a) {
  const i = await createImageBitmap(a), c = Math.min(1, G2 / Math.max(i.width, i.height)), o = document.createElement("canvas");
  o.width = Math.max(1, Math.round(i.width * c)), o.height = Math.max(1, Math.round(i.height * c)), o.getContext("2d")?.drawImage(i, 0, 0, o.width, o.height);
  const d = { dataUrl: o.toDataURL("image/jpeg", 0.82), width: i.width, height: i.height };
  return i.close(), d;
}
function $2(a, i) {
  return new Promise((c) => {
    const o = new Image();
    o.onload = () => {
      const d = Math.min(1, i / Math.max(o.naturalWidth, o.naturalHeight, 1)), h = document.createElement("canvas");
      h.width = Math.max(1, Math.round(o.naturalWidth * d)), h.height = Math.max(1, Math.round(o.naturalHeight * d));
      const g = h.getContext("2d");
      if (!g) return c(null);
      g.drawImage(o, 0, 0, h.width, h.height), c(h.toDataURL("image/jpeg", 0.72));
    }, o.onerror = () => c(null), o.src = a;
  });
}
function V2({ artifactId: a, onChange: i, onDims: c }) {
  const o = j.useId(), d = j.useRef(null), [h, g] = j.useState(() => ku(a)), [v, p] = j.useState(!1), [y, x] = j.useState(null), [T, N] = j.useState(!1), [w, H] = j.useState(null), O = j.useCallback(
    async (G) => {
      const te = T_(G);
      if (te !== null) {
        x(te);
        return;
      }
      p(!0), x(null);
      try {
        const [I, fe] = await Promise.all([X2(G), mt.uploadInputImage(G)]), V = { ...I, artifactId: fe.artifact_id, fileName: G.name };
        Y2(V), g(V), i(fe.artifact_id, { width: I.width, height: I.height });
      } catch (I) {
        x(I instanceof Error ? I.message : String(I));
      } finally {
        p(!1);
      }
    },
    [i]
  );
  j.useEffect(() => {
    const G = (te) => {
      if (v || R_(te)) return;
      const fe = [...te.clipboardData?.items ?? []].find(
        (V) => V.kind === "file" && V.type.startsWith("image/")
      )?.getAsFile();
      fe && (te.preventDefault(), O(fe));
    };
    return window.addEventListener("paste", G), () => window.removeEventListener("paste", G);
  }, [O, v]);
  const $ = (G) => {
    G.preventDefault(), N(!1);
    const te = G.dataTransfer.files?.[0];
    te && O(te);
  }, K = h !== null && h.artifactId === a ? h : null, Y = w?.artifactId === a ? w : null, F = a && !K && !Y?.failed ? Vo(a) : null, q = K?.dataUrl ?? F, P = K ?? Y?.dims ?? null, ae = () => d.current?.click();
  return /* @__PURE__ */ r.jsxs(Qi, { index: "01", title: "Source", children: [
    /* @__PURE__ */ r.jsx(
      "input",
      {
        ref: d,
        id: o,
        className: Oa,
        type: "file",
        tabIndex: -1,
        accept: Au.join(","),
        onChange: (G) => {
          const te = G.target.files?.[0];
          G.target.value = "", te && O(te);
        }
      }
    ),
    /* @__PURE__ */ r.jsxs("div", { className: O2, children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: `${D2} ${q ? "" : z2} ${T ? w2 : ""}`,
          onClick: ae,
          onDragOver: (G) => {
            G.preventDefault(), N(!0);
          },
          onDragLeave: () => N(!1),
          onDrop: $,
          "aria-busy": v,
          "aria-label": a ? "Replace source image" : "Upload source image",
          children: q && a ? /* @__PURE__ */ r.jsx(
            "img",
            {
              className: U2,
              src: q,
              alt: "",
              onLoad: (G) => {
                if (K) return;
                const te = { width: G.currentTarget.naturalWidth, height: G.currentTarget.naturalHeight };
                H({ artifactId: a, dims: te, failed: !1 }), c?.(te);
              },
              onError: () => H({ artifactId: a, dims: null, failed: !0 })
            }
          ) : /* @__PURE__ */ r.jsxs("span", { className: L2, children: [
            /* @__PURE__ */ r.jsx(Ce, { name: a ? "image" : "add_photo_alternate" }),
            /* @__PURE__ */ r.jsx("strong", { children: A_(v, T, a) }),
            /* @__PURE__ */ r.jsx("span", { className: B2, children: "PNG · JPEG · WEBP · drop, paste or click" })
          ] })
        }
      ),
      a ? /* @__PURE__ */ r.jsxs("div", { className: H2, children: [
        /* @__PURE__ */ r.jsxs("span", { className: `${ut} ${q2}`, children: [
          K ? K.fileName : a,
          P ? ` · ${P.width}×${P.height}` : ""
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: k2, children: [
          /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.ghost, onClick: ae, children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "image" }),
            "Replace image"
          ] }),
          /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.quiet, onClick: () => i(null, null), children: [
            /* @__PURE__ */ r.jsx(Ce, { name: "close" }),
            "Remove"
          ] })
        ] })
      ] }) : null
    ] }),
    y ? /* @__PURE__ */ r.jsx(Gl, { tone: "error", children: y }) : null
  ] });
}
function Q2({ readiness: a, joinMode: i, contextFrames: c, viewSwitch: o }) {
  return /* @__PURE__ */ r.jsxs("header", { className: jj, children: [
    /* @__PURE__ */ r.jsxs("div", { className: Ej, children: [
      /* @__PURE__ */ r.jsx("span", { className: Ca, children: "nexus.video.ltx23 · long image-to-video" }),
      o
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Tj, children: [
      /* @__PURE__ */ r.jsxs("h1", { className: Rj, children: [
        "LTX-2.5 Long I2V ",
        /* @__PURE__ */ r.jsx("span", { className: Mj, children: "Studio" })
      ] }),
      /* @__PURE__ */ r.jsxs("p", { className: Aj, children: [
        "One source image, one direction, chained into a single shot in ",
        wn,
        " s ranges, each",
        " ",
        Zp(i, c),
        ", rendered with the recommended LTX-2.5 recipe tuned for smooth long shots."
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(kj, { readiness: a })
  ] });
}
const Uv = "LTX studio", Lv = "nexus.ltx23.studio.notify";
function Go() {
  return typeof Notification > "u" ? null : Notification;
}
function Z2() {
  try {
    return globalThis.localStorage?.getItem(Lv) === "1";
  } catch {
    return !1;
  }
}
function up(a) {
  try {
    globalThis.localStorage?.setItem(Lv, a ? "1" : "0");
  } catch {
    return;
  }
}
function cp(a) {
  const i = Go();
  return i ? i.permission === "denied" ? "blocked" : a && i.permission === "granted" ? "on" : "off" : "unsupported";
}
function K2(a) {
  const i = j.useRef(null);
  j.useEffect(() => {
    i.current === null && (i.current = document.title), document.title = a ? jv(a, Uv) : i.current;
  }, [a]), j.useEffect(
    () => () => {
      i.current !== null && (document.title = i.current);
    },
    []
  );
}
function F2(a, i) {
  K2(a);
  const [c, o] = j.useState(Z2), [, d] = j.useState(0), h = j.useRef(null);
  j.useEffect(() => {
    const v = h.current?.id === a?.id ? h.current?.status : void 0;
    if (h.current = a ? { id: a.id, status: a.status } : null, !a || !oN(v, a.status) || cp(c) !== "on") return;
    const p = Go();
    p && new p(`${jv(a, Uv)}`, { body: i, tag: `ltx25-${a.id}` });
  }, [a, c, i]);
  const g = j.useCallback(() => {
    const v = Go();
    if (v) {
      if (c && v.permission === "granted") {
        up(!1), o(!1);
        return;
      }
      v.requestPermission().then((p) => {
        const y = p === "granted";
        up(y), o(y), d((x) => x + 1);
      });
    }
  }, [c]);
  return { notify: cp(c), toggleNotify: g };
}
const J2 = "Rendered by the legacy LTX-2.3 path, so it is view only here.", I2 = "This run did not record its settings, so the form was left as it was.";
function Bv(a) {
  return a.runtime_profile && !Po(a.runtime_profile) ? J2 : a.request ? null : I2;
}
function W2(a, i, c, o) {
  const [d, h] = j.useState(null), [g, v] = j.useState(null);
  j.useEffect(() => {
    if (!d || !a || a.id !== d) return;
    h(null);
    const y = Bv(a), x = a.request?.prompt ?? "";
    if (y || !a.request) {
      v({ runId: a.id, prompt: x, previous: null, failure: y });
      return;
    }
    const T = { ...a.request, width: a.request.width ?? a.width, height: a.request.height ?? a.height };
    v({ runId: a.id, prompt: x, previous: { state: i, dims: c }, failure: null }), o(Zx(T, i), null);
  }, [d, a, i, c, o]);
  const p = j.useCallback(() => {
    g?.previous && o(g.previous.state, g.previous.dims), v(null);
  }, [g, o]);
  return { notice: g, request: h, undo: p, dismiss: () => v(null) };
}
function P2() {
  const [a, i] = j.useState(() => cj());
  j.useEffect(() => rj(a), [a]);
  const c = j.useCallback((h) => i((g) => aj(g, h)), []), o = j.useCallback(
    (h, g) => i((v) => sj(v, h, g)),
    []
  ), d = j.useCallback((h) => i((g) => uj(g, h)), []);
  return { list: a, record: c, patch: o, forget: d };
}
const eT = 15e3, tT = 96;
function nT() {
  const [a, i] = j.useState(dN), [c, o] = j.useState(!1), [d, h] = j.useState(null), g = j.useRef(!1), [v, p] = j.useState(null), [y, x] = j.useState(0), T = P2(), { data: N, error: w, mutate: H } = Un(
    P_(a, y),
    () => mt.getRender(a ?? ""),
    { refreshInterval: W_, revalidateOnFocus: !1, keepPreviousData: !0 }
  ), O = N && N.id === a ? N : void 0, $ = O?.segment_count;
  j.useEffect(() => mN(a), [a]), j.useEffect(() => {
    if (d === null) return;
    if (O && !At(O.status)) {
      g.current = !1, h(null);
      return;
    }
    const fe = window.setTimeout(() => {
      g.current = !1, h(null);
    }, eT);
    return () => window.clearTimeout(fe);
  }, [O, d]);
  const { record: K, patch: Y, list: F } = T;
  j.useEffect(() => {
    O && O.id === a && !F.some((fe) => fe.id === O.id) && K(ij(O));
  }, [O, a, F, K]);
  const q = j.useCallback(
    async (fe, V) => {
      o(!0), p(null);
      try {
        const me = await mt.createRender(fe), { thumbSource: Fe, ...ne } = V;
        return K({ ...ne, prompt: sf(ne.prompt), id: me.id, createdAt: (/* @__PURE__ */ new Date()).toISOString(), thumb: null }), i(me.id), Fe && $2(Fe, tT).then((Ne) => Ne && Y(me.id, { thumb: Ne })), !0;
      } catch (me) {
        return p(`Could not start the render: ${ql(me)}`), !1;
      } finally {
        o(!1);
      }
    },
    [K, Y]
  ), P = j.useCallback(async () => {
    if (!a) return "No render is being watched.";
    p(null);
    try {
      return await mt.cancel(a), H(), null;
    } catch (fe) {
      return ql(fe);
    }
  }, [a, H]), ae = j.useCallback(
    async (fe) => {
      if (!(!a || g.current)) {
        g.current = !0, h(fe), p(null);
        try {
          await mt.retrySegment(a, fe), x((V) => V + 1);
        } catch (V) {
          const me = $ !== void 0 && Hu(fe, $);
          me && ql(V).startsWith("409") ? p(tN) : p(`${me ? "Finish" : "Resume"} failed: ${ql(V)}`), g.current = !1, h(null);
        }
      }
    },
    [a, $]
  ), G = j.useCallback((fe) => {
    g.current = !1, h(null), p(null), i(fe), x((V) => V + 1);
  }, []), te = j.useCallback(() => {
    i(null), p(null);
  }, []), I = w && !O ? `Could not load render ${a}: ${ql(w)}` : null;
  return {
    runId: a,
    run: O,
    current: F.find((fe) => fe.id === a) ?? null,
    recent: F,
    submitting: c,
    resumingIndex: d,
    error: v ?? I,
    busy: c || a !== null && (O === void 0 ? !w : !At(O.status)),
    submit: q,
    cancel: P,
    resume: ae,
    attach: G,
    forget: T.forget,
    dismiss: te
  };
}
const lT = 6e4;
function uf(a) {
  return (a.low + a.high) / 2 * lT;
}
function Hv(a, i) {
  return a > 0 ? uf(i) / a : 0;
}
function aT(a, i) {
  const c = Vi(a.durationSeconds), o = Zo(a.aspect, a.tier, i, a.customRatio), d = Jp(a, o), h = d.upscaled, g = Bp(c.segmentCount, {
    weightedSegments: c.weightedSegments,
    rife: a.rife,
    upscale: h,
    frame: o,
    delivered: { width: d.width, height: d.height },
    outputFps: a.outputFps,
    upscaleTarget: a.upscaleTarget,
    joinMode: a.joinMode
  }), v = [
    wu(c.actualSeconds),
    `${d.width}×${d.height} @ ${d.fps} fps${o.tier === "draft" ? " draft" : ""}`
  ].join(" · ");
  return {
    plan: c,
    frame: o,
    spec: d,
    phases: g,
    eta: g.total,
    extendCost: ex(c.segmentCount, o),
    upscaleOn: h,
    segmentMs: Hv(c.segmentCount, g.segments),
    finishingMs: uf(g.finishing),
    summary: v
  };
}
const iT = 2160;
function sT(a, i) {
  const c = i?.frame ?? { width: a.width, height: a.height }, o = i?.output ?? { width: a.width, height: a.height, fps: a.output_fps }, d = o.width !== c.width || o.height !== c.height, h = hl(a.segments ?? []), g = h.length === a.segment_count ? Dp(h) : a.segment_count, v = Bp(a.segment_count, {
    weightedSegments: g,
    rife: o.fps > ml,
    upscale: d,
    frame: c,
    delivered: { width: o.width, height: o.height },
    outputFps: o.fps,
    upscaleTarget: Math.min(o.width, o.height) >= iT ? "2160p" : "1080p",
    joinMode: a.request?.advanced?.join_mode ?? Wo
  });
  return { segmentMs: Hv(a.segment_count, v.segments), finishingMs: uf(v.finishing) };
}
function uT(a, i, c) {
  const o = [];
  return c ? ["Rendering · edits here apply to the next render"] : (a.imageArtifactId || o.push("Add a source image to generate"), a.prompt.trim() || o.push("Write a prompt"), i === "missing" && o.push("Install the runtime"), i === "installing" && o.push("Runtime is installing"), o);
}
function cT(a, i) {
  return a === "degraded" ? `Runtime reports: ${i || "unhealthy"}. The render may fail.` : a === "unknown" ? "Runtime status unavailable. The render may fail to start." : null;
}
function rT(a, i, c, o) {
  const d = uN(a);
  if (i || !a || d.kind !== "resume") return null;
  const h = c === "missing" ? "Install the runtime to resume" : c === "installing" ? "Runtime is installing" : null, g = hl(a.segments), v = g[d.index]?.label ?? "";
  return {
    index: d.index,
    finalize: Hu(d.index, a.segment_count),
    finished: a.completed_segments,
    from: Io(g.map((p) => p.seconds), d.index),
    range: v,
    pending: o !== null,
    blocked: h
  };
}
const oT = 3e4;
function fT(a) {
  return a === null ? null : ku(a)?.dataUrl ?? Vo(a);
}
function dT(a) {
  const i = ku(a);
  return i ? { width: i.width, height: i.height } : null;
}
function mT({ viewSwitch: a }) {
  const [i, c] = j.useState(() => Lx()), [o, d] = j.useState(() => dT(i.imageArtifactId)), h = Bj(), g = nT(), v = F2(g.run, g.current?.prompt || "LTX-2.5 render"), p = j.useRef(null), y = qu(!0, oT), [x, T] = j.useState(null);
  j.useEffect(() => Bx(i), [i]);
  const N = j.useCallback((ne) => c((Ne) => ({ ...Ne, ...ne })), []), w = j.useCallback((ne, Ne) => {
    c(ne), d(Ne);
  }, []), H = W2(g.run, i, o, w), { attach: O } = g, { request: $ } = H, K = j.useCallback(
    (ne) => {
      O(ne.id), ne.legacy || $(ne.id);
    },
    [O, $]
  ), Y = g.run, F = Y && !Bv(Y) ? () => $(Y.id) : void 0, q = aT(i, o), { frame: P, spec: ae } = q, G = j.useMemo(() => fT(i.imageArtifactId), [i.imageArtifactId]), te = [...uT(i, h.state, g.busy), ...x ? [x] : []], I = rT(g.run, g.busy, h.state, g.resumingIndex), fe = g.run ? sT(g.run, g.current) : { segmentMs: q.segmentMs, finishingMs: q.finishingMs }, V = j.useCallback((ne) => {
    const Ne = p.current;
    Ne && (Ne.focus({ preventScroll: !0 }), ne && Ne.scrollIntoView({ block: "start", behavior: "smooth" }));
  }, []), me = j.useCallback(async () => {
    if (te.length > 0 || g.submitting) return;
    const ne = yx(i);
    ne !== i.seed && N({ seed: ne });
    const { plan: Ne } = q;
    await g.submit(zx({ ...i, seed: ne }, o), {
      prompt: i.prompt,
      seconds: Ne.actualSeconds,
      frame: { width: P.width, height: P.height },
      output: { width: ae.width, height: ae.height, fps: ae.fps },
      seed: ne,
      thumbSource: ku(i.imageArtifactId)?.dataUrl ?? null
    }) && V(!1);
  }, [te.length, q, V, P, N, o, ae, i, g]), Fe = j.useCallback(() => {
    !I || I.pending || I.blocked || g.resume(I.index).then(() => V(!1));
  }, [V, I, g]);
  return /* @__PURE__ */ r.jsxs("div", { className: av, children: [
    /* @__PURE__ */ r.jsx(
      Q2,
      {
        readiness: h,
        joinMode: i.joinMode,
        contextFrames: i.extendContextFrames,
        viewSwitch: a
      }
    ),
    /* @__PURE__ */ r.jsx(R2, { run: g.run, estimate: fe, onView: () => V(!0) }),
    /* @__PURE__ */ r.jsxs("div", { className: Fx, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Jx, children: [
        H.notice ? /* @__PURE__ */ r.jsx(fj, { notice: H.notice, onUndo: H.undo, onDismiss: H.dismiss }) : null,
        /* @__PURE__ */ r.jsx(
          V2,
          {
            artifactId: i.imageArtifactId,
            onChange: (ne, Ne) => {
              d(Ne), N({ imageArtifactId: ne });
            },
            onDims: d
          }
        ),
        /* @__PURE__ */ r.jsx(
          aE,
          {
            prompt: i.prompt,
            overrides: i.overrides,
            segmentCount: q.plan.segmentCount,
            ranges: q.plan.ranges,
            onPrompt: (ne) => N({ prompt: ne }),
            onOverrides: (ne) => N({ overrides: ne }),
            onSubmitShortcut: I ? Fe : () => void me()
          }
        ),
        /* @__PURE__ */ r.jsx(
          H_,
          {
            value: i,
            frame: P,
            spec: ae,
            source: o,
            imageUrl: G,
            segmentCount: q.plan.segmentCount,
            onChange: N,
            onInvalid: T
          }
        ),
        /* @__PURE__ */ r.jsxs(
          VN,
          {
            durationSeconds: i.durationSeconds,
            phases: q.phases,
            now: y,
            onDuration: (ne) => N({ durationSeconds: ne }),
            children: [
              /* @__PURE__ */ r.jsx(
                XN,
                {
                  recipe: sx(i),
                  segmentCount: q.plan.segmentCount,
                  extendCost: q.extendCost,
                  onChange: (ne) => N(cx(ne))
                }
              ),
              /* @__PURE__ */ r.jsx(C2, { value: i, onChange: N })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx(
          _j,
          {
            value: i,
            frame: P,
            spec: ae,
            segmentCount: q.plan.segmentCount,
            eta: ov(q.eta, q.phases.finishing),
            onChange: N
          }
        ),
        /* @__PURE__ */ r.jsx(HS, { value: i, onChange: N }),
        /* @__PURE__ */ r.jsx(
          xN,
          {
            summary: q.summary,
            eta: fv(q.eta, y, q.phases.finishing),
            blockers: te,
            warning: cT(h.state, h.summary?.status_message),
            submitting: g.submitting,
            resume: I,
            onGenerate: () => void me(),
            onResume: Fe
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Ix, children: [
        /* @__PURE__ */ r.jsx(
          S2,
          {
            studioRun: g,
            plannedSegments: q.plan.segmentCount,
            joinMode: i.joinMode,
            contextFrames: i.extendContextFrames,
            estimate: fe,
            signals: v,
            headingRef: p,
            onFocusMonitor: () => V(!1),
            onReuseSeed: (ne) => N({ seed: ne, seedMode: "keep" }),
            onLoadSettings: F
          }
        ),
        /* @__PURE__ */ r.jsx(CE, { studioRun: g, onOpen: K })
      ] })
    ] })
  ] });
}
var hT = "ozy5by0", gT = "ozy5by1", pT = "ozy5by2", vT = "ozy5by3", yT = "ozy5by4";
function bT() {
  try {
    return globalThis.localStorage?.removeItem(ef), !0;
  } catch {
    return !1;
  }
}
class xT extends j.Component {
  state = { error: null, resetFailed: !1 };
  static getDerivedStateFromError(i) {
    return { error: i instanceof Error ? i : new Error(String(i)) };
  }
  componentDidCatch(i, c) {
    console.error("LTX-2.5 studio crashed", i, c.componentStack);
  }
  reset = () => {
    bT() ? this.setState({ error: null, resetFailed: !1 }) : this.setState({ resetFailed: !0 });
  };
  render() {
    const { error: i, resetFailed: c } = this.state;
    return i ? /* @__PURE__ */ r.jsx("div", { className: av, children: /* @__PURE__ */ r.jsxs("section", { className: hT, role: "alert", "aria-labelledby": "ltx25-studio-crash-title", children: [
      /* @__PURE__ */ r.jsx("span", { className: Ca, children: "nexus.video.ltx23 · studio error" }),
      /* @__PURE__ */ r.jsx("h1", { id: "ltx25-studio-crash-title", className: gT, children: "The LTX-2.5 studio stopped rendering" }),
      /* @__PURE__ */ r.jsx("p", { className: pT, children: "Something in the studio view failed, often a saved setting from an older version. Renders already running on the host are unaffected. Resetting clears the studio settings kept in this browser (prompt, length, output and advanced knobs) and reopens the studio." }),
      /* @__PURE__ */ r.jsx("pre", { className: vT, children: i.message || i.name }),
      c ? /* @__PURE__ */ r.jsx("p", { className: Mt, children: "Browser storage is unavailable, so the settings could not be cleared." }) : null,
      /* @__PURE__ */ r.jsxs("div", { className: yT, children: [
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.accent, onClick: this.reset, children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "restart_alt" }),
          "Reset studio settings"
        ] }),
        /* @__PURE__ */ r.jsxs("button", { type: "button", className: Be.ghost, onClick: this.props.onOpenLegacy, children: [
          /* @__PURE__ */ r.jsx(Ce, { name: "history" }),
          "Open legacy LTX-2.3 form"
        ] })
      ] })
    ] }) }) : this.props.children;
  }
}
const qv = "nexus.ltx23.view";
function ST() {
  try {
    return globalThis.localStorage?.getItem(qv) === "legacy" ? "legacy" : "studio";
  } catch {
    return "studio";
  }
}
function _T(a) {
  try {
    globalThis.localStorage?.setItem(qv, a);
  } catch {
  }
}
function NT({ view: a, onChange: i }) {
  const c = a === "legacy", o = /* @__PURE__ */ r.jsxs(
    "button",
    {
      type: "button",
      className: Be.quiet,
      "aria-pressed": c,
      onClick: () => i(c ? "studio" : "legacy"),
      children: [
        /* @__PURE__ */ r.jsx(Ce, { name: c ? "movie" : "history" }),
        c ? "Back to LTX-2.5 studio" : "Legacy LTX-2.3"
      ]
    }
  );
  return c ? /* @__PURE__ */ r.jsxs("nav", { className: wj, "aria-label": "Generator view", children: [
    /* @__PURE__ */ r.jsx("span", { className: Ca, children: "legacy ltx-2.3 form" }),
    o
  ] }) : o;
}
const jT = {
  prompt: "a slow cinematic dolly shot over a futuristic city at dusk",
  duration_seconds: 6,
  runtime_profile: "auto",
  quality_preset: "balanced_16gb"
};
function ET() {
  const [a, i] = j.useState(ST), c = j.useCallback((d) => {
    _T(d), i(d);
  }, []), o = /* @__PURE__ */ r.jsx(NT, { view: a, onChange: c });
  return a === "studio" ? /* @__PURE__ */ r.jsx(xT, { onOpenLegacy: () => c("legacy"), children: /* @__PURE__ */ r.jsx(mT, { viewSwitch: o }) }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    o,
    /* @__PURE__ */ r.jsx(TT, {})
  ] });
}
function TT() {
  const [a, i] = j.useState(jT), [c, o] = j.useState(null), [d, h] = j.useState(null), [g, v] = j.useState(!1), [p, y] = j.useState(null), [x, T] = j.useState(null), [N, w] = j.useState(!1), [H, O] = j.useState(!1), [$, K] = j.useState(
    null
  ), [Y, F] = j.useState(null), { data: q } = Un(
    "ltx:runtime-profiles",
    () => mt.listProfiles(),
    { revalidateOnFocus: !1 }
  ), { data: P, mutate: ae } = Un(
    p ? `ltx:renders:${p}` : null,
    () => p ? mt.getRender(p) : Promise.resolve(null),
    {
      // Adaptive cadence — the original 600ms-always polling was wasteful
      // for renders that take 4+ min per segment. Poll fast on first
      // load (no data yet), slower while a segment is mid-flight,
      // stop entirely on terminal status.
      refreshInterval: (V) => V ? V.status === "completed" || V.status === "failed" || V.status === "cancelled" ? 0 : 2e3 : 1e3
    }
  ), G = j.useCallback(async () => {
    v(!0), h(null);
    try {
      const V = await mt.plan(a);
      o(V);
    } catch (V) {
      h(V instanceof Error ? V.message : String(V)), o(null);
    } finally {
      v(!1);
    }
  }, [a]), te = j.useCallback(async () => {
    w(!0), T(null);
    try {
      const V = await mt.createRender(a);
      y(V.id), ae();
    } catch (V) {
      T(V instanceof Error ? V.message : String(V));
    } finally {
      w(!1);
    }
  }, [a, ae]), I = j.useCallback(async () => {
    if (!(!p || H)) {
      O(!0), T(null);
      try {
        await mt.cancel(p), ae();
      } catch (V) {
        T(
          `Cancel failed: ${V instanceof Error ? V.message : String(V)}`
        );
      } finally {
        O(!1);
      }
    }
  }, [p, H, ae]), fe = j.useCallback(
    async (V) => {
      if (!(!p || $ !== null)) {
        K(V), F(null);
        try {
          await mt.retrySegment(p, V), ae();
        } catch (me) {
          F(
            `Retry of segment ${V + 1} failed: ${me instanceof Error ? me.message : String(me)}`
          );
        } finally {
          K(null);
        }
      }
    },
    [p, $, ae]
  );
  return /* @__PURE__ */ r.jsxs("div", { className: W1, children: [
    /* @__PURE__ */ r.jsx("div", { className: pb, children: /* @__PURE__ */ r.jsx(
      RT,
      {
        draft: a,
        onChange: i,
        profiles: q ?? [],
        onPlan: G,
        onSubmit: te,
        planning: g,
        submitting: N,
        plan: c,
        planError: d,
        submitError: x
      }
    ) }),
    /* @__PURE__ */ r.jsx(
      LT,
      {
        run: P ?? null,
        onCancel: I,
        cancelling: H,
        onRetrySegment: fe,
        retryingSegmentIndex: $,
        retryError: Y
      }
    )
  ] });
}
function RT({
  draft: a,
  onChange: i,
  profiles: c,
  onPlan: o,
  onSubmit: d,
  planning: h,
  submitting: g,
  plan: v,
  planError: p,
  submitError: y
}) {
  const x = j.useCallback(
    (N, w) => i({ ...a, [N]: w }),
    [a, i]
  ), T = j.useCallback(
    (N) => {
      N.preventDefault(), !(g || a.prompt.trim().length === 0) && d();
    },
    [g, a.prompt, d]
  );
  return /* @__PURE__ */ r.jsxs("form", { className: wi, onSubmit: T, noValidate: !0, children: [
    /* @__PURE__ */ r.jsx("h2", { className: Su, children: "LTX 2.3 Video Generator" }),
    /* @__PURE__ */ r.jsx("p", { className: P1, children: "Prompt-driven video synthesis · external-segments mode · 16 GB safe defaults" }),
    /* @__PURE__ */ r.jsx("div", { className: Se, children: /* @__PURE__ */ r.jsx(
      Nb,
      {
        artifactId: a.input_image_artifact_id,
        onChange: (N) => x("input_image_artifact_id", N)
      }
    ) }),
    /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-prompt", children: "Prompt" }),
      /* @__PURE__ */ r.jsx(
        "textarea",
        {
          id: "ltx-prompt",
          className: yp,
          value: a.prompt,
          onChange: (N) => x("prompt", N.target.value),
          placeholder: "describe the scene…"
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-neg", children: "Negative prompt (optional)" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: "ltx-neg",
          className: Le,
          value: a.negative_prompt ?? "",
          onChange: (N) => x(
            "negative_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
          ),
          placeholder: "flicker, watermark, distortion…"
        }
      )
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-character", children: "Character anchor (optional)" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: "ltx-character",
          className: Le,
          value: a.character_prompt ?? "",
          onChange: (N) => x(
            "character_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
          ),
          placeholder: "a woman in a red coat, short black hair, brown eyes"
        }
      ),
      /* @__PURE__ */ r.jsx("span", { className: se, children: "Prepended to every scene's prompt; combined with image conditioning to keep characters consistent across cuts." })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
      /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-style", children: "Style anchor (optional)" }),
      /* @__PURE__ */ r.jsx(
        "input",
        {
          id: "ltx-style",
          className: Le,
          value: a.style_prompt ?? "",
          onChange: (N) => x(
            "style_prompt",
            N.target.value.length > 0 ? N.target.value : void 0
          ),
          placeholder: "moody noir, deep teal shadows, neon highlights, 35mm film grain"
        }
      ),
      /* @__PURE__ */ r.jsx("span", { className: se, children: "Appended to every scene's prompt; threads visual style across segment boundaries." })
    ] }),
    /* @__PURE__ */ r.jsx(DT, { draft: a, update: x }),
    /* @__PURE__ */ r.jsxs("div", { className: Ui, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-duration", children: "Duration (s)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-duration",
            className: Le,
            type: "number",
            min: 1,
            max: 300,
            value: a.duration_seconds,
            onChange: (N) => {
              const w = Number(N.target.value);
              Number.isFinite(w) && x(
                "duration_seconds",
                Math.max(1, Math.min(300, w))
              );
            }
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-seed", children: "Seed (optional)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-seed",
            className: Le,
            type: "number",
            value: a.seed ?? "",
            onChange: (N) => {
              const w = N.target.value;
              if (w === "") {
                x("seed", void 0);
                return;
              }
              const H = Number(w);
              Number.isFinite(H) && x("seed", H);
            },
            placeholder: "leave blank for random"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Ui, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-runtime", children: "Runtime" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-runtime",
            className: Ng,
            value: a.runtime_profile,
            onChange: (N) => x(
              "runtime_profile",
              N.target.value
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
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-quality", children: "Quality" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-quality",
            className: Ng,
            value: a.quality_preset,
            onChange: (N) => x("quality_preset", N.target.value),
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
    /* @__PURE__ */ r.jsx(OT, { profiles: c, selected: a.runtime_profile }),
    /* @__PURE__ */ r.jsx(MT, { selected: a.runtime_profile }),
    /* @__PURE__ */ r.jsx(zT, { draft: a, update: x }),
    /* @__PURE__ */ r.jsxs("div", { className: Cu, children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: xp,
          onClick: o,
          disabled: h || g || a.prompt.trim().length === 0,
          children: h ? "Planning…" : "Preview plan"
        }
      ),
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "submit",
          className: bp,
          disabled: g || a.prompt.trim().length === 0,
          "aria-busy": g,
          children: g ? "Submitting…" : "Generate video"
        }
      )
    ] }),
    p ? /* @__PURE__ */ r.jsx("div", { className: Bi, role: "alert", children: p }) : null,
    y ? /* @__PURE__ */ r.jsx("div", { className: Bi, role: "alert", children: y }) : null,
    v ? /* @__PURE__ */ r.jsx(UT, { plan: v }) : null
  ] });
}
function MT({
  selected: a
}) {
  const i = CT(a), [c, o] = j.useState(!1), [d, h] = j.useState(null), { data: g, mutate: v } = Un(
    i ? `profile-install:${i}` : null,
    () => i ? xu.status(i) : Promise.resolve(null),
    {
      refreshInterval: (N) => N && N.in_flight ? 2e3 : 0
    }
  ), p = j.useCallback(async () => {
    if (i) {
      o(!0), h(null);
      try {
        await xu.start(i), v();
      } catch (N) {
        h(N instanceof Error ? N.message : String(N));
      } finally {
        o(!1);
      }
    }
  }, [i, v]);
  if (!i || !g) return null;
  if (g.installed)
    return /* @__PURE__ */ r.jsxs("div", { className: Li, children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Runtime installed" }),
      " · ",
      g.repo
    ] });
  const y = g.in_flight || c, x = kv(g.phase), T = y ? x ?? "Installing…" : "Install runtime & download weights";
  return /* @__PURE__ */ r.jsxs("div", { className: Li, children: [
    /* @__PURE__ */ r.jsx("strong", { children: "Runtime not installed" }),
    ": ",
    g.repo ?? "unknown repo",
    /* @__PURE__ */ r.jsxs("div", { className: se, style: { marginTop: 4 }, children: [
      "Resolves the diffusers extras (torch · diffusers · accelerate) via",
      " ",
      /* @__PURE__ */ r.jsx("code", { children: "uv sync --extra diffusers" }),
      ", then downloads weights from Hugging Face into ",
      g.dest ?? "<host_data_dir>/models/…",
      "."
    ] }),
    g.last_error ? /* @__PURE__ */ r.jsxs("div", { className: se, style: { marginTop: 4, color: "#e57373" }, children: [
      "Last error: ",
      g.last_error
    ] }) : null,
    d ? /* @__PURE__ */ r.jsx("div", { className: se, style: { marginTop: 4, color: "#e57373" }, children: d }) : null,
    /* @__PURE__ */ r.jsx("div", { className: Cu, style: { marginTop: 8 }, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: bp,
        disabled: y,
        onClick: () => void p(),
        children: T
      }
    ) }),
    /* @__PURE__ */ r.jsx(
      AT,
      {
        phase: g.phase,
        recentProgress: g.recent_progress
      }
    )
  ] });
}
function kv(a) {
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
function AT({
  phase: a,
  recentProgress: i
}) {
  if (!a && i.length === 0) return null;
  const c = kv(a);
  return /* @__PURE__ */ r.jsxs("details", { className: Ou, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Du, children: [
      "Install progress",
      c ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
        " · ",
        c
      ] }) : null,
      i.length > 0 ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
        " · ",
        i.length,
        " lines"
      ] }) : null
    ] }),
    i.length === 0 ? /* @__PURE__ */ r.jsx("p", { className: se, style: { marginTop: 6 }, children: "No output captured yet." }) : /* @__PURE__ */ r.jsx("pre", { className: Sb, children: i.join(`
`) })
  ] });
}
function CT(a) {
  return a === "auto" ? null : a;
}
function OT({
  profiles: a,
  selected: i
}) {
  if (a.length === 0) return null;
  const c = i === "auto" ? "nexus.video.ltx23.fake" : `nexus.video.ltx23.${i}`, o = a.find((h) => h.runtime_id === c);
  if (!o) return null;
  const d = o.healthy ? "ok" : "warn";
  return /* @__PURE__ */ r.jsxs("div", { className: Li, children: [
    /* @__PURE__ */ r.jsx("strong", { children: o.display_name }),
    ": ",
    o.status_message,
    o.experimental ? " (experimental)" : null
  ] });
}
function DT({
  draft: a,
  update: i
}) {
  const c = a.scenes ?? [], o = j.useRef(0), [d, h] = j.useState(
    () => c.map(() => `scene-${o.current++}`)
  );
  if (d.length !== c.length) {
    const N = d.slice(0, c.length);
    for (; N.length < c.length; )
      N.push(`scene-${o.current++}`);
    h(N);
  }
  const g = j.useCallback(
    (N, w) => {
      i("scenes", N.length > 0 ? N : void 0), h(w);
    },
    [i]
  ), v = j.useCallback(() => {
    const N = c.length > 0 ? a.duration_seconds / (c.length + 1) : a.duration_seconds;
    g(
      [
        ...c,
        { prompt: "", duration_seconds: Math.max(1, Math.round(N)) }
      ],
      [...d, `scene-${o.current++}`]
    );
  }, [c, d, g, a.duration_seconds]), p = j.useCallback(
    (N, w) => {
      const H = c.map((O, $) => {
        if ($ !== N) return O;
        const K = { ...O };
        return w.prompt !== void 0 && (K.prompt = w.prompt ?? ""), w.duration_seconds !== void 0 && (w.duration_seconds === null ? delete K.duration_seconds : K.duration_seconds = w.duration_seconds), w.seed !== void 0 && (w.seed === null ? delete K.seed : K.seed = w.seed), K;
      });
      g(H, d);
    },
    [c, d, g]
  ), y = j.useCallback(
    (N) => {
      g(
        c.filter((w, H) => H !== N),
        d.filter((w, H) => H !== N)
      );
    },
    [c, d, g]
  ), x = j.useCallback(
    (N, w) => {
      const H = N + w;
      if (H < 0 || H >= c.length) return;
      const O = c[N], $ = c[H], K = d[N], Y = d[H];
      if (O === void 0 || $ === void 0 || K === void 0 || Y === void 0)
        return;
      const F = [...c], q = [...d];
      F[N] = $, F[H] = O, q[N] = Y, q[H] = K, g(F, q);
    },
    [c, d, g]
  ), T = c.reduce(
    (N, w) => N + (w.duration_seconds ?? 0),
    0
  );
  return /* @__PURE__ */ r.jsxs("details", { className: Ou, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Du, children: [
      "Scenes — ",
      c.length === 0 ? "none (single prompt)" : `${c.length} scenes`,
      T > 0 ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
        " · ",
        T.toFixed(1),
        "s / ",
        a.duration_seconds,
        "s"
      ] }) : null
    ] }),
    /* @__PURE__ */ r.jsx("p", { className: se, style: { marginTop: 8 }, children: "Split the video into named scenes. Each scene's midpoint determines which prompt the corresponding segments use; scenes run consecutively in order. Leave empty to use the global prompt for the whole video." }),
    c.map((N, w) => {
      const H = d[w] ?? `scene-fallback-${w}`, O = ($) => {
        if ($ === "") return null;
        const K = Number($);
        return Number.isFinite(K) ? K : null;
      };
      return /* @__PURE__ */ r.jsxs(
        "div",
        {
          className: wi,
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
                  /* @__PURE__ */ r.jsxs("strong", { className: se, children: [
                    "Scene ",
                    w + 1
                  ] }),
                  /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
                    /* @__PURE__ */ r.jsx(
                      "button",
                      {
                        type: "button",
                        className: yu,
                        onClick: () => x(w, -1),
                        disabled: w === 0,
                        "aria-label": `Move scene ${w + 1} up`,
                        title: "Move up",
                        children: "↑"
                      }
                    ),
                    /* @__PURE__ */ r.jsx(
                      "button",
                      {
                        type: "button",
                        className: yu,
                        onClick: () => x(w, 1),
                        disabled: w === c.length - 1,
                        "aria-label": `Move scene ${w + 1} down`,
                        title: "Move down",
                        children: "↓"
                      }
                    ),
                    /* @__PURE__ */ r.jsx(
                      "button",
                      {
                        type: "button",
                        className: yu,
                        onClick: () => y(w),
                        "aria-label": `Remove scene ${w + 1}`,
                        title: "Remove scene",
                        children: "✕"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
              /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: `ltx-${H}-prompt`, children: "Scene prompt" }),
              /* @__PURE__ */ r.jsx(
                "textarea",
                {
                  id: `ltx-${H}-prompt`,
                  className: yp,
                  value: N.prompt,
                  onChange: ($) => p(w, { prompt: $.target.value }),
                  placeholder: "what happens in this scene…",
                  rows: 2
                }
              )
            ] }),
            /* @__PURE__ */ r.jsxs("div", { className: Ui, children: [
              /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
                /* @__PURE__ */ r.jsx(
                  "label",
                  {
                    className: _e,
                    htmlFor: `ltx-${H}-duration`,
                    children: "Duration (s)"
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "input",
                  {
                    id: `ltx-${H}-duration`,
                    className: Le,
                    type: "number",
                    min: 1,
                    step: 0.5,
                    value: N.duration_seconds ?? "",
                    onChange: ($) => {
                      p(w, {
                        duration_seconds: O($.target.value)
                      });
                    },
                    placeholder: "auto"
                  }
                )
              ] }),
              /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
                /* @__PURE__ */ r.jsx(
                  "label",
                  {
                    className: _e,
                    htmlFor: `ltx-${H}-seed`,
                    children: "Scene seed (optional)"
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "input",
                  {
                    id: `ltx-${H}-seed`,
                    className: Le,
                    type: "number",
                    value: N.seed ?? "",
                    onChange: ($) => {
                      p(w, {
                        seed: O($.target.value)
                      });
                    },
                    placeholder: "derived"
                  }
                )
              ] })
            ] })
          ]
        },
        H
      );
    }),
    /* @__PURE__ */ r.jsx("div", { className: Cu, style: { marginTop: 10 }, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: xp,
        onClick: v,
        children: "+ Add scene"
      }
    ) })
  ] });
}
function zT({
  draft: a,
  update: i
}) {
  const c = a.advanced ?? {}, o = j.useCallback(
    (d, h) => {
      const g = { ...c };
      h == null ? delete g[d] : g[d] = h, i("advanced", Object.keys(g).length > 0 ? g : void 0);
    },
    [c, i]
  );
  return /* @__PURE__ */ r.jsxs("details", { className: Ou, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Du, children: [
      "Advanced — guidance, steps & offload",
      c.guidance_scale !== void 0 ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
        " · cfg ",
        c.guidance_scale
      ] }) : null,
      c.num_inference_steps !== void 0 ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
        " · ",
        c.num_inference_steps,
        " steps"
      ] }) : null,
      c.offload_mode && c.offload_mode !== "auto" ? /* @__PURE__ */ r.jsx("span", { className: se, children: ` · offload ${c.offload_mode}` }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Ui, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-cfg", children: "Guidance scale (temperature)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-cfg",
            className: Le,
            type: "number",
            min: 1,
            max: 15,
            step: 0.5,
            value: c.guidance_scale ?? "",
            onChange: (d) => {
              const h = d.target.value;
              o(
                "guidance_scale",
                h === "" ? void 0 : Number(h)
              );
            },
            placeholder: "4.0 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "1–7. Higher = stricter prompt adherence; lower = more creative drift. Distilled LTX 2.3 default is 4.0." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-steps", children: "Inference steps" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-steps",
            className: Le,
            type: "number",
            min: 2,
            max: 50,
            step: 1,
            value: c.num_inference_steps ?? "",
            onChange: (d) => {
              const h = d.target.value;
              o(
                "num_inference_steps",
                h === "" ? void 0 : Math.round(Number(h))
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Distilled model is tuned for 8. Higher steps improve detail with ~linear wall-clock cost." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-offload-mode", children: "Offload strategy" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-offload-mode",
            className: Le,
            value: c.offload_mode ?? "auto",
            onChange: (d) => {
              const h = d.target.value;
              o("offload_mode", h === "auto" ? void 0 : h);
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "auto", children: "Auto (profile default)" }),
              /* @__PURE__ */ r.jsx("option", { value: "none", children: "None — full GPU resident (needs 16 GB+)" }),
              /* @__PURE__ */ r.jsx("option", { value: "model", children: "Model — mid-grained offload (balanced)" }),
              /* @__PURE__ */ r.jsx("option", { value: "sequential", children: "Sequential — per-layer offload (lowest VRAM)" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "NVFP4 defaults to None; FP8 profiles default to Sequential. Pick None on a 16 GB+ card for the fastest inference." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-max-vram", children: "Max GPU VRAM (GiB)" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-max-vram",
            className: Le,
            type: "number",
            min: 4,
            max: 128,
            step: 1,
            value: c.max_gpu_vram_gib ?? "",
            onChange: (d) => {
              const h = d.target.value, g = Math.round(Number(h));
              o(
                "max_gpu_vram_gib",
                h === "" || !Number.isFinite(g) ? void 0 : g
              );
            },
            placeholder: "No cap"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Hard ceiling for model/sequential offload. Set ~1 GiB below your card (e.g. 15 on a 16 GB GPU) to stop NVFP4 spilling into shared VRAM. Ignored under None." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-scheduler", children: "Scheduler" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-scheduler",
            className: Le,
            value: c.scheduler ?? "flow_match_euler",
            onChange: (d) => {
              const h = d.target.value;
              o(
                "scheduler",
                h === "flow_match_euler" ? void 0 : h
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "flow_match_euler", children: "Flow-match Euler — distilled-LTX default" }),
              /* @__PURE__ */ r.jsx("option", { value: "flow_match_heun", children: "Flow-match Heun — ~30% slower, marginally higher quality" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Non-flow-matching schedulers (DDIM, DPM++, UniPC) are intentionally absent — they break on LTX-2.3." })
      ] }),
      /* @__PURE__ */ r.jsx(wT, { advanced: c, setAdvanced: o })
    ] })
  ] });
}
function wT({
  advanced: a,
  setAdvanced: i
}) {
  const { data: c } = Un(
    "ltx:models",
    () => mt.listModels(),
    { revalidateOnFocus: !1 }
  ), o = a.component_placement ?? {}, d = o.transformer && o.transformer !== "auto" || o.vae && o.vae !== "auto" || o.text_encoder && o.text_encoder !== "auto", h = (v, p) => {
    const y = { ...o };
    p === "auto" ? delete y[v] : y[v] = p;
    const x = Object.keys(y).length === 0 || Object.values(y).every((T) => T === "auto" || T === void 0);
    i("component_placement", x ? void 0 : y);
  }, g = [
    o.transformer && o.transformer !== "auto" ? `T:${o.transformer}` : null,
    o.vae && o.vae !== "auto" ? `V:${o.vae}` : null,
    o.text_encoder && o.text_encoder !== "auto" ? `E:${o.text_encoder}` : null,
    a.quantization && a.quantization !== "none" ? `quant:${a.quantization}` : null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ r.jsxs("details", { className: Ou, style: { marginTop: 10 }, children: [
    /* @__PURE__ */ r.jsxs("summary", { className: Du, children: [
      "Pipeline tuning ",
      d ? "·" : "",
      " ",
      g ? /* @__PURE__ */ r.jsx("span", { className: se, children: g }) : null
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: Ui, style: { marginTop: 10 }, children: [
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("span", { className: _e, children: "Per-component placement" }),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Override where each pipeline component lives. Auto follows the offload preset; explicit values switch the worker away from offload hooks onto direct .to(device) placement." }),
        /* @__PURE__ */ r.jsx(
          xo,
          {
            label: "Transformer",
            value: o.transformer ?? "auto",
            onChange: (v) => h("transformer", v)
          }
        ),
        /* @__PURE__ */ r.jsx(
          xo,
          {
            label: "VAE",
            value: o.vae ?? "auto",
            onChange: (v) => h("vae", v)
          }
        ),
        /* @__PURE__ */ r.jsx(
          xo,
          {
            label: "Text encoder",
            value: o.text_encoder ?? "auto",
            onChange: (v) => h("text_encoder", v)
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-quantization", children: "Weight quantisation" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-quantization",
            className: Le,
            value: a.quantization ?? "none",
            onChange: (v) => {
              const p = v.target.value;
              i("quantization", p === "none" ? void 0 : p);
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "none", children: "None — raw bf16 (~83 GB, 80 GB+ card)" }),
              /* @__PURE__ */ r.jsx("option", { value: "nf4", children: "NF4 (bnb 4-bit) — ~22 GB, 16 GB-card default" }),
              /* @__PURE__ */ r.jsx("option", { value: "int8", children: "INT8 (bnb 8-bit) — ~42 GB, higher fidelity" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsxs("span", { className: se, children: [
          "Quantises BOTH the LTX-2.3 transformer and the Gemma-3 text encoder at load. The shipped checkpoint is raw bf16 (~83 GB); nvfp4 defaults to NF4 so it runs on a 16 GB card. Requires",
          " ",
          /* @__PURE__ */ r.jsx("code", { children: "bitsandbytes" }),
          " in the worker venv."
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-decode-timestep", children: "Decode timestep" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-decode-timestep",
            className: Le,
            type: "number",
            min: 0,
            max: 1,
            step: 0.01,
            value: a.decode_timestep ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "decode_timestep",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.05 (pipeline default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Flow-matching trajectory decode point. 0.0–1.0. Lower → smoother motion at the cost of extra decoder work." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-image-cond-noise", children: "Image-conditioning noise" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-image-cond-noise",
            className: Le,
            type: "number",
            min: 0,
            max: 0.3,
            step: 5e-3,
            value: a.image_cond_noise_scale ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "image_cond_noise_scale",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.025 (pipeline default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Noise injected into the segment-chaining image latent. 0.0–0.3. Lower → sharper continuity across cuts (risk of stutter); higher → more creative drift." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-guidance-rescale", children: "Guidance rescale" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-guidance-rescale",
            className: Le,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.guidance_rescale ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "guidance_rescale",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0 (off)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Rescales CFG to avoid over-saturation when guidance scale is pushed above ~7. 0.0–1.0. Leave at 0 unless you see burnt highlights." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-decode-noise-scale", children: "Decode noise scale" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-decode-noise-scale",
            className: Le,
            type: "number",
            min: 0,
            max: 0.5,
            step: 5e-3,
            value: a.decode_noise_scale ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "decode_noise_scale",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.025 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "VAE-decode noise. 0.0–0.5. Higher → grainier decode." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-condition-strength", children: "Condition strength" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-condition-strength",
            className: Le,
            type: "number",
            min: 0,
            max: 1,
            step: 0.05,
            value: a.condition_strength ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "condition_strength",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0.7 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Scene-continuation anchor. 0.0–1.0. 1.0 fully anchors to the prior tail (static); lower lets the next scene animate while keeping identity." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-condition-tail-frames", children: "Condition tail frames" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-condition-tail-frames",
            className: Le,
            type: "number",
            min: 1,
            max: 120,
            step: 1,
            value: a.condition_tail_frames ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "condition_tail_frames",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "24 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Trailing frames of the previous scene fed as the next scene's video condition. 1–120. Larger = more motion context but heavier conditioned VRAM (Q6 spills >16 GB)." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-interpolation", children: "Seam interpolation" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-interpolation",
            className: Le,
            value: a.interpolation ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "interpolation",
                p === "" ? void 0 : p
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
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Scene-boundary treatment. overlap_blend is the proven no-model default; film/rife add a motion-aware bridge (operator-supplied weights, graceful linear fallback)." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-seam-overlap-frames", children: "Seam overlap frames" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-seam-overlap-frames",
            className: Le,
            type: "number",
            min: 0,
            max: 48,
            step: 1,
            value: a.seam_overlap_frames ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "seam_overlap_frames",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "8 (default)"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Frames trimmed from the re-rendered conditioned overlap. 0–48." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-seam-blend-frames", children: "Seam blend frames" }),
        /* @__PURE__ */ r.jsx(
          "input",
          {
            id: "ltx-seam-blend-frames",
            className: Le,
            type: "number",
            min: 0,
            max: 24,
            step: 1,
            value: a.seam_blend_frames ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "seam_blend_frames",
                p === "" ? void 0 : Number(p)
              );
            },
            placeholder: "0 / 6 for model bridges"
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Transition-bridge length. 0–24. A linear bridge ghosts on motion (kept 0 for overlap_blend); model bridges default 6." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-seam-color-match", children: "Seam colour match" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-seam-color-match",
            className: Le,
            value: a.seam_color_match === void 0 ? "" : a.seam_color_match ? "on" : "off",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "seam_color_match",
                p === "" ? void 0 : p === "on"
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (on)" }),
              /* @__PURE__ */ r.jsx("option", { value: "on", children: "On — Reinhard match across boundary" }),
              /* @__PURE__ */ r.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Reinhard per-channel colour match removes the exposure/tone step at the cut." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-upscale", children: "720p two-pass upscale" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-upscale",
            className: Le,
            value: a.upscale === void 0 ? "" : a.upscale ? "on" : "off",
            onChange: (v) => {
              const p = v.target.value;
              i("upscale", p === "" ? void 0 : p === "on");
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (off — native 768×512)" }),
              /* @__PURE__ */ r.jsx("option", { value: "on", children: "On — render then upscale to 1280×720" }),
              /* @__PURE__ */ r.jsx("option", { value: "off", children: "Off" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Opt-in official two-pass: render native → spatial latent upsample → tiled decode → 720p. Verified peak ≈13.5 GiB." })
      ] }),
      a.upscale === !0 && /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-upscale-mode", children: "Upscale mode" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-upscale-mode",
            className: Le,
            value: a.upscale_mode ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "upscale_mode",
                p === "" ? void 0 : p
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (two-pass — refined)" }),
              /* @__PURE__ */ r.jsx("option", { value: "two_pass", children: "Two-pass — refined (crispest; needs Q4_K_M to fit 16 GB)" }),
              /* @__PURE__ */ r.jsx("option", { value: "decoupled", children: "Decoupled — no refine (fits Q5_K_S, faster, softer)" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "Decoupled skips the transformer refine and decodes the upsampled latents directly — the only mode that fits full-frame 720p on a 16 GB card at the Q5_K_S default." })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-model-id", children: "GGUF model" }),
        c && c.length === 0 ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
          "No LTX-Video GGUF model installed. Install one from the",
          " ",
          /* @__PURE__ */ r.jsx("a", { href: K1, children: "Model Foundry" }),
          " (search",
          " ",
          /* @__PURE__ */ r.jsx("code", { children: "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF" }),
          "), then reload."
        ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          /* @__PURE__ */ r.jsxs(
            "select",
            {
              id: "ltx-model-id",
              className: Le,
              value: a.model_id ?? "",
              onChange: (v) => {
                const p = v.target.value;
                i("model_id", p === "" ? void 0 : p);
              },
              children: [
                /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (profile quant)" }),
                (c ?? []).map((v) => /* @__PURE__ */ r.jsxs("option", { value: v.basename, children: [
                  v.basename,
                  " — ",
                  v.label
                ] }, v.basename))
              ]
            }
          ),
          /* @__PURE__ */ r.jsx("span", { className: se, children: "Per-render GGUF quant. Q5_K_S = balanced default; Q4_K_M = lighter (use for two-pass 720p); Q6_K/Q8_0 do not fit conditioned renders on a 16 GB card." })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
        /* @__PURE__ */ r.jsx("label", { className: _e, htmlFor: "ltx-vae-tiling", children: "VAE tiling" }),
        /* @__PURE__ */ r.jsxs(
          "select",
          {
            id: "ltx-vae-tiling",
            className: Le,
            value: a.vae_tiling ?? "",
            onChange: (v) => {
              const p = v.target.value;
              i(
                "vae_tiling",
                p === "" ? void 0 : p
              );
            },
            children: [
              /* @__PURE__ */ r.jsx("option", { value: "", children: "Default (mandatory 16 GB tiling)" }),
              /* @__PURE__ */ r.jsx("option", { value: "aggressive", children: "Aggressive — smaller tiles, lower VAE peak" }),
              /* @__PURE__ */ r.jsx("option", { value: "off", children: "Off — only safe on >16 GB cards" })
            ]
          }
        ),
        /* @__PURE__ */ r.jsx("span", { className: se, children: "VRAM↔seam tradeoff for the VAE encode/decode. Not the 720p spill lever (that is the transformer — use Decoupled or Q4_K_M). Off disables the mandatory 16 GB tiling." })
      ] })
    ] })
  ] });
}
function xo({
  label: a,
  value: i,
  onChange: c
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
        /* @__PURE__ */ r.jsx("span", { style: { minWidth: 110, fontSize: 13 }, children: a }),
        ["auto", "cuda", "cpu"].map((o) => /* @__PURE__ */ r.jsxs(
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
                  name: `placement-${a}`,
                  value: o,
                  checked: i === o,
                  onChange: () => c(o)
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
function UT({ plan: a }) {
  const i = a.vram_risk === "safe" ? tb : a.vram_risk === "moderate" ? nb : a.vram_risk === "risky" ? lb : ab;
  return /* @__PURE__ */ r.jsxs("div", { className: wi, style: { background: "transparent", padding: 0 }, children: [
    /* @__PURE__ */ r.jsx("h3", { className: Su, style: { fontSize: "15px" }, children: "Render plan" }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Mode" }),
      /* @__PURE__ */ r.jsx("span", { className: Bl, children: a.mode })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Segments" }),
      /* @__PURE__ */ r.jsx("span", { className: Bl, children: a.segment_count })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Resolution" }),
      /* @__PURE__ */ r.jsxs("span", { className: Bl, children: [
        a.width,
        "×",
        a.height
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "FPS" }),
      /* @__PURE__ */ r.jsxs("span", { className: Bl, children: [
        a.base_fps,
        " → ",
        a.output_fps,
        " (",
        a.interpolation,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Duration" }),
      /* @__PURE__ */ r.jsxs("span", { className: Bl, children: [
        a.requested_duration_seconds.toFixed(1),
        "s"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "VRAM budget" }),
      /* @__PURE__ */ r.jsxs("span", { className: Bl, children: [
        a.gpu_memory_budget_mb,
        " MB"
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "VRAM risk" }),
      /* @__PURE__ */ r.jsx("span", { className: i, children: a.vram_risk })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: rl, children: [
      /* @__PURE__ */ r.jsx("span", { className: ol, children: "Runtime" }),
      /* @__PURE__ */ r.jsx("span", { className: Bl, children: a.runtime_profile })
    ] }),
    a.warnings.length > 0 ? /* @__PURE__ */ r.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: a.warnings.map((c) => /* @__PURE__ */ r.jsxs("div", { className: Li, children: [
      /* @__PURE__ */ r.jsx("strong", { children: c.code }),
      ": ",
      c.message
    ] }, c.code)) }) : null
  ] });
}
function LT({
  run: a,
  onCancel: i,
  cancelling: c,
  onRetrySegment: o,
  retryingSegmentIndex: d,
  retryError: h
}) {
  if (!a)
    return /* @__PURE__ */ r.jsxs("section", { className: wi, children: [
      /* @__PURE__ */ r.jsx("h2", { className: Su, children: "Output" }),
      /* @__PURE__ */ r.jsx("p", { className: gb, children: "No render in progress yet. Configure the form on the left and press “Generate video”." })
    ] });
  const g = a.status === "completed" || a.status === "failed" || a.status === "cancelled", v = a.status !== "completed" && a.status !== "cancelled";
  return /* @__PURE__ */ r.jsxs("section", { className: wi, children: [
    /* @__PURE__ */ r.jsxs("h2", { className: Su, children: [
      "Render ",
      $T(a.id)
    ] }),
    /* @__PURE__ */ r.jsxs("p", { className: se, children: [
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
    /* @__PURE__ */ r.jsx(BT, { run: a }),
    a.error_code ? /* @__PURE__ */ r.jsxs("div", { className: Bi, role: "alert", "aria-live": "polite", children: [
      /* @__PURE__ */ r.jsx("strong", { children: a.error_code }),
      ":",
      " ",
      a.error_message ?? "unknown error"
    ] }) : null,
    h ? /* @__PURE__ */ r.jsx("div", { className: Bi, role: "alert", "aria-live": "polite", children: h }) : null,
    /* @__PURE__ */ r.jsx(
      HT,
      {
        segments: a.segments,
        onRetry: v ? o : null,
        retryingSegmentIndex: d
      }
    ),
    a.status === "completed" && a.final_artifact_id ? /* @__PURE__ */ r.jsx(XT, { artifactId: a.final_artifact_id }) : null,
    g ? null : /* @__PURE__ */ r.jsx("div", { className: Cu, children: /* @__PURE__ */ r.jsx(
      "button",
      {
        type: "button",
        className: eb,
        onClick: i,
        disabled: c,
        "aria-busy": c,
        children: c ? "Cancelling…" : "Cancel"
      }
    ) })
  ] });
}
function BT({ run: a }) {
  const i = qT(a), c = GT(a);
  return /* @__PURE__ */ r.jsxs("div", { className: Se, children: [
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
            /* @__PURE__ */ r.jsx("strong", { children: a.status }),
            c,
            i ? /* @__PURE__ */ r.jsxs("span", { className: se, children: [
              " · ",
              i
            ] }) : null
          ] }),
          /* @__PURE__ */ r.jsxs("span", { children: [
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
    /* @__PURE__ */ r.jsx("div", { className: ob, children: /* @__PURE__ */ r.jsx(
      "div",
      {
        className: fb,
        style: { width: `${Math.max(2, a.progress_percent)}%` }
      }
    ) })
  ] });
}
function HT({
  segments: a,
  onRetry: i,
  retryingSegmentIndex: c
}) {
  return /* @__PURE__ */ r.jsx("div", { className: ib, children: a.map((o) => {
    const d = c === o.index, h = i !== null && o.status === "failed";
    return /* @__PURE__ */ r.jsxs("div", { className: sb, children: [
      /* @__PURE__ */ r.jsx("span", { className: YT(o.status) }),
      /* @__PURE__ */ r.jsxs("span", { children: [
        "Segment ",
        o.index + 1,
        " · ",
        o.duration_seconds.toFixed(1),
        "s"
      ] }),
      /* @__PURE__ */ r.jsx("span", { className: se, children: o.status }),
      h ? /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          className: yu,
          onClick: () => i?.(o.index),
          disabled: c !== null,
          "aria-busy": d,
          "aria-label": `Retry segment ${o.index + 1}`,
          children: d ? "Retrying…" : "Retry"
        }
      ) : null
    ] }, o.index);
  }) });
}
function qT(a) {
  if (a.status === "completed" || a.status === "failed" || a.status === "cancelled" || a.segment_count <= 0)
    return null;
  const i = a.segments.filter(
    (g) => g.status === "completed" && g.started_at && g.completed_at
  );
  if (i.length === 0)
    return null;
  const c = i.reduce((g, v) => {
    const p = Date.parse(v.started_at), y = Date.parse(v.completed_at);
    return !Number.isFinite(p) || !Number.isFinite(y) || y <= p ? g : g + (y - p);
  }, 0);
  if (c === 0)
    return null;
  const o = c / i.length, d = a.segment_count - a.completed_segments;
  if (d <= 0)
    return null;
  const h = d * o;
  return `~${kT(h)} remaining`;
}
function kT(a) {
  const i = Math.round(a / 1e3);
  if (i < 60)
    return `${i}s`;
  const c = Math.floor(i / 60), o = i % 60;
  if (c < 60)
    return o === 0 ? `${c}m` : `${c}m ${o}s`;
  const d = Math.floor(c / 60), h = c % 60;
  return `${d}h ${h}m`;
}
function GT(a) {
  if (!a.restart_count || a.restart_count <= 0)
    return null;
  const i = a.max_restart_count > 0 ? a.max_restart_count : a.restart_count, c = a.last_breach_reason?.trim(), o = c ? `VRAM supervisor breach: ${c}` : "VRAM supervisor halted this chain at least once";
  return /* @__PURE__ */ r.jsxs("span", { className: se, "aria-live": "polite", title: o, children: [
    " · ",
    "restart ",
    a.restart_count,
    "/",
    i
  ] });
}
function YT(a) {
  switch (a) {
    case "queued":
      return jg;
    case "rendering":
      return ub;
    case "completed":
      return cb;
    case "failed":
      return rb;
    default:
      return jg;
  }
}
function XT({ artifactId: a }) {
  const i = vp(a);
  return /* @__PURE__ */ r.jsxs("div", { className: db, children: [
    /* @__PURE__ */ r.jsx("video", { className: mb, src: i, controls: !0, preload: "metadata" }),
    /* @__PURE__ */ r.jsx(
      "a",
      {
        className: hb,
        href: i,
        download: `${a}.mp4`,
        children: "Download MP4"
      }
    ),
    /* @__PURE__ */ r.jsxs("p", { className: se, children: [
      "artifact: ",
      a
    ] })
  ] });
}
function $T(a) {
  return a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}
const Tu = "ltx23-video-app", VT = new URL("./ltx23-video.css", import.meta.url).href;
class Gv extends HTMLElement {
  root = null;
  shadow = null;
  connectedCallback() {
    this.shadow || (this.shadow = this.attachShadow({ mode: "open" }), this.injectStylesheet(this.shadow)), this.root = h1.createRoot(this.shadow), this.paint();
  }
  disconnectedCallback() {
    this.root?.unmount(), this.root = null;
  }
  injectStylesheet(i) {
    const c = document.createElement("link");
    c.rel = "stylesheet", c.href = VT, i.appendChild(c);
  }
  paint() {
    this.root && this.root.render(
      /* @__PURE__ */ r.jsx(j.StrictMode, { children: /* @__PURE__ */ r.jsx(ET, {}) })
    );
  }
}
customElements.get(Tu) || customElements.define(Tu, Gv);
function QT() {
  customElements.get(Tu) || customElements.define(Tu, Gv);
}
export {
  QT as register
};
//# sourceMappingURL=ltx23-video.js.map
